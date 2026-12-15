const Io = "clock.tick";
const wE = 1;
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
function ul(n) {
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
const Mx = 8 * 1024, kx = 16 * 1024, lu = "mvu_core_studio", Dx = 3, iu = 600, bd = 3, rd = 6, Ox = 1;
function Pv(n, i = 2166136261) {
  let o = i >>> 0;
  for (let r = 0; r < n.length; r++)
    o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
}
function Zo(n, i = 2166136261) {
  return Pv(n, i).toString(16).padStart(8, "0");
}
function wx(n) {
  return n.replace(/\r\n?/g, `
`).trim();
}
function _n(n) {
  const i = wx(n), o = Zo(i, 2166136261), r = Zo(`${i.length}${i}`, 2654435769);
  return `${o}${r}`;
}
function Rx(n) {
  let i = n >>> 0;
  return () => {
    i = i + 1831565813 >>> 0;
    let o = Math.imul(i ^ i >>> 15, 1 | i);
    return o = o + Math.imul(o ^ o >>> 7, 61 | o) ^ o, ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function Jo(n, i, o = 0) {
  const r = n.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", c = _n(`${r}:${o}:${i}`);
  return `${r}-${c}`;
}
function tt(n) {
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
      if (!tt(c))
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
function Ae(n) {
  const i = /* @__PURE__ */ new Set(), o = (r) => {
    if (!(typeof r != "object" || r === null) && !i.has(r)) {
      if (i.add(r), Array.isArray(r)) {
        for (const c of r)
          o(c);
        Object.freeze(r);
        return;
      }
      if (tt(r)) {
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
    if (tt(c)) {
      const f = {};
      for (const d of Object.keys(c))
        f[d] = r(c[d]);
      return f;
    }
    return c;
  };
  return r(n);
}
const jx = "mvu-full-snapshot-v1";
function Ux(n) {
  return n === "idle" || n === "streaming" || n === "syncing_state" || n === "committed" || n === "sync_failed" || n === "stale";
}
function zx(n) {
  if (!tt(n))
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
function $x(n) {
  if (!tt(n))
    return null;
  const i = n.turn, o = n.elapsedHours, r = n.elapsedMinutes;
  return typeof i != "number" || !Number.isInteger(i) || i < 0 || typeof o != "number" || !Number.isFinite(o) || o < 0 || typeof r != "number" || !Number.isFinite(r) || r < 0 ? null : { turn: i, elapsedHours: o, elapsedMinutes: r };
}
function Lx(n) {
  if (!tt(n))
    return null;
  const i = n.turnUid, o = n.swipeUid, r = n.contentFingerprint, c = n.status, f = n.updatedAtMs, d = zx(n.schemaVersions);
  if (typeof i != "string" || i.length === 0 || typeof o != "string" || o.length === 0 || typeof r != "string" || r.length === 0 || !Ux(c) || typeof f != "number" || !Number.isFinite(f) || f < 0 || d === null)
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
    const v = $x(n.logicalClock);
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
function qf(n) {
  if (!tt(n))
    return null;
  const i = Lx(n.meta);
  if (i === null)
    return null;
  const o = n.namespaces;
  if (!tt(o) || !Ot(o).ok)
    return null;
  const c = {};
  for (const f of Object.keys(o))
    c[f] = Pe(o[f]);
  return Ae({
    meta: i,
    namespaces: c
  });
}
function ou(n) {
  const i = Mx, o = kx;
  if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o < i)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: jx,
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
      const f = qf(r);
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
      const d = JSON.stringify(f), m = ul(d);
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
          return qf(c);
        } catch {
          return null;
        }
      }
      return qf(r);
    }
  };
}
function Bx(n, i, o) {
  return o !== void 0 ? {
    mvu_turn_uid: n,
    mvu_swipe_uid: i,
    mvu_state_payload: o
  } : {
    mvu_turn_uid: n,
    mvu_swipe_uid: i
  };
}
function Po(n, i, o, r) {
  var g;
  const c = Hx(n);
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
function Hx(n) {
  var o, r;
  return n.swipes && n.swipes.length > 0 ? n.swipes : [
    {
      swipeUid: n.activeSwipeUid ?? ((o = n.state) == null ? void 0 : o.meta.swipeUid) ?? `${n.turnUid}-s0`,
      mirroredTurnUid: n.turnUid,
      sendDate: n.sendDate ?? "",
      content: n.content,
      contentFingerprint: ((r = n.state) == null ? void 0 : r.meta.contentFingerprint) ?? _n(n.content),
      status: n.status,
      state: n.state
    }
  ];
}
function Ix(n) {
  return n.dryRun || n.rawType === "quiet" || n.quietReentrancyDepth > 0;
}
function zi(n, i, o) {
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
function Px(n, i, o) {
  const r = zi(n, i, o);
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
function qv(n, i) {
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
function qx(n, i, o, r) {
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
  const d = _n(f.content), m = _n(o);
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
      return v.role === "assistant" && v.status !== "idle" ? (g.push(v.turnUid), qv(v, r)) : v;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function Vx(n, i, o) {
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
    !m || d === r || (d > r && m.role === "assistant" && m.status !== "idle" ? (c.push(m.turnUid), f.push(qv(m, o))) : f.push(m));
  }
  return {
    floors: f,
    staleTurnUids: c,
    changed: !0
  };
}
function Vv(n) {
  const i = (n == null ? void 0 : n.createAbortController) ?? yd, o = (n == null ? void 0 : n.swipeDebounceMs) ?? iu;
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
const xd = Ae([
  { tagName: "think", minDepth: 0, mode: "strip" }
]);
function Gx(n, i) {
  const o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const c = r.tagName.trim().toLowerCase();
    c && o.set(c, r);
  }
  for (const r of i) {
    const c = r.tagName.trim().toLowerCase();
    c && o.set(c, r);
  }
  return Ae([...o.values()]);
}
function Yx(n) {
  return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Xx(n, i) {
  const o = Yx(i.tagName.trim());
  if (!o)
    return n;
  const r = new RegExp(`<${o}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${o}>`, "gi"), c = i.mode === "collapse" ? i.placeholder ?? "" : "";
  return n.replace(r, c);
}
function Fx(n, i, o = xd) {
  let r = n;
  for (const c of o)
    i >= c.minDepth && (r = Xx(r, c));
  return r.replace(/\n{3,}/g, `

`).trim();
}
function Kx(n, i = xd) {
  const o = n.length;
  return Ae(
    n.map((r, c) => {
      const f = o - 1 - c;
      return {
        role: r.role,
        content: Fx(r.content, f, i)
      };
    })
  );
}
const Fp = [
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
function Gv(n, i, o = 0, r = "mvu-v2-rng") {
  const c = Number.isInteger(o) && o >= 0 ? o : 0, f = Pv(`${r}${n}${i}${c}`), d = Rx(f), m = () => d(), g = (y, b) => {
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
      for (let w = 0; w < _; w++)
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
function Qx(n) {
  var N;
  const i = n.salt ?? "mvu-v2-dice-pool", o = Math.max(0, Math.min(20, Math.floor(n.d20Count ?? 6))), r = Math.max(0, Math.min(20, Math.floor(n.d100Count ?? 3))), c = Math.max(0, Math.min(12, Math.floor(n.damageCountPerDie ?? 4))), f = Math.max(0, Math.min(Fp.length, Math.floor(n.mbtiCount ?? 3))), d = Gv(n.turnUid, n.swipeUid, 0, i), m = d.rollDice(o, 20), g = d.rollDice(r, 100), h = {
    d4: d.rollDice(c, 4),
    d6: d.rollDice(c, 6),
    d8: d.rollDice(c, 8),
    d10: d.rollDice(c, 10),
    d12: d.rollDice(c, 12)
  }, v = [...Fp], y = [];
  for (let x = 0; x < f && v.length > 0; x++) {
    const w = d.nextInt(0, v.length - 1), F = v[w];
    F !== void 0 && (y.push(F), v.splice(w, 1));
  }
  const b = [];
  if (n.customDice && n.customDice.length > 0)
    for (const x of n.customDice) {
      const w = Math.max(2, Math.min(1e3, Math.floor(x.sides))), F = Math.max(0, Math.min(20, Math.floor(x.count)));
      if (F === 0) continue;
      const E = ((N = x.label) == null ? void 0 : N.trim()) || `d${w}`;
      b.push({
        label: E,
        sides: w,
        rolls: d.rollDice(F, w)
      });
    }
  const _ = {};
  m.length > 0 && (_.d20 = m), g.length > 0 && (_.d100 = g);
  for (const [x, w] of Object.entries(h))
    w.length > 0 && (_[x] = w);
  for (const x of b)
    _[x.label] = x.rolls;
  return Ae({
    seedKey: `${n.turnUid}:${n.swipeUid}`,
    pools: _,
    d20: m,
    d100: g,
    damageDice: h,
    ...b.length > 0 ? { customDice: b } : {},
    mbtiCandidates: y
  });
}
function Zx(n) {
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
const Jx = 4096;
function Wx(n) {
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
function e1(n, i) {
  return n.scope === "global" ? !0 : n.scope === "hub" ? i === null : !(i === null || n.realmId !== void 0 && n.realmId !== i.realmId);
}
function t1(n, i) {
  for (const o of i) {
    const r = o.trim().toLowerCase();
    if (r.length > 0 && n.includes(r))
      return !0;
  }
  return !1;
}
function n1(n) {
  const i = n.activeRealm ?? null, o = n.includePluginGmPrompts !== !1, r = n.includeDynamicCodex !== !1, c = [], f = [];
  if (o) {
    const ee = new Set(n.activeModulePrompts.map((ie) => ie.pluginId)), V = /* @__PURE__ */ new Set(), ne = [];
    for (const ie of n.promptPacks ?? [])
      for (const G of ie.sections) {
        if (G.target !== "main_gm" || G.linkedPluginId && (V.add(G.linkedPluginId), !ee.has(G.linkedPluginId)))
          continue;
        const R = vd(G, n.promptOverrides);
        if (!R.enabled) continue;
        const ae = R.content.trim();
        ae && ne.push({
          order: G.order,
          id: G.linkedPluginId ?? G.id,
          content: ae
        });
      }
    const te = [
      ...ne.map((ie) => ({ ...ie, raw: !0 })),
      ...n.activeModulePrompts.filter((ie) => !V.has(ie.pluginId) && ie.gmPrompt.trim().length > 0).map((ie) => ({
        order: ie.order,
        id: ie.pluginId,
        content: ie.gmPrompt.trim(),
        raw: !1
      }))
    ].sort((ie, G) => ie.order !== G.order ? ie.order - G.order : ie.id < G.id ? -1 : ie.id > G.id ? 1 : 0);
    for (const ie of te)
      f.push(ie.id), c.push(ie.raw ? ie.content : `[MODULE:${ie.id}]
${ie.content}`);
  }
  i != null && i.rulesPrompt && i.rulesPrompt.trim().length > 0 && c.push(`[REALM:${i.realmId}]
${i.rulesPrompt.trim()}`);
  const d = c.join(`

`), m = ul(d), g = n.recentMessages ?? [], h = [];
  for (const ee of n.activeModulePrompts)
    ee.denoiseRules && h.push(...ee.denoiseRules);
  const v = n.denoiseRules ? n.denoiseRules : Gx(xd, h), y = Kx(g, v), b = Math.max(1, Math.floor(n.codexScanWindow ?? 4)), N = y.slice(-b).map((ee) => ee.content);
  n.queryText && n.queryText.trim().length > 0 && N.push(n.queryText), i && N.push(i.name, i.realmId);
  const x = N.join(`
`).toLowerCase(), w = [];
  if (r)
    for (const ee of n.dynamicCodexEntries ?? []) {
      if (!e1(ee, i))
        continue;
      const V = ee.content.trim();
      V && w.push({
        id: ee.id,
        keys: ee.keys,
        alwaysOn: !!ee.alwaysOn,
        priority: ee.priority,
        content: V
      });
    }
  for (const ee of n.staticWorldbookEntries ?? []) {
    const V = Wx(ee);
    V !== null && w.push(V);
  }
  w.sort((ee, V) => ee.priority !== V.priority ? V.priority - ee.priority : ee.id < V.id ? -1 : ee.id > V.id ? 1 : 0);
  const F = Math.max(0, Math.floor(n.maxCodexBytes ?? Jx)), E = [], C = [];
  let D = 0;
  for (const ee of w) {
    if (!(ee.alwaysOn || t1(x, ee.keys)))
      continue;
    const ne = `[CODEX:${ee.id}]
${ee.content}`, te = C.length > 0 ? 2 : 0, ie = ul(ne);
    D + te + ie > F || (C.push(ne), E.push(ee.id), D += te + ie);
  }
  const M = C.join(`

`), U = ul(M), O = [];
  n.logicalClock && O.push(
    `[LOGICAL_CLOCK] Turn ${n.logicalClock.turn} | +${n.logicalClock.elapsedHours}h ${n.logicalClock.elapsedMinutes}m`
  );
  const X = Object.entries(n.activeSummaries ?? {}).filter(([, ee]) => ee.trim().length > 0).sort(([ee], [V]) => ee < V ? -1 : ee > V ? 1 : 0);
  if (X.length > 0) {
    const ee = X.map(([V, ne]) => `- ${V}: ${ne.trim()}`);
    O.push(`[LIVE_STATE]
${ee.join(`
`)}`);
  }
  const re = n.pendingFacts ?? [];
  if (re.length > 0) {
    const ee = re.map(
      (V) => `- (#${V.seq} ${V.pluginId}.${V.actionType}) ${V.summary}`
    );
    O.push(`[EXECUTED_ACTIONS]
${ee.join(`
`)}`);
  }
  const W = n.dicePool ?? null;
  W !== null && O.push(Zx(W));
  const se = O.join(`

`), le = ul(se), ge = [d, M, se].filter((ee) => ee.length > 0).join(`

`);
  return Ae({
    layerA: {
      text: d,
      byteLength: m,
      includedPluginIds: f
    },
    layerB: {
      text: M,
      byteLength: U,
      denoisedMessages: y,
      recalledCodexIds: E
    },
    layerC: {
      text: se,
      byteLength: le,
      pendingFactCount: re.length,
      dicePool: W
    },
    combinedPrompt: ge,
    totalBytes: ul(ge)
  });
}
function a1(n) {
  const i = (n == null ? void 0 : n.scope) ?? "global", o = (n == null ? void 0 : n.criticality) ?? "critical", r = (n == null ? void 0 : n.extractionMode) ?? "subapi", c = (n == null ? void 0 : n.toggleable) ?? !0, f = (n == null ? void 0 : n.defaultEnabled) ?? !0, d = n == null ? void 0 : n.order, m = typeof d == "number" && Number.isFinite(d) ? Math.floor(d) : 100, g = n != null && n.customViewSlots ? [...n.customViewSlots] : [], h = n != null && n.emits ? [...n.emits] : [], v = n != null && n.listens ? [...n.listens] : [];
  return Ae({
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
function l1(n) {
  if (!n.realmId || n.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const i = Ot(n);
  if (!i.ok)
    throw new TypeError(`RealmStateSlot is not JSON-serializable at ${i.path}: ${i.detail}`);
  const o = Pe(n);
  return Ae(o);
}
function i1() {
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
      const g = a1(m);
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
      return g ? !m && !g.toggleable ? { ok: !1, reason: `Module '${d}' is non-toggleable and cannot be disabled` } : (i.set(d, m), { ok: !0 }) : { ok: !1, reason: `Module '${d}' is not registered` };
    },
    isModuleEnabledFlag(d) {
      const m = n.get(d);
      return m ? i.get(d) ?? m.defaultEnabled : !1;
    },
    isModuleActive: c,
    enterRealm(d) {
      const m = l1(d);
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
      return Ae(d);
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
const Kp = Ae({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function o1(n) {
  return tt(n) ? typeof n.turn == "number" && Number.isInteger(n.turn) && n.turn >= 0 && typeof n.elapsedHours == "number" && Number.isFinite(n.elapsedHours) && n.elapsedHours >= 0 && typeof n.elapsedMinutes == "number" && Number.isFinite(n.elapsedMinutes) && n.elapsedMinutes >= 0 : !1;
}
function r1(n) {
  return !(!tt(n) || typeof n.factId != "string" || n.factId.length === 0 || typeof n.seq != "number" || !Number.isInteger(n.seq) || n.seq < 1 || typeof n.pluginId != "string" || n.pluginId.length === 0 || typeof n.actionType != "string" || n.actionType.length === 0 || typeof n.summary != "string" || typeof n.createdAtMs != "number" || !Number.isFinite(n.createdAtMs) || n.createdAtMs < 0 || n.tags !== void 0 && (!Array.isArray(n.tags) || !n.tags.every((i) => typeof i == "string")) || n.payload !== void 0 && !tt(n.payload));
}
function s1(n) {
  if (!tt(n) || typeof n.baseTurnUid != "string" || typeof n.baseSwipeUid != "string" || typeof n.actionSeq != "number" || !Number.isInteger(n.actionSeq) || n.actionSeq < 0 || typeof n.updatedAtMs != "number" || !Number.isFinite(n.updatedAtMs) || n.updatedAtMs < 0 || n.activeRealmId !== null && typeof n.activeRealmId != "string" || !o1(n.logicalClock) || !tt(n.draftNamespaces) || !Array.isArray(n.pendingFacts) || !n.pendingFacts.every(r1) || !Ot(n).ok)
    return null;
  const o = Pe(n);
  return Ae(o);
}
function u1() {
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
      ], m = Ae({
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
      const c = s1(r);
      return c === null ? null : (n = c, c);
    }
  };
}
function Pl(n) {
  return n instanceof Error ? n.message || n.name : String(n);
}
function c1(n, i) {
  const o = typeof i.turnsDelta == "number" && Number.isFinite(i.turnsDelta) ? Math.max(0, Math.floor(i.turnsDelta)) : 0, r = typeof i.hoursDelta == "number" && Number.isFinite(i.hoursDelta) ? Math.max(0, Math.floor(i.hoursDelta)) : 0, c = typeof i.minutesDelta == "number" && Number.isFinite(i.minutesDelta) ? Math.max(0, Math.floor(i.minutesDelta)) : 0, f = n.elapsedMinutes + c, d = Math.floor(f / 60), m = f % 60;
  return {
    turn: n.turn + o,
    elapsedHours: n.elapsedHours + r + d,
    elapsedMinutes: m
  };
}
function Qp(n) {
  return n.turn > 0 || n.elapsedHours > 0 || n.elapsedMinutes > 0;
}
function f1(n) {
  return tt(n) ? !!(n.rejected === !0 && typeof n.reason == "string" || Object.prototype.hasOwnProperty.call(n, "nextState")) : !1;
}
function d1(n) {
  const i = Ot(n);
  if (!i.ok)
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${i.path}: ${i.detail}`);
  const o = n.metadata !== void 0 ? Pe(n.metadata) : void 0, r = {
    worldId: n.worldId,
    characterId: n.characterId,
    loreEntries: [...n.loreEntries],
    ...o !== void 0 ? { metadata: o } : {}
  };
  return Ae(r);
}
function m1(n) {
  return n === "neutral" || n === "positive" || n === "warning" || n === "critical";
}
function Ls(n) {
  if (!Array.isArray(n))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const i = [];
  for (let o = 0; o < n.length; o++) {
    const r = n[o];
    if (!tt(r))
      return { ok: !1, message: `StageCue[${o}] must be a plain object` };
    if (typeof r.type != "string" || r.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${o}].type must be a non-empty string` };
    if (!Array.isArray(r.actors) || !r.actors.every((g) => typeof g == "string"))
      return { ok: !1, message: `StageCue[${o}].actors must be a string array` };
    if (!m1(r.tone))
      return { ok: !1, message: `StageCue[${o}].tone is invalid` };
    if (!tt(r.deltas))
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
      if (!tt(r.payload))
        return { ok: !1, message: `StageCue[${o}].payload must be a plain object` };
      const g = Ot(r.payload);
      if (!g.ok)
        return {
          ok: !1,
          message: `StageCue[${o}].payload is not serializable at ${g.path}: ${g.detail}`
        };
      const h = Pe(r.payload);
      if (!tt(h))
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
    i.push(Ae(m));
  }
  return { ok: !0, cues: Ae(i) };
}
function Zp(n, i, o, r, c, f, d, m) {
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
      tt(N) && (y = N);
    }
    const b = {
      factId: Jo(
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
    g.push(Ae(b));
  }
  return g;
}
function g1(n, i) {
  return {
    id: n.id,
    version: n.version,
    schemaVersion: n.schemaVersion,
    manifest: i,
    ...n.gmPrompt !== void 0 ? { gmPrompt: n.gmPrompt } : {},
    resolveBaseState(o, r) {
      if (r !== void 0 && Object.prototype.hasOwnProperty.call(r, n.id))
        return { ok: !0, state: r[n.id] };
      if (!(o !== null && Object.prototype.hasOwnProperty.call(o.namespaces, n.id)))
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
    ...n.reduceV2 ? {
      reduceV2(o, r, c) {
        const f = o, d = r;
        return n.reduceV2(f, d, c);
      }
    } : {},
    ...n.handleAction ? {
      handleAction(o, r, c, f) {
        const d = o;
        return n.handleAction(d, r, c, f);
      }
    } : {},
    ...n.handleEvent ? {
      handleEvent(o, r, c) {
        const f = o;
        return n.handleEvent(f, r, c);
      }
    } : {},
    ...n.buildCodexEntries ? {
      buildCodexEntries(o, r) {
        const c = o;
        return n.buildCodexEntries(c, r);
      }
    } : {},
    ...n.buildDeclarativePanel ? {
      buildDeclarativePanel(o, r) {
        const c = o;
        return n.buildDeclarativePanel(c, r);
      }
    } : {},
    formatSummary(o) {
      const r = o;
      return n.formatSummary(r);
    },
    ...n.postCommit ? { postCommit: n.postCommit } : {}
  };
}
function h1(n) {
  const i = d1(n.world), o = n.codec ?? ou(), r = n.circuitBreakerThreshold ?? Dx;
  if (!Number.isInteger(r) || r < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const c = n.tokenManager ?? Vv(), f = n.realmManager ?? i1(), d = n.stagedDraftManager ?? u1(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), h = () => {
    const E = /* @__PURE__ */ new Set();
    for (const [C, D] of g.entries())
      D.status === "circuit_open" && E.add(C);
    return E;
  }, v = () => {
    const E = {};
    for (const [C, D] of g.entries())
      E[C] = Ae({
        pluginId: C,
        consecutiveFailures: D.consecutiveFailures,
        threshold: r,
        status: D.status,
        ...D.lastError !== void 0 ? { lastError: D.lastError } : {},
        ...D.trippedAtMs !== void 0 ? { trippedAtMs: D.trippedAtMs } : {}
      });
    return Ae(E);
  }, y = (E, C, D) => {
    const M = g.get(E);
    M && (M.consecutiveFailures += 1, M.lastError = C, M.consecutiveFailures >= r ? (M.status = "circuit_open", M.trippedAtMs = D) : M.status = "degraded");
  }, b = (E) => {
    const C = g.get(E);
    C && (C.consecutiveFailures = 0, C.status = "healthy", delete C.lastError, delete C.trippedAtMs);
  }, _ = (E, C) => ({
    world: i,
    activeRealm: f.getActiveRealm(),
    logicalClock: Ae({ ...C }),
    readNamespace(D) {
      if (Object.prototype.hasOwnProperty.call(E, D))
        return E[D];
    }
  }), N = (E, C, D, M, U) => ({
    ..._(E, C),
    turnUid: D,
    swipeUid: M,
    actionSeq: U,
    rng: Gv(D, M, U)
  }), x = (E, C, D, M, U, O, X, re) => {
    const W = [...E];
    let se = D;
    const le = [], ue = [], ge = [];
    let ee = 0, V = re;
    for (; W.length > 0; ) {
      const ne = W.shift();
      if (!ne)
        break;
      if (ne.hop > 8)
        return {
          ok: !1,
          failureCode: "MAX_EVENT_HOPS_EXCEEDED",
          reason: `DomainEvent '${ne.input.type}' exceeded max hop limit (8)`,
          logicalClock: se,
          emittedEvents: le,
          emittedFacts: ue,
          stageCues: ge
        };
      const te = Ot(ne.input.payload);
      if (!te.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${ne.input.type}' payload not serializable at ${te.path}: ${te.detail}`,
          logicalClock: se,
          emittedEvents: le,
          emittedFacts: ue,
          stageCues: ge
        };
      const ie = Pe(ne.input.payload);
      if (!tt(ie))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${ne.input.type}' payload must be a plain object`,
          logicalClock: se,
          emittedEvents: le,
          emittedFacts: ue,
          stageCues: ge
        };
      const G = Ae({
        eventId: Jo(
          "evt",
          `${M}:${U}:${O}:${ne.sourcePluginId}:${ne.input.type}:${ne.hop}`,
          ee++
        ),
        sourcePluginId: ne.sourcePluginId,
        hop: ne.hop,
        type: ne.input.type,
        ...ne.input.targetPluginId !== void 0 ? { targetPluginId: ne.input.targetPluginId } : {},
        payload: ie
      });
      le.push(G), G.type === Io && (se = c1(se, G.payload));
      const R = [];
      if (G.targetPluginId !== void 0) {
        const ae = m.get(G.targetPluginId), de = g.get(G.targetPluginId);
        ae && ae.handleEvent && (de == null ? void 0 : de.status) !== "circuit_open" && f.isModuleActive(ae.id) && R.push(ae.id);
      } else {
        const ae = [...m.keys()].sort();
        for (const de of ae) {
          if (de === G.sourcePluginId)
            continue;
          const T = m.get(de), I = g.get(de);
          T && T.handleEvent && (I == null ? void 0 : I.status) !== "circuit_open" && f.isModuleActive(de) && R.push(de);
        }
      }
      for (const ae of R) {
        const de = m.get(ae);
        if (!de || !de.handleEvent)
          continue;
        const T = Object.prototype.hasOwnProperty.call(C, ae) ? Ae(Pe(C[ae])) : Ae(Pe(de.resolveBaseState(null).ok ? de.resolveBaseState(null).state : {})), I = N(
          C,
          se,
          M,
          U,
          O
        );
        let oe;
        try {
          oe = de.handleEvent(T, G, I);
        } catch (z) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${ae}' threw in handleEvent('${G.type}'): ${Pl(z)}`,
            logicalClock: se,
            emittedEvents: le,
            emittedFacts: ue,
            stageCues: ge
          };
        }
        if (oe.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: oe.reason,
            logicalClock: se,
            emittedEvents: le,
            emittedFacts: ue,
            stageCues: ge
          };
        const ce = Ot(oe.nextState);
        if (!ce.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${ae}' produced non-serializable state at ${ce.path}: ${ce.detail}`,
            logicalClock: se,
            emittedEvents: le,
            emittedFacts: ue,
            stageCues: ge
          };
        if (C[ae] = Ae(Pe(oe.nextState)), oe.cues && oe.cues.length > 0) {
          const z = Ls(oe.cues);
          if (!z.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${ae}' emitted invalid StageCue: ${z.message}`,
              logicalClock: se,
              emittedEvents: le,
              emittedFacts: ue,
              stageCues: ge
            };
          ge.push(...z.cues);
        }
        if (oe.actionFacts && oe.actionFacts.length > 0) {
          const z = Zp(
            oe.actionFacts,
            ae,
            `event:${G.type}`,
            O,
            X,
            M,
            U,
            V
          );
          V += z.length, ue.push(...z);
        }
        if (oe.events && oe.events.length > 0)
          for (const z of oe.events)
            W.push({
              sourcePluginId: ae,
              hop: G.hop + 1,
              input: z
            });
      }
    }
    return {
      ok: !0,
      logicalClock: se,
      emittedEvents: le,
      emittedFacts: ue,
      stageCues: ge
    };
  }, w = (E, C, D) => {
    const M = C ?? (E == null ? void 0 : E.meta.turnUid) ?? "", U = D ?? (E == null ? void 0 : E.meta.swipeUid) ?? "", O = d.isCompatibleWith(M, U) ? d.getDraft() : null, X = {};
    if (E)
      for (const W of Object.keys(E.namespaces))
        X[W] = Pe(E.namespaces[W]);
    if (O)
      for (const W of Object.keys(O.draftNamespaces))
        X[W] = Pe(O.draftNamespaces[W]);
    for (const [W, se] of m.entries())
      if (!Object.prototype.hasOwnProperty.call(X, W)) {
        const le = se.resolveBaseState(E);
        le.ok && Ot(le.state).ok && (X[W] = Pe(le.state));
      }
    const re = O ? { ...O.logicalClock } : E != null && E.meta.logicalClock ? { ...E.meta.logicalClock } : { ...Kp };
    return { namespaces: X, logicalClock: re, compatibleDraft: O };
  }, F = (E) => {
    var ae, de;
    const C = w(
      E.baseEnvelope,
      E.baseTurnUid,
      E.baseSwipeUid
    ), D = Ae(Pe(C.namespaces)), M = Ae({ ...C.logicalClock }), U = (((ae = C.compatibleDraft) == null ? void 0 : ae.actionSeq) ?? 0) + 1, O = (T, I) => ({
      ok: !1,
      failureCode: T,
      reason: I,
      draftNamespaces: D,
      logicalClock: M,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: d.getDraft()
    }), X = E.params ?? {}, re = Ot(X);
    if (!re.ok)
      return O(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${re.path}: ${re.detail}`
      );
    const W = Ae(Pe(X)), se = Pe(C.namespaces);
    let le = { ...C.logicalClock };
    const ue = [], ge = [], ee = [];
    if (E.pluginId === "kernel" && E.actionType === Io)
      ue.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: Io,
          payload: W
        }
      });
    else {
      const T = m.get(E.pluginId);
      if (!T)
        return O("PLUGIN_NOT_FOUND", `Plugin '${E.pluginId}' is not registered`);
      const I = g.get(E.pluginId);
      if ((I == null ? void 0 : I.status) === "circuit_open")
        return O("PLUGIN_CIRCUIT_OPEN", `Plugin '${E.pluginId}' circuit breaker is open`);
      if (!f.isModuleActive(E.pluginId))
        return O("PLUGIN_INACTIVE", `Plugin '${E.pluginId}' is currently inactive`);
      if (!T.handleAction)
        return O(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${E.pluginId}' does not implement handleAction`
        );
      const oe = Ae(Pe(se[E.pluginId])), ce = N(
        se,
        le,
        E.baseTurnUid,
        E.baseSwipeUid,
        U
      );
      let z;
      try {
        z = T.handleAction(oe, E.actionType, W, ce);
      } catch (he) {
        return O("PLUGIN_EXCEPTION", Pl(he));
      }
      if (z.rejected === !0)
        return O("TRANSACTION_REJECTED", z.reason);
      const ye = Ot(z.nextState);
      if (!ye.ok)
        return O(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${ye.path}: ${ye.detail}`
        );
      if (se[E.pluginId] = Ae(Pe(z.nextState)), z.cues && z.cues.length > 0) {
        const he = Ls(z.cues);
        if (!he.ok)
          return O("NON_SERIALIZABLE_STATE", he.message);
        ee.push(...he.cues);
      }
      if (z.actionFacts && z.actionFacts.length > 0 && ge.push(
        ...Zp(
          z.actionFacts,
          E.pluginId,
          E.actionType,
          U,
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
    const V = x(
      ue,
      se,
      le,
      E.baseTurnUid,
      E.baseSwipeUid,
      U,
      E.nowMs,
      ge.length
    );
    if (!V.ok)
      return O(
        V.failureCode ?? "TRANSACTION_REJECTED",
        V.reason ?? "Event cascade rejected"
      );
    le = V.logicalClock;
    const ne = Ae([...ge, ...V.emittedFacts]), te = Ae([...ee, ...V.stageCues]), ie = Ae(
      Pe(se)
    ), G = Ae({ ...le });
    let R = d.getDraft();
    return E.persistToStagedDraft !== !1 && (R = d.commitDraftStep({
      baseTurnUid: E.baseTurnUid,
      baseSwipeUid: E.baseSwipeUid,
      updatedAtMs: E.nowMs,
      activeRealmId: ((de = f.getActiveRealm()) == null ? void 0 : de.realmId) ?? null,
      logicalClock: G,
      draftNamespaces: ie,
      appendedFacts: ne
    })), {
      ok: !0,
      draftNamespaces: ie,
      logicalClock: G,
      emittedEvents: Ae(V.emittedEvents),
      emittedFacts: ne,
      stageCues: te,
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
    registerPlugin(E) {
      if (!E.id || E.id.trim().length === 0)
        throw new Error("Plugin id must be a non-empty string");
      if (!Number.isInteger(E.schemaVersion) || E.schemaVersion < 1)
        throw new Error(`Plugin '${E.id}' schemaVersion must be a positive integer`);
      if (m.has(E.id))
        throw new Error(`Plugin '${E.id}' is already registered`);
      const C = f.registerModule(E.id, E.manifest);
      m.set(E.id, g1(E, C)), g.set(E.id, {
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
      for (const [D, M] of m.entries()) {
        const U = g.get(D);
        if ((U == null ? void 0 : U.status) !== "circuit_open" && f.isModuleActive(D) && Object.prototype.hasOwnProperty.call(E.namespaces, D))
          try {
            C[D] = M.formatSummary(E.namespaces[D]);
          } catch {
          }
      }
      return C;
    },
    dispatchAction: F,
    tickClock(E) {
      const C = {};
      return E.payload.turnsDelta !== void 0 && (C.turnsDelta = E.payload.turnsDelta), E.payload.hoursDelta !== void 0 && (C.hoursDelta = E.payload.hoursDelta), E.payload.minutesDelta !== void 0 && (C.minutesDelta = E.payload.minutesDelta), E.payload.reason !== void 0 && (C.reason = E.payload.reason), F({
        pluginId: "kernel",
        actionType: Io,
        params: C,
        baseEnvelope: E.baseEnvelope,
        baseTurnUid: E.baseTurnUid,
        baseSwipeUid: E.baseSwipeUid,
        nowMs: E.nowMs,
        ...E.persistToStagedDraft !== void 0 ? { persistToStagedDraft: E.persistToStagedDraft } : {}
      });
    },
    assembleContext(E) {
      var W, se, le;
      const C = w(
        E.baseEnvelope,
        ((W = E.baseEnvelope) == null ? void 0 : W.meta.turnUid) ?? "",
        ((se = E.baseEnvelope) == null ? void 0 : se.meta.swipeUid) ?? ""
      ), D = f.getOrderedActiveModuleIds(h()), M = _(C.namespaces, C.logicalClock), U = [], O = [], X = {};
      for (const ue of D) {
        const ge = m.get(ue);
        if (ge && (ge.gmPrompt && ge.gmPrompt.trim().length > 0 && U.push({
          pluginId: ue,
          order: ge.manifest.order,
          gmPrompt: ge.gmPrompt
        }), Object.prototype.hasOwnProperty.call(C.namespaces, ue))) {
          const ee = Ae(Pe(C.namespaces[ue]));
          try {
            const V = ge.formatSummary(ee);
            V.trim().length > 0 && (X[ue] = V);
          } catch {
          }
          if (ge.buildCodexEntries)
            try {
              const V = ge.buildCodexEntries(ee, M);
              Array.isArray(V) && O.push(...V);
            } catch {
            }
        }
      }
      const re = E.includeDicePool ? Qx({
        turnUid: E.turnUid,
        swipeUid: E.swipeUid
      }) : null;
      return n1({
        activeModulePrompts: U,
        activeRealm: f.getActiveRealm(),
        ...E.recentMessages ? { recentMessages: E.recentMessages } : {},
        ...E.queryText !== void 0 ? { queryText: E.queryText } : {},
        dynamicCodexEntries: O,
        ...E.staticWorldbookEntries ? { staticWorldbookEntries: E.staticWorldbookEntries } : {},
        activeSummaries: X,
        pendingFacts: ((le = C.compatibleDraft) == null ? void 0 : le.pendingFacts) ?? [],
        logicalClock: Qp(C.logicalClock) ? C.logicalClock : null,
        dicePool: re,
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
      const C = w(
        E,
        (E == null ? void 0 : E.meta.turnUid) ?? "",
        (E == null ? void 0 : E.meta.swipeUid) ?? ""
      ), D = f.getOrderedActiveModuleIds(h()), M = _(C.namespaces, C.logicalClock), U = [];
      for (const O of D) {
        const X = m.get(O);
        if (!(!X || !X.buildDeclarativePanel) && Object.prototype.hasOwnProperty.call(C.namespaces, O))
          try {
            const re = Ae(Pe(C.namespaces[O])), W = X.buildDeclarativePanel(re, M);
            if (W !== null && Ot(W).ok) {
              const le = Ae(Pe(W));
              U.push({
                spec: le,
                order: W.order ?? X.manifest.order
              });
            }
          } catch {
          }
      }
      return U.sort((O, X) => O.order !== X.order ? O.order - X.order : O.spec.pluginId < X.spec.pluginId ? -1 : O.spec.pluginId > X.spec.pluginId ? 1 : 0), Ae(U.map((O) => O.spec));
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
      const C = E.ancestorState ? Ae({
        meta: {
          ...E.ancestorState.meta,
          schemaVersions: { ...E.ancestorState.meta.schemaVersions }
        },
        namespaces: Pe(E.ancestorState.namespaces)
      }) : null, D = (C == null ? void 0 : C.meta.turnUid) ?? "", M = (C == null ? void 0 : C.meta.swipeUid) ?? "", U = d.isCompatibleWith(D, M) ? d.getDraft() : null;
      let O = U ? { ...U.logicalClock } : C != null && C.meta.logicalClock ? { ...C.meta.logicalClock } : { ...Kp };
      const X = [], re = [], W = E.rawDeltas ?? {}, se = [], le = {}, ue = {}, ge = [...m.values()];
      for (const z of ge) {
        const ye = g.get(z.id), he = z.manifest.criticality === "optional";
        if ((ye == null ? void 0 : ye.status) === "circuit_open") {
          re.push(z.id), U && Object.prototype.hasOwnProperty.call(U.draftNamespaces, z.id) ? (le[z.id] = Pe(U.draftNamespaces[z.id]), ue[z.id] = z.schemaVersion) : C && Object.prototype.hasOwnProperty.call(C.namespaces, z.id) && (le[z.id] = Pe(C.namespaces[z.id]), ue[z.id] = C.meta.schemaVersions[z.id] ?? z.schemaVersion);
          continue;
        }
        if (!f.isModuleActive(z.id)) {
          U && Object.prototype.hasOwnProperty.call(U.draftNamespaces, z.id) ? (le[z.id] = Pe(U.draftNamespaces[z.id]), ue[z.id] = z.schemaVersion) : C && Object.prototype.hasOwnProperty.call(C.namespaces, z.id) && (le[z.id] = Pe(C.namespaces[z.id]), ue[z.id] = C.meta.schemaVersions[z.id] ?? z.schemaVersion);
          continue;
        }
        const fe = z.resolveBaseState(
          C,
          U == null ? void 0 : U.draftNamespaces
        );
        if (!fe.ok) {
          X.push({
            pluginId: z.id,
            phase: fe.phase,
            message: fe.message
          }), y(z.id, fe.message, E.updatedAtMs), C && Object.prototype.hasOwnProperty.call(C.namespaces, z.id) && (le[z.id] = Pe(C.namespaces[z.id]), ue[z.id] = C.meta.schemaVersions[z.id] ?? z.schemaVersion);
          continue;
        }
        const ve = Ot(fe.state);
        if (!ve.ok) {
          const Te = `Non-serializable base state at ${ve.path}: ${ve.detail}`;
          X.push({
            pluginId: z.id,
            phase: "serialize",
            message: Te
          }), y(z.id, Te, E.updatedAtMs);
          continue;
        }
        const Ne = Ae(Pe(fe.state)), nt = Object.prototype.hasOwnProperty.call(W, z.id);
        if (z.manifest.extractionMode === "none" && !nt) {
          le[z.id] = Ne, ue[z.id] = z.schemaVersion, se.push({
            entry: z,
            frozenBaseState: Ne,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const dt = nt ? W[z.id] : {};
        let rt;
        try {
          const Te = z.validateDelta(dt);
          if (!Te.ok) {
            if (X.push({
              pluginId: z.id,
              phase: "validate",
              message: Te.message
            }), he) {
              y(z.id, Te.message, E.updatedAtMs), le[z.id] = Ne, ue[z.id] = z.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: X,
              skippedCircuitOpenPlugins: re,
              circuitStates: v()
            };
          }
          rt = Te.value;
        } catch (Te) {
          const yt = Pl(Te);
          X.push({
            pluginId: z.id,
            phase: "validate",
            message: yt
          }), y(z.id, yt, E.updatedAtMs), le[z.id] = Ne, ue[z.id] = z.schemaVersion;
          continue;
        }
        const He = Ot(rt);
        if (!He.ok) {
          const Te = `Non-serializable validated delta at ${He.path}: ${He.detail}`;
          if (X.push({
            pluginId: z.id,
            phase: "validate",
            message: Te
          }), he) {
            y(z.id, Te, E.updatedAtMs), le[z.id] = Ne, ue[z.id] = z.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: X,
            skippedCircuitOpenPlugins: re,
            circuitStates: v()
          };
        }
        se.push({
          entry: z,
          frozenBaseState: Ne,
          validatedDelta: Ae(Pe(rt)),
          skipReduce: !1
        });
      }
      const ee = /* @__PURE__ */ new Set(), V = [], ne = [], te = {};
      for (const z of se)
        te[z.entry.id] = z.frozenBaseState;
      for (const z of se) {
        if (z.skipReduce) {
          ee.add(z.entry.id);
          continue;
        }
        const ye = z.entry.manifest.criticality === "optional";
        try {
          let he;
          if (z.entry.reduceV2) {
            const ve = N(
              te,
              O,
              E.turnUid,
              E.swipeUid,
              0
            ), Ne = z.entry.reduceV2(
              z.frozenBaseState,
              z.validatedDelta,
              ve
            );
            if (f1(Ne)) {
              if (Ne.rejected === !0) {
                if (X.push({
                  pluginId: z.entry.id,
                  phase: "reduce",
                  message: Ne.reason
                }), ye) {
                  y(z.entry.id, Ne.reason, E.updatedAtMs), le[z.entry.id] = z.frozenBaseState, ue[z.entry.id] = z.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: !1,
                  stageCues: [],
                  pluginErrors: X,
                  skippedCircuitOpenPlugins: re,
                  circuitStates: v()
                };
              }
              if (he = Ne.nextState, Ne.cues && Ne.cues.length > 0) {
                const nt = Ls(Ne.cues);
                nt.ok && ne.push(...nt.cues);
              }
              if (Ne.events && Ne.events.length > 0)
                for (const nt of Ne.events)
                  V.push({
                    sourcePluginId: z.entry.id,
                    hop: 1,
                    input: nt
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
            X.push({
              pluginId: z.entry.id,
              phase: "serialize",
              message: ve
            }), y(z.entry.id, ve, E.updatedAtMs), le[z.entry.id] = z.frozenBaseState, ue[z.entry.id] = z.entry.schemaVersion;
            continue;
          }
          le[z.entry.id] = Ae(Pe(he)), ue[z.entry.id] = z.entry.schemaVersion, ee.add(z.entry.id);
        } catch (he) {
          const fe = Pl(he);
          X.push({
            pluginId: z.entry.id,
            phase: "reduce",
            message: fe
          }), y(z.entry.id, fe, E.updatedAtMs), le[z.entry.id] = z.frozenBaseState, ue[z.entry.id] = z.entry.schemaVersion;
        }
      }
      if (E.clockTick) {
        const z = {};
        E.clockTick.turnsDelta !== void 0 && (z.turnsDelta = E.clockTick.turnsDelta), E.clockTick.hoursDelta !== void 0 && (z.hoursDelta = E.clockTick.hoursDelta), E.clockTick.minutesDelta !== void 0 && (z.minutesDelta = E.clockTick.minutesDelta), E.clockTick.reason !== void 0 && (z.reason = E.clockTick.reason), V.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: Io,
            payload: z
          }
        });
      }
      if (V.length > 0) {
        const z = x(
          V,
          le,
          O,
          E.turnUid,
          E.swipeUid,
          0,
          E.updatedAtMs,
          0
        );
        if (!z.ok)
          return X.push({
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
            pluginErrors: X,
            skippedCircuitOpenPlugins: re,
            circuitStates: v()
          };
        O = z.logicalClock, ne.push(...z.stageCues);
      }
      const ie = Object.keys(le).sort(), G = {}, R = {};
      for (const z of ie) {
        G[z] = le[z];
        const ye = ue[z];
        ye !== void 0 && (R[z] = ye);
      }
      const ae = f.getActiveRealm(), de = [...m.keys()].some(
        (z) => !f.isModuleActive(z)
      ), T = f.getOrderedActiveModuleIds(h()), I = Qp(O) || (C == null ? void 0 : C.meta.logicalClock) !== void 0, oe = Ae({
        meta: {
          turnUid: E.turnUid,
          swipeUid: E.swipeUid,
          contentFingerprint: _n(E.content),
          status: "committed",
          updatedAtMs: E.updatedAtMs,
          schemaVersions: R,
          ...ae !== null ? { activeRealmId: ae.realmId } : {},
          ...de || ae !== null ? { enabledModuleIds: T } : {},
          ...I ? { logicalClock: O } : {}
        },
        namespaces: G
      }), ce = o.encode(oe);
      if (!ce.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: ce,
          budgetWarning: ce.warning,
          stageCues: [],
          pluginErrors: X,
          skippedCircuitOpenPlugins: re,
          circuitStates: v()
        };
      U !== null && d.consumeIfCompatible(D, M);
      for (const z of se) {
        const ye = z.entry.id;
        if (ee.has(ye)) {
          if (!z.entry.postCommit) {
            b(ye);
            continue;
          }
          try {
            const he = z.entry.postCommit(
              oe.namespaces,
              i
            ), fe = Ls(he);
            if (!fe.ok) {
              X.push({
                pluginId: ye,
                phase: "postCommit",
                message: fe.message
              }), y(ye, fe.message, E.updatedAtMs);
              continue;
            }
            ne.push(...fe.cues), b(ye);
          } catch (he) {
            const fe = Pl(he);
            X.push({
              pluginId: ye,
              phase: "postCommit",
              message: fe
            }), y(ye, fe, E.updatedAtMs);
          }
        }
      }
      return E.token !== void 0 && c.completeToken(E.token), {
        status: "committed",
        envelope: oe,
        encodeResult: ce,
        budgetWarning: ce.warning,
        stageCues: Ae(ne),
        pluginErrors: X,
        skippedCircuitOpenPlugins: re,
        circuitStates: v()
      };
    },
    dispose() {
      d.discard(), c.dispose();
    }
  };
}
function p1(n, i, o, r, c) {
  return {
    chatId: n,
    sendDate: i,
    normalizedContentFingerprint: _n(o),
    envelope: r,
    savedAtMs: c
  };
}
function sd(n, i, o = bd) {
  const r = Math.max(1, Math.floor(o)), c = n.filter((m) => m.chatId !== i.chatId), d = n.filter((m) => m.chatId === i.chatId).concat(i).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-r);
  return [...c, ...d];
}
function v1(n, i, o = rd, r = bd) {
  const c = sd(n, i, r), f = Math.max(1, Math.floor(o));
  return [...c].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-f);
}
function y1(n, i) {
  return n === null ? !0 : n.meta.updatedAtMs < i.meta.updatedAtMs;
}
function b1(n, i, o, r) {
  if (n.chatId !== i)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: n
    };
  const f = (r ?? ou()).decode(n.envelope);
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
    const y = v.swipes && v.activeSwipeIndex >= 0 && v.activeSwipeIndex < v.swipes.length ? v.swipes[v.activeSwipeIndex] : void 0, b = (y == null ? void 0 : y.sendDate) ?? v.sendDate, _ = (y == null ? void 0 : y.content) ?? v.content, N = _n(_);
    if (b === n.sendDate && N === n.normalizedContentFingerprint) {
      d = v.messageIndex, m = v.activeSwipeIndex, g = "active", h = y ? y.existingEnvelope : v.existingEnvelope;
      break;
    }
    if (v.swipes && v.swipes.length > 0) {
      for (let x = 0; x < v.swipes.length; x++) {
        if (x === v.activeSwipeIndex)
          continue;
        const w = v.swipes[x];
        if (!w)
          continue;
        const F = w.sendDate ?? v.sendDate, E = _n(w.content);
        if (F === n.sendDate && E === n.normalizedContentFingerprint) {
          d = v.messageIndex, m = x, g = "swipe_scan", h = w.existingEnvelope;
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
  } : y1(h, f) ? {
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
function x1(n, i, o, r) {
  const c = ou(), f = [], d = /* @__PURE__ */ new Map();
  for (const m of n) {
    const g = b1(m, i, o, c);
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
const S1 = Ae({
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
    lockedSwipeDebounceMs: iu
  }
}), _1 = Ae({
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
}), A1 = Ae({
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
}), C1 = Ae({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), E1 = Ae({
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
  promptStoreKey: lu,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), N1 = Ae({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
Ae({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: S1,
  probeB: _1,
  probeC: A1,
  probeD: C1,
  probeE: E1,
  probeF: N1
});
const ud = 200, T1 = 2e3, M1 = 4e3;
function Da(n, i, o = M1) {
  const r = n[i];
  if (typeof r != "string") return "";
  const c = r.trim();
  return c.length <= o ? c : c.slice(0, o);
}
function cd(n, i, o) {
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
function Yv(n) {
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
function Xv(n, i) {
  let o = [];
  if (Array.isArray(n))
    o = n;
  else if (tt(n))
    o = Object.values(n);
  else
    return [];
  const r = [];
  for (let c = 0; c < o.length; c++) {
    if (r.length >= ud) {
      i.push(`Worldbook entries capped at ${ud}`);
      break;
    }
    const f = o[c];
    if (!tt(f)) continue;
    const d = Da(f, "content", T1);
    if (!d) continue;
    const m = Array.isArray(f.keys) ? cd(f.keys, 32, 64) : cd(f.key, 32, 64), g = Da(f, "comment", 128) || Da(f, "name", 128) || `entry_${c}`, h = f.uid ?? f.id, v = typeof h == "string" || typeof h == "number" ? String(h) : `wb_${Zo(`${g}:${d}`).slice(0, 8)}`, y = typeof f.enabled == "boolean" ? f.enabled : typeof f.disable == "boolean" ? !f.disable : !0, b = !!f.constant, _ = f.order ?? f.insertion_order, N = typeof _ == "number" && Number.isFinite(_) ? Math.floor(_) : c;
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
function k1(n) {
  const i = Yv(n);
  if (!i.ok) return i;
  if (!tt(i.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const o = i.value, r = [];
  let c = "legacy_v1", f = o;
  o.spec === "chara_card_v3" && tt(o.data) ? (c = "chara_card_v3", f = o.data) : (o.spec === "chara_card_v2" && tt(o.data) || tt(o.data) && typeof o.data.name == "string") && (c = "chara_card_v2", f = o.data);
  const d = Da(f, "name", 128);
  if (!d)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = Da(f, "description"), g = Da(f, "personality"), h = Da(f, "scenario"), v = Da(f, "first_mes"), y = cd(f.tags, 32, 48);
  let b = [];
  tt(f.character_book) && (b = Xv(f.character_book.entries, r));
  const _ = `char_${Zo(`${c}:${d}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: Ae({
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
function D1(n) {
  const i = Yv(n);
  if (!i.ok) return i;
  const o = [];
  let r = "Imported Worldbook", c = null;
  if (Array.isArray(i.value))
    c = i.value;
  else if (tt(i.value)) {
    const g = Da(i.value, "name", 128);
    g && (r = g), c = i.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const f = Xv(c, o);
  if (f.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const d = f.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Zo(`${r}:${d}`)}`;
  return {
    ok: !0,
    data: Ae({
      worldId: m,
      name: r,
      entries: f
    }),
    warnings: o
  };
}
function O1(n) {
  var g, h, v, y, b, _, N, x;
  const i = [], o = /* @__PURE__ */ new Set(), r = (w) => {
    if (w)
      for (const F of w)
        F.enabled && (o.has(F.uid) || (o.add(F.uid), i.push(F)));
  };
  r((g = n.worldbook) == null ? void 0 : g.entries), r((h = n.card) == null ? void 0 : h.embeddedLoreEntries), i.sort((w, F) => w.order - F.order);
  const c = i.slice(0, ud).map((w) => `${w.keys.length > 0 ? `[${w.keys.join(", ")}] ` : ""}${w.comment}: ${w.content}`), f = n.worldIdOverride ?? ((v = n.worldbook) == null ? void 0 : v.worldId) ?? (n.card ? `world_from_${n.card.characterId}` : "world_default"), d = n.characterIdOverride ?? ((y = n.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((b = n.card) == null ? void 0 : b.spec) ?? "worldbook_only",
    characterName: ((_ = n.card) == null ? void 0 : _.name) ?? "",
    worldbookName: ((N = n.worldbook) == null ? void 0 : N.name) ?? "",
    scenario: ((x = n.card) == null ? void 0 : x.scenario) ?? "",
    tags: n.card ? [...n.card.tags] : [],
    activeLoreCount: c.length
  };
  return Ae({
    worldId: f,
    characterId: d,
    loreEntries: c,
    metadata: m
  });
}
const w1 = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function Fv(n) {
  return w1;
}
let Vf;
// @__NO_SIDE_EFFECTS__
function R1(n) {
  return Vf == null ? void 0 : Vf.get(n);
}
let Gf;
// @__NO_SIDE_EFFECTS__
function j1(n) {
  return Gf == null ? void 0 : Gf.get(n);
}
let Yf;
// @__NO_SIDE_EFFECTS__
function U1(n, i) {
  var o;
  return (o = Yf == null ? void 0 : Yf.get(n)) == null ? void 0 : o.get(i);
}
// @__NO_SIDE_EFFECTS__
function z1(n) {
  var o, r;
  const i = typeof n;
  return i === "string" ? `"${n}"` : i === "number" || i === "bigint" || i === "boolean" ? `${n}` : i === "object" || i === "function" ? (n && ((r = (o = Object.getPrototypeOf(n)) == null ? void 0 : o.constructor) == null ? void 0 : r.name)) ?? "null" : i;
}
function Pi(n, i, o, r, c) {
  const f = c && "input" in c ? c.input : o.value, d = (c == null ? void 0 : c.expected) ?? n.expects ?? null, m = (c == null ? void 0 : c.received) ?? /* @__PURE__ */ z1(f), g = {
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
  }, h = n.kind === "schema", v = (c == null ? void 0 : c.message) ?? n.message ?? /* @__PURE__ */ U1(n.reference, g.lang) ?? (h ? /* @__PURE__ */ j1(g.lang) : null) ?? r.message ?? /* @__PURE__ */ R1(g.lang);
  v !== void 0 && (g.message = typeof v == "function" ? v(g) : v), h && (o.typed = !1), o.issues ? o.issues.push(g) : o.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function $1(n, i) {
  return Object.prototype.hasOwnProperty.call(n, i) && i !== "__proto__" && i !== "prototype" && i !== "constructor";
}
function rr(n) {
  return n["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (i) => n["~run"]({ value: i }, /* @__PURE__ */ Fv())
  }, n;
}
// @__NO_SIDE_EFFECTS__
function Kv(n, i) {
  return {
    kind: "validation",
    type: "max_length",
    reference: Kv,
    async: !1,
    expects: `<=${n}`,
    requirement: n,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length > this.requirement && Pi(this, "length", o, r, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Qv(n, i) {
  return {
    kind: "validation",
    type: "min_length",
    reference: Qv,
    async: !1,
    expects: `>=${n}`,
    requirement: n,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length < this.requirement && Pi(this, "length", o, r, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function L1(n, i, o) {
  return typeof n.fallback == "function" ? n.fallback(i, o) : n.fallback;
}
// @__NO_SIDE_EFFECTS__
function B1(n, i, o) {
  return typeof n.default == "function" ? n.default(i, o) : n.default;
}
// @__NO_SIDE_EFFECTS__
function Zv(n, i) {
  return rr({
    kind: "schema",
    type: "object",
    reference: Zv,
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
            const h = g ? c[d] : /* @__PURE__ */ B1(m), v = m["~run"]({ value: h }, r);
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
          } else if (m.fallback !== void 0) o.value[d] = /* @__PURE__ */ L1(m);
          else if (m.type !== "exact_optional" && m.type !== "optional" && m.type !== "nullish" && (Pi(this, "key", o, r, {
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
      } else Pi(this, "type", o, r);
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Jv(n, i, o) {
  return rr({
    kind: "schema",
    type: "record",
    reference: Jv,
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
        for (const g in f) if (/* @__PURE__ */ $1(f, g)) {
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
      } else Pi(this, "type", r, c);
      return r;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Wv(n) {
  return rr({
    kind: "schema",
    type: "string",
    reference: Wv,
    expects: "string",
    async: !1,
    message: n,
    "~run"(i, o) {
      return typeof i.value == "string" ? i.typed = !0 : Pi(this, "type", i, o), i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function e0() {
  return rr({
    kind: "schema",
    type: "unknown",
    reference: e0,
    expects: "unknown",
    async: !1,
    "~run"(n) {
      return n.typed = !0, n;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function H1(...n) {
  return rr({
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
function I1(n, i, o) {
  const r = n["~run"]({ value: i }, /* @__PURE__ */ Fv());
  return {
    typed: r.typed,
    success: !r.issues,
    output: r.value,
    issues: r.issues
  };
}
const Bs = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;
function P1(n) {
  Bs.lastIndex = 0;
  let i = null, o = Bs.exec(n);
  for (; o !== null; )
    i = o[1] ?? "", o = Bs.exec(n);
  return Bs.lastIndex = 0, i === null ? { found: !1, block: "" } : { found: !0, block: i.trim() };
}
function sl(n) {
  const i = n.trim();
  if (i.length < 2) return null;
  const o = i[0];
  return o !== "'" && o !== '"' || i[i.length - 1] !== o ? null : i.slice(1, -1);
}
function q1(n) {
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
function V1(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Jp(n) {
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
    if (V1(c))
      return c;
  } catch {
    return null;
  }
  return null;
}
function G1(n) {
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
function Y1(n) {
  const { found: i, block: o } = P1(n);
  if (!i)
    return { found: !1, rawBlock: "", calls: [] };
  if (o.length === 0)
    return { found: !0, rawBlock: "", calls: [] };
  const r = [];
  for (const { method: c, argStr: f } of G1(o)) {
    const d = q1(f);
    if (c === "set" && d.length >= 2) {
      const m = sl(d[0] ?? ""), g = (d[1] ?? "").trim();
      if (m)
        if (g.startsWith("{") && g.endsWith("}")) {
          const h = Jp(g);
          h && r.push({ method: "set", path: m, value: h });
        } else {
          const h = sl(g);
          if (h !== null)
            r.push({ method: "set", path: m, value: h });
          else {
            const v = Number(g);
            Number.isFinite(v) && r.push({ method: "set", path: m, value: v });
          }
        }
    } else if (c === "add" && d.length >= 2) {
      const m = sl(d[0] ?? ""), g = Number(d[1] ?? "");
      m && Number.isFinite(g) && r.push({ method: "add", path: m, delta: g });
    } else if (c === "unset" && d.length >= 1) {
      const m = sl(d[0] ?? "");
      m && r.push({ method: "unset", path: m });
    } else if (c === "dmg" && d.length >= 1) {
      const m = Number(d[0] ?? ""), g = (d[1] ?? "").trim() === "true";
      Number.isFinite(m) && m >= 0 && r.push({ method: "dmg", amount: m, bypassShield: g });
    } else if (c === "heal" && d.length >= 1) {
      const m = Number(d[0] ?? "");
      Number.isFinite(m) && m >= 0 && r.push({ method: "heal", amount: m });
    } else if (c === "rest" && d.length >= 1) {
      const m = sl(d[0] ?? "");
      if (m === "short" || m === "long") {
        const g = d[1] !== void 0 ? Number(d[1]) : Number.NaN;
        r.push({
          method: "rest",
          mode: m,
          ...Number.isFinite(g) ? { roll: g } : {}
        });
      }
    } else if (c === "lore" && d.length >= 2) {
      const m = sl(d[0] ?? ""), g = sl(d[1] ?? "");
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
          const v = Jp(h);
          v && m.push(v);
        } else {
          const v = sl(h);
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
function Wp(n, i, o) {
  const r = n[i] ?? {};
  n[i] = { ...r, ...o };
}
function X1(n) {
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
function F1(n, i) {
  var g;
  const o = Y1(n);
  if (!o.found)
    return { found: !1, rawBlock: "", deltas: {} };
  const r = i ?? [], c = {};
  if (r.length === 0)
    return { found: !0, rawBlock: o.rawBlock, deltas: c };
  const f = r.filter((h) => !h.compileBatch), d = r.filter((h) => typeof h.compileBatch == "function"), m = [];
  for (const h of o.calls) {
    const v = X1(h);
    let y = !1;
    for (const b of f) {
      const _ = b.methods !== void 0 && b.methods.includes(v.method), N = v.path !== void 0 && b.pathPrefixes !== void 0 && b.pathPrefixes.some((w) => v.path.startsWith(w));
      if (!_ && !N)
        continue;
      const x = b.translate(v);
      x && Object.keys(x).length > 0 && (Wp(c, b.pluginId, x), y = !0);
    }
    y || m.push(v);
  }
  if (d.length > 0 && m.length > 0)
    for (const h of d) {
      const v = (g = h.compileBatch) == null ? void 0 : g.call(h, m);
      v && Object.keys(v).length > 0 && Wp(c, h.pluginId, v);
    }
  return { found: !0, rawBlock: o.rawBlock, deltas: c };
}
function K1(n) {
  let i = n.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const o = /<\/think>/gi;
  let r = -1;
  for (let f = o.exec(i); f !== null; f = o.exec(i))
    r = f.index + f[0].length;
  r >= 0 && (i = i.slice(r));
  const c = i.search(/<think\b[^>]*>/i);
  return c >= 0 && (i = i.slice(0, c)), i.trim();
}
function Q1(n) {
  var r;
  const i = [], o = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let c = o.exec(n); c !== null; c = o.exec(n)) {
    const f = (r = c[1]) == null ? void 0 : r.trim();
    f && f.length > 0 && i.push(f);
  }
  return i;
}
function Z1(n) {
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
const J1 = /* @__PURE__ */ Zv({
  deltas: /* @__PURE__ */ Jv(
    /* @__PURE__ */ H1(/* @__PURE__ */ Wv(), /* @__PURE__ */ Qv(1), /* @__PURE__ */ Kv(64)),
    /* @__PURE__ */ e0()
  )
});
function W1(n) {
  const i = /* @__PURE__ */ I1(J1, n);
  return i.success ? { ok: !0, data: i.output } : { ok: !1, reason: i.issues.map((r) => r.message).join("; ") || "Invalid sub-API envelope" };
}
function ev(n, i) {
  var d;
  let o;
  try {
    o = JSON.parse(n);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const r = W1(o);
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
function eS(n, i, o) {
  var N;
  const r = K1(n);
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
  const d = (x, w) => {
    let F = null;
    for (let E = x.length - 1; E >= 0; E--) {
      const C = x[E];
      if (!C) continue;
      f++;
      const D = ev(C, c);
      if (D.ok)
        return {
          hit: {
            ok: !0,
            stage: w,
            matchedSlice: C,
            deltas: D.deltas,
            candidateCount: f,
            optionalPluginErrors: D.optionalPluginErrors
          }
        };
      (!F || D.code === "PLUGIN_SCHEMA_INVALID") && (F = { code: D.code, reason: D.reason });
    }
    return { hit: null, error: F };
  }, m = Q1(r), g = d(m, "fence");
  if (g.hit)
    return g.hit;
  const h = Z1(r), v = d(h, "balanced_brace");
  if (v.hit)
    return v.hit;
  const y = [];
  for (const x of i)
    x.dslRoute && y.push(x.dslRoute);
  o && y.push(...o);
  const b = F1(r, y);
  if (b.found) {
    f++;
    const x = JSON.stringify({ deltas: b.deltas }), w = ev(x, c);
    return w.ok ? {
      ok: !0,
      stage: "update_variable_dsl",
      matchedSlice: b.rawBlock,
      deltas: w.deltas,
      candidateCount: f,
      optionalPluginErrors: w.optionalPluginErrors
    } : {
      ok: !1,
      code: w.code,
      reason: w.reason,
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
const tS = 2e3, nS = 4e3;
function t0(n) {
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
function tv(n, i, o) {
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
function Hs(n, i) {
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
function Is(n, i, o, r) {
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
function aS(n) {
  var se, le, ue, ge, ee, V, ne;
  const i = Math.max(128, n.maxAncestorSummaryChars ?? tS), o = Math.max(256, n.maxStoryChars ?? nS), r = tv(n.ancestorSummary, i, !1), c = tv(n.latestStory, o, !0), { extractable: f, skippedIds: d } = t0(n.plugins), m = f.map((te) => te.id), g = new Set(m), h = f.map((te) => {
    var ae;
    const ie = Object.entries(te.extractionSpec.collectionCaps).map(([de, T]) => `${de}<=${T}`).join(", "), G = ie.length > 0 ? ` [caps: ${ie}]` : "", R = ((ae = te.manifest) == null ? void 0 : ae.criticality) === "optional" ? " (optional)" : "";
    return `- "${te.id}"${R}: ${te.extractionSpec.promptHint}${G}`;
  }), v = Is(n.promptPacks, n.promptOverrides, g, "slot1_head"), y = Is(n.promptPacks, n.promptOverrides, g, "slot2_after_dsl"), b = Is(n.promptPacks, n.promptOverrides, g, "slot3_before_scene"), _ = Is(n.promptPacks, n.promptOverrides, g, "slot4_tail"), N = [];
  N.push(...Hs(n.customPrompts, "slot1_head"));
  const x = ((se = n.charterPrompt) == null ? void 0 : se.trim()) ?? "";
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
  const w = ((le = n.anomalyPatchPrompt) == null ? void 0 : le.trim()) ?? "";
  w.length > 0 && N.push(w), N.push(...y.texts);
  const F = ((ue = n.extraNote) == null ? void 0 : ue.trim()) ?? "";
  F.length > 0 && N.push(`<user_custom_compiler_note>
${F}
</user_custom_compiler_note>`), N.push(...Hs(n.customPrompts, "slot2_after_dsl"));
  const E = N.join(`

`), C = [];
  C.push(...b.texts), C.push(...Hs(n.customPrompts, "slot3_before_scene"));
  const D = [
    "[ANCESTOR_STATE_SUMMARY]",
    r.value || "(initial state)"
  ], M = ((ge = n.userInput) == null ? void 0 : ge.trim()) ?? "";
  M.length > 0 && D.push("", "[USER_INPUT]", M), D.push("", "[LATEST_STORY_FLOOR]", c.value || "(empty story)"), C.push(D.join(`
`));
  const U = ((ee = n.overrideHint) == null ? void 0 : ee.trim()) ?? "";
  U.length > 0 && C.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${U}
</override_hint>`
  ), C.push(..._.texts);
  const O = ((V = n.tailLockPrompt) == null ? void 0 : V.trim()) ?? "";
  O.length > 0 && C.push(O), C.push(...Hs(n.customPrompts, "slot4_tail"));
  const X = ((ne = n.repairFeedback) == null ? void 0 : ne.trim()) ?? "";
  X.length > 0 && C.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${X}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。
</syntax_repair_feedback>`
  );
  const re = C.join(`

`), W = ul(E) + ul(re);
  return {
    systemPrompt: E,
    userPrompt: re,
    estimatedBytes: W,
    activePluginIds: m,
    skippedPluginIds: d,
    storyTruncated: c.truncated,
    summaryTruncated: r.truncated,
    hasOverrideHint: U.length > 0,
    hasRepairFeedback: X.length > 0
  };
}
const lS = 20, iS = 600;
function oS(n, i = iS) {
  return n.length <= i ? n : `${n.slice(0, i)}...(truncated ${n.length - i} chars)`;
}
function n0(n = lS) {
  const i = Math.max(1, n), o = [];
  let r = 0;
  return {
    record(c) {
      r++;
      const f = {
        ...c,
        id: `diag_${r}`,
        rawReplyPreview: oS(c.rawReplyPreview)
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
const rS = 35e3, sS = 2, uS = 300;
function cS(n) {
  if (typeof n != "object" || n === null) return null;
  if ("status" in n) {
    const i = n.status;
    if (typeof i == "number" && Number.isFinite(i))
      return i;
  }
  return null;
}
function fS(n) {
  const i = n instanceof Error ? n.message : typeof n == "string" ? n : "Unknown sub-API error", o = i.toLowerCase(), r = cS(n);
  return n instanceof Error && n.name === "AbortError" || o.includes("abort") ? { kind: "aborted", retryable: !1, message: i } : r === 429 || o.includes("429") || o.includes("rate limit") || o.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: i } : r !== null && r >= 500 && r <= 599 || o.includes("network") || o.includes("fetch") || o.includes("econnreset") || o.includes("econnrefused") || o.includes("socket") || o.includes("temporarily unavailable") || o.includes("502") || o.includes("503") || o.includes("504") ? { kind: "network", retryable: !0, message: i } : { kind: "unknown", retryable: !1, message: i };
}
function dS(n, i, o) {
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
function mS(n) {
  const { scheduler: i } = n, o = n.createAbortController ?? yd, r = n.timeoutMs ?? rS, c = n.debounceMs ?? iu, f = Math.max(0, n.maxRetries ?? sS), d = Math.max(10, n.retryBaseDelayMs ?? uS), m = Math.max(0, Math.min(2, n.maxRepairAttempts ?? 0)), g = n.diagnostics ?? n0(), h = n.validateToken;
  let v = !1, y = null, b = null, _ = null;
  function N(C) {
    if (v)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!C)
      return { valid: !0 };
    if (C.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (h) {
      const D = h(C);
      if (!D.valid)
        return {
          valid: !1,
          kind: D.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${D.reason}`
        };
    }
    return { valid: !0 };
  }
  function x(C, D, M, U, O, X) {
    return g.record({
      timestampMs: i.now(),
      ...C.token ? { floorTurnUid: C.token.floorTurnUid, swipeUid: C.token.swipeUid } : {},
      ...C.provider ? { provider: C.provider } : {},
      failureKind: D,
      reason: M,
      rawReplyPreview: U,
      attempts: O,
      elapsedMs: X
    });
  }
  async function w(C, D, M, U) {
    const O = o();
    let X = !1;
    const re = () => {
      O.abort(U.reason ?? "Outer signal aborted");
    };
    U.aborted ? O.abort(U.reason ?? "Outer signal aborted") : U.addEventListener("abort", re);
    let W = null;
    try {
      const se = new Promise((ge) => {
        W = i.setTimeout(() => {
          X = !0, O.abort("SUBAPI_TIMEOUT"), ge({ timedOut: !0 });
        }, r);
      }), le = C({
        systemPrompt: D,
        userPrompt: M,
        signal: O.signal
      }).then((ge) => ({ timedOut: !1, response: ge })), ue = await Promise.race([le, se]);
      return ue.timedOut || X ? (le.catch(() => {
      }), { timedOut: !0 }) : ue;
    } finally {
      W !== null && i.clearTimeout(W), U.removeEventListener("abort", re);
    }
  }
  async function F(C, D) {
    var te, ie;
    const M = i.now(), { extractable: U } = t0(C.plugins);
    if (U.length === 0)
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
    const O = n.requestSubApi;
    if (!O) {
      const G = "No requestSubApi transport configured", R = x(C, "unknown", G, "", 0, i.now() - M);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: G,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - M,
        diagnostic: R
      };
    }
    const X = N(C.token);
    if (!X.valid)
      return {
        ok: !1,
        failureKind: X.kind,
        reason: X.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - M
      };
    if (D != null && D.aborted)
      return {
        ok: !1,
        failureKind: "token_invalidated",
        reason: "Superseded by newer request",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - M
      };
    const re = o(), W = () => re.abort("TOKEN_ABORTED"), se = () => re.abort("SUPERSEDED");
    (te = C.token) == null || te.signal.addEventListener("abort", W), D == null || D.addEventListener("abort", se);
    const le = Math.max(
      0,
      Math.min(2, C.maxRepairAttempts ?? m)
    ), ue = (G) => aS({
      ancestorSummary: C.ancestorSummary,
      latestStory: C.latestStory,
      plugins: U,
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
      ...G !== void 0 ? { repairFeedback: G } : {}
    });
    let ge = ue(), ee = 0, V = 0, ne = 0;
    try {
      for (; ; ) {
        const G = N(C.token);
        if (!G.valid)
          return {
            ok: !1,
            failureKind: G.kind,
            reason: G.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ee,
            repairAttemptsUsed: ne,
            elapsedMs: i.now() - M
          };
        if (D != null && D.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ee,
            repairAttemptsUsed: ne,
            elapsedMs: i.now() - M
          };
        ee++;
        try {
          const R = await w(
            O,
            ge.systemPrompt,
            ge.userPrompt,
            re.signal
          );
          if (R.timedOut) {
            const I = i.now() - M, oe = `Sub-API request timed out after ${r}ms`, ce = x(C, "timeout", oe, "", ee, I);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: oe,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ee,
              repairAttemptsUsed: ne,
              elapsedMs: I,
              diagnostic: ce
            };
          }
          const ae = N(C.token);
          if (!ae.valid)
            return {
              ok: !1,
              failureKind: ae.kind,
              reason: ae.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ee,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - M
            };
          if (D != null && D.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ee,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - M
            };
          const de = eS(R.response.rawText, U, C.dslRoutes), T = i.now() - M;
          if (!de.ok) {
            if (ne < le) {
              ne++, ge = ue(de.reason);
              continue;
            }
            const I = x(
              C,
              "schema_invalid",
              de.reason,
              R.response.rawText,
              ee,
              T
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: de.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ee,
              repairAttemptsUsed: ne,
              elapsedMs: T,
              diagnostic: I
            };
          }
          return {
            ok: !0,
            deltas: de.deltas,
            stage: de.stage,
            attempts: ee,
            repairAttemptsUsed: ne,
            elapsedMs: T,
            channel: R.response.channel,
            optionalPluginErrors: de.optionalPluginErrors
          };
        } catch (R) {
          const ae = N(C.token);
          if (!ae.valid)
            return {
              ok: !1,
              failureKind: ae.kind,
              reason: ae.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ee,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - M
            };
          if (D != null && D.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ee,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - M
            };
          const de = fS(R);
          if (de.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: de.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ee,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - M
            };
          if (de.retryable && V < f) {
            V++;
            const ce = d * Math.pow(2, V - 1);
            if (!await dS(i, ce, re.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: ee,
                repairAttemptsUsed: ne,
                elapsedMs: i.now() - M
              };
            continue;
          }
          const I = i.now() - M, oe = x(
            C,
            de.kind,
            de.message,
            "",
            ee,
            I
          );
          return {
            ok: !1,
            failureKind: de.kind,
            reason: de.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: ee,
            repairAttemptsUsed: ne,
            elapsedMs: I,
            diagnostic: oe
          };
        }
      }
    } finally {
      (ie = C.token) == null || ie.signal.removeEventListener("abort", W), D == null || D.removeEventListener("abort", se);
    }
  }
  function E(C = "Cancelled pending debounced sub-API request") {
    if (y !== null && (i.clearTimeout(y), y = null), b) {
      const D = b;
      b = null, D({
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
      return F(C);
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
      }) : new Promise((D) => {
        b = D, y = i.setTimeout(() => {
          y = null, b = null;
          const M = o();
          _ = M, F(C, M.signal).then((U) => {
            _ === M && (_ = null), D(U);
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
const Ks = 40, fd = 20, gS = 2;
function dl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function vt(n, i, o) {
  return typeof n == "number" && Number.isFinite(n) && n >= i && n <= o;
}
function wa(n, i, o) {
  return typeof n == "string" && n.length >= i && n.length <= o;
}
function dd(n) {
  return n <= -25 ? "hostile" : n >= 70 ? "bonded" : n >= 25 ? "friendly" : "neutral";
}
function nv(n, i, o, r, c) {
  const f = r > c, d = n <= Math.floor(i * 0.2), m = o <= 0, g = [];
  return f && g.push("ENCUMBERED"), d && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: f, criticalHp: d, exhausted: m, derivedTags: g };
}
function hS(n) {
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    if (i.length >= Ks) break;
    if (!dl(o) || !wa(o.id, 1, 64) || !wa(o.name, 1, 64) || !vt(o.qty, 1, 9999))
      continue;
    const r = o.weight !== void 0 && vt(o.weight, 0, 500) ? o.weight : void 0;
    i.push({
      id: o.id,
      name: o.name,
      qty: Math.floor(o.qty),
      ...r !== void 0 ? { weight: r } : {}
    });
  }
  return i;
}
function pS(n) {
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    if (i.length >= fd) break;
    if (!dl(o) || !wa(o.actorId, 1, 64) || !wa(o.name, 1, 64) || !vt(o.affinity, -100, 100))
      continue;
    const r = Math.round(o.affinity);
    i.push({
      actorId: o.actorId,
      name: o.name,
      affinity: r,
      tier: dd(r)
    });
  }
  return i;
}
function vS(n) {
  if (!Array.isArray(n))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (n.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const i = [];
  for (const o of n) {
    if (!dl(o))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!wa(o.id, 1, 64) || !wa(o.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!vt(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (o.weight !== void 0 && !vt(o.weight, 0, 500))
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
function yS(n) {
  if (!Array.isArray(n))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (n.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const i = [];
  for (const o of n) {
    if (!dl(o))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!wa(o.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!vt(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    i.push({ id: o.id, qty: Math.floor(o.qty) });
  }
  return { ok: !0, value: i };
}
function bS(n) {
  if (!Array.isArray(n))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (n.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const i = [];
  for (const o of n) {
    if (!dl(o))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!wa(o.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (o.name !== void 0 && !wa(o.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!vt(o.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    i.push({
      actorId: o.actorId,
      ...o.name !== void 0 ? { name: o.name } : {},
      affinityDelta: o.affinityDelta
    });
  }
  return { ok: !0, value: i };
}
function xS(n) {
  return dl(n) && typeof n.hp == "number" && typeof n.maxHp == "number" && typeof n.encumbered == "boolean" && typeof n.criticalHp == "boolean" && typeof n.exhausted == "boolean";
}
function SS() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: gS,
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
      if (!dl(n) || !vt(n.hp, 0, 9999) || !vt(n.maxHp, 1, 9999) || !vt(n.load, 0, 9999) || !vt(n.maxLoad, 1, 9999))
        return o;
      const r = Math.min(n.hp, n.maxHp), c = n.maxHp, f = vt(n.maxMp, 1, 9999) ? n.maxMp : o.maxMp, d = vt(n.mp, 0, f) ? n.mp : Math.min(o.mp, f), m = vt(n.maxStamina, 1, 9999) ? n.maxStamina : o.maxStamina, g = vt(n.stamina, 0, m) ? n.stamina : Math.min(o.stamina, m), h = vt(n.gold, 0, 9999999) ? Math.floor(n.gold) : o.gold, v = n.load, y = n.maxLoad, b = nv(r, c, g, v, y);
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
        inventory: hS(n.inventory),
        relationships: pS(n.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Ks,
        relationships: fd
      },
      validate(n) {
        if (!dl(n))
          return { ok: !1, reason: "Delta must be an object" };
        const i = n.hpDelta, o = n.mpDelta, r = n.staminaDelta, c = n.goldDelta, f = n.loadDelta;
        if (i !== void 0 && !vt(i, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (o !== void 0 && !vt(o, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (r !== void 0 && !vt(r, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (c !== void 0 && !vt(c, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (f !== void 0 && !vt(f, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let d;
        if (n.inventoryAdd !== void 0) {
          const h = vS(n.inventoryAdd);
          if (!h.ok) return h;
          d = h.value;
        }
        let m;
        if (n.inventoryRemove !== void 0) {
          const h = yS(n.inventoryRemove);
          if (!h.ok) return h;
          m = h.value;
        }
        let g;
        if (n.relationshipDeltas !== void 0) {
          const h = bS(n.relationshipDeltas);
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
          }) : g.size < Ks && g.set(_.id, {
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
            const x = Math.max(-100, Math.min(100, Math.round(N.affinity + _.affinityDelta)));
            v.set(_.actorId, {
              actorId: N.actorId,
              name: _.name ?? N.name,
              affinity: x,
              tier: dd(x)
            });
          } else if (v.size < fd) {
            const x = Math.max(-100, Math.min(100, Math.round(_.affinityDelta)));
            v.set(_.actorId, {
              actorId: _.actorId,
              name: _.name ?? _.actorId,
              affinity: x,
              tier: dd(x)
            });
          }
        }
      const y = [...v.values()], b = nv(r, n.maxHp, f, m, n.maxLoad);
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
      const i = n.derivedTags.map((f) => `[${f}]`).join(" "), o = i.length > 0 ? ` ${i}` : "", r = n.inventory.length > 0 ? ` | Bag ${n.inventory.length}/${Ks}` : "", c = n.relationships.length > 0 ? ` | Rel ${n.relationships.map((f) => `${f.name}:${f.affinity}(${f.tier})`).join(",")}` : "";
      return `HP ${n.hp}/${n.maxHp} | MP ${n.mp}/${n.maxMp} | STA ${n.stamina}/${n.maxStamina} | Gold ${n.gold} | Load ${n.load}/${n.maxLoad}${r}${c}${o}`;
    },
    postCommit(n, i) {
      const o = n["core-stats-ref"];
      if (!xS(o))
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
const Wo = "mvu-base", _S = "1.0.0", AS = 1, CS = {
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
function ES(n, i) {
  const o = [];
  for (const [r, c] of Object.entries(n.roles)) {
    const f = c.hpCurrent !== void 0 && c.hpMax !== void 0 ? ` | HP:${c.hpCurrent}/${c.hpMax}` : "", d = n.loreLog.filter((g) => g.name === r).slice(-3).map((g) => `[${g.time}] ${g.text}`).join("；"), m = [
      `角色 ${r}：${c.camp} | ${c.panel}${f} | 好感:${c.affinity} | 状态:${c.status}`,
      ...d ? [`近期履历：${d}`] : []
    ].join(`
`);
    o.push({
      id: `${Wo}:role:${r}`,
      pluginId: Wo,
      scope: "global",
      keys: [r],
      priority: 40,
      content: m,
      tags: ["role", c.camp]
    });
  }
  return o;
}
const NS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), TS = /* @__PURE__ */ new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]), av = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), a0 = /[（(]\s*护盾\s*[）)]/, MS = /[（(]\s*载具\s*[）)]/, l0 = /[（(]\s*战时\s*[）)]/, i0 = /[（(]\s*负面\s*[）)]/, kS = /[（(]\s*永久\s*[）)]/, DS = /[（(]\s*底线\s*[）)]/, OS = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, o0 = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, r0 = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, s0 = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function fn(n) {
  return NS.has(n);
}
function Sd(n) {
  return kS.test(n);
}
function u0(n) {
  return a0.test(n);
}
function c0(n) {
  return MS.test(n);
}
function wS(n) {
  return !Sd(n) && (a0.test(n) || l0.test(n));
}
function RS(n) {
  return !Sd(n) && (i0.test(n) || l0.test(n));
}
function jS(n) {
  return i0.test(n);
}
function Zs(n) {
  const i = n.replace(DS, "").trim();
  return i.length > 0 ? i : n.trim();
}
function md(n) {
  return n.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function f0(n) {
  const i = n.match(o0);
  if (i && i[2] !== void 0)
    return { value: Number(i[2]), kind: "named" };
  const o = n.match(r0);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "lead" };
  const r = n.match(s0);
  return r && r[2] !== void 0 ? { value: Number(r[2]), kind: "unit" } : null;
}
function US(n, i, o) {
  const r = Math.max(0, Math.floor(o)), c = i.kind === "named" ? o0 : i.kind === "lead" ? r0 : s0;
  return n.replace(c, (f, d) => `${d}${String(r)}`);
}
function Js(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function Vn(n, i, o = !1) {
  if (!i)
    return null;
  if (Object.prototype.hasOwnProperty.call(n, i))
    return i;
  const r = Js(i);
  if (!r.core)
    return null;
  const c = [];
  for (const f of Object.keys(n)) {
    const d = Js(f);
    d.core === r.core && (r.quality && d.quality && r.quality !== d.quality || o && r.note && d.note && r.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function d0(n) {
  const i = n.trim();
  if (TS.has(i.toLowerCase()) || OS.test(i))
    return !0;
  if (u0(i) || c0(i)) {
    const o = f0(i);
    if (!o || !Number.isFinite(o.value) || o.value <= 0)
      return !0;
  }
  return !1;
}
function zS(n, i) {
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
        tags: c.map(([d, m]) => `${jS(m) ? "⚠ " : ""}${d}: ${m}`)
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
    panelId: `${Wo}-panel`,
    pluginId: Wo,
    title: "基础档案与环境",
    subtitle: n.env.location,
    order: 10,
    badge: `💰${n.gold}`,
    sections: r
  };
}
const $S = [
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
`), LS = [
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
`), ru = 32, su = 20, uu = 24, cu = 32, fu = 8, du = 20;
function qn(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function en(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(n);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Ta(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function qo(n, i, o) {
  const r = Object.keys(n);
  if (r.length > i)
    return `${o} exceeds max entries (${i})`;
  for (const c of r)
    if (fn(c) || c.trim().length === 0 || c.length > 80)
      return `${o} contains invalid or forbidden key '${c}'`;
  return null;
}
function BS(n) {
  if (!qn(n))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let i;
  if (n.env !== void 0) {
    if (!qn(n.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const b of ["time", "location", "currentGoal", "locationNote"])
      if (n.env[b] !== void 0) {
        const _ = Ta(n.env[b], 160, `env.${b}`);
        if (!_.ok) return _;
        y[b] = _.value;
      }
    i = y;
  }
  let o;
  if (n.protagonistName !== void 0) {
    const y = Ta(n.protagonistName, 60, "protagonistName");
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
    if (!qn(n.baselineMeters))
      return { ok: !1, reason: "baselineMeters must be a plain object" };
    const y = qo(n.baselineMeters, fu, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [b, _] of Object.entries(n.baselineMeters)) {
      if (!qn(_))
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
    if (!qn(n.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = qo(n.buffsSet, ru, "buffsSet");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [b, _] of Object.entries(n.buffsSet))
      if (_ === null)
        d[b] = null;
      else {
        const N = Ta(_, 180, `buffsSet.${b}`);
        if (!N.ok) return N;
        d[b] = N.value;
      }
  }
  let m;
  if (n.tasksSet !== void 0) {
    if (!qn(n.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = qo(n.tasksSet, su, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [b, _] of Object.entries(n.tasksSet)) {
      if (_ === null) {
        m[b] = null;
        continue;
      }
      if (!qn(_))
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
        const x = Ta(_.note, 160, `tasksSet.${b}.note`);
        if (!x.ok) return x;
        N.note = x.value;
      }
      m[b] = N;
    }
  }
  let g;
  if (n.rolesSet !== void 0) {
    if (!qn(n.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = qo(n.rolesSet, uu, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [b, _] of Object.entries(n.rolesSet)) {
      if (_ === null) {
        g[b] = null;
        continue;
      }
      if (!qn(_))
        return { ok: !1, reason: `rolesSet.${b} must be an object or null` };
      const N = {};
      if (_.camp !== void 0) {
        if (_.camp !== "友方" && _.camp !== "敌方" && _.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${b}.camp must be 友方|敌方|中立` };
        N.camp = _.camp;
      }
      if (_.panel !== void 0) {
        const x = Ta(_.panel, 80, `rolesSet.${b}.panel`);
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
        const x = Ta(_.status, 120, `rolesSet.${b}.status`);
        if (!x.ok) return x;
        N.status = x.value;
      }
      g[b] = N;
    }
  }
  let h;
  if (n.skillsSet !== void 0) {
    if (!qn(n.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = qo(n.skillsSet, cu, "skillsSet");
    if (y) return { ok: !1, reason: y };
    h = {};
    for (const [b, _] of Object.entries(n.skillsSet))
      if (_ === null)
        h[b] = null;
      else {
        const N = Ta(_, 180, `skillsSet.${b}`);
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
      if (!qn(b))
        return { ok: !1, reason: `loreAdd[${y}] must be an object` };
      const _ = Ta(b.name, 60, `loreAdd[${y}].name`);
      if (!_.ok || _.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const N = Ta(b.text, 120, `loreAdd[${y}].text`);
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
const lv = /倒地|濒死/, HS = /倒地|濒死|战后负伤/;
function m0() {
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
function oa(n, i) {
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
function IS(n) {
  const i = m0();
  if (!cn(n))
    return i;
  let o = i.env;
  cn(n.env) && (o = {
    time: typeof n.env.time == "string" && n.env.time.trim().length > 0 ? n.env.time.slice(0, 160) : i.env.time,
    location: typeof n.env.location == "string" && n.env.location.trim().length > 0 ? md(n.env.location.slice(0, 160)) : i.env.location,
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
        displayName: typeof _.displayName == "string" && _.displayName.trim().length > 0 ? _.displayName.trim() : Zs(b),
        current: x,
        max: N
      };
    }
  const d = {};
  if (cn(n.buffs))
    for (const [b, _] of Object.entries(n.buffs))
      fn(b) || typeof _ != "string" || d0(_) || (d[b] = _.slice(0, 180));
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
      const N = _.camp === "友方" || _.camp === "敌方" || _.camp === "中立" ? _.camp : "中立", x = typeof _.hpMax == "number" && Number.isFinite(_.hpMax) ? Ve(_.hpMax, 1, 1e5) : void 0, w = typeof _.hpCurrent == "number" && Number.isFinite(_.hpCurrent) ? Ve(_.hpCurrent, 0, x ?? 1e5) : void 0;
      g[b] = {
        camp: N,
        panel: typeof _.panel == "string" ? _.panel.slice(0, 80) : "平民",
        ...w !== void 0 ? { hpCurrent: w } : {},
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
    for (const b of n.loreLog.slice(-du))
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
    baselineMeters: oa(f, fu),
    buffs: oa(d, ru),
    tasks: oa(m, su),
    roles: oa(g, uu),
    skills: oa(h, cu),
    loreLog: v,
    config: { autoBaselineCollapse: y }
  };
}
function g0(n, i) {
  if (Object.prototype.hasOwnProperty.call(n, i))
    return i;
  const o = Zs(i), r = Object.keys(n).filter((c) => Zs(c) === o);
  return r.length === 1 && r[0] !== void 0 ? r[0] : i;
}
function h0(n, i, o, r) {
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
    fn(o) || d0(r) || (i[o] = r);
  return oa(i, ru);
}
function PS(n, i) {
  const o = n.trim();
  if (o === "主角") return !0;
  const r = Js(o).core, c = Js(i).core;
  return !!(c && (o === i || r === c));
}
function p0(n, i, o) {
  var N, x, w, F;
  const r = {
    time: ((N = i.env) == null ? void 0 : N.time) !== void 0 && !av.has(i.env.time.trim()) ? i.env.time.trim() : n.env.time,
    location: ((x = i.env) == null ? void 0 : x.location) !== void 0 && !av.has(i.env.location.trim()) ? md(i.env.location) : md(n.env.location),
    currentGoal: ((w = i.env) == null ? void 0 : w.currentGoal) !== void 0 ? i.env.currentGoal.trim() : n.env.currentGoal,
    locationNote: ((F = i.env) == null ? void 0 : F.locationNote) !== void 0 ? i.env.locationNote.trim() : n.env.locationNote
  }, c = i.protagonistName !== void 0 && i.protagonistName.trim().length > 0 ? i.protagonistName.trim() : n.protagonistName;
  let f = n.gold;
  i.goldSet !== void 0 ? f = Ve(i.goldSet, 0, 1e8) : i.goldDelta !== void 0 && (f = Ve(n.gold + i.goldDelta, 0, 1e8));
  const d = { ...n.baselineMeters };
  if (i.baselineMeters)
    for (const [E, C] of Object.entries(i.baselineMeters)) {
      if (fn(E)) continue;
      const D = g0(d, E), M = d[D], U = C.max !== void 0 ? Ve(C.max, 1, 1e4) : (M == null ? void 0 : M.max) ?? 10;
      let O = (M == null ? void 0 : M.current) ?? U;
      C.current !== void 0 ? O = Ve(C.current, 0, U) : C.delta !== void 0 ? O = Ve(O + C.delta, 0, U) : O = Ve(O, 0, U), d[D] = {
        key: D,
        displayName: (M == null ? void 0 : M.displayName) ?? Zs(D),
        current: O,
        max: U
      };
    }
  const m = { ...n.buffs };
  if (i.buffsSet) {
    for (const [E, C] of Object.entries(i.buffsSet))
      if (!fn(E))
        if (C === null) {
          const D = Vn(m, E, !1);
          D && delete m[D];
        } else {
          const D = Vn(m, E, !0);
          m[D ?? E] = C;
        }
  }
  const g = h0(
    n.baselineMeters,
    d,
    m,
    n.config.autoBaselineCollapse
  ), h = { ...n.tasks };
  if (i.tasksSet)
    for (const [E, C] of Object.entries(i.tasksSet)) {
      if (fn(E)) continue;
      if (C === null) {
        const W = Vn(h, E, !1);
        W && delete h[W];
        continue;
      }
      const D = Vn(h, E, !0) ?? E, M = h[D], U = C.maxProgress !== void 0 ? Ve(C.maxProgress, 1, 100) : (M == null ? void 0 : M.maxProgress) ?? 3, O = C.maxRisk !== void 0 ? Ve(C.maxRisk, 1, 100) : (M == null ? void 0 : M.maxRisk) ?? 3, X = C.progress !== void 0 ? Ve(C.progress, 0, U) : Ve(((M == null ? void 0 : M.progress) ?? 0) + (C.progressDelta ?? 0), 0, U), re = C.risk !== void 0 ? Ve(C.risk, 0, O) : Ve(((M == null ? void 0 : M.risk) ?? 0) + (C.riskDelta ?? 0), 0, O);
      h[D] = {
        progress: X,
        maxProgress: U,
        risk: re,
        maxRisk: O,
        note: C.note !== void 0 ? C.note : (M == null ? void 0 : M.note) ?? ""
      };
    }
  const v = { ...n.roles };
  if (i.rolesSet)
    for (const [E, C] of Object.entries(i.rolesSet)) {
      if (fn(E) || PS(E, c)) continue;
      if (C === null) {
        const re = Vn(v, E, !1);
        re && delete v[re];
        continue;
      }
      const D = Vn(v, E, !0) ?? E, M = v[D], U = C.hpMax !== void 0 ? Ve(C.hpMax, 1, 1e5) : M == null ? void 0 : M.hpMax, O = C.hpCurrent !== void 0 ? Ve(C.hpCurrent, 0, U ?? 1e5) : (M == null ? void 0 : M.hpCurrent) !== void 0 && U !== void 0 ? Ve(M.hpCurrent, 0, U) : M == null ? void 0 : M.hpCurrent, X = C.affinity !== void 0 ? Ve(C.affinity, -100, 100) : Ve(((M == null ? void 0 : M.affinity) ?? 0) + (C.affinityDelta ?? 0), -100, 100);
      v[D] = {
        camp: C.camp ?? (M == null ? void 0 : M.camp) ?? "中立",
        panel: C.panel ?? (M == null ? void 0 : M.panel) ?? "平民",
        ...O !== void 0 ? { hpCurrent: O } : {},
        ...U !== void 0 ? { hpMax: U } : {},
        affinity: X,
        status: C.status ?? (M == null ? void 0 : M.status) ?? "在场"
      };
    }
  const y = { ...n.skills };
  if (i.skillsSet) {
    for (const [E, C] of Object.entries(i.skillsSet))
      if (!fn(E))
        if (C === null || C.trim().length === 0) {
          const D = Vn(y, E, !1);
          D && delete y[D];
        } else {
          const D = Vn(y, E, !0);
          y[D ?? E] = C;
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
      baselineMeters: oa(d, fu),
      buffs: ql(m),
      tasks: oa(h, su),
      roles: oa(v, uu),
      skills: oa(y, cu),
      loreLog: b.slice(-du),
      config: n.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function qS(n, i, o) {
  const r = p0(n, i);
  return r.rejected ? n : r.nextState;
}
function VS(n, i, o, r) {
  if (i === "adjust_gold") {
    const c = o.delta;
    if (typeof c != "number" || !Number.isFinite(c))
      return { rejected: !0, reason: "adjust_gold requires a finite numeric delta" };
    const f = Math.round(n.gold + c);
    if (f < 0)
      return { rejected: !0, reason: `Insufficient gold: have ${n.gold}, need ${Math.abs(Math.round(c))}` };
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
    const d = g0(n.baselineMeters, c), m = n.baselineMeters[d];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${c}` };
    const g = Ve(m.current + f, 0, m.max), h = {
      ...n.baselineMeters,
      [d]: { ...m, current: g }
    }, v = { ...n.buffs }, y = h0(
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
    const d = [...n.loreLog, { name: c, text: f, time: n.env.time }].slice(-du);
    return {
      nextState: { ...n, loreLog: d },
      actionFacts: [{ summary: `Lore(${c}): ${f}`, tags: ["lore"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported mvu-base action: ${i}` };
}
function GS(n, i, o) {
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
        const _ = f0(b);
        !_ || !Number.isFinite(_.value) || _.value <= 0 || (_.value > c ? (f[y] = US(b, _, _.value - c), c = 0) : (c -= _.value, delete f[y], v && d.push(y)));
      }
    };
    m(u0, !1), c > 0 && m(c0, !0);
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
      wS(m) || (r[d] = m);
    const c = { ...n.roles }, f = i.payload.allies;
    if (cn(f))
      for (const [d, m] of Object.entries(f)) {
        if (!cn(m)) continue;
        const g = Vn(c, d, !1);
        if (!g) continue;
        const h = c[g];
        if (!h) continue;
        const v = typeof m.hp == "number" && Number.isFinite(m.hp) ? Math.max(0, Math.round(m.hp)) : void 0, y = typeof m.maxHp == "number" && Number.isFinite(m.maxHp) ? Math.max(1, Math.round(m.maxHp)) : h.hpMax;
        if (v === void 0) continue;
        let b = h.status;
        v <= 0 && !lv.test(b) ? b = "倒地濒死" : v > 0 && lv.test(b) && (b = "战后负伤"), c[g] = {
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
      RS(d) || (r[f] = d);
    const c = { ...n.roles };
    for (const [f, d] of Object.entries(c)) {
      if (d.camp !== "友方" || d.hpMax === void 0) continue;
      const m = HS.test(d.status) ? "休整完毕" : d.status;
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
    const c = { ...n.skills }, f = Vn(c, r, !1);
    f && delete c[f];
    const d = { ...n.buffs }, m = Vn(d, r, !1);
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
function YS(n) {
  const i = [
    `${n.env.time} | ${n.env.location}`,
    `目标:${n.env.currentGoal}`,
    `金钱:${n.gold}`
  ], o = Object.values(n.baselineMeters);
  o.length > 0 && i.push(
    `底线:${o.map((f) => `${f.displayName}${f.current}/${f.max}`).join(",")}`
  );
  const r = Object.keys(n.buffs);
  r.length > 0 && i.push(`Buff:${r.slice(0, 6).join(",")}`);
  const c = Object.entries(n.tasks);
  return c.length > 0 && i.push(
    `任务:${c.slice(0, 4).map(([f, d]) => `${f}(${d.progress}/${d.maxProgress}|险${d.risk}/${d.maxRisk})`).join(",")}`
  ), i.join(" | ");
}
function XS() {
  return {
    id: Wo,
    version: _S,
    schemaVersion: AS,
    manifest: CS,
    gmPrompt: $S,
    initialState: m0,
    migrate: (n) => IS(n),
    extractionSpec: {
      promptHint: LS,
      collectionCaps: {
        buffs: ru,
        tasks: su,
        roles: uu,
        skills: cu,
        baselineMeters: fu,
        loreLog: du
      },
      validate: BS
    },
    reduce: qS,
    reduceV2: p0,
    handleAction: VS,
    handleEvent: GS,
    buildCodexEntries: ES,
    buildDeclarativePanel: zS,
    formatSummary: YS
  };
}
const er = "d20-combat", FS = "1.0.0", KS = 1, QS = {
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
function ZS(n, i) {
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
      id: `${er}:active_encounter`,
      pluginId: er,
      scope: "global",
      keys: ["战斗", ...Object.keys(n.encounter.enemies)],
      alwaysOn: !0,
      priority: 90,
      content: c,
      tags: ["combat"]
    }
  ];
}
const _d = 2, Ad = 12, v0 = "无(徒手1d4钝击|力或敏)", Ws = "无(基础AC10+敏调)", JS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Li(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Ht(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(n);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Qo(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function iv(n, i, o) {
  if (!Li(n))
    return { ok: !1, reason: `${o} must be a plain object` };
  const r = Object.keys(n);
  if (r.length > i)
    return { ok: !1, reason: `${o} exceeds cap (${i})` };
  const c = {};
  for (const f of r) {
    if (JS.has(f) || f.trim().length === 0 || f.length > 60)
      return { ok: !1, reason: `${o} has invalid key '${f}'` };
    const d = n[f];
    if (d === null) {
      c[f] = null;
      continue;
    }
    if (!Li(d))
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
      const g = Qo(d.action, 140, `${o}.${f}.action`);
      if (!g.ok) return g;
      m.action = g.value;
    }
    if (d.status !== void 0) {
      const g = Qo(d.status, 100, `${o}.${f}.status`);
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
function WS(n) {
  if (!Li(n))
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
    const x = Qo(n.roleTitle, 60, "roleTitle");
    if (!x.ok) return x;
    h = x.value;
  }
  let v;
  if (n.weapon !== void 0) {
    const x = Qo(n.weapon, 120, "weapon");
    if (!x.ok) return x;
    v = x.value;
  }
  let y;
  if (n.armor !== void 0) {
    const x = Qo(n.armor, 120, "armor");
    if (!x.ok) return x;
    y = x.value;
  }
  let b;
  if (n.attributes !== void 0) {
    if (!Li(n.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const x = {};
    for (const w of ["str", "dex", "con", "int", "wis", "cha"])
      if (n.attributes[w] !== void 0) {
        const F = Ht(n.attributes[w], 1, 30, `attributes.${w}`);
        if (!F.ok) return F;
        x[w] = F.value;
      }
    b = x;
  }
  let _;
  if (n.rest !== void 0) {
    if (!Li(n.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (n.rest.mode !== "short" && n.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let x;
    if (n.rest.explicitRoll !== void 0) {
      const w = Ht(n.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!w.ok) return w;
      x = w.value;
    }
    _ = {
      mode: n.rest.mode,
      ...x !== void 0 ? { explicitRoll: x } : {}
    };
  }
  let N;
  if (n.encounter !== void 0) {
    if (!Li(n.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const x = {};
    if (n.encounter.active !== void 0) {
      if (typeof n.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      x.active = n.encounter.active;
    }
    if (n.encounter.round !== void 0) {
      const w = Ht(n.encounter.round, 0, 999, "encounter.round");
      if (!w.ok) return w;
      x.round = w.value;
    }
    if (n.encounter.initiativeOwner !== void 0) {
      const w = n.encounter.initiativeOwner;
      if (w !== "player" && w !== "enemy" && w !== "none")
        return { ok: !1, reason: "encounter.initiativeOwner must be player|enemy|none" };
      x.initiativeOwner = w;
    }
    if (n.encounter.alliesSet !== void 0) {
      const w = iv(n.encounter.alliesSet, _d, "encounter.alliesSet");
      if (!w.ok) return w;
      x.alliesSet = w.value;
    }
    if (n.encounter.enemiesSet !== void 0) {
      const w = iv(
        n.encounter.enemiesSet,
        Ad,
        "encounter.enemiesSet"
      );
      if (!w.ok) return w;
      x.enemiesSet = w.value;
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
function tn(n) {
  return Math.floor((n - 10) / 2);
}
function b0(n, i, o) {
  return Math.max(0, 8 + Math.max(0, n) + Math.max(tn(i), tn(o)));
}
function e_(n, i = y0) {
  let o = i[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const r of i)
    n >= r.exp && (o = r);
  return o;
}
const ov = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Xf(n, i, o = null, r = null) {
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
  let x = 0, w = !1, F = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(c) && (!_ || v !== null) && (x += Math.min(m, N), w = !0);
  const E = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: tn(i.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: tn(i.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: tn(i.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: tn(i.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: tn(i.cha) }
  ];
  for (const D of E)
    D.re.test(c) && (x += D.mod, F = !0);
  !w && F && y !== null && (x = Math.min(x, y));
  let C = 0;
  if (o) {
    const D = (M) => {
      if (!M || !r || r.length === 0) return !1;
      for (const U of r)
        if (U.length >= 2 && M.includes(U)) return !0;
      return !1;
    };
    for (const [M, U] of Object.entries(o)) {
      if (ov.test(M) || !U.trim()) continue;
      const O = D(M);
      for (const X of U.split(/[|｜,，;；\n]+/)) {
        if (!X || ov.test(X)) continue;
        const re = O || D(X);
        for (const W of X.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const se = W[1] === "-";
          if (se && re) continue;
          const le = Number(W[2]) || 0;
          C += se ? -le : le;
        }
      }
    }
  }
  return Math.max(0, d + x + C);
}
function x0(n, i, o, r, c = Ws) {
  const f = Xf(n, i, o, r);
  return f !== null ? f : Xf(c, i, o, r) ?? Xf(Ws, i, o, r) ?? Math.max(0, 10 + tn(i.dex));
}
const t_ = /[（(]\s*护盾\s*[）)]/, n_ = /[（(]\s*载具\s*[）)]/, a_ = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, l_ = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, i_ = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function rv(n) {
  const i = n.match(a_);
  if (i && i[2] !== void 0) return Number(i[2]);
  const o = n.match(l_);
  if (o && o[2] !== void 0) return Number(o[2]);
  const r = n.match(i_);
  return r && r[2] !== void 0 ? Number(r[2]) : 0;
}
function o_(n, i) {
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
    if (!t_.test(d)) continue;
    const m = rv(d);
    if (m <= 0) continue;
    const g = Math.min(m, r);
    c += g, r -= g;
  }
  for (const d of Object.values(i)) {
    if (r <= 0) break;
    if (!n_.test(d)) continue;
    const m = rv(d);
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
function sv(n, i) {
  if (!i || n.maxHp <= 0 || n.hp <= 0)
    return n;
  const o = n.hp <= n.maxHp * 0.5;
  return o && n.status.includes("围攻") ? { ...n, status: n.status.replace("围攻", "崩溃") } : !o && n.status.includes("崩溃") ? { ...n, status: n.status.replace("崩溃", "围攻") } : n;
}
function Ui(n, i) {
  const o = tn(i);
  return `${n} ${i}(${o >= 0 ? "+" : ""}${o})`;
}
function r_(n, i) {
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
            Ui("力", n.attributes.str),
            Ui("敏", n.attributes.dex),
            Ui("体", n.attributes.con),
            Ui("智", n.attributes.int),
            Ui("感", n.attributes.wis),
            Ui("魅", n.attributes.cha)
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
    panelId: `${er}-panel`,
    pluginId: er,
    title: "D20 战斗与成长",
    subtitle: n.encounter.active ? `战中 R${n.encounter.round}` : "非战态",
    order: 20,
    badge: `LV.${n.level} AC${n.ac}`,
    sections: o
  };
}
const s_ = [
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
`), u_ = [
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
  defaultWeapon: v0,
  defaultArmor: Ws,
  defaultRoleTitle: "冒险者"
}, Ii = {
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
    weapon: v0,
    armor: Ws,
    attributes: n,
    encounter: Ii,
    config: Bt
  };
}
function Vl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function et(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function c_(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  if (!Vl(i) || !Vl(i.buffs)) return null;
  const o = {};
  for (const [r, c] of Object.entries(i.buffs))
    typeof c == "string" && (o[r] = c);
  return o;
}
function f_(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  return !Vl(i) || !Vl(i.roles) ? null : new Set(Object.keys(i.roles));
}
function d_(n) {
  const i = [];
  for (const o of Object.keys(n)) {
    const r = o.trim();
    r.length >= 2 && i.push(r);
  }
  return i;
}
function _0(n) {
  const i = {};
  for (const [o, r] of Object.entries(n))
    i[o] = { hp: r.hp, maxHp: r.maxHp };
  return i;
}
function uv(n, i, o) {
  const r = o.maxHp !== void 0 ? et(o.maxHp, 1, 1e5) : (i == null ? void 0 : i.maxHp) ?? 10, c = o.hp !== void 0 ? o.hp : i !== void 0 ? i.hp + (o.hpDelta ?? 0) : r, f = et(c, 0, r), d = o.count !== void 0 ? et(o.count, 0, 999) : i == null ? void 0 : i.count, m = o.maxCount !== void 0 ? et(o.maxCount, 1, 999) : i == null ? void 0 : i.maxCount, g = o.isConstruct !== void 0 ? o.isConstruct : i == null ? void 0 : i.isConstruct;
  return {
    name: n,
    hp: f,
    maxHp: r,
    ac: o.ac !== void 0 ? et(o.ac, 0, 60) : (i == null ? void 0 : i.ac) ?? 10,
    dc: o.dc !== void 0 ? et(o.dc, 0, 60) : (i == null ? void 0 : i.dc) ?? 10,
    action: o.action ?? (i == null ? void 0 : i.action) ?? "普攻(1d6|钝击|vsAC)",
    status: o.status ?? (i == null ? void 0 : i.status) ?? "正常",
    ...d !== void 0 ? { count: d } : {},
    ...m !== void 0 ? { maxCount: m } : {},
    ...g !== void 0 ? { isConstruct: g } : {}
  };
}
function m_(n) {
  const i = S0();
  if (!Vl(n))
    return i;
  const o = Vl(n.attributes) ? n.attributes : {}, r = {
    str: typeof o.str == "number" ? et(o.str, 1, 30) : i.attributes.str,
    dex: typeof o.dex == "number" ? et(o.dex, 1, 30) : i.attributes.dex,
    con: typeof o.con == "number" ? et(o.con, 1, 30) : i.attributes.con,
    int: typeof o.int == "number" ? et(o.int, 1, 30) : i.attributes.int,
    wis: typeof o.wis == "number" ? et(o.wis, 1, 30) : i.attributes.wis,
    cha: typeof o.cha == "number" ? et(o.cha, 1, 30) : i.attributes.cha
  }, c = typeof n.maxHp == "number" ? et(n.maxHp, 1, 1e5) : i.maxHp, f = typeof n.hp == "number" ? et(n.hp, 0, c) : c, d = typeof n.maxMp == "number" ? et(n.maxMp, 0, 1e5) : i.maxMp, m = typeof n.mp == "number" ? et(n.mp, 0, d) : d, g = typeof n.level == "number" ? et(n.level, 1, 20) : i.level, h = typeof n.pb == "number" ? et(n.pb, 0, 20) : i.pb, v = typeof n.exp == "number" ? et(n.exp, 0, 1e7) : i.exp, y = typeof n.weapon == "string" && n.weapon.trim().length > 0 ? n.weapon.slice(0, 120) : i.weapon, b = typeof n.armor == "string" && n.armor.trim().length > 0 ? n.armor.slice(0, 120) : i.armor, _ = typeof n.ac == "number" ? et(n.ac, 0, 60) : x0(b, r, null, null), N = typeof n.dc == "number" ? et(n.dc, 0, 60) : b0(h, r.wis, r.con), x = Vl(n.config) ? n.config : {}, w = {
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
    protagonistMinHP: typeof x.protagonistMinHP == "number" ? et(x.protagonistMinHP, 0, 100) : Bt.protagonistMinHP,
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
    encounter: Ii,
    config: w
  };
}
function Gn(n, i, o) {
  var ge, ee, V, ne, te, ie;
  const r = [], c = [], f = n.config, d = c_(o), m = f_(o), g = {
    str: ((ge = i.attributes) == null ? void 0 : ge.str) ?? n.attributes.str,
    dex: ((ee = i.attributes) == null ? void 0 : ee.dex) ?? n.attributes.dex,
    con: ((V = i.attributes) == null ? void 0 : V.con) ?? n.attributes.con,
    int: ((ne = i.attributes) == null ? void 0 : ne.int) ?? n.attributes.int,
    wis: ((te = i.attributes) == null ? void 0 : te.wis) ?? n.attributes.wis,
    cha: ((ie = i.attributes) == null ? void 0 : ie.cha) ?? n.attributes.cha
  };
  let h = n.maxHp, v = n.hp, y = n.maxMp, b = n.mp, _ = n.level, N = i.pbSet !== void 0 ? et(i.pbSet, 0, 20) : n.pb;
  const x = et(n.exp + (i.expDelta ?? 0), 0, 1e7), w = i.roleTitle !== void 0 && i.roleTitle.trim().length > 0 ? i.roleTitle.trim() : n.roleTitle;
  if (f.autoCalcConHp) {
    const G = tn(g.con) - tn(n.attributes.con);
    G !== 0 && (h = Math.max(1, h + G * _), G > 0 ? v = Math.min(h, v + G * _) : v = Math.min(h, v));
  }
  let F = i.weapon !== void 0 ? i.weapon.trim() : n.weapon, E = i.armor !== void 0 ? i.armor.trim() : n.armor;
  f.autoDefaultEquipFill && ((!F || F === "无") && (F = f.defaultWeapon), (!E || E === "无") && (E = f.defaultArmor));
  let C = i.damage ?? 0, D = !!i.bypassShield;
  if (i.hpDelta !== void 0 && i.hpDelta < 0 && (C += Math.abs(i.hpDelta)), C > 0) {
    if (D)
      v = Math.max(0, v - C);
    else {
      const G = o_(C, d);
      G.absorbedByShield + G.absorbedByVehicle > 0 && r.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: C }
      }), v = Math.max(0, v - G.overflowToHp);
    }
    c.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: v - n.hp },
      tone: v <= 0 ? "critical" : "warning"
    });
  }
  i.hpDelta !== void 0 && i.hpDelta > 0 && (v = Math.min(h, v + i.hpDelta)), i.heal !== void 0 && i.heal > 0 && (v = Math.min(h, v + i.heal)), i.mpSet !== void 0 ? b = et(i.mpSet, 0, y) : i.mpDelta !== void 0 && (b = et(b + i.mpDelta, 0, y));
  const M = n.encounter.active;
  let U = n.encounter, O = n.encounter.allies, X = !1;
  if (i.encounter)
    if (i.encounter.clear)
      U = Ii, M && (X = !0);
    else {
      const G = { ...n.encounter.enemies };
      if (i.encounter.enemiesSet)
        for (const [T, I] of Object.entries(i.encounter.enemiesSet))
          I === null ? delete G[T] : G[T] = uv(T, G[T], I);
      const R = { ...n.encounter.allies };
      if (i.encounter.alliesSet)
        for (const [T, I] of Object.entries(i.encounter.alliesSet))
          I === null ? delete R[T] : (Object.keys(R).length < _d || T in R) && (R[T] = uv(T, R[T], I));
      for (const [T, I] of Object.entries(G)) {
        if (I.hp <= 0) {
          f.autoEnemyZeroPrune && delete G[T];
          continue;
        }
        G[T] = sv(I, f.autoSwarmState);
      }
      for (const [T, I] of Object.entries(R)) {
        if (I.hp <= 0) {
          if (f.autoEnemyZeroPrune) {
            const oe = m !== null ? m.has(T) : !1, ce = I.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${T} ${I.status}`);
            if (!oe && ce && !/倒地|濒死/.test(I.status)) {
              delete R[T];
              continue;
            }
            /倒地|濒死/.test(I.status) || (R[T] = { ...I, status: "倒地濒死" });
          }
          continue;
        }
        R[T] = sv(I, f.autoSwarmState);
      }
      O = R;
      const ae = Object.keys(G).length, de = i.encounter.active !== void 0 ? i.encounter.active : ae > 0;
      if (f.autoCombatClose && ae === 0 && (M || i.encounter.enemiesSet))
        U = Ii, X = !0;
      else {
        const T = {};
        for (const I of Object.keys(G).slice(0, Ad)) {
          const oe = G[I];
          oe && (T[I] = oe);
        }
        U = {
          active: de,
          round: i.encounter.round ?? (M ? n.encounter.round : 1),
          initiativeOwner: i.encounter.initiativeOwner ?? n.encounter.initiativeOwner,
          allies: R,
          enemies: T
        };
      }
    }
  let re = !1;
  if (f.autoProtagonistZeroDown && v <= 0 && (re = !0, f.protagonistMinHP > 0 && h >= f.protagonistMinHP && (v = f.protagonistMinHP), (n.hp > 0 || U.active) && (f.autoCombatClose && U.active && (O = U.allies, U = Ii, X = !0), r.push({ type: "combat.downed", payload: { hp: v } }))), X && r.push({
    type: "combat.closed",
    payload: {
      allies: _0(O)
    }
  }), i.rest && f.autoRestFormula) {
    const G = f.autoCalcConHp ? tn(g.con) : 0;
    if (i.rest.mode === "long")
      v = h, b = y, r.push({ type: "combat.rest.long", payload: {} });
    else {
      const R = i.rest.explicitRoll ?? (o ? o.rng.rollDice(1, 6)[0] ?? 4 : 4), ae = Math.max(1, R + G), de = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      v = Math.min(h, v + ae), b = Math.min(y, b + de);
    }
  }
  if (f.autoLevelUp) {
    const G = e_(x, y0);
    if (G.lvl > _) {
      const R = _, ae = G.lvl - R, de = f.autoCalcConHp ? tn(g.con) : 0, T = Math.max(1, 5 + de) * ae, I = 4 * ae;
      _ = G.lvl, f.autoSyncPB && (N = G.pb), h += T, y += I, re || (v = h, b = y);
      let oe = 0;
      for (let ce = R + 1; ce <= G.lvl; ce++)
        ce % 2 === 0 && oe++;
      r.push({
        type: "combat.level_up",
        payload: {
          fromLvl: R,
          toLvl: G.lvl,
          pb: N,
          gained: ae,
          evenLevels: oe,
          hpGain: T,
          mpGain: I
        }
      }), c.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: ae, maxHp: T, maxMp: I },
        tone: "positive"
      });
    }
  }
  const W = d_(U.enemies), se = f.autoCalcAC ? x0(E, g, d, W, f.defaultArmor) : n.ac, le = f.autoCalcDC ? b0(N, g.wis, g.con) : n.dc;
  return f.protagonistMinHP > 0 && h >= f.protagonistMinHP && v < f.protagonistMinHP && (v = f.protagonistMinHP), {
    nextState: {
      roleTitle: w,
      level: _,
      pb: N,
      exp: x,
      hp: et(v, 0, h),
      maxHp: h,
      mp: et(b, 0, y),
      maxMp: y,
      ac: se,
      dc: le,
      weapon: F,
      armor: E,
      attributes: g,
      encounter: U,
      config: f
    },
    ...r.length > 0 ? { events: r } : {},
    ...c.length > 0 ? { cues: c } : {}
  };
}
function g_(n, i, o) {
  const r = Gn(n, i);
  return r.rejected ? n : r.nextState;
}
function h_(n, i, o, r) {
  if (i === "apply_damage") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "apply_damage requires positive finite amount" };
    const f = o.bypassShield === !0, d = Gn(n, { damage: Math.round(c), bypassShield: f }, r);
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
    const f = Gn(n, { heal: Math.round(c) }, r);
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
    const c = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 6 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 6)[0] ?? 4, f = Gn(
      n,
      { rest: { mode: "short", explicitRoll: c } },
      r
    );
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
    const c = Gn(n, { rest: { mode: "long" } }, r);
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
    const f = Gn(n, { expDelta: Math.round(c) }, r);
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
    const c = Gn(n, { encounter: { clear: !0 } }, r);
    return c.rejected ? c : {
      ...c,
      actionFacts: [{ summary: "战斗已脱战收束", tags: ["combat"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported d20-combat action: ${i}` };
}
function p_(n, i, o) {
  if (i.type === "mvu.baseline.collapsed") {
    if (!n.encounter.active || !n.config.autoCombatClose)
      return { nextState: n };
    const r = _0(n.encounter.allies);
    return {
      nextState: {
        ...n,
        encounter: Ii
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
    return r === "weapon" ? Gn(n, { weapon: c || "无" }, o) : r === "armor" ? Gn(n, { armor: c || "无" }, o) : { nextState: n };
  }
  if (i.type === "items.carrier.depleted") {
    const r = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!r || !n.config.autoDefaultEquipFill)
      return { nextState: n };
    const c = n.weapon.includes(r), f = n.armor.includes(r);
    return !c && !f ? { nextState: n } : Gn(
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
function v_(n) {
  const i = `LV.${n.level} ${n.roleTitle}(PB+${n.pb}) | HP:${n.hp}/${n.maxHp} | MP:${n.mp}/${n.maxMp} | AC:${n.ac} | DC:${n.dc} | EXP:${n.exp}`;
  if (!n.encounter.active)
    return i;
  const o = Object.values(n.encounter.enemies).map((r) => `${r.name}(${r.hp}/${r.maxHp})`).join(",");
  return `${i} | 战中R${n.encounter.round}[${o || "无敌"}]`;
}
function y_() {
  return {
    id: er,
    version: FS,
    schemaVersion: KS,
    manifest: QS,
    gmPrompt: s_,
    initialState: S0,
    migrate: (n) => m_(n),
    extractionSpec: {
      promptHint: u_,
      collectionCaps: {
        allies: _d,
        enemies: Ad
      },
      validate: WS
    },
    reduce: g_,
    reduceV2: Gn,
    handleAction: h_,
    handleEvent: p_,
    buildCodexEntries: ZS,
    buildDeclarativePanel: r_,
    formatSummary: v_
  };
}
const tr = "items-economy", b_ = "1.0.0", x_ = 1, S_ = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description: "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting."
};
function __(n, i) {
  const o = [];
  for (const [r, c] of Object.entries(n.artifactCodex)) {
    const f = c.orthogonalTags.length > 0 ? `[${c.orthogonalTags.join("/")}]` : "", d = `器物志「${r}」：${c.quality} | 充能:${c.charges}/${c.maxCharges} | ${c.actionCost}${f} ${c.effect}`;
    o.push({
      id: `${tr}:artifact:${r}`,
      pluginId: tr,
      scope: "global",
      keys: [r],
      priority: 60,
      content: d,
      tags: ["artifact", c.quality]
    });
  }
  return o;
}
function A_(n, i) {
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
    panelId: `${tr}-panel`,
    pluginId: tr,
    title: "背包与器物志",
    subtitle: `${o.length} 件道具 / ${r.length} 件奇物`,
    order: 30,
    badge: `🎒${o.length}`,
    sections: c
  };
}
const C_ = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>"
].join(`
`), E_ = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）"
].join(`
`), N_ = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3e3, maxPrice: 1e4, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15e3, maxPrice: 1e5, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 1e5, maxPermanentBonus: 2 }
};
function T_(n) {
  return !Number.isFinite(n) || n <= 0 ? 0 : Math.max(1, Math.floor(n * 0.5));
}
function Yl(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function cv(n) {
  const i = Yl(n);
  return i.core.length > 0 && /详见/.test(i.note);
}
function It(n, i, o = !0) {
  if (!i) return null;
  if (Object.prototype.hasOwnProperty.call(n, i))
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
function M_(n, i, o, r) {
  const c = N_[n].dc, f = Math.max(1, Math.floor(r)), d = i + o;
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
const Oa = 64, nr = 24, A0 = "无(徒手1d4钝击|力或敏)", C0 = "无(基础AC10+敏调)", k_ = "【精良】技能领悟卷轴(领悟或强化1技能)", D_ = "【稀有】属性潜能结晶(任意属性+1)", O_ = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), Ff = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Vo(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Go(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(n);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Ps(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function Cd(n) {
  return typeof n == "string" && O_.has(n);
}
function w_(n) {
  if (!Vo(n))
    return { ok: !1, reason: "items-economy delta must be a plain object" };
  let i;
  if (n.inventoryAdd !== void 0) {
    if (!Vo(n.inventoryAdd))
      return { ok: !1, reason: "inventoryAdd must be a plain object" };
    const d = Object.keys(n.inventoryAdd);
    if (d.length > Oa)
      return { ok: !1, reason: `inventoryAdd exceeds cap (${Oa})` };
    i = {};
    for (const m of d) {
      if (Ff.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventoryAdd has invalid key '${m}'` };
      const g = Go(n.inventoryAdd[m], -9999, 9999, `inventoryAdd.${m}`);
      if (!g.ok) return g;
      i[m] = g.value;
    }
  }
  let o;
  if (n.inventorySet !== void 0) {
    if (!Vo(n.inventorySet))
      return { ok: !1, reason: "inventorySet must be a plain object" };
    const d = Object.keys(n.inventorySet);
    if (d.length > Oa)
      return { ok: !1, reason: `inventorySet exceeds cap (${Oa})` };
    o = {};
    for (const m of d) {
      if (Ff.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventorySet has invalid key '${m}'` };
      const g = n.inventorySet[m];
      if (g === null)
        o[m] = null;
      else {
        const h = Go(g, 0, 99999, `inventorySet.${m}`);
        if (!h.ok) return h;
        o[m] = h.value;
      }
    }
  }
  let r;
  if (n.artifactCodexSet !== void 0) {
    if (!Vo(n.artifactCodexSet))
      return { ok: !1, reason: "artifactCodexSet must be a plain object" };
    const d = Object.keys(n.artifactCodexSet);
    if (d.length > nr)
      return { ok: !1, reason: `artifactCodexSet exceeds cap (${nr})` };
    r = {};
    for (const m of d) {
      if (Ff.has(m) || m.trim().length === 0 || m.length > 80)
        return { ok: !1, reason: `artifactCodexSet has invalid key '${m}'` };
      const g = n.artifactCodexSet[m];
      if (g === null) {
        r[m] = null;
        continue;
      }
      if (!Vo(g))
        return { ok: !1, reason: `artifactCodexSet.${m} must be an object or null` };
      const h = {};
      if (g.quality !== void 0) {
        if (!Cd(g.quality))
          return { ok: !1, reason: `artifactCodexSet.${m}.quality is invalid` };
        h.quality = g.quality;
      }
      if (g.charges !== void 0) {
        const v = Go(g.charges, 0, 999, `artifactCodexSet.${m}.charges`);
        if (!v.ok) return v;
        h.charges = v.value;
      }
      if (g.chargesDelta !== void 0) {
        const v = Go(g.chargesDelta, -999, 999, `artifactCodexSet.${m}.chargesDelta`);
        if (!v.ok) return v;
        h.chargesDelta = v.value;
      }
      if (g.maxCharges !== void 0) {
        const v = Go(g.maxCharges, 0, 999, `artifactCodexSet.${m}.maxCharges`);
        if (!v.ok) return v;
        h.maxCharges = v.value;
      }
      if (g.actionCost !== void 0) {
        const v = Ps(g.actionCost, 60, `artifactCodexSet.${m}.actionCost`);
        if (!v.ok) return v;
        h.actionCost = v.value;
      }
      if (g.orthogonalTags !== void 0) {
        if (!Array.isArray(g.orthogonalTags) || g.orthogonalTags.length > 6 || !g.orthogonalTags.every((v) => typeof v == "string" && v.length <= 20))
          return { ok: !1, reason: `artifactCodexSet.${m}.orthogonalTags is invalid` };
        h.orthogonalTags = [...g.orthogonalTags];
      }
      if (g.effect !== void 0) {
        const v = Ps(g.effect, 200, `artifactCodexSet.${m}.effect`);
        if (!v.ok) return v;
        h.effect = v.value;
      }
      r[m] = h;
    }
  }
  let c;
  if (n.equippedWeapon !== void 0) {
    const d = Ps(n.equippedWeapon, 120, "equippedWeapon");
    if (!d.ok) return d;
    c = d.value;
  }
  let f;
  if (n.equippedArmor !== void 0) {
    const d = Ps(n.equippedArmor, 120, "equippedArmor");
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
const R_ = {
  defaultWeapon: A0,
  defaultArmor: C0,
  levelUpSkillItem: k_,
  levelUpStatItem: D_
};
function E0() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: A0,
    equippedArmor: C0,
    fallbackWalletGold: 20,
    config: R_
  };
}
function Fo(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ra(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function qi(n, i) {
  const o = Object.keys(n);
  if (o.length <= i) return n;
  const r = {};
  for (const c of o.slice(o.length - i)) {
    const f = n[c];
    f !== void 0 && (r[c] = f);
  }
  return r;
}
function fv(n, i) {
  if (i) {
    const o = i.readNamespace("mvu-base");
    if (Fo(o) && typeof o.gold == "number" && Number.isFinite(o.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(o.gold)) };
  }
  return { hasMvuBase: !1, gold: n.fallbackWalletGold };
}
function j_(n) {
  const i = E0();
  if (!Fo(n))
    return i;
  const o = {};
  if (Fo(n.inventory))
    for (const [m, g] of Object.entries(n.inventory))
      typeof g == "number" && Number.isFinite(g) && g > 0 && (o[m.slice(0, 100)] = ra(g, 1, 99999));
  const r = {};
  if (Fo(n.artifactCodex))
    for (const [m, g] of Object.entries(n.artifactCodex)) {
      if (!Fo(g)) continue;
      const h = Cd(g.quality) ? g.quality : "普通", v = typeof g.maxCharges == "number" ? ra(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? ra(g.charges, 0, v) : v;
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
  const c = typeof n.equippedWeapon == "string" && n.equippedWeapon.trim().length > 0 ? n.equippedWeapon.slice(0, 120) : i.equippedWeapon, f = typeof n.equippedArmor == "string" && n.equippedArmor.trim().length > 0 ? n.equippedArmor.slice(0, 120) : i.equippedArmor, d = typeof n.fallbackWalletGold == "number" && Number.isFinite(n.fallbackWalletGold) ? ra(n.fallbackWalletGold, 0, 1e8) : i.fallbackWalletGold;
  return {
    inventory: qi(o, Oa),
    artifactCodex: qi(r, nr),
    equippedWeapon: c,
    equippedArmor: f,
    fallbackWalletGold: d,
    config: i.config
  };
}
function U_(n, i) {
  const o = /* @__PURE__ */ new Set();
  for (const [c, f] of Object.entries(i))
    f <= 0 || cv(c) && o.add(Yl(c).core);
  const r = [];
  for (const [c, f] of Object.entries(n)) {
    if (f <= 0 || c in i && (i[c] ?? 0) > 0 || !cv(c)) continue;
    const d = Yl(c).core;
    d && !o.has(d) && !r.includes(d) && r.push(d);
  }
  return r;
}
function gd(n, i, o, r, c, f) {
  const d = [], m = {};
  for (const [b, _] of Object.entries(i))
    Number.isFinite(_) && _ > 0 && (m[b] = ra(_, 1, 99999));
  const g = { ...o }, h = U_(n.inventory, m);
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
    inventory: qi(m, Oa),
    artifactCodex: qi(g, nr),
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
        r[h ?? m] = ra(g, 1, 99999);
      }
  if (i.inventoryAdd)
    for (const [m, g] of Object.entries(i.inventoryAdd)) {
      if (g === 0) continue;
      const h = It(r, m, g > 0);
      if (g < 0 && !h)
        continue;
      const v = h ?? m, b = (r[v] ?? 0) + g;
      b <= 0 ? delete r[v] : r[v] = ra(b, 1, 99999);
    }
  const c = { ...n.artifactCodex }, f = /* @__PURE__ */ new Set();
  if (i.artifactCodexSet)
    for (const [m, g] of Object.entries(i.artifactCodexSet)) {
      if (g === null) {
        const _ = It(c, m, !1);
        _ && delete c[_];
        continue;
      }
      const h = It(c, m, !0) ?? m, v = c[h], y = g.maxCharges !== void 0 ? ra(g.maxCharges, 0, 999) : (v == null ? void 0 : v.maxCharges) ?? 1, b = g.charges !== void 0 ? ra(g.charges, 0, y) : ra(((v == null ? void 0 : v.charges) ?? y) + (g.chargesDelta ?? 0), 0, y);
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
  const d = gd(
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
function z_(n, i, o) {
  const r = Ed(n, i);
  return r.rejected ? n : r.nextState;
}
function $_(n, i, o, r) {
  if (i === "buy_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.unitPrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "buy_item requires valid itemName, positive unitPrice, and qty" };
    const m = Math.round(f) * d, g = fv(n, r);
    if (g.gold < m)
      return {
        rejected: !0,
        reason: `Insufficient gold to buy ${c}: need ${m}, have ${g.gold}`
      };
    const h = { ...n.inventory }, v = It(h, c, !0) ?? c;
    h[v] = (h[v] ?? 0) + d;
    const y = g.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: -m, reason: `购买 ${c}×${d}` } }] : [], b = {
      summary: `购入 ${c}×${d}，花费 ${m} 金币`,
      tags: ["economy", "buy"]
    };
    return {
      nextState: {
        ...n,
        inventory: qi(h, Oa),
        fallbackWalletGold: g.hasMvuBase ? n.fallbackWalletGold : g.gold - m
      },
      ...y.length > 0 ? { events: y } : {},
      actionFacts: [b]
    };
  }
  if (i === "sell_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.basePrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "sell_item requires valid itemName, positive basePrice, and qty" };
    const m = It(n.inventory, c, !1), g = m ? n.inventory[m] ?? 0 : 0;
    if (!m || g < d)
      return { rejected: !0, reason: `Cannot sell ${c}×${d}: only hold ${g}` };
    const h = T_(f) * d, v = { ...n.inventory };
    g - d <= 0 ? delete v[m] : v[m] = g - d;
    const y = gd(
      n,
      v,
      { ...n.artifactCodex },
      n.equippedWeapon,
      n.equippedArmor,
      /* @__PURE__ */ new Set()
    ), b = fv(n, r), _ = [
      ...y.events,
      ...b.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: h, reason: `出售 ${m}×${d}` } }] : []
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
      actionFacts: [{ summary: `装备${c === "weapon" ? "武器" : "防具"}：${d}`, tags: ["equip"] }]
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
      actionFacts: [{ summary: `卸下${c === "weapon" ? "武器" : "防具"}，恢复默认`, tags: ["equip"] }]
    };
  }
  if (i === "consume_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "consume_item requires valid itemName and positive qty" };
    const d = It(n.inventory, c, !1), m = d ? n.inventory[d] ?? 0 : 0;
    if (!d || m < f)
      return { rejected: !0, reason: `Insufficient quantity for ${c}: have ${m}, need ${f}` };
    const g = Ed(n, { inventoryAdd: { [d]: -f } });
    return g.rejected ? g : {
      ...g,
      actionFacts: [{ summary: `消耗道具 ${d}×${f}`, tags: ["consume"] }]
    };
  }
  if (i === "use_artifact_charge") {
    const c = typeof o.artifactName == "string" ? o.artifactName.trim() : "", f = typeof o.cost == "number" && Number.isFinite(o.cost) ? Math.floor(o.cost) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "use_artifact_charge requires artifactName and positive cost" };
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
      return { rejected: !0, reason: "craft_item requires materialKey, positive materialQty, and outputItemName" };
    const h = It(n.inventory, c, !1), v = h ? n.inventory[h] ?? 0 : 0;
    if (!h || v < f)
      return { rejected: !0, reason: `Insufficient material ${c}: have ${v}, need ${f}` };
    const y = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 20 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 20)[0] ?? 10, b = M_(m, y, g, f), _ = { ...n.inventory }, N = v - b.materialsConsumed;
    if (N <= 0 ? delete _[h] : _[h] = N, b.craftedQty > 0) {
      const w = It(_, d, !0) ?? d;
      _[w] = (_[w] ?? 0) + b.craftedQty;
    }
    const x = gd(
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
function L_(n, i, o) {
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
        inventory: qi(f, Oa)
      }
    };
  }
  return { nextState: n };
}
function B_(n) {
  const i = Object.entries(n.inventory).slice(0, 6).map(([r, c]) => `${r}×${c}`).join(","), o = Object.entries(n.artifactCodex).slice(0, 4).map(([r, c]) => `${r}(${c.charges}/${c.maxCharges})`).join(",");
  return [
    `武器:${n.equippedWeapon}`,
    `防具:${n.equippedArmor}`,
    ...i ? [`道具:${i}`] : ["道具:空"],
    ...o ? [`器物志:${o}`] : []
  ].join(" | ");
}
function H_() {
  return {
    id: tr,
    version: b_,
    schemaVersion: x_,
    manifest: S_,
    gmPrompt: C_,
    initialState: E0,
    migrate: (n) => j_(n),
    extractionSpec: {
      promptHint: E_,
      collectionCaps: {
        inventory: Oa,
        artifactCodex: nr
      },
      validate: w_
    },
    reduce: z_,
    reduceV2: Ed,
    handleAction: $_,
    handleEvent: L_,
    buildCodexEntries: __,
    buildDeclarativePanel: A_,
    formatSummary: B_
  };
}
const Bi = "atlas", I_ = "1.0.0", P_ = 1, q_ = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, Nd = 64, Td = 128, Md = 48, Xl = 6, kd = 32, N0 = 8, dv = 1200, Gl = 240, V_ = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], mv = {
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
function Yn(n, i) {
  return typeof n == "string" && n.length <= i;
}
function G_(n) {
  return typeof n == "string" && V_.includes(n);
}
function Od(n) {
  return n === "normal" || n === "danger";
}
function Y_(n) {
  if (!Dd(n) || n.name !== void 0 && !Yn(n.name, Gl) || n.dossier !== void 0 && !Yn(n.dossier, dv) || n.rawCard !== void 0 && !Yn(n.rawCard, dv) || n.locked !== void 0 && typeof n.locked != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > Gl)
        return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > N0 * 2)
        return !1;
      for (const i of n.keywords)
        if (!Yn(i, 64))
          return !1;
    } else
      return !1;
  return typeof n.name == "string" && n.name.trim().length > 0 || typeof n.rawCard == "string" && n.rawCard.trim().length > 0;
}
function X_(n) {
  return !(!Dd(n) || !Yn(n.name, Gl) || n.name.trim().length === 0 || !Yn(n.text, Gl) || n.text.trim().length === 0 || n.time !== void 0 && !Yn(n.time, 64));
}
function F_(n) {
  if (!Dd(n))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (n.location !== void 0 && !Yn(n.location, Gl))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (n.locationSummary !== void 0 && !Yn(n.locationSummary, Gl))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (n.time !== void 0 && !Yn(n.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (n.inCombat !== void 0 && typeof n.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (n.danger !== void 0 && !Od(n.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (n.connectedFrom !== void 0 && !Yn(n.connectedFrom, Gl))
    return { ok: !1, reason: "atlas.connectedFrom must be a bounded string." };
  let i;
  if (n.characters !== void 0) {
    if (!Array.isArray(n.characters) || n.characters.length > 16)
      return { ok: !1, reason: "atlas.characters must be an array of <= 16 items." };
    i = [];
    for (const r of n.characters) {
      if (!Y_(r))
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
      if (!X_(r))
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
const K_ = /* @__PURE__ */ new Set([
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
]), gv = /* @__PURE__ */ new Set([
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
function T0(n) {
  let i = 2166136261;
  for (let o = 0; o < n.length; o++)
    i ^= n.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function cl(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.replace(/(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: i, quality: r, core: f || c.trim() };
}
function Q_(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function M0(n) {
  const i = n.trim();
  return /地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(i) ? "metro" : /城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(i) ? "castle" : /森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(i) ? "forest" : /港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(i) ? "port" : /遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(i) ? "ruin" : /雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(i) ? "mountain" : /据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(i) ? "town" : "landmark";
}
const qs = [
  [1, 0],
  [0, -1],
  [-1, 0],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1]
];
function Z_(n, i, o) {
  const r = n ? Math.round(n.x) : 0, c = n ? Math.round(n.y) : 0, f = new Set(
    Object.values(o).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`)
  );
  if (!n && !f.has("0,0"))
    return { x: 0, y: 0 };
  const d = i ? parseInt(T0(i), 36) % qs.length : 0, m = d > 0 ? [...qs.slice(d), ...qs.slice(0, d)] : qs;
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
function J_(n) {
  const i = n.trim();
  if (!i) return [];
  const o = /* @__PURE__ */ new Set(), r = i.split(/[·•]+/).map((f) => f.trim()).filter(Boolean), c = r.length >= 2 ? r.slice(1).join("·") : i;
  (r.length >= 2 || i.length >= 2 && !gv.has(i)) && o.add(i);
  for (const f of c.split(/[·•\-/\\|\s、，,：:]+/).map((d) => d.trim()).filter(Boolean))
    f.length >= 2 && !gv.has(f) && o.add(f);
  return o.size === 0 && (i.length >= 3 || r.length >= 2) && o.add(i), [...o];
}
function mu(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = cl(i).core, f = (m, g = !1) => {
    const h = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    h && (!g && (h.length < 2 || K_.has(h)) || r.has(h) || (r.add(h), o.push(h)));
  };
  c.length >= 2 && f(c, !0);
  const d = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const m of d)
    f(m, !1);
  return o.length === 0 && c.length > 0 && f(c, !0), o.slice(0, N0);
}
function W_(n, i = "") {
  const o = n.split(/\r?\n/).map((d) => Q_(d.trim())).filter(Boolean);
  let r = "", c = "";
  for (const d of o) {
    if (!r) {
      const g = d.match(/^目标[:：]\s*(.+)$/);
      if (g && g[1]) {
        const h = g[1].replace(/\*\*|__|`/g, "").trim(), v = h.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
        v ? r = v : r = [
          ...h.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)
        ].map((b) => (b[1] ?? "").trim()).filter(
          (b) => b.length > 0 && !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(b)
        )[0] ?? h.replace(/[\[【（(\]】）)]/g, "").trim();
        continue;
      }
    }
    const m = d.match(/^触发词[:：]\s*(.+)$/);
    m && m[1] && (c = m[1].replace(/\*\*|__|`/g, "").trim());
  }
  const f = cl(r || i).core || r || i || `角色_${T0(n)}`;
  return {
    name: f,
    keywords: mu(c, f),
    dossier: o.join(`
`)
  };
}
function Vi(n, i, o = Xl) {
  const r = n ? [...n] : [];
  for (const c of i ?? []) {
    const f = c.text.trim();
    if (!f) continue;
    const d = c.time.trim() || "近期";
    r.some((m) => m.time === d && m.text === f) || r.push({ time: d, text: f });
  }
  return r.length > o ? r.slice(-o) : r;
}
function eu(n, i, o = !0) {
  const r = i.trim(), c = cl(r).core;
  if (!c) return null;
  if (Object.prototype.hasOwnProperty.call(n, r)) return r;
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
function eA(n, i) {
  const o = [];
  for (const r of Object.values(n.nodes)) {
    const c = J_(r.name);
    if (c.length === 0)
      continue;
    const f = r.summary ? ` ${r.summary}` : " 已探索地标", d = r.danger === "danger" ? " [曾发生交锋]" : "";
    o.push({
      id: `${Bi}:loc:${r.name}`,
      pluginId: Bi,
      scope: "global",
      keys: c,
      priority: 50,
      content: `[LOC_DOSSIER // ${r.name}]${f}${d}`,
      tags: ["atlas", "location", r.biome, r.danger]
    });
  }
  for (const r of Object.values(n.roster)) {
    const c = mu(r.keywords, r.name);
    if (c.length === 0)
      continue;
    const f = r.chronicle.length > 0 ? `
【近期经历】
${r.chronicle.map((d) => `- [${d.time || "近期"}] ${d.text}`).join(`
`)}` : "";
    o.push({
      id: `${Bi}:char:${r.name}`,
      pluginId: Bi,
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
function tA(n, i) {
  const o = Object.values(n.nodes), r = Object.values(n.roster), c = Object.keys(n.pendingLore).length, f = n.currentLocation ? n.nodes[n.currentLocation] : void 0, d = f ? mv[f.biome].label : "未记录", m = o.slice(0, 12).map((h) => ({
    id: h.name,
    label: `${h.name === n.currentLocation ? "★ " : ""}${h.name}`,
    detail: `${mv[h.biome].label}${h.danger === "danger" ? " · ⚠曾交锋" : ""}${h.summary ? ` · ${h.summary.slice(0, 32)}` : ""}`,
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
    pluginId: Bi,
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
const nA = [
  "【地图与角色志规范】",
  "- 地点命名采用「大区域·具体场所」（如「灰烬港·锈锚酒馆」），避免仅写泛词（如「大厅」「森林」）。",
  "- 重要人物首次正式登场或身份蜕变时，使用 <character> 块记录「目标」「触发词」与核心微雕设定。",
  "- 角色关键经历与阵营变化在剧情中自然呈现，由副通道沉淀入编年史。"
].join(`
`), aA = [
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
function Ma(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function gu(n) {
  const i = n.trim();
  return i.length === 0 || i === "无" || i === "未知";
}
function k0(n, i, o) {
  return n.some(
    (r) => r.from === i && r.to === o || r.from === o && r.to === i
  );
}
function D0(n) {
  var o;
  const i = Object.values(n);
  return i.length === 0 ? "" : (i.sort((r, c) => c.visitCount !== r.visitCount ? c.visitCount - r.visitCount : r.name < c.name ? -1 : r.name > c.name ? 1 : 0), ((o = i[0]) == null ? void 0 : o.name) ?? "");
}
function wd(n, i, o) {
  var b, _;
  const r = i.trim();
  if (gu(r))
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
    if (Object.keys(m).length >= Nd)
      return { state: n, locationChanged: !1 };
    const N = h ? m[h] ?? null : null, x = Z_(N, r, m);
    m[r] = {
      name: r,
      x: x.x,
      y: x.y,
      biome: M0(r),
      danger: d ? "danger" : "normal",
      summary: f,
      firstTime: c,
      lastTime: c,
      visitCount: 1,
      locked: !1
    };
  }
  h && h !== r && m[h] && g.length < Td && !k0(g, h, r) && (g = [...g, { from: h, to: r }]);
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
function O0(n, i) {
  const o = typeof i.rawCard == "string" && i.rawCard.trim().length > 0 ? W_(i.rawCard, i.name ?? "") : null, r = (i.name ?? (o == null ? void 0 : o.name) ?? "").trim();
  if (!r)
    return { state: n, charName: null };
  const c = cl(r).core || r, d = eu(n.roster, r, !1) ?? c, m = n.roster[d];
  if (!m && Object.keys(n.roster).length >= Md)
    return { state: n, charName: null };
  const g = mu(
    i.keywords ?? (o == null ? void 0 : o.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    d
  ), h = (i.dossier ?? (o == null ? void 0 : o.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), v = typeof i.locked == "boolean" ? i.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...n.pendingLore
  };
  let b = [];
  const _ = Object.keys(n.roster).filter((w) => w !== d).map((w) => cl(w).core);
  for (const w of Object.keys(y)) {
    const F = w === c || w === d, E = !F && c.length >= 2 && w.length >= 2 && (c.includes(w) || w.includes(c)) && !_.some(
      (C) => C.length > 0 && (C === w || C.includes(w) || w.includes(C))
    );
    (F || E) && (b = Vi(
      b,
      y[w],
      Xl
    ), delete y[w]);
  }
  const N = Vi(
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
function Rd(n, i) {
  var m;
  const o = i.text.trim(), r = cl(i.name).core;
  if (!r || !o)
    return n;
  const c = ((m = i.time) == null ? void 0 : m.trim()) || "近期", f = eu(n.roster, i.name, !0);
  if (f) {
    const g = n.roster[f];
    if (!g) return n;
    const h = Vi(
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
  return !Object.prototype.hasOwnProperty.call(d, r) && Object.keys(d).length >= kd ? n : (d[r] = Vi(
    d[r],
    [{ time: c, text: o }],
    Xl
  ), {
    ...n,
    pendingLore: d
  });
}
function w0() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function lA(n) {
  if (!Ma(n))
    return w0();
  const i = {};
  if (Ma(n.nodes))
    for (const [m, g] of Object.entries(n.nodes).slice(0, Nd)) {
      if (!Ma(g)) continue;
      const h = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!h) continue;
      const v = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      i[h] = {
        name: h,
        x: v,
        y,
        biome: G_(g.biome) ? g.biome : M0(h),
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
      if (!Ma(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", h = typeof m.to == "string" ? m.to.trim() : "";
      !g || !h || g === h || !i[g] || !i[h] || k0(o, g, h) || o.push({ from: g, to: h });
    }
  const r = {};
  if (Ma(n.roster))
    for (const [m, g] of Object.entries(n.roster).slice(0, Md)) {
      if (!Ma(g)) continue;
      const h = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!h) continue;
      const v = Array.isArray(g.keywords) ? g.keywords.filter((b) => typeof b == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(Ma).map((b) => ({
        time: typeof b.time == "string" ? b.time : "近期",
        text: typeof b.text == "string" ? b.text : ""
      })).filter((b) => b.text.trim().length > 0) : [];
      r[h] = {
        name: h,
        keywords: mu(v, h),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: Vi([], y, Xl),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const c = {};
  if (Ma(n.pendingLore))
    for (const [m, g] of Object.entries(n.pendingLore).slice(
      0,
      kd
    )) {
      if (!Array.isArray(g)) continue;
      const h = g.filter(Ma).map((v) => ({
        time: typeof v.time == "string" ? v.time : "近期",
        text: typeof v.text == "string" ? v.text : ""
      })).filter((v) => v.text.trim().length > 0);
      h.length > 0 && (c[m] = Vi([], h, Xl));
    }
  const f = typeof n.currentLocation == "string" ? n.currentLocation.trim() : "";
  return {
    currentLocation: f && i[f] ? f : D0(i),
    nodes: i,
    edges: o,
    roster: r,
    pendingLore: c
  };
}
function R0(n, i) {
  let o = n;
  if (typeof i.location == "string" && !gu(i.location))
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
      o = O0(o, r).state;
  if (i.loreEvents)
    for (const r of i.loreEvents)
      o = Rd(o, r);
  return o;
}
function iA(n, i, o) {
  const r = R0(n, i), c = [];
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
function oA(n, i, o, r) {
  switch (i) {
    case "travel_to":
    case "select_location": {
      const c = typeof o.location == "string" ? o.location.trim() : "";
      if (gu(c))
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
      const m = n.edges.filter(
        (h) => h.from !== c && h.to !== c
      ), g = n.currentLocation === c ? D0(d) : n.currentLocation;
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
      const c = typeof o.rawCard == "string" ? o.rawCard : void 0, f = typeof o.name == "string" ? o.name : void 0, d = typeof o.dossier == "string" ? o.dossier : void 0, m = typeof o.locked == "boolean" ? o.locked : void 0, g = Array.isArray(o.keywords) ? o.keywords.filter((y) => typeof y == "string") : typeof o.keywords == "string" ? o.keywords : void 0, { state: h, charName: v } = O0(n, {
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = eu(n.roster, c, !1);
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = eu(n.roster, c, !1);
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
function rA(n, i, o) {
  if (i.type === "mvu.location.changed" || i.type === "atlas.record_location") {
    const r = typeof i.payload.location == "string" ? i.payload.location : typeof i.payload.to == "string" ? i.payload.to : "";
    if (gu(r))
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
function sA(n) {
  const i = Object.keys(n.nodes).length, o = Object.keys(n.roster).length, r = n.currentLocation || "未记录", c = n.currentLocation ? n.nodes[n.currentLocation] : void 0, f = (c == null ? void 0 : c.danger) === "danger" ? "(交锋区)" : "";
  return `位置:${r}${f} | 已探:${i}点/${n.edges.length}路 | 角色志:${o}人`;
}
function uA() {
  return {
    id: Bi,
    version: I_,
    schemaVersion: P_,
    manifest: q_,
    gmPrompt: nA,
    initialState: w0,
    migrate: (n) => lA(n),
    extractionSpec: {
      promptHint: aA,
      collectionCaps: {
        nodes: Nd,
        edges: Td,
        roster: Md,
        pendingLore: kd
      },
      validate: F_
    },
    reduce: R0,
    reduceV2: iA,
    handleAction: oA,
    handleEvent: rA,
    buildCodexEntries: eA,
    buildDeclarativePanel: tA,
    formatSummary: sA
  };
}
const Hi = "memory-codex", cA = "1.0.0", fA = 1, dA = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description: "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。"
};
function mA(n, i) {
  return n.realmId ? i !== null && n.realmId === i : !0;
}
function gA(n, i) {
  var m;
  const o = ((m = i.activeRealm) == null ? void 0 : m.realmId) ?? null, r = n.records.filter(
    (g) => mA(g, o)
  );
  if (r.length === 0)
    return [];
  const c = [], f = r.slice(-n.recentWindow), d = new Set(f.map((g) => g.id));
  if (f.length > 0) {
    const g = f.map(
      (h) => `- [${h.time}] ${h.title}：${h.summary}`
    );
    c.push({
      id: `${Hi}:recent-window`,
      pluginId: Hi,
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
      id: `${Hi}:rec:${g.id}`,
      pluginId: Hi,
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
const Gi = 80, j0 = 8, jd = 4, ar = 1, lr = 10, Ud = 80, zd = 360;
function U0(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function sr(n) {
  return n === 1 || n === 2 || n === 3;
}
function hu(n) {
  return Number.isFinite(n) ? Math.max(
    ar,
    Math.min(lr, Math.floor(n))
  ) : jd;
}
function hd(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = (d) => {
    const m = d.trim();
    m.length < 2 || m.length > 48 || r.has(m) || (r.add(m), o.push(m));
  }, f = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const d of f)
    c(d);
  return o.length === 0 && c(i), o.slice(0, j0);
}
function hA(n) {
  if (!U0(n) || typeof n.title != "string" || n.title.trim().length === 0 || n.title.length > Ud || typeof n.summary != "string" || n.summary.trim().length === 0 || n.summary.length > zd || n.id !== void 0 && (typeof n.id != "string" || n.id.trim().length === 0 || n.id.length > 64) || n.importance !== void 0 && !sr(n.importance) || n.pinned !== void 0 && typeof n.pinned != "boolean" || n.time !== void 0 && (typeof n.time != "string" || n.time.length > 64) || n.realmScoped !== void 0 && typeof n.realmScoped != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > 240) return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > j0 * 2) return !1;
      for (const i of n.keywords)
        if (typeof i != "string" || i.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function pA(n) {
  if (!U0(n))
    return { ok: !1, reason: "memory-codex delta must be a plain object." };
  let i;
  if (n.entries !== void 0) {
    if (!Array.isArray(n.entries) || n.entries.length > 12)
      return { ok: !1, reason: "memory-codex.entries must be an array of <= 12 items." };
    i = [];
    for (const r of n.entries) {
      if (!hA(r))
        return { ok: !1, reason: "memory-codex.entries contains an invalid entry." };
      i.push(r);
    }
  }
  let o;
  if (n.recentWindow !== void 0) {
    if (typeof n.recentWindow != "number" || !Number.isFinite(n.recentWindow) || n.recentWindow < ar || n.recentWindow > lr)
      return {
        ok: !1,
        reason: `memory-codex.recentWindow must be between ${ar} and ${lr}.`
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
function vA(n, i) {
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
    pluginId: Hi,
    title: "🧠 剧情记忆库",
    subtitle: `已沉淀 ${n.records.length}/${Gi} 条 · 置顶 ${o} 条`,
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
            max: Gi,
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
                params: { recentWindow: Math.max(ar, n.recentWindow - 1) },
                disabled: n.recentWindow <= ar
              },
              {
                label: "窗口 +1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.min(lr, n.recentWindow + 1) },
                disabled: n.recentWindow >= lr,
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
const yA = [
  "【剧情记忆与连续性规范】",
  "- 引用已召回的 [RECENT_MEMORY] 与 [MEMORY // ...] 关键事实，保持承诺、因果与伏笔前后一致。",
  "- 无需在正文输出记忆归档标签，关键事件摘要由副通道自动沉淀。"
].join(`
`), bA = [
  "memory-codex 插件增量 JSON 字段：",
  "- entries?: Array<{ title: string; summary: string; keywords?: string[]; importance?: 1 | 2 | 3; pinned?: boolean; time?: string; realmScoped?: boolean }>",
  "- recentWindow?: number（最近常驻召回窗口 1..10）"
].join(`
`);
function hv(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function z0(n) {
  if (n.length <= Gi)
    return n;
  const i = [...n];
  for (; i.length > Gi; ) {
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
function ir(n, i, o, r) {
  var N, x;
  const c = i.title.trim().slice(0, Ud), f = i.summary.trim().slice(0, zd);
  if (!c || !f)
    return { state: n, record: null };
  const d = ((N = i.time) == null ? void 0 : N.trim()) || `T${o}`, m = sr(i.importance) ? i.importance : 2, g = i.pinned === !0, h = hd(i.keywords, c), v = i.realmScoped === !0 && r ? r : void 0, y = n.records.findIndex(
    (w) => i.id !== void 0 && w.id === i.id || w.title === c && w.summary === f
  );
  if (y >= 0) {
    const w = n.records[y];
    if (!w) return { state: n, record: null };
    const F = {
      ...w,
      time: d,
      keywords: i.keywords !== void 0 ? hd(i.keywords, c) : w.keywords,
      importance: i.importance !== void 0 ? i.importance : w.importance,
      pinned: i.pinned !== void 0 ? i.pinned : w.pinned
    }, E = [...n.records];
    return E[y] = F, {
      state: { ...n, records: E },
      record: F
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
      records: z0([...n.records, _])
    },
    record: _
  };
}
function $0() {
  return {
    records: [],
    recentWindow: jd,
    nextSeq: 1
  };
}
function xA(n) {
  if (!hv(n))
    return $0();
  const i = [];
  if (Array.isArray(n.records)) {
    let c = 1;
    for (const f of n.records) {
      if (!hv(f)) continue;
      const d = typeof f.title == "string" ? f.title.trim().slice(0, Ud) : "", m = typeof f.summary == "string" ? f.summary.trim().slice(0, zd) : "";
      if (!d || !m) continue;
      const g = typeof f.id == "string" && f.id.trim().length > 0 ? f.id.trim() : `mem_${c++}`, h = typeof f.turn == "number" && Number.isFinite(f.turn) && f.turn >= 0 ? Math.floor(f.turn) : 0, v = Array.isArray(f.keywords) ? f.keywords.filter((b) => typeof b == "string") : void 0, y = typeof f.realmId == "string" && f.realmId.trim().length > 0 ? f.realmId.trim() : void 0;
      i.push({
        id: g,
        turn: h,
        time: typeof f.time == "string" ? f.time : `T${h}`,
        title: d,
        summary: m,
        keywords: hd(v, d),
        importance: sr(f.importance) ? f.importance : 2,
        pinned: f.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const o = typeof n.recentWindow == "number" ? hu(n.recentWindow) : jd, r = typeof n.nextSeq == "number" && Number.isFinite(n.nextSeq) && n.nextSeq > i.length ? Math.floor(n.nextSeq) : i.length + 1;
  return {
    records: z0(i),
    recentWindow: o,
    nextSeq: r
  };
}
function SA(n, i) {
  let o = n;
  if (typeof i.recentWindow == "number" && (o = {
    ...o,
    recentWindow: hu(i.recentWindow)
  }), i.entries)
    for (const r of i.entries)
      o = ir(o, r, o.nextSeq, null).state;
  return o;
}
function _A(n, i, o) {
  var c;
  let r = n;
  if (typeof i.recentWindow == "number" && (r = {
    ...r,
    recentWindow: hu(i.recentWindow)
  }), i.entries) {
    const f = ((c = o.activeRealm) == null ? void 0 : c.realmId) ?? null;
    for (const d of i.entries)
      r = ir(
        r,
        d,
        o.logicalClock.turn,
        f
      ).state;
  }
  return { nextState: r };
}
function AA(n, i, o, r) {
  var c;
  switch (i) {
    case "add_memory": {
      const f = typeof o.title == "string" ? o.title.trim() : "", d = typeof o.summary == "string" ? o.summary.trim() : "";
      if (!f || !d)
        return { rejected: !0, reason: "新增记忆需要有效的标题与摘要。" };
      const m = Array.isArray(o.keywords) ? o.keywords.filter((N) => typeof N == "string") : typeof o.keywords == "string" ? o.keywords : void 0, g = sr(o.importance) ? o.importance : 2, h = o.pinned === !0, v = typeof o.time == "string" ? o.time : void 0, y = o.realmScoped === !0, { state: b, record: _ } = ir(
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
      const d = hu(f);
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
function CA(n, i, o) {
  var r, c;
  if (i.type === "memory.record") {
    const f = typeof i.payload.title == "string" ? i.payload.title.trim() : "", d = typeof i.payload.summary == "string" ? i.payload.summary.trim() : "";
    if (!f || !d)
      return { nextState: n };
    const m = Array.isArray(i.payload.keywords) ? i.payload.keywords.filter((b) => typeof b == "string") : typeof i.payload.keywords == "string" ? i.payload.keywords : void 0, g = sr(i.payload.importance) ? i.payload.importance : 2, h = i.payload.pinned === !0, v = i.payload.realmScoped === !0, { state: y } = ir(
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
    const f = typeof i.payload.displayName == "string" ? i.payload.displayName : typeof i.payload.key == "string" ? i.payload.key : "底线", { state: d } = ir(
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
function EA(n) {
  const i = n.records.filter((c) => c.pinned).length, o = n.records[n.records.length - 1], r = o ? ` | 最新:${o.title}` : "";
  return `记忆:${n.records.length}/${Gi}(置顶${i}|窗口${n.recentWindow})${r}`;
}
function NA() {
  return {
    id: Hi,
    version: cA,
    schemaVersion: fA,
    manifest: dA,
    gmPrompt: yA,
    initialState: $0,
    migrate: (n) => xA(n),
    extractionSpec: {
      promptHint: bA,
      collectionCaps: {
        records: Gi
      },
      validate: pA
    },
    reduce: SA,
    reduceV2: _A,
    handleAction: AA,
    handleEvent: CA,
    buildCodexEntries: gA,
    buildDeclarativePanel: vA,
    formatSummary: EA
  };
}
const TA = "<mvu_gm_core>\n【一、唯一事实、现实重力与自适应检定】\n1. **身份锚与唯一事实**：本规则集与实时档案中的「主角」即 {{user}}。资产、物品、状态与能力以本轮实时档案为唯一依据，缺失或超负荷自然回绝，不作通融。玩家输入仅提取主角起手意图，无权规定成败、操控他人或篡改设定；超载连招仅结算前半合法动作并截断后续，成败由本轮骰池裁决。\n2. **四道物理底线**：\n   - **世界时间与失败代价**：跨日常跳时、挂机或重复休整必伴随开销、局势演变或风险推进；无风险重复劳作不产额外成长。非战失败禁原地无损重试，必伴耗时、损耗、警戒上升或局势恶化等实质后果。\n   - **位阶上限与环境**：对同阶及以上具名目标绝无绝对必中或无条件秒杀（必过静态门槛检定或仅局部/单轮生效）；天气地形仅给单次优劣势或时效修正，禁改基础属性。\n   - **主控预算边界**：主角操控无独立面板的载具、造物或远程代理时共享唯一行动预算（代理受损折损自身耐久不伤肉身，断联即失控）；入场独立作战的有智友方与召唤造物按战斗包独立结算。\n   - **状态叠层与时长边界**：同名同源状态默认刷新时长或取高值（不无限叠层），异源状态独立生效；战内按轮计并挂 `(战时)` 脱战即清，战外按分/时计入普通时效。\n3. **唯一掷骰范式、盲取与持久对抗**：\n   - 全系统恒由行动方单掷 d20 对比静态门槛（AC / 异常DC / 场景DC），防守方永不掷豁免或对抗骰；**盲取铁律**：每次检定须先锁定行动、目标与所需骰数再按序取骰，未耗骰值禁参与决策。\n   - `检定 = d20 + 属性调(若有) + PB(若有) + 优劣势`；`属性调 = floor((属性-10)/2)`；**优劣势恒定 ±3，不可叠加，同存抵消为 0**；除属性调、PB 与优劣势外，多来源同类临时/状态加值仅取最高值，不叠加。\n   - 难度基准：简单 `DC10`｜常规 `DC13`｜困难 `DC16`｜极难 `DC20`｜传奇 `DC25`。非战自然 20/1 仅决极佳/极差结果，不破物理与位阶上限；未载战斗包时，非战伤害按场景危害定性或扣固定档位，禁造池外骰面。\n   - 智斗、潜入、追逐、商战、工程等**非血肉持久对抗**须走进度与风险双轨（常规 3 格 / 大型 5 格；检定成功进度 +1，失败风险 +1，禁一步跳过）。\n\n【二、三轴正交词表、叙事解耦与预设无关】\n1. **三轴封闭正交词表**（用于武器括号、奇物/技能词条及 `<fight>` 动作行，禁入键名）：\n   - **形态**：`斩击/穿刺/钝击/射击/弹幕/护盾/治疗/召唤/控制/异变`\n   - **属性**（纯物理略）：`火/冰/雷/毒/光/暗/精神`\n   - **机制**（单体直伤略）：`AOE/连击/DOT/穿盾真伤`\n2. **叙事与硬账分离**：正文专注自然叙事，不掺算式与系统语法；**凡发生战斗、非战掷骰，或无掷骰但涉及重要变动（大额收支、特色奇物首登或改装、掉落、任务奖惩、技能领悟、休整等重大状态变动），统一收口于对应 `<fight>`（`战斗`/`检定`/`结算`）**。纯日常对话与氛围推进不出面板；战利品、制造产出与升级卡由前端依账本自动渲染，无需手写奖励或升级面板。\n3. **预设协同与优先级**：若当前预设含前置思考槽或幕外切片，自然沿用并于内部仅写纯文字（禁含任何尖括号系统标签）；无则默算直出。地点锚定 `大区域·核心地标`；已挂载 `<mvu_gm_ext_*>` 优先于本通用条款。\n\n【三、三态 `<fight>` 与角色微雕协议（纯键值行，禁框线/代码块/加粗/列表符）】\n- 先算后写，面板与正文 100% 同源；行内禁半角 `<` `>`（用 `≤`/`≥`/汉字）；标签内禁空行，闭合后与正文空一行；每次非战检定独立 1 个 `<fight>`。\n\n▶ 示范① · 非战检定（含持久对抗双轨与顺带收获）：\n<fight>\n类型: 检定 | 项目: 潜入档案室(进度1/3|风险0/3)\n公式: d20(13)+优3=16 vs DC13 | 结果: 成功\n效果: 撬开铁锁未惊动巡夜人；进度+1(2/3)，顺手取得 备用钥匙×1\n</fight>\n\n▶ 示范② · 通用结算（无掷骰：奇遇/拍卖/领赏等重大变动 + 低阶趣味奇物定型）：\n<fight>\n类型: 结算 | 项目: 奇遇·雾巷旧货摊\n变动: 金钱-30 | 获得 【普通】失重尖叫鸡(详见器物志)\n规则: 普通 | 充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮动作劣势-3\n</fight>\n\n▶ 示范③ · 角色微雕卡（仅重要具名者首登，或发生阵营反转、身份蜕变、背景揭晓等重大变化时输出；`目标` 写 `纯姓名 [友方/敌方/中立]`，**重大变化时必须沿用原纯姓名覆写重出**，不写掉血与好感；日常阶段性经历交由变量层增量归档；无既定性格的新增重要人物，从深度 0 的 3 组随机 MBTI 百分比混合候选中择 1 组契合或具合理反差感的配比建档，已有设定及无智怪物不取用，并写清语言风格与 1~2 句典型原话防 OOC；`触发词` 填 2~3 个专有名词，禁泛词）：\n<character>\n目标: 林默 [友方]\n职业: 旧书店掌柜\n面板: 平民\n触发词: 林默, 旧书店掌柜\n外观气质: 戴细框旧眼镜，指尖常沾墨渍，身形清瘦，周身带旧纸与冷茶气息\n性格底色: ISTJ/ENTP(70:30) · 外冷内谨、重契约实证，对陌生人戒心极重，私下却藏着爱抬杠与毒舌的跳脱劲\n语言风格: 语速偏慢、用词克制带旧式书卷气，习惯先停顿或反问再答，偶尔冒出一句冷幽默\n典型台词: 「字迹会骗人，但墨水的年份不会。」「这本账册我不卖，不过你可以坐下喝杯冷茶。」\n人物背景: 曾任市政档案员，十年前因追查失踪案遭辞退，隐居城南经营旧书店暗中查访\n专长人脉: 熟悉旧城地下管网与古籍装帧，能辨伪公文，随身携带黄铜放大镜与残缺名册\n</character>\n</mvu_gm_core>", MA = "<mvu_gm_ext_combat>\n【一、动作预算、对抗路由与核心公式】\n1. **预算与路由**：战时主角每回合恒定 `1移动 + 1标准动作 + 1附赠动作 + 1反应`（无额外多打），超载连招截断后续。换装/拔收/捡丢 = 免费交互(1次/回合)；自用耗材/启奇物/指挥造物切目标 = `[附赠动作]`；进攻/施法/制造/设陷/急救/交涉/撤离 = `[标准动作]`。\n   - 直击类 ➔ `vs AC`；控制/异变/环境/交涉/撤离 ➔ `vs 异常DC`（武器或造物附带异常随命中直接生效，不重掷）；己方辅助（护盾/治疗/召唤）免掷骰；`AOE` 单次掷骰与伤害通用。\n2. **公式与骰面闭环**：伤害与恢复骰面严格限定 `{d4, d6, d8, d10, d12}` 组合，禁造池外骰面。`异常DC = 8 + PB + max(感调, 体调)`；敌方攻击用 `d20 + 显式命中`；`伤害 = 基础骰 + 主属性调 + 装备/技能固定加值`（PB 永不加伤；无武器降级徒手 `1d4|钝击`）。主动技常耗 `2~5` 精力，单体威力约同阶武器 `1.5` 倍骰或附 1 项异常/位移/范围。\n\n【二、入战、先攻、战术声明、抗性与经验防刷】\n1. **入战、退场与先攻**：仅无防备杂兵且一击足以致命时走非战检定；凡同阶及以上、具名目标或持续敌意交锋强制入战（偷袭得手仅换首轮免检定我方先攻或首击优势 +3）。战时每轮仅推演 1 回合，**严格单幕推进，禁拆双幕**。战斗胜负仅由检定与数值决定，退场仅限 HP 归零、明确战意崩溃/投降或撤离成功，禁以突发神迹、反噬自爆等剧情杀代替结算。\n   - 首轮由主角掷 `d20 + 敏调(不加PB)` 对比敌方当前最高异常DC（静态门槛，敌不掷骰）：`≥` 我方先攻，`<` 敌方先攻；本场后续回合恒继承该先手归属不再重投（增援/阵亡/受控等变化均不改写，仅脱战重开新战重定）。\n   - `0 HP` 当场失反击权；入场独立作战的有智友方与召唤造物（`战斗.友方` 至多 2 席）每回合各自至多 1 次简明动作，平民不掷骰。\n2. **极值、战术声明、集群与外甲**：攻击掷骰自然 20 必中并暴击、自然 1 必失手；常规命中保底 1 伤；暴击或「围攻」恒按**单次取基础骰点数 ×2**（不重复耗池，不叠加）再加固定值。\n   - **非致死与部位瞄准**：仅玩家明确声明「非致死」时，常规命中致 0 HP 锁 `1 HP` 挂昏迷，自然 20 暴击则失手致死；明确瞄准关节/要害/施法器官等部位时主动吃劣势 `-3`，命中附 1 项局部限制（打断/迟缓/破甲等）。目标处于眩晕/禁锢/昏迷等失能态或崩溃被处决时，攻方直获优势 `+3` 且瞄准免劣势。免死/替死类效果单场限 1 次，触发时锁 `1 HP` 并消耗对应充能或载体。\n   - `≥3` 同类低阶敌或无智召唤/造物合并为单集群（动作恒写单倍基准；`HP > 50%`「围攻」检定 +2、基础骰 ×2，`≤ 50%`「崩溃」恢复原值）；有智友方 `0 HP` 倒地濒死，无智造物/集群 `0 HP` 当场溃散。载具/机甲/变身/夺舍等外甲态获独立耐久并可临时换装，爆毁或脱离同轮换回肉身装备，禁改肉身 HP 上限。\n3. **穿盾、抗性、撤离、休整与经验防刷**：\n   - 被护盾或载具承伤走常规伤；穿透护盾与载具直伤肉身/神智标**「穿盾真伤」**；`DOT` 回合末结算。弱点伤害 `×1.5`（向下取整）｜抗性伤害减半（向下取整，保底 1）｜常规免疫为 `0`（穿盾真伤或针对性属性/概念克制可破常规物理免疫）。\n   - 撤离占 `[标准动作]`（`d20+敏/智调+PB ≥ 敌最高异常DC`，失败吃反击）；主角 HP 或底线归 0 如实保留 `0` 并强制重伤昏迷/失控脱战，禁续战。短休(1h+)抓 1 颗 d6 回 `d6+体调` HP 与 50% 精力（于 `<fight>` 明写 d6 原值）；长休(6h+)回满主角与同行友方并清常规负面；危险区休整先过感知/隐匿检定，失败遭伏击。\n   - **战后经验防刷 3 锁**（升级与成长道具由引擎托管，禁手写升级）：同阶单敌 `50~100`｜精英/集群 `150~250`｜Boss `350~600`（非击杀脱战酌减）；主角高出目标 1 个大位阶以上经验归 `0`；同类多敌集群衰减（首只 100%，其余每只 20%）；单次输出总经验受当前位阶上限锁死（`普300 / 精1000 / 稀3000 / 史8000 / 传20000`）。\n\n【三、敌方数值基线、定位偏移与技能配额】\n1. **同阶基线**（锚定主角当前位阶与 `MaxHP`）：HP 杂兵 `0.5~0.8x`｜标准 `1.0~1.3x`｜精英 `1.8~2.5x`｜集群(`≥3`) `2.0~3.0x`｜Boss `3.5~5.0x`。AC/异常DC/命中/普攻骰：`普通(10~12|+2~3|1d4~1d8)`｜`精良(12~14|+4~5|1d8+1~2d6)`｜`稀有(14~16|+6~7|2d6+2~2d8)`｜`史诗(16~18|+8~9|3d8+3)`｜`传说(18~20|+10~12|4d10+5)`。\n2. **定位偏移与技能配额**：均衡按基线｜重装/构造体 `AC+2, HP+20%, 异常DC-1`｜法系/精神 `AC-2, 异常DC+2`｜高敏/刺客 `AC+1, 命中+1, HP-20%`。杂兵/集群 `0` 主动技；标准/精英 `1` 特色技（冷却 `2~3` 轮或半血触发）；Boss/高危异常 `2` 特色技（禁无冷却连发）。`基线:` 恒记主普攻，特色技释放当轮在动作行标正交词。\n\n【四、战斗面板协议（含双示范）】\n- 首轮入战必写 `基线:`（多单位间用中文分号 `；` 隔开）；`我方状态` 主角必排首位；战中精力/充能消耗或战末掉落/经验统一收口在末尾 `结算:` 行；战力型 `<character>` 的 `面板` 写 `MaxHP:数 | AC:数 | DC:数`。\n\n▶ 示范① · 首轮入战（先攻 + 召唤造物 + 敌集群 + 战中结算）：\n<fight>\n类型: 战斗 | 回合: R01 | 先攻: 我方先攻(d20(13)+1=14 vs DC10)\n我方动作: 精准突刺[穿刺] | 检定: d20(12)+1+2=15 vs AC12 | 结果: 命中 | 伤害: -8\n友方动作: 蒸汽骑士·齿轮重斩[火/斩击] | 检定: d20(14)+4=18 vs AC12 | 结果: 命中 | 伤害: -7\n敌方反击: 猛扑[钝击](围攻) | 检定: d20(4)+2+2=8 vs AC11 | 结果: 闪避 | 伤害: 0\n我方状态: 主角 HP 12/12 [完好] | 精力 8/10 | 蒸汽骑士 HP 22/22 [造物]\n敌方状态: 敌集群 HP 15/30 [崩溃]\n基线: 蒸汽骑士 HP22|AC16/DC11|齿轮重斩(+4/1d8+2|火/斩击|vsAC)；敌集群×4 HP30|AC12/DC10|猛扑(+2/1d6+1|钝击|vsAC)\n结算: 精力-2\n</fight>\n\n▶ 示范② · 次轮终结（继承先攻 + 高阶概念奇物弹反 + 战后掉落收口）：\n<fight>\n类型: 战斗 | 回合: R02 | 先攻: 继承我方先攻\n我方动作: 矢量反转尖叫鸡·重力弹反[异变/精神] | 检定: d20(16)+2=18 vs DC14 | 结果: 弹反生效 | 伤害: 敌自伤-15\n我方状态: 主角 HP 12/12 [完好] | 精力 3/10\n敌方状态: 敌集群 HP 0/30 [全灭]\n结算: 精力-5 | 充能0/1 | 经验+180 | 金钱+25 | 掉落 腐化核心×1\n</fight>\n</mvu_gm_ext_combat>", kA = "<mvu_gm_ext_items>\n【一、五阶标尺、D20 精度上限与交易守恒】\n1. **品质即数值位阶**（基准购买力按世界货币等比折算；高武/修仙/科幻恒用相对强度，禁破万膨胀值）：\n   - `普通(1~4级|基准价20~50≈日薪|DC10|兵器1d6~1d8|耗材1d6~1d8)`\n   - `精良(5~8级|价100~250≈旬薪|DC13|兵器1d8+1~2d6|耗材2d6)`\n   - `稀有(9~12级|价500~1500≈月产|DC16|兵器2d6+2~2d8|耗材3d6)`\n   - `史诗(13~16级|价3000~10000≈年产|DC20|兵器3d8+3|耗材4d8)`\n   - `传说(17级+|价15000+≈倾城|DC25|兵器4d10+5|耗材5d10)`\n2. **D20 有界精度上限**：属性标尺平民 `8~10`｜初阶 `10~14`｜精英 `14~16`｜大师 `16~18`｜常规上限 `20`（超凡不破 `24`）。永久 AC/命中/属性常驻加值上限：`精良+1 / 稀有+2 / 史诗与传说+3`；单次 `(护盾)` 约 `30%~60% MaxHP`，`(载具)` 约 `100%~200% MaxHP`。\n3. **定价独立性与交易**：日常杂物价 `1~5`；常规出售半价回收（禁凭空套利刷钱）。定价仅由客观标尺与稀缺度决定，禁按主角当前资产量动态涨价；交易遵循理性找零与议价。\n\n【二、道具四分边界、锁数值放脑洞与概念转化】\n1. **道具四分归属与「唯一」品质**：\n   - **四分边界**：耗材/素材/杂物仅入 `道具`（括号写效）；常规装备仅入 `道具` 与装备槽（写骰/AC）；特色奇物/复杂装备入 `道具(详见...)` + 唯一附属源并受物失规消；内生技能/功法仅入 `技能`/`状态Buff`，不入 `道具`。\n   - **唯一品质**：`【唯一】` 仅表出处特殊与不可量产，不代表高数值，可纯偏诡异机制、剧情或趣味，无法常规制造。\n2. **位阶锁数值上限，不锁机制脑洞**：奇遇、宝箱、旧货摊、异常收容间等特殊探索情境，鼓励产出具独特物理或概念机制的趣味奇物（禁沦为清一色数值白板）；一切离谱表象只要具实战价值，均须坍缩为可算的规则后果：\n   - **低阶（普通/精良/唯一低效）**：数值克制，以一次性、苛刻触发条件或敌我不分副作用等软硬限制收束强度；\n   - **中阶（稀有）**：可具复合机制或稳定控场，必绑常规硬代价（耗 `2~3` 精力 / 限 `3~5` 次充能 / 冷却或环境限制等代价）；\n   - **高阶（史诗/传说）**：可具召唤或弹反、时间回溯、因果置换等局部规则改写，必绑强硬代价（耗 `4~6` 精力 / 扣底线 / 限 `1~3` 次充能 / 负面反噬等重代价），且对同阶及以上具名目标限单次/单轮生效。\n3. **概念可计算转化词典**：冷却/耐久/弹药 ➔ `X次/场` 或消耗品｜概率触发 ➔ `d20≥阈值`｜射程/位移 ➔ `范围:X` 或 `无法行动N轮`｜攻速/移速/吟唱 ➔ `先攻/敏捷±N`｜嘲讽/仇恨 ➔ `[控制]` 强制集火。\n4. **高低阶离谱奇物演化示范**：\n   - 低阶整活：`【普通】失重尖叫鸡` ➔ `充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮劣势-3`\n   - 高阶改写：`【史诗】矢量反转尖叫鸡` ➔ `充能:1/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身（同阶限单次）`\n\n【三、极简生产检定与特色器物定型】\n1. **生产改装与物失规消**：基础加工（原材料形态转换）免检定、无失败、无经验，仅耗时间；成品/改装/附魔须备同阶核心素材且成品品质 `≤` 核心素材与作业条件上限，无图纸限单件试制，持图纸方可批量，单次走 `<fight>类型: 检定</fight>` 过品质 `DC`（`10/13/16/20/25`）：自然 1 素材全损并伴意外后果｜未达 DC 损半材或降级｜达标正常产出｜自然 20 或超 DC≥5 精益求精（单件额外 1 条轻量词条或充能+1，批量产量微增）。仅主角亲手制成成品获一次性经验（同阶单敌 50%，不按批量叠加）。**载体归零、售出、转赠或损毁同轮，其附属规则立即失效**。\n2. **特色器物定型契约**：凡首次获得、打造或重大改装带复合规则或硬代价的特色器物（无论是否掷骰），须在 `<fight>`（`检定` 的 `效果:`、`战斗` 的 `结算:` 或 `类型: 结算`）中亲自写死：品质与完整名、充能/耐久、动作与硬代价、`[三轴正交标签]` 与确切效果，禁留白交由变量层猜测。\n</mvu_gm_ext_items>", DA = "<mvu_dsl_core>\n【一、编译铁律与真源优先级】\n1. **真源优先级**：本轮含 `<fight>`（`战斗`/`检定`/`结算`）或 `<character>`/`<time>` 时，数值、正交词条与奖惩**严格以面板为唯一真源**；无面板时再按正文提取，禁脑补。**只写源变动（原因），严禁手写引擎托管的衍生值与善后（结果）**。\n2. **语法外壳**：全部指令放入唯一 `<UpdateVariable>...</UpdateVariable>`（无变动写空标签 `<UpdateVariable></UpdateVariable>`）；纯指令，禁注释/代码块/中文引号；统一半角单引号 `'`，值禁含 `'`/`<`/`>`；同路径每轮限 1 条。\n\n【二、容器规则与键-值-尾标正交规范（仅操作档案已有分类）】\n1. **三类容器**：\n   - **定态**（`环境`/`主角`/`属性`）：仅改已有键，禁增删清。**主角永久独居根容器 `主角`，严禁写入 `角色` 或 `战斗.友方`**。\n   - **扁态**（`道具`/`状态Buff`/`任务`/`角色`/`技能` 及档案已启用的开放分类如 `器物志`/`势力` 等）：严格单层 `分类.键名`，禁嵌套，可增改删。\n   - **战态**（`战斗`）：仅载战斗包时按其协议操作。\n2. **键名定身份**：禁含 `.` `[` `]` `'` `\"` `\\`，禁混动态状态、剩余次数或阵营后缀；`道具` 键名 `名称(简述≤12字)`，已有道具原样复用，改装/破损走旧 `-1` 新 `+1`。\n3. **值记状态、四分归属与 5 原子坍缩**：\n   - 货币 ➔ `主角.金钱`；非主角在场/同行独立人格 ➔ `角色.<纯姓名>` 写 `'友方|敌方|中立 | 平民或面板 | 好感:数 | 状态:简述'`（路人杂兵不入档）；\n   - **四分落盘**：耗材/素材与常规装备仅入 `道具`（纯数字，不入 `器物志`/`技能`）；特色奇物入 `道具(详见...)` + 按档案已有分类自上而下命中即止（`器物志 → 技能 → 状态Buff挂(永久)`），禁跨容器双写，**载体归 0/售出/损毁同轮 `_.unset` 附属条目**；内生技能/功法仅入 `技能`/`状态Buff`，不入 `道具`。\n   - 生存底线 ➔ `主角.<指标名>(底线)`；非血肉持久对抗/警戒/工程等渐进事件 ➔ `任务` 双轨钟 `'进度:X/Y | 风险:A/B'`；\n   - 时间回溯、重力弹反等非常规/概念系后果 ➔ 仅组合 **5 原子操作**（数值增减｜状态Buff｜任务进度｜实体生灭｜叙事权限）；同名同源状态覆写刷新，不重复新建叠层键。\n4. **尾标作用域**：`状态Buff` 仅承主角状态与全局场地，核心值末仅认 **2 硬尾标**——可休整清 `(负面)`、常驻 `(永久)`（每条至多 1 硬尾标，普通时效如 `(2h)` 到期 `_.unset`；战斗包另启 3 标）；**`(底线)` 仅标于 `主角.<指标名>(底线)` 键名，严禁写入 `状态Buff`**。\n\n【三、唯一指令路由与通用托管禁区】\n- 数值增减 ➔ `_.add('路径', ±N)`｜文本/管道/换装 ➔ `_.set('路径', 值)`｜到期/完结/离场/物失规消 ➔ `_.unset('路径')`｜重要人物进展 ➔ `_.lore('纯姓名', '≤25字')`。\n- **托管禁区（禁手写）**：`道具` ≤ 0 清理；正文含标准 `<time>` 行时自动同步 `环境.时间`/`地点`（无 `<time>` 或残缺时显式 `_.set` 补全）；`<character>` 自动建档与覆写；`(底线)` 归 0 挂崩溃与回升解除。\n\n【通用与概念坍缩范例】\n▶ 日常与任务钟：\n<UpdateVariable>\n_.set('环境.地点简记', '雨夜旧书店，柜台留着半杯冷茶')\n_.add('主角.金钱', -15)\n_.add('道具.备用钥匙(通往档案室)', 1)\n_.set('状态Buff.精神紧绷', '感知检定-3(负面)')\n_.set('任务.潜入档案室', '进度:2/3 | 风险:0/3 | 线索:撬开外锁')\n_.set('角色.林默', '友方 | 平民 | 好感:15 | 状态:协助翻阅旧账')\n_.lore('林默', '在地下室发现关键名册')\n</UpdateVariable>\n▶ 概念效果 5 原子坍缩（如时间回溯）：`_.heal(4)` ｜ `_.add('主角.精力或法力', -4)` ｜ `_.add('主角.理智值(底线)', -2)` ｜ `_.set('任务.逃离翼区', '进度:1/3 | 风险:0/3')`\n</mvu_dsl_core>", OA = "<mvu_dsl_ext_combat>\n【一、`战斗` 容器不变量与战斗 3 硬尾标】\n1. **`战斗` 临时二层容器**：仅含 `回合` 与 `友方`/`敌方.<名>`（`友方` 严禁写入主角，无非主角同行战力/召唤物时省略 `友方` 键），单位值为单行管道文本，残血下限 `0`。\n   - **数量判别**：`数量:X/Y` 仅用于集群（初始 ≥ 2），单体禁写数量段。\n   - **状态纯度**：`状态:` 仅承规则态短词与机械状态（`受损/围攻/崩溃/造物/灼烧(-2HP/轮)/停滞` 等机械标签），严禁摘录正文感官/外观描写；无智召唤物固定带 `造物` 或 `召唤`。\n   - **增量不变式**：首轮 `_.set('战斗', {...})` 建盘；次轮严格复用既有键名按子路径增量覆写，必保原固定字段（`HP`/`AC`/`异常DC`/`动作` 主普攻及正交词）不缺漏，敌方释放特色技当轮不覆盖主普攻基线。\n2. **战斗 3 硬尾标（挂于 `状态Buff` 值末）**：\n   - 外层护盾/载具**仅限纯点数格式** `剩余N点(护盾)` / `剩余N点(载具)`（百分比减伤、次数抵挡或结界等非点数效果严禁套用，改标 `(战时)`）；战时倒计时/充能标 `(战时)`；\n   - 常驻与临时 AC 增减统一入 `状态Buff`（如 `AC+1(永久)`/`AC+2(战时)`），禁寄生在装备括号内；敌方个体异常随目标入 `战斗.敌方.<名>`。\n3. **战力档案与外甲换装**：战力型 `角色.<纯姓名>` 写 `'阵营 | HP:现/满 AC:数 DC:数 | 好感:数 | 状态:简述'`；载具/变身爆毁或脱离同轮换回肉身装备。\n\n【二、战斗与休整唯一路由】\n- 主角受击（盾→载具→HP）➔ `_.dmg(N)`（禁直改 `主角.生命值`）｜穿盾真伤（穿透护盾与载具）➔ `_.dmg(N, true)`｜免死/替死触发锁 `1 HP` 时仅传令 HP 降至 `1` 的实际扣血量并同步扣除免死充能或载体（防误触 0HP 脱战）｜治疗 ➔ `_.heal(N)`｜休整 ➔ `_.rest('short', d6点数)` / `_.rest('long')`｜经验 ➔ `_.add('主角.经验值', N)`。\n- **0HP 与脱战一刀切**：敌方 `0HP` 写 `HP:0/满`（全灭时引擎自动清盘）；友方无智造物/召唤物 `0HP` 显式 `_.unset('战斗.友方.<名>')`；友方有智同伴 `0HP` 保留 `HP:0/满`；非击杀撤离先更新掉血友方再 `_.set('战斗', {})`（同轮长休须先清盘再 `_.rest('long')`）。\n\n【三、战斗托管禁区（禁手写衍生值与善后）】\n`护甲等级AC`、`异常DC`、体调联动 `最大生命值`、受击后 `(护盾)`/`(载具)` 扣减、升级全套（等级/PB/血蓝上限/升级道具）、敌 `0HP` 剔除与全灭清盘、敌集群 `围攻⇄崩溃`、脱战清 `(护盾)`/`(战时)` 与回写友方 HP、主角 `0HP` 脱战挂「重伤虚弱」。\n\n【战斗分场景极简范例】\n▶ 首轮建盘：\n<UpdateVariable>\n_.dmg(6)\n_.add('主角.精力或法力', -2)\n_.set('状态Buff.能量护盾', '剩余8点(护盾)')\n_.set('战斗', { '回合': 'R01(我方先攻)', '友方': { '蒸汽骑士': 'HP:22/22 | AC:16/异常DC:11 | 动作:齿轮重斩(命中+4|1d8+2|火/斩击|vsAC) | 状态:造物' }, '敌方': { '敌集群': '数量:4/4 | HP:15/30 | AC:12/异常DC:10 | 动作:猛扑(命中+2|1d6+1|钝击|vsAC) | 状态:崩溃' } })\n</UpdateVariable>\n▶ 次轮终结与掉落（全灭禁手写清盘）：\n<UpdateVariable>\n_.add('主角.精力或法力', -5)\n_.set('器物志.矢量反转尖叫鸡', '史诗 | 充能:0/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身')\n_.set('战斗.敌方.敌集群', '数量:4/4 | HP:0/30 | AC:12/异常DC:10 | 动作:猛扑(命中+2|1d6+1|钝击|vsAC) | 状态:崩溃')\n_.add('主角.经验值', 180)\n_.add('主角.金钱', 25)\n_.add('道具.腐化核心(奇物素材)', 1)\n</UpdateVariable>\n▶ 造物 0HP 退场 & 非战休整：`_.unset('战斗.友方.蒸汽骑士')` ｜ `_.rest('short', 4)` / `_.rest('long')`\n</mvu_dsl_ext_combat>", wA = "<mvu_dsl_ext_items>\n【一、器物键名、防具 AC 与防误合并红线】\n1. **键名格式**：带品质装备/奇物/高阶素材写 `【品质】名称(简述≤12字)`（含 `【唯一】` 品质）；无品质常规物写 `名称(简述≤12字)`。禁把剩余次数或实时耐久写入 `道具` 键名，操作已有物原样复用原键名。\n   - **武器括号**：常规武器必含骰面与正交词（如 `【稀有】霜语(1d8|斩击/冰)`）；复杂奇物写 `详见器物志` 或 `详见技能`。\n   - **防具括号**：必含可算 AC 写法——无护 `AC10+敏调`｜轻护 `AC11~13+敏调`｜中护 `中甲AC13~15+敏调`（**必显式带「中甲」**）｜重护 `重甲AC16~18`（**禁写「+敏调」**）；兼复杂词条时同时保留 AC 与 `详见` 指针（优先于 12 字限制，如 `【稀有】符文轻甲(AC13+敏调|详见技能)`）。\n2. **防误合并**：同名不同效/破损度须在括号区分（如 `药水(回血)` vs `药水(回蓝)`、`【普通】铁剑(1d8|斩击)` vs `【普通】铁剑(破损1d4|钝击)` 等同名词条区分）。\n\n【二、复合奇物三级降级、生产损耗与穿脱改装】\n1. **规则落盘（按档案已有分类自上而下命中即止，严禁跨容器双写）**：\n   - **首选 `器物志`**：`器物志.<纯名>: '品质 | 充能或耐久:X/Y | [动作|代价][正交标签] 效果简述'`；\n   - **次选 `技能`**：`技能.<纯名>: '[动作|代价][正交标签] 效果|限次'`（≤35字）；\n   - **兜底 `状态Buff`**：`状态Buff.<纯名>: '效果(永久)'`。\n2. **换装、改装与生产损耗**：换装原样复制 `道具` 键名写入 `主角.当前武器`/`当前防具`，主动卸下写 `'无'`（引擎自动回填默认空手/无甲）；生产失败半损/全损按实际损毁数 `_.add('道具.xxx', -N)`；改装/附魔/破损走旧键 `-1` + 新键 `+1`（穿戴中同轮更新装备槽与规则条目；破损为无词条废品时去掉 `详见` 指针并同步 `_.unset` 附属规则）。\n3. **托管禁区（禁手写）**：`道具` ≤ 0 清理；穿戴装备耗尽自动重置空手/无甲；穿脱防具自动重算 AC；货币与道具增量自动渲染收益卡。\n\n【器物全场景极简范例】\n<UpdateVariable>\n_.add('主角.金钱', -210)\n_.add('道具.【精良】防刺风衣(AC13+敏调)', 1)\n_.set('主角.当前防具', '【精良】防刺风衣(AC13+敏调)')\n_.add('道具.【稀有】霜语(1d8|斩击/冰)', 1)\n_.add('道具.【普通】失重尖叫鸡(详见器物志)', 1)\n_.set('器物志.失重尖叫鸡', '普通 | 充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮劣势-3')\n_.add('道具.【史诗】矢量反转尖叫鸡(详见器物志)', 1)\n_.set('器物志.矢量反转尖叫鸡', '史诗 | 充能:1/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身')\n_.add('道具.【稀有】秘宝核心(详见技能)', -1)\n_.unset('技能.秘宝核心')\n</UpdateVariable>\n</mvu_dsl_ext_items>", RA = `<subapi_compiler_charter>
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
</subapi_compiler_charter>`, jA = `<subapi_anomaly_collapse_patch>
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
</subapi_anomaly_collapse_patch>`, UA = `<compiler_tail_lock>
立即输出唯一一组 <UpdateVariable>...</UpdateVariable>（无变动输出 <UpdateVariable></UpdateVariable>）。
核对底线：以<fight>面板为唯一真源｜只写源变动｜半角单引号且值禁含'<>｜禁代码围栏与解释｜主角禁入角色与战斗.友方｜盾/载具限纯点数｜常规装备不入器物志｜敌方个体异常写战斗.敌方｜物失规消与无智造物0HP须_.unset。
</compiler_tail_lock>`, zA = /* @__PURE__ */ new Set(["普通", "精良", "稀有", "史诗", "传说", "唯一"]);
function Kf(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function $A(n) {
  const i = {}, o = /进度[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  o && (i.progress = Number.parseInt(o[1] ?? "0", 10), i.maxProgress = Math.max(1, Number.parseInt(o[2] ?? "3", 10)));
  const r = /风险[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  r && (i.risk = Number.parseInt(r[1] ?? "0", 10), i.maxRisk = Math.max(1, Number.parseInt(r[2] ?? "3", 10)));
  const c = n.split("|").map((f) => f.trim()).filter((f) => f.length > 0 && !/^(?:进度|风险)[:：]/.test(f));
  return c.length > 0 && (i.note = c.join(" | ").slice(0, 160)), i;
}
function LA(n) {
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
    if (f && f[1]) {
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
function BA(n) {
  const i = {}, o = n.split("|").map((f) => f.trim()).filter((f) => f.length > 0), r = [];
  for (const f of o) {
    if (zA.has(f)) {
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
function tu(n) {
  const i = {}, o = /数量[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  o && (i.count = Number.parseInt(o[1] ?? "1", 10), i.maxCount = Math.max(1, Number.parseInt(o[2] ?? "1", 10)));
  const r = /HP[:：]?\s*(\d+)\s*\/\s*(\d+)/i.exec(n);
  r && (i.hp = Number.parseInt(r[1] ?? "0", 10), i.maxHp = Math.max(1, Number.parseInt(r[2] ?? "1", 10)));
  const c = /AC[:：]?\s*(\d+)/i.exec(n);
  c && (i.ac = Number.parseInt(c[1] ?? "10", 10));
  const f = /(?:异常)?DC[:：]?\s*(\d+)/i.exec(n);
  f && (i.dc = Number.parseInt(f[1] ?? "10", 10));
  const d = /动作[:：]\s*([^|]+)/.exec(n);
  d && d[1] && (i.action = d[1].trim().slice(0, 140));
  const m = /状态[:：]\s*([^|]+)/.exec(n);
  if (m && m[1]) {
    const g = m[1].trim().slice(0, 100);
    i.status = g, (g.includes("造物") || g.includes("召唤")) && (i.isConstruct = !0);
  }
  return i;
}
function HA(n) {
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
      typeof g == "string" && (d[m] = tu(g));
    Object.keys(d).length > 0 && (o.alliesSet = d);
  }
  const f = n.敌方;
  if (typeof f == "object" && f !== null && !Array.isArray(f)) {
    const d = {};
    for (const [m, g] of Object.entries(f))
      typeof g == "string" && (d[m] = tu(g));
    Object.keys(d).length > 0 && (o.enemiesSet = d);
  }
  return o;
}
function Vs(n) {
  var E;
  const i = {}, o = {}, r = {}, c = {}, f = {}, d = {}, m = {}, g = [], h = {}, v = {}, y = {};
  let b = null;
  const _ = {}, N = {}, x = {}, w = {}, F = () => (b || (b = {}), b);
  for (const C of n) {
    if (C.method === "dmg") {
      const U = typeof C.args[0] == "number" ? C.args[0] : 0, O = C.args[1] === !0, X = typeof h.damage == "number" ? h.damage : 0;
      h.damage = X + U, O && (h.bypassShield = !0);
      continue;
    }
    if (C.method === "heal") {
      const U = typeof C.args[0] == "number" ? C.args[0] : 0, O = typeof h.heal == "number" ? h.heal : 0;
      h.heal = O + U;
      continue;
    }
    if (C.method === "rest") {
      const U = C.args[0] === "long" ? "long" : "short", O = typeof C.args[1] == "number" ? C.args[1] : void 0;
      h.rest = {
        mode: U,
        ...O !== void 0 ? { explicitRoll: O } : {}
      };
      continue;
    }
    if (C.method === "lore") {
      const U = typeof C.args[0] == "string" ? C.args[0] : "", O = typeof C.args[1] == "string" ? C.args[1] : "";
      U && O && g.push({ name: U, text: O });
      continue;
    }
    const D = C.path ?? "", M = C.args[0];
    if (C.method === "set") {
      if (D === "环境.时间" && typeof M == "string")
        o.time = M, w.time = M;
      else if (D === "环境.地点" && typeof M == "string")
        o.location = M, w.location = M;
      else if (D === "环境.当前目标" && typeof M == "string")
        o.currentGoal = M;
      else if (D === "环境.地点简记" && typeof M == "string")
        o.locationNote = M, w.locationSummary = M;
      else if (D === "主角.金钱" && typeof M == "number")
        i.goldSet = Math.max(0, Math.floor(M));
      else if ((D === "主角.精力或法力" || D === "主角.精力" || D === "主角.法力") && typeof M == "number")
        h.mpSet = Math.max(0, Math.floor(M));
      else if (D.startsWith("主角.") && D.endsWith("(底线)") && typeof M == "number") {
        const U = D.slice(3);
        r[U] = {
          ...r[U] ?? {},
          current: Math.max(0, Math.round(M))
        };
      } else if (D === "主角.当前武器" && typeof M == "string")
        _.equippedWeapon = M, h.weapon = M;
      else if (D === "主角.当前防具" && typeof M == "string")
        _.equippedArmor = M, h.armor = M;
      else if (D.startsWith("状态Buff.") && typeof M == "string")
        c[D.slice(7)] = M;
      else if (D.startsWith("任务.") && typeof M == "string")
        f[D.slice(3)] = $A(M);
      else if (D.startsWith("角色.") && typeof M == "string")
        d[D.slice(3)] = LA(M);
      else if (D.startsWith("技能.") && typeof M == "string")
        m[D.slice(3)] = M;
      else if (D.startsWith("器物志.") && typeof M == "string")
        x[D.slice(4)] = BA(M);
      else if (D === "战斗" && Kf(M)) {
        const U = HA(M);
        b = { ...b ?? {}, ...U };
      } else if (D.startsWith("战斗.敌方.") && typeof M == "string") {
        const U = D.slice(6);
        U && (y[U] = tu(M));
      } else if (D.startsWith("战斗.友方.") && typeof M == "string") {
        const U = D.slice(6);
        U && (v[U] = tu(M));
      }
    } else if (C.method === "add" && typeof M == "number") {
      if (D === "主角.金钱") {
        const U = typeof i.goldDelta == "number" ? i.goldDelta : 0;
        i.goldDelta = U + M;
      } else if (D === "主角.精力或法力" || D === "主角.精力" || D === "主角.法力") {
        const U = typeof h.mpDelta == "number" ? h.mpDelta : 0;
        h.mpDelta = U + M;
      } else if (D === "主角.经验值" || D === "主角.经验") {
        const U = typeof h.expDelta == "number" ? h.expDelta : 0;
        h.expDelta = Math.max(0, U + M);
      } else if (D.startsWith("主角.") && D.endsWith("(底线)")) {
        const U = D.slice(3), O = ((E = r[U]) == null ? void 0 : E.delta) ?? 0;
        r[U] = {
          ...r[U] ?? {},
          delta: O + Math.round(M)
        };
      } else if (D.startsWith("道具.")) {
        const U = D.slice(3);
        N[U] = (N[U] ?? 0) + M;
      }
    } else if (C.method === "unset") {
      if (D.startsWith("状态Buff."))
        c[D.slice(7)] = null;
      else if (D.startsWith("任务."))
        f[D.slice(3)] = null;
      else if (D.startsWith("角色."))
        d[D.slice(3)] = null;
      else if (D.startsWith("技能."))
        m[D.slice(3)] = null;
      else if (D.startsWith("器物志."))
        x[D.slice(4)] = null;
      else if (D.startsWith("战斗.友方.")) {
        const U = D.slice(6);
        U && (v[U] = null);
      } else if (D.startsWith("战斗.敌方.")) {
        const U = D.slice(6);
        U && (y[U] = null);
      }
    }
  }
  if (Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r), Object.keys(c).length > 0 && (i.buffsSet = c), Object.keys(f).length > 0 && (i.tasksSet = f), Object.keys(d).length > 0 && (i.rolesSet = d), Object.keys(m).length > 0 && (i.skillsSet = m), g.length > 0 && (i.loreAdd = g), Object.keys(v).length > 0) {
    const C = F(), D = Kf(C.alliesSet) ? C.alliesSet : {};
    C.alliesSet = { ...D, ...v };
  }
  if (Object.keys(y).length > 0) {
    const C = F(), D = Kf(C.enemiesSet) ? C.enemiesSet : {};
    C.enemiesSet = { ...D, ...y };
  }
  return b && (h.encounter = b), Object.keys(N).length > 0 && (_.inventoryAdd = N), Object.keys(x).length > 0 && (_.artifactCodexSet = x), { mvuBase: i, d20Combat: h, itemsEcon: _, atlas: w };
}
function IA() {
  return [
    {
      pluginId: "mvu-base",
      translate: () => null,
      compileBatch: (n) => {
        const { mvuBase: i } = Vs(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    },
    {
      pluginId: "d20-combat",
      translate: () => null,
      compileBatch: (n) => {
        const { d20Combat: i } = Vs(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    },
    {
      pluginId: "items-economy",
      translate: () => null,
      compileBatch: (n) => {
        const { itemsEcon: i } = Vs(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    },
    {
      pluginId: "atlas",
      translate: () => null,
      compileBatch: (n) => {
        const { atlas: i } = Vs(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    }
  ];
}
const PA = "masic-v810-main-gm", qA = "masic-v810-subapi", VA = [
  {
    id: "masic:gm:core",
    target: "main_gm",
    role: "gm_rule",
    title: "[MVU_GM_CORE] 通用裁决、事实锚点与面板协议 (UID=1)",
    description: "主 AI 静态缓存 · Order 80 · 关联 mvu-base 模块，一字不改",
    defaultEnabled: !0,
    order: 80,
    linkedPluginId: "mvu-base",
    content: TA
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
    content: MA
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
    content: kA
  }
], GA = [
  {
    id: "masic:subapi:charter",
    target: "sub_api",
    role: "charter",
    slot: "slot1_head",
    title: "槽位1 · 原生核心编译器宪章 (DEFAULT_CHARTER_PROMPT)",
    description: "副 AI 静态前缀宪章，一字不改（可自定义编辑与一键还原）",
    defaultEnabled: !0,
    order: 10,
    content: RA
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
    content: DA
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
    content: OA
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
    content: wA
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
    content: jA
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
    content: UA
  }
], YA = {
  packId: PA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 主 AI 规则包（原版一字不改）",
  description: "包含原版 UID=1/2/3 主 AI 裁决与面板协议，独立可开关、可编辑、可一键还原或完全让位于酒馆外部世界书。",
  sections: VA
}, XA = {
  packId: qA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 副 AI 编译与宪章包（原版一字不改）",
  description: "包含原版 UID=4/5/6 变量编译法典及原生 3 套副 AI 编译器提示词（宪章/坍缩补丁/尾锚锁），支持双轨解析与自由编排。",
  sections: GA
}, L0 = 145, B0 = 86, FA = 0.45, KA = 2.4, QA = 30, nu = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function ka(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ZA(n) {
  if (!ka(n))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const i = {};
  if (ka(n.nodes))
    for (const [d, m] of Object.entries(n.nodes)) {
      if (!ka(m)) continue;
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
      if (!ka(d)) continue;
      const m = typeof d.from == "string" ? d.from : "", g = typeof d.to == "string" ? d.to : "";
      m && g && i[m] && i[g] && o.push({ from: m, to: g });
    }
  const r = {};
  if (ka(n.roster))
    for (const [d, m] of Object.entries(n.roster)) {
      if (!ka(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const h = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], v = Array.isArray(m.chronicle) ? m.chronicle.filter(ka).map((y) => ({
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
  const c = ka(n.pendingLore) ? Object.keys(n.pendingLore).filter((d) => {
    const m = n.pendingLore && ka(n.pendingLore) ? n.pendingLore[d] : null;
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
function JA(n, i = 10) {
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
function WA(n) {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const c = JA(r.name, 10);
    i.set(r.name, c), o.set(c, (o.get(c) ?? 0) + 1);
  }
  for (const r of n) {
    const c = i.get(r.name) ?? r.name;
    if ((o.get(c) ?? 0) <= 1) continue;
    const f = r.name.trim().split(/[·•]+/).map((m) => m.trim()).filter(Boolean), d = f[0];
    if (f.length >= 2 && d) {
      const g = `${d.slice(0, 2)}·${c}`;
      i.set(
        r.name,
        g.length > 10 ? `${g.slice(0, 9)}…` : g
      );
    }
  }
  return i;
}
function Gs(n) {
  return Number.isFinite(n) ? Math.min(
    KA,
    Math.max(FA, Number(n.toFixed(2)))
  ) : 1;
}
function Qs(n, i, o, r, c) {
  const f = r / 2, d = c / 2;
  return [
    f + (n * L0 - o.camX) * o.zoom,
    d + (i * B0 - o.camY) * o.zoom
  ];
}
function eC(n, i, o, r, c, f, d = QA) {
  let m = null, g = d;
  for (const h of o) {
    const [v, y] = Qs(
      h.x,
      h.y,
      r,
      c,
      f
    ), b = Math.hypot(n - v, i - y);
    b < g && (g = b, m = h);
  }
  return m;
}
const tC = "view-atlas-canvas", nC = "atlas";
function aC(n) {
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
function pv(n) {
  if (!n) return 0;
  let i = 0;
  const o = n.querySelectorAll("canvas");
  for (const r of o)
    r.width = 0, r.height = 0, i += 1;
  return i;
}
function vv(n, i, o, r) {
  if (!n.isConnected) return;
  const c = n.getContext("2d", { alpha: !1 });
  if (!c) return;
  const f = n.getBoundingClientRect(), d = Math.max(120, Math.round(f.width || 300)), m = Math.max(120, Math.round(f.height || 240)), g = i.ownerDocument.defaultView, h = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), v = Math.round(d * h), y = Math.round(m * h);
  (n.width !== v || n.height !== y) && (n.width = v, n.height = y);
  const b = aC(i);
  c.setTransform(h, 0, 0, h, 0, 0), c.fillStyle = b.bg, c.fillRect(0, 0, d, m), c.save(), c.globalAlpha = 0.45, c.strokeStyle = b.gold, c.lineWidth = 1.5, c.beginPath();
  for (const x of o.edges) {
    const w = o.nodes[x.from], F = o.nodes[x.to];
    if (!w || !F) continue;
    const [E, C] = Qs(w.x, w.y, r, d, m), [D, M] = Qs(F.x, F.y, r, d, m);
    c.moveTo(E, C), c.lineTo(D, M);
  }
  c.stroke(), c.restore();
  const _ = Object.values(o.nodes), N = WA(_);
  c.textAlign = "center";
  for (const x of _) {
    const [w, F] = Qs(x.x, x.y, r, d, m);
    if (w < -90 || w > d + 90 || F < -40 || F > m + 40) continue;
    const E = x.name === o.currentLocation, C = x.name === r.selectedLoc, D = nu[x.biome] ?? nu.landmark;
    D && (C && (c.strokeStyle = b.cyan, c.lineWidth = 1.5, c.beginPath(), c.arc(w, F, 12.5, 0, Math.PI * 2), c.stroke()), c.fillStyle = E ? b.gold : x.danger === "danger" ? "#2c0b12" : D.fill, c.strokeStyle = E ? b.goldHi : x.danger === "danger" ? b.crimson : D.stroke, c.lineWidth = E ? 2.2 : 1.6, c.beginPath(), c.arc(w, F, 9, 0, Math.PI * 2), c.fill(), c.stroke(), c.font = "800 9px monospace", c.fillStyle = E ? b.bg : x.danger === "danger" ? "#ff859d" : D.stroke, c.fillText(D.sym, w, F + 3), c.font = "700 11px monospace", c.fillStyle = E ? b.gold : C ? b.cyan : b.txt, c.fillText(N.get(x.name) ?? x.name, w, F + 22));
  }
}
function lC(n = {}) {
  const i = n.id ?? tC, o = n.pluginId ?? nC, r = n.slot ?? "drawer_tab", c = n.title ?? "🗺️ 地图与角色志";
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
      let y = "map", b = null, _ = null, N = null, x = "", w = "";
      const F = /* @__PURE__ */ new Set();
      let E = !1;
      const C = (te, ie) => {
        if (!h) return;
        const G = h.setTimeout(() => {
          F.delete(G), E || te();
        }, ie);
        F.add(G);
      }, D = () => {
        b !== null && h && typeof h.cancelAnimationFrame == "function" && h.cancelAnimationFrame(b), b = null;
      }, M = () => ZA(m.getPluginState()), U = (te) => {
        const ie = te.currentLocation ? te.nodes[te.currentLocation] : void 0;
        ie ? (v.camX = ie.x * L0, v.camY = ie.y * B0, v.selectedLoc = ie.name) : (v.camX = 0, v.camY = 0, v.selectedLoc = ""), v.zoom = 1, v.hasUserPanned = !1;
      }, O = g.createElement("div");
      O.setAttribute("data-mvu-atlas-view", "true"), O.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const X = g.createElement("div");
      X.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const re = g.createElement("button");
      re.type = "button", re.setAttribute("data-atlas-tab", "map");
      const W = g.createElement("button");
      W.type = "button", W.setAttribute("data-atlas-tab", "roster");
      const se = g.createElement("div");
      se.style.cssText = "display:flex;flex-direction:column;gap:8px;", X.append(re, W), O.append(X, se), d.replaceChildren(O);
      const le = (te, ie) => {
        te.style.cssText = ie ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, ue = () => {
        if (E || y !== "map" || !_) return;
        const te = _;
        if (h && typeof h.requestAnimationFrame == "function") {
          if (b !== null) return;
          b = h.requestAnimationFrame(() => {
            b = null, !E && y === "map" && _ === te && vv(te, O, M(), v);
          });
        } else
          vv(te, O, M(), v);
      }, ge = (te, ie = "default") => {
        const G = g.createElement("button");
        G.type = "button", G.textContent = te;
        const R = ie === "danger" ? "var(--mvu-crimson,#ff2e55)" : ie === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", ae = ie === "danger" ? "#ff9eb0" : ie === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return G.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${ae};border:1px solid ${R};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, G;
      }, ee = () => {
        if (E) return;
        const te = M();
        if (re.textContent = `🗺️ 探索地图(${Object.keys(te.nodes).length})`, W.textContent = `♟ 角色志(${Object.keys(te.roster).length})`, le(re, y === "map"), le(W, y === "roster"), D(), N && (N.disconnect(), N = null), pv(se), _ = null, se.replaceChildren(), y === "map") {
          !v.hasUserPanned && te.currentLocation && te.nodes[te.currentLocation] && U(te), (!v.selectedLoc || !te.nodes[v.selectedLoc]) && (v.selectedLoc = te.currentLocation || Object.keys(te.nodes)[0] || "");
          const ie = g.createElement("div");
          ie.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const G = g.createElement("span");
          G.setAttribute("data-atlas-zoom", "true"), G.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const R = () => {
            G.textContent = `${Math.round(v.zoom * 100)}%`;
          };
          R();
          const ae = ge("＋ 放大");
          ae.addEventListener("click", () => {
            v.zoom = Gs(v.zoom * 1.2), R(), ue();
          });
          const de = ge("－ 缩小");
          de.addEventListener("click", () => {
            v.zoom = Gs(v.zoom / 1.2), R(), ue();
          });
          const T = ge("⌖ 回到当前", "cyan");
          T.addEventListener("click", () => {
            U(M()), R(), ve(), ue();
          }), ie.append(ae, G, de, T);
          const I = g.createElement("canvas");
          I.setAttribute("data-atlas-canvas", "true"), I.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", _ = I;
          const oe = g.createElement("div");
          oe.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", oe.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const ce = g.createElement("div");
          ce.setAttribute("data-atlas-detail", "true"), ce.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const z = g.createElement("div");
          z.style.cssText = "white-space:pre-wrap;";
          const ye = g.createElement("div");
          ye.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const he = ge("📌 锁定", "cyan"), fe = ge("✕ 移除此地标", "danger");
          ye.append(he, fe), ce.append(z, ye);
          const ve = () => {
            const _e = M(), Xe = v.selectedLoc ? _e.nodes[v.selectedLoc] : void 0;
            if (!Xe) {
              x = "", z.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", ye.style.display = "none";
              return;
            }
            x && x !== Xe.name && (x = "");
            const ct = nu[Xe.biome] ?? nu.landmark, qt = [
              Xe.name === _e.currentLocation ? "当前所在" : "",
              (ct == null ? void 0 : ct.label) ?? "地标",
              Xe.danger === "danger" ? "⚠曾发生交锋" : "",
              Xe.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), ua = Xe.summary ? `
地点笔记：${Xe.summary}` : `
地点笔记：（暂无记录）`;
            z.textContent = `◈ ${Xe.name} [${qt}]
记录时间：${Xe.lastTime || Xe.firstTime || "未知"}${ua}`, he.textContent = Xe.locked ? "🔓 解锁地标" : "📌 锁定地标", fe.textContent = x === Xe.name ? "⚠ 再点确认移除" : "✕ 移除此地标", fe.disabled = Xe.locked, ye.style.display = "flex";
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
              x = "", m.dispatchAction("remove_location", { location: _e }), ee();
            }
          });
          const Ne = /* @__PURE__ */ new Map();
          let nt = !1, dt = !1, rt = !1, He = null, Te = 0, yt = 0, Pt = 0, Kt = 0, Xn = 0, sa = 1;
          const Ce = () => {
            const _e = [...Ne.values()];
            if (_e.length < 2) return 0;
            const Xe = _e[0], ct = _e[1];
            return !Xe || !ct ? 0 : Math.hypot(Xe.x - ct.x, Xe.y - ct.y);
          };
          I.addEventListener("pointerdown", (_e) => {
            if (Ne.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), typeof I.setPointerCapture == "function")
              try {
                I.setPointerCapture(_e.pointerId);
              } catch {
              }
            Ne.size === 1 ? (nt = !0, dt = !1, rt = !1, He = _e.pointerId, Te = Pt = _e.clientX, yt = Kt = _e.clientY) : Ne.size === 2 && (nt = !1, dt = !0, rt = !0, He = null, Xn = Math.max(10, Ce()), sa = v.zoom);
          }), I.addEventListener("pointermove", (_e) => {
            if (Ne.has(_e.pointerId)) {
              if (Ne.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), Ne.size >= 2) {
                const Xe = Ce();
                Xn > 0 && Xe > 0 && (v.zoom = Gs(
                  sa * (Xe / Xn)
                ), R(), ue());
                return;
              }
              !nt || _e.pointerId !== He || (!dt && (Math.abs(_e.clientX - Te) > 6 || Math.abs(_e.clientY - yt) > 6) && (dt = !0), dt && (v.hasUserPanned = !0, v.camX -= (_e.clientX - Pt) / v.zoom, v.camY -= (_e.clientY - Kt) / v.zoom, Pt = _e.clientX, Kt = _e.clientY, ue()));
            }
          });
          const nn = (_e) => {
            if (Ne.delete(_e.pointerId), typeof I.releasePointerCapture == "function")
              try {
                I.releasePointerCapture(_e.pointerId);
              } catch {
              }
            if (Ne.size === 1) {
              const ct = Ne.entries().next().value;
              ct && (nt = !0, dt = !0, He = ct[0], Pt = ct[1].x, Kt = ct[1].y);
              return;
            }
            const Xe = !rt && nt && !dt && _e.type === "pointerup" && _e.pointerId === He;
            if (nt = !1, He = null, Ne.size === 0 && (rt = !1), Xe) {
              const ct = I.getBoundingClientRect(), qt = _e.clientX - ct.left, ua = _e.clientY - ct.top, dn = eC(
                qt,
                ua,
                Object.values(M().nodes),
                v,
                ct.width || 300,
                ct.height || 240
              );
              dn && (v.selectedLoc = dn.name, ve(), ue());
            }
          };
          I.addEventListener("pointerup", nn), I.addEventListener("pointercancel", nn), I.addEventListener(
            "wheel",
            (_e) => {
              _e.preventDefault(), v.zoom = Gs(
                v.zoom * (_e.deltaY < 0 ? 1.1 : 0.9)
              ), R(), ue();
            },
            { passive: !1 }
          ), h && typeof h.ResizeObserver == "function" && (N = new h.ResizeObserver(() => {
            ue();
          }), N.observe(I)), se.append(ie, I, oe, ce), ve(), ue();
        } else {
          const ie = Object.values(te.roster);
          if (ie.length === 0) {
            const G = g.createElement("div");
            G.style.cssText = "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;", G.textContent = "暂无已收录角色（重要人物登场并建档后将显示在此）。", se.appendChild(G);
          } else
            for (const G of ie) {
              const R = g.createElement("div");
              R.setAttribute("data-atlas-char", G.name), R.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${G.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;
              const ae = g.createElement("div");
              ae.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const de = g.createElement("strong");
              de.style.color = "var(--mvu-gold-hi,#ffe97d)", de.textContent = `【${G.name}】触发词: ${G.keywords.join(", ")}${G.locked ? " · 📌永久保留" : ""}`;
              const T = g.createElement("div");
              T.style.cssText = "display:flex;gap:5px;";
              const I = ge(
                G.locked ? "🔓 取消保留" : "📌 永久保留",
                "cyan"
              );
              I.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: G.name
                }), ee();
              });
              const oe = ge("✕ 移除", "danger");
              oe.disabled = G.locked, oe.addEventListener("click", () => {
                if (w !== G.name) {
                  w = G.name, oe.textContent = "⚠ 确认移除?", C(() => {
                    w === G.name && (w = "", ee());
                  }, 3e3);
                  return;
                }
                w = "", m.dispatchAction("remove_character", { name: G.name }), ee();
              }), T.append(I, oe), ae.append(de, T);
              const ce = g.createElement("div");
              if (ce.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", ce.textContent = G.dossier || "（暂无微雕档案）", R.append(ae, ce), G.chronicle.length > 0) {
                const z = g.createElement("div");
                z.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", z.textContent = `【近期经历】
${G.chronicle.map((ye) => `- [${ye.time || "近期"}] ${ye.text}`).join(`
`)}`, R.appendChild(z);
              }
              se.appendChild(R);
            }
          if (te.pendingLoreKeys.length > 0) {
            const G = g.createElement("div");
            G.setAttribute("data-atlas-pending-lore", "true"), G.style.cssText = "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;", G.textContent = `⏳ 暂存的角色经历（${te.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`, se.appendChild(G);
          }
        }
      };
      re.addEventListener("click", () => {
        y !== "map" && (y = "map", ee());
      }), W.addEventListener("click", () => {
        y !== "roster" && (y = "roster", ee());
      });
      const V = m.subscribe(() => {
        E || ee();
      });
      ee();
      const ne = () => {
        if (!E) {
          if (E = !0, D(), h)
            for (const te of F)
              h.clearTimeout(te);
          F.clear(), N && (N.disconnect(), N = null), V(), pv(d), _ = null, d.replaceChildren(), f === ne && (f = null);
        }
      };
      return f = ne, ne;
    },
    unmount() {
      f && (f(), f = null);
    }
  };
}
var Qf = { exports: {} }, Yo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yv;
function iC() {
  if (yv) return Yo;
  yv = 1;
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
  return Yo.Fragment = i, Yo.jsx = o, Yo.jsxs = o, Yo;
}
var bv;
function oC() {
  return bv || (bv = 1, Qf.exports = iC()), Qf.exports;
}
var A = oC(), Zf = { exports: {} }, Me = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xv;
function rC() {
  if (xv) return Me;
  xv = 1;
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
  }, w = Object.assign, F = {};
  function E(T, I, oe) {
    this.props = T, this.context = I, this.refs = F, this.updater = oe || x;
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
  function D(T, I, oe) {
    this.props = T, this.context = I, this.refs = F, this.updater = oe || x;
  }
  var M = D.prototype = new C();
  M.constructor = D, w(M, E.prototype), M.isPureReactComponent = !0;
  var U = Array.isArray;
  function O() {
  }
  var X = { H: null, A: null, T: null, S: null }, re = Object.prototype.hasOwnProperty;
  function W(T, I, oe) {
    var ce = oe.ref;
    return {
      $$typeof: n,
      type: T,
      key: I,
      ref: ce !== void 0 ? ce : null,
      props: oe
    };
  }
  function se(T, I) {
    return W(T.type, I, T.props);
  }
  function le(T) {
    return typeof T == "object" && T !== null && T.$$typeof === n;
  }
  function ue(T) {
    var I = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(oe) {
      return I[oe];
    });
  }
  var ge = /\/+/g;
  function ee(T, I) {
    return typeof T == "object" && T !== null && T.key != null ? ue("" + T.key) : I.toString(36);
  }
  function V(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(O, O) : (T.status = "pending", T.then(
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
  function ne(T, I, oe, ce, z) {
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
                oe,
                ce,
                z
              );
          }
      }
    if (he)
      return z = z(T), he = ce === "" ? "." + ee(T, 0) : ce, U(z) ? (oe = "", he != null && (oe = he.replace(ge, "$&/") + "/"), ne(z, I, oe, "", function(Ne) {
        return Ne;
      })) : z != null && (le(z) && (z = se(
        z,
        oe + (z.key == null || T && T.key === z.key ? "" : ("" + z.key).replace(
          ge,
          "$&/"
        ) + "/") + he
      )), I.push(z)), 1;
    he = 0;
    var fe = ce === "" ? "." : ce + ":";
    if (U(T))
      for (var ve = 0; ve < T.length; ve++)
        ce = T[ve], ye = fe + ee(ce, ve), he += ne(
          ce,
          I,
          oe,
          ye,
          z
        );
    else if (ve = N(T), typeof ve == "function")
      for (T = ve.call(T), ve = 0; !(ce = T.next()).done; )
        ce = ce.value, ye = fe + ee(ce, ve++), he += ne(
          ce,
          I,
          oe,
          ye,
          z
        );
    else if (ye === "object") {
      if (typeof T.then == "function")
        return ne(
          V(T),
          I,
          oe,
          ce,
          z
        );
      throw I = String(T), Error(
        "Objects are not valid as a React child (found: " + (I === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : I) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return he;
  }
  function te(T, I, oe) {
    if (T == null) return T;
    var ce = [], z = 0;
    return ne(T, ce, "", "", function(ye) {
      return I.call(oe, ye, z++);
    }), ce;
  }
  function ie(T) {
    if (T._status === -1) {
      var I = T._result, oe = I();
      oe.then(
        function(ce) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ce, oe.status === void 0 && (oe.status = "fulfilled", oe.value = ce));
        },
        function(ce) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ce, oe.status === void 0 && (oe.status = "rejected", oe.reason = ce));
        }
      ), T._status === -1 && (T._status = 0, T._result = oe);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var G = typeof reportError == "function" ? reportError : function(T) {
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
    var I = X.T, oe = {};
    oe.types = I !== null ? I.types : null, X.T = oe;
    try {
      var ce = T(), z = X.S;
      z !== null && z(oe, ce), typeof ce == "object" && ce !== null && typeof ce.then == "function" && ce.then(O, G);
    } catch (ye) {
      G(ye);
    } finally {
      I !== null && oe.types !== null && (I.types = oe.types), X.T = I;
    }
  }
  function ae(T) {
    var I = X.T;
    if (I !== null) {
      var oe = I.types;
      oe === null ? I.types = [T] : oe.indexOf(T) === -1 && oe.push(T);
    } else R(ae.bind(null, T));
  }
  var de = {
    map: te,
    forEach: function(T, I, oe) {
      te(
        T,
        function() {
          I.apply(this, arguments);
        },
        oe
      );
    },
    count: function(T) {
      var I = 0;
      return te(T, function() {
        I++;
      }), I;
    },
    toArray: function(T) {
      return te(T, function(I) {
        return I;
      }) || [];
    },
    only: function(T) {
      if (!le(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return Me.Activity = y, Me.Children = de, Me.Component = E, Me.Fragment = o, Me.Profiler = c, Me.PureComponent = D, Me.StrictMode = r, Me.Suspense = g, Me.ViewTransition = b, Me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, Me.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return X.H.useMemoCache(T);
    }
  }, Me.addTransitionType = ae, Me.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, Me.cacheSignal = function() {
    return null;
  }, Me.cloneElement = function(T, I, oe) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var ce = w({}, T.props), z = T.key;
    if (I != null)
      for (ye in I.key !== void 0 && (z = "" + I.key), I)
        !re.call(I, ye) || ye === "key" || ye === "__self" || ye === "__source" || ye === "ref" && I.ref === void 0 || (ce[ye] = I[ye]);
    var ye = arguments.length - 2;
    if (ye === 1) ce.children = oe;
    else if (1 < ye) {
      for (var he = Array(ye), fe = 0; fe < ye; fe++)
        he[fe] = arguments[fe + 2];
      ce.children = he;
    }
    return W(T.type, z, ce);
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
  }, Me.createElement = function(T, I, oe) {
    var ce, z = {}, ye = null;
    if (I != null)
      for (ce in I.key !== void 0 && (ye = "" + I.key), I)
        re.call(I, ce) && ce !== "key" && ce !== "__self" && ce !== "__source" && (z[ce] = I[ce]);
    var he = arguments.length - 2;
    if (he === 1) z.children = oe;
    else if (1 < he) {
      for (var fe = Array(he), ve = 0; ve < he; ve++)
        fe[ve] = arguments[ve + 2];
      z.children = fe;
    }
    if (T && T.defaultProps)
      for (ce in he = T.defaultProps, he)
        z[ce] === void 0 && (z[ce] = he[ce]);
    return W(T, ye, z);
  }, Me.createRef = function() {
    return { current: null };
  }, Me.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Me.isValidElement = le, Me.lazy = function(T) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: T },
      _init: ie
    };
  }, Me.memo = function(T, I) {
    return {
      $$typeof: h,
      type: T,
      compare: I === void 0 ? null : I
    };
  }, Me.startTransition = R, Me.unstable_useCacheRefresh = function() {
    return X.H.useCacheRefresh();
  }, Me.use = function(T) {
    return X.H.use(T);
  }, Me.useActionState = function(T, I, oe) {
    return X.H.useActionState(T, I, oe);
  }, Me.useCallback = function(T, I) {
    return X.H.useCallback(T, I);
  }, Me.useContext = function(T) {
    return X.H.useContext(T);
  }, Me.useDebugValue = function() {
  }, Me.useDeferredValue = function(T, I) {
    return X.H.useDeferredValue(T, I);
  }, Me.useEffect = function(T, I) {
    return X.H.useEffect(T, I);
  }, Me.useEffectEvent = function(T) {
    return X.H.useEffectEvent(T);
  }, Me.useId = function() {
    return X.H.useId();
  }, Me.useImperativeHandle = function(T, I, oe) {
    return X.H.useImperativeHandle(T, I, oe);
  }, Me.useInsertionEffect = function(T, I) {
    return X.H.useInsertionEffect(T, I);
  }, Me.useLayoutEffect = function(T, I) {
    return X.H.useLayoutEffect(T, I);
  }, Me.useMemo = function(T, I) {
    return X.H.useMemo(T, I);
  }, Me.useOptimistic = function(T, I) {
    return X.H.useOptimistic(T, I);
  }, Me.useReducer = function(T, I, oe) {
    return X.H.useReducer(T, I, oe);
  }, Me.useRef = function(T) {
    return X.H.useRef(T);
  }, Me.useState = function(T) {
    return X.H.useState(T);
  }, Me.useSyncExternalStore = function(T, I, oe) {
    return X.H.useSyncExternalStore(
      T,
      I,
      oe
    );
  }, Me.useTransition = function() {
    return X.H.useTransition();
  }, Me.version = "19.3.1", Me;
}
var Sv;
function $d() {
  return Sv || (Sv = 1, Zf.exports = rC()), Zf.exports;
}
var ot = $d();
const Ys = {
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
}, sC = [
  Ys.default,
  Ys.hd2d,
  Ys.cyber,
  Ys.parchment
];
function or(n) {
  return n === "hd2d" || n === "cyber" || n === "parchment" || n === "default" ? n : "default";
}
const uC = /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/, _v = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/, Av = /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i, cC = /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;
function au(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function At(n) {
  return n.trim().replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2").trim();
}
function fC(n) {
  return n.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
}
function Ko(n) {
  const i = [];
  let o = "", r = 0;
  for (let f = 0; f < n.length; f++) {
    const d = n.charAt(f);
    if (d === "(" || d === "（" || d === "[" || d === "【")
      r++, o += d;
    else if (d === ")" || d === "）" || d === "]" || d === "】")
      r = Math.max(0, r - 1), o += d;
    else if ((d === "|" || d === "｜") && r === 0) {
      const m = au(o.trim());
      m && i.push(m), o = "";
    } else
      o += d;
  }
  const c = au(o.trim());
  return c && i.push(c), i;
}
function Cv(n, i = "") {
  const o = `${n} ${i}`;
  return /大成功|暴击|CRIT|自然20|d20\(20\)/i.test(o) ? "crit" : /大失败|FUMBLE|自然1|d20\(1\)/i.test(o) ? "fumble" : /失败|未通过|闪避|未命中|未破防|格挡|MISS|FAIL/i.test(o) ? "miss" : "hit";
}
function dC(n) {
  const i = n.trim();
  if (!i) return "day";
  const o = i.match(/(\d{1,2})\s*[:：]\s*\d{2}/), r = o ? Number(o[1]) : -1;
  return /夜|凌晨|午夜|深夜|子时|亥时|丑时/.test(i) || r >= 20 || r >= 0 && r < 5 ? "night" : /黄昏|傍晚|夕阳|日落|暮|酉时/.test(i) || r >= 17 && r < 20 ? "dusk" : "day";
}
function mC(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((M) => au(M.trim())).filter(Boolean);
  let o = !1, r = !1, c = "", f = "", d = "", m = "", g = "", h = "", v = "", y = "";
  const b = [], _ = [], N = [], x = [], w = [], F = () => N.length > 0 ? N[N.length - 1] ?? null : null, E = (M = !1) => {
    const U = F();
    if (!U || M) {
      const O = { topic: "", formula: "", result: "", effect: "" };
      return N.push(O), O;
    }
    return U;
  };
  for (const M of i)
    if (/^类型[:：]/.test(M)) {
      let U = !1, O = !1, X = "";
      for (const re of Ko(M)) {
        let W;
        if (W = re.match(/^类型[:：]\s*(.+)$/)) {
          const se = At(W[1] ?? "");
          /结算/.test(se) ? (r = !0, O = !0) : /检定|探索|事件|非战/.test(se) && (o = !0, U = !0);
        } else (W = re.match(/^回合[:：]\s*(.+)$/)) ? c = At(W[1] ?? "") : (W = re.match(/^先攻[:：]\s*(.+)$/)) ? f = At(W[1] ?? "") : (W = re.match(/^项目[:：]\s*(.+)$/)) && (X = At(W[1] ?? ""), d || (d = X));
      }
      if (U || X && !O && !r) {
        const re = F(), W = E(
          !!(re && (re.formula || re.result || re.effect || re.topic))
        );
        X && (W.topic = X);
      }
    } else if (/^项目[:：]/.test(M)) {
      const U = At(M.replace(/^项目[:：]\s*/, ""));
      if (d || (d = U), !r) {
        o = !0;
        const O = F(), X = E(
          !!(O && (O.formula || O.result || O.effect || O.topic))
        );
        X.topic = U;
      }
    } else if (/^变动[:：]/.test(M)) {
      const U = At(M.replace(/^变动[:：]\s*/, ""));
      U && x.push(U), !o && b.length === 0 && !c && (r = !0);
    } else if (/^规则[:：]/.test(M)) {
      const U = At(M.replace(/^规则[:：]\s*/, ""));
      U && w.push(U);
    } else if (/^基线[:：]/.test(M)) {
      const U = At(M.replace(/^基线[:：]\s*/, ""));
      U && (m = m ? `${m}；${U}` : U);
    } else if (/^结算[:：]/.test(M)) {
      const U = At(M.replace(/^结算[:：]\s*/, ""));
      U && (g = g ? `${g} | ${U}` : U);
    } else if (uC.test(M)) {
      const U = /^敌方/.test(M), O = /^(?:友方|队友)/.test(M);
      let X = "", re = "", W = "", se = "";
      for (const le of Ko(M)) {
        let ue;
        (ue = le.match(
          /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/
        )) ? X = At(ue[1] ?? "") : (ue = le.match(/^检定[:：]\s*(.+)$/)) ? re = At(ue[1] ?? "") : (ue = le.match(/^结果[:：]\s*(.+)$/)) ? W = At(ue[1] ?? "") : (ue = le.match(/^伤害[:：]\s*(.+)$/)) && (se = At(ue[1] ?? ""));
      }
      (X || re || W || se) && b.push({
        side: U ? "foe" : "ally",
        isCompanion: O,
        move: X,
        roll: re,
        result: W,
        dmg: se,
        outcome: Cv(W, re)
      });
    } else if (_v.test(M)) {
      const U = /^敌方/.test(M) ? "foe" : "ally", O = M.replace(_v, "").trim(), X = Ko(O), re = (le) => {
        const ue = le.replace(/\*\*|__|`/g, "").trim();
        return !ue || Av.test(ue) ? !1 : /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(ue) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(ue);
      }, W = [];
      for (const le of X)
        W.length > 0 && !re(le) ? W[W.length - 1] = `${W[W.length - 1]} | ${le}` : W.push(le);
      const se = W.length > 1 && W.every(re) ? W : [O];
      for (const le of se) {
        const ue = le.replace(/\*\*|__|`/g, "").trim(), ge = ue.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i), ee = ue.match(/\[([^\]]+)\]/), V = ue.replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "").replace(/\[[^\]]+\]/g, "").split(/[|｜]+/).map((G) => G.replace(/\s+/g, " ").trim()).filter(Boolean), ne = V.join(" · ") || (U === "foe" ? "敌方" : "主角"), ie = (V.find((G) => !Av.test(G)) ?? V[0] ?? "").replace(cC, "").replace(/\s+/g, " ").trim() || (U === "foe" ? "敌方" : "主角");
        _.push({
          side: U,
          name: ne,
          actorName: ie,
          hp: ge ? Number(ge[1]) : null,
          maxHp: ge ? Number(ge[2]) : null,
          tag: ee != null && ee[1] ? ee[1].trim() : ""
        });
      }
    } else if (/^公式[:：]/.test(M)) {
      o = !0;
      const U = F(), O = E(!!(U && (U.formula || U.result)));
      for (const X of Ko(M)) {
        let re;
        (re = X.match(/^公式[:：]\s*(.+)$/)) ? (O.formula = At(re[1] ?? ""), h = O.formula) : (re = X.match(/^结果[:：]\s*(.+)$/)) ? (O.result = At(re[1] ?? ""), v = O.result) : (re = X.match(/^项目[:：]\s*(.+)$/)) && (O.topic = At(re[1] ?? ""), d || (d = O.topic));
      }
    } else if (/^效果[:：]/.test(M)) {
      const U = At(M.replace(/^效果[:：]\s*/, ""));
      if (y = U, o || F()) {
        const O = E(!1);
        O.effect = O.effect ? `${O.effect}；${U}` : U;
      }
    }
  const C = N.filter((M) => M.formula || M.result || M.effect).map((M) => ({
    topic: M.topic,
    formula: M.formula,
    result: M.result,
    effect: M.effect,
    outcome: Cv(M.result, M.formula)
  }));
  return {
    mode: r && !o && b.length === 0 ? "settlement" : o && b.length === 0 ? "check" : "combat",
    isCheck: o,
    isSettlement: r,
    round: c,
    init: f,
    topic: d,
    actions: b,
    statuses: _,
    checks: C,
    changes: x,
    rules: w,
    baseline: m,
    settlement: g,
    formula: h,
    result: v,
    effect: y,
    rawLines: i
  };
}
function gC(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((h) => au(h.trim())).filter(Boolean);
  let o = "未知角色", r = "未知角色", c = "中立", f = "", d = "", m = [];
  const g = [];
  for (const h of i) {
    let v;
    if (v = h.match(/^目标[:：]\s*(.+)$/)) {
      o = (v[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const y = [...o.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)].map((N) => (N[1] ?? "").trim()).filter(Boolean), b = fC(o);
      b ? r = b : r = y.filter(
        (x) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(x)
      )[0] ?? (o.replace(/[\[【（(\]】）)]/g, "").trim() || o);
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
function hC(n) {
  const i = n.replace(/\r?\n/g, " ").replace(/^\s*⏱\s*/, "").trim(), o = Ko(i), r = o[0] ?? i, c = o[1] ?? "", f = o.slice(2);
  return {
    raw: i,
    time: r,
    location: c,
    extras: f,
    atmosphere: dC(r || i)
  };
}
function pC(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((c) => c.trim()).filter(Boolean), o = i[0] ?? "", r = o.length > 42 ? `${o.slice(0, 42)}…` : o;
  return {
    raw: n.trim(),
    lines: i,
    summary: r
  };
}
function vC(n) {
  const i = [], o = /(?:^|\n)```[^\n]*\n[\s\S]*?(?:\n```(?=\s*(?:\n|$))|$)/g;
  let r;
  for (; (r = o.exec(n)) !== null; )
    i.push({ start: r.index, end: r.index + r[0].length });
  return i;
}
function yC(n, i) {
  for (const o of i)
    if (n >= o.start && n < o.end) return !0;
  return !1;
}
const H0 = /* @__PURE__ */ new Set(["fight", "character", "time", "director_notes"]), bC = /^[a-z][a-z0-9_-]{0,31}$/i;
function xC(n) {
  if (!n || n.length === 0) return [];
  const i = /* @__PURE__ */ new Set(), o = [];
  for (const r of n) {
    const c = r.trim().toLowerCase();
    !c || H0.has(c) || !bC.test(c) || i.has(c) || (i.add(c), o.push(c));
  }
  return o;
}
function SC(n, i, o) {
  const r = n.slice(i);
  if (o === "time") {
    const f = r.search(/\r?\n/);
    return f === -1 ? n.length : i + f;
  }
  const c = r.search(/\r?\n\s*\r?\n|\r?\n<\/?[a-zA-Z][\w-]*\b/);
  return c === -1 ? n.length : i + c;
}
const _C = /<(fight|character|time|director_notes)(?:\s[^>]*)?>/gi;
function AC(n, i) {
  const o = n.replace(/\r\n?/g, `
`);
  if (!o) return [];
  const r = xC(i), c = new Set(r), f = r.length > 0 ? new RegExp(`<((?:fight|character|time|director_notes|${r.join("|")}))(?:\\s[^>]*)?>`, "gi") : _C, d = vC(o), m = [];
  let g = 0;
  f.lastIndex = 0;
  let h;
  for (; (h = f.exec(o)) !== null; ) {
    const y = h.index;
    if (y < g || yC(y, d))
      continue;
    const b = (h[1] ?? "").toLowerCase(), _ = H0.has(b), N = !_ && c.has(b);
    if (!_ && !N)
      continue;
    const x = b, w = y + h[0].length, F = new RegExp(`</${x}\\s*>`, "gi"), E = new RegExp(`<${x}(?:\\s[^>]*)?>`, "gi");
    F.lastIndex = w, E.lastIndex = w;
    const C = F.exec(o), D = E.exec(o);
    let M, U, O = !1;
    if (C && (!D || C.index < D.index))
      M = o.slice(w, C.index).trim(), U = C.index + C[0].length;
    else {
      const re = SC(o, w, x);
      M = o.slice(w, re).trim(), U = re, O = !0;
    }
    const X = o.slice(g, y);
    X.trim().length > 0 && m.push({ kind: "markdown", text: X }), x === "fight" ? m.push({
      kind: "fight",
      raw: M,
      parsed: mC(M),
      unclosed: O
    }) : x === "character" ? m.push({
      kind: "character",
      raw: M,
      parsed: gC(M),
      unclosed: O
    }) : x === "time" ? m.push({
      kind: "time",
      raw: M,
      parsed: hC(M),
      unclosed: O
    }) : x === "director_notes" ? m.push({
      kind: "director_notes",
      raw: M,
      parsed: pC(M),
      unclosed: O
    }) : m.push({
      kind: "custom",
      tagName: x,
      raw: M,
      unclosed: O
    }), g = U, f.lastIndex = g;
  }
  const v = o.slice(g);
  return v.trim().length > 0 && m.push({ kind: "markdown", text: v }), m;
}
function CC(n, i) {
  return !Number.isFinite(n) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(n / i * 100)));
}
function Ev(n) {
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
function EC(n) {
  switch (n) {
    case "night":
      return "🌙";
    case "dusk":
      return "🌇";
    case "day":
      return "☀";
  }
}
function NC(n) {
  const [i, o] = ot.useState(!n.defaultFolded), r = n.data, c = r.mode === "settlement" ? `结算 · ${r.topic || "重要变动"}` : r.mode === "check" ? `检定 · ${r.topic || "技能判定"}` : `战斗 · ${r.round || "交锋"}`;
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
  const f = r.mode === "settlement" ? "SETTLEMENT" : r.init ? r.init : r.mode === "check" ? "CHECK" : "COMBAT", d = r.mode === "settlement" || r.init ? "mvu-tag-pill mvu-tag-pill-gold" : r.mode === "check" ? "mvu-tag-pill mvu-tag-pill-accent" : "mvu-tag-pill mvu-tag-pill-crimson", m = r.mode === "settlement" ? r.changes.length > 0 || r.rules.length > 0 || !!r.effect || !!r.settlement : r.mode === "check" ? r.checks.length > 0 || r.rules.length > 0 || !!r.formula || !!r.result || !!r.effect : r.actions.length > 0 || r.statuses.length > 0 || !!r.effect || !!r.settlement || !!r.baseline, g = r.checks.length > 0 ? r.checks : r.formula || r.result || r.effect ? [{ topic: r.topic, formula: r.formula, result: r.result, effect: r.effect, outcome: "hit" }] : [];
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
                  /* @__PURE__ */ A.jsx("span", { className: Ev(h.outcome), children: h.result || "结算" })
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
                        className: h.side === "foe" ? "mvu-tag-pill mvu-tag-pill-crimson" : Ev(h.outcome),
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
              const y = h.hp !== null && h.maxHp !== null ? CC(h.hp, h.maxHp) : 100, b = h.side === "foe" || y <= 30 ? "mvu-tag-fill mvu-tag-fill-foe" : y <= 60 ? "mvu-tag-fill mvu-tag-fill-mid" : "mvu-tag-fill", _ = `${h.hp !== null && h.maxHp !== null ? `HP ${h.hp}/${h.maxHp}` : ""}${h.tag ? ` [${h.tag}]` : ""}`.trim() || "状态";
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
                          children: _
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
function TC(n) {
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
function MC(n) {
  const i = n.data;
  return /* @__PURE__ */ A.jsxs(
    "div",
    {
      className: `mvu-time-slate mvu-time-atmo-${i.atmosphere}`,
      "data-mvu-card": "time",
      "data-mvu-atmo": i.atmosphere,
      children: [
        /* @__PURE__ */ A.jsx("span", { className: "mvu-time-icon", "aria-hidden": "true", children: EC(i.atmosphere) }),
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
function kC(n) {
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
function DC(n, i) {
  return !Number.isFinite(n) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(n / i * 100)));
}
function OC(n) {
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
function wC(n, i) {
  return n === "danger" ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : n === "warning" ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : n === "primary" ? "mvu-dpanel-fill mvu-dpanel-fill-primary" : i <= 25 ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : i <= 55 ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : "mvu-dpanel-fill";
}
function Nv(n) {
  const i = n.pendingConfirmKey === n.actionKey, o = OC(n.action.tone), r = n.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", c = () => {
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
function RC(n) {
  const [i, o] = ot.useState(null), [r, c] = ot.useState(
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
        const y = DC(m.value, m.max), b = m.unit ? ` ${m.unit}` : "";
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
          /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-track", children: /* @__PURE__ */ A.jsx(
            "div",
            {
              className: wC(m.tone, y),
              style: { width: `${y}%` }
            }
          ) })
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
          Nv,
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
              Nv,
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
function jC(n) {
  return [...n].sort(
    (i, o) => (i.order ?? 100) - (o.order ?? 100) || i.panelId.localeCompare(o.panelId)
  );
}
function UC(n) {
  const i = jC(n.panels);
  return i.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: n.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-stack", children: i.map((o) => /* @__PURE__ */ A.jsx(
    RC,
    {
      spec: o,
      ...n.onDispatchAction ? { onDispatchAction: n.onDispatchAction } : {}
    },
    `${o.pluginId}:${o.panelId}`
  )) });
}
function zC(n = []) {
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
function $C(n) {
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
function pd(n) {
  const i = ot.useRef(null), [o, r] = ot.useState(null);
  return ot.useEffect(() => {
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
      d = n.renderer.mount(c, n.bridge);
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
function LC(n) {
  var f;
  const [i, o] = ot.useState(!1), r = n.stagedDraft;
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
function BC(n) {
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
const Jf = {
  slot1_head: "槽位1 · 宪章前导",
  slot2_after_dsl: "槽位2 · 法典后置",
  slot3_before_scene: "槽位3 · 剧情前导",
  slot4_tail: "槽位4 · 尾部强锁"
};
function HC(n) {
  if (n)
    return n === "views" ? "theater" : n === "diagnostics" ? "subapi" : n;
}
function IC(n) {
  switch (n) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}
function PC(n) {
  switch (n) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function Tv(n) {
  return n.pluginId === "atlas" || n.id.toLowerCase().includes("atlas");
}
function qC(n) {
  var ne, te, ie, G;
  const i = (((ne = n.declarativePanels) == null ? void 0 : ne.length) ?? 0) > 0, o = (((te = n.modules) == null ? void 0 : te.length) ?? 0) > 0 || (((ie = n.realms) == null ? void 0 : ie.length) ?? 0) > 0, r = (n.drawerCustomViews ?? []).filter((R) => R.slot === "drawer_tab"), c = r.filter(Tv), f = r.filter((R) => !Tv(R)), d = HC(n.initialTab) ?? (i ? "panels" : o ? "modules" : "subapi"), [m, g] = ot.useState(d), [h, v] = ot.useState(
    ((G = f[0]) == null ? void 0 : G.id) ?? null
  ), [y, b] = ot.useState(""), [_, N] = ot.useState(""), [x, w] = ot.useState("slot2_after_dsl"), [F, E] = ot.useState("");
  if (!n.open) return null;
  const C = Object.entries(n.pluginSummaries ?? {}), D = n.circuitStates ?? [], M = n.diagnostics ?? [], U = n.modules ?? [], O = n.realms ?? [], X = n.subApiCustomPrompts ?? [], re = (n.subApiPromptPacks ?? []).flatMap(
    (R) => R.sections.filter((ae) => ae.target === "sub_api")
  ), W = c[0] ?? null, se = f.find((R) => R.id === h) ?? f[0] ?? null, le = () => {
    const R = y.trim();
    !R || !n.onCreateRealm || (n.onCreateRealm(R), b(""));
  }, ue = () => {
    const R = F.trim();
    if (!R || !n.onChangeSubApiCustomPrompts) return;
    const ae = {
      id: `custom-${Date.now()}-${X.length + 1}`,
      slot: x,
      enabled: !0,
      content: R
    };
    n.onChangeSubApiCustomPrompts([...X, ae]), E("");
  }, ge = (R, ae) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(
      X.map((de) => de.id === R ? { ...de, enabled: ae } : de)
    );
  }, ee = (R) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(X.filter((ae) => ae.id !== R));
  }, V = /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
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
          UC,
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
            " 个命名空间）"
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
        W && n.createCustomViewBridge ? /* @__PURE__ */ A.jsx(
          pd,
          {
            renderer: W,
            bridge: n.createCustomViewBridge(W)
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
                  var ae;
                  return (ae = n.onSelectSubApiProfile) == null ? void 0 : ae.call(n, R.target.value);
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
                  var ae;
                  return (ae = n.onSelectPaintApiProfile) == null ? void 0 : ae.call(n, R.target.value);
                },
                children: [
                  /* @__PURE__ */ A.jsx("option", { value: "", children: "复用副 API 通道 / 酒馆静默通道" }),
                  (n.subApiProfiles ?? []).map((R) => /* @__PURE__ */ A.jsx("option", { value: R.id, children: R.label }, R.id))
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-body", children: "所有凭据均由 SillyTavern ConnectionManager 原生托管，本扩展绝不落地明文 API Key。" })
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
                value: _,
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
                  return (R = n.onRecompileCurrentFloor) == null ? void 0 : R.call(n, _.trim());
                },
                children: "重编译当前楼层"
              }
            )
          ] })
        ] }) : null,
        re.length > 0 ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-charters", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "原生宪章与编译法典（支持热编辑与一键还原）" }),
          re.map((R) => {
            const ae = vd(R, n.subApiPromptOverrides);
            return /* @__PURE__ */ A.jsxs(
              "details",
              {
                className: "mvu-drawer-item",
                "data-mvu-prompt-section": R.id,
                children: [
                  /* @__PURE__ */ A.jsxs("summary", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ A.jsxs("span", { className: "mvu-drawer-item-title", children: [
                      R.title,
                      ae.isCustomized ? "（已自定义）" : ""
                    ] }),
                    /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: ae.enabled ? "启用" : "停用" })
                  ] }),
                  R.description ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-body", children: R.description }) : null,
                  /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ A.jsxs("label", { className: "mvu-switch-label", children: [
                      /* @__PURE__ */ A.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: ae.enabled,
                          "data-mvu-prompt-toggle": R.id,
                          disabled: !n.onUpdatePromptOverride,
                          onChange: (de) => {
                            var T, I;
                            return (I = n.onUpdatePromptOverride) == null ? void 0 : I.call(n, R.id, {
                              ...(T = n.subApiPromptOverrides) == null ? void 0 : T[R.id],
                              enabled: de.target.checked
                            });
                          }
                        }
                      ),
                      /* @__PURE__ */ A.jsx("span", { children: ae.enabled ? "已启用" : "已停用" })
                    ] }),
                    ae.isCustomized && n.onResetPromptOverride ? /* @__PURE__ */ A.jsx(
                      "button",
                      {
                        type: "button",
                        className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                        "data-mvu-prompt-reset": R.id,
                        onClick: () => {
                          var de;
                          return (de = n.onResetPromptOverride) == null ? void 0 : de.call(n, R.id);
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
                      value: ae.content,
                      readOnly: !n.onUpdatePromptOverride,
                      onChange: (de) => {
                        var T, I;
                        return (I = n.onUpdatePromptOverride) == null ? void 0 : I.call(n, R.id, {
                          ...(T = n.subApiPromptOverrides) == null ? void 0 : T[R.id],
                          content: de.target.value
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
                  var ae;
                  return (ae = n.onChangeSubApiExtraNote) == null ? void 0 : ae.call(n, R.target.value);
                }
              }
            )
          ] }) : null,
          n.onChangeSubApiCustomPrompts ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            X.map((R) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", "data-mvu-custom-slot-item": R.id, children: [
              /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-info", children: Jf[R.slot] }),
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-stage-chips", children: [
                  /* @__PURE__ */ A.jsxs("label", { className: "mvu-switch-label", children: [
                    /* @__PURE__ */ A.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: R.enabled,
                        onChange: (ae) => ge(R.id, ae.target.checked)
                      }
                    ),
                    /* @__PURE__ */ A.jsx("span", { children: R.enabled ? "启用" : "停用" })
                  ] }),
                  /* @__PURE__ */ A.jsx(
                    "button",
                    {
                      type: "button",
                      className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                      onClick: () => ee(R.id),
                      children: "删除"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: R.content })
            ] }, R.id)),
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", children: [
              /* @__PURE__ */ A.jsx(
                "select",
                {
                  className: "mvu-text-input",
                  "aria-label": "选择注入槽位",
                  value: x,
                  onChange: (R) => w(R.target.value),
                  children: Object.keys(Jf).map((R) => /* @__PURE__ */ A.jsx("option", { value: R, children: Jf[R] }, R))
                }
              ),
              /* @__PURE__ */ A.jsxs("div", { className: "mvu-realm-create", children: [
                /* @__PURE__ */ A.jsx(
                  "input",
                  {
                    type: "text",
                    className: "mvu-text-input",
                    "data-mvu-new-slot-input": "true",
                    value: F,
                    placeholder: "输入槽位追加提示词…",
                    onChange: (R) => E(R.target.value)
                  }
                ),
                /* @__PURE__ */ A.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                    "data-mvu-add-slot-btn": "true",
                    disabled: !F.trim(),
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
            M.length > 0 && n.onClearDiagnostics ? /* @__PURE__ */ A.jsx(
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
          M.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : M.slice().reverse().map((R) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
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
          D.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : D.map((R) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": R.pluginId, children: [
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
                  var ae;
                  return (ae = n.onResetCircuit) == null ? void 0 : ae.call(n, R.pluginId);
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
              className: `mvu-btn mvu-touch-btn mvu-btn-compact${(se == null ? void 0 : se.id) === R.id ? " mvu-btn-primary" : ""}`,
              "data-mvu-cview-pick": R.id,
              onClick: () => v(R.id),
              children: R.title
            },
            R.id
          )) }),
          se && n.createCustomViewBridge ? /* @__PURE__ */ A.jsx(
            pd,
            {
              renderer: se,
              bridge: n.createCustomViewBridge(se)
            }
          ) : /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
        ] }) : /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "点击上方按钮按需挂载 HD-2D 像素剧场或 1D 像素工坊（零首屏体积负担）。" })
      ] }) : null,
      m === "modules" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "modules", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "模块热开关（关闭即 0 Token）" }),
          U.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : U.map((R) => /* @__PURE__ */ A.jsxs(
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
                        onChange: (ae) => {
                          var de;
                          return (de = n.onToggleModule) == null ? void 0 : de.call(n, R.pluginId, ae.target.checked);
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
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: IC(R.scope) }),
                  /* @__PURE__ */ A.jsx(
                    "span",
                    {
                      className: `mvu-pill ${R.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                      children: R.criticality === "critical" ? "核心" : "可选"
                    }
                  ),
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-positive", children: PC(R.extractionMode) })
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
                  var ae;
                  return (ae = n.onToggleIncludePluginGmPrompts) == null ? void 0 : ae.call(n, R.target.checked);
                }
              }
            ),
            /* @__PURE__ */ A.jsx("span", { children: "向主 AI 注入内置 GM 规则包（默认关闭，保留你的原版世界书与预设）" })
          ] })
        ] }) : null,
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
          O.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-realm-list", children: O.map((R) => {
            const ae = R.realmId === n.activeRealmId;
            return /* @__PURE__ */ A.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-realm-btn${ae ? " mvu-btn-primary" : ""}`,
                "data-mvu-realm-select": R.realmId,
                onClick: () => {
                  var de;
                  return (de = n.onSwitchRealm) == null ? void 0 : de.call(n, R.realmId);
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
                onClick: le,
                children: "创建"
              }
            )
          ] }) : null
        ] }),
        n.onThemeChange ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
          /* @__PURE__ */ A.jsx("div", { className: "mvu-theme-grid", children: sC.map((R) => {
            const ae = (n.theme ?? "default") === R.id;
            return /* @__PURE__ */ A.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-theme-btn${ae ? " mvu-btn-primary" : ""}`,
                "data-mvu-theme-pick": R.id,
                onClick: () => {
                  var de;
                  return (de = n.onThemeChange) == null ? void 0 : de.call(n, R.id);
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
          C.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : C.map(([R, ae]) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-title", children: R }),
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: ae })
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
  return n.inline ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer mvu-drawer-inline", "data-mvu-drawer": "true", "aria-label": "MVU 集合控制台", children: V }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: n.onClose, children: /* @__PURE__ */ A.jsx(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (R) => R.stopPropagation(),
      children: V
    }
  ) });
}
const VC = "mvu_core_studio_wal", ml = "chat_entries", GC = "mvu_core_studio_wal_v1";
function YC(n) {
  return Array.isArray(n);
}
function Wf(n) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const i = globalThis.localStorage.getItem(n);
    if (!i) return [];
    const o = JSON.parse(i);
    return YC(o) ? o : [];
  } catch {
    return [];
  }
}
function Mv(n, i) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(n, JSON.stringify(i)), !0);
  } catch {
    return !1;
  }
}
function XC(n) {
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
function kv(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(ml, "readonly").objectStore(ml).get(i);
    d.onsuccess = () => {
      const m = d.result;
      o(m && Array.isArray(m.entries) ? m.entries : []);
    }, d.onerror = () => r(d.error ?? new Error("IndexedDB get failed"));
  });
}
function FC(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(ml, "readwrite").objectStore(ml).put(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB put failed"));
  });
}
function KC(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(ml, "readwrite").objectStore(ml).delete(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB delete failed"));
  });
}
function QC(n = {}) {
  const i = n.dbName ?? VC, o = n.localStorageKey ?? GC, r = n.maxPerChat ?? bd, c = Math.min(
    rd,
    n.globalLruCap ?? rd
  );
  let f = !n.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function h() {
    if (f !== "indexeddb") return null;
    d || (d = XC(i).then((x) => (m = x, x)));
    try {
      return await d;
    } catch {
      return f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, null;
    }
  }
  async function v(x) {
    const w = await h();
    if (w)
      try {
        const E = await kv(w, x.chatId), C = sd(E, x, r);
        await FC(w, { chatId: x.chatId, entries: C });
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const E = Wf(o), C = v1(E, x, c);
      if (Mv(o, C)) return;
      f = "memory";
    }
    const F = g.get(x.chatId) ?? [];
    g.set(x.chatId, sd(F, x, r));
  }
  async function y(x) {
    const w = await h();
    if (w)
      try {
        return await kv(w, x);
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return f === "localstorage" ? Wf(o).filter((F) => F.chatId === x) : g.get(x) ?? [];
  }
  async function b(x) {
    const w = await h();
    if (w)
      try {
        await KC(w, x);
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const F = Wf(o).filter((E) => E.chatId !== x);
      Mv(o, F);
      return;
    }
    g.delete(x);
  }
  async function _(x, w) {
    const F = await y(x), E = x1(F, x, w);
    return F.length > 0 && E.discards.length === F.length && await b(x), E;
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
var ed = { exports: {} }, Xo = {}, td = { exports: {} }, nd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dv;
function ZC() {
  return Dv || (Dv = 1, (function(n) {
    function i(V, ne) {
      var te = V.length;
      V.push(ne);
      e: for (; 0 < te; ) {
        var ie = te - 1 >>> 1, G = V[ie];
        if (0 < c(G, ne))
          V[ie] = ne, V[te] = G, te = ie;
        else break e;
      }
    }
    function o(V) {
      return V.length === 0 ? null : V[0];
    }
    function r(V) {
      if (V.length === 0) return null;
      var ne = V[0], te = V.pop();
      if (te !== ne) {
        V[0] = te;
        e: for (var ie = 0, G = V.length, R = G >>> 1; ie < R; ) {
          var ae = 2 * (ie + 1) - 1, de = V[ae], T = ae + 1, I = V[T];
          if (0 > c(de, te))
            T < G && 0 > c(I, de) ? (V[ie] = I, V[T] = te, ie = T) : (V[ie] = de, V[ae] = te, ie = ae);
          else if (T < G && 0 > c(I, te))
            V[ie] = I, V[T] = te, ie = T;
          else break e;
        }
      }
      return ne;
    }
    function c(V, ne) {
      var te = V.sortIndex - ne.sortIndex;
      return te !== 0 ? te : V.id - ne.id;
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
    var g = [], h = [], v = 1, y = null, b = 3, _ = !1, N = !1, x = !1, w = !1, F = typeof setTimeout == "function" ? setTimeout : null, E = typeof clearTimeout == "function" ? clearTimeout : null, C = typeof setImmediate < "u" ? setImmediate : null;
    function D(V) {
      for (var ne = o(h); ne !== null; ) {
        if (ne.callback === null) r(h);
        else if (ne.startTime <= V)
          r(h), ne.sortIndex = ne.expirationTime, i(g, ne);
        else break;
        ne = o(h);
      }
    }
    function M(V) {
      if (x = !1, D(V), !N)
        if (o(g) !== null)
          N = !0, U || (U = !0, le());
        else {
          var ne = o(h);
          ne !== null && ee(M, ne.startTime - V);
        }
    }
    var U = !1, O = -1, X = 5, re = -1;
    function W() {
      return w ? !0 : !(n.unstable_now() - re < X);
    }
    function se() {
      if (w = !1, U) {
        var V = n.unstable_now();
        re = V;
        var ne = !0;
        try {
          e: {
            N = !1, x && (x = !1, E(O), O = -1), _ = !0;
            var te = b;
            try {
              t: {
                for (D(V), y = o(g); y !== null && !(y.expirationTime > V && W()); ) {
                  var ie = y.callback;
                  if (typeof ie == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var G = ie(
                      y.expirationTime <= V
                    );
                    if (V = n.unstable_now(), typeof G == "function") {
                      y.callback = G, D(V), ne = !0;
                      break t;
                    }
                    y === o(g) && r(g), D(V);
                  } else r(g);
                  y = o(g);
                }
                if (y !== null) ne = !0;
                else {
                  var R = o(h);
                  R !== null && ee(
                    M,
                    R.startTime - V
                  ), ne = !1;
                }
              }
              break e;
            } finally {
              y = null, b = te, _ = !1;
            }
            ne = void 0;
          }
        } finally {
          ne ? le() : U = !1;
        }
      }
    }
    var le;
    if (typeof C == "function")
      le = function() {
        C(se);
      };
    else if (typeof MessageChannel < "u") {
      var ue = new MessageChannel(), ge = ue.port2;
      ue.port1.onmessage = se, le = function() {
        ge.postMessage(null);
      };
    } else
      le = function() {
        F(se, 0);
      };
    function ee(V, ne) {
      O = F(function() {
        V(n.unstable_now());
      }, ne);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(V) {
      V.callback = null;
    }, n.unstable_forceFrameRate = function(V) {
      0 > V || 125 < V ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : X = 0 < V ? Math.floor(1e3 / V) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, n.unstable_next = function(V) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var ne = 3;
          break;
        default:
          ne = b;
      }
      var te = b;
      b = ne;
      try {
        return V();
      } finally {
        b = te;
      }
    }, n.unstable_requestPaint = function() {
      w = !0;
    }, n.unstable_runWithPriority = function(V, ne) {
      switch (V) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          V = 3;
      }
      var te = b;
      b = V;
      try {
        return ne();
      } finally {
        b = te;
      }
    }, n.unstable_scheduleCallback = function(V, ne, te) {
      var ie = n.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? ie + te : ie) : te = ie, V) {
        case 1:
          var G = -1;
          break;
        case 2:
          G = 250;
          break;
        case 5:
          G = 1073741823;
          break;
        case 4:
          G = 1e4;
          break;
        default:
          G = 5e3;
      }
      return G = te + G, V = {
        id: v++,
        callback: ne,
        priorityLevel: V,
        startTime: te,
        expirationTime: G,
        sortIndex: -1
      }, te > ie ? (V.sortIndex = te, i(h, V), o(g) === null && V === o(h) && (x ? (E(O), O = -1) : x = !0, ee(M, te - ie))) : (V.sortIndex = G, i(g, V), N || _ || (N = !0, U || (U = !0, le()))), V;
    }, n.unstable_shouldYield = W, n.unstable_wrapCallback = function(V) {
      var ne = b;
      return function() {
        var te = b;
        b = ne;
        try {
          return V.apply(this, arguments);
        } finally {
          b = te;
        }
      };
    };
  })(nd)), nd;
}
var Ov;
function JC() {
  return Ov || (Ov = 1, td.exports = ZC()), td.exports;
}
var ad = { exports: {} }, Lt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wv;
function WC() {
  if (wv) return Lt;
  wv = 1;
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
var Rv;
function eE() {
  if (Rv) return ad.exports;
  Rv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), ad.exports = WC(), ad.exports;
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
var jv;
function tE() {
  if (jv) return Xo;
  jv = 1;
  var n = JC(), i = $d(), o = eE();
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
        for (var p = !1, S = s.child; S; ) {
          if (S === a) {
            p = !0, a = s, l = u;
            break;
          }
          if (S === l) {
            p = !0, l = s, a = u;
            break;
          }
          S = S.sibling;
        }
        if (!p) {
          for (S = u.child; S; ) {
            if (S === a) {
              p = !0, a = u, l = s;
              break;
            }
            if (S === l) {
              p = !0, l = u, a = s;
              break;
            }
            S = S.sibling;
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
  function w(e) {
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
  var F = null, E = null;
  function C(e, t, a) {
    return e === a ? !0 : e === t ? (F = e, !0) : !1;
  }
  function D(e, t, a) {
    return e === a ? (E = e, !1) : e === t ? (E !== null && (F = e), !0) : !1;
  }
  function M(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function U(e, t, a) {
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
  var O = Object.assign, X = Symbol.for("react.element"), re = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), se = Symbol.for("react.fragment"), le = Symbol.for("react.strict_mode"), ue = Symbol.for("react.profiler"), ge = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), V = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), te = Symbol.for("react.suspense_list"), ie = Symbol.for("react.memo"), G = Symbol.for("react.lazy"), R = Symbol.for("react.activity"), ae = Symbol.for("react.legacy_hidden"), de = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), I = Symbol.for("react.recoverable"), oe = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = oe && e[oe] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var z = Symbol.for("react.client.reference");
  function ye(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === z ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case se:
        return "Fragment";
      case ue:
        return "Profiler";
      case le:
        return "StrictMode";
      case ne:
        return "Suspense";
      case te:
        return "SuspenseList";
      case R:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case W:
          return "Portal";
        case ee:
          return e.displayName || "Context";
        case ge:
          return (e._context.displayName || "Context") + ".Consumer";
        case V:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ie:
          return t = e.displayName || null, t !== null ? t : ye(e.type) || "Memo";
        case G:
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
  }, nt = [], dt = -1;
  function rt(e) {
    return { current: e };
  }
  function He(e) {
    0 > dt || (e.current = nt[dt], nt[dt] = null, dt--);
  }
  function Te(e, t) {
    dt++, nt[dt] = e.current, e.current = t;
  }
  var yt = rt(null), Pt = rt(null), Kt = rt(null), Xn = rt(null);
  function sa(e, t) {
    switch (Te(Kt, t), Te(Pt, e), Te(yt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ap(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = ap(t), e = lp(t, e);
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
    He(yt), Te(yt, e);
  }
  function Ce() {
    He(yt), He(Pt), He(Kt);
  }
  function nn(e) {
    var t = e.memoizedState;
    t !== null && (wi._currentValue = t.memoizedState, Te(Xn, e)), t = yt.current;
    var a = lp(t, e.type);
    t !== a && (Te(Pt, e), Te(yt, a));
  }
  function _e(e) {
    Pt.current === e && (He(yt), He(Pt)), Xn.current === e && (He(Xn), wi._currentValue = Ne);
  }
  var Xe, ct;
  function qt(e) {
    if (Xe === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Xe = t && t[1] || "", ct = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Xe + e + ct;
  }
  var ua = !1;
  function dn(e, t) {
    if (!e || ua) return "";
    ua = !0;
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
                } catch (me) {
                  var $ = me;
                }
                Reflect.construct(e, [], J);
              } else {
                try {
                  J.call();
                } catch (me) {
                  $ = me;
                }
                J = !1;
                try {
                  var q = Object.getOwnPropertyDescriptor(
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
                  J && (q !== void 0 ? Object.defineProperty(e.prototype, "props", q) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (me) {
                $ = me;
              }
              (J = e()) && typeof J.catch == "function" && J.catch(function() {
              });
            }
          } catch (me) {
            if (me && $ && typeof me.stack == "string")
              return [me.stack, $.stack];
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
      var u = l.DetermineComponentFrameRoot(), p = u[0], S = u[1];
      if (p && S) {
        var k = p.split(`
`), H = S.split(`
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
                  var Y = `
` + k[l].replace(" at new ", " at ");
                  return e.displayName && Y.includes("<anonymous>") && (Y = Y.replace("<anonymous>", e.displayName)), Y;
                }
              while (1 <= l && 0 <= s);
            break;
          }
      }
    } finally {
      ua = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? qt(a) : "";
  }
  function gl(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return qt(e.type);
      case 16:
        return qt("Lazy");
      case 13:
        return e.child !== t && t !== null ? qt("Suspense Fallback") : qt("Suspense");
      case 19:
        return qt("SuspenseList");
      case 0:
      case 15:
        return dn(e.type, !1);
      case 11:
        return dn(e.type.render, !1);
      case 1:
        return dn(e.type, !0);
      case 31:
        return qt("Activity");
      case 30:
        return qt("ViewTransition");
      default:
        return "";
    }
  }
  function Yi(e) {
    try {
      var t = "", a = null;
      do
        t += gl(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var hl = Object.prototype.hasOwnProperty, pl = n.unstable_scheduleCallback, Fl = n.unstable_cancelCallback, ur = n.unstable_shouldYield, cr = n.unstable_requestPaint, Vt = n.unstable_now, fr = n.unstable_getCurrentPriorityLevel, Xi = n.unstable_ImmediatePriority, Fi = n.unstable_UserBlockingPriority, vl = n.unstable_NormalPriority, dr = n.unstable_LowPriority, jn = n.unstable_IdlePriority, pu = n.log, vu = n.unstable_setDisableYieldValue, An = null, Gt = null;
  function Un(e) {
    if (typeof pu == "function" && vu(e), Gt && typeof Gt.setStrictMode == "function")
      try {
        Gt.setStrictMode(An, e);
      } catch {
      }
  }
  var Yt = Math.clz32 ? Math.clz32 : hr, mr = Math.log, gr = Math.LN2;
  function hr(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (mr(e) / gr | 0) | 0;
  }
  var wt = 256, Ra = 262144, Ki = 4194304;
  function ja(e) {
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
  function yl(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var s = 0, u = e.suspendedLanes, p = e.pingedLanes;
    e = e.warmLanes;
    var S = l & 134217727;
    return S !== 0 ? (l = S & ~u, l !== 0 ? s = ja(l) : (p &= S, p !== 0 ? s = ja(p) : a || (a = S & ~e, a !== 0 && (s = ja(a))))) : (S = l & ~u, S !== 0 ? s = ja(S) : p !== 0 ? s = ja(p) : a || (a = l & ~e, a !== 0 && (s = ja(a)))), s === 0 ? 0 : t !== 0 && t !== s && (t & u) === 0 && (u = s & -s, a = t & -t, u >= a || u === 32 && (a & 4194048) !== 0) ? t : s;
  }
  function Ua(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Qi(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var l = 31 - Yt(a), s = 1 << l;
        t |= e[l], a &= ~s;
      }
    return t;
  }
  function pr(e, t) {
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
  function L() {
    var e = Ki;
    return Ki <<= 1, (Ki & 62914560) === 0 && (Ki = 4194304), e;
  }
  function K(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Z(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function xe(e, t, a, l, s, u) {
    var p = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var S = e.entanglements, k = e.expirationTimes, H = e.hiddenUpdates;
    for (a = p & ~a; 0 < a; ) {
      var Y = 31 - Yt(a), J = 1 << Y;
      S[Y] = 0, k[Y] = -1;
      var $ = H[Y];
      if ($ !== null)
        for (H[Y] = null, Y = 0; Y < $.length; Y++) {
          var q = $[Y];
          q !== null && (q.lane &= -536870913);
        }
      a &= ~J;
    }
    l !== 0 && Re(e, l, 0), u !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(p & ~t));
  }
  function Re(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Yt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function Ie(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - Yt(a), s = 1 << l;
      s & t | e[l] & t && (e[l] |= t), a &= ~s;
    }
  }
  function je(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : we(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function we(e) {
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
  function st(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function an() {
    var e = ve.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ip(e.type));
  }
  function Fe(e, t) {
    var a = ve.p;
    try {
      return ve.p = e, t();
    } finally {
      ve.p = a;
    }
  }
  var Ge = Math.random().toString(36).slice(2), ht = "__reactFiber$" + Ge, Xt = "__reactProps$" + Ge, zn = "__reactContainer$" + Ge, Zi = "__reactEvents$" + Ge, vr = "__reactListeners$" + Ge, ca = "__reactHandles$" + Ge, mn = "__reactResources$" + Ge, Fn = "__reactMarker$" + Ge, bl = "__reactLoad$" + Ge;
  function xl(e) {
    delete e[ht], delete e[Xt], delete e[vr], delete e[ca];
  }
  function fa(e) {
    var t;
    if (t = e[ht]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[zn] || a[ht]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = Sp(e); e !== null; ) {
            if (a = e[ht]) return a;
            e = Sp(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function da(e) {
    if (e = e[ht] || e[zn]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Nt(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Cn(e) {
    var t = e[mn];
    return t || (t = e[mn] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Tt(e) {
    e[Fn] = !0;
  }
  function Ld(e) {
    e[bl] = void 0;
  }
  var Bd = /* @__PURE__ */ new Set(), Hd = {};
  function Sl(e, t) {
    Kl(e, t), Kl(e + "Capture", t);
  }
  function Kl(e, t) {
    for (Hd[e] = t, e = 0; e < t.length; e++)
      Bd.add(t[e]);
  }
  var Y0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Id = {}, Pd = {};
  function X0(e) {
    return hl.call(Pd, e) ? !0 : hl.call(Id, e) ? !1 : Y0.test(e) ? Pd[e] = !0 : (Id[e] = !0, !1);
  }
  var qe = !1;
  function qd() {
    var e = qe;
    return qe = !1, e;
  }
  function yr(e, t, a) {
    if (X0(t))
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
  function br(e, t, a) {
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
  function ma(e, t, a, l) {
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
  function gn(e) {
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
  function Vd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function F0(e, t, a) {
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
  function yu(e) {
    if (!e._valueTracker) {
      var t = Vd(e) ? "checked" : "value";
      e._valueTracker = F0(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Gd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Vd(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  var K0 = /[\n"\\]/g;
  function En(e) {
    return e.replace(
      K0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function bu(e, t, a, l, s, u, p, S) {
    e.name = "", p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.type = p : e.removeAttribute("type"), t != null ? p === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + gn(t)) : e.value !== "" + gn(t) && (e.value = "" + gn(t)) : p !== "submit" && p !== "reset" || e.removeAttribute("value"), t != null ? p === "number" && e.value == t ? xu(e, gn(e.value)) : xu(e, gn(t)) : a != null ? xu(e, gn(a)) : l != null && e.removeAttribute("value"), s == null && u != null && (e.defaultChecked = !!u), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), S != null && typeof S != "function" && typeof S != "symbol" && typeof S != "boolean" ? e.name = "" + gn(S) : e.removeAttribute("name");
  }
  function Yd(e, t, a, l, s, u, p, S) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        yu(e);
        return;
      }
      a = a != null ? "" + gn(a) : "", t = t != null ? "" + gn(t) : a, S || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = S ? e.checked : !!l, e.defaultChecked = !!l, p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" && (e.name = p), yu(e);
  }
  function xu(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ql(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < a.length; s++)
        t["$" + a[s]] = !0;
      for (a = 0; a < e.length; a++)
        s = t.hasOwnProperty("$" + e[a].value), e[a].selected !== s && (e[a].selected = s), s && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + gn(a), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === a) {
          e[s].selected = !0, l && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Xd(e, t, a) {
    if (t != null && (t = "" + gn(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + gn(a) : "";
  }
  function Fd(e, t, a, l) {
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
    a = gn(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), yu(e);
  }
  function Zl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Q0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Kd(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Q0.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Qd(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", qe = !0);
      for (var s in t)
        l = t[s], t.hasOwnProperty(s) && a[s] !== l && (Kd(e, s, l), qe = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Kd(e, u, t[u]);
  }
  function Su(e) {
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
  var Z0 = /* @__PURE__ */ new Map([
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
  ]), J0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function xr(e) {
    return J0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Kn() {
  }
  var _u = null;
  function Au(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Jl = null, Wl = null;
  function Zd(e) {
    var t = da(e);
    if (t && (e = t.stateNode)) {
      var a = e[Xt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (bu(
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
              'input[name="' + En(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var s = l[Xt] || null;
                if (!s) throw Error(r(90));
                bu(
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
              l = a[t], l.form === e.form && Gd(l);
          }
          break e;
        case "textarea":
          Xd(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Ql(e, !!a.multiple, t, !1);
      }
    }
  }
  var Cu = !1;
  function Jd(e, t, a) {
    if (Cu) return e(t, a);
    Cu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Cu = !1, (Jl !== null || Wl !== null) && (xs(), Jl && (t = Jl, e = Wl, Wl = Jl = null, Zd(t), e)))
        for (t = 0; t < e.length; t++) Zd(e[t]);
    }
  }
  function Ji(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[Xt] || null;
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
  var ga = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Eu = !1;
  if (ga)
    try {
      var Wi = {};
      Object.defineProperty(Wi, "passive", {
        get: function() {
          Eu = !0;
        }
      }), window.addEventListener("test", Wi, Wi), window.removeEventListener("test", Wi, Wi);
    } catch {
      Eu = !1;
    }
  var za = null, Nu = null, Sr = null;
  function Wd() {
    if (Sr) return Sr;
    var e, t = Nu, a = t.length, l, s = "value" in za ? za.value : za.textContent, u = s.length;
    for (e = 0; e < a && t[e] === s[e]; e++) ;
    var p = a - e;
    for (l = 1; l <= p && t[a - l] === s[u - l]; l++) ;
    return Sr = s.slice(e, 1 < l ? 1 - l : void 0);
  }
  function _r(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ar() {
    return !0;
  }
  function em() {
    return !1;
  }
  function Qt(e) {
    function t(a, l, s, u, p) {
      this._reactName = a, this._targetInst = s, this.type = l, this.nativeEvent = u, this.target = p, this.currentTarget = null;
      for (var S in e)
        e.hasOwnProperty(S) && (a = e[S], this[S] = a ? a(u) : u[S]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ar : em, this.isPropagationStopped = em, this;
    }
    return O(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Ar);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Ar);
      },
      persist: function() {
      },
      isPersistent: Ar
    }), t;
  }
  var $a = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Cr = Qt($a), eo = O({}, $a, { view: 0, detail: 0 }), W0 = Qt(eo), Tu, Mu, to, Er = O({}, eo, {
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
    getModifierState: Du,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== to && (to && e.type === "mousemove" ? (Tu = e.screenX - to.screenX, Mu = e.screenY - to.screenY) : Mu = Tu = 0, to = e), Tu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Mu;
    }
  }), tm = Qt(Er), ey = O({}, Er, { dataTransfer: 0 }), ty = Qt(ey), ny = O({}, eo, { relatedTarget: 0 }), ku = Qt(ny), ay = O({}, $a, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ly = Qt(ay), iy = O({}, $a, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), oy = Qt(iy), ry = O({}, $a, { data: 0 }), nm = Qt(ry), sy = {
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
  }, uy = {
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
  }, cy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function fy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = cy[e]) ? !!t[e] : !1;
  }
  function Du() {
    return fy;
  }
  var dy = O({}, eo, {
    key: function(e) {
      if (e.key) {
        var t = sy[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = _r(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? uy[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Du,
    charCode: function(e) {
      return e.type === "keypress" ? _r(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? _r(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), my = Qt(dy), gy = O({}, Er, {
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
  }), am = Qt(gy), hy = O({}, $a, { submitter: 0 }), py = Qt(hy), vy = O({}, eo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Du
  }), yy = Qt(vy), by = O({}, $a, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), xy = Qt(by), Sy = O({}, Er, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), _y = Qt(Sy), Ay = O({}, $a, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Cy = Qt(Ay), Ey = [9, 13, 27, 32], Ou = ga && "CompositionEvent" in window, no = null;
  ga && "documentMode" in document && (no = document.documentMode);
  var Ny = ga && "TextEvent" in window && !no, lm = ga && (!Ou || no && 8 < no && 11 >= no), im = " ", om = !1;
  function rm(e, t) {
    switch (e) {
      case "keyup":
        return Ey.indexOf(t.keyCode) !== -1;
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
  function sm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ei = !1;
  function Ty(e, t) {
    switch (e) {
      case "compositionend":
        return sm(t);
      case "keypress":
        return t.which !== 32 ? null : (om = !0, im);
      case "textInput":
        return e = t.data, e === im && om ? null : e;
      default:
        return null;
    }
  }
  function My(e, t) {
    if (ei)
      return e === "compositionend" || !Ou && rm(e, t) ? (e = Wd(), Sr = Nu = za = null, ei = !1, e) : null;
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
        return lm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ky = {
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
  function um(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ky[e.type] : t === "textarea";
  }
  function cm(e, t, a, l) {
    Jl ? Wl ? Wl.push(l) : Wl = [l] : Jl = l, t = Ns(t, "onChange"), 0 < t.length && (a = new Cr(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var ao = null, lo = null;
  function Dy(e) {
    Zh(e, 0);
  }
  function Nr(e) {
    var t = Nt(e);
    if (Gd(t)) return e;
  }
  function fm(e, t) {
    if (e === "change") return t;
  }
  var dm = !1;
  if (ga) {
    var wu;
    if (ga) {
      var Ru = "oninput" in document;
      if (!Ru) {
        var mm = document.createElement("div");
        mm.setAttribute("oninput", "return;"), Ru = typeof mm.oninput == "function";
      }
      wu = Ru;
    } else wu = !1;
    dm = wu && (!document.documentMode || 9 < document.documentMode);
  }
  function gm() {
    ao && (ao.detachEvent("onpropertychange", hm), lo = ao = null);
  }
  function hm(e) {
    if (e.propertyName === "value" && Nr(lo)) {
      var t = [];
      cm(
        t,
        lo,
        e,
        Au(e)
      ), Jd(Dy, t);
    }
  }
  function Oy(e, t, a) {
    e === "focusin" ? (gm(), ao = t, lo = a, ao.attachEvent("onpropertychange", hm)) : e === "focusout" && gm();
  }
  function wy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Nr(lo);
  }
  function Ry(e, t) {
    if (e === "click") return Nr(t);
  }
  function jy(e, t) {
    if (e === "input" || e === "change")
      return Nr(t);
  }
  function Uy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var hn = typeof Object.is == "function" ? Object.is : Uy;
  function io(e, t) {
    if (hn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var s = a[l];
      if (!hl.call(t, s) || !hn(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function ju(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function pm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function vm(e, t) {
    var a = pm(e);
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
      a = pm(a);
    }
  }
  function ym(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ym(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function bm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = ju(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = ju(e.document);
    }
    return t;
  }
  function Uu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var zy = ga && "documentMode" in document && 11 >= document.documentMode, ti = null, zu = null, oo = null, $u = !1;
  function xm(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    $u || ti == null || ti !== ju(l) || (l = ti, "selectionStart" in l && Uu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), oo && io(oo, l) || (oo = l, l = Ns(zu, "onSelect"), 0 < l.length && (t = new Cr(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = ti)));
  }
  function _l(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var ni = {
    animationend: _l("Animation", "AnimationEnd"),
    animationiteration: _l("Animation", "AnimationIteration"),
    animationstart: _l("Animation", "AnimationStart"),
    transitionrun: _l("Transition", "TransitionRun"),
    transitionstart: _l("Transition", "TransitionStart"),
    transitioncancel: _l("Transition", "TransitionCancel"),
    transitionend: _l("Transition", "TransitionEnd")
  }, Lu = {}, Sm = {};
  ga && (Sm = document.createElement("div").style, "AnimationEvent" in window || (delete ni.animationend.animation, delete ni.animationiteration.animation, delete ni.animationstart.animation), "TransitionEvent" in window || delete ni.transitionend.transition);
  function Al(e) {
    if (Lu[e]) return Lu[e];
    if (!ni[e]) return e;
    var t = ni[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Sm)
        return Lu[e] = t[a];
    return e;
  }
  var _m = Al("animationend"), Am = Al("animationiteration"), Cm = Al("animationstart"), $y = Al("transitionrun"), Ly = Al("transitionstart"), By = Al("transitioncancel"), Em = Al("transitionend"), Nm = /* @__PURE__ */ new Map(), Bu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Bu.push("scrollEnd");
  function $n(e, t) {
    Nm.set(e, t), Sl(t, [e]);
  }
  var Hy = 0;
  function ha(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = In.identifierPrefix;
    var a = Hy++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function Tm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, a = _i;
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
  function pa(e, t) {
    return e = Tm(e), t = Tm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Tr = typeof reportError == "function" ? reportError : function(e) {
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
  }, Nn = [], ai = 0, Hu = 0;
  function Mr() {
    for (var e = ai, t = Hu = ai = 0; t < e; ) {
      var a = Nn[t];
      Nn[t++] = null;
      var l = Nn[t];
      Nn[t++] = null;
      var s = Nn[t];
      Nn[t++] = null;
      var u = Nn[t];
      if (Nn[t++] = null, l !== null && s !== null) {
        var p = l.pending;
        p === null ? s.next = s : (s.next = p.next, p.next = s), l.pending = s;
      }
      u !== 0 && Mm(a, s, u);
    }
  }
  function kr(e, t, a, l) {
    Nn[ai++] = e, Nn[ai++] = t, Nn[ai++] = a, Nn[ai++] = l, Hu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Iu(e, t, a, l) {
    return kr(e, t, a, l), Dr(e);
  }
  function Cl(e, t) {
    return kr(e, null, null, t), Dr(e);
  }
  function Mm(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var s = !1, u = e.return; u !== null; )
      u.childLanes |= a, l = u.alternate, l !== null && (l.childLanes |= a), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (s = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, s && t !== null && (s = 31 - Yt(a), e = u.hiddenUpdates, l = e[s], l === null ? e[s] = [t] : l.push(t), t.lane = a | 536870912), u) : null;
  }
  function Dr(e) {
    if (50 < ko)
      throw ko = 0, bs = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var li = {};
  function Iy(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ln(e, t, a, l) {
    return new Iy(e, t, a, l);
  }
  function Pu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function va(e, t) {
    var a = e.alternate;
    return a === null ? (a = ln(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function km(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Or(e, t, a, l, s, u) {
    var p = 0;
    if (l = e, typeof l == "function") Pu(l) && (p = 1);
    else if (typeof l == "string")
      p = hx(
        e,
        a,
        yt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case R:
          return e = ln(31, a, t, s), e.elementType = R, e.lanes = u, e;
        case se:
          return El(a.children, s, u, t);
        case le:
          p = 8, s |= 24;
          break;
        case ue:
          return e = ln(12, a, t, s | 2), e.elementType = ue, e.lanes = u, e;
        case ne:
          return e = ln(13, a, t, s), e.elementType = ne, e.lanes = u, e;
        case te:
          return e = ln(19, a, t, s), e.elementType = te, e.lanes = u, e;
        case ae:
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
              case ee:
                p = 10;
                break e;
              case ge:
                p = 9;
                break e;
              case V:
                p = 11;
                break e;
              case ie:
                p = 14;
                break e;
              case G:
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
  function qu(e, t, a) {
    return e = ln(6, e, null, t), e.lanes = a, e;
  }
  function Dm(e) {
    var t = ln(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Vu(e, t, a) {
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
  var Om = /* @__PURE__ */ new WeakMap();
  function Tn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Om.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Yi(t)
      }, Om.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Yi(t)
    };
  }
  var ii = [], oi = 0, wr = null, ro = 0, Mn = [], kn = 0, La = null, Qn = 1, Zn = "";
  function ya(e, t) {
    ii[oi++] = ro, ii[oi++] = wr, wr = e, ro = t;
  }
  function wm(e, t, a) {
    Mn[kn++] = Qn, Mn[kn++] = Zn, Mn[kn++] = La, La = e;
    var l = Qn;
    e = Zn;
    var s = 32 - Yt(l) - 1;
    l &= ~(1 << s), a += 1;
    var u = 32 - Yt(t) + s;
    if (30 < u) {
      var p = s - s % 5;
      u = (l & (1 << p) - 1).toString(32), l >>= p, s -= p, Qn = 1 << 32 - Yt(t) + s | a << s | l, Zn = u + e;
    } else
      Qn = 1 << u | a << s | l, Zn = e;
  }
  function Rr(e) {
    e.return !== null && (ya(e, 1), wm(e, 1, 0));
  }
  function Gu(e) {
    for (; e === wr; )
      wr = ii[--oi], ii[oi] = null, ro = ii[--oi], ii[oi] = null;
    for (; e === La; )
      La = Mn[--kn], Mn[kn] = null, Zn = Mn[--kn], Mn[kn] = null, Qn = Mn[--kn], Mn[kn] = null;
  }
  function Rm(e, t) {
    Mn[kn++] = Qn, Mn[kn++] = Zn, Mn[kn++] = La, Qn = t.id, Zn = t.overflow, La = e;
  }
  var Mt = null, lt = null, Oe = !1, Ba = null, Dn = !1, Yu = Error(r(519));
  function Ha(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw so(Tn(t, e)), Yu;
  }
  function jm(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[ht] = e, t[Xt] = l, a) {
      case "dialog":
        ze("cancel", t), ze("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ze("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Oo.length; a++)
          ze(Oo[a], t);
        break;
      case "source":
        ze("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ze("error", t), ze("load", t);
        break;
      case "details":
        ze("toggle", t);
        break;
      case "input":
        ze("invalid", t), Yd(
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
        ze("invalid", t);
        break;
      case "textarea":
        ze("invalid", t), Fd(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || tp(t.textContent, a) ? (l.popover != null && (ze("beforetoggle", t), ze("toggle", t)), l.onScroll != null && ze("scroll", t), l.onScrollEnd != null && ze("scrollend", t), l.onClick != null && (t.onclick = Kn), t = !0) : t = !1, t || Ha(e, !0);
  }
  function jr(e) {
    for (Mt = e.return; Mt; )
      switch (Mt.tag) {
        case 5:
        case 31:
        case 13:
          Dn = !1;
          return;
        case 27:
        case 3:
          Dn = !0;
          return;
        default:
          Mt = Mt.return;
      }
  }
  function ri(e) {
    if (e !== Mt) return !1;
    if (!Oe) return jr(e), Oe = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Af(e.type, e.memoizedProps)), a = !a), a && lt && Ha(e), jr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      lt = xp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      lt = xp(e);
    } else
      t === 27 ? (t = lt, nl(e.type) ? (e = wf, wf = null, lt = e) : lt = t) : lt = Mt ? wn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Nl() {
    lt = Mt = null, Oe = !1;
  }
  function Xu() {
    var e = Ba;
    return e !== null && (sn === null ? sn = e : sn.push.apply(
      sn,
      e
    ), Ba = null), e;
  }
  function so(e) {
    Ba === null ? Ba = [e] : Ba.push(e);
  }
  var Fu = rt(null), Tl = null, ba = null;
  function Ia(e, t, a) {
    Te(Fu, t._currentValue), t._currentValue = a;
  }
  function xa(e) {
    e._currentValue = Fu.current, He(Fu);
  }
  function Ur(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Ku(e, t, a, l) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var u = s.dependencies;
      if (u !== null) {
        var p = s.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var S = u;
          u = s;
          for (var k = 0; k < t.length; k++)
            if (S.context === t[k]) {
              u.lanes |= a, S = u.alternate, S !== null && (S.lanes |= a), Ur(
                u.return,
                a,
                e
              ), l || (p = null);
              break e;
            }
          u = S.next;
        }
      } else if (s.tag === 18) {
        if (p = s.return, p === null) throw Error(r(341));
        p.lanes |= a, u = p.alternate, u !== null && (u.lanes |= a), Ur(p, a, e), p = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= a, p = s.alternate, p !== null && (p.lanes |= a), Ur(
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
          var S = s.type;
          hn(s.pendingProps.value, p.value) || (e !== null ? e.push(S) : e = [S]);
        }
      } else if (s === Xn.current) {
        if (p = s.alternate, p === null) throw Error(r(387));
        p.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(wi) : e = [wi]);
      }
      s = s.return;
    }
    return e !== null && Ku(
      t,
      e,
      a,
      l
    ), t.flags |= 262144, e !== null;
  }
  function zr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!hn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function kl(e) {
    Tl = e, ba = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Rt(e) {
    return Um(Tl, e);
  }
  function $r(e, t) {
    return Tl === null && kl(e), Um(e, t);
  }
  function Um(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, ba === null) {
      if (e === null) throw Error(r(308));
      ba = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ba = ba.next = t;
    return a;
  }
  var Py = typeof AbortController < "u" ? AbortController : function() {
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
  }, qy = n.unstable_scheduleCallback, Vy = n.unstable_NormalPriority, bt = {
    $$typeof: ee,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Qu() {
    return {
      controller: new Py(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function uo(e) {
    e.refCount--, e.refCount === 0 && qy(Vy, function() {
      e.controller.abort();
    });
  }
  function zm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var co = null;
  function Gy(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var fo = null, Zu = 0, Dl = 0, si = null;
  function Yy(e, t) {
    if (fo === null) {
      var a = fo = [];
      Zu = 0, Dl = gf(), si = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Zu++, t.then($m, $m), t;
  }
  function $m() {
    if (--Zu === 0 && (co = null, fo !== null)) {
      si !== null && (si.status = "fulfilled");
      var e = fo;
      fo = null, Dl = 0, si = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Xy(e, t) {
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
  var Lm = fe.S;
  fe.S = function(e, t) {
    if (Dh = Vt(), typeof t == "object" && t !== null && typeof t.then == "function" && Yy(e, t), co !== null)
      for (var a = Ni; a !== null; )
        zm(a, co), a = a.next;
    if (a = e.types, a !== null) {
      for (var l = Ni; l !== null; )
        zm(l, a), l = l.next;
      if (Dl !== 0) {
        l = co, l === null && (l = co = []);
        for (var s = 0; s < a.length; s++) {
          var u = a[s];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Lm !== null && Lm(e, t);
  };
  var Ol = rt(null);
  function Ju() {
    var e = Ol.current;
    return e !== null ? e : at.pooledCache;
  }
  function Lr(e, t) {
    t === null ? Te(Ol, Ol.current) : Te(Ol, t.pool);
  }
  function Bm() {
    var e = Ju();
    return e === null ? null : { parent: bt._currentValue, pool: e };
  }
  var ui = Error(r(460)), Wu = Error(r(474)), Br = Error(r(542)), Hr = { then: function() {
  } };
  function Hm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Im(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Kn, Kn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, qm(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Kn, Kn);
        else {
          if (e = at, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, qm(e), e;
        }
        throw Rl = t, ui;
    }
  }
  function wl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Rl = a, ui) : a;
    }
  }
  var Rl = null;
  function Pm() {
    if (Rl === null) throw Error(r(459));
    var e = Rl;
    return Rl = null, e;
  }
  function qm(e) {
    if (e === ui || e === Br)
      throw Error(r(483));
  }
  var ci = null, mo = 0;
  function Ir(e) {
    var t = mo;
    return mo += 1, ci === null && (ci = []), Im(ci, e, t);
  }
  function Pa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Pr(e, t) {
    throw t.$$typeof === X ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Vm(e) {
    function t(B, j) {
      if (e) {
        var P = B.deletions;
        P === null ? (B.deletions = [j], B.flags |= 16) : P.push(j);
      }
    }
    function a(B, j) {
      if (!e) return null;
      for (; j !== null; )
        t(B, j), j = j.sibling;
      return null;
    }
    function l(B) {
      for (var j = /* @__PURE__ */ new Map(); B !== null; )
        B.key === null ? j.set(B.index, B) : j.set(B.key, B), B = B.sibling;
      return j;
    }
    function s(B, j) {
      return B = va(B, j), B.index = 0, B.sibling = null, B;
    }
    function u(B, j, P) {
      return B.index = P, e ? (P = B.alternate, P !== null ? (P = P.index, P < j ? (B.flags |= 2, j) : P) : (B.flags |= 134217730, j)) : (B.flags |= 1048576, j);
    }
    function p(B) {
      return e && B.alternate === null && (B.flags |= 134217730), B;
    }
    function S(B, j, P, Q) {
      return j === null || j.tag !== 6 ? (j = qu(P, B.mode, Q), j.return = B, j) : (j = s(j, P), j.return = B, j);
    }
    function k(B, j, P, Q) {
      var pe = P.type;
      return pe === se ? (B = Y(
        B,
        j,
        P.props.children,
        Q,
        P.key
      ), Pa(B, P), B) : j !== null && (j.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === G && wl(pe) === j.type) ? (j = s(j, P.props), Pa(j, P), j.return = B, j) : (j = Or(
        P.type,
        P.key,
        P.props,
        null,
        B.mode,
        Q
      ), Pa(j, P), j.return = B, j);
    }
    function H(B, j, P, Q) {
      return j === null || j.tag !== 4 || j.stateNode.containerInfo !== P.containerInfo || j.stateNode.implementation !== P.implementation ? (j = Vu(P, B.mode, Q), j.return = B, j) : (j = s(j, P.children || []), j.return = B, j);
    }
    function Y(B, j, P, Q, pe) {
      return j === null || j.tag !== 7 ? (j = El(
        P,
        B.mode,
        Q,
        pe
      ), j.return = B, j) : (j = s(j, P), j.return = B, j);
    }
    function J(B, j, P) {
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return j = qu(
          "" + j,
          B.mode,
          P
        ), j.return = B, j;
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case re:
            return P = Or(
              j.type,
              j.key,
              j.props,
              null,
              B.mode,
              P
            ), Pa(P, j), P.return = B, P;
          case W:
            return j = Vu(
              j,
              B.mode,
              P
            ), j.return = B, j;
          case G:
            return j = wl(j), J(B, j, P);
        }
        if (he(j) || ce(j))
          return j = El(
            j,
            B.mode,
            P,
            null
          ), j.return = B, j;
        if (typeof j.then == "function")
          return J(B, Ir(j), P);
        if (j.$$typeof === ee)
          return J(
            B,
            $r(B, j),
            P
          );
        Pr(B, j);
      }
      return null;
    }
    function $(B, j, P, Q) {
      var pe = j !== null ? j.key : null;
      if (typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint")
        return pe !== null ? null : S(B, j, "" + P, Q);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case re:
            return P.key === pe ? k(B, j, P, Q) : null;
          case W:
            return P.key === pe ? H(B, j, P, Q) : null;
          case G:
            return P = wl(P), $(B, j, P, Q);
        }
        if (he(P) || ce(P))
          return pe !== null ? null : Y(B, j, P, Q, null);
        if (typeof P.then == "function")
          return $(
            B,
            j,
            Ir(P),
            Q
          );
        if (P.$$typeof === ee)
          return $(
            B,
            j,
            $r(B, P),
            Q
          );
        Pr(B, P);
      }
      return null;
    }
    function q(B, j, P, Q, pe) {
      if (typeof Q == "string" && Q !== "" || typeof Q == "number" || typeof Q == "bigint")
        return B = B.get(P) || null, S(j, B, "" + Q, pe);
      if (typeof Q == "object" && Q !== null) {
        switch (Q.$$typeof) {
          case re:
            return B = B.get(
              Q.key === null ? P : Q.key
            ) || null, k(j, B, Q, pe);
          case W:
            return B = B.get(
              Q.key === null ? P : Q.key
            ) || null, H(j, B, Q, pe);
          case G:
            return Q = wl(Q), q(
              B,
              j,
              P,
              Q,
              pe
            );
        }
        if (he(Q) || ce(Q))
          return B = B.get(P) || null, Y(j, B, Q, pe, null);
        if (typeof Q.then == "function")
          return q(
            B,
            j,
            P,
            Ir(Q),
            pe
          );
        if (Q.$$typeof === ee)
          return q(
            B,
            j,
            P,
            $r(j, Q),
            pe
          );
        Pr(j, Q);
      }
      return null;
    }
    function me(B, j, P, Q) {
      for (var pe = null, Le = null, Se = j, Ee = j = 0, _t = null; Se !== null && Ee < P.length; Ee++) {
        Se.index > Ee ? (_t = Se, Se = null) : _t = Se.sibling;
        var Be = $(
          B,
          Se,
          P[Ee],
          Q
        );
        if (Be === null) {
          Se === null && (Se = _t);
          break;
        }
        e && Se && Be.alternate === null && t(B, Se), j = u(Be, j, Ee), Le === null ? pe = Be : Le.sibling = Be, Le = Be, Se = _t;
      }
      if (Ee === P.length)
        return a(B, Se), Oe && ya(B, Ee), pe;
      if (Se === null) {
        for (; Ee < P.length; Ee++)
          Se = J(B, P[Ee], Q), Se !== null && (j = u(
            Se,
            j,
            Ee
          ), Le === null ? pe = Se : Le.sibling = Se, Le = Se);
        return Oe && ya(B, Ee), pe;
      }
      for (Se = l(Se); Ee < P.length; Ee++)
        _t = q(
          Se,
          B,
          Ee,
          P[Ee],
          Q
        ), _t !== null && (e && (Be = _t.alternate, Be !== null && Se.delete(Be.key === null ? Ee : Be.key)), j = u(
          _t,
          j,
          Ee
        ), Le === null ? pe = _t : Le.sibling = _t, Le = _t);
      return e && Se.forEach(function(rl) {
        return t(B, rl);
      }), Oe && ya(B, Ee), pe;
    }
    function be(B, j, P, Q) {
      if (P == null) throw Error(r(151));
      for (var pe = null, Le = null, Se = j, Ee = j = 0, _t = null, Be = P.next(); Se !== null && !Be.done; Ee++, Be = P.next()) {
        Se.index > Ee ? (_t = Se, Se = null) : _t = Se.sibling;
        var rl = $(B, Se, Be.value, Q);
        if (rl === null) {
          Se === null && (Se = _t);
          break;
        }
        e && Se && rl.alternate === null && t(B, Se), j = u(rl, j, Ee), Le === null ? pe = rl : Le.sibling = rl, Le = rl, Se = _t;
      }
      if (Be.done)
        return a(B, Se), Oe && ya(B, Ee), pe;
      if (Se === null) {
        for (; !Be.done; Ee++, Be = P.next())
          Be = J(B, Be.value, Q), Be !== null && (j = u(Be, j, Ee), Le === null ? pe = Be : Le.sibling = Be, Le = Be);
        return Oe && ya(B, Ee), pe;
      }
      for (Se = l(Se); !Be.done; Ee++, Be = P.next())
        Be = q(Se, B, Ee, Be.value, Q), Be !== null && (e && (_t = Be.alternate, _t !== null && Se.delete(
          _t.key === null ? Ee : _t.key
        )), j = u(Be, j, Ee), Le === null ? pe = Be : Le.sibling = Be, Le = Be);
      return e && Se.forEach(function(Tx) {
        return t(B, Tx);
      }), Oe && ya(B, Ee), pe;
    }
    function De(B, j, P, Q) {
      if (typeof P == "object" && P !== null && P.type === se && P.key === null && P.props.ref === void 0 && (P = P.props.children), typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case re:
            e: {
              for (var pe = P.key; j !== null; ) {
                if (j.key === pe) {
                  if (pe = P.type, pe === se) {
                    if (j.tag === 7) {
                      a(
                        B,
                        j.sibling
                      ), Q = s(
                        j,
                        P.props.children
                      ), Pa(Q, P), Q.return = B, B = Q;
                      break e;
                    }
                  } else if (j.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === G && wl(pe) === j.type) {
                    a(
                      B,
                      j.sibling
                    ), Q = s(j, P.props), Pa(Q, P), Q.return = B, B = Q;
                    break e;
                  }
                  a(B, j);
                  break;
                } else t(B, j);
                j = j.sibling;
              }
              P.type === se ? (Q = El(
                P.props.children,
                B.mode,
                Q,
                P.key
              ), Pa(Q, P), Q.return = B, B = Q) : (Q = Or(
                P.type,
                P.key,
                P.props,
                null,
                B.mode,
                Q
              ), Pa(Q, P), Q.return = B, B = Q);
            }
            return p(B);
          case W:
            e: {
              for (pe = P.key; j !== null; ) {
                if (j.key === pe)
                  if (j.tag === 4 && j.stateNode.containerInfo === P.containerInfo && j.stateNode.implementation === P.implementation) {
                    a(
                      B,
                      j.sibling
                    ), Q = s(j, P.children || []), Q.return = B, B = Q;
                    break e;
                  } else {
                    a(B, j);
                    break;
                  }
                else t(B, j);
                j = j.sibling;
              }
              Q = Vu(P, B.mode, Q), Q.return = B, B = Q;
            }
            return p(B);
          case G:
            return P = wl(P), De(
              B,
              j,
              P,
              Q
            );
        }
        if (he(P))
          return me(
            B,
            j,
            P,
            Q
          );
        if (ce(P)) {
          if (pe = ce(P), typeof pe != "function") throw Error(r(150));
          return P = pe.call(P), be(
            B,
            j,
            P,
            Q
          );
        }
        if (typeof P.then == "function")
          return De(
            B,
            j,
            Ir(P),
            Q
          );
        if (P.$$typeof === ee)
          return De(
            B,
            j,
            $r(B, P),
            Q
          );
        Pr(B, P);
      }
      return typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint" ? (P = "" + P, j !== null && j.tag === 6 ? (a(B, j.sibling), Q = s(j, P), Q.return = B, B = Q) : (a(B, j), Q = qu(P, B.mode, Q), Q.return = B, B = Q), p(B)) : a(B, j);
    }
    return function(B, j, P, Q) {
      try {
        mo = 0;
        var pe = De(
          B,
          j,
          P,
          Q
        );
        return ci = null, pe;
      } catch (Se) {
        if (Se === ui || Se === Br) throw Se;
        var Le = ln(29, Se, null, B.mode);
        return Le.lanes = Q, Le.return = B, Le;
      } finally {
      }
    };
  }
  var jl = Vm(!0), Gm = Vm(!1), qa = !1;
  function ec(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function tc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Va(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ga(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Ye & 2) !== 0) {
      var s = l.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), l.pending = t, t = Dr(e), Mm(e, null, a), t;
    }
    return kr(e, l, t, a), Dr(e);
  }
  function go(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Ie(e, a);
    }
  }
  function nc(e, t) {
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
  var ac = !1;
  function ho() {
    if (ac) {
      var e = si;
      if (e !== null) throw e;
    }
  }
  function po(e, t, a, l) {
    ac = !1;
    var s = e.updateQueue;
    qa = !1;
    var u = s.firstBaseUpdate, p = s.lastBaseUpdate, S = s.shared.pending;
    if (S !== null) {
      s.shared.pending = null;
      var k = S, H = k.next;
      k.next = null, p === null ? u = H : p.next = H, p = k;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, S = Y.lastBaseUpdate, S !== p && (S === null ? Y.firstBaseUpdate = H : S.next = H, Y.lastBaseUpdate = k));
    }
    if (u !== null) {
      var J = s.baseState;
      p = 0, Y = H = k = null, S = u;
      do {
        var $ = S.lane & -536870913, q = $ !== S.lane;
        if (q ? ($e & $) === $ : (l & $) === $) {
          $ !== 0 && $ === Dl && (ac = !0), Y !== null && (Y = Y.next = {
            lane: 0,
            tag: S.tag,
            payload: S.payload,
            callback: null,
            next: null
          });
          e: {
            var me = e, be = S;
            $ = t;
            var De = a;
            switch (be.tag) {
              case 1:
                if (me = be.payload, typeof me == "function") {
                  J = me.call(De, J, $);
                  break e;
                }
                J = me;
                break e;
              case 3:
                me.flags = me.flags & -65537 | 128;
              case 0:
                if (me = be.payload, $ = typeof me == "function" ? me.call(De, J, $) : me, $ == null) break e;
                J = O({}, J, $);
                break e;
              case 2:
                qa = !0;
            }
          }
          $ = S.callback, $ !== null && (e.flags |= 64, q && (e.flags |= 8192), q = s.callbacks, q === null ? s.callbacks = [$] : q.push($));
        } else
          q = {
            lane: $,
            tag: S.tag,
            payload: S.payload,
            callback: S.callback,
            next: null
          }, Y === null ? (H = Y = q, k = J) : Y = Y.next = q, p |= $;
        if (S = S.next, S === null) {
          if (S = s.shared.pending, S === null)
            break;
          q = S, S = q.next, q.next = null, s.lastBaseUpdate = q, s.shared.pending = null;
        }
      } while (!0);
      Y === null && (k = J), s.baseState = k, s.firstBaseUpdate = H, s.lastBaseUpdate = Y, u === null && (s.shared.lanes = 0), Ja |= p, e.lanes = p, e.memoizedState = J;
    }
  }
  function Ym(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Xm(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Ym(a[e], t);
  }
  var Ya = rt(null), qr = rt(0);
  function Fm(e, t) {
    e = Ea, Te(qr, e), Te(Ya, t), Ea = e | t.baseLanes;
  }
  function lc() {
    Te(qr, Ea), Te(Ya, Ya.current);
  }
  function ic() {
    Ea = qr.current, He(Ya), He(qr);
  }
  var jt = rt(null), Ft = null;
  function Xa(e) {
    var t = e.alternate;
    Te(Ut, Ut.current & 1), Te(jt, e), Ft === null && (t === null || Ya.current !== null || t.memoizedState !== null) && (Ft = e);
  }
  function oc(e) {
    Te(Ut, Ut.current), Te(jt, e), Ft === null && (Ft = e);
  }
  function Km(e) {
    e.tag === 22 ? (Te(Ut, Ut.current), Te(jt, e), Ft === null && (Ft = e)) : Fa();
  }
  function Fa() {
    Te(Ut, Ut.current), Te(jt, jt.current);
  }
  function pn(e) {
    He(jt), Ft === e && (Ft = null), He(Ut);
  }
  var Ut = rt(0);
  function vo(e, t) {
    Te(jt, jt.current), Te(Ut, t);
  }
  function rc(e) {
    He(Ut), He(jt), Ft === e && (Ft = null);
  }
  function Vr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Df(a) || Of(a)))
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
  var Sa = 0, ke = null, We = null, xt = null, Gr = !1, fi = !1, Ul = !1, Yr = 0, yo = 0, di = null, Fy = 0;
  function mt() {
    throw Error(r(321));
  }
  function sc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!hn(e[a], t[a])) return !1;
    return !0;
  }
  function uc(e, t, a, l, s, u) {
    return Sa = u, ke = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fe.H = e === null || e.memoizedState === null ? wg : Rg, Ul = !1, u = a(l, s), Ul = !1, fi && (u = Zm(
      t,
      a,
      l,
      s
    )), Qm(e), u;
  }
  function Qm(e) {
    fe.H = Wr;
    var t = We !== null && We.next !== null;
    if (Sa = 0, xt = We = ke = null, Gr = !1, yo = 0, di = null, t) throw Error(r(300));
    e === null || St || (e = e.dependencies, e !== null && zr(e) && (St = !0));
  }
  function Zm(e, t, a, l) {
    ke = e;
    var s = 0;
    do {
      if (fi && (di = null), yo = 0, fi = !1, 25 <= s) throw Error(r(301));
      if (s += 1, xt = We = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      fe.H = nb, u = t(a, l);
    } while (fi);
    return u;
  }
  function Ky() {
    var e = fe.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? bo(t) : t, e = e.useState()[0], (We !== null ? We.memoizedState : null) !== e && (ke.flags |= 1024), t;
  }
  function cc() {
    var e = Yr !== 0;
    return Yr = 0, e;
  }
  function fc(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function dc(e) {
    if (Gr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Gr = !1;
    }
    Sa = 0, xt = We = ke = null, fi = !1, yo = Yr = 0, di = null;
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
  function pt() {
    if (We === null) {
      var e = ke.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = We.next;
    var t = xt === null ? ke.memoizedState : xt.next;
    if (t !== null)
      xt = t, We = e;
    else {
      if (e === null)
        throw ke.alternate === null ? Error(r(467)) : Error(r(310));
      We = e, e = {
        memoizedState: We.memoizedState,
        baseState: We.baseState,
        baseQueue: We.baseQueue,
        queue: We.queue,
        next: null
      }, xt === null ? ke.memoizedState = xt = e : xt = xt.next = e;
    }
    return xt;
  }
  function Xr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function bo(e) {
    var t = yo;
    return yo += 1, di === null && (di = []), e = Im(di, e, t), t = ke, (xt === null ? t.memoizedState : xt.next) === null && (t = t.alternate, fe.H = t === null || t.memoizedState === null ? wg : Rg), e;
  }
  function Fr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return bo(e);
      if (e.$$typeof === I) return;
      if (e.$$typeof === ee) return Rt(e);
    }
    throw Error(r(438, String(e)));
  }
  function mc(e) {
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
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Xr(), ke.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = de;
    return t.index++, a;
  }
  function _a(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Kr(e) {
    var t = pt();
    return gc(t, We, e);
  }
  function gc(e, t, a) {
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
      var S = p = null, k = null, H = t, Y = !1;
      do {
        var J = H.lane & -536870913;
        if (J !== H.lane ? ($e & J) === J : (Sa & J) === J) {
          var $ = H.revertLane;
          if ($ === 0)
            k !== null && (k = k.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), J === Dl && (Y = !0);
          else if ((Sa & $) === $) {
            H = H.next, $ === Dl && (Y = !0);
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
            }, k === null ? (S = k = J, p = u) : k = k.next = J, ke.lanes |= $, Ja |= $;
          J = H.action, Ul && a(u, J), u = H.hasEagerState ? H.eagerState : a(u, J);
        } else
          $ = {
            lane: J,
            revertLane: H.revertLane,
            gesture: H.gesture,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, k === null ? (S = k = $, p = u) : k = k.next = $, ke.lanes |= J, Ja |= J;
        H = H.next;
      } while (H !== null && H !== t);
      if (k === null ? p = u : k.next = S, !hn(u, e.memoizedState) && (St = !0, Y && (a = si, a !== null)))
        throw a;
      e.memoizedState = u, e.baseState = p, e.baseQueue = k, l.lastRenderedState = u;
    }
    return s === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function hc(e) {
    var t = pt(), a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, s = a.pending, u = t.memoizedState;
    if (s !== null) {
      a.pending = null;
      var p = s = s.next;
      do
        u = e(u, p.action), p = p.next;
      while (p !== s);
      hn(u, t.memoizedState) || (St = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), a.lastRenderedState = u;
    }
    return [u, l];
  }
  function Jm(e, t, a) {
    var l = ke, s = pt(), u = Oe;
    if (u) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var p = !hn(
      (We || s).memoizedState,
      a
    );
    if (p && (s.memoizedState = a, St = !0), s = s.queue, yc(tg.bind(null, l, s, e), [
      e
    ]), e = s.getSnapshot !== t || p || xt !== null && (xt.memoizedState.tag & 1) !== 0, mi(
      e ? 9 : 8,
      { destroy: void 0 },
      eg.bind(null, l, s, a, t),
      null
    ), e) {
      if (l.flags |= 2048, at === null) throw Error(r(349));
      u || (Sa & 127) !== 0 || Wm(l, t, a);
    }
    return a;
  }
  function Wm(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = ke.updateQueue, t === null ? (t = Xr(), ke.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function eg(e, t, a, l) {
    t.value = a, t.getSnapshot = l, ng(t) && ag(e);
  }
  function tg(e, t, a) {
    return a(function() {
      ng(t) && ag(e);
    });
  }
  function ng(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !hn(e, a);
    } catch {
      return !0;
    }
  }
  function ag(e) {
    var t = Cl(e, 2);
    t !== null && un(t, e, 2);
  }
  function pc(e) {
    var t = Zt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), Ul) {
        Un(!0);
        try {
          a();
        } finally {
          Un(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: _a,
      lastRenderedState: e
    }, t;
  }
  function lg(e, t, a, l) {
    return e.baseState = a, gc(
      e,
      We,
      typeof l == "function" ? l : _a
    );
  }
  function Qy(e, t, a, l, s) {
    if (Jr(e)) throw Error(r(485));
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
      fe.T !== null ? a(!0) : u.isTransition = !1, l(u), a = t.pending, a === null ? (u.next = t.pending = u, ig(t, u)) : (u.next = a.next, t.pending = a.next = u);
    }
  }
  function ig(e, t) {
    var a = t.action, l = t.payload, s = e.state;
    if (t.isTransition) {
      var u = fe.T, p = {};
      p.types = u !== null ? u.types : null, fe.T = p;
      try {
        var S = a(s, l), k = fe.S;
        k !== null && k(p, S), og(e, t, S);
      } catch (H) {
        vc(e, t, H);
      } finally {
        u !== null && p.types !== null && (u.types = p.types), fe.T = u;
      }
    } else
      try {
        u = a(s, l), og(e, t, u);
      } catch (H) {
        vc(e, t, H);
      }
  }
  function og(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        rg(e, t, l);
      },
      function(l) {
        return vc(e, t, l);
      }
    ) : rg(e, t, a);
  }
  function rg(e, t, a) {
    t.status = "fulfilled", t.value = a, sg(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, ig(e, a)));
  }
  function vc(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, sg(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function sg(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ug(e, t) {
    return t;
  }
  function cg(e, t) {
    if (Oe) {
      var a = at.formState;
      if (a !== null) {
        e: {
          var l = ke;
          if (Oe) {
            if (lt) {
              t: {
                for (var s = lt, u = Dn; s.nodeType !== 8; ) {
                  if (!u) {
                    s = null;
                    break t;
                  }
                  if (s = wn(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                u = s.data, s = u === "F!" || u === "F" ? s : null;
              }
              if (s) {
                lt = wn(
                  s.nextSibling
                ), l = s.data === "F!";
                break e;
              }
            }
            Ha(l);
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
      lastRenderedReducer: ug,
      lastRenderedState: t
    }, a.queue = l, a = kg.bind(
      null,
      ke,
      l
    ), l.dispatch = a, l = pc(!1), u = Ac.bind(
      null,
      ke,
      !1,
      l.queue
    ), l = Zt(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = s, a = Qy.bind(
      null,
      ke,
      s,
      u,
      a
    ), s.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function fg(e) {
    var t = pt();
    return dg(t, We, e);
  }
  function dg(e, t, a) {
    if (t = gc(
      e,
      t,
      ug
    )[0], e = Kr(_a)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = bo(t);
      } catch (p) {
        throw p === ui ? Br : p;
      }
    else l = t;
    t = pt();
    var s = t.queue, u = s.dispatch;
    return a !== t.memoizedState && (ke.flags |= 2048, mi(
      9,
      { destroy: void 0 },
      Zy.bind(null, s, a),
      null
    )), [l, u, e];
  }
  function Zy(e, t) {
    e.action = t;
  }
  function mg(e) {
    var t = pt(), a = We;
    if (a !== null)
      return dg(t, a, e);
    pt(), t = t.memoizedState, a = pt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function mi(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = ke.updateQueue, t === null && (t = Xr(), ke.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function gg() {
    return pt().memoizedState;
  }
  function Qr(e, t, a, l) {
    var s = Zt();
    ke.flags |= e, s.memoizedState = mi(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function Zr(e, t, a, l) {
    var s = pt();
    l = l === void 0 ? null : l;
    var u = s.memoizedState.inst;
    We !== null && l !== null && sc(l, We.memoizedState.deps) ? s.memoizedState = mi(t, u, a, l) : (ke.flags |= e, s.memoizedState = mi(
      1 | t,
      u,
      a,
      l
    ));
  }
  function hg(e, t) {
    Qr(8390656, 8, e, t);
  }
  function yc(e, t) {
    Zr(2048, 8, e, t);
  }
  function Jy(e) {
    ke.flags |= 4;
    var t = ke.updateQueue;
    if (t === null)
      t = Xr(), ke.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function pg(e) {
    var t = pt().memoizedState;
    return Jy({ ref: t, nextImpl: e }), function() {
      if ((Ye & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function vg(e, t) {
    return Zr(4, 2, e, t);
  }
  function yg(e, t) {
    return Zr(4, 4, e, t);
  }
  function bg(e, t) {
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
  function xg(e, t, a) {
    a = a != null ? a.concat([e]) : null, Zr(4, 4, bg.bind(null, t, e), a);
  }
  function bc() {
  }
  function Sg(e, t) {
    var a = pt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && sc(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function _g(e, t) {
    var a = pt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && sc(t, l[1]))
      return l[0];
    if (l = e(), Ul) {
      Un(!0);
      try {
        e();
      } finally {
        Un(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function xc(e, t, a) {
    return a === void 0 || (Sa & 1073741824) !== 0 && ($e & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = wh(), ke.lanes |= e, Ja |= e, a);
  }
  function Ag(e, t, a, l) {
    return hn(a, t) ? a : Ya.current !== null ? (e = xc(e, a, l), hn(e, t) || (St = !0), e) : (Sa & 106) === 0 || (Sa & 1073741824) !== 0 && ($e & 261930) === 0 ? (St = !0, e.memoizedState = a) : (e = wh(), ke.lanes |= e, Ja |= e, t);
  }
  function Cg(e, t, a, l, s) {
    var u = ve.p;
    ve.p = u !== 0 && 8 > u ? u : 8;
    var p = fe.T, S = {};
    S.types = p !== null ? p.types : null, fe.T = S, Ac(e, !1, t, a);
    try {
      var k = s(), H = fe.S;
      if (H !== null && H(S, k), k !== null && typeof k == "object" && typeof k.then == "function") {
        var Y = Xy(
          k,
          l
        );
        xo(
          e,
          t,
          Y,
          xn(e)
        );
      } else
        xo(
          e,
          t,
          l,
          xn(e)
        );
    } catch (J) {
      xo(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: J },
        xn()
      );
    } finally {
      ve.p = u, p !== null && S.types !== null && (p.types = S.types), fe.T = p;
    }
  }
  function Wy() {
  }
  function Sc(e, t, a, l) {
    if (e.tag !== 5) throw Error(r(476));
    var s = Eg(e).queue;
    Cg(
      e,
      s,
      t,
      Ne,
      a === null ? Wy : function() {
        return Ng(e), a(l);
      }
    );
  }
  function Eg(e) {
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
        lastRenderedReducer: _a,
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
        lastRenderedReducer: _a,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Ng(e) {
    var t = Eg(e);
    t.next === null && (t = e.alternate.memoizedState), xo(
      e,
      t.next.queue,
      {},
      xn()
    );
  }
  function _c() {
    return Rt(wi);
  }
  function Tg() {
    return pt().memoizedState;
  }
  function Mg() {
    return pt().memoizedState;
  }
  function eb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = xn();
          e = Va(a);
          var l = Ga(t, e, a);
          l !== null && (un(l, t, a), go(l, t, a)), t = { cache: Qu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function tb(e, t, a) {
    var l = xn();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Jr(e) ? Dg(t, a) : (a = Iu(e, t, a, l), a !== null && (un(a, e, l), Og(a, t, l)));
  }
  function kg(e, t, a) {
    var l = xn();
    xo(e, t, a, l);
  }
  function xo(e, t, a, l) {
    var s = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Jr(e)) Dg(t, s);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var p = t.lastRenderedState, S = u(p, a);
          if (s.hasEagerState = !0, s.eagerState = S, hn(S, p))
            return kr(e, t, s, 0), at === null && Mr(), !1;
        } catch {
        } finally {
        }
      if (a = Iu(e, t, s, l), a !== null)
        return un(a, e, l), Og(a, t, l), !0;
    }
    return !1;
  }
  function Ac(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: gf(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Jr(e)) {
      if (t) throw Error(r(479));
    } else
      t = Iu(
        e,
        a,
        l,
        2
      ), t !== null && un(t, e, 2);
  }
  function Jr(e) {
    var t = e.alternate;
    return e === ke || t !== null && t === ke;
  }
  function Dg(e, t) {
    fi = Gr = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Og(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Ie(e, a);
    }
  }
  var Wr = {
    readContext: Rt,
    use: Fr,
    useCallback: mt,
    useContext: mt,
    useEffect: mt,
    useImperativeHandle: mt,
    useLayoutEffect: mt,
    useInsertionEffect: mt,
    useMemo: mt,
    useReducer: mt,
    useRef: mt,
    useState: mt,
    useDebugValue: mt,
    useDeferredValue: mt,
    useTransition: mt,
    useSyncExternalStore: mt,
    useId: mt,
    useHostTransitionStatus: mt,
    useFormState: mt,
    useActionState: mt,
    useOptimistic: mt,
    useMemoCache: mt,
    useCacheRefresh: mt,
    useEffectEvent: mt
  }, wg = {
    readContext: Rt,
    use: Fr,
    useCallback: function(e, t) {
      return Zt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Rt,
    useEffect: hg,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Qr(
        4194308,
        4,
        bg.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Qr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Qr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Zt();
      t = t === void 0 ? null : t;
      var l = e();
      if (Ul) {
        Un(!0);
        try {
          e();
        } finally {
          Un(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = Zt();
      if (a !== void 0) {
        var s = a(t);
        if (Ul) {
          Un(!0);
          try {
            a(t);
          } finally {
            Un(!1);
          }
        }
      } else s = t;
      return l.memoizedState = l.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, l.queue = e, e = e.dispatch = tb.bind(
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
      e = pc(e);
      var t = e.queue, a = kg.bind(null, ke, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: bc,
    useDeferredValue: function(e, t) {
      var a = Zt();
      return xc(a, e, t);
    },
    useTransition: function() {
      var e = pc(!1);
      return e = Cg.bind(
        null,
        ke,
        e.queue,
        !0,
        !1
      ), Zt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = ke, s = Zt();
      if (Oe) {
        if (a === void 0)
          throw Error(r(407));
        a = a();
      } else {
        if (a = t(), at === null)
          throw Error(r(349));
        ($e & 127) !== 0 || Wm(l, t, a);
      }
      s.memoizedState = a;
      var u = { value: a, getSnapshot: t };
      return s.queue = u, hg(tg.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, mi(
        9,
        { destroy: void 0 },
        eg.bind(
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
      var e = Zt(), t = at.identifierPrefix;
      if (Oe) {
        var a = Zn, l = Qn;
        a = (l & ~(1 << 32 - Yt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Yr++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Fy++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: _c,
    useFormState: cg,
    useActionState: cg,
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
      return t.queue = a, t = Ac.bind(
        null,
        ke,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: mc,
    useCacheRefresh: function() {
      return Zt().memoizedState = eb.bind(
        null,
        ke
      );
    },
    useEffectEvent: function(e) {
      var t = Zt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Ye & 2) !== 0)
          throw Error(r(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Rg = {
    readContext: Rt,
    use: Fr,
    useCallback: Sg,
    useContext: Rt,
    useEffect: yc,
    useImperativeHandle: xg,
    useInsertionEffect: vg,
    useLayoutEffect: yg,
    useMemo: _g,
    useReducer: Kr,
    useRef: gg,
    useState: function() {
      return Kr(_a);
    },
    useDebugValue: bc,
    useDeferredValue: function(e, t) {
      var a = pt();
      return Ag(
        a,
        We.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Kr(_a)[0], t = pt().memoizedState;
      return [
        typeof e == "boolean" ? e : bo(e),
        t
      ];
    },
    useSyncExternalStore: Jm,
    useId: Tg,
    useHostTransitionStatus: _c,
    useFormState: fg,
    useActionState: fg,
    useOptimistic: function(e, t) {
      var a = pt();
      return lg(a, We, e, t);
    },
    useMemoCache: mc,
    useCacheRefresh: Mg,
    useEffectEvent: pg
  }, nb = {
    readContext: Rt,
    use: Fr,
    useCallback: Sg,
    useContext: Rt,
    useEffect: yc,
    useImperativeHandle: xg,
    useInsertionEffect: vg,
    useLayoutEffect: yg,
    useMemo: _g,
    useReducer: hc,
    useRef: gg,
    useState: function() {
      return hc(_a);
    },
    useDebugValue: bc,
    useDeferredValue: function(e, t) {
      var a = pt();
      return We === null ? xc(a, e, t) : Ag(
        a,
        We.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = hc(_a)[0], t = pt().memoizedState;
      return [
        typeof e == "boolean" ? e : bo(e),
        t
      ];
    },
    useSyncExternalStore: Jm,
    useId: Tg,
    useHostTransitionStatus: _c,
    useFormState: mg,
    useActionState: mg,
    useOptimistic: function(e, t) {
      var a = pt();
      return We !== null ? lg(a, We, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: mc,
    useCacheRefresh: Mg,
    useEffectEvent: pg
  };
  function Cc(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : O({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var Ec = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = xn(), s = Va(l);
      s.payload = t, a != null && (s.callback = a), t = Ga(e, s, l), t !== null && (un(t, e, l), go(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = xn(), s = Va(l);
      s.tag = 1, s.payload = t, a != null && (s.callback = a), t = Ga(e, s, l), t !== null && (un(t, e, l), go(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = xn(), l = Va(a);
      l.tag = 2, t != null && (l.callback = t), t = Ga(e, l, a), t !== null && (un(t, e, a), go(t, e, a));
    }
  };
  function jg(e, t, a, l, s, u, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, p) : t.prototype && t.prototype.isPureReactComponent ? !io(a, l) || !io(s, u) : !0;
  }
  function Ug(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && Ec.enqueueReplaceState(t, t.state, null);
  }
  function zl(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = O({}, a));
      for (var s in e)
        a[s] === void 0 && (a[s] = e[s]);
    }
    return a;
  }
  function zg(e) {
    Tr(e);
  }
  function $g(e) {
    console.error(e);
  }
  function Lg(e) {
    Tr(e);
  }
  function es(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Bg(e, t, a) {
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
  function Nc(e, t, a) {
    return a = Va(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      es(e, t);
    }, a;
  }
  function Hg(e) {
    return e = Va(e), e.tag = 3, e;
  }
  function Ig(e, t, a, l) {
    var s = a.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = l.value;
      e.payload = function() {
        return s(u);
      }, e.callback = function() {
        Bg(t, a, l);
      };
    }
    var p = a.stateNode;
    p !== null && typeof p.componentDidCatch == "function" && (e.callback = function() {
      Bg(t, a, l), typeof s != "function" && (Wa === null ? Wa = /* @__PURE__ */ new Set([this]) : Wa.add(this));
      var S = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: S !== null ? S : ""
      });
    });
  }
  function ab(e, t, a, l, s) {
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
            return Ft === null ? Ss() : a.alternate === null && gt === 0 && (gt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = s, l === Hr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), ff(e, l, s)), !1;
          case 22:
            return a.flags |= 65536, l === Hr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), ff(e, l, s)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return ff(e, l, s), Ss(), !1;
    }
    if (Oe)
      return t = jt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, l !== Yu && (e = Error(r(422), { cause: l }), so(Tn(e, a)))) : (l !== Yu && (t = Error(r(423), {
        cause: l
      }), so(
        Tn(t, a)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, l = Tn(l, a), s = Nc(
        e.stateNode,
        l,
        s
      ), nc(e, s), gt !== 4 && (gt = 2)), !1;
    var u = Error(r(520), { cause: l });
    if (u = Tn(u, a), Mo === null ? Mo = [u] : Mo.push(u), gt !== 4 && (gt = 2), t === null) return !0;
    l = Tn(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = s & -s, a.lanes |= e, e = Nc(a.stateNode, l, e), nc(a, e), !1;
        case 1:
          if (t = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Wa === null || !Wa.has(u))))
            return a.flags |= 65536, s &= -s, a.lanes |= s, s = Hg(s), Ig(
              s,
              e,
              a,
              l
            ), nc(a, s), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Tc = Error(r(461)), St = !1;
  function Et(e, t, a, l) {
    t.child = e === null ? Gm(t, null, a, l) : jl(
      t,
      e.child,
      a,
      l
    );
  }
  function Pg(e, t, a, l, s) {
    a = a.render;
    var u = t.ref;
    if ("ref" in l) {
      var p = {};
      for (var S in l)
        S !== "ref" && (p[S] = l[S]);
    } else p = l;
    return kl(t), l = uc(
      e,
      t,
      a,
      p,
      u,
      s
    ), S = cc(), e !== null && !St ? (fc(e, t, s), Aa(e, t, s)) : (Oe && S && Rr(t), t.flags |= 1, Et(e, t, l, s), t.child);
  }
  function qg(e, t, a, l, s) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" && !Pu(u) && u.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = u, Vg(
        e,
        t,
        u,
        l,
        s
      )) : (e = Or(
        a.type,
        null,
        l,
        t,
        t.mode,
        s
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Uc(e, s)) {
      var p = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : io, a(p, l) && e.ref === t.ref)
        return Aa(e, t, s);
    }
    return t.flags |= 1, e = va(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Vg(e, t, a, l, s) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (io(u, l) && e.ref === t.ref)
        if (St = !1, t.pendingProps = l = u, Uc(e, s))
          (e.flags & 131072) !== 0 && (St = !0);
        else
          return t.lanes = e.lanes, Aa(e, t, s);
    }
    return Mc(
      e,
      t,
      a,
      l,
      s
    );
  }
  function Gg(e, t, a, l) {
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
        return Yg(
          e,
          t,
          u,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Lr(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? Fm(t, u) : lc(), Km(t);
      else
        return l = t.lanes = 536870912, Yg(
          e,
          t,
          u !== null ? u.baseLanes | a : a,
          a,
          l
        );
    } else
      u !== null ? (Lr(t, u.cachePool), Fm(t, u), Fa(), t.memoizedState = null) : (e !== null && Lr(t, null), lc(), Fa());
    return Et(e, t, s, a), t.child;
  }
  function So(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Yg(e, t, a, l, s) {
    var u = Ju();
    return u = u === null ? null : { parent: bt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, e !== null && Lr(t, null), lc(), Km(t), e !== null && Ml(e, t, l, !0), t.childLanes = s, null;
  }
  function ts(e, t) {
    return t = ns(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Xg(e, t, a) {
    return jl(t, e.child, null, a), e = ts(t, t.pendingProps), e.flags |= 2, pn(t), t.memoizedState = null, e;
  }
  function lb(e, t, a) {
    var l = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Oe) {
        if (l.mode === "hidden")
          return e = ts(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, So(null, e);
        if (oc(t), (e = lt) ? (e = bp(
          e,
          Dn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: La !== null ? { id: Qn, overflow: Zn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Dm(e), a.return = t, t.child = a, Mt = t, lt = null)) : e = null, e === null) throw Ha(t);
        return t.lanes = 536870912, null;
      }
      return ts(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var p = u.dehydrated;
      if (oc(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = Xg(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (St || Ml(e, t, a, !1), s = (a & e.childLanes) !== 0, St || s) {
        if (Ya.current === null) {
          if (l = at, l !== null && (p = je(l, a), p !== 0 && p !== u.retryLane))
            throw u.retryLane = p, Cl(e, p), un(l, e, p), Tc;
          Ss();
        }
        t = Xg(
          e,
          t,
          a
        );
      } else
        e = u.treeContext, lt = wn(p.nextSibling), Mt = t, Oe = !0, Ba = null, Dn = !1, e !== null && Rm(t, e), t = ts(t, l), t.flags |= 134221824;
      return t;
    }
    return e = va(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function gi(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Mc(e, t, a, l, s) {
    return kl(t), a = uc(
      e,
      t,
      a,
      l,
      void 0,
      s
    ), l = cc(), e !== null && !St ? (fc(e, t, s), Aa(e, t, s)) : (Oe && l && Rr(t), t.flags |= 1, Et(e, t, a, s), t.child);
  }
  function Fg(e, t, a, l, s, u) {
    return kl(t), t.updateQueue = null, a = Zm(
      t,
      l,
      a,
      s
    ), Qm(e), l = cc(), e !== null && !St ? (fc(e, t, u), Aa(e, t, u)) : (Oe && l && Rr(t), t.flags |= 1, Et(e, t, a, u), t.child);
  }
  function Kg(e, t, a, l, s) {
    if (kl(t), t.stateNode === null) {
      var u = li, p = a.contextType;
      typeof p == "object" && p !== null && (u = Rt(p)), u = new a(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ec, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, ec(t), p = a.contextType, u.context = typeof p == "object" && p !== null ? Rt(p) : li, u.state = t.memoizedState, p = a.getDerivedStateFromProps, typeof p == "function" && (Cc(
        t,
        a,
        p,
        l
      ), u.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (p = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), p !== u.state && Ec.enqueueReplaceState(u, u.state, null), po(t, l, u, s), ho(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var S = t.memoizedProps, k = zl(a, S);
      u.props = k;
      var H = u.context, Y = a.contextType;
      p = li, typeof Y == "object" && Y !== null && (p = Rt(Y));
      var J = a.getDerivedStateFromProps;
      Y = typeof J == "function" || typeof u.getSnapshotBeforeUpdate == "function", S = t.pendingProps !== S, Y || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (S || H !== p) && Ug(
        t,
        u,
        l,
        p
      ), qa = !1;
      var $ = t.memoizedState;
      u.state = $, po(t, l, u, s), ho(), H = t.memoizedState, S || $ !== H || qa ? (typeof J == "function" && (Cc(
        t,
        a,
        J,
        l
      ), H = t.memoizedState), (k = qa || jg(
        t,
        a,
        k,
        l,
        $,
        H,
        p
      )) ? (Y || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = H), u.props = l, u.state = H, u.context = p, l = k) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, tc(e, t), p = t.memoizedProps, Y = zl(a, p), u.props = Y, J = t.pendingProps, $ = u.context, H = a.contextType, k = li, typeof H == "object" && H !== null && (k = Rt(H)), S = a.getDerivedStateFromProps, (H = typeof S == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (p !== J || $ !== k) && Ug(
        t,
        u,
        l,
        k
      ), qa = !1, $ = t.memoizedState, u.state = $, po(t, l, u, s), ho();
      var q = t.memoizedState;
      p !== J || $ !== q || qa || e !== null && e.dependencies !== null && zr(e.dependencies) ? (typeof S == "function" && (Cc(
        t,
        a,
        S,
        l
      ), q = t.memoizedState), (Y = qa || jg(
        t,
        a,
        Y,
        l,
        $,
        q,
        k
      ) || e !== null && e.dependencies !== null && zr(e.dependencies)) ? (H || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, q, k), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        q,
        k
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && $ === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && $ === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = q), u.props = l, u.state = q, u.context = k, l = Y) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && $ === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && $ === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, gi(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = jl(
      t,
      e.child,
      null,
      s
    ), t.child = jl(
      t,
      null,
      a,
      s
    )) : Et(e, t, a, s), t.memoizedState = u.state, e = t.child) : e = Aa(
      e,
      t,
      s
    ), e;
  }
  function Qg(e, t, a, l) {
    return Nl(), t.flags |= 256, Et(e, t, a, l), t.child;
  }
  var kc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Dc(e) {
    return { baseLanes: e, cachePool: Bm() };
  }
  function Oc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= bn), e;
  }
  function Zg(e, t, a) {
    var l = t.pendingProps, s = !1, u = (t.flags & 128) !== 0, p;
    if ((p = u) || (p = e !== null && e.memoizedState === null ? !1 : (Ut.current & 2) !== 0), p && (s = !0, t.flags &= -129), p = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Oe) {
        if (s ? Xa(t) : Fa(), (e = lt) ? (e = bp(
          e,
          Dn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: La !== null ? { id: Qn, overflow: Zn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Dm(e), a.return = t, t.child = a, Mt = t, lt = null)) : e = null, e === null) throw Ha(t);
        return Of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, s ? (Fa(), s = t.mode, u = ns(
        { mode: "hidden", children: u },
        s
      ), l = El(
        l,
        s,
        a,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = Dc(a), l.childLanes = Oc(
        e,
        p,
        a
      ), t.memoizedState = kc, So(null, l)) : (Xa(t), wc(t, u));
    }
    var S = e.memoizedState;
    if (S !== null) {
      var k = S.dehydrated;
      if (k !== null)
        return ib(
          e,
          t,
          u,
          p,
          l,
          k,
          S,
          a
        );
    }
    return s ? (Fa(), s = l.fallback, u = t.mode, S = e.child, k = S.sibling, l = va(S, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = S.subtreeFlags & 1206910976, k !== null ? s = va(k, s) : (s = El(
      s,
      u,
      a,
      null
    ), s.flags |= 2), s.return = t, l.return = t, l.sibling = s, t.child = l, So(null, l), l = t.child, s = e.child.memoizedState, s === null ? s = Dc(a) : (u = s.cachePool, u !== null ? (S = bt._currentValue, u = u.parent !== S ? { parent: S, pool: S } : u) : u = Bm(), s = {
      baseLanes: s.baseLanes | a,
      cachePool: u
    }), l.memoizedState = s, l.childLanes = Oc(
      e,
      p,
      a
    ), t.memoizedState = kc, So(e.child, l)) : (Xa(t), a = e.child, e = a.sibling, a = va(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (p = t.deletions, p === null ? (t.deletions = [e], t.flags |= 16) : p.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function wc(e, t) {
    return t = ns(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function ns(e, t) {
    return e = ln(22, e, null, t), e.lanes = 0, e;
  }
  function as(e, t, a) {
    return jl(t, e.child, null, a), e = wc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function ib(e, t, a, l, s, u, p, S) {
    if (a)
      return t.flags & 256 ? (Xa(t), t.flags &= -257, as(
        e,
        t,
        S
      )) : t.memoizedState !== null ? (Fa(), t.child = e.child, t.flags |= 128, null) : (Fa(), u = s.fallback, p = t.mode, s = ns(
        { mode: "visible", children: s.children },
        p
      ), u = El(
        u,
        p,
        S,
        null
      ), u.flags |= 2, s.return = t, u.return = t, s.sibling = u, t.child = s, jl(t, e.child, null, S), s = t.child, s.memoizedState = Dc(S), s.childLanes = Oc(
        e,
        l,
        S
      ), t.memoizedState = kc, So(null, s));
    if (Xa(t), Of(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var k = l.dgst;
      return l = k, l !== "" && (s = Error(r(419)), s.stack = "", s.digest = l, so({ value: s, source: null, stack: null })), as(
        e,
        t,
        S
      );
    }
    if (St || Ml(e, t, S, !1), l = (S & e.childLanes) !== 0, St || l) {
      if (Ya.current !== null)
        return as(
          e,
          t,
          S
        );
      if (l = at, l !== null && (s = je(
        l,
        S
      ), s !== 0 && s !== p.retryLane))
        throw p.retryLane = s, Cl(e, s), un(l, e, s), Tc;
      return Df(u) || Ss(), as(
        e,
        t,
        S
      );
    }
    return Df(u) ? (t.flags |= 192, t.child = e.child, null) : (e = p.treeContext, lt = wn(u.nextSibling), Mt = t, Oe = !0, Ba = null, Dn = !1, e !== null && Rm(t, e), t = wc(
      t,
      s.children
    ), t.flags |= 134221824, t);
  }
  function Jg(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Ur(e.return, t, a);
  }
  function Wg(e) {
    for (var t = null; e !== null; ) {
      var a = e.alternate;
      a !== null && Vr(a) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function ls(e, t, a, l, s, u) {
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
  function Rc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function jc(e, t, a) {
    var l = t.pendingProps, s = l.revealOrder, u = l.tail;
    l = l.children;
    var p = Ut.current;
    if (t.flags & 128)
      return vo(t, p), null;
    var S = (p & 2) !== 0;
    if (S ? (p = p & 1 | 2, t.flags |= 128) : p &= 1, vo(t, p), s === "backwards" && e !== null ? (Rc(e), Et(e, t, l, a), Rc(e)) : Et(e, t, l, a), l = Oe ? ro : 0, !S && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Jg(e, a, t);
        else if (e.tag === 19)
          Jg(e, a, t);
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
        a = Wg(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null, Rc(t)), ls(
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
          if (e = s.alternate, e !== null && Vr(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = a, a = s, s = e;
        }
        ls(
          t,
          !0,
          a,
          null,
          u,
          l
        );
        break;
      case "together":
        ls(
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
        a = Wg(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null), ls(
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
  function eh(e, t, a) {
    var l = t.pendingProps;
    return Ia(t, t.type, l.value), Et(e, t, l.children, a), t.child;
  }
  function Aa(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Ja |= t.lanes, (a & t.childLanes) === 0)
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
      for (e = t.child, a = va(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = va(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Uc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && zr(e)));
  }
  function ob(e, t, a) {
    switch (t.tag) {
      case 3:
        sa(t, t.stateNode.containerInfo), Ia(t, bt, e.memoizedState.cache), Nl();
        break;
      case 27:
      case 5:
        nn(t);
        break;
      case 4:
        sa(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ia(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, oc(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Xa(t), t.flags |= 128, null;
          l = Ml(
            e,
            t,
            a,
            !1
          );
          var s = t.child.childLanes;
          return l || (a & s) !== 0 ? Zg(e, t, a) : (Xa(t), e = Aa(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        }
        Xa(t);
        break;
      case 19:
        if (t.flags & 128)
          return jc(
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
            return jc(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), vo(t, Ut.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Gg(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        Ia(t, bt, e.memoizedState.cache);
    }
    return Aa(e, t, a);
  }
  function th(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        St = !0;
      else {
        if (!Uc(e, a) && (t.flags & 128) === 0)
          return St = !1, ob(
            e,
            t,
            a
          );
        St = (e.flags & 131072) !== 0;
      }
    else
      St = !1, Oe && (t.flags & 1048576) !== 0 && wm(t, ro, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = wl(t.elementType), t.type = e, typeof e == "function")
            Pu(e) ? (l = zl(e, l), t.tag = 1, t = Kg(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = Mc(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === V) {
                t.tag = 11, t = Pg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === ie) {
                t.tag = 14, t = qg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === ee) {
                t.tag = 10, t.type = e, t = eh(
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
        return Mc(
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
        ), Kg(
          e,
          t,
          l,
          s,
          a
        );
      case 3:
        e: {
          if (sa(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          s = u.element, tc(e, t), po(t, l, null, a);
          var p = t.memoizedState;
          if (l = p.cache, Ia(t, bt, l), l !== u.cache && Ku(
            t,
            [bt],
            a,
            !0
          ), ho(), l = p.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: p.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Qg(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== s) {
              s = Tn(
                Error(r(424)),
                t
              ), so(s), t = Qg(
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
              for (lt = wn(e.firstChild), Mt = t, Oe = !0, Ba = null, Dn = !0, a = Gm(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (Nl(), l === s) {
              t = Aa(
                e,
                t,
                a
              );
              break e;
            }
            Et(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return gi(e, t), e === null ? (a = Np(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Oe || (t.stateNode = ip(
          t.type,
          t.pendingProps,
          Kt.current,
          t
        )) : t.memoizedState = Np(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return nn(t), e === null && Oe && (l = t.stateNode = _p(
          t.type,
          t.pendingProps,
          Kt.current
        ), Mt = t, Dn = !0, s = lt, nl(t.type) ? (wf = s, lt = wn(l.firstChild)) : lt = s), Et(
          e,
          t,
          t.pendingProps.children,
          a
        ), gi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Oe && ((s = l = lt) && (l = ex(
          l,
          t.type,
          t.pendingProps,
          Dn
        ), l !== null ? (t.stateNode = l, Mt = t, lt = wn(l.firstChild), Dn = !1, s = !0) : s = !1), s || Ha(t)), nn(t), s = t.type, u = t.pendingProps, p = e !== null ? e.memoizedProps : null, l = u.children, Af(s, u) ? l = null : p !== null && Af(s, p) && (t.flags |= 32), t.memoizedState !== null && (s = uc(
          e,
          t,
          Ky,
          null,
          null,
          a
        ), wi._currentValue = s), gi(e, t), Et(e, t, l, a), t.child;
      case 6:
        return e === null && Oe && ((e = a = lt) && (a = tx(
          a,
          t.pendingProps,
          Dn
        ), a !== null ? (t.stateNode = a, Mt = t, lt = null, e = !0) : e = !1), e || Ha(t)), null;
      case 13:
        return Zg(e, t, a);
      case 4:
        return sa(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = jl(
          t,
          null,
          l,
          a
        ) : Et(e, t, l, a), t.child;
      case 11:
        return Pg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return l = t.pendingProps, gi(e, t), Et(e, t, l, a), t.child;
      case 8:
        return Et(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Et(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return eh(e, t, a);
      case 9:
        return s = t.type._context, l = t.pendingProps.children, kl(t), s = Rt(s), l = l(s), t.flags |= 1, Et(e, t, l, a), t.child;
      case 14:
        return qg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Vg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return jc(e, t, a);
      case 31:
        return lb(e, t, a);
      case 22:
        return Gg(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return kl(t), l = Rt(bt), e === null ? (s = Ju(), s === null && (s = at, u = Qu(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= a), s = u), t.memoizedState = { parent: l, cache: s }, ec(t), Ia(t, bt, s)) : ((e.lanes & a) !== 0 && (tc(e, t), po(t, null, null, a), ho()), s = e.memoizedState, u = t.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), Ia(t, bt, l)) : (l = u.cache, Ia(t, bt, l), l !== s.cache && Ku(
          t,
          [bt],
          a,
          !0
        ))), Et(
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Oe && Rr(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : gi(e, t), Et(e, t, l.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Ca(e) {
    e.flags |= 4;
  }
  function zc(e, t, a, l, s) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = a === null ? Dp(t, l) : Dp(t, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), u) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (zh()) e.flags |= 8192;
        else
          throw Rl = Hr, Wu;
    } else e.flags &= -16777217;
  }
  function nh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Op(t))
      if (zh()) e.flags |= 8192;
      else
        throw Rl = Hr, Wu;
  }
  function is(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? L() : 536870912, e.lanes |= t, bi |= t);
  }
  function _o(e, t) {
    if (!Oe)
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
  function it(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags & 1206910976, l |= s.flags & 1206910976, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags, l |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function rb(e, t, a) {
    var l = t.pendingProps;
    switch (Gu(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return it(t), null;
      case 1:
        return it(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), xa(bt), Ce(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (ri(t) ? Ca(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Xu())), it(t), null;
      case 26:
        var s = t.type, u = t.memoizedState;
        return e === null ? (Ca(t), u !== null ? (it(t), nh(t, u)) : (it(t), zc(
          t,
          s,
          null,
          l,
          a
        ))) : u ? u !== e.memoizedState ? (Ca(t), it(t), nh(t, u)) : (it(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Ca(t), it(t), zc(
          t,
          s,
          e,
          l,
          a
        )), null;
      case 27:
        if (_e(t), a = Kt.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Ca(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return it(t), t.subtreeFlags &= -33554433, null;
          }
          e = yt.current, ri(t) ? jm(t) : (e = _p(s, l, a), t.stateNode = e, Ca(t));
        }
        return it(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (_e(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Ca(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return it(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = yt.current, ri(t))
            jm(t);
          else {
            var p = Ro(
              Kt.current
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
            u[ht] = t, u[Xt] = l;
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
            l && Ca(t);
          }
        }
        return it(t), t.subtreeFlags &= -33554433, zc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && Ca(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Kt.current, ri(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, s = Mt, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            e[ht] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || tp(e.nodeValue, a)), e || Ha(t, !0);
          } else
            e = Ro(e).createTextNode(
              l
            ), e[ht] = t, t.stateNode = e;
        }
        return it(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = ri(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[ht] = t;
            } else
              Nl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            it(t), e = !1;
          } else
            a = Xu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (pn(t), t) : (pn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return it(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = ri(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(r(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(r(317));
              s[ht] = t;
            } else
              Nl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            it(t), s = !1;
          } else
            s = Xu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (pn(t), t) : (pn(t), null);
        }
        return pn(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== s && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), is(t, t.updateQueue), it(t), null);
      case 4:
        return Ce(), e === null && yf(t.stateNode.containerInfo), t.flags |= 67108864, it(t), null;
      case 10:
        return xa(t.type), it(t), null;
      case 19:
        if (rc(t), l = t.memoizedState, l === null) return it(t), null;
        if (s = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (s) _o(l, !1);
          else {
            if (gt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Vr(e), u !== null) {
                  for (t.flags |= 128, _o(l, !1), e = u.updateQueue, t.updateQueue = e, is(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    km(a, e), a = a.sibling;
                  return vo(
                    t,
                    Ut.current & 1 | 2
                  ), Oe && ya(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Vt() > vs && (t.flags |= 128, s = !0, _o(l, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = Vr(u), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, is(t, e), _o(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !Oe)
                return it(t), null;
            } else
              2 * Vt() - l.renderingStartTime > vs && a !== 536870912 && (t.flags |= 128, s = !0, _o(l, !1), t.lanes = 4194304);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Vt(), e.sibling = null, u = Ut.current, u = s ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || Oe ? vo(t, u) : (a = u, Te(jt, t), Te(Ut, a), Ft === null && (Ft = t)), Oe && ya(t, l.treeForkCount), e;
        }
        return it(t), null;
      case 22:
      case 23:
        return pn(t), ic(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (it(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : it(t), a = t.updateQueue, a !== null && is(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && He(Ol), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), xa(bt), it(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, it(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function sb(e, t) {
    switch (Gu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return xa(bt), Ce(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return _e(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (pn(t), t.alternate === null)
            throw Error(r(340));
          Nl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (pn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Nl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return rc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ce(), null;
      case 10:
        return xa(t.type), null;
      case 22:
      case 23:
        return pn(t), ic(), e !== null && He(Ol), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return xa(bt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ah(e, t) {
    switch (Gu(t), t.tag) {
      case 3:
        xa(bt), Ce();
        break;
      case 26:
      case 27:
      case 5:
        _e(t);
        break;
      case 4:
        Ce();
        break;
      case 31:
        t.memoizedState !== null && pn(t);
        break;
      case 13:
        pn(t);
        break;
      case 19:
        rc(t);
        break;
      case 10:
        xa(t.type);
        break;
      case 22:
      case 23:
        pn(t), ic(), e !== null && He(Ol);
        break;
      case 24:
        xa(bt);
    }
  }
  function Ao(e, t) {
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
    } catch (S) {
      Ze(t, t.return, S);
    }
  }
  function Ka(e, t, a) {
    try {
      var l = t.updateQueue, s = l !== null ? l.lastEffect : null;
      if (s !== null) {
        var u = s.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var p = l.inst, S = p.destroy;
            if (S !== void 0) {
              p.destroy = void 0, s = t;
              var k = a, H = S;
              try {
                H();
              } catch (Y) {
                Ze(
                  s,
                  k,
                  Y
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (Y) {
      Ze(t, t.return, Y);
    }
  }
  function lh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Xm(t, a);
      } catch (l) {
        Ze(e, e.return, l);
      }
    }
  }
  function ih(e, t, a) {
    a.props = zl(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Ze(e, t, l);
    }
  }
  function Jn(e, t) {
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
            var s = e.stateNode, u = ha(e.memoizedProps, s);
            (s.ref === null || s.ref.name !== u) && (s.ref = dp(u)), l = s.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var p = new Sn(e);
              y(
                e.child,
                !1,
                Jb,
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
    } catch (S) {
      Ze(e, t, S);
    }
  }
  function zt(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (s) {
          Ze(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (s) {
          Ze(e, t, s);
        }
      else a.current = null;
  }
  function os(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        yp(
          e.stateNode,
          t[a]
        );
  }
  function oh(e) {
    for (var t = e.return; t !== null && (Lc(t) && yp(e.stateNode, t.stateNode), !$c(t)); )
      t = t.return;
  }
  function Co(e) {
    for (var t = e.return; t !== null && (Lc(t) && Wb(e.stateNode, t.stateNode), !$c(t)); )
      t = t.return;
  }
  function $c(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Lc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Bc(e) {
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
      Ze(e, e.return, s);
    }
  }
  function Hc(e, t, a) {
    try {
      var l = e.stateNode;
      jb(l, e.type, a, t), l[Xt] = t;
    } catch (s) {
      Ze(e, e.return, s);
    }
  }
  function rh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && nl(e.type) || e.tag === 4;
  }
  function Ic(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || rh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && nl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Pc(e, t, a, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(s, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(s), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Kn)), os(e, l), qe = !0;
    else if (s !== 4 && (s === 27 && (os(e, l), l = null, nl(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null))
      for (Pc(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        Pc(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function rs(e, t, a, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? a.insertBefore(s, t) : a.appendChild(s), os(e, l), qe = !0;
    else if (s !== 4 && (s === 27 && (os(e, l), l = null, nl(e.type) && (a = e.stateNode)), e = e.child, e !== null))
      for (rs(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        rs(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function sh(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      $t(t, l, a), t[ht] = e, t[Xt] = a;
    } catch (u) {
      Ze(e, e.return, u);
    }
  }
  var ss = !1, vn = null;
  function uh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ss = !0);
  }
  var Wn = null;
  function ch() {
    var e = Wn;
    return Wn = null, e;
  }
  var on = 0;
  function hi(e, t, a, l, s) {
    return on = 0, fh(
      e.child,
      t,
      a,
      l,
      s
    );
  }
  function fh(e, t, a, l, s) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (l !== null) {
          var S = Nf(p);
          l.push(S), S.view && (u = !0);
        } else
          u || Nf(p).view && (u = !0);
        ss = !0, cp(
          p,
          on === 0 ? t : t + "_" + on,
          a
        ), on++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s || fh(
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
  function ea(e, t) {
    for (; e !== null; )
      e.tag === 5 ? fp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || ea(
        e.child,
        t
      )), e = e.sibling;
  }
  function us(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (us(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var a = t.name;
          t = pa(t.default, t.share), t !== "none" && (hi(
            e,
            a,
            t,
            null,
            !1
          ) || ea(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function qc(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, l = e.memoizedProps, s = ha(l, a), u = pa(
        l.default,
        a.paired ? l.share : l.enter
      );
      u !== "none" ? hi(e, s, u, null, !1) ? (us(e), a.paired || t || Ai(e, l.onEnter)) : ea(e.child, !1) : us(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        qc(e, t), e = e.sibling;
    else us(e);
  }
  function Vc(e) {
    if (vn !== null && vn.size !== 0) {
      var t = vn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var a = e.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var s = t.get(l);
                if (s !== void 0) {
                  var u = pa(
                    a.default,
                    a.share
                  );
                  if (u !== "none" && (hi(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, s.paired = u, u.paired = s, Ai(e, a.onShare)) : ea(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            Vc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Gc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = ha(t, e.stateNode), l = vn !== null ? vn.get(a) : void 0, s = pa(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      s !== "none" && (hi(e, a, s, null, !1) ? l !== void 0 ? (s = e.stateNode, l.paired = s, s.paired = l, vn.delete(a), Ai(e, t.onShare)) : Ai(e, t.onExit) : ea(e.child, !1)), vn !== null && Vc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Gc(e), e = e.sibling;
    else
      vn !== null && Vc(e);
  }
  function dh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = ha(t, e.stateNode);
        t = pa(t.default, t.update), e.flags &= -5, t !== "none" && hi(
          e,
          a,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && dh(e);
      e = e.sibling;
    }
  }
  function Yc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, ea(e.child, !1));
          }
          Yc(e);
        }
        e = e.sibling;
      }
  }
  function cs(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, ea(e.child, !1), Yc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        cs(e), e = e.sibling;
    else Yc(e);
  }
  function mh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? ea(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && mh(e), e = e.sibling;
  }
  function Xc(e, t, a, l, s, u, p) {
    for (var S = !1; t !== null; ) {
      if (t.tag === 5) {
        var k = t.stateNode;
        if (u !== null && on < u.length) {
          var H = u[on], Y = Nf(k);
          (H.view || Y.view) && (S = !0);
          var J;
          if (J = (e.flags & 4) === 0)
            if (Y.clip) J = !0;
            else {
              J = H.rect;
              var $ = Y.rect;
              J = J.y !== $.y || J.x !== $.x || J.height !== $.height || J.width !== $.width;
            }
          J && (e.flags |= 4), Y.abs ? Y = !H.abs : (H = H.rect, Y = Y.rect, Y = H.height !== Y.height || H.width !== Y.width), Y && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && cp(
          k,
          on === 0 ? a : a + "_" + on,
          s
        ), S && (e.flags & 4) !== 0 || (Wn === null && (Wn = []), Wn.push(
          k,
          on === 0 ? l : l + "_" + on,
          t.memoizedProps
        )), on++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && p ? e.flags |= t.flags & 32 : Xc(
        e,
        t.child,
        a,
        l,
        s,
        u,
        p
      ) && (S = !0));
      t = t.sibling;
    }
    return S;
  }
  function gh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, l = e.stateNode, s = ha(a, l), u = pa(a.default, a.update), p;
        p = e.memoizedState, e.memoizedState = null, l = e;
        var S = e.child;
        on = 0, s = Xc(
          l,
          S,
          s,
          s,
          u,
          p,
          !1
        ), (e.flags & 4) !== 0 && s && Ai(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && gh(e);
      e = e.sibling;
    }
  }
  var kt = !1, Ke = !1, ta = !1, Fc = !1, hh = typeof WeakSet == "function" ? WeakSet : Set, Dt = null, na = !1, Eo = !1, fs = !1, Kc = !1;
  function ub(e, t, a) {
    if (e = e.containerInfo, Sf = Ri, e = bm(e), Uu(e)) {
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
            var S = 0, k = -1, H = -1, Y = 0, J = 0, $ = e, q = null;
            t: for (; ; ) {
              for (var me; $ !== l || u !== 0 && $.nodeType !== 3 || (k = S + u), $ !== p || s !== 0 && $.nodeType !== 3 || (H = S + s), $.nodeType === 3 && (S += $.nodeValue.length), (me = $.firstChild) !== null; )
                q = $, $ = me;
              for (; ; ) {
                if ($ === e) break t;
                if (q === l && ++Y === u && (k = S), q === p && ++J === s && (H = S), (me = $.nextSibling) !== null) break;
                $ = q, q = $.parentNode;
              }
              $ = me;
            }
            l = k === -1 || H === -1 ? null : { start: k, end: H };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (_f = { focusedElem: e, selectionRange: l }, Ri = !1, a = (a & 335544064) === a, Dt = t, t = a ? 9270 : 1024; Dt !== null; ) {
      if (e = Dt, a && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          a && Gc(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && uh(e), ds(a);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && Gc(l), ds(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && uh(e), ds(a);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, Dt = l) : (a && dh(e), ds(a));
      }
    }
    vn = null;
  }
  function ds(e) {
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
            } catch (S) {
              Ze(t, t.return, S);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
              kf(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  kf(l);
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
          a && l !== null && (a = ha(
            l.memoizedProps,
            l.stateNode
          ), s = t.memoizedProps, s = pa(s.default, s.update), s !== "none" && hi(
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
  function ph(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        aa(e, a), l & 4 && Ao(5, a);
        break;
      case 1:
        if (aa(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (p) {
              Ze(a, a.return, p);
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
              Ze(
                a,
                a.return,
                p
              );
            }
          }
        l & 64 && lh(a), l & 512 && Jn(a, a.return);
        break;
      case 3:
        if (aa(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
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
            Xm(e, t);
          } catch (p) {
            Ze(a, a.return, p);
          }
        }
        break;
      case 27:
        t === null && l & 4 && sh(a);
      case 26:
      case 5:
        aa(e, a), t === null && l & 4 && Bc(a), l & 512 && Jn(a, a.return);
        break;
      case 12:
        aa(e, a);
        break;
      case 31:
        aa(e, a), l & 4 && xh(e, a);
        break;
      case 13:
        aa(e, a), l & 4 && Sh(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Sb.bind(
          null,
          a
        ), nx(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || kt, !l) {
          var u = t !== null && t.memoizedState !== null || Ke;
          t = kt, s = Ke, kt = l, (Ke = u) && !s ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Hn(
            e,
            a,
            l
          )) : aa(e, a), kt = t, Ke = s;
        }
        break;
      case 30:
        aa(e, a), l & 512 && Jn(a, a.return);
        break;
      case 7:
        l & 512 && Jn(a, a.return);
      default:
        aa(e, a);
    }
  }
  function Qc(e, t) {
    for (e = e.child; e !== null; )
      vh(e, t), e = e.sibling;
  }
  function vh(e, t) {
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
          Ze(e, e.return, k);
        }
        Zc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, qe = !0;
        } catch (k) {
          Ze(e, e.return, k);
        }
        break;
      case 18:
        try {
          var S = e.stateNode;
          t ? up(S, !0) : up(e.stateNode, !1);
        } catch (k) {
          Ze(e, e.return, k);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Qc(e, t);
        break;
      default:
        Qc(e, t);
    }
  }
  function Zc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, l = t;
          switch (a.tag) {
            case 4:
              vh(a, l);
              break e;
            case 22:
              a.memoizedState === null && Zc(a, l);
              break e;
            default:
              Zc(a, l);
          }
        }
        e = e.sibling;
      }
  }
  function yh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, yh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && xl(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var ut = null, rn = !1;
  function Ln(e, t, a) {
    for (a = a.child; a !== null; )
      bh(e, t, a), a = a.sibling;
  }
  function bh(e, t, a) {
    if (Gt && typeof Gt.onCommitFiberUnmount == "function")
      try {
        Gt.onCommitFiberUnmount(An, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Ke || zt(a, t), Ln(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !Ke && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Ke || zt(a, t), Co(a);
        var l = ut, s = rn;
        nl(a.type) && (ut = a.stateNode, rn = !1), Ln(
          e,
          t,
          a
        ), Ap(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), ut = l, rn = s;
        break;
      case 5:
        Ke || zt(a, t), Co(a);
      case 6:
        if (a.tag === 6 && Co(a), l = ut, s = rn, ut = null, Ln(
          e,
          t,
          a
        ), ut = l, rn = s, ut !== null)
          if (rn)
            try {
              (ut.nodeType === 9 ? ut.body : ut.nodeName === "HTML" ? ut.ownerDocument.body : ut).removeChild(a.stateNode), qe = !0;
            } catch (u) {
              Ze(
                a,
                t,
                u
              );
            }
          else
            try {
              ut.removeChild(a.stateNode), qe = !0;
            } catch (u) {
              Ze(
                a,
                t,
                u
              );
            }
        break;
      case 18:
        ut !== null && (rn ? (e = ut, sp(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), ji(e)) : sp(ut, a.stateNode));
        break;
      case 4:
        l = ut, s = rn, ut = a.stateNode.containerInfo, rn = !0, Ln(
          e,
          t,
          a
        ), ut = l, rn = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ka(2, a, t), Ke || Ka(4, a, t), Ln(
          e,
          t,
          a
        );
        break;
      case 1:
        Ke || (zt(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && ih(
          a,
          t,
          l
        )), Ln(
          e,
          t,
          a
        );
        break;
      case 21:
        Ln(
          e,
          t,
          a
        );
        break;
      case 22:
        Ke = (l = Ke) || a.memoizedState !== null, Ln(
          e,
          t,
          a
        ), Ke = l;
        break;
      case 30:
        zt(a, t), Ln(
          e,
          t,
          a
        );
        break;
      case 7:
        Ke || zt(a, t), Ln(
          e,
          t,
          a
        );
        break;
      default:
        Ln(
          e,
          t,
          a
        );
    }
  }
  function xh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ji(e);
      } catch (a) {
        Ze(t, t.return, a);
      }
    }
  }
  function Sh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ji(e);
      } catch (a) {
        Ze(t, t.return, a);
      }
  }
  function cb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new hh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new hh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function ms(e, t) {
    var a = cb(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var s = _b.bind(null, e, l);
        l.then(s, s);
      }
    });
  }
  function Jt(e, t, a) {
    var l = t.deletions;
    if (l !== null)
      for (var s = 0; s < l.length; s++) {
        var u = l[s], p = e, S = t, k = S;
        e: for (; k !== null; ) {
          switch (k.tag) {
            case 27:
              if (nl(k.type)) {
                ut = k.stateNode, rn = !1;
                break e;
              }
              break;
            case 5:
              ut = k.stateNode, rn = !1;
              break e;
            case 3:
            case 4:
              ut = k.stateNode.containerInfo, rn = !0;
              break e;
          }
          k = k.return;
        }
        if (ut === null) throw Error(r(160));
        bh(p, S, u), ut = null, rn = !1, p = u.alternate, p !== null && (p.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        _h(t, e, a), t = t.sibling;
  }
  var Bn = null;
  function _h(e, t, a) {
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
        Jt(t, e, a), Wt(e), s & 4 && (Ka(3, e, e.return), Ao(3, e), Ka(5, e, e.return));
        break;
      case 1:
        Jt(t, e, a), Wt(e), s & 512 && (Ke || l === null || zt(l, l.return)), s & 64 && kt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (u = Bn, Jt(t, e, a), Wt(e), s & 512 && (Ke || l === null || zt(l, l.return)), s & 4)
          if (s = l !== null ? l.memoizedState : null, a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null)
                if (kt)
                  e.stateNode = ip(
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
                        l = s.getElementsByTagName("title")[0], (!l || l[Fn] || l[ht] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = s.createElement(t), s.head.insertBefore(
                          l,
                          s.querySelector("head > title")
                        )), $t(l, t, a), l[ht] = e, Tt(l), t = l;
                        break e;
                      case "link":
                        if (u = kp(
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
                        if (u = kp(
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
                    l[ht] = e, Tt(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                kt || zf(u, e.type, e.stateNode);
            else
              e.stateNode = Mp(
                u,
                a,
                e.memoizedProps
              );
          else
            s !== a ? (s === null ? (t = l.stateNode, t === null || Ke || t.parentNode.removeChild(t)) : s.count--, a === null ? kt || zf(u, e.type, e.stateNode) : Mp(u, a, e.memoizedProps)) : a === null && e.stateNode !== null && Hc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Jt(t, e, a), Wt(e), s & 512 && (Ke || l === null || zt(l, l.return)), l !== null && s & 4 && Hc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = ta, ta = !1, Jt(t, e, a), ta = u, Wt(e), s & 512 && (Ke || l === null || zt(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Zl(t, ""), qe = !0;
          } catch (Y) {
            Ze(e, e.return, Y);
          }
        }
        s & 4 && e.stateNode != null && (t = e.memoizedProps, Hc(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), s & 1024 && (Fc = !0);
        break;
      case 6:
        if (Jt(t, e, a), Wt(e), s & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, qe = !0;
          } catch (Y) {
            Ze(e, e.return, Y);
          }
        }
        break;
      case 3:
        if (qe = !1, Ms = null, u = Bn, Bn = jo(t.containerInfo), Jt(t, e, a), Bn = u, Wt(e), s & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            ji(t.containerInfo);
          } catch (Y) {
            Ze(e, e.return, Y);
          }
        Fc && (Fc = !1, Ah(e)), qe = !1;
        break;
      case 4:
        s = ta, ta = kt, l = qd(), u = Bn, Bn = jo(
          e.stateNode.containerInfo
        ), Jt(t, e, a), Wt(e), Bn = u, qe && Eo && (fs = !0), qe = l, ta = s;
        break;
      case 12:
        Jt(t, e, a), Wt(e);
        break;
      case 31:
        Jt(t, e, a), Wt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ms(e, t)));
        break;
      case 13:
        Jt(t, e, a), Wt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (ps = Vt()), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ms(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, p = l !== null && l.memoizedState !== null;
        var S = kt, k = Ke, H = ta;
        kt = S || u, ta = H || u, Ke = k || p, Jt(t, e, a), Ke = k, ta = H, kt = S, Wt(e), s & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || p || kt || Ke || (t = p || Ke, a = kt, l = Ke, kt = u || kt, Ke = t, Qa(e, 2), kt = a, Ke = l), !u && ta || Qc(e, u)), s & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, ms(e, a))));
        break;
      case 19:
        Jt(t, e, a), Wt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ms(e, t)));
        break;
      case 30:
        s & 512 && (Ke || l === null || zt(l, l.return)), s = qd(), u = Eo, p = (a & 335544064) === a, S = e.memoizedProps, Eo = p && pa(
          S.default,
          S.update
        ) !== "none", Jt(t, e, a), Wt(e), p && l !== null && qe && (e.flags |= 4), Eo = u, qe = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (Ke || l === null || zt(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Jt(t, e, a), Wt(e);
    }
  }
  function Wt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (rh(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var s = e.return; s !== null; ) {
          if (Lc(s)) {
            var u = s.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if ($c(s)) break;
          s = s.return;
        }
        var p = l;
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var S = a.stateNode, k = Ic(e);
            rs(
              e,
              k,
              S,
              p
            );
            break;
          case 5:
            var H = a.stateNode;
            a.flags & 32 && (Zl(H, ""), a.flags &= -33);
            var Y = Ic(e);
            rs(
              e,
              Y,
              H,
              p
            );
            break;
          case 3:
          case 4:
            var J = a.stateNode.containerInfo, $ = Ic(e);
            Pc(
              e,
              $,
              J,
              p
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (q) {
        Ze(e, e.return, q);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ah(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Ah(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ri = !0, t.reset(), Ri = !1), e = e.sibling;
      }
  }
  function pi(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Ch(t, e), t = t.sibling;
    else gh(t);
  }
  function Ch(e, t) {
    var a = e.alternate;
    if (a === null) qc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Kc = na = !1, ch(), pi(t, e), !na && !fs) {
            if (e = Wn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                a = e[l];
                var s = e[l + 1];
                fp(a, e[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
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
            )), Kc = !0;
          }
          Wn = null;
          break;
        case 5:
          pi(t, e);
          break;
        case 4:
          l = na, na = !1, pi(t, e), na && (fs = !0), na = l;
          break;
        case 22:
          e.memoizedState === null && (a.memoizedState !== null ? qc(e, !1) : pi(t, e));
          break;
        case 30:
          l = na, s = ch(), na = !1, pi(t, e), na && (e.flags |= 4);
          var u = e.memoizedProps, p = e.stateNode;
          t = ha(u, p), p = ha(a.memoizedProps, p);
          var S = pa(u.default, u.update);
          S === "none" ? t = !1 : (u = a.memoizedState, a.memoizedState = null, a = e.child, on = 0, t = Xc(
            e,
            a,
            t,
            p,
            S,
            u,
            !0
          ), on !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ai(
            e,
            e.memoizedProps.onUpdate
          ), Wn = s) : s !== null && (s.push.apply(s, Wn), Wn = s), na = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          pi(t, e);
      }
  }
  function aa(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ph(e, t.alternate, t), t = t.sibling;
  }
  function Qa(e, t) {
    for (e = e.child; e !== null; ) {
      var a = e, l = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ka(4, a, a.return), Qa(
            a,
            l
          );
          break;
        case 1:
          zt(a, a.return);
          var s = a.stateNode;
          typeof s.componentWillUnmount == "function" && ih(
            a,
            a.return,
            s
          ), Qa(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && Ap(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          zt(a, a.return), a.tag !== 5 && a.tag !== 27 || Co(a), Qa(
            a,
            l
          );
          break;
        case 6:
          Co(a);
          break;
        case 26:
          zt(a, a.return), s = a.stateNode, a.memoizedState !== null || s === null || Ke || s.parentNode.removeChild(s), Qa(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && Qa(
            a,
            l
          );
          break;
        case 30:
          zt(a, a.return), Qa(
            a,
            l
          );
          break;
        case 7:
          zt(a, a.return);
        default:
          Qa(
            a,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Hn(e, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var l = t.alternate, s = e, u = t, p = u.flags, S = (a & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Hn(
            s,
            u,
            a
          ), Ao(4, u);
          break;
        case 1:
          if (Hn(
            s,
            u,
            a
          ), l = u, s = l.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (Y) {
              Ze(l, l.return, Y);
            }
          if (l = u, s = l.updateQueue, s !== null) {
            var k = l.stateNode;
            try {
              var H = s.shared.hiddenCallbacks;
              if (H !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < H.length; s++)
                  Ym(H[s], k);
            } catch (Y) {
              Ze(l, l.return, Y);
            }
          }
          S && p & 64 && lh(u), Jn(u, u.return);
          break;
        case 27:
          (a & 2) !== 0 && sh(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || oh(u), Hn(
            s,
            u,
            a
          ), S && l === null && p & 4 && Bc(u), Jn(u, u.return);
          break;
        case 6:
          oh(u);
          break;
        case 26:
          k = u.stateNode, u.memoizedState !== null || k === null || kt || zf(
            jo(k.ownerDocument),
            u.type,
            k
          ), Hn(
            s,
            u,
            a
          ), S && l === null && p & 4 && Bc(u), Jn(u, u.return);
          break;
        case 12:
          Hn(
            s,
            u,
            a
          );
          break;
        case 31:
          Hn(
            s,
            u,
            a
          ), S && p & 4 && xh(s, u);
          break;
        case 13:
          Hn(
            s,
            u,
            a
          ), S && p & 4 && Sh(s, u);
          break;
        case 22:
          u.memoizedState === null && Hn(
            s,
            u,
            a
          ), Jn(u, u.return);
          break;
        case 30:
          Hn(
            s,
            u,
            a
          ), Jn(u, u.return);
          break;
        case 7:
          Jn(u, u.return);
        default:
          Hn(
            s,
            u,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Jc(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && uo(a));
  }
  function Wc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && uo(e));
  }
  function On(e, t, a, l) {
    var s = (a & 335544064) === a;
    if (t.subtreeFlags & (s ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Eh(
          e,
          t,
          a,
          l
        ), t = t.sibling;
    else s && mh(t);
  }
  function Eh(e, t, a, l) {
    var s = (a & 335544064) === a;
    s && t.alternate === null && t.return !== null && t.return.alternate !== null && cs(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        On(
          e,
          t,
          a,
          l
        ), u & 2048 && Ao(9, t);
        break;
      case 1:
        On(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        On(
          e,
          t,
          a,
          l
        ), s && Kc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && uo(u)));
        break;
      case 12:
        if (u & 2048) {
          On(
            e,
            t,
            a,
            l
          ), u = t.stateNode;
          try {
            var p = t.memoizedProps, S = p.id, k = p.onPostCommit;
            typeof k == "function" && k(
              S,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (H) {
            Ze(t, t.return, H);
          }
        } else
          On(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        On(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        On(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        p = t.stateNode, S = t.alternate, t.memoizedState !== null ? (s && S !== null && S.memoizedState === null && cs(S), p._visibility & 2 ? On(
          e,
          t,
          a,
          l
        ) : No(
          e,
          t
        )) : (s && S !== null && S.memoizedState !== null && cs(t), p._visibility & 2 ? On(
          e,
          t,
          a,
          l
        ) : (p._visibility |= 2, vi(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Jc(S, t);
        break;
      case 24:
        On(
          e,
          t,
          a,
          l
        ), u & 2048 && Wc(t.alternate, t);
        break;
      case 30:
        s && (u = t.alternate, u !== null && (ea(u.child, !0), ea(t.child, !0))), On(
          e,
          t,
          a,
          l
        );
        break;
      default:
        On(
          e,
          t,
          a,
          l
        );
    }
  }
  function vi(e, t, a, l, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, p = t, S = a, k = l, H = p.flags;
      switch (p.tag) {
        case 0:
        case 11:
        case 15:
          vi(
            u,
            p,
            S,
            k,
            s
          ), Ao(8, p);
          break;
        case 23:
          break;
        case 22:
          var Y = p.stateNode;
          p.memoizedState !== null ? Y._visibility & 2 ? vi(
            u,
            p,
            S,
            k,
            s
          ) : No(
            u,
            p
          ) : (Y._visibility |= 2, vi(
            u,
            p,
            S,
            k,
            s
          )), s && H & 2048 && Jc(
            p.alternate,
            p
          );
          break;
        case 24:
          vi(
            u,
            p,
            S,
            k,
            s
          ), s && H & 2048 && Wc(p.alternate, p);
          break;
        default:
          vi(
            u,
            p,
            S,
            k,
            s
          );
      }
      t = t.sibling;
    }
  }
  function No(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, s = l.flags;
        switch (l.tag) {
          case 22:
            No(a, l), s & 2048 && Jc(
              l.alternate,
              l
            );
            break;
          case 24:
            No(a, l), s & 2048 && Wc(l.alternate, l);
            break;
          default:
            No(a, l);
        }
        t = t.sibling;
      }
  }
  var $l = 8192;
  function Ll(e, t, a) {
    if (e.subtreeFlags & $l)
      for (e = e.child; e !== null; )
        Nh(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function Nh(e, t, a) {
    switch (e.tag) {
      case 26:
        Ll(
          e,
          t,
          a
        ), e.flags & $l && (e.memoizedState !== null ? px(
          a,
          Bn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Rp(a, e)));
        break;
      case 5:
        Ll(
          e,
          t,
          a
        ), e.flags & $l && (e = e.stateNode, (t & 335544128) === t && Rp(a, e));
        break;
      case 3:
      case 4:
        var l = Bn;
        Bn = jo(e.stateNode.containerInfo), Ll(
          e,
          t,
          a
        ), Bn = l;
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
          s.paired = null, vn === null && (vn = /* @__PURE__ */ new Map()), vn.set(l, s);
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
  function Th(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function To(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          Dt = l, kh(
            l,
            e
          );
        }
      Th(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Mh(e), e = e.sibling;
  }
  function Mh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        To(e), e.flags & 2048 && Ka(9, e, e.return);
        break;
      case 3:
        To(e);
        break;
      case 12:
        To(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, gs(e)) : To(e);
        break;
      default:
        To(e);
    }
  }
  function gs(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          Dt = l, kh(
            l,
            e
          );
        }
      Th(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ka(8, t, t.return), gs(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, gs(t));
          break;
        default:
          gs(t);
      }
      e = e.sibling;
    }
  }
  function kh(e, t) {
    for (; Dt !== null; ) {
      var a = Dt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ka(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          uo(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, Dt = l;
      else
        e: for (a = e; Dt !== null; ) {
          l = Dt;
          var s = l.sibling, u = l.return;
          if (yh(l), l === a) {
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
  var fb = {
    getCacheForType: function(e) {
      var t = Rt(bt), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Rt(bt).controller.signal;
    }
  }, db = typeof WeakMap == "function" ? WeakMap : Map, Ye = 0, at = null, Ue = null, $e = 0, Qe = 0, yn = null, Za = !1, yi = !1, ef = !1, Ea = 0, gt = 0, Ja = 0, Bl = 0, hs = 0, bn = 0, bi = 0, Mo = null, sn = null, tf = !1, ps = 0, Dh = 0, vs = 1 / 0, ys = null, Wa = null, ft = 0, In = null, Hl = null, la = 0, nf = 0, af = null, Oh = null, xi = null, Si = null, _i = null, ko = 0, bs = null;
  function xn() {
    return (Ye & 2) !== 0 && $e !== 0 ? $e & -$e : fe.T !== null ? gf() : an();
  }
  function wh() {
    if (bn === 0)
      if (($e & 536870912) === 0 || Oe) {
        var e = Ra;
        Ra <<= 1, (Ra & 3932160) === 0 && (Ra = 262144), bn = e;
      } else bn = 536870912;
    return e = jt.current, e !== null && (e.flags |= 32), bn;
  }
  function Ai(e, t) {
    if (t != null) {
      var a = e.stateNode, l = a.ref;
      l === null && (l = a.ref = dp(
        ha(e.memoizedProps, a)
      )), Si === null && (Si = []), Si.push(t.bind(null, l));
    }
  }
  function un(e, t, a) {
    (e === at && (Qe === 2 || Qe === 9) || e.cancelPendingCommit !== null) && (Ci(e, 0), el(
      e,
      $e,
      bn,
      !1
    )), Z(e, a), ((Ye & 2) === 0 || e !== at) && (e === at && ((Ye & 2) === 0 && (Bl |= a), gt === 4 && el(
      e,
      $e,
      bn,
      !1
    )), ia(e));
  }
  function Rh(e, t, a) {
    if ((Ye & 6) !== 0) throw Error(r(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ua(e, t), s = l ? hb(e, t) : of(e, t, !0), u = l;
    do {
      if (s === 0) {
        yi && !l && el(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, u && !mb(a)) {
          s = of(e, t, !1), u = !1;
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
              var S = e;
              s = Mo;
              var k = S.current.memoizedState.isDehydrated;
              if (k && (Ci(S, p).flags |= 256), p = of(
                S,
                p,
                !1
              ), p !== 2 && p !== 6) {
                if (ef && !k) {
                  S.errorRecoveryDisabledLanes |= u, Bl |= u, s = 4;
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
          Ci(e, 0), el(e, t, 0, !0);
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
              el(
                l,
                t,
                bn,
                !Za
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
          if ((t & 62914560) === t && (s = ps + 300 - Vt(), 10 < s)) {
            if (el(
              l,
              t,
              bn,
              !Za
            ), yl(l, 0, !0) !== 0) break e;
            la = t, l.timeoutHandle = Ef(
              jh.bind(
                null,
                l,
                a,
                sn,
                ys,
                tf,
                t,
                bn,
                Bl,
                bi,
                Za,
                u,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          jh(
            l,
            a,
            sn,
            ys,
            tf,
            t,
            bn,
            Bl,
            bi,
            Za,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ia(e);
  }
  function jh(e, t, a, l, s, u, p, S, k, H, Y, J, $, q) {
    e.timeoutHandle = -1;
    var me = t.subtreeFlags, be = (u & 335544064) === u;
    if (J = null, (be || me & 8192 || (me & 16785408) === 16785408) && (J = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Kn
    }, vn = null, Nh(
      t,
      u,
      J
    ), be && (me = J, be = e.containerInfo, be = (be.nodeType === 9 ? be : be.ownerDocument).__reactViewTransition, be != null && (me.count++, me.waitingForViewTransition = !0, me = $o.bind(me), be.finished.then(me, me))), me = (u & 62914560) === u ? ps - Vt() : (u & 4194048) === u ? Dh - Vt() : 0, me = vx(
      J,
      me
    ), me !== null)) {
      la = u, e.cancelPendingCommit = me(
        Ph.bind(
          null,
          e,
          t,
          u,
          a,
          l,
          s,
          p,
          S,
          k,
          H,
          Y,
          J,
          null,
          $,
          q
        )
      ), el(e, u, p, !H);
      return;
    }
    Ph(
      e,
      t,
      u,
      a,
      l,
      s,
      p,
      S,
      k,
      H,
      Y,
      J
    );
  }
  function mb(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var s = a[l], u = s.getSnapshot;
          s = s.value;
          try {
            if (!hn(u(), s)) return !1;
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
  function el(e, t, a, l) {
    t = Qi(e, t), t &= ~hs, t &= ~Bl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var u = 31 - Yt(s), p = 1 << u;
      l[u] = -1, s &= ~p;
    }
    a !== 0 && Re(e, a, t);
  }
  function xs() {
    return (Ye & 6) === 0 ? (Do(0), !1) : !0;
  }
  function lf() {
    if (Ue !== null) {
      if (Qe === 0)
        var e = Ue.return;
      else
        e = Ue, ba = Tl = null, dc(e), ci = null, mo = 0, e = Ue;
      for (; e !== null; )
        ah(e.alternate, e), e = e.return;
      Ue = null;
    }
  }
  function Ci(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, $b(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), la = 0, lf(), at = e, Ue = a = va(e.current, null), $e = t, Qe = 0, yn = null, Za = !1, yi = Ua(e, t), ef = !1, bi = bn = hs = Bl = Ja = gt = 0, sn = Mo = null, tf = !1, Ea = Qi(e, t), Mr(), a;
  }
  function Uh(e, t) {
    ke = null, fe.H = Wr, t === ui || t === Br ? (t = Pm(), Qe = 3) : t === Wu ? (t = Pm(), Qe = 4) : Qe = t === Tc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, yn = t, Ue === null && (gt = 1, es(
      e,
      Tn(t, e.current)
    ));
  }
  function zh() {
    var e = jt.current;
    return e === null ? !0 : ($e & 4194048) === $e ? Ft === null : ($e & 62914560) === $e || ($e & 536870912) !== 0 ? e === Ft : !1;
  }
  function $h() {
    var e = fe.H;
    return fe.H = Wr, e === null ? Wr : e;
  }
  function Lh() {
    var e = fe.A;
    return fe.A = fb, e;
  }
  function Ss() {
    gt = 4, Za || ($e & 4194048) !== $e && jt.current !== null || (yi = !0), (Ja & 134217727) === 0 && (Bl & 134217727) === 0 || at === null || el(
      at,
      $e,
      bn,
      !1
    );
  }
  function of(e, t, a) {
    var l = Ye;
    Ye |= 2;
    var s = $h(), u = Lh();
    (at !== e || $e !== t) && (ys = null, Ci(e, t)), t = !1;
    var p = gt;
    e: do
      try {
        if (Qe !== 0 && Ue !== null) {
          var S = Ue, k = yn;
          switch (Qe) {
            case 8:
              lf(), p = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              jt.current === null && (t = !0);
              var H = Qe;
              if (Qe = 0, yn = null, Ei(e, S, k, H), a && yi) {
                p = 0;
                break e;
              }
              break;
            default:
              H = Qe, Qe = 0, yn = null, Ei(e, S, k, H);
          }
        }
        gb(), p = gt;
        break;
      } catch (Y) {
        Uh(e, Y);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ba = Tl = null, Ye = l, fe.H = s, fe.A = u, Ue === null && (at = null, $e = 0, Mr()), p;
  }
  function gb() {
    for (; Ue !== null; ) Bh(Ue);
  }
  function hb(e, t) {
    var a = Ye;
    Ye |= 2;
    var l = $h(), s = Lh();
    at !== e || $e !== t ? (ys = null, vs = Vt() + 500, Ci(e, t)) : yi = Ua(
      e,
      t
    );
    e: do
      try {
        if (Qe !== 0 && Ue !== null) {
          t = Ue;
          var u = yn;
          t: switch (Qe) {
            case 1:
              Qe = 0, yn = null, Ei(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Hm(u)) {
                Qe = 0, yn = null, Hh(t);
                break;
              }
              t = function() {
                Qe !== 2 && Qe !== 9 || at !== e || (Qe = 7), ia(e);
              }, u.then(t, t);
              break e;
            case 3:
              Qe = 7;
              break e;
            case 4:
              Qe = 5;
              break e;
            case 7:
              Hm(u) ? (Qe = 0, yn = null, Hh(t)) : (Qe = 0, yn = null, Ei(e, t, u, 7));
              break;
            case 5:
              var p = null;
              switch (Ue.tag) {
                case 26:
                  p = Ue.memoizedState;
                case 5:
                case 27:
                  var S = Ue;
                  if (p ? Op(p) : S.stateNode.complete) {
                    Qe = 0, yn = null;
                    var k = S.sibling;
                    if (k !== null) Ue = k;
                    else {
                      var H = S.return;
                      H !== null ? (Ue = H, _s(H)) : Ue = null;
                    }
                    break t;
                  }
              }
              Qe = 0, yn = null, Ei(e, t, u, 5);
              break;
            case 6:
              Qe = 0, yn = null, Ei(e, t, u, 6);
              break;
            case 8:
              lf(), gt = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        pb();
        break;
      } catch (Y) {
        Uh(e, Y);
      }
    while (!0);
    return ba = Tl = null, fe.H = l, fe.A = s, Ye = a, Ue !== null ? 0 : (at = null, $e = 0, Mr(), gt);
  }
  function pb() {
    for (; Ue !== null && !ur(); )
      Bh(Ue);
  }
  function Bh(e) {
    var t = th(e.alternate, e, Ea);
    e.memoizedProps = e.pendingProps, t === null ? _s(e) : Ue = t;
  }
  function Hh(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Fg(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          $e
        );
        break;
      case 11:
        t = Fg(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          $e
        );
        break;
      case 5:
        dc(t);
        var l = t;
        l === Mt && (Oe ? (jr(l), l.tag === 5 && l.stateNode != null && (lt = l.stateNode)) : (jr(l), Oe = !0));
      default:
        ah(a, t), t = Ue = km(t, Ea), t = th(a, t, Ea);
    }
    e.memoizedProps = e.pendingProps, t === null ? _s(e) : Ue = t;
  }
  function Ei(e, t, a, l) {
    ba = Tl = null, dc(t), ci = null, mo = 0;
    var s = t.return;
    try {
      if (ab(
        e,
        s,
        t,
        a,
        $e
      )) {
        gt = 1, es(
          e,
          Tn(a, e.current)
        ), Ue = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw Ue = s, u;
      gt = 1, es(
        e,
        Tn(a, e.current)
      ), Ue = null;
      return;
    }
    t.flags & 32768 ? (Oe || l === 1 ? e = !0 : yi || ($e & 536870912) !== 0 ? e = !1 : (Za = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = jt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Ih(t, e)) : _s(t);
  }
  function _s(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Ih(
          t,
          Za
        );
        return;
      }
      e = t.return;
      var a = rb(
        t.alternate,
        t,
        Ea
      );
      if (a !== null) {
        Ue = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ue = t;
        return;
      }
      Ue = t = e;
    } while (t !== null);
    gt === 0 && (gt = 5);
  }
  function Ih(e, t) {
    do {
      var a = sb(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Ue = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ue = e;
        return;
      }
      Ue = e = a;
    } while (e !== null);
    gt = 6, Ue = null;
  }
  function Ph(e, t, a, l, s, u, p, S, k, H, Y, J) {
    e.cancelPendingCommit = null;
    do
      As();
    while (ft !== 0);
    if ((Ye & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === at && (Ue = at = null, $e = 0), Hl = t, In = e, la = a, af = s, Oh = l, vb(
        e,
        t,
        a,
        p,
        S,
        k,
        J
      );
    }
  }
  function vb(e, t, a, l, s, u, p) {
    var S = t.lanes | t.childLanes;
    if (nf = S, S |= Hu, xe(
      e,
      a,
      S,
      l,
      s,
      u
    ), Si = null, (a & 335544064) === a ? (_i = Gy(e), l = 10262) : (_i = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Ab(vl, function() {
      return cf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ss = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = fe.T, fe.T = null, s = ve.p, ve.p = 2, u = Ye, Ye |= 4;
      try {
        ub(e, t, a);
      } finally {
        Ye = u, ve.p = s, fe.T = l;
      }
    }
    ft = 1, ss ? xi = qb(
      p,
      e.containerInfo,
      _i,
      rf,
      sf,
      bb,
      uf,
      cf,
      yb
    ) : (rf(), sf(), uf());
  }
  function yb(e) {
    if (ft !== 0) {
      var t = In.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function bb() {
    ft === 3 && (ft = 0, Ch(Hl, In), ft = 4);
  }
  function rf() {
    if (ft === 1) {
      ft = 0;
      var e = In, t = Hl, a = la, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = fe.T, fe.T = null;
        var s = ve.p;
        ve.p = 2;
        var u = Ye;
        Ye |= 4;
        try {
          Eo = fs = !1, _h(t, e, a), a = _f;
          var p = bm(e.containerInfo), S = a.focusedElem, k = a.selectionRange;
          if (p !== S && S && S.ownerDocument && ym(
            S.ownerDocument.documentElement,
            S
          )) {
            if (k !== null && Uu(S)) {
              var H = k.start, Y = k.end;
              if (Y === void 0 && (Y = H), "selectionStart" in S)
                S.selectionStart = H, S.selectionEnd = Math.min(
                  Y,
                  S.value.length
                );
              else {
                var J = S.ownerDocument || document, $ = J && J.defaultView || window;
                if ($.getSelection) {
                  var q = $.getSelection(), me = S.textContent.length, be = Math.min(k.start, me), De = k.end === void 0 ? be : Math.min(k.end, me);
                  !q.extend && be > De && (p = De, De = be, be = p);
                  var B = vm(
                    S,
                    be
                  ), j = vm(
                    S,
                    De
                  );
                  if (B && j && (q.rangeCount !== 1 || q.anchorNode !== B.node || q.anchorOffset !== B.offset || q.focusNode !== j.node || q.focusOffset !== j.offset)) {
                    var P = J.createRange();
                    P.setStart(B.node, B.offset), q.removeAllRanges(), be > De ? (q.addRange(P), q.extend(j.node, j.offset)) : (P.setEnd(j.node, j.offset), q.addRange(P));
                  }
                }
              }
            }
            for (J = [], q = S; q = q.parentNode; )
              q.nodeType === 1 && J.push({
                element: q,
                left: q.scrollLeft,
                top: q.scrollTop
              });
            for (typeof S.focus == "function" && S.focus(), S = 0; S < J.length; S++) {
              var Q = J[S];
              Q.element.scrollLeft = Q.left, Q.element.scrollTop = Q.top;
            }
          }
          Ri = !!Sf, _f = Sf = null;
        } finally {
          Ye = u, ve.p = s, fe.T = l;
        }
      }
      e.current = t, ft = 2;
    }
  }
  function sf() {
    if (ft === 2) {
      ft = 0;
      var e = In, t = Hl, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = fe.T, fe.T = null;
        var l = ve.p;
        ve.p = 2;
        var s = Ye;
        Ye |= 4;
        try {
          ph(e, t.alternate, t);
        } finally {
          Ye = s, ve.p = l, fe.T = a;
        }
      }
      ft = 3;
    }
  }
  function uf() {
    if (ft === 4 || ft === 3) {
      ft = 0;
      var e = xi;
      xi = null, cr();
      var t = In, a = Hl, l = la, s = Oh, u = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & u) !== 0 || (a.flags & u) !== 0 ? ft = 5 : (ft = 0, Hl = In = null, qh(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Wa = null), st(l), a = a.stateNode, Gt && typeof Gt.onCommitFiberRoot == "function")
        try {
          Gt.onCommitFiberRoot(
            An,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        a = fe.T, u = ve.p, ve.p = 2, fe.T = null;
        try {
          for (var p = t.onRecoverableError, S = 0; S < s.length; S++) {
            var k = s[S];
            p(k.value, {
              componentStack: k.stack
            });
          }
        } finally {
          fe.T = a, ve.p = u;
        }
      }
      if (s = Si, p = _i, _i = null, s !== null && (Si = null, p === null && (p = []), e !== null))
        for (k = 0; k < s.length; k++)
          a = (0, s[k])(
            p
          ), a !== void 0 && e.finished.finally(a);
      (la & 3) !== 0 && As(), ia(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === bs ? ko++ : (ko = 0, bs = t) : (ko = 0, bs = null), Do(0);
    }
  }
  function qh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, uo(t)));
  }
  function As() {
    return xi !== null && (xi.skipTransition(), xi = null), rf(), sf(), uf(), cf();
  }
  function cf() {
    if (ft !== 5) return !1;
    var e = In, t = nf;
    nf = 0;
    var a = st(la), l = fe.T, s = ve.p;
    try {
      ve.p = 32 > a ? 32 : a, fe.T = null, a = af, af = null;
      var u = In, p = la;
      if (ft = 0, Hl = In = null, la = 0, (Ye & 6) !== 0) throw Error(r(331));
      var S = Ye;
      if (Ye |= 4, Mh(u.current), Eh(
        u,
        u.current,
        p,
        a
      ), Ye = S, Do(0, !1), Gt && typeof Gt.onPostCommitFiberRoot == "function")
        try {
          Gt.onPostCommitFiberRoot(An, u);
        } catch {
        }
      return !0;
    } finally {
      ve.p = s, fe.T = l, qh(e, t);
    }
  }
  function Vh(e, t, a) {
    t = Tn(a, t), t = Nc(e.stateNode, t, 2), e = Ga(e, t, 2), e !== null && (Z(e, 2), ia(e));
  }
  function Ze(e, t, a) {
    if (e.tag === 3)
      Vh(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Vh(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Wa === null || !Wa.has(l))) {
            e = Tn(a, e), a = Hg(2), l = Ga(t, a, 2), l !== null && (Ig(
              a,
              l,
              t,
              e
            ), Z(l, 2), ia(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function ff(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new db();
      var s = /* @__PURE__ */ new Set();
      l.set(t, s);
    } else
      s = l.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(t, s));
    s.has(a) || (ef = !0, s.add(a), e = xb.bind(null, e, t, a), t.then(e, e));
  }
  function xb(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, at === e && ($e & a) === a && ((gt === 4 || gt === 3 && ($e & 62914560) === $e && 300 > Vt() - ps) && (Ye & 2) === 0 ? Ci(e, 0) : hs |= a, bi === $e && (bi = 0)), ia(e);
  }
  function Gh(e, t) {
    t === 0 && (t = L()), e = Cl(e, t), e !== null && (Z(e, t), ia(e));
  }
  function Sb(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Gh(e, a);
  }
  function _b(e, t) {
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
    l !== null && l.delete(t), Gh(e, a);
  }
  function Ab(e, t) {
    return pl(e, t);
  }
  var Ni = null, Ti = null, df = !1, Cs = !1, mf = !1, tl = 0;
  function ia(e) {
    e !== Ti && e.next === null && (Ti === null ? Ni = Ti = e : Ti = Ti.next = e), Cs = !0, df || (df = !0, Eb());
  }
  function Do(e, t) {
    if (!mf && Cs) {
      mf = !0;
      do
        for (var a = !1, l = Ni; l !== null; ) {
          if (e !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var p = l.suspendedLanes, S = l.pingedLanes;
              u = (1 << 31 - Yt(42 | e) + 1) - 1, u &= s & ~(p & ~S), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, Kh(l, u));
          } else
            u = $e, u = yl(
              l,
              l === at ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Ua(l, u) || (a = !0, Kh(l, u));
          l = l.next;
        }
      while (a);
      mf = !1;
    }
  }
  function Cb() {
    Yh();
  }
  function Yh() {
    Cs = df = !1;
    var e = 0;
    tl !== 0 && zb() && (e = tl);
    for (var t = Vt(), a = null, l = Ni; l !== null; ) {
      var s = l.next, u = Xh(l, t);
      u === 0 ? (l.next = null, a === null ? Ni = s : a.next = s, s === null && (Ti = a)) : (a = l, (e !== 0 || (u & 3) !== 0) && (Cs = !0)), l = s;
    }
    ft !== 0 && ft !== 5 || Do(e), tl !== 0 && (tl = 0);
  }
  function Xh(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, s = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var p = 31 - Yt(u), S = 1 << p, k = s[p];
      k === -1 ? ((S & a) === 0 || (S & l) !== 0) && (s[p] = pr(S, t)) : k <= t && (e.expiredLanes |= S), u &= ~S;
    }
    if (t = at, a = $e, a = yl(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (Qe === 2 || Qe === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Fl(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Ua(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && Fl(l), st(a)) {
        case 2:
        case 8:
          a = Fi;
          break;
        case 32:
          a = vl;
          break;
        case 268435456:
          a = jn;
          break;
        default:
          a = vl;
      }
      return l = Fh.bind(null, e), a = pl(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && Fl(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Fh(e, t) {
    if (ft !== 0 && ft !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (As() && e.callbackNode !== a)
      return null;
    var l = $e;
    return l = yl(
      e,
      e === at ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Rh(e, l, t), Xh(e, Vt()), e.callbackNode != null && e.callbackNode === a ? Fh.bind(null, e) : null);
  }
  function Kh(e, t) {
    if (As()) return null;
    Rh(e, t, !0);
  }
  function Eb() {
    Lb(function() {
      (Ye & 6) !== 0 ? pl(
        Xi,
        Cb
      ) : Yh();
    });
  }
  function gf() {
    if (tl === 0) {
      var e = Dl;
      e === 0 && (e = wt, wt <<= 1, (wt & 261888) === 0 && (wt = 256)), tl = e;
    }
    return tl;
  }
  function Qh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : xr(e);
  }
  function Nb(e, t, a, l, s) {
    if (t === "submit" && a && a.stateNode === s) {
      var u = Qh(
        (s[Xt] || null).action
      ), p = l.submitter;
      p && (t = (t = p[Xt] || null) ? Qh(t.formAction) : p.getAttribute("formAction"), t !== null && (u = t, p = null));
      var S = new Cr(
        "action",
        "action",
        null,
        l,
        s
      );
      e.push({
        event: S,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (tl !== 0) {
                  var k = new FormData(s, p);
                  Sc(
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
                typeof u == "function" && (S.preventDefault(), k = new FormData(s, p), Sc(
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
  for (var hf = 0; hf < Bu.length; hf++) {
    var pf = Bu[hf], Tb = pf.toLowerCase(), Mb = pf[0].toUpperCase() + pf.slice(1);
    $n(
      Tb,
      "on" + Mb
    );
  }
  $n(_m, "onAnimationEnd"), $n(Am, "onAnimationIteration"), $n(Cm, "onAnimationStart"), $n("dblclick", "onDoubleClick"), $n("focusin", "onFocus"), $n("focusout", "onBlur"), $n($y, "onTransitionRun"), $n(Ly, "onTransitionStart"), $n(By, "onTransitionCancel"), $n(Em, "onTransitionEnd"), Kl("onMouseEnter", ["mouseout", "mouseover"]), Kl("onMouseLeave", ["mouseout", "mouseover"]), Kl("onPointerEnter", ["pointerout", "pointerover"]), Kl("onPointerLeave", ["pointerout", "pointerover"]), Sl(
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
  var Oo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), kb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oo)
  );
  function Zh(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], s = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var p = l.length - 1; 0 <= p; p--) {
            var S = l[p], k = S.instance, H = S.currentTarget;
            if (S = S.listener, k !== u && s.isPropagationStopped())
              break e;
            u = S, s.currentTarget = H;
            try {
              u(s);
            } catch (Y) {
              Tr(Y);
            }
            s.currentTarget = null, u = k;
          }
        else
          for (p = 0; p < l.length; p++) {
            if (S = l[p], k = S.instance, H = S.currentTarget, S = S.listener, k !== u && s.isPropagationStopped())
              break e;
            u = S, s.currentTarget = H;
            try {
              u(s);
            } catch (Y) {
              Tr(Y);
            }
            s.currentTarget = null, u = k;
          }
      }
    }
  }
  function ze(e, t) {
    var a = t[Zi];
    a === void 0 && (a = t[Zi] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (Jh(t, e, 2, !1), a.add(l));
  }
  function vf(e, t, a) {
    var l = 0;
    t && (l |= 4), Jh(
      a,
      e,
      l,
      t
    );
  }
  var Es = "_reactListening" + Math.random().toString(36).slice(2);
  function yf(e) {
    if (!e[Es]) {
      e[Es] = !0, Bd.forEach(function(a) {
        a !== "selectionchange" && (kb.has(a) || vf(a, !1, e), vf(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Es] || (t[Es] = !0, vf("selectionchange", !1, t));
    }
  }
  function Jh(e, t, a, l) {
    switch (Ip(t)) {
      case 2:
        var s = Sx;
        break;
      case 8:
        s = _x;
        break;
      default:
        s = Lf;
    }
    a = s.bind(
      null,
      t,
      a,
      e
    ), s = void 0, !Eu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), l ? s !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, a, !0) : s !== void 0 ? e.addEventListener(t, a, {
      passive: s
    }) : e.addEventListener(t, a, !1);
  }
  function bf(e, t, a, l, s) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var p = l.tag;
        if (p === 3 || p === 4) {
          var S = l.stateNode.containerInfo;
          if (S === s) break;
          if (p === 4)
            for (p = l.return; p !== null; ) {
              var k = p.tag;
              if ((k === 3 || k === 4) && p.stateNode.containerInfo === s)
                return;
              p = p.return;
            }
          for (; S !== null; ) {
            if (p = fa(S), p === null) return;
            if (k = p.tag, k === 5 || k === 6 || k === 26 || k === 27) {
              l = u = p;
              continue e;
            }
            S = S.parentNode;
          }
        }
        l = l.return;
      }
    Jd(function() {
      var H = u, Y = Au(a), J = [];
      e: {
        var $ = Nm.get(e);
        if ($ !== void 0) {
          var q = Cr, me = e;
          switch (e) {
            case "keypress":
              if (_r(a) === 0) break e;
            case "keydown":
            case "keyup":
              q = my;
              break;
            case "focusin":
              me = "focus", q = ku;
              break;
            case "focusout":
              me = "blur", q = ku;
              break;
            case "beforeblur":
            case "afterblur":
              q = ku;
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
              q = tm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = ty;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = yy;
              break;
            case _m:
            case Am:
            case Cm:
              q = ly;
              break;
            case Em:
              q = xy;
              break;
            case "scroll":
            case "scrollend":
              q = W0;
              break;
            case "wheel":
              q = _y;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = oy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = am;
              break;
            case "submit":
              q = py;
              break;
            case "toggle":
            case "beforetoggle":
              q = Cy;
          }
          var be = (t & 4) !== 0, De = !be && (e === "scroll" || e === "scrollend"), B = be ? $ !== null ? $ + "Capture" : null : $;
          be = [];
          for (var j = H, P; j !== null; ) {
            var Q = j;
            if (P = Q.stateNode, Q = Q.tag, Q !== 5 && Q !== 26 && Q !== 27 || P === null || B === null || (Q = Ji(j, B), Q != null && be.push(
              wo(j, Q, P)
            )), De) break;
            j = j.return;
          }
          0 < be.length && ($ = new q(
            $,
            me,
            null,
            a,
            Y
          ), J.push({ event: $, listeners: be }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (q = e === "mouseover" || e === "pointerover", $ = e === "mouseout" || e === "pointerout", q && a !== _u && (me = a.relatedTarget || a.fromElement) && (fa(me) || me[zn]))
            break e;
          ($ || q) && (me = Y.window === Y ? Y : (q = Y.ownerDocument) ? q.defaultView || q.parentWindow : window, $ ? (q = a.relatedTarget || a.toElement, $ = H, q = q ? fa(q) : null, q !== null && (De = f(q), be = q.tag, q !== De || be !== 5 && be !== 27 && be !== 6) && (q = null)) : ($ = null, q = H), $ !== q && (be = tm, Q = "onMouseLeave", B = "onMouseEnter", j = "mouse", (e === "pointerout" || e === "pointerover") && (be = am, Q = "onPointerLeave", B = "onPointerEnter", j = "pointer"), De = $ == null ? me : Nt($), P = q == null ? me : Nt(q), me = new be(
            Q,
            j + "leave",
            $,
            a,
            Y
          ), me.target = De, me.relatedTarget = P, Q = null, fa(Y) === H && (be = new be(
            B,
            j + "enter",
            q,
            a,
            Y
          ), be.target = P, be.relatedTarget = De, Q = be), De = Q, be = $ && q ? U(
            $,
            q,
            Db
          ) : null, $ !== null && Wh(
            J,
            me,
            $,
            be,
            !1
          ), q !== null && De !== null && Wh(
            J,
            De,
            q,
            be,
            !0
          )));
        }
        e: {
          if ($ = H ? Nt(H) : window, q = $.nodeName && $.nodeName.toLowerCase(), q === "select" || q === "input" && $.type === "file")
            var pe = fm;
          else if (um($))
            if (dm)
              pe = jy;
            else {
              pe = wy;
              var Le = Oy;
            }
          else
            q = $.nodeName, !q || q.toLowerCase() !== "input" || $.type !== "checkbox" && $.type !== "radio" ? H && Su(H.elementType) && (pe = fm) : pe = Ry;
          if (pe && (pe = pe(e, H))) {
            cm(
              J,
              pe,
              a,
              Y
            );
            break e;
          }
          Le && Le(e, $, H);
        }
        switch (Le = H ? Nt(H) : window, e) {
          case "focusin":
            (um(Le) || Le.contentEditable === "true") && (ti = Le, zu = H, oo = null);
            break;
          case "focusout":
            oo = zu = ti = null;
            break;
          case "mousedown":
            $u = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            $u = !1, xm(J, a, Y);
            break;
          case "selectionchange":
            if (zy) break;
          case "keydown":
          case "keyup":
            xm(J, a, Y);
        }
        var Se;
        if (Ou)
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
          ei ? rm(e, a) && (Ee = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Ee = "onCompositionStart");
        Ee && (lm && a.locale !== "ko" && (ei || Ee !== "onCompositionStart" ? Ee === "onCompositionEnd" && ei && (Se = Wd()) : (za = Y, Nu = "value" in za ? za.value : za.textContent, ei = !0)), Le = Ns(H, Ee), 0 < Le.length && (Ee = new nm(
          Ee,
          e,
          null,
          a,
          Y
        ), J.push({ event: Ee, listeners: Le }), Se ? Ee.data = Se : (Se = sm(a), Se !== null && (Ee.data = Se)))), (Se = Ny ? Ty(e, a) : My(e, a)) && (Ee = Ns(H, "onBeforeInput"), 0 < Ee.length && (Le = new nm(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          Y
        ), J.push({
          event: Le,
          listeners: Ee
        }), Le.data = Se)), Nb(
          J,
          e,
          H,
          a,
          Y
        );
      }
      Zh(J, t);
    });
  }
  function wo(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Ns(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var s = e, u = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || u === null || (s = Ji(e, a), s != null && l.unshift(
        wo(e, s, u)
      ), s = Ji(e, t), s != null && l.push(
        wo(e, s, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function Db(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Wh(e, t, a, l, s) {
    for (var u = t._reactName, p = []; a !== null && a !== l; ) {
      var S = a, k = S.alternate, H = S.stateNode;
      if (S = S.tag, k !== null && k === l) break;
      S !== 5 && S !== 26 && S !== 27 || H === null || (k = H, s ? (H = Ji(a, u), H != null && p.unshift(
        wo(a, H, k)
      )) : s || (H = Ji(a, u), H != null && p.push(
        wo(a, H, k)
      ))), a = a.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Ob = /\r\n?/g, wb = /\u0000|\uFFFD/g;
  function ep(e) {
    return (typeof e == "string" ? e : "" + e).replace(Ob, `
`).replace(wb, "");
  }
  function tp(e, t) {
    return t = ep(t), ep(e) === t;
  }
  function Je(e, t, a, l, s, u) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Zl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Zl(e, "" + l);
        else return;
        break;
      case "className":
        br(e, "class", l);
        break;
      case "tabIndex":
        br(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        br(e, a, l);
        break;
      case "style":
        Qd(e, l, u);
        return;
      case "data":
        if (t !== "object") {
          br(e, "data", l);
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
        l = xr(l), e.setAttribute(a, l);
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
          typeof u == "function" && (a === "formAction" ? (t !== "input" && Je(e, t, "name", s.name, s, null), Je(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Je(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Je(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Je(e, t, "encType", s.encType, s, null), Je(e, t, "method", s.method, s, null), Je(e, t, "target", s.target, s, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = xr(l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Kn);
        return;
      case "onScroll":
        l != null && ze("scroll", e);
        return;
      case "onScrollEnd":
        l != null && ze("scrollend", e);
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
        a = xr(l), e.setAttributeNS(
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
        ze("beforetoggle", e), ze("toggle", e), yr(e, "popover", l);
        break;
      case "xlinkActuate":
        ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        ma(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        ma(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        ma(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        yr(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = Z0.get(a) || a, yr(e, a, l);
        else return;
    }
    qe = !0;
  }
  function xf(e, t, a, l, s, u) {
    switch (a) {
      case "style":
        Qd(e, l, u);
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
        if (typeof l == "string") Zl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Zl(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && ze("scroll", e);
        return;
      case "onScrollEnd":
        l != null && ze("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Kn);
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
        if (!Hd.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (s = a.endsWith("Capture"), u = a.slice(2, s ? a.length - 7 : void 0), t = e[Xt] || null, t = t != null ? t[a] : null, typeof t == "function" && e.removeEventListener(u, t, s), typeof l == "function")) {
              typeof t != "function" && t !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(u, l, s);
              break e;
            }
            qe = !0, a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : yr(e, a, l);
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
        ze("error", e), ze("load", e);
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
                  Je(e, t, u, p, a, null);
              }
          }
        s && Je(e, t, "srcSet", a.srcSet, a, null), l && Je(e, t, "src", a.src, a, null);
        return;
      case "input":
        ze("invalid", e);
        var S = u = p = s = null, k = null, H = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var Y = a[l];
            if (Y != null)
              switch (l) {
                case "name":
                  s = Y;
                  break;
                case "type":
                  p = Y;
                  break;
                case "checked":
                  k = Y;
                  break;
                case "defaultChecked":
                  H = Y;
                  break;
                case "value":
                  u = Y;
                  break;
                case "defaultValue":
                  S = Y;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Y != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Je(e, t, l, Y, a, null);
              }
          }
        Yd(
          e,
          u,
          S,
          k,
          H,
          p,
          s,
          !1
        );
        return;
      case "select":
        ze("invalid", e), l = p = u = null;
        for (s in a)
          if (a.hasOwnProperty(s) && (S = a[s], S != null))
            switch (s) {
              case "value":
                u = S;
                break;
              case "defaultValue":
                p = S;
                break;
              case "multiple":
                l = S;
              default:
                Je(e, t, s, S, a, null);
            }
        t = u, a = p, e.multiple = !!l, t != null ? Ql(e, !!l, t, !1) : a != null && Ql(e, !!l, a, !0);
        return;
      case "textarea":
        ze("invalid", e), u = s = l = null;
        for (p in a)
          if (a.hasOwnProperty(p) && (S = a[p], S != null))
            switch (p) {
              case "value":
                l = S;
                break;
              case "defaultValue":
                s = S;
                break;
              case "children":
                u = S;
                break;
              case "dangerouslySetInnerHTML":
                if (S != null) throw Error(r(91));
                break;
              default:
                Je(e, t, p, S, a, null);
            }
        Fd(e, l, s, u);
        return;
      case "option":
        for (k in a)
          if (a.hasOwnProperty(k) && (l = a[k], l != null))
            switch (k) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Je(e, t, k, l, a, null);
            }
        return;
      case "dialog":
        ze("beforetoggle", e), ze("toggle", e), ze("cancel", e), ze("close", e);
        break;
      case "iframe":
      case "object":
        ze("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Oo.length; l++)
          ze(Oo[l], e);
        break;
      case "image":
        ze("error", e), ze("load", e);
        break;
      case "details":
        ze("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        ze("error", e), ze("load", e);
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
                Je(e, t, H, l, a, null);
            }
        return;
      default:
        if (Su(t)) {
          for (Y in a)
            a.hasOwnProperty(Y) && (l = a[Y], l !== void 0 && xf(
              e,
              t,
              Y,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (S in a)
      a.hasOwnProperty(S) && (l = a[S], l != null && Je(e, t, S, l, a, null));
  }
  var Rb = {};
  function jb(e, t, a, l) {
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
        var s = null, u = null, p = null, S = null, k = null, H = null, Y = null;
        for (q in a) {
          var J = a[q];
          if (a.hasOwnProperty(q) && J != null)
            switch (q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                k = J;
              default:
                l.hasOwnProperty(q) || Je(e, t, q, null, l, J);
            }
        }
        for (var $ in l) {
          var q = l[$];
          if (J = a[$], l.hasOwnProperty($) && (q != null || J != null))
            switch ($) {
              case "type":
                q !== J && (qe = !0), u = q;
                break;
              case "name":
                q !== J && (qe = !0), s = q;
                break;
              case "checked":
                q !== J && (qe = !0), H = q;
                break;
              case "defaultChecked":
                q !== J && (qe = !0), Y = q;
                break;
              case "value":
                q !== J && (qe = !0), p = q;
                break;
              case "defaultValue":
                q !== J && (qe = !0), S = q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (q != null)
                  throw Error(r(137, t));
                break;
              default:
                q !== J && Je(
                  e,
                  t,
                  $,
                  q,
                  l,
                  J
                );
            }
        }
        bu(
          e,
          p,
          S,
          k,
          H,
          Y,
          u,
          s
        );
        return;
      case "select":
        q = p = S = $ = null;
        for (u in a)
          if (k = a[u], a.hasOwnProperty(u) && k != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                q = k;
              default:
                l.hasOwnProperty(u) || Je(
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
                u !== k && (qe = !0), $ = u;
                break;
              case "defaultValue":
                u !== k && (qe = !0), S = u;
                break;
              case "multiple":
                u !== k && (qe = !0), p = u;
              default:
                u !== k && Je(
                  e,
                  t,
                  s,
                  u,
                  l,
                  k
                );
            }
        t = S, a = p, l = q, $ != null ? Ql(e, !!a, $, !1) : !!l != !!a && (t != null ? Ql(e, !!a, t, !0) : Ql(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        q = $ = null;
        for (S in a)
          if (s = a[S], a.hasOwnProperty(S) && s != null && !l.hasOwnProperty(S))
            switch (S) {
              case "value":
                break;
              case "children":
                break;
              default:
                Je(e, t, S, null, l, s);
            }
        for (p in l)
          if (s = l[p], u = a[p], l.hasOwnProperty(p) && (s != null || u != null))
            switch (p) {
              case "value":
                s !== u && (qe = !0), $ = s;
                break;
              case "defaultValue":
                s !== u && (qe = !0), q = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(r(91));
                break;
              default:
                s !== u && Je(e, t, p, s, l, u);
            }
        Xd(e, $, q);
        return;
      case "option":
        for (var me in a)
          if ($ = a[me], a.hasOwnProperty(me) && $ != null && !l.hasOwnProperty(me))
            switch (me) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Je(
                  e,
                  t,
                  me,
                  null,
                  l,
                  $
                );
            }
        for (k in l)
          if ($ = l[k], q = a[k], l.hasOwnProperty(k) && $ !== q && ($ != null || q != null))
            switch (k) {
              case "selected":
                $ !== q && (qe = !0), e.selected = $ && typeof $ != "function" && typeof $ != "symbol";
                break;
              default:
                Je(
                  e,
                  t,
                  k,
                  $,
                  l,
                  q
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
        for (var be in a)
          $ = a[be], a.hasOwnProperty(be) && $ != null && !l.hasOwnProperty(be) && Je(e, t, be, null, l, $);
        for (H in l)
          if ($ = l[H], q = a[H], l.hasOwnProperty(H) && $ !== q && ($ != null || q != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if ($ != null)
                  throw Error(r(137, t));
                break;
              default:
                Je(
                  e,
                  t,
                  H,
                  $,
                  l,
                  q
                );
            }
        return;
      default:
        if (Su(t)) {
          for (var De in a)
            $ = a[De], a.hasOwnProperty(De) && $ !== void 0 && !l.hasOwnProperty(De) && xf(
              e,
              t,
              De,
              void 0,
              l,
              $
            );
          for (Y in l)
            $ = l[Y], q = a[Y], !l.hasOwnProperty(Y) || $ === q || $ === void 0 && q === void 0 || xf(
              e,
              t,
              Y,
              $,
              l,
              q
            );
          return;
        }
    }
    for (var B in a)
      $ = a[B], a.hasOwnProperty(B) && $ != null && !l.hasOwnProperty(B) && Je(e, t, B, null, l, $);
    for (J in l)
      $ = l[J], q = a[J], !l.hasOwnProperty(J) || $ === q || $ == null && q == null || Je(e, t, J, $, l, q);
  }
  function np(e) {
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
  function Ub() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var s = a[l], u = s.transferSize, p = s.initiatorType, S = s.duration;
        if (u && S && np(p)) {
          for (p = 0, S = s.responseEnd, l += 1; l < a.length; l++) {
            var k = a[l], H = k.startTime;
            if (H > S) break;
            var Y = k.transferSize, J = k.initiatorType;
            Y && np(J) && (k = k.responseEnd, p += Y * (k < S ? 1 : (S - H) / (k - H)));
          }
          if (--l, t += 8 * (u + p) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Sf = null, _f = null;
  function Ro(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ap(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function lp(e, t) {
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
  function ip(e, t, a, l) {
    return a = Ro(
      a
    ).createElement(e), a[ht] = l, a[Xt] = t, $t(a, e, t), Tt(a), a;
  }
  function Af(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Cf = null;
  function zb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Cf ? !1 : (Cf = e, !0) : (Cf = null, !1);
  }
  var Ef = typeof setTimeout == "function" ? setTimeout : void 0, $b = typeof clearTimeout == "function" ? clearTimeout : void 0, op = typeof Promise == "function" ? Promise : void 0, rp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ef, Lb = typeof queueMicrotask == "function" ? queueMicrotask : typeof op < "u" ? function(e) {
    return op.resolve(null).then(e).catch(Bb);
  } : Ef;
  function Bb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function nl(e) {
    return e === "head";
  }
  function sp(e, t) {
    var a = t, l = 0;
    do {
      var s = a.nextSibling;
      if (e.removeChild(a), s && s.nodeType === 8)
        if (a = s.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(s), ji(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          Rf(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, Rf(a);
          for (var u = a.firstChild; u; ) {
            var p = u.nextSibling, S = u.nodeName;
            u[Fn] || S === "SCRIPT" || S === "STYLE" || S === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = p;
          }
        } else
          a === "body" && Rf(e.ownerDocument.body);
      a = s;
    } while (a);
    ji(t);
  }
  function up(e, t) {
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
  function cp(e, t, a) {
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
  function fp(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Hb(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function Nf(e) {
    var t = e.getBoundingClientRect(), a = getComputedStyle(e);
    return Hb(t, a, e);
  }
  function Ib(e) {
    return e.documentElement.clientHeight;
  }
  function Pb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function qb(e, t, a, l, s, u, p, S, k) {
    var H = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var Y = H.startViewTransition({
        update: function() {
          var $ = H.defaultView, q = $.navigation && $.navigation.transition, me = H.fonts.status;
          l();
          var be = [];
          if (me === "loaded" && (Ib(H), H.fonts.status === "loading" && be.push(H.fonts.ready)), me = be.length, e !== null)
            for (var De = e.suspenseyImages, B = 0, j = 0; j < De.length; j++) {
              var P = De[j];
              if (!P.complete) {
                var Q = P.getBoundingClientRect();
                if (0 < Q.bottom && 0 < Q.right && Q.top < $.innerHeight && Q.left < $.innerWidth) {
                  if (B += wp(P), B > ks) {
                    be.length = me;
                    break;
                  }
                  P = new Promise(
                    Pb.bind(P)
                  ), be.push(P);
                }
              }
            }
          if (0 < be.length)
            return $ = Promise.race([
              Promise.all(be),
              new Promise(function(pe) {
                return setTimeout(pe, 500);
              })
            ]).then(s, s), (q ? Promise.allSettled([q.finished, $]) : $).then(u, u);
          if (s(), q)
            return q.finished.then(
              u,
              u
            );
          u();
        },
        types: a
      });
      H.__reactViewTransition = Y;
      var J = [];
      return Y.ready.then(
        function() {
          for (var $ = H.documentElement.getAnimations({
            subtree: !0
          }), q = 0; q < $.length; q++) {
            var me = $[q], be = me.effect, De = be.pseudoElement;
            if (De != null && De.startsWith("::view-transition")) {
              J.push(me), me = be.getKeyframes();
              for (var B = De = void 0, j = !0, P = 0; P < me.length; P++) {
                var Q = me[P], pe = Q.width;
                if (De === void 0) De = pe;
                else if (De !== pe) {
                  j = !1;
                  break;
                }
                if (pe = Q.height, B === void 0) B = pe;
                else if (B !== pe) {
                  j = !1;
                  break;
                }
                delete Q.width, delete Q.height, Q.transform === "none" && delete Q.transform;
              }
              j && De !== void 0 && B !== void 0 && (be.setKeyframes(me), j = getComputedStyle(
                be.target,
                be.pseudoElement
              ), j.width !== De || j.height !== B) && (j = me[0], j.width = De, j.height = B, j = me[me.length - 1], j.width = De, j.height = B, be.setKeyframes(me));
            }
          }
          p();
        },
        function($) {
          H.__reactViewTransition === Y && (H.__reactViewTransition = null);
          try {
            if (typeof $ == "object" && $ !== null)
              switch ($.name) {
                case "InvalidStateError":
                  ($.message === "View transition was skipped because document visibility state is hidden." || $.message === "Skipping view transition because document visibility state has become hidden." || $.message === "Skipping view transition because viewport size changed." || $.message === "Transition was aborted because of invalid state") && ($ = null);
              }
            $ !== null && k($);
          } finally {
            l(), s(), p();
          }
        }
      ), Y.finished.finally(function() {
        for (var $ = 0; $ < J.length; $++)
          J[$].cancel();
        H.__reactViewTransition === Y && (H.__reactViewTransition = null), S();
      }), Y;
    } catch {
      return l(), s(), p(), null;
    }
  }
  function Il(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Il.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : O({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Il.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, a = e.getAnimations({ subtree: !0 }), l = [], s = 0; s < a.length; s++) {
      var u = a[s].effect;
      u !== null && u.target === e && u.pseudoElement === t && l.push(a[s]);
    }
    return l;
  }, Il.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function dp(e) {
    return {
      name: e,
      group: new Il("group", e),
      imagePair: new Il("image-pair", e),
      old: new Il("old", e),
      new: new Il("new", e)
    };
  }
  function Sn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Sn.prototype.addEventListener = function(e, t, a) {
    var l = null, s = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (gp(u, e, t, a) === -1) {
        var p = this, S = t;
        a != null && typeof a != "boolean" && a.once === !0 && (S = function(k) {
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
        ), l.addEventListener("abort", s, { once: !0 }), s = l.removeEventListener.bind(l, "abort", s)), l = Mi(a), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: S,
          cleanup: s
        }), y(
          this._fragmentFiber.child,
          !1,
          Vb,
          e,
          S,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Vb(e, t, a, l) {
    return w(e).addEventListener(
      t,
      a,
      l
    ), !1;
  }
  Sn.prototype.removeEventListener = function(e, t, a) {
    var l = this._eventListeners;
    if (l !== null && (t = gp(
      l,
      e,
      t,
      a
    ), t !== -1)) {
      var s = l[t];
      a = s.attachedListener;
      var u = s.cleanup;
      s = Mi(s.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        Gb,
        e,
        a,
        s
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function Gb(e, t, a, l) {
    return w(e).removeEventListener(
      t,
      a,
      l
    ), !1;
  }
  function Mi(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function mp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function gp(e, t, a, l) {
    if (e.length === 0) return -1;
    l = mp(l);
    for (var s = 0; s < e.length; s++) {
      var u = e[s];
      if (u.type === t && u.listener === a && mp(u.optionsOrUseCapture) === l)
        return s;
    }
    return -1;
  }
  Sn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = w(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var s = 0; s < a.length; s++) {
          var u = a[s];
          l.addEventListener(
            u.type,
            u.attachedListener,
            Mi(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), a)
        for (s = 0; s < a.length; s++)
          u = a[s], l.removeEventListener(
            u.type,
            u.attachedListener,
            Mi(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, Sn.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      hp,
      e,
      void 0,
      void 0
    );
  };
  function hp(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), ax(e, t));
  }
  Sn.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      Tf,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !hp(t[a], e); a--) ;
  };
  function Tf(e, t) {
    return t.push(e), !1;
  }
  Sn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = w(e), e = Ro(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      Yb,
      e,
      void 0,
      void 0
    ));
  };
  function Yb(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Sn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Xb,
      e,
      void 0,
      void 0
    );
  };
  function Xb(e, t) {
    return e.tag === 6 || (e = w(e), t.observe(e)), !1;
  }
  Sn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        Fb,
        e,
        void 0,
        void 0
      );
      for (var a = t = 0; a < Pn.length; a++) {
        var l = Pn[a];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : Pn[t++] = l;
      }
      Pn.length = t;
    }
  };
  function Fb(e, t) {
    return e.tag === 6 || (e = w(e), t.unobserve(e)), !1;
  }
  var Pn = [], Mf = !1;
  function Kb(e, t, a) {
    Pn.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), Mf || (Mf = !0, lx(function() {
      Mf = !1;
      var l = Pn;
      Pn = [];
      for (var s = 0; s < l.length; s++) {
        var u = l[s];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Sn.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      Qb,
      e,
      void 0,
      void 0
    ), e;
  };
  function Qb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
    } else
      e = w(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Sn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : w(t).getRootNode(e);
  }, Sn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    y(
      this._fragmentFiber.child,
      !1,
      Tf,
      a,
      void 0,
      void 0
    );
    var l = w(t);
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
      return a === e ? s = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = N(t)[1], a === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (e = w(a).compareDocumentPosition(
        e
      ), s = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = w(a[0]), s = w(a[a.length - 1]);
    var u = _(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var p = t.compareDocumentPosition(e), S = s.compareDocumentPosition(e), k = p & Node.DOCUMENT_POSITION_CONTAINED_BY || S & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return S = l && u && p & Node.DOCUMENT_POSITION_FOLLOWING && S & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && s === e || k || S ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && s === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : p, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Zb(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Zb(e, t, a, l, s) {
    var u = fa(s);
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === a) && (t = U(
      a,
      u,
      M
    ), t === null ? t = !1 : (y(
      t,
      !0,
      C,
      u,
      a
    ), u = F, F = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = U(
      l,
      u,
      M
    ), t === null ? t = !1 : (y(
      t,
      !0,
      D,
      u,
      l
    ), u = F, E = F = null, t = u !== null)), t) : !1;
  }
  function pp(e, t) {
    var a = e.ownerDocument.createRange();
    a.selectNodeContents(e), e = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Sn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      Tf,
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
        e = w(l), pp(e, a);
        return;
      }
      if (l = w(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = a ? t.length - 1 : 0; l !== (a ? -1 : t.length); ) {
      var s = t[l];
      s.tag === 6 ? (s = w(s), pp(s, a)) : w(s).scrollIntoView(e), l += a ? -1 : 1;
    }
  };
  function Jb(e, t) {
    return e = w(e), vp(e, t), !1;
  }
  function vp(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function yp(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        e.addEventListener(
          s.type,
          s.attachedListener,
          Mi(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(u) {
      for (var p = 0, S = 0; S < Pn.length; S++) {
        var k = Pn[S];
        (k.fragmentInstance !== t || k.observer !== u || k.instance !== e) && (Pn[p++] = k);
      }
      Pn.length = p, u.observe(e);
    }), vp(e, t));
  }
  function Wb(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        e.removeEventListener(
          s.type,
          s.attachedListener,
          Mi(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(u) {
      typeof u.rootMargin == "string" ? Kb(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function kf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          kf(a), xl(a);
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
  function ex(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var s = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Fn])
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
      if (e = wn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function tx(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = wn(e.nextSibling), e === null)) return null;
    return e;
  }
  function bp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = wn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Df(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Of(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function nx(e, t) {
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
  function wn(e) {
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
  var wf = null;
  function xp(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return wn(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Sp(e) {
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
  function ax(e, t) {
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
  function lx(e) {
    rp(function() {
      rp(function(t) {
        return e(t);
      });
    });
  }
  function _p(e, t, a) {
    switch (t = Ro(a), e) {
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
  function Ap(e, t, a) {
    for (var l in a) {
      var s = a[l];
      a.hasOwnProperty(l) && s != null && Je(e, t, l, null, Rb, s);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Kn && (e.onclick = null), xl(e);
  }
  function Rf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    xl(e);
  }
  var Rn = /* @__PURE__ */ new Map(), Cp = /* @__PURE__ */ new Set();
  function jo(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Na = ve.d;
  ve.d = {
    f: ix,
    r: ox,
    D: rx,
    C: sx,
    L: ux,
    m: cx,
    X: dx,
    S: fx,
    M: mx
  };
  function ix() {
    var e = Na.f(), t = xs();
    return e || t;
  }
  function ox(e) {
    var t = da(e);
    t !== null && t.tag === 5 && t.type === "form" ? Ng(t) : Na.r(e);
  }
  var ki = typeof document > "u" ? null : document;
  function Ep(e, t, a) {
    var l = ki;
    if (l && typeof t == "string" && t) {
      var s = En(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof a == "string" && (s += '[crossorigin="' + a + '"]'), Cp.has(s) || (Cp.add(s), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(s) === null && (t = l.createElement("link"), $t(t, "link", e), Tt(t), l.head.appendChild(t)));
    }
  }
  function rx(e) {
    Na.D(e), Ep("dns-prefetch", e, null);
  }
  function sx(e, t) {
    Na.C(e, t), Ep("preconnect", e, t);
  }
  function ux(e, t, a) {
    Na.L(e, t, a);
    var l = ki;
    if (l && e && t) {
      var s = 'link[rel="preload"][as="' + En(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (s += '[imagesrcset="' + En(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (s += '[imagesizes="' + En(
        a.imageSizes
      ) + '"]')) : s += '[href="' + En(e) + '"]';
      var u = s;
      switch (t) {
        case "style":
          u = Di(e);
          break;
        case "script":
          u = Oi(e);
      }
      if (!(Rn.has(u) || (e = O(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), Rn.set(u, e), l.querySelector(s) !== null || t === "style" && l.querySelector(Uo(u)) || t === "script" && l.querySelector(zo(u))))) {
        var p = l.createElement("link");
        $t(p, "link", e), t === "style" && (p[bl] = !0, p.onload = p.onerror = function() {
          Ld(p);
        }), Tt(p), l.head.appendChild(p);
      }
    }
  }
  function cx(e, t) {
    Na.m(e, t);
    var a = ki;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + En(l) + '"][href="' + En(e) + '"]', u = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Oi(e);
      }
      if (!Rn.has(u) && (e = O({ rel: "modulepreload", href: e }, t), Rn.set(u, e), a.querySelector(s) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(zo(u)))
              return;
        }
        l = a.createElement("link"), $t(l, "link", e), Tt(l), a.head.appendChild(l);
      }
    }
  }
  function fx(e, t, a) {
    Na.S(e, t, a);
    var l = ki;
    if (l && e) {
      var s = Cn(l).hoistableStyles, u = Di(e);
      t = t || "default";
      var p = s.get(u);
      if (!p) {
        var S = { loading: 0, preload: null };
        if (p = l.querySelector(
          Uo(u)
        ))
          S.loading = 5;
        else {
          e = O(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = Rn.get(u)) && jf(e, a);
          var k = p = l.createElement("link");
          Tt(k), $t(k, "link", e), k._p = new Promise(function(H, Y) {
            k.onload = H, k.onerror = Y;
          }), k.addEventListener("load", function() {
            S.loading |= 1;
          }), k.addEventListener("error", function() {
            S.loading |= 2;
          }), S.loading |= 4, Ts(p, t, l);
        }
        p = {
          type: "stylesheet",
          instance: p,
          count: 1,
          state: S
        }, s.set(u, p);
      }
    }
  }
  function dx(e, t) {
    Na.X(e, t);
    var a = ki;
    if (a && e) {
      var l = Cn(a).hoistableScripts, s = Oi(e), u = l.get(s);
      u || (u = a.querySelector(zo(s)), u || (e = O({ src: e, async: !0 }, t), (t = Rn.get(s)) && Uf(e, t), u = a.createElement("script"), Tt(u), $t(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function mx(e, t) {
    Na.M(e, t);
    var a = ki;
    if (a && e) {
      var l = Cn(a).hoistableScripts, s = Oi(e), u = l.get(s);
      u || (u = a.querySelector(zo(s)), u || (e = O({ src: e, async: !0, type: "module" }, t), (t = Rn.get(s)) && Uf(e, t), u = a.createElement("script"), Tt(u), $t(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function Np(e, t, a, l) {
    var s = (s = Kt.current) ? jo(s) : null;
    if (!s) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Di(a.href), t = Cn(
          s
        ).hoistableStyles, l = t.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Di(a.href);
          var u = Cn(
            s
          ).hoistableStyles, p = u.get(e);
          if (p || (s = s.ownerDocument || s, p = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, p), (u = s.querySelector(
            Uo(e)
          )) ? u._p || (p.instance = u, p.state.loading = 5) : (u = Rn.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Rn.set(e, u)), gx(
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
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = Oi(a), t = Cn(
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
  function Di(e) {
    return 'href="' + En(e) + '"';
  }
  function Uo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Tp(e) {
    return O({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function gx(e, t, a, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[bl] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[bl] = !0, t.onload = t.onerror = Ld.bind(null, t), $t(t, "link", a), Tt(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Oi(e) {
    return '[src="' + En(e) + '"]';
  }
  function zo(e) {
    return "script[async]" + e;
  }
  function Mp(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + En(a.href) + '"]'
          );
          if (l)
            return t.instance = l, Tt(l), l;
          var s = O({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), Tt(l), $t(l, "style", s), Ts(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          s = Di(a.href);
          var u = e.querySelector(
            Uo(s)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, Tt(u), u;
          l = Tp(a), (s = Rn.get(s)) && jf(l, s), u = (e.ownerDocument || e).createElement("link"), Tt(u);
          var p = u;
          return p._p = new Promise(function(S, k) {
            p.onload = S, p.onerror = k;
          }), $t(u, "link", l), t.state.loading |= 4, Ts(u, a.precedence, e), t.instance = u;
        case "script":
          return u = Oi(a.src), (s = e.querySelector(
            zo(u)
          )) ? (t.instance = s, Tt(s), s) : (l = a, (s = Rn.get(u)) && (l = O({}, a), Uf(l, s)), e = e.ownerDocument || e, s = e.createElement("script"), Tt(s), $t(s, "link", l), e.head.appendChild(s), t.instance = s);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Ts(l, a.precedence, e));
    return t.instance;
  }
  function Ts(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = l.length ? l[l.length - 1] : null, u = s, p = 0; p < l.length; p++) {
      var S = l[p];
      if (S.dataset.precedence === t) u = S;
      else if (u !== s) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function jf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Uf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ms = null;
  function kp(e, t, a) {
    if (Ms === null) {
      var l = /* @__PURE__ */ new Map(), s = Ms = /* @__PURE__ */ new Map();
      s.set(a, l);
    } else
      s = Ms, l = s.get(a), l || (l = /* @__PURE__ */ new Map(), s.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), s = 0; s < a.length; s++) {
      var u = a[s];
      if (!(u[Fn] || u[ht] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var p = u.getAttribute(t) || "";
        p = e + p;
        var S = l.get(p);
        S ? S.push(u) : l.set(p, [u]);
      }
    }
    return l;
  }
  function zf(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function hx(e, t, a) {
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
  function Dp(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Op(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function wp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Rp(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += wp(t), e.suspenseyImages.push(t)), e = yx.bind(e), t.decode().then(e, e));
  }
  function px(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var s = Di(l.href), u = t.querySelector(
          Uo(s)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = $o.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = u, Tt(u);
          return;
        }
        u = t.ownerDocument || t, l = Tp(l), (s = Rn.get(s)) && jf(l, s), u = u.createElement("link"), Tt(u);
        var p = u;
        p._p = new Promise(function(S, k) {
          p.onload = S, p.onerror = k;
        }), $t(u, "link", l), a.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = $o.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var ks = 0;
  function vx(e, t) {
    return e.stylesheets && e.count === 0 && Os(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Os(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ks === 0 && (ks = 62500 * Ub());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Os(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > ks ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(s);
      };
    } : null;
  }
  function jp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Os(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function $o() {
    this.count--, jp(this);
  }
  function yx() {
    this.imgCount--, jp(this);
  }
  var Ds = null;
  function Os(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ds = /* @__PURE__ */ new Map(), t.forEach(bx, e), Ds = null, $o.call(e));
  }
  function bx(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Ds.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Ds.set(e, a);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < s.length; u++) {
          var p = s[u];
          (p.nodeName === "LINK" || p.getAttribute("media") !== "not all") && (a.set(p.dataset.precedence, p), l = p);
        }
        l && a.set(null, l);
      }
      s = t.instance, p = s.getAttribute("data-precedence"), u = a.get(p) || l, u === l && a.set(null, s), a.set(p, s), this.count++, l = $o.bind(this), s.addEventListener("load", l), s.addEventListener("error", l), u ? u.parentNode.insertBefore(s, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var wi = {
    $$typeof: ee,
    Provider: null,
    Consumer: null,
    _currentValue: Ne,
    _currentValue2: Ne,
    _threadCount: 0
  };
  function xx(e, t, a, l, s, u, p, S, k) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = K(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = K(0), this.hiddenUpdates = K(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = p, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = k, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Up(e, t, a, l, s, u, p, S, k, H, Y, J) {
    return e = new xx(
      e,
      t,
      a,
      p,
      k,
      H,
      Y,
      J,
      S
    ), t = 1, u === !0 && (t |= 24), u = ln(3, null, null, t), e.current = u, u.stateNode = e, t = Qu(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, ec(u), e;
  }
  function zp(e) {
    return e ? (e = li, e) : li;
  }
  function $p(e, t, a, l, s, u) {
    s = zp(s), l.context === null ? l.context = s : l.pendingContext = s, l = Va(t), l.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (l.callback = u), a = Ga(e, l, t), a !== null && (un(a, e, t), go(a, e, t));
  }
  function Lp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function $f(e, t) {
    Lp(e, t), (e = e.alternate) && Lp(e, t);
  }
  function Bp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Cl(e, 67108864);
      t !== null && un(t, e, 67108864), $f(e, 67108864);
    }
  }
  function Hp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = xn();
      t = we(t);
      var a = Cl(e, t);
      a !== null && un(a, e, t), $f(e, t);
    }
  }
  var Ri = !0;
  function Sx(e, t, a, l) {
    var s = fe.T;
    fe.T = null;
    var u = ve.p;
    try {
      ve.p = 2, Lf(e, t, a, l);
    } finally {
      ve.p = u, fe.T = s;
    }
  }
  function _x(e, t, a, l) {
    var s = fe.T;
    fe.T = null;
    var u = ve.p;
    try {
      ve.p = 8, Lf(e, t, a, l);
    } finally {
      ve.p = u, fe.T = s;
    }
  }
  function Lf(e, t, a, l) {
    if (Ri) {
      var s = Bf(l);
      if (s === null)
        bf(
          e,
          t,
          l,
          ws,
          a
        ), Pp(e, l);
      else if (Cx(
        s,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (Pp(e, l), t & 4 && -1 < Ax.indexOf(e)) {
        for (; s !== null; ) {
          var u = da(s);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var p = ja(u.pendingLanes);
                  if (p !== 0) {
                    var S = u;
                    for (S.pendingLanes |= 2, S.entangledLanes |= 2; p; ) {
                      var k = 1 << 31 - Yt(p);
                      S.entanglements[1] |= k, p &= ~k;
                    }
                    ia(u), (Ye & 6) === 0 && (vs = Vt() + 500, Do(0));
                  }
                }
                break;
              case 31:
              case 13:
                S = Cl(u, 2), S !== null && un(S, u, 2), xs(), $f(u, 2);
            }
          if (u = Bf(l), u === null && bf(
            e,
            t,
            l,
            ws,
            a
          ), u === s) break;
          s = u;
        }
        s !== null && l.stopPropagation();
      } else
        bf(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function Bf(e) {
    return e = Au(e), Hf(e);
  }
  var ws = null;
  function Hf(e) {
    if (ws = null, e = fa(e), e !== null) {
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
    return ws = e, null;
  }
  function Ip(e) {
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
        switch (fr()) {
          case Xi:
            return 2;
          case Fi:
            return 8;
          case vl:
          case dr:
            return 32;
          case jn:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var If = !1, al = null, ll = null, il = null, Lo = /* @__PURE__ */ new Map(), Bo = /* @__PURE__ */ new Map(), ol = [], Ax = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Pp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        al = null;
        break;
      case "dragenter":
      case "dragleave":
        ll = null;
        break;
      case "mouseover":
      case "mouseout":
        il = null;
        break;
      case "pointerover":
      case "pointerout":
        Lo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Bo.delete(t.pointerId);
    }
  }
  function Ho(e, t, a, l, s, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [s]
    }, t !== null && (t = da(t), t !== null && Bp(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Cx(e, t, a, l, s) {
    switch (t) {
      case "focusin":
        return al = Ho(
          al,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "dragenter":
        return ll = Ho(
          ll,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "mouseover":
        return il = Ho(
          il,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "pointerover":
        var u = s.pointerId;
        return Lo.set(
          u,
          Ho(
            Lo.get(u) || null,
            e,
            t,
            a,
            l,
            s
          )
        ), !0;
      case "gotpointercapture":
        return u = s.pointerId, Bo.set(
          u,
          Ho(
            Bo.get(u) || null,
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
  function qp(e) {
    var t = fa(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = d(a), t !== null) {
            e.blockedOn = t, Fe(e.priority, function() {
              Hp(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, Fe(e.priority, function() {
              Hp(a);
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
  function Rs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = Bf(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        _u = l, a.target.dispatchEvent(l), _u = null;
      } else
        return t = da(a), t !== null && Bp(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Vp(e, t, a) {
    Rs(e) && a.delete(t);
  }
  function Ex() {
    If = !1, al !== null && Rs(al) && (al = null), ll !== null && Rs(ll) && (ll = null), il !== null && Rs(il) && (il = null), Lo.forEach(Vp), Bo.forEach(Vp);
  }
  function js(e, t) {
    e.blockedOn === t && (e.blockedOn = null, If || (If = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      Ex
    )));
  }
  var Us = null;
  function Gp(e) {
    Us !== e && (Us = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Us === e && (Us = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], s = e[t + 2];
          if (typeof l != "function") {
            if (Hf(l || a) === null)
              continue;
            break;
          }
          var u = da(a);
          u !== null && (e.splice(t, 3), t -= 3, Sc(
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
  function ji(e) {
    function t(k) {
      return js(k, e);
    }
    al !== null && js(al, e), ll !== null && js(ll, e), il !== null && js(il, e), Lo.forEach(t), Bo.forEach(t);
    for (var a = 0; a < ol.length; a++) {
      var l = ol[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < ol.length && (a = ol[0], a.blockedOn === null); )
      qp(a), a.blockedOn === null && ol.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var s = a[l], u = a[l + 1], p = s[Xt] || null;
        if (typeof u == "function")
          p || Gp(a);
        else if (p) {
          var S = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, p = u[Xt] || null)
              S = p.formAction;
            else if (Hf(s) !== null) continue;
          } else S = p.action;
          typeof S == "function" ? a[l + 1] = S : (a.splice(l, 3), l -= 3), Gp(a);
        }
      }
  }
  function Yp() {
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
  function Pf(e) {
    this._internalRoot = e;
  }
  zs.prototype.render = Pf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, l = xn();
    $p(a, l, e, t, null, null);
  }, zs.prototype.unmount = Pf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      $p(e.current, 2, null, e, null, null), xs(), t[zn] = null;
    }
  };
  function zs(e) {
    this._internalRoot = e;
  }
  zs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = an();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < ol.length && t !== 0 && t < ol[a].priority; a++) ;
      ol.splice(a, 0, e), a === 0 && qp(e);
    }
  };
  var Xp = i.version;
  if (Xp !== "19.3.1")
    throw Error(
      r(
        527,
        Xp,
        "19.3.1"
      )
    );
  ve.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = h(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Nx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: fe,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var $s = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!$s.isDisabled && $s.supportsFiber)
      try {
        An = $s.inject(
          Nx
        ), Gt = $s;
      } catch {
      }
  }
  return Xo.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var a = !1, l = "", s = zg, u = $g, p = Lg;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (p = t.onRecoverableError)), t = Up(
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
      Yp
    ), e[zn] = t.current, yf(e), new Pf(t);
  }, Xo.hydrateRoot = function(e, t, a) {
    if (!c(e)) throw Error(r(299));
    var l = !1, s = "", u = zg, p = $g, S = Lg, k = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (s = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (p = a.onCaughtError), a.onRecoverableError !== void 0 && (S = a.onRecoverableError), a.formState !== void 0 && (k = a.formState)), t = Up(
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
      S,
      Yp
    ), t.context = zp(null), a = t.current, l = xn(), l = we(l), s = Va(l), s.callback = null, Ga(a, s, l), a = l, t.current.lanes = a, Z(t, a), ia(t), e[zn] = t.current, yf(e), new zs(t);
  }, Xo.version = "19.3.1", Xo;
}
var Uv;
function nE() {
  if (Uv) return ed.exports;
  Uv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), ed.exports = tE(), ed.exports;
}
var I0 = nE();
const aE = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}[data-mvu-theme=hd2d]{--mvu-bg: #050d08;--mvu-surface: #08150d;--mvu-surface-2: #0c1d13;--mvu-border: rgba(0, 255, 102, .32);--mvu-text: #f4fce8;--mvu-muted: #9ec4ac;--mvu-accent: #00ff66;--mvu-accent-text: #041208;--mvu-ok: #00ff66;--mvu-warn: #ffcc00;--mvu-err: #ff2e55;--mvu-gold: #ffcc00;--mvu-gold-hi: #ffe97d;--mvu-cyan: #38f2ff;--mvu-inset: #030805}[data-mvu-theme=cyber]{--mvu-bg: #050814;--mvu-surface: #0a1024;--mvu-surface-2: #0f1833;--mvu-border: rgba(56, 242, 255, .34);--mvu-text: #eef6ff;--mvu-muted: #94a3b8;--mvu-accent: #38f2ff;--mvu-accent-text: #050814;--mvu-ok: #38f2ff;--mvu-warn: #f472b6;--mvu-err: #fb7185;--mvu-gold: #f472b6;--mvu-gold-hi: #fbcfe8;--mvu-cyan: #60a5fa;--mvu-inset: #03050c}[data-mvu-theme=parchment]{--mvu-bg: #14100b;--mvu-surface: #1c160f;--mvu-surface-2: #241c13;--mvu-border: rgba(217, 119, 6, .38);--mvu-text: #f5efe6;--mvu-muted: #c2b29f;--mvu-accent: #d97706;--mvu-accent-text: #14100b;--mvu-ok: #d97706;--mvu-warn: #eab308;--mvu-err: #ef4444;--mvu-gold: #eab308;--mvu-gold-hi: #fef08a;--mvu-cyan: #38bdf8;--mvu-inset: #0d0a07}.mvu-touch-btn{min-width:44px;min-height:44px;padding:0 12px;touch-action:manipulation}.mvu-btn-compact{padding:0 10px;font-size:12px}.mvu-btn-warn{background:#f0b90b29;border-color:var(--mvu-warn);color:var(--mvu-gold-hi, #fde18c)}.mvu-btn:disabled{opacity:.48;cursor:not-allowed}.mvu-drawer-tabs{display:flex;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg)}.mvu-drawer-tab{flex:1 1 0;min-height:44px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--mvu-muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 4px;touch-action:manipulation}.mvu-drawer-tab-active{color:var(--mvu-text);border-bottom-color:var(--mvu-accent);background:var(--mvu-surface)}.mvu-dpanel-stack{display:flex;flex-direction:column;gap:10px}.mvu-dpanel{border:1px solid var(--mvu-border);border-radius:10px;background:var(--mvu-bg);overflow:hidden}.mvu-dpanel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--mvu-surface-2);border-bottom:1px solid var(--mvu-border)}.mvu-dpanel-titles{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-title{margin:0;font-size:13px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-subtitle{margin:0;font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-feedback{margin:8px 10px 0;padding:6px 8px;border-radius:6px;border:1px solid var(--mvu-err);font-size:12px}.mvu-dpanel-body{padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-dpanel-section{display:flex;flex-direction:column;gap:8px}.mvu-dpanel-sec-title{font-size:11px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-dpanel-stat{display:flex;flex-direction:column;gap:4px}.mvu-dpanel-row,.mvu-dpanel-kv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.mvu-dpanel-label{color:var(--mvu-muted);font-weight:600}.mvu-dpanel-value{color:var(--mvu-text);font-weight:700}.mvu-dpanel-track{height:7px;border-radius:4px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);overflow:hidden}.mvu-dpanel-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-dpanel-fill-primary{background:var(--mvu-accent)}.mvu-dpanel-fill-warn{background:var(--mvu-warn)}.mvu-dpanel-fill-danger{background:var(--mvu-err)}.mvu-dpanel-tags,.mvu-dpanel-list{display:flex;flex-direction:column;gap:6px}.mvu-dpanel-tag-row,.mvu-dpanel-actions{display:flex;flex-wrap:wrap;gap:6px}.mvu-dpanel-action-wrap{display:inline-flex;align-items:center;gap:4px}.mvu-dpanel-text{margin:0;font-size:12px;line-height:18px;color:var(--mvu-text)}.mvu-dpanel-list-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--mvu-surface);border:1px solid var(--mvu-border)}.mvu-dpanel-list-info{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-item-name{font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-item-detail{font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-divider{border:none;border-top:1px dashed var(--mvu-border);margin:2px 0}.mvu-switch-label{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:12px;font-weight:600;cursor:pointer}.mvu-realm-list{display:flex;flex-direction:column;gap:6px}.mvu-realm-btn{display:flex;align-items:center;justify-content:space-between;width:100%}.mvu-realm-create{display:flex;gap:6px;align-items:center}.mvu-text-input{flex:1 1 auto;min-width:0;min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:13px}.mvu-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mvu-theme-btn{display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;width:100%}.mvu-theme-swatch{width:12px;height:12px;border-radius:3px;border:2px solid transparent;flex-shrink:0}.mvu-stage-cviews{padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-cview-host{border:1px solid var(--mvu-border);border-radius:8px;background:var(--mvu-surface);overflow:hidden}.mvu-cview-error{padding:8px 10px;font-size:12px;color:var(--mvu-err);background:#f6465d1f}.mvu-staged-bar{padding:6px 10px;border-top:1px solid var(--mvu-warn);background:var(--mvu-surface-2);display:flex;flex-direction:column;gap:6px}.mvu-staged-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-staged-summary-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 4px;border:none;background:transparent;color:var(--mvu-text);display:flex;align-items:center;gap:6px;cursor:pointer;text-align:left;font-family:inherit;font-size:12px}.mvu-staged-summary-text{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-staged-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.mvu-staged-item{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mvu-text)}.mvu-staged-item-text{min-width:0;word-break:break-word}.mvu-rich-msg{display:flex;flex-direction:column;gap:8px}.mvu-tag-frame{padding:2px;border-radius:6px;background:linear-gradient(135deg,var(--mvu-accent) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,var(--mvu-inset, var(--mvu-bg)) 100%)}.mvu-tag-frame-war{background:linear-gradient(135deg,var(--mvu-err) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,#3a0812 100%)}.mvu-tag-shell{background:var(--mvu-bg);border-radius:4px;overflow:hidden}.mvu-tag-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:var(--mvu-surface);border-bottom:1px dashed var(--mvu-border)}.mvu-tag-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-tag-gem{width:6px;height:6px;background:var(--mvu-accent);transform:rotate(45deg);flex-shrink:0}.mvu-tag-frame-war .mvu-tag-gem{background:var(--mvu-err)}.mvu-tag-body{padding:8px 10px;display:flex;flex-direction:column;gap:6px}.mvu-tag-check-group{display:flex;flex-direction:column;gap:4px}.mvu-tag-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mvu-tag-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:4px;background:var(--mvu-inset, var(--mvu-surface-2));border:1px solid var(--mvu-border);font-size:11px;font-weight:700;color:var(--mvu-muted);white-space:nowrap}.mvu-tag-pill-accent{border-color:var(--mvu-accent);color:var(--mvu-accent)}.mvu-tag-pill-gold{border-color:var(--mvu-gold, var(--mvu-warn));color:var(--mvu-gold-hi, var(--mvu-warn))}.mvu-tag-pill-crimson{border-color:var(--mvu-err);color:#ff859d}.mvu-tag-pill-cyan{border-color:var(--mvu-cyan, #38f2ff);color:var(--mvu-cyan, #38f2ff)}.mvu-tag-row{padding:6px 8px;background:var(--mvu-surface-2);border-left:3px solid var(--mvu-accent);display:flex;flex-direction:column;gap:3px}.mvu-tag-row-foe{border-left-color:var(--mvu-err)}.mvu-tag-row-gold{border-left-color:var(--mvu-gold, var(--mvu-warn))}.mvu-tag-row-muted{border-left-color:var(--mvu-muted);opacity:.88}.mvu-tag-row-top{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-tag-sub{font-size:11px;line-height:16px;color:var(--mvu-muted);word-break:break-word}.mvu-tag-track{height:6px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow:hidden;margin-top:2px}.mvu-tag-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-tag-fill-mid{background:var(--mvu-warn)}.mvu-tag-fill-foe{background:var(--mvu-err)}.mvu-tag-folded{width:100%;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--mvu-surface);border:1px dashed var(--mvu-border);border-radius:6px;color:var(--mvu-muted);font-family:inherit;font-size:12px;cursor:pointer;touch-action:manipulation}.mvu-time-slate{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);font-size:12px;font-weight:700;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-time-atmo-dusk{border-color:#f59e0b}.mvu-time-atmo-night{border-color:var(--mvu-cyan, #38f2ff)}.mvu-time-sep{color:var(--mvu-muted)}.mvu-time-loc{color:var(--mvu-text)}.mvu-director-card{border:1px dashed var(--mvu-border);border-radius:6px;background:var(--mvu-bg);overflow:hidden}.mvu-director-toggle{width:100%;min-height:44px;padding:6px 10px;border:none;background:transparent;color:var(--mvu-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:inherit;font-size:12px;cursor:pointer;text-align:left;touch-action:manipulation}.mvu-director-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}.mvu-director-preview{color:var(--mvu-muted);opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-director-body{padding:8px 10px;border-top:1px dashed var(--mvu-border);display:flex;flex-direction:column;gap:4px}.mvu-director-line{margin:0;font-size:12px;line-height:18px;color:var(--mvu-muted)}.mvu-console-body{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-inline{width:100%;max-width:100%;height:100%;border-left:none;box-shadow:none}";
function lE(n) {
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
function iE(n) {
  var E;
  const [i, o] = ot.useState(n.initialExpanded ?? !1), [r, c] = ot.useState(!1), [f, d] = ot.useState(or(n.theme)), m = ot.useRef(null), g = n.theme ? or(n.theme) : f, h = (C) => {
    var D;
    d(C), (D = n.onThemeChange) == null || D.call(n, C);
  }, v = n.messages ?? n.initialMessages ?? [], y = (n.customViews ?? []).filter((C) => C.slot === "stage"), b = (n.customViews ?? []).filter((C) => C.slot === "drawer_tab"), _ = n.syncStatus ?? "idle", N = lE(_), x = _ === "sync_failed" || v.some((C) => C.role === "assistant" && C.status === "sync_failed"), w = (E = [...v].reverse().find((C) => C.role === "assistant" && C.status === "sync_failed")) == null ? void 0 : E.turnUid;
  ot.useEffect(() => {
    n.registerController({
      setExpanded: (C) => {
        var D;
        o(C), (D = n.onExpandChange) == null || D.call(n, C);
      },
      clearMarkdownCache: () => {
      }
    });
  }, [n.registerController, n.onExpandChange]), ot.useEffect(() => {
    if (!i) return;
    const C = window.visualViewport;
    if (!C) return;
    let D = 0;
    const M = () => {
      D = 0;
      const O = m.current;
      O && (O.style.height = `${Math.round(C.height)}px`, O.style.top = `${Math.round(C.offsetTop)}px`);
    }, U = () => {
      D === 0 && (D = window.requestAnimationFrame(M));
    };
    return M(), C.addEventListener("resize", U), C.addEventListener("scroll", U), () => {
      C.removeEventListener("resize", U), C.removeEventListener("scroll", U), D !== 0 && window.cancelAnimationFrame(D);
    };
  }, [i]);
  const F = (C) => {
    var D;
    o(C), (D = n.onExpandChange) == null || D.call(n, C);
  };
  if (!i) {
    const C = _ === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : _ === "stale" || _ === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ A.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "data-mvu-theme": g,
        "aria-label": "Open MVU Core Studio",
        onClick: () => F(!0),
        children: [
          /* @__PURE__ */ A.jsx("span", { className: C }),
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
                  className: `mvu-pill mvu-pill-${N.tone}`,
                  "data-mvu-sync-badge": _,
                  children: N.label
                }
              )
            ] }),
            /* @__PURE__ */ A.jsx("p", { className: "mvu-subtitle", children: n.hostLabel })
          ] }),
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-header-actions", children: [
            x && n.onRetryFailed ? /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                "data-mvu-retry-badge": "true",
                onClick: () => {
                  var C;
                  return (C = n.onRetryFailed) == null ? void 0 : C.call(n, w);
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
                onClick: () => F(!1),
                children: "收起控制台"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ A.jsx(
          BC,
          {
            summary: n.stageSummary ?? "等待状态初始化…",
            ...n.stageCues ? { cues: n.stageCues } : {},
            ...n.budgetWarning !== void 0 ? { budgetWarning: n.budgetWarning } : {},
            ...n.walNotice !== void 0 ? { walNotice: n.walNotice } : {}
          }
        ),
        y.length > 0 && n.createCustomViewBridge ? /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: y.map((C) => /* @__PURE__ */ A.jsx(
          pd,
          {
            renderer: C,
            bridge: n.createCustomViewBridge(C)
          },
          C.id
        )) }) : null,
        n.stagedDraft ? /* @__PURE__ */ A.jsx(
          LC,
          {
            stagedDraft: n.stagedDraft,
            ...n.onDiscardStagedDraft ? { onDiscard: n.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ A.jsx("div", { className: "mvu-console-body", "data-mvu-console-body": "true", children: /* @__PURE__ */ A.jsx(
          qC,
          {
            open: !0,
            inline: !0,
            onClose: () => F(!1),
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
            ...n.worldbookStatus !== void 0 ? { worldbookStatus: n.worldbookStatus } : {}
          }
        ) })
      ]
    }
  );
}
function oE(n, i) {
  const o = document.createElement("div");
  o.id = "mvu-core-studio-shadow-host", o.setAttribute("data-mvu-shadow-host", "true"), n.appendChild(o);
  const r = o.attachShadow({ mode: "open" }), c = document.createElement("style");
  c.textContent = aE, r.appendChild(c);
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
  const h = I0.createRoot(f), v = () => {
    h.render(
      /* @__PURE__ */ A.jsx(
        iE,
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
const rE = "neutral-card-stage-v1";
function sE(n) {
  const i = n.tags && n.tags.length > 0 ? `[${n.tags.join("/")}]` : `[${n.type}]`, o = n.actors.length > 0 ? n.actors.join(",") : "scene", r = Object.entries(n.deltas).map(([c, f]) => `${c}=${String(f)}`).join(" ");
  return `${i} ${o}${r ? ` (${r})` : ""}`;
}
function P0(n = 12) {
  const i = Math.max(1, n);
  let o = null;
  const r = [];
  let c = 0;
  return {
    id: rE,
    name: "Neutral Card Stage (V1)",
    socketVersion: Ox,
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
          headline: sE(m)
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
function uE(n = P0()) {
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
const cE = {
  subApiProfileId: "",
  paintApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1,
  theme: "default",
  includePluginGmPrompts: !1,
  subApiExtraNote: "",
  subApiPromptOverrides: {},
  subApiCustomPrompts: []
}, q0 = /* @__PURE__ */ new WeakMap();
function zv() {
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
  return q0.set(o, n.signal), {
    signal: o,
    abort(r) {
      n.abort(r);
    }
  };
}
function fE(n) {
  return q0.get(n);
}
function Ct(n) {
  return typeof n != "object" || n === null || Array.isArray(n) ? null : Object.prototype.toString.call(n) === "[object Object]" ? n : null;
}
function fl(n, i) {
  if (!n) return;
  const o = n[i];
  return typeof o == "string" && o.trim().length > 0 ? o.trim() : void 0;
}
function V0(n) {
  const i = Ct(n.extensionSettings), o = Ct(i == null ? void 0 : i[lu]);
  if (!o) return cE;
  const r = typeof o.subApiProfileId == "string" ? o.subApiProfileId.trim() : "", c = !!o.externalKeyboardEnterSend, f = or(typeof o.theme == "string" ? o.theme : void 0), d = Ct(o.expandedByCharacter), m = {};
  if (d)
    for (const [x, w] of Object.entries(d))
      typeof w == "boolean" && (m[x] = w);
  const g = typeof o.paintApiProfileId == "string" ? o.paintApiProfileId.trim() : "", h = o.includePluginGmPrompts === !0, v = typeof o.subApiExtraNote == "string" ? o.subApiExtraNote : "", y = {}, b = Ct(o.subApiPromptOverrides);
  if (b)
    for (const [x, w] of Object.entries(b)) {
      const F = Ct(w);
      if (!F) continue;
      const E = {
        ...typeof F.enabled == "boolean" ? { enabled: F.enabled } : {},
        ...typeof F.content == "string" ? { content: F.content } : {}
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
      const w = Ct(x);
      if (!w) continue;
      const F = fl(w, "id"), E = typeof w.slot == "string" && _.has(w.slot) ? w.slot : null, C = typeof w.content == "string" ? w.content : "";
      F && E && N.push({
        id: F,
        slot: E,
        enabled: w.enabled !== !1,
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
function dE(n, i) {
  const o = V0(n), r = {
    subApiProfileId: i.subApiProfileId ?? o.subApiProfileId,
    paintApiProfileId: i.paintApiProfileId ?? o.paintApiProfileId,
    expandedByCharacter: i.expandedByCharacter ?? o.expandedByCharacter,
    externalKeyboardEnterSend: i.externalKeyboardEnterSend ?? o.externalKeyboardEnterSend,
    theme: i.theme !== void 0 ? or(i.theme) : o.theme,
    includePluginGmPrompts: i.includePluginGmPrompts ?? o.includePluginGmPrompts,
    subApiExtraNote: i.subApiExtraNote ?? o.subApiExtraNote,
    subApiPromptOverrides: i.subApiPromptOverrides ?? o.subApiPromptOverrides,
    subApiCustomPrompts: i.subApiCustomPrompts ?? o.subApiCustomPrompts
  }, c = Ct(n.extensionSettings);
  return c && (c[lu] = {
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
function $v(n) {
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
function ld(n) {
  return typeof n.characterId == "number" || typeof n.characterId == "string" ? String(n.characterId) : "default";
}
function id(n, i, o) {
  let r = i;
  if (r === void 0 && Array.isArray(n.characters) && n.characterId !== void 0) {
    const d = typeof n.characterId == "number" ? n.characterId : Number.parseInt(n.characterId, 10);
    Number.isInteger(d) && d >= 0 && d < n.characters.length && (r = n.characters[d]);
  }
  const c = r !== void 0 ? k1(r) : null, f = o !== void 0 ? D1(o) : null;
  return O1({
    ...c && c.ok ? { card: c.data } : {},
    ...f && f.ok ? { worldbook: f.data } : {}
  });
}
function mE(n, i) {
  const o = fl(n, "mvu_state_payload");
  return o ? i.decode(o) : null;
}
function gE(n, i, o) {
  const r = [], c = [], f = [], d = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < n.length; g++) {
    const h = n[g];
    if (!h) continue;
    const v = h.is_system ? "system" : h.is_user ? "user" : "assistant", y = typeof h.send_date == "string" ? h.send_date : "", b = typeof h.mes == "string" ? h.mes : "", _ = Ct(h.extra);
    let N = fl(_, "mvu_turn_uid");
    if (!N && Array.isArray(h.swipe_info))
      for (const W of h.swipe_info) {
        const se = Ct(W == null ? void 0 : W.extra), le = fl(se, "mvu_turn_uid");
        if (le) {
          N = le;
          break;
        }
      }
    if (N || (N = Jo("turn", `${o}|${g}|${y}`)), v !== "assistant") {
      const W = {
        turnUid: N,
        role: v,
        status: "idle",
        content: b,
        state: null,
        sendDate: y
      };
      r.push(W), d.set(N, g), f.push({
        id: `${N}-${g}`,
        role: v,
        text: b,
        turnUid: N
      });
      continue;
    }
    const x = Array.isArray(h.swipes) && h.swipes.length > 0 ? h.swipes : [b], w = typeof h.swipe_id == "number" && h.swipe_id >= 0 && h.swipe_id < x.length ? h.swipe_id : 0, F = /* @__PURE__ */ new Set(), E = [], C = [];
    for (let W = 0; W < x.length; W++) {
      const se = x[W] ?? "", le = Array.isArray(h.swipe_info) ? h.swipe_info[W] : void 0, ue = Ct(le == null ? void 0 : le.extra) ?? (W === w ? _ : null), ge = typeof (le == null ? void 0 : le.send_date) == "string" && le.send_date.length > 0 ? le.send_date : y;
      let V = fl(ue, "mvu_swipe_uid") ?? "", ne = !1;
      (!V || F.has(V)) && (V && F.has(V) && (ne = !0, m.push(g)), V = Jo(
        "swipe",
        `${N}|${W}|${ge}|${_n(se)}`
      )), F.add(V);
      let te = ne ? null : mE(ue, i);
      const ie = _n(se);
      let G = "idle";
      te ? te.meta.contentFingerprint !== ie ? G = "stale" : G = te.meta.status : ne && (G = "syncing_state", te = null), E.push({
        swipeUid: V,
        mirroredTurnUid: N,
        sendDate: ge,
        content: se,
        contentFingerprint: ie,
        status: G,
        state: te
      }), C.push({
        swipeIndex: W,
        sendDate: ge,
        content: se,
        existingEnvelope: te
      });
    }
    const D = E[w] ?? E[0], M = D ? D.content : b, U = D ? D.state : null, O = D ? D.status : "idle", X = D ? D.swipeUid : `${N}_s0`, re = {
      turnUid: N,
      role: "assistant",
      status: O,
      content: M,
      state: U,
      activeSwipeUid: X,
      sendDate: (D == null ? void 0 : D.sendDate) ?? y,
      swipes: E
    };
    r.push(re), d.set(N, g), c.push({
      messageIndex: g,
      role: "assistant",
      sendDate: (D == null ? void 0 : D.sendDate) ?? y,
      content: M,
      activeSwipeIndex: w,
      swipes: C,
      existingEnvelope: U
    }), f.push({
      id: `${N}-${X}`,
      role: "assistant",
      text: M,
      turnUid: N,
      status: O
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
function od(n, i, o) {
  var v;
  let r, c = 0;
  if (i.state) {
    const y = o.encode(i.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    r = y.payload, c = y.byteLength;
  }
  const f = i.activeSwipeUid ?? `${i.turnUid}_s0`, d = Bx(i.turnUid, f, r);
  Ct(n.extra) || (n.extra = {});
  const m = Ct(n.extra);
  m && (m.mvu_turn_uid = d.mvu_turn_uid, m.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? m.mvu_state_payload = d.mvu_state_payload : delete m.mvu_state_payload);
  const g = Array.isArray(n.swipes) ? n.swipes.length : 0, h = typeof n.swipe_id == "number" && n.swipe_id >= 0 ? n.swipe_id : 0;
  if (g > 0 || Array.isArray(n.swipe_info)) {
    const y = Math.max(g, ((v = n.swipe_info) == null ? void 0 : v.length) ?? 0, h + 1);
    Array.isArray(n.swipe_info) || (n.swipe_info = []);
    for (let b = 0; b < y; b++) {
      n.swipe_info[b] || (n.swipe_info[b] = {});
      const _ = n.swipe_info[b];
      if (!_) continue;
      Ct(_.extra) || (_.extra = {});
      const N = Ct(_.extra);
      N && (N.mvu_turn_uid = i.turnUid, b === h && (N.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? N.mvu_state_payload = d.mvu_state_payload : delete N.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: c };
}
function G0(n) {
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
function hE(n) {
  return async (i) => {
    if (i.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const o = n.getFreshContext(), c = n.getSettings().subApiProfileId;
    if (c.length > 0 && o.ConnectionManagerRequestService && typeof o.ConnectionManagerRequestService.sendRequest == "function") {
      const d = fE(i.signal), m = {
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
        rawText: G0(g),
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
    throw new Error("No SillyTavern sub-API transport available (ConnectionManagerRequestService / generateQuietPrompt missing)");
  };
}
function pE(n) {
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
        return G0(g);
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
const vE = `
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
function yE(n, i) {
  const o = i == null ? void 0 : i.list().map((r) => r.tagName);
  return AC(n, o).filter(
    (r) => r.kind === "fight" || r.kind === "character" || r.kind === "time" || r.kind === "custom"
  );
}
function bE(n) {
  return ot.createElement(
    "div",
    { className: "mvu-floor-cards", "data-mvu-theme": n.theme },
    n.segments.map((i, o) => {
      var r;
      if (i.kind === "fight")
        return ot.createElement(NC, { key: `f-${o}`, data: i.parsed });
      if (i.kind === "character")
        return ot.createElement(TC, { key: `c-${o}`, data: i.parsed, raw: i.raw });
      if (i.kind === "time")
        return ot.createElement(MC, { key: `t-${o}`, data: i.parsed });
      if (i.kind === "custom") {
        const c = (r = n.tagRegistry) == null ? void 0 : r.get(i.tagName);
        return c ? ot.createElement(
          "div",
          { key: `x-${o}` },
          c.render(i.raw, {
            tagName: i.tagName,
            unclosed: i.unclosed
          })
        ) : ot.createElement(kC, {
          key: `x-${o}`,
          tagName: i.tagName,
          raw: i.raw
        });
      }
      return null;
    })
  );
}
function xE(n = () => typeof document < "u" ? document.getElementById("chat") : null, i) {
  const o = /* @__PURE__ */ new Map(), r = (d) => {
    const m = o.get(d);
    m && (m.root.unmount(), m.hostEl.remove(), o.delete(d));
  };
  return { syncFloors: (d, m = "default") => {
    const g = n();
    if (!g) return 0;
    const h = /* @__PURE__ */ new Set();
    let v = 0;
    const y = or(m);
    for (const b of d) {
      const _ = yE(b.content, i);
      if (_.length === 0) {
        r(b.messageIndex);
        continue;
      }
      const N = g.querySelector(`.mes[mesid="${b.messageIndex}"]`);
      if (!N)
        continue;
      h.add(b.messageIndex);
      const x = `${y}:${_n(b.content)}`, w = o.get(b.messageIndex);
      if (w && w.fingerprint === x && w.hostEl.isConnected) {
        v++;
        continue;
      }
      w && r(b.messageIndex);
      const F = document.createElement("div");
      F.setAttribute("data-mvu-floor-card-host", String(b.messageIndex));
      const E = F.attachShadow({ mode: "open" }), C = document.createElement("style");
      C.textContent = vE, E.appendChild(C);
      const D = document.createElement("div");
      E.appendChild(D);
      const M = N.querySelector(".mes_text");
      M && M.parentNode ? M.parentNode.insertBefore(F, M.nextSibling) : N.appendChild(F);
      const U = I0.createRoot(D);
      U.render(ot.createElement(bE, { segments: _, theme: y, ...i ? { tagRegistry: i } : {} })), o.set(b.messageIndex, { hostEl: F, root: U, fingerprint: x }), v++;
    }
    for (const b of [...o.keys()])
      h.has(b) || r(b);
    return v;
  }, dispose: () => {
    for (const d of [...o.keys()])
      r(d);
  } };
}
function SE(n, i) {
  const o = (n || "Char").trim().replace(/[^\p{L}\p{N}_-]+/gu, "_").slice(0, 24) || "Char", r = _n(i || "default-chat").slice(0, 8);
  return `MVU_${o}_${r}`;
}
function Lv() {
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
function _E(n, i) {
  var r;
  const o = [];
  for (const c of n) {
    const f = c.name.trim();
    if (!f) continue;
    const d = `[LOC_DOSSIER // ${f}]`, m = `${d}
${((r = c.summary) == null ? void 0 : r.trim()) || "已探索地标"}${c.danger === "danger" ? " [曾发生交锋]" : ""}`;
    o.push({
      name: d,
      comment: d,
      keys: [f],
      key: [f],
      content: m,
      enabled: !0,
      disable: !1,
      constant: !1,
      strategy: { type: "selective", keys: [f] },
      order: 50
    });
  }
  for (const c of i) {
    const f = c.name.trim();
    if (!f) continue;
    const d = `[CHAR_DOSSIER // ${f}]`, m = [
      f,
      ...(c.keywords ?? []).map((h) => h.trim()).filter((h) => h.length > 0 && h !== f)
    ], g = c.chronicle && c.chronicle.length > 0 ? `
【近期经历】
${c.chronicle.map((h) => `- [${h.time || "近期"}] ${h.text}`).join(`
`)}` : "";
    o.push({
      name: d,
      comment: d,
      keys: m,
      key: m,
      content: `${d}
${c.dossier.trim()}${g}`,
      enabled: !0,
      disable: !1,
      constant: !1,
      strategy: { type: "selective", keys: m },
      order: 52
    });
  }
  return o;
}
function Bv(n) {
  return (n.name ?? n.comment ?? "").trim();
}
function Hv(n, i) {
  const o = [...n];
  for (const r of i) {
    const c = Bv(r), f = o.findIndex((d) => Bv(d) === c);
    f >= 0 ? o[f] = { ...o[f], ...r } : o.push(r);
  }
  return o;
}
async function AE(n) {
  var d, m;
  const { api: i } = n, o = SE(n.characterName, n.chatId), r = _E(n.locations, n.characters);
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
      i.updateWorldbookWith(o, (g) => Hv(g, r))
    ), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: r.length };
  if (i.getWorldbook && i.replaceWorldbook) {
    let g = [];
    try {
      g = await Promise.resolve(i.getWorldbook(o));
    } catch {
      g = [];
    }
    const h = Hv(g, r);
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
const CE = /\[InitVar\]([\s\S]*?)(?:\[\/InitVar\]|$)/i;
function $i(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Iv(n) {
  if (!n) return null;
  const i = CE.exec(n);
  if (!i || !i[1]) return null;
  const o = i[1].trim(), r = o.indexOf("{"), c = o.lastIndexOf("}");
  if (r < 0 || c <= r) return null;
  try {
    const f = JSON.parse(o.slice(r, c + 1));
    if ($i(f))
      return f;
  } catch {
    return null;
  }
  return null;
}
function EE(n) {
  const i = {}, o = {}, r = {}, c = {}, f = {}, d = {}, m = n.环境;
  $i(m) && (typeof m.时间 == "string" && m.时间.trim() && (o.time = m.时间.trim(), d.time = m.时间.trim()), typeof m.地点 == "string" && m.地点.trim() && (o.location = m.地点.trim(), d.location = m.地点.trim()), typeof m.当前目标 == "string" && m.当前目标.trim() && (o.currentGoal = m.当前目标.trim()), typeof m.地点简记 == "string" && m.地点简记.trim() && (o.locationNote = m.地点简记.trim(), d.locationSummary = m.地点简记.trim()));
  const g = n.主角;
  if ($i(g)) {
    typeof g.金钱 == "number" && Number.isFinite(g.金钱) && (i.goldSet = Math.max(0, Math.floor(g.金钱)));
    const _ = g.精力或法力 ?? g.精力 ?? g.法力;
    typeof _ == "number" && Number.isFinite(_) && (c.mpSet = Math.max(0, Math.floor(_))), typeof g.当前武器 == "string" && g.当前武器.trim() && (f.equippedWeapon = g.当前武器.trim(), c.weapon = g.当前武器.trim()), typeof g.当前防具 == "string" && g.当前防具.trim() && (f.equippedArmor = g.当前防具.trim(), c.armor = g.当前防具.trim());
    for (const [N, x] of Object.entries(g))
      N.endsWith("(底线)") && typeof x == "number" && Number.isFinite(x) && (r[N] = { current: Math.max(0, Math.round(x)) });
  }
  const h = n.道具;
  if ($i(h)) {
    const _ = {};
    for (const [N, x] of Object.entries(h))
      typeof x == "number" && Number.isFinite(x) && x > 0 && (_[N] = Math.floor(x));
    Object.keys(_).length > 0 && (f.inventorySet = _);
  }
  const v = n.状态Buff;
  if ($i(v)) {
    const _ = {};
    for (const [N, x] of Object.entries(v))
      typeof x == "string" && x.trim() && (_[N] = x.trim());
    Object.keys(_).length > 0 && (i.buffsSet = _);
  }
  const y = n.技能;
  if ($i(y)) {
    const _ = {};
    for (const [N, x] of Object.entries(y))
      typeof x == "string" && x.trim() && (_[N] = x.trim());
    Object.keys(_).length > 0 && (i.skillsSet = _);
  }
  Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r);
  const b = {};
  return Object.keys(i).length > 0 && (b["mvu-base"] = i), Object.keys(c).length > 0 && (b["d20-combat"] = c), Object.keys(f).length > 0 && (b["items-economy"] = f), Object.keys(d).length > 0 && (b.atlas = d), b;
}
function NE(n) {
  return n === "swipe" || n === "regenerate" || n === "continue" || n === "impersonate" ? n : "normal";
}
function TE(n) {
  return n.eventTypes ?? n.event_types ?? {};
}
function ME() {
  return {
    now: () => Date.now(),
    setTimeout: (n, i) => globalThis.setTimeout(n, i),
    clearTimeout: (n) => {
      typeof n == "number" && globalThis.clearTimeout(n);
    }
  };
}
function Xs(n) {
  return typeof n == "number" && Number.isInteger(n) && n >= 0 ? n : typeof n == "string" && /^\d+$/.test(n) ? Number.parseInt(n, 10) : null;
}
function kE() {
  return {
    id: "masic-v810",
    name: "Masic v8.1.0 Rulepack",
    description: "Built-in Masic v8.1.0 RPG rulepack preset (D20 combat, items/economy, atlas, memory codex).",
    registerDefaultPlugins(n) {
      n(SS());
    },
    registerPackPlugins(n) {
      n(XS()), n(y_()), n(H_()), n(uA()), n(NA());
    },
    createCustomViews: () => [lC()],
    mainGmPromptPacks: [YA],
    subApiPromptPacks: [XA],
    createDslRoutes: IA
  };
}
function DE(n, i) {
  var yl, Ua, Qi, pr;
  const o = typeof n == "function" ? n : () => n, r = i && typeof i == "object" && "nodeType" in i ? { mountTarget: i } : i ?? {}, c = r.rulepackPreset ?? kE(), f = c.mainGmPromptPacks ?? [], d = c.subApiPromptPacks ?? [], m = ((yl = c.createDslRoutes) == null ? void 0 : yl.call(c)) ?? [], g = lu, h = r.scheduler ?? ME(), v = ou(), y = o();
  let b = id(y);
  const _ = Vv({
    createAbortController: zv
  }), N = h1({
    world: b,
    codec: v,
    tokenManager: _
  }), x = n0(), w = QC(), F = uE(P0()), E = zC(), C = /* @__PURE__ */ new Map(), D = [];
  let M = 0, U = !1, O = [], X = /* @__PURE__ */ new Map(), re = [], W = [], se = !1, le = "idle", ue = `WAL 就绪 (${w.getBackend()})`;
  const ge = async (L) => {
    M++;
    try {
      return await L();
    } finally {
      M--;
    }
  }, ee = () => V0(o()), V = (L) => dE(o(), L), ne = hE({
    getFreshContext: o,
    getSettings: ee,
    runWithQuietReentrancyGuard: ge
  }), te = mS({
    scheduler: h,
    createAbortController: zv,
    requestSubApi: ne,
    debounceMs: r.debounceMs ?? iu,
    ...r.timeoutMs !== void 0 ? { timeoutMs: r.timeoutMs } : {},
    ...r.maxRetries !== void 0 ? { maxRetries: r.maxRetries } : {},
    diagnostics: x,
    validateToken: (L) => _.validate(L)
  }), ie = (L) => {
    const K = o();
    typeof K.setExtensionPrompt == "function" && K.setExtensionPrompt(g, L, 1, 0);
  }, G = (L) => {
    if (N.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const K = N.formatSummaries(L), Z = Object.values(K).filter((xe) => xe.length > 0);
    return Z.length > 0 ? Z.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, R = () => {
    const L = zi(O, "normal", O.length);
    return L.ancestorState ? {
      envelope: L.ancestorState,
      baseTurnUid: L.ancestorState.meta.turnUid,
      baseSwipeUid: L.ancestorState.meta.swipeUid
    } : {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  }, ae = () => {
    const L = zi(O, "normal", O.length);
    return G(L.ancestorState);
  }, de = () => {
    const L = zi(O, "normal", O.length);
    return N.formatSummaries(L.ancestorState);
  }, T = () => Object.values(N.getCircuitStates()), I = () => {
    const L = N.getRealmManager();
    return N.listPluginIds().map((K) => {
      const Z = N.getPluginManifest(K);
      return {
        pluginId: K,
        displayName: (Z == null ? void 0 : Z.displayName) ?? K,
        ...(Z == null ? void 0 : Z.description) !== void 0 ? { description: Z.description } : {},
        scope: (Z == null ? void 0 : Z.scope) ?? "global",
        criticality: (Z == null ? void 0 : Z.criticality) ?? "critical",
        extractionMode: (Z == null ? void 0 : Z.extractionMode) ?? "subapi",
        toggleable: (Z == null ? void 0 : Z.toggleable) ?? !0,
        enabled: L.isModuleEnabledFlag(K)
      };
    });
  }, oe = () => {
    const L = R();
    return N.buildDeclarativePanels(L.envelope);
  }, ce = (L, K, Z) => {
    const xe = R(), Re = N.dispatchAction({
      pluginId: L,
      actionType: K,
      ...Z !== void 0 ? { params: Z } : {},
      baseEnvelope: xe.envelope,
      baseTurnUid: xe.baseTurnUid,
      baseSwipeUid: xe.baseSwipeUid,
      nowMs: h.now(),
      persistToStagedDraft: !0
    });
    return Re.ok && Ce(), Re;
  }, z = (L) => $C({
    pluginId: L.pluginId,
    slot: L.slot,
    getSnapshot: () => {
      var Z;
      const K = N.getStagedDraftManager().getDraft();
      return K ? K.draftNamespaces : ((Z = R().envelope) == null ? void 0 : Z.namespaces) ?? {};
    },
    dispatchAction: (K, Z, xe) => {
      const Re = ce(K, Z, xe);
      return Re.ok ? { ok: !0 } : { ok: !1, reason: Re.reason ?? Re.failureCode ?? "DISPATCH_FAILED" };
    }
  }), ye = (L = "normal", K) => {
    var an, Fe;
    const Z = Px(O, L, O.length), xe = N.getStagedDraftManager().getDraft() !== null;
    if (Z.clearPrompt && !xe || N.getActivePluginIds().length === 0)
      return null;
    const Re = ((an = Z.ancestorState) == null ? void 0 : an.meta.turnUid) ?? "turn_0", Ie = ((Fe = Z.ancestorState) == null ? void 0 : Fe.meta.swipeUid) ?? "swipe_turn_0_0", je = O.slice(-6).map((Ge) => ({
      role: Ge.role,
      content: Ge.content
    })), we = ee(), st = Lv() !== null;
    return N.assembleContext({
      baseEnvelope: Z.ancestorState,
      turnUid: Re,
      swipeUid: Ie,
      recentMessages: je,
      ...K !== void 0 ? { queryText: K } : {},
      includeDicePool: !0,
      includePluginGmPrompts: we.includePluginGmPrompts,
      includeDynamicCodex: !st,
      promptPacks: f,
      promptOverrides: we.subApiPromptOverrides
    });
  };
  let he = null;
  const fe = xE();
  let ve = "idle", Ne = "idle", nt = null, dt = null, rt = null, He = null, Te = "", yt = null, Pt;
  const Kt = () => {
    var K;
    const L = N.getStagedDraftManager().getDraft();
    return L ? L.draftNamespaces : ((K = R().envelope) == null ? void 0 : K.namespaces) ?? null;
  }, Xn = (L, K) => {
    const Z = Lv();
    if (!Z) return;
    const xe = K.namespaces.atlas;
    if (typeof xe != "object" || xe === null || Array.isArray(xe)) return;
    const Re = xe, Ie = Re.nodes, je = Re.roster, we = [];
    if (typeof Ie == "object" && Ie !== null && !Array.isArray(Ie)) {
      for (const Fe of Object.values(Ie))
        if (typeof Fe == "object" && Fe !== null && typeof Fe.name == "string") {
          const Ge = Fe;
          we.push({
            name: String(Ge.name),
            ...typeof Ge.summary == "string" ? { summary: Ge.summary } : {},
            ...typeof Ge.danger == "string" ? { danger: Ge.danger } : {}
          });
        }
    }
    const st = [];
    if (typeof je == "object" && je !== null && !Array.isArray(je)) {
      for (const Fe of Object.values(je))
        if (typeof Fe == "object" && Fe !== null && typeof Fe.name == "string") {
          const Ge = Fe;
          st.push({
            name: String(Ge.name),
            dossier: typeof Ge.dossier == "string" ? Ge.dossier : "",
            ...Array.isArray(Ge.keywords) ? { keywords: Ge.keywords.filter((ht) => typeof ht == "string") } : {}
          });
        }
    }
    if (we.length === 0 && st.length === 0) return;
    const an = b.characterId || ld(o());
    AE({
      api: Z,
      characterName: an,
      chatId: L,
      locations: we,
      characters: st
    }).then((Fe) => {
      Fe.ok && (yt = `已同步 ${Fe.bookName}（+${Fe.upsertedCount} 条绿灯条目${Fe.forkedFrom ? ` · 分叉自 ${Fe.forkedFrom}` : ""}）`, he == null || he.update({ worldbookStatus: yt }));
    });
  }, sa = () => {
    if (!He) return;
    const L = [...O].reverse().find((Z) => Z.role === "assistant" && Z.content.trim().length > 0);
    if (!L) return;
    const K = `${L.turnUid}:${L.activeSwipeUid ?? ""}:${_n(L.content)}`;
    K !== Te && (Te = K, He(L.content));
  }, Ce = () => {
    var Re;
    const L = ae(), K = ee(), Z = $v(o());
    F.dispatchFrame({
      world: b,
      summary: L,
      cues: W,
      budgetWarning: se,
      walNotice: ue
    }), sa();
    const xe = [];
    for (const Ie of O) {
      if (Ie.role !== "assistant") continue;
      const je = X.get(Ie.turnUid);
      je !== void 0 && xe.push({ messageIndex: je, content: Ie.content });
    }
    fe.syncFloors(xe, K.theme), he == null || he.update({
      messages: [...re],
      stageSummary: L,
      stageCues: W,
      budgetWarning: se,
      syncStatus: le,
      pluginSummaries: de(),
      circuitStates: T(),
      diagnostics: x.list(),
      walNotice: ue,
      stateSnapshot: Kt(),
      worldbookStatus: yt,
      theme: K.theme,
      subApiProfiles: Z,
      subApiProfileId: K.subApiProfileId,
      paintApiProfileId: K.paintApiProfileId,
      includePluginGmPrompts: K.includePluginGmPrompts,
      subApiPromptPacks: d,
      subApiPromptOverrides: K.subApiPromptOverrides,
      subApiCustomPrompts: K.subApiCustomPrompts,
      subApiExtraNote: K.subApiExtraNote,
      hd2dStageStatus: ve,
      studioPaintStatus: Ne,
      visualNotice: nt,
      enableStructuredCards: !0,
      declarativePanels: oe(),
      customViews: E.listAll(),
      createCustomViewBridge: z,
      modules: I(),
      realms: N.getRealmManager().listRealms(),
      activeRealmId: ((Re = N.getActiveRealm()) == null ? void 0 : Re.realmId) ?? null,
      stagedDraft: N.getStagedDraftManager().getDraft()
    });
  }, nn = () => {
    re = O.map((L, K) => ({
      id: `${L.turnUid}-${L.activeSwipeUid ?? K}`,
      role: L.role,
      text: L.content,
      turnUid: L.turnUid,
      ...L.role === "assistant" ? { status: L.status } : {}
    }));
  }, _e = () => {
    const L = o(), K = L.chatId ?? "default-chat", Z = Array.isArray(L.chat) ? L.chat : [], xe = gE(Z, v, K);
    return O = [...xe.floors], X = new Map(xe.floorIndexToMessageIndex), re = [...xe.shellMessages], { chatId: K, hostSnapshots: xe.hostSnapshots };
  }, Xe = () => {
    if (N.listPluginIds().length === 0 || O.length === 0 || zi(O, "normal", O.length).ancestorState !== null) return !1;
    const K = O.findIndex((Fe) => Fe.role === "assistant");
    if (K < 0) return !1;
    const Z = O[K];
    if (!Z) return !1;
    let xe = null;
    for (const Fe of b.loreEntries)
      if (xe = Iv(Fe), xe) break;
    if (xe || (xe = Iv(Z.content)), !xe) return !1;
    const Re = EE(xe);
    if (Object.keys(Re).length === 0) return !1;
    const Ie = Z.activeSwipeUid ?? `${Z.turnUid}_s0`, je = _.issueToken({
      floorTurnUid: Z.turnUid,
      swipeUid: Ie
    }), we = N.commitTurn({
      turnUid: Z.turnUid,
      swipeUid: Ie,
      content: Z.content,
      updatedAtMs: h.now(),
      ancestorState: null,
      rawDeltas: Re,
      token: je
    });
    if (we.status !== "committed" || !we.envelope) return !1;
    const st = Po(Z, Ie, "committed", we.envelope);
    O[K] = st, le = "committed";
    const an = X.get(Z.turnUid);
    if (an !== void 0) {
      const Fe = o(), Ge = Array.isArray(Fe.chat) ? Fe.chat[an] : void 0;
      Ge && od(Ge, st, v);
    }
    return nn(), !0;
  }, ct = async () => {
    const L = o();
    typeof L.saveChat == "function" ? await L.saveChat() : typeof L.saveChatConditional == "function" && await L.saveChatConditional();
  }, qt = (L) => {
    N.registerPlugin(L), C.set(L.id, {
      id: L.id,
      extractionSpec: L.extractionSpec
    }), Ce();
  }, ua = (L) => {
    const K = N.unregisterPlugin(L);
    return C.delete(L), K && Ce(), K;
  }, dn = (L) => {
    E.register(L), Ce();
  };
  if (r.registerDefaultPlugin !== !1 && ((Ua = c.registerDefaultPlugins) == null || Ua.call(c, qt)), r.registerV2DefaultPack === !0) {
    c.registerPackPlugins(qt);
    for (const L of ((Qi = c.createCustomViews) == null ? void 0 : Qi.call(c)) ?? [])
      dn(L);
  }
  const gl = async (L, K = {}) => {
    var da;
    if (U) return null;
    const Z = o(), Re = (Array.isArray(Z.chat) ? Z.chat : [])[L];
    if (!Re || Re.is_user || Re.is_system)
      return null;
    const Ie = _e(), je = O.findIndex((Nt) => X.get(Nt.turnUid) === L);
    if (je < 0) return null;
    const we = O[je];
    if (!we || we.role !== "assistant") return null;
    const st = we.activeSwipeUid ?? `${we.turnUid}_s0`, an = zi(O, "regenerate", je), Fe = G(an.ancestorState);
    O[je] = Po(we, st, "syncing_state", null), le = "syncing_state", nn(), Ce();
    const Ge = _.issueToken({
      floorTurnUid: we.turnUid,
      swipeUid: st
    }), ht = new Set(N.getSubApiExtractablePluginIds()), Xt = [...C.values()].filter((Nt) => ht.has(Nt.id)), zn = ee(), Zi = ((da = K.overrideHint) == null ? void 0 : da.trim()) ?? "", vr = {
      ancestorSummary: Fe,
      latestStory: we.content,
      plugins: Xt,
      token: Ge,
      promptPacks: d,
      dslRoutes: m,
      promptOverrides: zn.subApiPromptOverrides,
      customPrompts: zn.subApiCustomPrompts,
      ...zn.subApiExtraNote.trim().length > 0 ? { extraNote: zn.subApiExtraNote.trim() } : {},
      ...Zi.length > 0 ? { overrideHint: Zi } : {}
    }, ca = K.debounced ? await te.scheduleDebounced(vr) : await te.executeNow(vr);
    if (U || !_.validate(Ge).valid)
      return {
        turnUid: we.turnUid,
        swipeUid: st,
        status: "stale",
        summary: ae(),
        cues: W,
        budgetWarning: se,
        subApiResult: ca
      };
    if (!ca.ok) {
      const Nt = ca.floorStatusSuggestion, Cn = O[je];
      return Cn && (O[je] = Po(Cn, st, Nt, null)), le = Nt, nn(), Ce(), {
        turnUid: we.turnUid,
        swipeUid: st,
        status: Nt,
        summary: ae(),
        cues: W,
        budgetWarning: se,
        subApiResult: ca
      };
    }
    const mn = N.commitTurn({
      turnUid: we.turnUid,
      swipeUid: st,
      content: we.content,
      updatedAtMs: h.now(),
      ancestorState: an.ancestorState,
      rawDeltas: ca.deltas,
      token: Ge
    });
    if (mn.status !== "committed" || !mn.envelope) {
      const Nt = mn.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", Cn = O[je];
      return Cn && (O[je] = Po(Cn, st, Nt, null)), le = Nt, nn(), Ce(), {
        turnUid: we.turnUid,
        swipeUid: st,
        status: Nt,
        summary: ae(),
        cues: W,
        budgetWarning: se,
        subApiResult: ca
      };
    }
    const Fn = Po(
      O[je] ?? we,
      st,
      "committed",
      mn.envelope
    );
    O[je] = Fn, W = mn.stageCues, se = mn.budgetWarning, le = "committed";
    const bl = o(), xl = Array.isArray(bl.chat) ? bl.chat[L] : void 0;
    xl && od(xl, Fn, v).ok && await ct();
    const fa = p1(
      Ie.chatId,
      Fn.sendDate ?? new Date(h.now()).toISOString(),
      Fn.content,
      mn.envelope,
      h.now()
    );
    return await w.append(fa), ue = `WAL 已写入 (${w.getBackend()})`, Xn(Ie.chatId, mn.envelope), nn(), Ce(), {
      turnUid: we.turnUid,
      swipeUid: st,
      status: "committed",
      summary: ae(),
      cues: mn.stageCues,
      budgetWarning: mn.budgetWarning,
      subApiResult: ca
    };
  }, Yi = async (L) => {
    _e();
    const K = [...O].reverse().find((xe) => xe.role === "assistant");
    if (!K) return null;
    const Z = X.get(K.turnUid);
    return Z === void 0 ? null : gl(Z, {
      debounced: !1,
      ...L ? { overrideHint: L } : {}
    });
  }, hl = async (L) => {
    const K = X.get(L);
    return K === void 0 ? null : gl(K, { debounced: !1 });
  }, pl = async (L, K) => {
    const Z = await w.recoverForChat(L, K);
    if (Z.recoveries.length > 0) {
      const xe = o(), Re = Array.isArray(xe.chat) ? xe.chat : [];
      let Ie = !1;
      for (const je of Z.recoveries) {
        const we = Re[je.messageIndex];
        if (!we) continue;
        const st = {
          turnUid: je.entry.envelope.meta.turnUid,
          content: typeof we.mes == "string" ? we.mes : "",
          state: je.entry.envelope,
          activeSwipeUid: je.entry.envelope.meta.swipeUid,
          sendDate: je.entry.sendDate
        };
        od(we, st, v).ok && (Ie = !0);
      }
      Ie && (await ct(), _e()), ue = `WAL 已补写恢复 ${Z.recoveries.length} 条状态`, Ce();
    }
    return Z;
  }, Fl = (...L) => {
    const K = typeof L[0] == "string" ? L[0] : "normal", Z = !!L[2], xe = NE(K), Ie = Ix({
      dryRun: Z,
      rawType: K,
      quietReentrancyDepth: M
    });
    if (D.push({
      timestampMs: Date.now(),
      rawType: K,
      dryRun: Z,
      quietReentrancyDepth: M,
      skippedByGuard: Ie,
      argTypes: L.map((we) => we === null ? "null" : typeof we)
    }), Ie)
      return;
    const je = ye(xe);
    !je || je.combinedPrompt.trim().length === 0 ? ie("") : ie(je.combinedPrompt), xe !== "impersonate" && (le = "streaming", Ce());
  }, ur = (...L) => {
    const K = o(), Z = Array.isArray(K.chat) ? K.chat : [], xe = Xs(L[0]) ?? Z.length - 1;
    xe < 0 || xe >= Z.length || gl(xe, { debounced: !1 });
  }, cr = (...L) => {
    const K = o(), Z = Array.isArray(K.chat) ? K.chat : [], xe = Xs(L[0]) ?? Z.length - 1;
    if (xe < 0 || xe >= Z.length) return;
    _e();
    const Re = O.find((Ie) => X.get(Ie.turnUid) === xe);
    if (!(!Re || Re.role !== "assistant")) {
      if (Re.status === "committed" && Re.state) {
        le = "committed", nn(), Ce();
        return;
      }
      gl(xe, { debounced: !0 });
    }
  }, Vt = (...L) => {
    const K = Xs(L[0]);
    if (K !== null && K < O.length) {
      const Z = O[K];
      Z && (O = [...Vx(O, Z.turnUid, h.now()).floors]);
    }
    _e(), Ce();
  }, fr = (...L) => {
    var Re;
    const K = Xs(L[0]), Z = o(), xe = Array.isArray(Z.chat) ? Z.chat : [];
    if (K !== null && K < O.length && xe[K]) {
      const Ie = O[K], je = typeof ((Re = xe[K]) == null ? void 0 : Re.mes) == "string" ? xe[K].mes : "";
      if (Ie) {
        O = [...qx(O, Ie.turnUid, je, h.now()).floors], le = "stale", nn(), Ce();
        return;
      }
    }
    _e(), Ce();
  }, Xi = (L, K) => {
    const Z = L.trim() || `动态副本-${N.getRealmManager().listRealms().length + 1}`, Re = {
      realmId: Jo(
        "realm",
        `${Z}|${h.now()}|${N.getRealmManager().listRealms().length}`
      ),
      name: Z,
      kind: "realm",
      createdAtMs: h.now(),
      ...K !== void 0 ? { rulesPrompt: K } : {}
    }, Ie = N.enterRealm(Re);
    return Ce(), Ie;
  }, Fi = () => {
    ie(""), _.advanceChatEpoch("chat_changed"), te.cancelPending(), N.getStagedDraftManager().discard(), N.exitRealm();
    const L = o();
    b = id(L), F.resetActive(), W = [], se = !1, le = "idle";
    const { chatId: K, hostSnapshots: Z } = _e();
    Xe(), ue = `切聊已清空注入 (${w.getBackend()})`, Ce(), Z.length > 0 && pl(K, Z);
  }, vl = () => dt || (ve = "loading", nt = "正在按需加载 HD-2D 像素剧场…", Ce(), dt = (async () => {
    try {
      const L = await import("./src-CqZzx22P.js"), K = L.createHd2dStageRenderer(
        Pt ? { worldAdapters: Pt } : {}
      );
      Pt = K.suite.worldAdapters, He = (xe) => K.enqueueFromText(xe), Te = "";
      const Z = L.createHd2dStageCustomView({
        controller: K
      });
      return F.register(K), F.setActive(K.id), ve = "ready", nt = "HD-2D 像素剧场已按需就绪", dn(Z), K.id;
    } catch (L) {
      throw dt = null, ve = "error", nt = `HD-2D 剧场加载失败：${L instanceof Error ? L.message : String(L)}`, Ce(), L;
    }
  })(), dt), dr = () => rt || (Ne = "loading", nt = "正在按需加载 1D 像素工坊…", Ce(), rt = (async () => {
    try {
      const L = await import("./src-C9qRl6dN.js"), K = pE({
        getFreshContext: o,
        getSettings: ee,
        runWithQuietReentrancyGuard: ge
      }), Z = L.createStudioPaintCustomView({
        ...Pt ? { worldAdapters: Pt } : {},
        painterFetcher: K
      });
      return Ne = "ready", nt = "1D 像素工坊已就绪（请切至「视图」标签页打开）", dn(Z), Z.id;
    } catch (L) {
      throw rt = null, Ne = "error", nt = `1D 像素工坊加载失败：${L instanceof Error ? L.message : String(L)}`, Ce(), L;
    }
  })(), rt), jn = ee(), pu = ld(y), vu = jn.expandedByCharacter[pu] ?? !1;
  r.mountTarget && (he = oE(r.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V2)",
    initialExpanded: vu,
    messages: re,
    stageSummary: ae(),
    stageCues: W,
    pluginSummaries: de(),
    circuitStates: T(),
    diagnostics: x.list(),
    syncStatus: le,
    walNotice: ue,
    theme: jn.theme,
    onThemeChange: (L) => {
      V({ theme: L }), Ce();
    },
    subApiProfiles: $v(y),
    subApiProfileId: jn.subApiProfileId,
    onSelectSubApiProfile: (L) => {
      V({ subApiProfileId: L.trim() }), Ce();
    },
    paintApiProfileId: jn.paintApiProfileId,
    onSelectPaintApiProfile: (L) => {
      V({ paintApiProfileId: L.trim() }), Ce();
    },
    includePluginGmPrompts: jn.includePluginGmPrompts,
    onToggleIncludePluginGmPrompts: (L) => {
      V({ includePluginGmPrompts: L }), Ce();
    },
    subApiPromptPacks: d,
    subApiPromptOverrides: jn.subApiPromptOverrides,
    onUpdatePromptOverride: (L, K) => {
      const Z = ee();
      V({
        subApiPromptOverrides: {
          ...Z.subApiPromptOverrides,
          [L]: K
        }
      }), Ce();
    },
    onResetPromptOverride: (L) => {
      const Z = { ...ee().subApiPromptOverrides };
      delete Z[L], V({ subApiPromptOverrides: Z }), Ce();
    },
    subApiCustomPrompts: jn.subApiCustomPrompts,
    onChangeSubApiCustomPrompts: (L) => {
      V({ subApiCustomPrompts: L }), Ce();
    },
    subApiExtraNote: jn.subApiExtraNote,
    onChangeSubApiExtraNote: (L) => {
      V({ subApiExtraNote: L }), Ce();
    },
    onRecompileCurrentFloor: (L) => {
      Yi(L);
    },
    hd2dStageStatus: ve,
    studioPaintStatus: Ne,
    visualNotice: nt,
    onLoadHd2dStage: () => {
      vl();
    },
    onLoadStudioPaint: () => {
      dr();
    },
    enableStructuredCards: !0,
    declarativePanels: oe(),
    customViews: E.listAll(),
    createCustomViewBridge: z,
    modules: I(),
    realms: N.getRealmManager().listRealms(),
    activeRealmId: ((pr = N.getActiveRealm()) == null ? void 0 : pr.realmId) ?? null,
    stagedDraft: N.getStagedDraftManager().getDraft(),
    onSend: (L) => {
      const K = o(), Z = typeof document < "u" ? document.getElementById("send_textarea") : null;
      Z instanceof HTMLTextAreaElement && (Z.value = L, Z.dispatchEvent(new Event("input", { bubbles: !0 })));
      const xe = typeof document < "u" ? document.getElementById("send_but") : null;
      xe instanceof HTMLElement ? xe.click() : typeof K.generate == "function" && K.generate("normal");
    },
    onSwipe: () => {
      var K;
      const L = o();
      typeof ((K = L.swipe) == null ? void 0 : K.right) == "function" ? L.swipe.right() : typeof L.generate == "function" && L.generate("swipe");
    },
    onRetryFailed: (L) => {
      if (L) {
        hl(L);
        return;
      }
      const K = [...O].reverse().find((Z) => Z.role === "assistant" && (Z.status === "sync_failed" || Z.status === "stale"));
      K && hl(K.turnUid);
    },
    onResetCircuit: (L) => {
      N.resetPluginCircuit(L), Ce();
    },
    onClearDiagnostics: () => {
      x.clear(), Ce();
    },
    onDispatchAction: (L, K, Z) => {
      ce(L, K, Z);
    },
    onToggleModule: (L, K) => {
      N.setModuleEnabled(L, K), Ce();
    },
    onSwitchRealm: (L) => {
      const K = N.getRealmManager().listRealms().find((Z) => Z.realmId === L);
      K ? N.enterRealm(K) : N.exitRealm(), Ce();
    },
    onCreateRealm: (L) => {
      Xi(L);
    },
    onDiscardStagedDraft: () => {
      N.getStagedDraftManager().discard(), Ce();
    },
    onExpandChange: (L) => {
      const K = o(), Z = ld(K), xe = ee();
      V({
        expandedByCharacter: {
          ...xe.expandedByCharacter,
          [Z]: L
        }
      });
    }
  }));
  const An = TE(y), Gt = An.GENERATION_STARTED ?? "generation_started", Un = An.MESSAGE_RECEIVED ?? "message_received", Yt = An.MESSAGE_SWIPED ?? "message_swiped", mr = An.MESSAGE_DELETED ?? "message_deleted", gr = An.MESSAGE_EDITED ?? "message_edited", hr = An.CHAT_CHANGED ?? "chat_id_changed", wt = y.eventSource;
  wt && (wt.on(Gt, Fl), wt.on(Un, ur), wt.on(Yt, cr), wt.on(mr, Vt), wt.on(gr, fr), wt.on(hr, Fi));
  const Ra = _e();
  return Xe(), Ce(), Ra.hostSnapshots.length > 0 && pl(Ra.chatId, Ra.hostSnapshots), {
    promptKey: g,
    walStore: w,
    stageRendererRegistry: F,
    customViewRegistry: E,
    registerPlugin: qt,
    unregisterPlugin: ua,
    getRegisteredPluginIds: () => [...C.keys()],
    registerCustomView: dn,
    registerStageRenderer: (L) => F.register(L),
    setActiveStageRenderer: (L) => F.setActive(L),
    mountLazyStagePack: async (L) => {
      const K = await L();
      return F.register(K.stageRenderer), F.setActive(K.stageRenderer.id), K.stageView ? dn(K.stageView) : Ce(), K.stageRenderer.id;
    },
    mountLazyCustomView: async (L) => {
      const K = await L();
      return dn(K), K.id;
    },
    loadHd2dStage: vl,
    loadStudioPaint: dr,
    setModuleEnabled: (L, K) => {
      const Z = N.setModuleEnabled(L, K);
      return Z.ok && Ce(), Z;
    },
    getModuleToggleItems: I,
    enterRealm: (L) => {
      const K = N.enterRealm(L);
      return Ce(), K;
    },
    createDynamicRealm: Xi,
    exitRealm: () => {
      N.exitRealm(), Ce();
    },
    listRealms: () => N.getRealmManager().listRealms(),
    getActiveRealm: () => N.getActiveRealm(),
    dispatchAction: ce,
    getStagedDraft: () => N.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const L = N.getStagedDraftManager().discard();
      return L && Ce(), L;
    },
    buildDeclarativePanels: oe,
    assemblePromptContext: ye,
    getFloors: () => [...O],
    getActiveSummary: ae,
    getCircuitStates: T,
    getDiagnostics: () => x.list(),
    clearDiagnostics: () => {
      x.clear(), Ce();
    },
    getSettings: ee,
    updateSettings: V,
    getWorldDomain: () => b,
    loadWorldDomain: (L, K) => (b = id(o(), L, K), Ce(), b),
    getRecordedGenerations: () => [...D],
    setPromptContext: ie,
    runWithQuietReentrancyGuard: ge,
    syncAssistantFloor: gl,
    recompileCurrentFloor: Yi,
    retryFailedFloor: hl,
    recoverChatWal: pl,
    dispose: () => {
      if (!U) {
        if (U = !0, ie(""), _.dispose(), te.dispose(), N.dispose(), wt) {
          const L = (K, Z) => {
            typeof wt.removeListener == "function" ? wt.removeListener(K, Z) : typeof wt.off == "function" && wt.off(K, Z);
          };
          L(Gt, Fl), L(Un, ur), L(Yt, cr), L(mr, Vt), L(gr, fr), L(hr, Fi);
        }
        F.disposeAll(), He = null, Te = "", fe.dispose(), w.dispose(), he == null || he.dispose();
      }
    }
  };
}
let Fs = null;
function OE() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const n = window.SillyTavern;
  return !n || typeof n.getContext != "function" ? null : (Fs && Fs.dispose(), Fs = DE(
    () => {
      var i, o;
      return ((o = (i = window.SillyTavern) == null ? void 0 : i.getContext) == null ? void 0 : o.call(i)) ?? {};
    },
    { mountTarget: document.body, registerV2DefaultPack: !0 }
  ), Fs);
}
if (typeof window < "u" && typeof document < "u") {
  const n = () => {
    OE();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", n) : n();
}
export {
  wE as C,
  cE as D,
  Ox as S,
  SE as a,
  OE as b,
  EE as c,
  DE as d,
  zv as e,
  xE as f,
  pE as g,
  yE as h,
  id as i,
  gE as j,
  od as k,
  $v as l,
  Lv as m,
  Iv as p,
  V0 as r,
  AE as s,
  dE as w
};

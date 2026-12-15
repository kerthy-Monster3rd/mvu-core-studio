const Lo = "clock.tick";
const OE = 1;
function pd(n, i) {
  const o = i == null ? void 0 : i[n.id], r = (o == null ? void 0 : o.enabled) !== void 0 ? o.enabled : n.defaultEnabled, c = typeof (o == null ? void 0 : o.content) == "string", f = c ? o.content : n.content, d = (o == null ? void 0 : o.enabled) !== void 0 && o.enabled !== n.defaultEnabled || c && o.content !== n.content;
  return { section: n, enabled: r, content: f, isCustomized: d };
}
function vd() {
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
function ll(n) {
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
const kx = 8 * 1024, Dx = 16 * 1024, lu = "mvu_core_studio", Ox = 3, iu = 600, yd = 3, od = 6, wx = 1;
function Pv(n, i = 2166136261) {
  let o = i >>> 0;
  for (let r = 0; r < n.length; r++)
    o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
}
function Fo(n, i = 2166136261) {
  return Pv(n, i).toString(16).padStart(8, "0");
}
function Rx(n) {
  return n.replace(/\r\n?/g, `
`).trim();
}
function xn(n) {
  const i = Rx(n), o = Fo(i, 2166136261), r = Fo(`${i.length}${i}`, 2654435769);
  return `${o}${r}`;
}
function jx(n) {
  let i = n >>> 0;
  return () => {
    i = i + 1831565813 >>> 0;
    let o = Math.imul(i ^ i >>> 15, 1 | i);
    return o = o + Math.imul(o ^ o >>> 7, 61 | o) ^ o, ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function Ko(n, i, o = 0) {
  const r = n.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", c = xn(`${r}:${o}:${i}`);
  return `${r}-${c}`;
}
function et(n) {
  if (typeof n != "object" || n === null || Array.isArray(n))
    return !1;
  const i = Object.getPrototypeOf(n);
  return i === Object.prototype || i === null;
}
function Rt(n, i = 32) {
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
        for (let p = 0; p < c.length; p++) {
          const h = r(c[p], `${f}[${p}]`, d + 1);
          if (!h.ok)
            return o.delete(c), h;
        }
        return o.delete(c), { ok: !0 };
      }
      if (!et(c))
        return {
          ok: !1,
          reason: "UNSUPPORTED_OBJECT",
          path: f,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      o.add(c);
      const g = Object.keys(c);
      for (const p of g) {
        const h = r(c[p], `${f}.${p}`, d + 1);
        if (!h.ok)
          return o.delete(c), h;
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
function _e(n) {
  const i = /* @__PURE__ */ new Set(), o = (r) => {
    if (!(typeof r != "object" || r === null) && !i.has(r)) {
      if (i.add(r), Array.isArray(r)) {
        for (const c of r)
          o(c);
        Object.freeze(r);
        return;
      }
      if (et(r)) {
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
function qe(n, i = 32) {
  const o = Rt(n, i);
  if (!o.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${o.path}: ${o.detail}`);
  const r = (c) => {
    if (c === null || typeof c != "object")
      return c;
    if (Array.isArray(c))
      return c.map((f) => r(f));
    if (et(c)) {
      const f = {};
      for (const d of Object.keys(c))
        f[d] = r(c[d]);
      return f;
    }
    return c;
  };
  return r(n);
}
const Ux = "mvu-full-snapshot-v1";
function zx(n) {
  return n === "idle" || n === "streaming" || n === "syncing_state" || n === "committed" || n === "sync_failed" || n === "stale";
}
function $x(n) {
  if (!et(n))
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
function Lx(n) {
  if (!et(n))
    return null;
  const i = n.turn, o = n.elapsedHours, r = n.elapsedMinutes;
  return typeof i != "number" || !Number.isInteger(i) || i < 0 || typeof o != "number" || !Number.isFinite(o) || o < 0 || typeof r != "number" || !Number.isFinite(r) || r < 0 ? null : { turn: i, elapsedHours: o, elapsedMinutes: r };
}
function Bx(n) {
  if (!et(n))
    return null;
  const i = n.turnUid, o = n.swipeUid, r = n.contentFingerprint, c = n.status, f = n.updatedAtMs, d = $x(n.schemaVersions);
  if (typeof i != "string" || i.length === 0 || typeof o != "string" || o.length === 0 || typeof r != "string" || r.length === 0 || !zx(c) || typeof f != "number" || !Number.isFinite(f) || f < 0 || d === null)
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
    const h = Lx(n.logicalClock);
    if (h === null)
      return null;
    p = h;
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
    ...p !== void 0 ? { logicalClock: p } : {}
  };
}
function If(n) {
  if (!et(n))
    return null;
  const i = Bx(n.meta);
  if (i === null)
    return null;
  const o = n.namespaces;
  if (!et(o) || !Rt(o).ok)
    return null;
  const c = {};
  for (const f of Object.keys(o))
    c[f] = qe(o[f]);
  return _e({
    meta: i,
    namespaces: c
  });
}
function ou(n) {
  const i = kx, o = Dx;
  if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o < i)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: Ux,
    encode(r) {
      const c = Rt(r);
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
      const f = If(r);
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
      const d = JSON.stringify(f), m = ll(d);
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
          return If(c);
        } catch {
          return null;
        }
      }
      return If(r);
    }
  };
}
function Hx(n, i, o) {
  return o !== void 0 ? {
    mvu_turn_uid: n,
    mvu_swipe_uid: i,
    mvu_state_payload: o
  } : {
    mvu_turn_uid: n,
    mvu_swipe_uid: i
  };
}
function Bo(n, i, o, r) {
  var g;
  const c = Ix(n);
  let f = !1;
  const d = c.map((p) => p.swipeUid !== i ? p : (f = !0, {
    ...p,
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
function Ix(n) {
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
function qx(n) {
  return n.dryRun || n.rawType === "quiet" || n.quietReentrancyDepth > 0;
}
function Ri(n, i, o) {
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
  const r = Ri(n, i, o);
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
function Vv(n, i) {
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
function Vx(n, i, o, r) {
  const c = n.findIndex((h) => h.turnUid === i);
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
    floors: n.map((h, y) => {
      var b;
      if (y < c)
        return h;
      if (y === c) {
        const _ = (b = h.swipes) == null ? void 0 : b.map((D) => {
          if (h.activeSwipeUid !== void 0 && D.swipeUid !== h.activeSwipeUid)
            return D;
          const x = D.state ? {
            meta: {
              ...D.state.meta,
              contentFingerprint: m,
              status: h.role === "assistant" ? "stale" : D.state.meta.status,
              updatedAtMs: r
            },
            namespaces: D.state.namespaces
          } : null;
          return {
            ...D,
            content: o,
            contentFingerprint: m,
            status: h.role === "assistant" ? "stale" : D.status,
            state: x
          };
        });
        if (h.role === "assistant") {
          g.push(h.turnUid);
          const D = h.state ? {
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
            state: D,
            ..._ ? { swipes: _ } : {}
          };
        }
        return {
          ...h,
          content: o,
          ..._ ? { swipes: _ } : {}
        };
      }
      return h.role === "assistant" && h.status !== "idle" ? (g.push(h.turnUid), Vv(h, r)) : h;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function Gx(n, i, o) {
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
    !m || d === r || (d > r && m.role === "assistant" && m.status !== "idle" ? (c.push(m.turnUid), f.push(Vv(m, o))) : f.push(m));
  }
  return {
    floors: f,
    staleTurnUids: c,
    changed: !0
  };
}
function Gv(n) {
  const i = (n == null ? void 0 : n.createAbortController) ?? vd, o = (n == null ? void 0 : n.swipeDebounceMs) ?? iu;
  let r = 1, c = 0;
  const f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), m = (g) => {
    const p = [...d.values()];
    d.clear();
    for (const h of p)
      h.controller.abort(g);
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
      const h = i(), y = {
        chatEpoch: r,
        generationToken: c,
        floorTurnUid: g.floorTurnUid,
        swipeUid: g.swipeUid,
        signal: h.signal
      };
      return d.set(c, { token: y, controller: h }), y;
    },
    validate(g) {
      if (g.chatEpoch !== r)
        return { valid: !1, reason: "CHAT_EPOCH_MISMATCH" };
      const p = f.get(g.floorTurnUid);
      return p === void 0 || g.generationToken !== p ? { valid: !1, reason: "GENERATION_SUPERSEDED" } : g.signal.aborted ? { valid: !1, reason: "SIGNAL_ABORTED" } : { valid: !0 };
    },
    invalidateFloor(g, p = "floor_invalidated") {
      f.delete(g);
      let h = 0;
      for (const [y, b] of d.entries())
        b.token.floorTurnUid === g && (d.delete(y), b.controller.abort(p), h++);
      return h;
    },
    advanceChatEpoch(g = "chat_changed") {
      return r += 1, c = 0, f.clear(), m(g), r;
    },
    completeToken(g) {
      const p = d.get(g.generationToken);
      p && p.token.chatEpoch === g.chatEpoch && d.delete(g.generationToken);
    },
    dispose() {
      f.clear(), m("disposed");
    }
  };
}
const bd = _e([
  { tagName: "think", minDepth: 0, mode: "strip" }
]);
function Yx(n, i) {
  const o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const c = r.tagName.trim().toLowerCase();
    c && o.set(c, r);
  }
  for (const r of i) {
    const c = r.tagName.trim().toLowerCase();
    c && o.set(c, r);
  }
  return _e([...o.values()]);
}
function Xx(n) {
  return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Fx(n, i) {
  const o = Xx(i.tagName.trim());
  if (!o)
    return n;
  const r = new RegExp(`<${o}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${o}>`, "gi"), c = i.mode === "collapse" ? i.placeholder ?? "" : "";
  return n.replace(r, c);
}
function Kx(n, i, o = bd) {
  let r = n;
  for (const c of o)
    i >= c.minDepth && (r = Fx(r, c));
  return r.replace(/\n{3,}/g, `

`).trim();
}
function Qx(n, i = bd) {
  const o = n.length;
  return _e(
    n.map((r, c) => {
      const f = o - 1 - c;
      return {
        role: r.role,
        content: Kx(r.content, f, i)
      };
    })
  );
}
const Kp = [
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
function Yv(n, i, o = 0, r = "mvu-v2-rng") {
  const c = Number.isInteger(o) && o >= 0 ? o : 0, f = Pv(`${r}${n}${i}${c}`), d = jx(f), m = () => d(), g = (y, b) => {
    const _ = Math.ceil(Math.min(y, b)), D = Math.floor(Math.max(y, b));
    if (D <= _)
      return _;
    const x = D - _ + 1;
    return _ + Math.floor(d() * x);
  };
  return {
    nextFloat: m,
    nextInt: g,
    rollDice: (y, b) => {
      const _ = Math.max(0, Math.min(64, Math.floor(y))), D = Math.max(2, Math.min(1e3, Math.floor(b))), x = [];
      for (let O = 0; O < _; O++)
        x.push(g(1, D));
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
function Zx(n) {
  var D;
  const i = n.salt ?? "mvu-v2-dice-pool", o = Math.max(0, Math.min(20, Math.floor(n.d20Count ?? 6))), r = Math.max(0, Math.min(20, Math.floor(n.d100Count ?? 3))), c = Math.max(0, Math.min(12, Math.floor(n.damageCountPerDie ?? 4))), f = Math.max(0, Math.min(Kp.length, Math.floor(n.mbtiCount ?? 3))), d = Yv(n.turnUid, n.swipeUid, 0, i), m = d.rollDice(o, 20), g = d.rollDice(r, 100), p = {
    d4: d.rollDice(c, 4),
    d6: d.rollDice(c, 6),
    d8: d.rollDice(c, 8),
    d10: d.rollDice(c, 10),
    d12: d.rollDice(c, 12)
  }, h = [...Kp], y = [];
  for (let x = 0; x < f && h.length > 0; x++) {
    const O = d.nextInt(0, h.length - 1), K = h[O];
    K !== void 0 && (y.push(K), h.splice(O, 1));
  }
  const b = [];
  if (n.customDice && n.customDice.length > 0)
    for (const x of n.customDice) {
      const O = Math.max(2, Math.min(1e3, Math.floor(x.sides))), K = Math.max(0, Math.min(20, Math.floor(x.count)));
      if (K === 0) continue;
      const E = ((D = x.label) == null ? void 0 : D.trim()) || `d${O}`;
      b.push({
        label: E,
        sides: O,
        rolls: d.rollDice(K, O)
      });
    }
  const _ = {};
  m.length > 0 && (_.d20 = m), g.length > 0 && (_.d100 = g);
  for (const [x, O] of Object.entries(p))
    O.length > 0 && (_[x] = O);
  for (const x of b)
    _[x.label] = x.rolls;
  return _e({
    seedKey: `${n.turnUid}:${n.swipeUid}`,
    pools: _,
    d20: m,
    d100: g,
    damageDice: p,
    ...b.length > 0 ? { customDice: b } : {},
    mbtiCandidates: y
  });
}
function Jx(n) {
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
const Wx = 4096;
function e1(n) {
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
function t1(n, i) {
  return n.scope === "global" ? !0 : n.scope === "hub" ? i === null : !(i === null || n.realmId !== void 0 && n.realmId !== i.realmId);
}
function n1(n, i) {
  for (const o of i) {
    const r = o.trim().toLowerCase();
    if (r.length > 0 && n.includes(r))
      return !0;
  }
  return !1;
}
function a1(n) {
  const i = n.activeRealm ?? null, o = n.includePluginGmPrompts !== !1, r = n.includeDynamicCodex !== !1, c = [], f = [];
  if (o) {
    const ne = new Set(n.activeModulePrompts.map((re) => re.pluginId)), X = /* @__PURE__ */ new Set(), ee = [];
    for (const re of n.promptPacks ?? [])
      for (const V of re.sections) {
        if (V.target !== "main_gm" || V.linkedPluginId && (X.add(V.linkedPluginId), !ne.has(V.linkedPluginId)))
          continue;
        const w = pd(V, n.promptOverrides);
        if (!w.enabled) continue;
        const le = w.content.trim();
        le && ee.push({
          order: V.order,
          id: V.linkedPluginId ?? V.id,
          content: le
        });
      }
    const W = [
      ...ee.map((re) => ({ ...re, raw: !0 })),
      ...n.activeModulePrompts.filter((re) => !X.has(re.pluginId) && re.gmPrompt.trim().length > 0).map((re) => ({
        order: re.order,
        id: re.pluginId,
        content: re.gmPrompt.trim(),
        raw: !1
      }))
    ].sort((re, V) => re.order !== V.order ? re.order - V.order : re.id < V.id ? -1 : re.id > V.id ? 1 : 0);
    for (const re of W)
      f.push(re.id), c.push(re.raw ? re.content : `[MODULE:${re.id}]
${re.content}`);
  }
  i != null && i.rulesPrompt && i.rulesPrompt.trim().length > 0 && c.push(`[REALM:${i.realmId}]
${i.rulesPrompt.trim()}`);
  const d = c.join(`

`), m = ll(d), g = n.recentMessages ?? [], p = [];
  for (const ne of n.activeModulePrompts)
    ne.denoiseRules && p.push(...ne.denoiseRules);
  const h = n.denoiseRules ? n.denoiseRules : Yx(bd, p), y = Qx(g, h), b = Math.max(1, Math.floor(n.codexScanWindow ?? 4)), D = y.slice(-b).map((ne) => ne.content);
  n.queryText && n.queryText.trim().length > 0 && D.push(n.queryText), i && D.push(i.name, i.realmId);
  const x = D.join(`
`).toLowerCase(), O = [];
  if (r)
    for (const ne of n.dynamicCodexEntries ?? []) {
      if (!t1(ne, i))
        continue;
      const X = ne.content.trim();
      X && O.push({
        id: ne.id,
        keys: ne.keys,
        alwaysOn: !!ne.alwaysOn,
        priority: ne.priority,
        content: X
      });
    }
  for (const ne of n.staticWorldbookEntries ?? []) {
    const X = e1(ne);
    X !== null && O.push(X);
  }
  O.sort((ne, X) => ne.priority !== X.priority ? X.priority - ne.priority : ne.id < X.id ? -1 : ne.id > X.id ? 1 : 0);
  const K = Math.max(0, Math.floor(n.maxCodexBytes ?? Wx)), E = [], A = [];
  let k = 0;
  for (const ne of O) {
    if (!(ne.alwaysOn || n1(x, ne.keys)))
      continue;
    const ee = `[CODEX:${ne.id}]
${ne.content}`, W = A.length > 0 ? 2 : 0, re = ll(ee);
    k + W + re > K || (A.push(ee), E.push(ne.id), k += W + re);
  }
  const T = A.join(`

`), j = ll(T), z = [];
  n.logicalClock && z.push(
    `[LOGICAL_CLOCK] Turn ${n.logicalClock.turn} | +${n.logicalClock.elapsedHours}h ${n.logicalClock.elapsedMinutes}m`
  );
  const Y = Object.entries(n.activeSummaries ?? {}).filter(([, ne]) => ne.trim().length > 0).sort(([ne], [X]) => ne < X ? -1 : ne > X ? 1 : 0);
  if (Y.length > 0) {
    const ne = Y.map(([X, ee]) => `- ${X}: ${ee.trim()}`);
    z.push(`[LIVE_STATE]
${ne.join(`
`)}`);
  }
  const oe = n.pendingFacts ?? [];
  if (oe.length > 0) {
    const ne = oe.map(
      (X) => `- (#${X.seq} ${X.pluginId}.${X.actionType}) ${X.summary}`
    );
    z.push(`[EXECUTED_ACTIONS]
${ne.join(`
`)}`);
  }
  const te = n.dicePool ?? null;
  te !== null && z.push(Jx(te));
  const se = z.join(`

`), ae = ll(se), ge = [d, T, se].filter((ne) => ne.length > 0).join(`

`);
  return _e({
    layerA: {
      text: d,
      byteLength: m,
      includedPluginIds: f
    },
    layerB: {
      text: T,
      byteLength: j,
      denoisedMessages: y,
      recalledCodexIds: E
    },
    layerC: {
      text: se,
      byteLength: ae,
      pendingFactCount: oe.length,
      dicePool: te
    },
    combinedPrompt: ge,
    totalBytes: ll(ge)
  });
}
function l1(n) {
  const i = (n == null ? void 0 : n.scope) ?? "global", o = (n == null ? void 0 : n.criticality) ?? "critical", r = (n == null ? void 0 : n.extractionMode) ?? "subapi", c = (n == null ? void 0 : n.toggleable) ?? !0, f = (n == null ? void 0 : n.defaultEnabled) ?? !0, d = n == null ? void 0 : n.order, m = typeof d == "number" && Number.isFinite(d) ? Math.floor(d) : 100, g = n != null && n.customViewSlots ? [...n.customViewSlots] : [], p = n != null && n.emits ? [...n.emits] : [], h = n != null && n.listens ? [...n.listens] : [];
  return _e({
    scope: i,
    criticality: o,
    extractionMode: r,
    toggleable: c,
    defaultEnabled: f,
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
function i1(n) {
  if (!n.realmId || n.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const i = Rt(n);
  if (!i.ok)
    throw new TypeError(`RealmStateSlot is not JSON-serializable at ${i.path}: ${i.detail}`);
  const o = qe(n);
  return _e(o);
}
function o1() {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  let r = null;
  const c = (d) => {
    var h, y;
    const m = n.get(d);
    if (!m || !(i.get(d) ?? m.defaultEnabled))
      return !1;
    const p = r !== null ? o.get(r) ?? null : null;
    return p !== null ? (h = p.disabledModuleIds) != null && h.includes(d) ? !1 : (y = p.enabledModuleIds) != null && y.includes(d) ? !0 : m.scope === "global" || m.scope === "realm" : m.scope === "global" || m.scope === "hub";
  }, f = (d) => {
    const m = [];
    for (const [g, p] of n.entries())
      d != null && d.has(g) || c(g) && m.push({ id: g, order: p.order });
    return m.sort((g, p) => g.order !== p.order ? g.order - p.order : g.id < p.id ? -1 : g.id > p.id ? 1 : 0), m.map((g) => g.id);
  };
  return {
    registerModule(d, m) {
      const g = l1(m);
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
      const m = i1(d);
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
      for (const p of m)
        d[p] = i.get(p) ?? ((g = n.get(p)) == null ? void 0 : g.defaultEnabled) ?? !0;
      return _e(d);
    },
    restoreToggles(d) {
      for (const [m, g] of Object.entries(d)) {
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
const Qp = _e({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function r1(n) {
  return et(n) ? typeof n.turn == "number" && Number.isInteger(n.turn) && n.turn >= 0 && typeof n.elapsedHours == "number" && Number.isFinite(n.elapsedHours) && n.elapsedHours >= 0 && typeof n.elapsedMinutes == "number" && Number.isFinite(n.elapsedMinutes) && n.elapsedMinutes >= 0 : !1;
}
function s1(n) {
  return !(!et(n) || typeof n.factId != "string" || n.factId.length === 0 || typeof n.seq != "number" || !Number.isInteger(n.seq) || n.seq < 1 || typeof n.pluginId != "string" || n.pluginId.length === 0 || typeof n.actionType != "string" || n.actionType.length === 0 || typeof n.summary != "string" || typeof n.createdAtMs != "number" || !Number.isFinite(n.createdAtMs) || n.createdAtMs < 0 || n.tags !== void 0 && (!Array.isArray(n.tags) || !n.tags.every((i) => typeof i == "string")) || n.payload !== void 0 && !et(n.payload));
}
function u1(n) {
  if (!et(n) || typeof n.baseTurnUid != "string" || typeof n.baseSwipeUid != "string" || typeof n.actionSeq != "number" || !Number.isInteger(n.actionSeq) || n.actionSeq < 0 || typeof n.updatedAtMs != "number" || !Number.isFinite(n.updatedAtMs) || n.updatedAtMs < 0 || n.activeRealmId !== null && typeof n.activeRealmId != "string" || !r1(n.logicalClock) || !et(n.draftNamespaces) || !Array.isArray(n.pendingFacts) || !n.pendingFacts.every(s1) || !Rt(n).ok)
    return null;
  const o = qe(n);
  return _e(o);
}
function c1() {
  let n = null;
  const i = (o, r) => n !== null && n.baseTurnUid === o && n.baseSwipeUid === r;
  return {
    getDraft() {
      return n;
    },
    isCompatibleWith: i,
    commitDraftStep(o) {
      const r = Rt(o.draftNamespaces);
      if (!r.ok)
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${r.path}: ${r.detail}`
        );
      const c = i(o.baseTurnUid, o.baseSwipeUid) ? n : null, f = ((c == null ? void 0 : c.actionSeq) ?? 0) + 1, d = [
        ...(c == null ? void 0 : c.pendingFacts) ?? [],
        ...o.appendedFacts
      ], m = _e({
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
        draftNamespaces: qe(o.draftNamespaces),
        pendingFacts: qe(d)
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
      const c = u1(r);
      return c === null ? null : (n = c, c);
    }
  };
}
function wl(n) {
  return n instanceof Error ? n.message || n.name : String(n);
}
function f1(n, i) {
  const o = typeof i.turnsDelta == "number" && Number.isFinite(i.turnsDelta) ? Math.max(0, Math.floor(i.turnsDelta)) : 0, r = typeof i.hoursDelta == "number" && Number.isFinite(i.hoursDelta) ? Math.max(0, Math.floor(i.hoursDelta)) : 0, c = typeof i.minutesDelta == "number" && Number.isFinite(i.minutesDelta) ? Math.max(0, Math.floor(i.minutesDelta)) : 0, f = n.elapsedMinutes + c, d = Math.floor(f / 60), m = f % 60;
  return {
    turn: n.turn + o,
    elapsedHours: n.elapsedHours + r + d,
    elapsedMinutes: m
  };
}
function Zp(n) {
  return n.turn > 0 || n.elapsedHours > 0 || n.elapsedMinutes > 0;
}
function d1(n) {
  return et(n) ? !!(n.rejected === !0 && typeof n.reason == "string" || Object.prototype.hasOwnProperty.call(n, "nextState")) : !1;
}
function m1(n) {
  const i = Rt(n);
  if (!i.ok)
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${i.path}: ${i.detail}`);
  const o = n.metadata !== void 0 ? qe(n.metadata) : void 0, r = {
    worldId: n.worldId,
    characterId: n.characterId,
    loreEntries: [...n.loreEntries],
    ...o !== void 0 ? { metadata: o } : {}
  };
  return _e(r);
}
function g1(n) {
  return n === "neutral" || n === "positive" || n === "warning" || n === "critical";
}
function Ls(n) {
  if (!Array.isArray(n))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const i = [];
  for (let o = 0; o < n.length; o++) {
    const r = n[o];
    if (!et(r))
      return { ok: !1, message: `StageCue[${o}] must be a plain object` };
    if (typeof r.type != "string" || r.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${o}].type must be a non-empty string` };
    if (!Array.isArray(r.actors) || !r.actors.every((g) => typeof g == "string"))
      return { ok: !1, message: `StageCue[${o}].actors must be a string array` };
    if (!g1(r.tone))
      return { ok: !1, message: `StageCue[${o}].tone is invalid` };
    if (!et(r.deltas))
      return { ok: !1, message: `StageCue[${o}].deltas must be a plain object` };
    const c = {};
    for (const g of Object.keys(r.deltas)) {
      const p = r.deltas[g];
      if (typeof p == "number") {
        if (!Number.isFinite(p))
          return { ok: !1, message: `StageCue[${o}].deltas.${g} must be finite` };
        c[g] = p;
      } else if (typeof p == "string" || typeof p == "boolean")
        c[g] = p;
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
      if (!et(r.payload))
        return { ok: !1, message: `StageCue[${o}].payload must be a plain object` };
      const g = Rt(r.payload);
      if (!g.ok)
        return {
          ok: !1,
          message: `StageCue[${o}].payload is not serializable at ${g.path}: ${g.detail}`
        };
      const p = qe(r.payload);
      if (!et(p))
        return { ok: !1, message: `StageCue[${o}].payload failed clone validation` };
      d = p;
    }
    const m = {
      type: r.type,
      actors: [...r.actors],
      deltas: c,
      tone: r.tone,
      ...f !== void 0 ? { tags: f } : {},
      ...d !== void 0 ? { payload: d } : {}
    };
    i.push(_e(m));
  }
  return { ok: !0, cues: _e(i) };
}
function Jp(n, i, o, r, c, f, d, m) {
  if (!n || n.length === 0)
    return [];
  const g = [];
  for (let p = 0; p < n.length; p++) {
    const h = n[p];
    if (!h || typeof h.summary != "string")
      continue;
    let y;
    if (h.payload !== void 0 && Rt(h.payload).ok) {
      const D = qe(h.payload);
      et(D) && (y = D);
    }
    const b = {
      factId: Ko(
        "fact",
        `${f}:${d}:${r}:${i}:${o}:${h.summary}`,
        m + p
      ),
      seq: r,
      pluginId: i,
      actionType: o,
      summary: h.summary,
      ...h.tags ? { tags: [...h.tags] } : {},
      ...y !== void 0 ? { payload: y } : {},
      createdAtMs: c
    };
    g.push(_e(b));
  }
  return g;
}
function h1(n, i) {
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
          return { ok: !1, phase: "initialState", message: wl(m) };
        }
      const f = o.namespaces[n.id], d = o.meta.schemaVersions[n.id];
      if (d !== n.schemaVersion)
        try {
          const m = typeof d == "number" ? d : 0;
          return { ok: !0, state: n.migrate(f, m) };
        } catch (m) {
          return { ok: !1, phase: "migrate", message: wl(m) };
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
function p1(n) {
  const i = m1(n.world), o = n.codec ?? ou(), r = n.circuitBreakerThreshold ?? Ox;
  if (!Number.isInteger(r) || r < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const c = n.tokenManager ?? Gv(), f = n.realmManager ?? o1(), d = n.stagedDraftManager ?? c1(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), p = () => {
    const E = /* @__PURE__ */ new Set();
    for (const [A, k] of g.entries())
      k.status === "circuit_open" && E.add(A);
    return E;
  }, h = () => {
    const E = {};
    for (const [A, k] of g.entries())
      E[A] = _e({
        pluginId: A,
        consecutiveFailures: k.consecutiveFailures,
        threshold: r,
        status: k.status,
        ...k.lastError !== void 0 ? { lastError: k.lastError } : {},
        ...k.trippedAtMs !== void 0 ? { trippedAtMs: k.trippedAtMs } : {}
      });
    return _e(E);
  }, y = (E, A, k) => {
    const T = g.get(E);
    T && (T.consecutiveFailures += 1, T.lastError = A, T.consecutiveFailures >= r ? (T.status = "circuit_open", T.trippedAtMs = k) : T.status = "degraded");
  }, b = (E) => {
    const A = g.get(E);
    A && (A.consecutiveFailures = 0, A.status = "healthy", delete A.lastError, delete A.trippedAtMs);
  }, _ = (E, A) => ({
    world: i,
    activeRealm: f.getActiveRealm(),
    logicalClock: _e({ ...A }),
    readNamespace(k) {
      if (Object.prototype.hasOwnProperty.call(E, k))
        return E[k];
    }
  }), D = (E, A, k, T, j) => ({
    ..._(E, A),
    turnUid: k,
    swipeUid: T,
    actionSeq: j,
    rng: Yv(k, T, j)
  }), x = (E, A, k, T, j, z, Y, oe) => {
    const te = [...E];
    let se = k;
    const ae = [], ce = [], ge = [];
    let ne = 0, X = oe;
    for (; te.length > 0; ) {
      const ee = te.shift();
      if (!ee)
        break;
      if (ee.hop > 8)
        return {
          ok: !1,
          failureCode: "MAX_EVENT_HOPS_EXCEEDED",
          reason: `DomainEvent '${ee.input.type}' exceeded max hop limit (8)`,
          logicalClock: se,
          emittedEvents: ae,
          emittedFacts: ce,
          stageCues: ge
        };
      const W = Rt(ee.input.payload);
      if (!W.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${ee.input.type}' payload not serializable at ${W.path}: ${W.detail}`,
          logicalClock: se,
          emittedEvents: ae,
          emittedFacts: ce,
          stageCues: ge
        };
      const re = qe(ee.input.payload);
      if (!et(re))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${ee.input.type}' payload must be a plain object`,
          logicalClock: se,
          emittedEvents: ae,
          emittedFacts: ce,
          stageCues: ge
        };
      const V = _e({
        eventId: Ko(
          "evt",
          `${T}:${j}:${z}:${ee.sourcePluginId}:${ee.input.type}:${ee.hop}`,
          ne++
        ),
        sourcePluginId: ee.sourcePluginId,
        hop: ee.hop,
        type: ee.input.type,
        ...ee.input.targetPluginId !== void 0 ? { targetPluginId: ee.input.targetPluginId } : {},
        payload: re
      });
      ae.push(V), V.type === Lo && (se = f1(se, V.payload));
      const w = [];
      if (V.targetPluginId !== void 0) {
        const le = m.get(V.targetPluginId), de = g.get(V.targetPluginId);
        le && le.handleEvent && (de == null ? void 0 : de.status) !== "circuit_open" && f.isModuleActive(le.id) && w.push(le.id);
      } else {
        const le = [...m.keys()].sort();
        for (const de of le) {
          if (de === V.sourcePluginId)
            continue;
          const N = m.get(de), I = g.get(de);
          N && N.handleEvent && (I == null ? void 0 : I.status) !== "circuit_open" && f.isModuleActive(de) && w.push(de);
        }
      }
      for (const le of w) {
        const de = m.get(le);
        if (!de || !de.handleEvent)
          continue;
        const N = Object.prototype.hasOwnProperty.call(A, le) ? _e(qe(A[le])) : _e(qe(de.resolveBaseState(null).ok ? de.resolveBaseState(null).state : {})), I = D(
          A,
          se,
          T,
          j,
          z
        );
        let ie;
        try {
          ie = de.handleEvent(N, V, I);
        } catch (U) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${le}' threw in handleEvent('${V.type}'): ${wl(U)}`,
            logicalClock: se,
            emittedEvents: ae,
            emittedFacts: ce,
            stageCues: ge
          };
        }
        if (ie.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: ie.reason,
            logicalClock: se,
            emittedEvents: ae,
            emittedFacts: ce,
            stageCues: ge
          };
        const fe = Rt(ie.nextState);
        if (!fe.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${le}' produced non-serializable state at ${fe.path}: ${fe.detail}`,
            logicalClock: se,
            emittedEvents: ae,
            emittedFacts: ce,
            stageCues: ge
          };
        if (A[le] = _e(qe(ie.nextState)), ie.cues && ie.cues.length > 0) {
          const U = Ls(ie.cues);
          if (!U.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${le}' emitted invalid StageCue: ${U.message}`,
              logicalClock: se,
              emittedEvents: ae,
              emittedFacts: ce,
              stageCues: ge
            };
          ge.push(...U.cues);
        }
        if (ie.actionFacts && ie.actionFacts.length > 0) {
          const U = Jp(
            ie.actionFacts,
            le,
            `event:${V.type}`,
            z,
            Y,
            T,
            j,
            X
          );
          X += U.length, ce.push(...U);
        }
        if (ie.events && ie.events.length > 0)
          for (const U of ie.events)
            te.push({
              sourcePluginId: le,
              hop: V.hop + 1,
              input: U
            });
      }
    }
    return {
      ok: !0,
      logicalClock: se,
      emittedEvents: ae,
      emittedFacts: ce,
      stageCues: ge
    };
  }, O = (E, A, k) => {
    const T = A ?? (E == null ? void 0 : E.meta.turnUid) ?? "", j = k ?? (E == null ? void 0 : E.meta.swipeUid) ?? "", z = d.isCompatibleWith(T, j) ? d.getDraft() : null, Y = {};
    if (E)
      for (const te of Object.keys(E.namespaces))
        Y[te] = qe(E.namespaces[te]);
    if (z)
      for (const te of Object.keys(z.draftNamespaces))
        Y[te] = qe(z.draftNamespaces[te]);
    for (const [te, se] of m.entries())
      if (!Object.prototype.hasOwnProperty.call(Y, te)) {
        const ae = se.resolveBaseState(E);
        ae.ok && Rt(ae.state).ok && (Y[te] = qe(ae.state));
      }
    const oe = z ? { ...z.logicalClock } : E != null && E.meta.logicalClock ? { ...E.meta.logicalClock } : { ...Qp };
    return { namespaces: Y, logicalClock: oe, compatibleDraft: z };
  }, K = (E) => {
    var le, de;
    const A = O(
      E.baseEnvelope,
      E.baseTurnUid,
      E.baseSwipeUid
    ), k = _e(qe(A.namespaces)), T = _e({ ...A.logicalClock }), j = (((le = A.compatibleDraft) == null ? void 0 : le.actionSeq) ?? 0) + 1, z = (N, I) => ({
      ok: !1,
      failureCode: N,
      reason: I,
      draftNamespaces: k,
      logicalClock: T,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: d.getDraft()
    }), Y = E.params ?? {}, oe = Rt(Y);
    if (!oe.ok)
      return z(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${oe.path}: ${oe.detail}`
      );
    const te = _e(qe(Y)), se = qe(A.namespaces);
    let ae = { ...A.logicalClock };
    const ce = [], ge = [], ne = [];
    if (E.pluginId === "kernel" && E.actionType === Lo)
      ce.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: Lo,
          payload: te
        }
      });
    else {
      const N = m.get(E.pluginId);
      if (!N)
        return z("PLUGIN_NOT_FOUND", `Plugin '${E.pluginId}' is not registered`);
      const I = g.get(E.pluginId);
      if ((I == null ? void 0 : I.status) === "circuit_open")
        return z("PLUGIN_CIRCUIT_OPEN", `Plugin '${E.pluginId}' circuit breaker is open`);
      if (!f.isModuleActive(E.pluginId))
        return z("PLUGIN_INACTIVE", `Plugin '${E.pluginId}' is currently inactive`);
      if (!N.handleAction)
        return z(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${E.pluginId}' does not implement handleAction`
        );
      const ie = _e(qe(se[E.pluginId])), fe = D(
        se,
        ae,
        E.baseTurnUid,
        E.baseSwipeUid,
        j
      );
      let U;
      try {
        U = N.handleAction(ie, E.actionType, te, fe);
      } catch (ve) {
        return z("PLUGIN_EXCEPTION", wl(ve));
      }
      if (U.rejected === !0)
        return z("TRANSACTION_REJECTED", U.reason);
      const he = Rt(U.nextState);
      if (!he.ok)
        return z(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${he.path}: ${he.detail}`
        );
      if (se[E.pluginId] = _e(qe(U.nextState)), U.cues && U.cues.length > 0) {
        const ve = Ls(U.cues);
        if (!ve.ok)
          return z("NON_SERIALIZABLE_STATE", ve.message);
        ne.push(...ve.cues);
      }
      if (U.actionFacts && U.actionFacts.length > 0 && ge.push(
        ...Jp(
          U.actionFacts,
          E.pluginId,
          E.actionType,
          j,
          E.nowMs,
          E.baseTurnUid,
          E.baseSwipeUid,
          0
        )
      ), U.events && U.events.length > 0)
        for (const ve of U.events)
          ce.push({
            sourcePluginId: E.pluginId,
            hop: 1,
            input: ve
          });
    }
    const X = x(
      ce,
      se,
      ae,
      E.baseTurnUid,
      E.baseSwipeUid,
      j,
      E.nowMs,
      ge.length
    );
    if (!X.ok)
      return z(
        X.failureCode ?? "TRANSACTION_REJECTED",
        X.reason ?? "Event cascade rejected"
      );
    ae = X.logicalClock;
    const ee = _e([...ge, ...X.emittedFacts]), W = _e([...ne, ...X.stageCues]), re = _e(
      qe(se)
    ), V = _e({ ...ae });
    let w = d.getDraft();
    return E.persistToStagedDraft !== !1 && (w = d.commitDraftStep({
      baseTurnUid: E.baseTurnUid,
      baseSwipeUid: E.baseSwipeUid,
      updatedAtMs: E.nowMs,
      activeRealmId: ((de = f.getActiveRealm()) == null ? void 0 : de.realmId) ?? null,
      logicalClock: V,
      draftNamespaces: re,
      appendedFacts: ee
    })), {
      ok: !0,
      draftNamespaces: re,
      logicalClock: V,
      emittedEvents: _e(X.emittedEvents),
      emittedFacts: ee,
      stageCues: W,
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
      const A = f.registerModule(E.id, E.manifest);
      m.set(E.id, h1(E, A)), g.set(E.id, {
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
    setModuleEnabled(E, A) {
      return f.setModuleEnabled(E, A);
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
      return f.getOrderedActiveModuleIds(p());
    },
    getSubApiExtractablePluginIds() {
      return f.getSubApiExtractableModuleIds(p());
    },
    getCircuitStates() {
      return h();
    },
    resetPluginCircuit(E) {
      const A = g.get(E);
      return A ? (A.consecutiveFailures = 0, A.status = "healthy", delete A.lastError, delete A.trippedAtMs, !0) : !1;
    },
    formatSummaries(E) {
      const A = {};
      if (!E)
        return A;
      for (const [k, T] of m.entries()) {
        const j = g.get(k);
        if ((j == null ? void 0 : j.status) !== "circuit_open" && f.isModuleActive(k) && Object.prototype.hasOwnProperty.call(E.namespaces, k))
          try {
            A[k] = T.formatSummary(E.namespaces[k]);
          } catch {
          }
      }
      return A;
    },
    dispatchAction: K,
    tickClock(E) {
      const A = {};
      return E.payload.turnsDelta !== void 0 && (A.turnsDelta = E.payload.turnsDelta), E.payload.hoursDelta !== void 0 && (A.hoursDelta = E.payload.hoursDelta), E.payload.minutesDelta !== void 0 && (A.minutesDelta = E.payload.minutesDelta), E.payload.reason !== void 0 && (A.reason = E.payload.reason), K({
        pluginId: "kernel",
        actionType: Lo,
        params: A,
        baseEnvelope: E.baseEnvelope,
        baseTurnUid: E.baseTurnUid,
        baseSwipeUid: E.baseSwipeUid,
        nowMs: E.nowMs,
        ...E.persistToStagedDraft !== void 0 ? { persistToStagedDraft: E.persistToStagedDraft } : {}
      });
    },
    assembleContext(E) {
      var te, se, ae;
      const A = O(
        E.baseEnvelope,
        ((te = E.baseEnvelope) == null ? void 0 : te.meta.turnUid) ?? "",
        ((se = E.baseEnvelope) == null ? void 0 : se.meta.swipeUid) ?? ""
      ), k = f.getOrderedActiveModuleIds(p()), T = _(A.namespaces, A.logicalClock), j = [], z = [], Y = {};
      for (const ce of k) {
        const ge = m.get(ce);
        if (ge && (ge.gmPrompt && ge.gmPrompt.trim().length > 0 && j.push({
          pluginId: ce,
          order: ge.manifest.order,
          gmPrompt: ge.gmPrompt
        }), Object.prototype.hasOwnProperty.call(A.namespaces, ce))) {
          const ne = _e(qe(A.namespaces[ce]));
          try {
            const X = ge.formatSummary(ne);
            X.trim().length > 0 && (Y[ce] = X);
          } catch {
          }
          if (ge.buildCodexEntries)
            try {
              const X = ge.buildCodexEntries(ne, T);
              Array.isArray(X) && z.push(...X);
            } catch {
            }
        }
      }
      const oe = E.includeDicePool ? Zx({
        turnUid: E.turnUid,
        swipeUid: E.swipeUid
      }) : null;
      return a1({
        activeModulePrompts: j,
        activeRealm: f.getActiveRealm(),
        ...E.recentMessages ? { recentMessages: E.recentMessages } : {},
        ...E.queryText !== void 0 ? { queryText: E.queryText } : {},
        dynamicCodexEntries: z,
        ...E.staticWorldbookEntries ? { staticWorldbookEntries: E.staticWorldbookEntries } : {},
        activeSummaries: Y,
        pendingFacts: ((ae = A.compatibleDraft) == null ? void 0 : ae.pendingFacts) ?? [],
        logicalClock: Zp(A.logicalClock) ? A.logicalClock : null,
        dicePool: oe,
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
      const A = O(
        E,
        (E == null ? void 0 : E.meta.turnUid) ?? "",
        (E == null ? void 0 : E.meta.swipeUid) ?? ""
      ), k = f.getOrderedActiveModuleIds(p()), T = _(A.namespaces, A.logicalClock), j = [];
      for (const z of k) {
        const Y = m.get(z);
        if (!(!Y || !Y.buildDeclarativePanel) && Object.prototype.hasOwnProperty.call(A.namespaces, z))
          try {
            const oe = _e(qe(A.namespaces[z])), te = Y.buildDeclarativePanel(oe, T);
            if (te !== null && Rt(te).ok) {
              const ae = _e(qe(te));
              j.push({
                spec: ae,
                order: te.order ?? Y.manifest.order
              });
            }
          } catch {
          }
      }
      return j.sort((z, Y) => z.order !== Y.order ? z.order - Y.order : z.spec.pluginId < Y.spec.pluginId ? -1 : z.spec.pluginId > Y.spec.pluginId ? 1 : 0), _e(j.map((z) => z.spec));
    },
    commitTurn(E) {
      if (E.token !== void 0) {
        const U = c.validate(E.token);
        if (!U.valid)
          return {
            status: "sync_failed",
            failureReason: "TOKEN_INVALIDATED",
            tokenInvalidationReason: U.reason,
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: [],
            skippedCircuitOpenPlugins: [],
            circuitStates: h()
          };
      }
      const A = E.ancestorState ? _e({
        meta: {
          ...E.ancestorState.meta,
          schemaVersions: { ...E.ancestorState.meta.schemaVersions }
        },
        namespaces: qe(E.ancestorState.namespaces)
      }) : null, k = (A == null ? void 0 : A.meta.turnUid) ?? "", T = (A == null ? void 0 : A.meta.swipeUid) ?? "", j = d.isCompatibleWith(k, T) ? d.getDraft() : null;
      let z = j ? { ...j.logicalClock } : A != null && A.meta.logicalClock ? { ...A.meta.logicalClock } : { ...Qp };
      const Y = [], oe = [], te = E.rawDeltas ?? {}, se = [], ae = {}, ce = {}, ge = [...m.values()];
      for (const U of ge) {
        const he = g.get(U.id), ve = U.manifest.criticality === "optional";
        if ((he == null ? void 0 : he.status) === "circuit_open") {
          oe.push(U.id), j && Object.prototype.hasOwnProperty.call(j.draftNamespaces, U.id) ? (ae[U.id] = qe(j.draftNamespaces[U.id]), ce[U.id] = U.schemaVersion) : A && Object.prototype.hasOwnProperty.call(A.namespaces, U.id) && (ae[U.id] = qe(A.namespaces[U.id]), ce[U.id] = A.meta.schemaVersions[U.id] ?? U.schemaVersion);
          continue;
        }
        if (!f.isModuleActive(U.id)) {
          j && Object.prototype.hasOwnProperty.call(j.draftNamespaces, U.id) ? (ae[U.id] = qe(j.draftNamespaces[U.id]), ce[U.id] = U.schemaVersion) : A && Object.prototype.hasOwnProperty.call(A.namespaces, U.id) && (ae[U.id] = qe(A.namespaces[U.id]), ce[U.id] = A.meta.schemaVersions[U.id] ?? U.schemaVersion);
          continue;
        }
        const ue = U.resolveBaseState(
          A,
          j == null ? void 0 : j.draftNamespaces
        );
        if (!ue.ok) {
          Y.push({
            pluginId: U.id,
            phase: ue.phase,
            message: ue.message
          }), y(U.id, ue.message, E.updatedAtMs), A && Object.prototype.hasOwnProperty.call(A.namespaces, U.id) && (ae[U.id] = qe(A.namespaces[U.id]), ce[U.id] = A.meta.schemaVersions[U.id] ?? U.schemaVersion);
          continue;
        }
        const ye = Rt(ue.state);
        if (!ye.ok) {
          const Me = `Non-serializable base state at ${ye.path}: ${ye.detail}`;
          Y.push({
            pluginId: U.id,
            phase: "serialize",
            message: Me
          }), y(U.id, Me, E.updatedAtMs);
          continue;
        }
        const Ne = _e(qe(ue.state)), ft = Object.prototype.hasOwnProperty.call(te, U.id);
        if (U.manifest.extractionMode === "none" && !ft) {
          ae[U.id] = Ne, ce[U.id] = U.schemaVersion, se.push({
            entry: U,
            frozenBaseState: Ne,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const bt = ft ? te[U.id] : {};
        let rt;
        try {
          const Me = U.validateDelta(bt);
          if (!Me.ok) {
            if (Y.push({
              pluginId: U.id,
              phase: "validate",
              message: Me.message
            }), ve) {
              y(U.id, Me.message, E.updatedAtMs), ae[U.id] = Ne, ce[U.id] = U.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: Y,
              skippedCircuitOpenPlugins: oe,
              circuitStates: h()
            };
          }
          rt = Me.value;
        } catch (Me) {
          const Mt = wl(Me);
          Y.push({
            pluginId: U.id,
            phase: "validate",
            message: Mt
          }), y(U.id, Mt, E.updatedAtMs), ae[U.id] = Ne, ce[U.id] = U.schemaVersion;
          continue;
        }
        const Ye = Rt(rt);
        if (!Ye.ok) {
          const Me = `Non-serializable validated delta at ${Ye.path}: ${Ye.detail}`;
          if (Y.push({
            pluginId: U.id,
            phase: "validate",
            message: Me
          }), ve) {
            y(U.id, Me, E.updatedAtMs), ae[U.id] = Ne, ce[U.id] = U.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: Y,
            skippedCircuitOpenPlugins: oe,
            circuitStates: h()
          };
        }
        se.push({
          entry: U,
          frozenBaseState: Ne,
          validatedDelta: _e(qe(rt)),
          skipReduce: !1
        });
      }
      const ne = /* @__PURE__ */ new Set(), X = [], ee = [], W = {};
      for (const U of se)
        W[U.entry.id] = U.frozenBaseState;
      for (const U of se) {
        if (U.skipReduce) {
          ne.add(U.entry.id);
          continue;
        }
        const he = U.entry.manifest.criticality === "optional";
        try {
          let ve;
          if (U.entry.reduceV2) {
            const ye = D(
              W,
              z,
              E.turnUid,
              E.swipeUid,
              0
            ), Ne = U.entry.reduceV2(
              U.frozenBaseState,
              U.validatedDelta,
              ye
            );
            if (d1(Ne)) {
              if (Ne.rejected === !0) {
                if (Y.push({
                  pluginId: U.entry.id,
                  phase: "reduce",
                  message: Ne.reason
                }), he) {
                  y(U.entry.id, Ne.reason, E.updatedAtMs), ae[U.entry.id] = U.frozenBaseState, ce[U.entry.id] = U.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: !1,
                  stageCues: [],
                  pluginErrors: Y,
                  skippedCircuitOpenPlugins: oe,
                  circuitStates: h()
                };
              }
              if (ve = Ne.nextState, Ne.cues && Ne.cues.length > 0) {
                const ft = Ls(Ne.cues);
                ft.ok && ee.push(...ft.cues);
              }
              if (Ne.events && Ne.events.length > 0)
                for (const ft of Ne.events)
                  X.push({
                    sourcePluginId: U.entry.id,
                    hop: 1,
                    input: ft
                  });
            } else
              ve = Ne;
          } else
            ve = U.entry.reduce(
              U.frozenBaseState,
              U.validatedDelta,
              i
            );
          const ue = Rt(ve);
          if (!ue.ok) {
            const ye = `Non-serializable reduced state at ${ue.path}: ${ue.detail}`;
            Y.push({
              pluginId: U.entry.id,
              phase: "serialize",
              message: ye
            }), y(U.entry.id, ye, E.updatedAtMs), ae[U.entry.id] = U.frozenBaseState, ce[U.entry.id] = U.entry.schemaVersion;
            continue;
          }
          ae[U.entry.id] = _e(qe(ve)), ce[U.entry.id] = U.entry.schemaVersion, ne.add(U.entry.id);
        } catch (ve) {
          const ue = wl(ve);
          Y.push({
            pluginId: U.entry.id,
            phase: "reduce",
            message: ue
          }), y(U.entry.id, ue, E.updatedAtMs), ae[U.entry.id] = U.frozenBaseState, ce[U.entry.id] = U.entry.schemaVersion;
        }
      }
      if (E.clockTick) {
        const U = {};
        E.clockTick.turnsDelta !== void 0 && (U.turnsDelta = E.clockTick.turnsDelta), E.clockTick.hoursDelta !== void 0 && (U.hoursDelta = E.clockTick.hoursDelta), E.clockTick.minutesDelta !== void 0 && (U.minutesDelta = E.clockTick.minutesDelta), E.clockTick.reason !== void 0 && (U.reason = E.clockTick.reason), X.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: Lo,
            payload: U
          }
        });
      }
      if (X.length > 0) {
        const U = x(
          X,
          ae,
          z,
          E.turnUid,
          E.swipeUid,
          0,
          E.updatedAtMs,
          0
        );
        if (!U.ok)
          return Y.push({
            pluginId: "kernel",
            phase: "handleEvent",
            message: U.reason ?? "DomainEvent cascade failed"
          }), {
            status: "sync_failed",
            failureReason: U.failureCode === "MAX_EVENT_HOPS_EXCEEDED" ? "MAX_EVENT_HOPS_EXCEEDED" : "TRANSACTION_REJECTED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: Y,
            skippedCircuitOpenPlugins: oe,
            circuitStates: h()
          };
        z = U.logicalClock, ee.push(...U.stageCues);
      }
      const re = Object.keys(ae).sort(), V = {}, w = {};
      for (const U of re) {
        V[U] = ae[U];
        const he = ce[U];
        he !== void 0 && (w[U] = he);
      }
      const le = f.getActiveRealm(), de = [...m.keys()].some(
        (U) => !f.isModuleActive(U)
      ), N = f.getOrderedActiveModuleIds(p()), I = Zp(z) || (A == null ? void 0 : A.meta.logicalClock) !== void 0, ie = _e({
        meta: {
          turnUid: E.turnUid,
          swipeUid: E.swipeUid,
          contentFingerprint: xn(E.content),
          status: "committed",
          updatedAtMs: E.updatedAtMs,
          schemaVersions: w,
          ...le !== null ? { activeRealmId: le.realmId } : {},
          ...de || le !== null ? { enabledModuleIds: N } : {},
          ...I ? { logicalClock: z } : {}
        },
        namespaces: V
      }), fe = o.encode(ie);
      if (!fe.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: fe,
          budgetWarning: fe.warning,
          stageCues: [],
          pluginErrors: Y,
          skippedCircuitOpenPlugins: oe,
          circuitStates: h()
        };
      j !== null && d.consumeIfCompatible(k, T);
      for (const U of se) {
        const he = U.entry.id;
        if (ne.has(he)) {
          if (!U.entry.postCommit) {
            b(he);
            continue;
          }
          try {
            const ve = U.entry.postCommit(
              ie.namespaces,
              i
            ), ue = Ls(ve);
            if (!ue.ok) {
              Y.push({
                pluginId: he,
                phase: "postCommit",
                message: ue.message
              }), y(he, ue.message, E.updatedAtMs);
              continue;
            }
            ee.push(...ue.cues), b(he);
          } catch (ve) {
            const ue = wl(ve);
            Y.push({
              pluginId: he,
              phase: "postCommit",
              message: ue
            }), y(he, ue, E.updatedAtMs);
          }
        }
      }
      return E.token !== void 0 && c.completeToken(E.token), {
        status: "committed",
        envelope: ie,
        encodeResult: fe,
        budgetWarning: fe.warning,
        stageCues: _e(ee),
        pluginErrors: Y,
        skippedCircuitOpenPlugins: oe,
        circuitStates: h()
      };
    },
    dispose() {
      d.discard(), c.dispose();
    }
  };
}
function v1(n, i, o, r, c) {
  return {
    chatId: n,
    sendDate: i,
    normalizedContentFingerprint: xn(o),
    envelope: r,
    savedAtMs: c
  };
}
function rd(n, i, o = yd) {
  const r = Math.max(1, Math.floor(o)), c = n.filter((m) => m.chatId !== i.chatId), d = n.filter((m) => m.chatId === i.chatId).concat(i).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-r);
  return [...c, ...d];
}
function y1(n, i, o = od, r = yd) {
  const c = rd(n, i, r), f = Math.max(1, Math.floor(o));
  return [...c].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-f);
}
function b1(n, i) {
  return n === null ? !0 : n.meta.updatedAtMs < i.meta.updatedAtMs;
}
function x1(n, i, o, r) {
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
  let d = -1, m = -1, g = "active", p = null;
  for (const h of o) {
    if (h.role !== "assistant")
      continue;
    const y = h.swipes && h.activeSwipeIndex >= 0 && h.activeSwipeIndex < h.swipes.length ? h.swipes[h.activeSwipeIndex] : void 0, b = (y == null ? void 0 : y.sendDate) ?? h.sendDate, _ = (y == null ? void 0 : y.content) ?? h.content, D = xn(_);
    if (b === n.sendDate && D === n.normalizedContentFingerprint) {
      d = h.messageIndex, m = h.activeSwipeIndex, g = "active", p = y ? y.existingEnvelope : h.existingEnvelope;
      break;
    }
    if (h.swipes && h.swipes.length > 0) {
      for (let x = 0; x < h.swipes.length; x++) {
        if (x === h.activeSwipeIndex)
          continue;
        const O = h.swipes[x];
        if (!O)
          continue;
        const K = O.sendDate ?? h.sendDate, E = xn(O.content);
        if (K === n.sendDate && E === n.normalizedContentFingerprint) {
          d = h.messageIndex, m = x, g = "swipe_scan", p = O.existingEnvelope;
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
  } : b1(p, f) ? {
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
function S1(n, i, o, r) {
  const c = ou(), f = [], d = /* @__PURE__ */ new Map();
  for (const m of n) {
    const g = x1(m, i, o, c);
    if (g.action === "discard") {
      f.push(g);
      continue;
    }
    const p = `${g.messageIndex}:${g.matchedSwipeIndex}`, h = d.get(p);
    h ? g.entry.envelope.meta.updatedAtMs > h.entry.envelope.meta.updatedAtMs ? (f.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: h.entry
    }), d.set(p, g)) : f.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: g.entry
    }) : d.set(p, g);
  }
  return {
    recoveries: [...d.values()],
    discards: f
  };
}
const _1 = _e({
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
}), A1 = _e({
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
}), C1 = _e({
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
}), E1 = _e({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), N1 = _e({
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
}), T1 = _e({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
_e({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: _1,
  probeB: A1,
  probeC: C1,
  probeD: E1,
  probeE: N1,
  probeF: T1
});
const sd = 200, M1 = 2e3, k1 = 4e3;
function Ca(n, i, o = k1) {
  const r = n[i];
  if (typeof r != "string") return "";
  const c = r.trim();
  return c.length <= o ? c : c.slice(0, o);
}
function ud(n, i, o) {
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
function Xv(n) {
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
function Fv(n, i) {
  let o = [];
  if (Array.isArray(n))
    o = n;
  else if (et(n))
    o = Object.values(n);
  else
    return [];
  const r = [];
  for (let c = 0; c < o.length; c++) {
    if (r.length >= sd) {
      i.push(`Worldbook entries capped at ${sd}`);
      break;
    }
    const f = o[c];
    if (!et(f)) continue;
    const d = Ca(f, "content", M1);
    if (!d) continue;
    const m = Array.isArray(f.keys) ? ud(f.keys, 32, 64) : ud(f.key, 32, 64), g = Ca(f, "comment", 128) || Ca(f, "name", 128) || `entry_${c}`, p = f.uid ?? f.id, h = typeof p == "string" || typeof p == "number" ? String(p) : `wb_${Fo(`${g}:${d}`).slice(0, 8)}`, y = typeof f.enabled == "boolean" ? f.enabled : typeof f.disable == "boolean" ? !f.disable : !0, b = !!f.constant, _ = f.order ?? f.insertion_order, D = typeof _ == "number" && Number.isFinite(_) ? Math.floor(_) : c;
    r.push({
      uid: h,
      keys: m,
      comment: g,
      content: d,
      enabled: y,
      constant: b,
      order: D
    });
  }
  return r.sort((c, f) => c.order - f.order), r;
}
function D1(n) {
  const i = Xv(n);
  if (!i.ok) return i;
  if (!et(i.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const o = i.value, r = [];
  let c = "legacy_v1", f = o;
  o.spec === "chara_card_v3" && et(o.data) ? (c = "chara_card_v3", f = o.data) : (o.spec === "chara_card_v2" && et(o.data) || et(o.data) && typeof o.data.name == "string") && (c = "chara_card_v2", f = o.data);
  const d = Ca(f, "name", 128);
  if (!d)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = Ca(f, "description"), g = Ca(f, "personality"), p = Ca(f, "scenario"), h = Ca(f, "first_mes"), y = ud(f.tags, 32, 48);
  let b = [];
  et(f.character_book) && (b = Fv(f.character_book.entries, r));
  const _ = `char_${Fo(`${c}:${d}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: _e({
      spec: c,
      characterId: _,
      name: d,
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
function O1(n) {
  const i = Xv(n);
  if (!i.ok) return i;
  const o = [];
  let r = "Imported Worldbook", c = null;
  if (Array.isArray(i.value))
    c = i.value;
  else if (et(i.value)) {
    const g = Ca(i.value, "name", 128);
    g && (r = g), c = i.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const f = Fv(c, o);
  if (f.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const d = f.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Fo(`${r}:${d}`)}`;
  return {
    ok: !0,
    data: _e({
      worldId: m,
      name: r,
      entries: f
    }),
    warnings: o
  };
}
function w1(n) {
  var g, p, h, y, b, _, D, x;
  const i = [], o = /* @__PURE__ */ new Set(), r = (O) => {
    if (O)
      for (const K of O)
        K.enabled && (o.has(K.uid) || (o.add(K.uid), i.push(K)));
  };
  r((g = n.worldbook) == null ? void 0 : g.entries), r((p = n.card) == null ? void 0 : p.embeddedLoreEntries), i.sort((O, K) => O.order - K.order);
  const c = i.slice(0, sd).map((O) => `${O.keys.length > 0 ? `[${O.keys.join(", ")}] ` : ""}${O.comment}: ${O.content}`), f = n.worldIdOverride ?? ((h = n.worldbook) == null ? void 0 : h.worldId) ?? (n.card ? `world_from_${n.card.characterId}` : "world_default"), d = n.characterIdOverride ?? ((y = n.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((b = n.card) == null ? void 0 : b.spec) ?? "worldbook_only",
    characterName: ((_ = n.card) == null ? void 0 : _.name) ?? "",
    worldbookName: ((D = n.worldbook) == null ? void 0 : D.name) ?? "",
    scenario: ((x = n.card) == null ? void 0 : x.scenario) ?? "",
    tags: n.card ? [...n.card.tags] : [],
    activeLoreCount: c.length
  };
  return _e({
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
function Kv(n) {
  return R1;
}
let qf;
// @__NO_SIDE_EFFECTS__
function j1(n) {
  return qf == null ? void 0 : qf.get(n);
}
let Pf;
// @__NO_SIDE_EFFECTS__
function U1(n) {
  return Pf == null ? void 0 : Pf.get(n);
}
let Vf;
// @__NO_SIDE_EFFECTS__
function z1(n, i) {
  var o;
  return (o = Vf == null ? void 0 : Vf.get(n)) == null ? void 0 : o.get(i);
}
// @__NO_SIDE_EFFECTS__
function $1(n) {
  var o, r;
  const i = typeof n;
  return i === "string" ? `"${n}"` : i === "number" || i === "bigint" || i === "boolean" ? `${n}` : i === "object" || i === "function" ? (n && ((r = (o = Object.getPrototypeOf(n)) == null ? void 0 : o.constructor) == null ? void 0 : r.name)) ?? "null" : i;
}
function Bi(n, i, o, r, c) {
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
  }, p = n.kind === "schema", h = (c == null ? void 0 : c.message) ?? n.message ?? /* @__PURE__ */ z1(n.reference, g.lang) ?? (p ? /* @__PURE__ */ U1(g.lang) : null) ?? r.message ?? /* @__PURE__ */ j1(g.lang);
  h !== void 0 && (g.message = typeof h == "function" ? h(g) : h), p && (o.typed = !1), o.issues ? o.issues.push(g) : o.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function L1(n, i) {
  return Object.prototype.hasOwnProperty.call(n, i) && i !== "__proto__" && i !== "prototype" && i !== "constructor";
}
function lr(n) {
  return n["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (i) => n["~run"]({ value: i }, /* @__PURE__ */ Kv())
  }, n;
}
// @__NO_SIDE_EFFECTS__
function Qv(n, i) {
  return {
    kind: "validation",
    type: "max_length",
    reference: Qv,
    async: !1,
    expects: `<=${n}`,
    requirement: n,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length > this.requirement && Bi(this, "length", o, r, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Zv(n, i) {
  return {
    kind: "validation",
    type: "min_length",
    reference: Zv,
    async: !1,
    expects: `>=${n}`,
    requirement: n,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length < this.requirement && Bi(this, "length", o, r, { received: `${o.value.length}` }), o;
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
function Jv(n, i) {
  return lr({
    kind: "schema",
    type: "object",
    reference: Jv,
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
            const p = g ? c[d] : /* @__PURE__ */ H1(m), h = m["~run"]({ value: p }, r);
            if (h.issues) {
              const y = {
                type: "object",
                origin: "value",
                input: c,
                key: d,
                value: p
              };
              for (const b of h.issues)
                b.path ? b.path.unshift(y) : b.path = [y], (f = o.issues) == null || f.push(b);
              if (o.issues || (o.issues = h.issues), r.abortEarly) {
                o.typed = !1;
                break;
              }
            }
            h.typed || (o.typed = !1), o.value[d] = h.value;
          } else if (m.fallback !== void 0) o.value[d] = /* @__PURE__ */ B1(m);
          else if (m.type !== "exact_optional" && m.type !== "optional" && m.type !== "nullish" && (Bi(this, "key", o, r, {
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
      } else Bi(this, "type", o, r);
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Wv(n, i, o) {
  return lr({
    kind: "schema",
    type: "record",
    reference: Wv,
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
          const p = f[g], h = this.key["~run"]({ value: g }, c);
          if (h.issues) {
            const b = {
              type: "object",
              origin: "key",
              input: f,
              key: g,
              value: p
            };
            for (const _ of h.issues)
              _.path = [b], (d = r.issues) == null || d.push(_);
            if (r.issues || (r.issues = h.issues), c.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          const y = this.value["~run"]({ value: p }, c);
          if (y.issues) {
            const b = {
              type: "object",
              origin: "value",
              input: f,
              key: g,
              value: p
            };
            for (const _ of y.issues)
              _.path ? _.path.unshift(b) : _.path = [b], (m = r.issues) == null || m.push(_);
            if (r.issues || (r.issues = y.issues), c.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          (!h.typed || !y.typed) && (r.typed = !1), h.typed && (r.value[h.value] = y.value);
        }
      } else Bi(this, "type", r, c);
      return r;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function e0(n) {
  return lr({
    kind: "schema",
    type: "string",
    reference: e0,
    expects: "string",
    async: !1,
    message: n,
    "~run"(i, o) {
      return typeof i.value == "string" ? i.typed = !0 : Bi(this, "type", i, o), i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function t0() {
  return lr({
    kind: "schema",
    type: "unknown",
    reference: t0,
    expects: "unknown",
    async: !1,
    "~run"(n) {
      return n.typed = !0, n;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function I1(...n) {
  return lr({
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
function q1(n, i, o) {
  const r = n["~run"]({ value: i }, /* @__PURE__ */ Kv());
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
function al(n) {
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
function Wp(n) {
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
    let m = d, g = 1, p = null;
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
      i.push({ method: f, argStr: n.slice(d, m - 1) }), r = m;
    else
      break;
  }
  return i;
}
function X1(n) {
  const { found: i, block: o } = P1(n);
  if (!i)
    return { found: !1, rawBlock: "", calls: [] };
  if (o.length === 0)
    return { found: !0, rawBlock: "", calls: [] };
  const r = [];
  for (const { method: c, argStr: f } of Y1(o)) {
    const d = V1(f);
    if (c === "set" && d.length >= 2) {
      const m = al(d[0] ?? ""), g = (d[1] ?? "").trim();
      if (m)
        if (g.startsWith("{") && g.endsWith("}")) {
          const p = Wp(g);
          p && r.push({ method: "set", path: m, value: p });
        } else {
          const p = al(g);
          if (p !== null)
            r.push({ method: "set", path: m, value: p });
          else {
            const h = Number(g);
            Number.isFinite(h) && r.push({ method: "set", path: m, value: h });
          }
        }
    } else if (c === "add" && d.length >= 2) {
      const m = al(d[0] ?? ""), g = Number(d[1] ?? "");
      m && Number.isFinite(g) && r.push({ method: "add", path: m, delta: g });
    } else if (c === "unset" && d.length >= 1) {
      const m = al(d[0] ?? "");
      m && r.push({ method: "unset", path: m });
    } else if (c === "dmg" && d.length >= 1) {
      const m = Number(d[0] ?? ""), g = (d[1] ?? "").trim() === "true";
      Number.isFinite(m) && m >= 0 && r.push({ method: "dmg", amount: m, bypassShield: g });
    } else if (c === "heal" && d.length >= 1) {
      const m = Number(d[0] ?? "");
      Number.isFinite(m) && m >= 0 && r.push({ method: "heal", amount: m });
    } else if (c === "rest" && d.length >= 1) {
      const m = al(d[0] ?? "");
      if (m === "short" || m === "long") {
        const g = d[1] !== void 0 ? Number(d[1]) : Number.NaN;
        r.push({
          method: "rest",
          mode: m,
          ...Number.isFinite(g) ? { roll: g } : {}
        });
      }
    } else if (c === "lore" && d.length >= 2) {
      const m = al(d[0] ?? ""), g = al(d[1] ?? "");
      m && g && r.push({ method: "lore", name: m, text: g });
    } else if (c !== "set" && c !== "add" && c !== "unset" && c !== "dmg" && c !== "heal" && c !== "rest" && c !== "lore") {
      const m = [];
      for (const g of d) {
        const p = g.trim();
        if (p === "true")
          m.push(!0);
        else if (p === "false")
          m.push(!1);
        else if (p.startsWith("{") && p.endsWith("}")) {
          const h = Wp(p);
          h && m.push(h);
        } else {
          const h = al(p);
          if (h !== null)
            m.push(h);
          else {
            const y = Number(p);
            Number.isFinite(y) && m.push(y);
          }
        }
      }
      r.push({ method: "custom", customMethod: c, args: m });
    }
  }
  return { found: !0, rawBlock: o, calls: r };
}
function ev(n, i, o) {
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
  var g;
  const o = X1(n);
  if (!o.found)
    return { found: !1, rawBlock: "", deltas: {} };
  const r = i ?? [], c = {};
  if (r.length === 0)
    return { found: !0, rawBlock: o.rawBlock, deltas: c };
  const f = r.filter((p) => !p.compileBatch), d = r.filter((p) => typeof p.compileBatch == "function"), m = [];
  for (const p of o.calls) {
    const h = F1(p);
    let y = !1;
    for (const b of f) {
      const _ = b.methods !== void 0 && b.methods.includes(h.method), D = h.path !== void 0 && b.pathPrefixes !== void 0 && b.pathPrefixes.some((O) => h.path.startsWith(O));
      if (!_ && !D)
        continue;
      const x = b.translate(h);
      x && Object.keys(x).length > 0 && (ev(c, b.pluginId, x), y = !0);
    }
    y || m.push(h);
  }
  if (d.length > 0 && m.length > 0)
    for (const p of d) {
      const h = (g = p.compileBatch) == null ? void 0 : g.call(p, m);
      h && Object.keys(h).length > 0 && ev(c, p.pluginId, h);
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
const W1 = /* @__PURE__ */ Jv({
  deltas: /* @__PURE__ */ Wv(
    /* @__PURE__ */ I1(/* @__PURE__ */ e0(), /* @__PURE__ */ Zv(1), /* @__PURE__ */ Qv(64)),
    /* @__PURE__ */ t0()
  )
});
function eS(n) {
  const i = /* @__PURE__ */ q1(W1, n);
  return i.success ? { ok: !0, data: i.output } : { ok: !1, reason: i.issues.map((r) => r.message).join("; ") || "Invalid sub-API envelope" };
}
function tv(n, i) {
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
    const p = i.get(m);
    if (!p)
      continue;
    const h = p.extractionSpec.validate(g);
    if (!h.ok) {
      if (((d = p.manifest) == null ? void 0 : d.criticality) === "optional") {
        f.push({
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
    c[m] = h.value;
  }
  return { ok: !0, deltas: c, optionalPluginErrors: f };
}
function tS(n, i, o) {
  var D;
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
  for (const x of i)
    c.set(x.id, x);
  let f = 0;
  const d = (x, O) => {
    let K = null;
    for (let E = x.length - 1; E >= 0; E--) {
      const A = x[E];
      if (!A) continue;
      f++;
      const k = tv(A, c);
      if (k.ok)
        return {
          hit: {
            ok: !0,
            stage: O,
            matchedSlice: A,
            deltas: k.deltas,
            candidateCount: f,
            optionalPluginErrors: k.optionalPluginErrors
          }
        };
      (!K || k.code === "PLUGIN_SCHEMA_INVALID") && (K = { code: k.code, reason: k.reason });
    }
    return { hit: null, error: K };
  }, m = Z1(r), g = d(m, "fence");
  if (g.hit)
    return g.hit;
  const p = J1(r), h = d(p, "balanced_brace");
  if (h.hit)
    return h.hit;
  const y = [];
  for (const x of i)
    x.dslRoute && y.push(x.dslRoute);
  o && y.push(...o);
  const b = K1(r, y);
  if (b.found) {
    f++;
    const x = JSON.stringify({ deltas: b.deltas }), O = tv(x, c);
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
  const _ = ((D = g.error) == null ? void 0 : D.code) === "PLUGIN_SCHEMA_INVALID" ? g.error : h.error ?? g.error;
  return {
    ok: !1,
    code: _ ? _.code : "ENVELOPE_INVALID",
    reason: _ ? _.reason : "All JSON candidates failed validation",
    strippedText: r,
    candidateCount: f
  };
}
const nS = 2e3, aS = 4e3;
function n0(n) {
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
    var p, h;
    const m = typeof ((p = f.manifest) == null ? void 0 : p.order) == "number" && Number.isFinite(f.manifest.order) ? Math.floor(f.manifest.order) : 100, g = typeof ((h = d.manifest) == null ? void 0 : h.order) == "number" && Number.isFinite(d.manifest.order) ? Math.floor(d.manifest.order) : 100;
    return m !== g ? m - g : f.id < d.id ? -1 : f.id > d.id ? 1 : 0;
  }), { extractable: i, skippedIds: o };
}
function nv(n, i, o) {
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
      const g = pd(d, i);
      if (!g.enabled) continue;
      const p = g.content.trim();
      p && c.push({
        order: d.order,
        id: d.id,
        content: p,
        isCharter: d.role === "charter"
      });
    }
  return c.sort((f, d) => f.order !== d.order ? f.order - d.order : f.id < d.id ? -1 : f.id > d.id ? 1 : 0), {
    texts: c.map((f) => f.content),
    hasCharter: c.some((f) => f.isCharter)
  };
}
function lS(n) {
  var se, ae, ce, ge, ne, X, ee;
  const i = Math.max(128, n.maxAncestorSummaryChars ?? nS), o = Math.max(256, n.maxStoryChars ?? aS), r = nv(n.ancestorSummary, i, !1), c = nv(n.latestStory, o, !0), { extractable: f, skippedIds: d } = n0(n.plugins), m = f.map((W) => W.id), g = new Set(m), p = f.map((W) => {
    var le;
    const re = Object.entries(W.extractionSpec.collectionCaps).map(([de, N]) => `${de}<=${N}`).join(", "), V = re.length > 0 ? ` [caps: ${re}]` : "", w = ((le = W.manifest) == null ? void 0 : le.criticality) === "optional" ? " (optional)" : "";
    return `- "${W.id}"${w}: ${W.extractionSpec.promptHint}${V}`;
  }), h = Is(n.promptPacks, n.promptOverrides, g, "slot1_head"), y = Is(n.promptPacks, n.promptOverrides, g, "slot2_after_dsl"), b = Is(n.promptPacks, n.promptOverrides, g, "slot3_before_scene"), _ = Is(n.promptPacks, n.promptOverrides, g, "slot4_tail"), D = [];
  D.push(...Hs(n.customPrompts, "slot1_head"));
  const x = ((se = n.charterPrompt) == null ? void 0 : se.trim()) ?? "";
  x.length > 0 && D.push(x), D.push(...h.texts), x.length === 0 && !h.hasCharter ? D.push(
    [
      "You are a deterministic RPG state extractor.",
      'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
      "Do not include prose, explanations, or markdown outside the JSON object.",
      "Only emit finite numbers within declared bounds and respect collection caps.",
      "Active plugin extraction specs:",
      ...p
    ].join(`
`)
  ) : p.length > 0 && D.push(["Active plugin extraction specs:", ...p].join(`
`));
  const O = ((ae = n.anomalyPatchPrompt) == null ? void 0 : ae.trim()) ?? "";
  O.length > 0 && D.push(O), D.push(...y.texts);
  const K = ((ce = n.extraNote) == null ? void 0 : ce.trim()) ?? "";
  K.length > 0 && D.push(`<user_custom_compiler_note>
${K}
</user_custom_compiler_note>`), D.push(...Hs(n.customPrompts, "slot2_after_dsl"));
  const E = D.join(`

`), A = [];
  A.push(...b.texts), A.push(...Hs(n.customPrompts, "slot3_before_scene"));
  const k = [
    "[ANCESTOR_STATE_SUMMARY]",
    r.value || "(initial state)"
  ], T = ((ge = n.userInput) == null ? void 0 : ge.trim()) ?? "";
  T.length > 0 && k.push("", "[USER_INPUT]", T), k.push("", "[LATEST_STORY_FLOOR]", c.value || "(empty story)"), A.push(k.join(`
`));
  const j = ((ne = n.overrideHint) == null ? void 0 : ne.trim()) ?? "";
  j.length > 0 && A.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${j}
</override_hint>`
  ), A.push(..._.texts);
  const z = ((X = n.tailLockPrompt) == null ? void 0 : X.trim()) ?? "";
  z.length > 0 && A.push(z), A.push(...Hs(n.customPrompts, "slot4_tail"));
  const Y = ((ee = n.repairFeedback) == null ? void 0 : ee.trim()) ?? "";
  Y.length > 0 && A.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${Y}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。
</syntax_repair_feedback>`
  );
  const oe = A.join(`

`), te = ll(E) + ll(oe);
  return {
    systemPrompt: E,
    userPrompt: oe,
    estimatedBytes: te,
    activePluginIds: m,
    skippedPluginIds: d,
    storyTruncated: c.truncated,
    summaryTruncated: r.truncated,
    hasOverrideHint: j.length > 0,
    hasRepairFeedback: Y.length > 0
  };
}
const iS = 20, oS = 600;
function rS(n, i = oS) {
  return n.length <= i ? n : `${n.slice(0, i)}...(truncated ${n.length - i} chars)`;
}
function a0(n = iS) {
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
  const { scheduler: i } = n, o = n.createAbortController ?? vd, r = n.timeoutMs ?? sS, c = n.debounceMs ?? iu, f = Math.max(0, n.maxRetries ?? uS), d = Math.max(10, n.retryBaseDelayMs ?? cS), m = Math.max(0, Math.min(2, n.maxRepairAttempts ?? 0)), g = n.diagnostics ?? a0(), p = n.validateToken;
  let h = !1, y = null, b = null, _ = null;
  function D(A) {
    if (h)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!A)
      return { valid: !0 };
    if (A.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (p) {
      const k = p(A);
      if (!k.valid)
        return {
          valid: !1,
          kind: k.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${k.reason}`
        };
    }
    return { valid: !0 };
  }
  function x(A, k, T, j, z, Y) {
    return g.record({
      timestampMs: i.now(),
      ...A.token ? { floorTurnUid: A.token.floorTurnUid, swipeUid: A.token.swipeUid } : {},
      ...A.provider ? { provider: A.provider } : {},
      failureKind: k,
      reason: T,
      rawReplyPreview: j,
      attempts: z,
      elapsedMs: Y
    });
  }
  async function O(A, k, T, j) {
    const z = o();
    let Y = !1;
    const oe = () => {
      z.abort(j.reason ?? "Outer signal aborted");
    };
    j.aborted ? z.abort(j.reason ?? "Outer signal aborted") : j.addEventListener("abort", oe);
    let te = null;
    try {
      const se = new Promise((ge) => {
        te = i.setTimeout(() => {
          Y = !0, z.abort("SUBAPI_TIMEOUT"), ge({ timedOut: !0 });
        }, r);
      }), ae = A({
        systemPrompt: k,
        userPrompt: T,
        signal: z.signal
      }).then((ge) => ({ timedOut: !1, response: ge })), ce = await Promise.race([ae, se]);
      return ce.timedOut || Y ? (ae.catch(() => {
      }), { timedOut: !0 }) : ce;
    } finally {
      te !== null && i.clearTimeout(te), j.removeEventListener("abort", oe);
    }
  }
  async function K(A, k) {
    var W, re;
    const T = i.now(), { extractable: j } = n0(A.plugins);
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
    const z = n.requestSubApi;
    if (!z) {
      const V = "No requestSubApi transport configured", w = x(A, "unknown", V, "", 0, i.now() - T);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: V,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - T,
        diagnostic: w
      };
    }
    const Y = D(A.token);
    if (!Y.valid)
      return {
        ok: !1,
        failureKind: Y.kind,
        reason: Y.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - T
      };
    if (k != null && k.aborted)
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
    const oe = o(), te = () => oe.abort("TOKEN_ABORTED"), se = () => oe.abort("SUPERSEDED");
    (W = A.token) == null || W.signal.addEventListener("abort", te), k == null || k.addEventListener("abort", se);
    const ae = Math.max(
      0,
      Math.min(2, A.maxRepairAttempts ?? m)
    ), ce = (V) => lS({
      ancestorSummary: A.ancestorSummary,
      latestStory: A.latestStory,
      plugins: j,
      ...A.provider ? { provider: A.provider } : {},
      ...A.maxAncestorSummaryChars !== void 0 ? { maxAncestorSummaryChars: A.maxAncestorSummaryChars } : {},
      ...A.maxStoryChars !== void 0 ? { maxStoryChars: A.maxStoryChars } : {},
      ...A.userInput !== void 0 ? { userInput: A.userInput } : {},
      ...A.overrideHint !== void 0 ? { overrideHint: A.overrideHint } : {},
      ...A.charterPrompt !== void 0 ? { charterPrompt: A.charterPrompt } : {},
      ...A.anomalyPatchPrompt !== void 0 ? { anomalyPatchPrompt: A.anomalyPatchPrompt } : {},
      ...A.extraNote !== void 0 ? { extraNote: A.extraNote } : {},
      ...A.tailLockPrompt !== void 0 ? { tailLockPrompt: A.tailLockPrompt } : {},
      ...A.promptPacks ? { promptPacks: A.promptPacks } : {},
      ...A.promptOverrides ? { promptOverrides: A.promptOverrides } : {},
      ...A.customPrompts ? { customPrompts: A.customPrompts } : {},
      ...V !== void 0 ? { repairFeedback: V } : {}
    });
    let ge = ce(), ne = 0, X = 0, ee = 0;
    try {
      for (; ; ) {
        const V = D(A.token);
        if (!V.valid)
          return {
            ok: !1,
            failureKind: V.kind,
            reason: V.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ne,
            repairAttemptsUsed: ee,
            elapsedMs: i.now() - T
          };
        if (k != null && k.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ne,
            repairAttemptsUsed: ee,
            elapsedMs: i.now() - T
          };
        ne++;
        try {
          const w = await O(
            z,
            ge.systemPrompt,
            ge.userPrompt,
            oe.signal
          );
          if (w.timedOut) {
            const I = i.now() - T, ie = `Sub-API request timed out after ${r}ms`, fe = x(A, "timeout", ie, "", ne, I);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: ie,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ne,
              repairAttemptsUsed: ee,
              elapsedMs: I,
              diagnostic: fe
            };
          }
          const le = D(A.token);
          if (!le.valid)
            return {
              ok: !1,
              failureKind: le.kind,
              reason: le.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ne,
              repairAttemptsUsed: ee,
              elapsedMs: i.now() - T
            };
          if (k != null && k.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ne,
              repairAttemptsUsed: ee,
              elapsedMs: i.now() - T
            };
          const de = tS(w.response.rawText, j, A.dslRoutes), N = i.now() - T;
          if (!de.ok) {
            if (ee < ae) {
              ee++, ge = ce(de.reason);
              continue;
            }
            const I = x(
              A,
              "schema_invalid",
              de.reason,
              w.response.rawText,
              ne,
              N
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: de.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ne,
              repairAttemptsUsed: ee,
              elapsedMs: N,
              diagnostic: I
            };
          }
          return {
            ok: !0,
            deltas: de.deltas,
            stage: de.stage,
            attempts: ne,
            repairAttemptsUsed: ee,
            elapsedMs: N,
            channel: w.response.channel,
            optionalPluginErrors: de.optionalPluginErrors
          };
        } catch (w) {
          const le = D(A.token);
          if (!le.valid)
            return {
              ok: !1,
              failureKind: le.kind,
              reason: le.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ne,
              repairAttemptsUsed: ee,
              elapsedMs: i.now() - T
            };
          if (k != null && k.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ne,
              repairAttemptsUsed: ee,
              elapsedMs: i.now() - T
            };
          const de = dS(w);
          if (de.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: de.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ne,
              repairAttemptsUsed: ee,
              elapsedMs: i.now() - T
            };
          if (de.retryable && X < f) {
            X++;
            const fe = d * Math.pow(2, X - 1);
            if (!await mS(i, fe, oe.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: ne,
                repairAttemptsUsed: ee,
                elapsedMs: i.now() - T
              };
            continue;
          }
          const I = i.now() - T, ie = x(
            A,
            de.kind,
            de.message,
            "",
            ne,
            I
          );
          return {
            ok: !1,
            failureKind: de.kind,
            reason: de.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: ne,
            repairAttemptsUsed: ee,
            elapsedMs: I,
            diagnostic: ie
          };
        }
      }
    } finally {
      (re = A.token) == null || re.signal.removeEventListener("abort", te), k == null || k.removeEventListener("abort", se);
    }
  }
  function E(A = "Cancelled pending debounced sub-API request") {
    if (y !== null && (i.clearTimeout(y), y = null), b) {
      const k = b;
      b = null, k({
        ok: !1,
        failureKind: "token_invalidated",
        reason: A,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      });
    }
    _ && (_.abort(A), _ = null);
  }
  return {
    executeNow(A) {
      return K(A);
    },
    scheduleDebounced(A) {
      return E("Superseded by newer debounced swipe/request"), h ? Promise.resolve({
        ok: !1,
        failureKind: "aborted",
        reason: "Sub-API orchestrator disposed",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      }) : new Promise((k) => {
        b = k, y = i.setTimeout(() => {
          y = null, b = null;
          const T = o();
          _ = T, K(A, T.signal).then((j) => {
            _ === T && (_ = null), k(j);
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
      h = !0, E("Sub-API orchestrator disposed"), g.clear();
    }
  };
}
const Ks = 40, cd = 20, hS = 2;
function rl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function yt(n, i, o) {
  return typeof n == "number" && Number.isFinite(n) && n >= i && n <= o;
}
function Na(n, i, o) {
  return typeof n == "string" && n.length >= i && n.length <= o;
}
function fd(n) {
  return n <= -25 ? "hostile" : n >= 70 ? "bonded" : n >= 25 ? "friendly" : "neutral";
}
function av(n, i, o, r, c) {
  const f = r > c, d = n <= Math.floor(i * 0.2), m = o <= 0, g = [];
  return f && g.push("ENCUMBERED"), d && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: f, criticalHp: d, exhausted: m, derivedTags: g };
}
function pS(n) {
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    if (i.length >= Ks) break;
    if (!rl(o) || !Na(o.id, 1, 64) || !Na(o.name, 1, 64) || !yt(o.qty, 1, 9999))
      continue;
    const r = o.weight !== void 0 && yt(o.weight, 0, 500) ? o.weight : void 0;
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
    if (!rl(o) || !Na(o.actorId, 1, 64) || !Na(o.name, 1, 64) || !yt(o.affinity, -100, 100))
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
    if (!rl(o))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!Na(o.id, 1, 64) || !Na(o.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!yt(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (o.weight !== void 0 && !yt(o.weight, 0, 500))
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
    if (!rl(o))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!Na(o.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!yt(o.qty, 1, 999))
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
    if (!rl(o))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!Na(o.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (o.name !== void 0 && !Na(o.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!yt(o.affinityDelta, -50, 50))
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
  return rl(n) && typeof n.hp == "number" && typeof n.maxHp == "number" && typeof n.encumbered == "boolean" && typeof n.criticalHp == "boolean" && typeof n.exhausted == "boolean";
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
      if (!rl(n) || !yt(n.hp, 0, 9999) || !yt(n.maxHp, 1, 9999) || !yt(n.load, 0, 9999) || !yt(n.maxLoad, 1, 9999))
        return o;
      const r = Math.min(n.hp, n.maxHp), c = n.maxHp, f = yt(n.maxMp, 1, 9999) ? n.maxMp : o.maxMp, d = yt(n.mp, 0, f) ? n.mp : Math.min(o.mp, f), m = yt(n.maxStamina, 1, 9999) ? n.maxStamina : o.maxStamina, g = yt(n.stamina, 0, m) ? n.stamina : Math.min(o.stamina, m), p = yt(n.gold, 0, 9999999) ? Math.floor(n.gold) : o.gold, h = n.load, y = n.maxLoad, b = av(r, c, g, h, y);
      return {
        hp: r,
        maxHp: c,
        mp: d,
        maxMp: f,
        stamina: g,
        maxStamina: m,
        gold: p,
        load: h,
        maxLoad: y,
        ...b,
        inventory: pS(n.inventory),
        relationships: vS(n.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Ks,
        relationships: cd
      },
      validate(n) {
        if (!rl(n))
          return { ok: !1, reason: "Delta must be an object" };
        const i = n.hpDelta, o = n.mpDelta, r = n.staminaDelta, c = n.goldDelta, f = n.loadDelta;
        if (i !== void 0 && !yt(i, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (o !== void 0 && !yt(o, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (r !== void 0 && !yt(r, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (c !== void 0 && !yt(c, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (f !== void 0 && !yt(f, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let d;
        if (n.inventoryAdd !== void 0) {
          const p = yS(n.inventoryAdd);
          if (!p.ok) return p;
          d = p.value;
        }
        let m;
        if (n.inventoryRemove !== void 0) {
          const p = bS(n.inventoryRemove);
          if (!p.ok) return p;
          m = p.value;
        }
        let g;
        if (n.relationshipDeltas !== void 0) {
          const p = xS(n.relationshipDeltas);
          if (!p.ok) return p;
          g = p.value;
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
          const D = g.get(_.id);
          D ? g.set(_.id, {
            ...D,
            name: _.name,
            qty: Math.min(9999, D.qty + _.qty),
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
          const D = g.get(_.id);
          if (!D) continue;
          const x = D.qty - _.qty;
          x <= 0 ? g.delete(_.id) : g.set(_.id, { ...D, qty: x });
        }
      const p = [...g.values()], h = /* @__PURE__ */ new Map();
      for (const _ of n.relationships)
        h.set(_.actorId, _);
      if (i.relationshipDeltas)
        for (const _ of i.relationshipDeltas) {
          const D = h.get(_.actorId);
          if (D) {
            const x = Math.max(-100, Math.min(100, Math.round(D.affinity + _.affinityDelta)));
            h.set(_.actorId, {
              actorId: D.actorId,
              name: _.name ?? D.name,
              affinity: x,
              tier: fd(x)
            });
          } else if (h.size < cd) {
            const x = Math.max(-100, Math.min(100, Math.round(_.affinityDelta)));
            h.set(_.actorId, {
              actorId: _.actorId,
              name: _.name ?? _.actorId,
              affinity: x,
              tier: fd(x)
            });
          }
        }
      const y = [...h.values()], b = av(r, n.maxHp, f, m, n.maxLoad);
      return {
        ...n,
        hp: r,
        mp: c,
        stamina: f,
        gold: d,
        load: m,
        ...b,
        inventory: p,
        relationships: y
      };
    },
    formatSummary(n) {
      const i = n.derivedTags.map((f) => `[${f}]`).join(" "), o = i.length > 0 ? ` ${i}` : "", r = n.inventory.length > 0 ? ` | Bag ${n.inventory.length}/${Ks}` : "", c = n.relationships.length > 0 ? ` | Rel ${n.relationships.map((f) => `${f.name}:${f.affinity}(${f.tier})`).join(",")}` : "";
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
const Qo = "mvu-base", AS = "1.0.0", CS = 1, ES = {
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
      id: `${Qo}:role:${r}`,
      pluginId: Qo,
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
]), lv = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), l0 = /[（(]\s*护盾\s*[）)]/, kS = /[（(]\s*载具\s*[）)]/, i0 = /[（(]\s*战时\s*[）)]/, o0 = /[（(]\s*负面\s*[）)]/, DS = /[（(]\s*永久\s*[）)]/, OS = /[（(]\s*底线\s*[）)]/, wS = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, r0 = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, s0 = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, u0 = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function fn(n) {
  return TS.has(n);
}
function xd(n) {
  return DS.test(n);
}
function c0(n) {
  return l0.test(n);
}
function f0(n) {
  return kS.test(n);
}
function RS(n) {
  return !xd(n) && (l0.test(n) || i0.test(n));
}
function jS(n) {
  return !xd(n) && (o0.test(n) || i0.test(n));
}
function US(n) {
  return o0.test(n);
}
function Zs(n) {
  const i = n.replace(OS, "").trim();
  return i.length > 0 ? i : n.trim();
}
function dd(n) {
  return n.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function d0(n) {
  const i = n.match(r0);
  if (i && i[2] !== void 0)
    return { value: Number(i[2]), kind: "named" };
  const o = n.match(s0);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "lead" };
  const r = n.match(u0);
  return r && r[2] !== void 0 ? { value: Number(r[2]), kind: "unit" } : null;
}
function zS(n, i, o) {
  const r = Math.max(0, Math.floor(o)), c = i.kind === "named" ? r0 : i.kind === "lead" ? s0 : u0;
  return n.replace(c, (f, d) => `${d}${String(r)}`);
}
function Js(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function In(n, i, o = !1) {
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
function m0(n) {
  const i = n.trim();
  if (MS.has(i.toLowerCase()) || wS.test(i))
    return !0;
  if (c0(i) || f0(i)) {
    const o = d0(i);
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
    panelId: `${Qo}-panel`,
    pluginId: Qo,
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
`), ru = 32, su = 20, uu = 24, cu = 32, fu = 8, du = 20;
function Hn(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function en(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(n);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Sa(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function Ho(n, i, o) {
  const r = Object.keys(n);
  if (r.length > i)
    return `${o} exceeds max entries (${i})`;
  for (const c of r)
    if (fn(c) || c.trim().length === 0 || c.length > 80)
      return `${o} contains invalid or forbidden key '${c}'`;
  return null;
}
function HS(n) {
  if (!Hn(n))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let i;
  if (n.env !== void 0) {
    if (!Hn(n.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const b of ["time", "location", "currentGoal", "locationNote"])
      if (n.env[b] !== void 0) {
        const _ = Sa(n.env[b], 160, `env.${b}`);
        if (!_.ok) return _;
        y[b] = _.value;
      }
    i = y;
  }
  let o;
  if (n.protagonistName !== void 0) {
    const y = Sa(n.protagonistName, 60, "protagonistName");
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
    if (!Hn(n.baselineMeters))
      return { ok: !1, reason: "baselineMeters must be a plain object" };
    const y = Ho(n.baselineMeters, fu, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [b, _] of Object.entries(n.baselineMeters)) {
      if (!Hn(_))
        return { ok: !1, reason: `baselineMeters.${b} must be an object` };
      const D = {};
      if (_.current !== void 0) {
        const x = en(_.current, 0, 1e4, `baselineMeters.${b}.current`);
        if (!x.ok) return x;
        D.current = x.value;
      }
      if (_.delta !== void 0) {
        const x = en(_.delta, -1e4, 1e4, `baselineMeters.${b}.delta`);
        if (!x.ok) return x;
        D.delta = x.value;
      }
      if (_.max !== void 0) {
        const x = en(_.max, 1, 1e4, `baselineMeters.${b}.max`);
        if (!x.ok) return x;
        D.max = x.value;
      }
      f[b] = D;
    }
  }
  let d;
  if (n.buffsSet !== void 0) {
    if (!Hn(n.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = Ho(n.buffsSet, ru, "buffsSet");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [b, _] of Object.entries(n.buffsSet))
      if (_ === null)
        d[b] = null;
      else {
        const D = Sa(_, 180, `buffsSet.${b}`);
        if (!D.ok) return D;
        d[b] = D.value;
      }
  }
  let m;
  if (n.tasksSet !== void 0) {
    if (!Hn(n.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = Ho(n.tasksSet, su, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [b, _] of Object.entries(n.tasksSet)) {
      if (_ === null) {
        m[b] = null;
        continue;
      }
      if (!Hn(_))
        return { ok: !1, reason: `tasksSet.${b} must be an object or null` };
      const D = {};
      if (_.progress !== void 0) {
        const x = en(_.progress, 0, 100, `tasksSet.${b}.progress`);
        if (!x.ok) return x;
        D.progress = x.value;
      }
      if (_.progressDelta !== void 0) {
        const x = en(_.progressDelta, -100, 100, `tasksSet.${b}.progressDelta`);
        if (!x.ok) return x;
        D.progressDelta = x.value;
      }
      if (_.maxProgress !== void 0) {
        const x = en(_.maxProgress, 1, 100, `tasksSet.${b}.maxProgress`);
        if (!x.ok) return x;
        D.maxProgress = x.value;
      }
      if (_.risk !== void 0) {
        const x = en(_.risk, 0, 100, `tasksSet.${b}.risk`);
        if (!x.ok) return x;
        D.risk = x.value;
      }
      if (_.riskDelta !== void 0) {
        const x = en(_.riskDelta, -100, 100, `tasksSet.${b}.riskDelta`);
        if (!x.ok) return x;
        D.riskDelta = x.value;
      }
      if (_.maxRisk !== void 0) {
        const x = en(_.maxRisk, 1, 100, `tasksSet.${b}.maxRisk`);
        if (!x.ok) return x;
        D.maxRisk = x.value;
      }
      if (_.note !== void 0) {
        const x = Sa(_.note, 160, `tasksSet.${b}.note`);
        if (!x.ok) return x;
        D.note = x.value;
      }
      m[b] = D;
    }
  }
  let g;
  if (n.rolesSet !== void 0) {
    if (!Hn(n.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = Ho(n.rolesSet, uu, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [b, _] of Object.entries(n.rolesSet)) {
      if (_ === null) {
        g[b] = null;
        continue;
      }
      if (!Hn(_))
        return { ok: !1, reason: `rolesSet.${b} must be an object or null` };
      const D = {};
      if (_.camp !== void 0) {
        if (_.camp !== "友方" && _.camp !== "敌方" && _.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${b}.camp must be 友方|敌方|中立` };
        D.camp = _.camp;
      }
      if (_.panel !== void 0) {
        const x = Sa(_.panel, 80, `rolesSet.${b}.panel`);
        if (!x.ok) return x;
        D.panel = x.value;
      }
      if (_.hpCurrent !== void 0) {
        const x = en(_.hpCurrent, 0, 1e5, `rolesSet.${b}.hpCurrent`);
        if (!x.ok) return x;
        D.hpCurrent = x.value;
      }
      if (_.hpMax !== void 0) {
        const x = en(_.hpMax, 1, 1e5, `rolesSet.${b}.hpMax`);
        if (!x.ok) return x;
        D.hpMax = x.value;
      }
      if (_.affinity !== void 0) {
        const x = en(_.affinity, -100, 100, `rolesSet.${b}.affinity`);
        if (!x.ok) return x;
        D.affinity = x.value;
      }
      if (_.affinityDelta !== void 0) {
        const x = en(_.affinityDelta, -100, 100, `rolesSet.${b}.affinityDelta`);
        if (!x.ok) return x;
        D.affinityDelta = x.value;
      }
      if (_.status !== void 0) {
        const x = Sa(_.status, 120, `rolesSet.${b}.status`);
        if (!x.ok) return x;
        D.status = x.value;
      }
      g[b] = D;
    }
  }
  let p;
  if (n.skillsSet !== void 0) {
    if (!Hn(n.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = Ho(n.skillsSet, cu, "skillsSet");
    if (y) return { ok: !1, reason: y };
    p = {};
    for (const [b, _] of Object.entries(n.skillsSet))
      if (_ === null)
        p[b] = null;
      else {
        const D = Sa(_, 180, `skillsSet.${b}`);
        if (!D.ok) return D;
        p[b] = D.value;
      }
  }
  let h;
  if (n.loreAdd !== void 0) {
    if (!Array.isArray(n.loreAdd) || n.loreAdd.length > 8)
      return { ok: !1, reason: "loreAdd must be an array of at most 8 entries" };
    h = [];
    for (let y = 0; y < n.loreAdd.length; y++) {
      const b = n.loreAdd[y];
      if (!Hn(b))
        return { ok: !1, reason: `loreAdd[${y}] must be an object` };
      const _ = Sa(b.name, 60, `loreAdd[${y}].name`);
      if (!_.ok || _.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const D = Sa(b.text, 120, `loreAdd[${y}].text`);
      if (!D.ok || D.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].text must be a non-empty string` };
      h.push({ name: _.value.trim(), text: D.value.trim() });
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
      ...p !== void 0 ? { skillsSet: p } : {},
      ...h !== void 0 ? { loreAdd: h } : {}
    }
  };
}
const iv = /倒地|濒死/, IS = /倒地|濒死|战后负伤/;
function g0() {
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
function la(n, i) {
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
function qS(n) {
  const i = g0();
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
    for (const [b, _] of Object.entries(n.baselineMeters)) {
      if (fn(b) || !cn(_)) continue;
      const D = typeof _.max == "number" && Number.isFinite(_.max) ? Ve(_.max, 1, 1e4) : 10, x = typeof _.current == "number" && Number.isFinite(_.current) ? Ve(_.current, 0, D) : D;
      f[b] = {
        key: b,
        displayName: typeof _.displayName == "string" && _.displayName.trim().length > 0 ? _.displayName.trim() : Zs(b),
        current: x,
        max: D
      };
    }
  const d = {};
  if (cn(n.buffs))
    for (const [b, _] of Object.entries(n.buffs))
      fn(b) || typeof _ != "string" || m0(_) || (d[b] = _.slice(0, 180));
  const m = {};
  if (cn(n.tasks))
    for (const [b, _] of Object.entries(n.tasks)) {
      if (fn(b) || !cn(_)) continue;
      const D = typeof _.maxProgress == "number" ? Ve(_.maxProgress, 1, 100) : 3, x = typeof _.maxRisk == "number" ? Ve(_.maxRisk, 1, 100) : 3;
      m[b] = {
        progress: typeof _.progress == "number" ? Ve(_.progress, 0, D) : 0,
        maxProgress: D,
        risk: typeof _.risk == "number" ? Ve(_.risk, 0, x) : 0,
        maxRisk: x,
        note: typeof _.note == "string" ? _.note.slice(0, 160) : ""
      };
    }
  const g = {};
  if (cn(n.roles))
    for (const [b, _] of Object.entries(n.roles)) {
      if (fn(b) || !cn(_)) continue;
      const D = _.camp === "友方" || _.camp === "敌方" || _.camp === "中立" ? _.camp : "中立", x = typeof _.hpMax == "number" && Number.isFinite(_.hpMax) ? Ve(_.hpMax, 1, 1e5) : void 0, O = typeof _.hpCurrent == "number" && Number.isFinite(_.hpCurrent) ? Ve(_.hpCurrent, 0, x ?? 1e5) : void 0;
      g[b] = {
        camp: D,
        panel: typeof _.panel == "string" ? _.panel.slice(0, 80) : "平民",
        ...O !== void 0 ? { hpCurrent: O } : {},
        ...x !== void 0 ? { hpMax: x } : {},
        affinity: typeof _.affinity == "number" ? Ve(_.affinity, -100, 100) : 0,
        status: typeof _.status == "string" ? _.status.slice(0, 120) : "在场"
      };
    }
  const p = {};
  if (cn(n.skills))
    for (const [b, _] of Object.entries(n.skills))
      fn(b) || typeof _ != "string" || _.trim().length === 0 || (p[b] = _.slice(0, 180));
  const h = [];
  if (Array.isArray(n.loreLog))
    for (const b of n.loreLog.slice(-du))
      cn(b) && typeof b.name == "string" && typeof b.text == "string" && h.push({
        name: b.name.slice(0, 60),
        text: b.text.slice(0, 120),
        time: typeof b.time == "string" ? b.time.slice(0, 60) : ""
      });
  const y = cn(n.config) && typeof n.config.autoBaselineCollapse == "boolean" ? n.config.autoBaselineCollapse : i.config.autoBaselineCollapse;
  return {
    env: o,
    protagonistName: r,
    gold: c,
    baselineMeters: la(f, fu),
    buffs: la(d, ru),
    tasks: la(m, su),
    roles: la(g, uu),
    skills: la(p, cu),
    loreLog: h,
    config: { autoBaselineCollapse: y }
  };
}
function h0(n, i) {
  if (Object.prototype.hasOwnProperty.call(n, i))
    return i;
  const o = Zs(i), r = Object.keys(n).filter((c) => Zs(c) === o);
  return r.length === 1 && r[0] !== void 0 ? r[0] : i;
}
function p0(n, i, o, r) {
  if (!r)
    return { events: [], cues: [] };
  const c = [], f = [];
  for (const d of Object.values(i)) {
    const m = `${d.displayName}归零`;
    if (d.current <= 0) {
      const g = n[d.key], p = !g || g.current > 0;
      m in o || (o[m] = "核心底线崩溃·强制失控/退场(负面)"), p && (c.push({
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
function Rl(n) {
  const i = {};
  for (const [o, r] of Object.entries(n))
    fn(o) || m0(r) || (i[o] = r);
  return la(i, ru);
}
function PS(n, i) {
  const o = n.trim();
  if (o === "主角") return !0;
  const r = Js(o).core, c = Js(i).core;
  return !!(c && (o === i || r === c));
}
function v0(n, i, o) {
  var D, x, O, K;
  const r = {
    time: ((D = i.env) == null ? void 0 : D.time) !== void 0 && !lv.has(i.env.time.trim()) ? i.env.time.trim() : n.env.time,
    location: ((x = i.env) == null ? void 0 : x.location) !== void 0 && !lv.has(i.env.location.trim()) ? dd(i.env.location) : dd(n.env.location),
    currentGoal: ((O = i.env) == null ? void 0 : O.currentGoal) !== void 0 ? i.env.currentGoal.trim() : n.env.currentGoal,
    locationNote: ((K = i.env) == null ? void 0 : K.locationNote) !== void 0 ? i.env.locationNote.trim() : n.env.locationNote
  }, c = i.protagonistName !== void 0 && i.protagonistName.trim().length > 0 ? i.protagonistName.trim() : n.protagonistName;
  let f = n.gold;
  i.goldSet !== void 0 ? f = Ve(i.goldSet, 0, 1e8) : i.goldDelta !== void 0 && (f = Ve(n.gold + i.goldDelta, 0, 1e8));
  const d = { ...n.baselineMeters };
  if (i.baselineMeters)
    for (const [E, A] of Object.entries(i.baselineMeters)) {
      if (fn(E)) continue;
      const k = h0(d, E), T = d[k], j = A.max !== void 0 ? Ve(A.max, 1, 1e4) : (T == null ? void 0 : T.max) ?? 10;
      let z = (T == null ? void 0 : T.current) ?? j;
      A.current !== void 0 ? z = Ve(A.current, 0, j) : A.delta !== void 0 ? z = Ve(z + A.delta, 0, j) : z = Ve(z, 0, j), d[k] = {
        key: k,
        displayName: (T == null ? void 0 : T.displayName) ?? Zs(k),
        current: z,
        max: j
      };
    }
  const m = { ...n.buffs };
  if (i.buffsSet) {
    for (const [E, A] of Object.entries(i.buffsSet))
      if (!fn(E))
        if (A === null) {
          const k = In(m, E, !1);
          k && delete m[k];
        } else {
          const k = In(m, E, !0);
          m[k ?? E] = A;
        }
  }
  const g = p0(
    n.baselineMeters,
    d,
    m,
    n.config.autoBaselineCollapse
  ), p = { ...n.tasks };
  if (i.tasksSet)
    for (const [E, A] of Object.entries(i.tasksSet)) {
      if (fn(E)) continue;
      if (A === null) {
        const te = In(p, E, !1);
        te && delete p[te];
        continue;
      }
      const k = In(p, E, !0) ?? E, T = p[k], j = A.maxProgress !== void 0 ? Ve(A.maxProgress, 1, 100) : (T == null ? void 0 : T.maxProgress) ?? 3, z = A.maxRisk !== void 0 ? Ve(A.maxRisk, 1, 100) : (T == null ? void 0 : T.maxRisk) ?? 3, Y = A.progress !== void 0 ? Ve(A.progress, 0, j) : Ve(((T == null ? void 0 : T.progress) ?? 0) + (A.progressDelta ?? 0), 0, j), oe = A.risk !== void 0 ? Ve(A.risk, 0, z) : Ve(((T == null ? void 0 : T.risk) ?? 0) + (A.riskDelta ?? 0), 0, z);
      p[k] = {
        progress: Y,
        maxProgress: j,
        risk: oe,
        maxRisk: z,
        note: A.note !== void 0 ? A.note : (T == null ? void 0 : T.note) ?? ""
      };
    }
  const h = { ...n.roles };
  if (i.rolesSet)
    for (const [E, A] of Object.entries(i.rolesSet)) {
      if (fn(E) || PS(E, c)) continue;
      if (A === null) {
        const oe = In(h, E, !1);
        oe && delete h[oe];
        continue;
      }
      const k = In(h, E, !0) ?? E, T = h[k], j = A.hpMax !== void 0 ? Ve(A.hpMax, 1, 1e5) : T == null ? void 0 : T.hpMax, z = A.hpCurrent !== void 0 ? Ve(A.hpCurrent, 0, j ?? 1e5) : (T == null ? void 0 : T.hpCurrent) !== void 0 && j !== void 0 ? Ve(T.hpCurrent, 0, j) : T == null ? void 0 : T.hpCurrent, Y = A.affinity !== void 0 ? Ve(A.affinity, -100, 100) : Ve(((T == null ? void 0 : T.affinity) ?? 0) + (A.affinityDelta ?? 0), -100, 100);
      h[k] = {
        camp: A.camp ?? (T == null ? void 0 : T.camp) ?? "中立",
        panel: A.panel ?? (T == null ? void 0 : T.panel) ?? "平民",
        ...z !== void 0 ? { hpCurrent: z } : {},
        ...j !== void 0 ? { hpMax: j } : {},
        affinity: Y,
        status: A.status ?? (T == null ? void 0 : T.status) ?? "在场"
      };
    }
  const y = { ...n.skills };
  if (i.skillsSet) {
    for (const [E, A] of Object.entries(i.skillsSet))
      if (!fn(E))
        if (A === null || A.trim().length === 0) {
          const k = In(y, E, !1);
          k && delete y[k];
        } else {
          const k = In(y, E, !0);
          y[k ?? E] = A;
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
      baselineMeters: la(d, fu),
      buffs: Rl(m),
      tasks: la(p, su),
      roles: la(h, uu),
      skills: la(y, cu),
      loreLog: b.slice(-du),
      config: n.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function VS(n, i, o) {
  const r = v0(n, i);
  return r.rejected ? n : r.nextState;
}
function GS(n, i, o, r) {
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
    const d = h0(n.baselineMeters, c), m = n.baselineMeters[d];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${c}` };
    const g = Ve(m.current + f, 0, m.max), p = {
      ...n.baselineMeters,
      [d]: { ...m, current: g }
    }, h = { ...n.buffs }, y = p0(
      n.baselineMeters,
      p,
      h,
      n.config.autoBaselineCollapse
    );
    return {
      nextState: {
        ...n,
        baselineMeters: p,
        buffs: Rl(h)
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
    const f = { ...n.buffs }, d = [], m = (p, h) => {
      for (const [y, b] of Object.entries(f)) {
        if (c <= 0) break;
        if (!p(b)) continue;
        const _ = d0(b);
        !_ || !Number.isFinite(_.value) || _.value <= 0 || (_.value > c ? (f[y] = zS(b, _, _.value - c), c = 0) : (c -= _.value, delete f[y], h && d.push(y)));
      }
    };
    m(c0, !1), c > 0 && m(f0, !0);
    const g = d.length > 0 ? [
      {
        type: "mvu.vehicle.broken",
        payload: { brokenVehicles: d }
      }
    ] : [];
    return {
      nextState: { ...n, buffs: Rl(f) },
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
        const g = In(c, d, !1);
        if (!g) continue;
        const p = c[g];
        if (!p) continue;
        const h = typeof m.hp == "number" && Number.isFinite(m.hp) ? Math.max(0, Math.round(m.hp)) : void 0, y = typeof m.maxHp == "number" && Number.isFinite(m.maxHp) ? Math.max(1, Math.round(m.maxHp)) : p.hpMax;
        if (h === void 0) continue;
        let b = p.status;
        h <= 0 && !iv.test(b) ? b = "倒地濒死" : h > 0 && iv.test(b) && (b = "战后负伤"), c[g] = {
          ...p,
          hpCurrent: h,
          ...y !== void 0 ? { hpMax: y } : {},
          status: b
        };
      }
    return {
      nextState: {
        ...n,
        buffs: Rl(r),
        roles: c
      }
    };
  }
  if (i.type === "combat.downed")
    return "重伤虚弱" in n.buffs ? { nextState: n } : {
      nextState: {
        ...n,
        buffs: Rl({ ...n.buffs, 重伤虚弱: "全检定-3(负面)" })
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
        buffs: Rl(r),
        roles: c
      }
    };
  }
  if (i.type === "items.carrier.depleted") {
    const r = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!r)
      return { nextState: n };
    const c = { ...n.skills }, f = In(c, r, !1);
    f && delete c[f];
    const d = { ...n.buffs }, m = In(d, r, !1);
    return m && d[m] !== void 0 && xd(d[m]) && delete d[m], {
      nextState: {
        ...n,
        skills: c,
        buffs: Rl(d)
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
function FS() {
  return {
    id: Qo,
    version: AS,
    schemaVersion: CS,
    manifest: ES,
    gmPrompt: LS,
    initialState: g0,
    migrate: (n) => qS(n),
    extractionSpec: {
      promptHint: BS,
      collectionCaps: {
        buffs: ru,
        tasks: su,
        roles: uu,
        skills: cu,
        baselineMeters: fu,
        loreLog: du
      },
      validate: HS
    },
    reduce: VS,
    reduceV2: v0,
    handleAction: GS,
    handleEvent: YS,
    buildCodexEntries: NS,
    buildDeclarativePanel: $S,
    formatSummary: XS
  };
}
const Zo = "d20-combat", KS = "1.0.0", QS = 1, ZS = {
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
      id: `${Zo}:active_encounter`,
      pluginId: Zo,
      scope: "global",
      keys: ["战斗", ...Object.keys(n.encounter.enemies)],
      alwaysOn: !0,
      priority: 90,
      content: c,
      tags: ["combat"]
    }
  ];
}
const Sd = 2, _d = 12, y0 = "无(徒手1d4钝击|力或敏)", Ws = "无(基础AC10+敏调)", WS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Ui(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Vt(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(n);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Xo(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function ov(n, i, o) {
  if (!Ui(n))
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
    if (!Ui(d))
      return { ok: !1, reason: `${o}.${f} must be an object or null` };
    const m = {};
    if (d.hp !== void 0) {
      const g = Vt(d.hp, 0, 1e5, `${o}.${f}.hp`);
      if (!g.ok) return g;
      m.hp = g.value;
    }
    if (d.hpDelta !== void 0) {
      const g = Vt(d.hpDelta, -1e5, 1e5, `${o}.${f}.hpDelta`);
      if (!g.ok) return g;
      m.hpDelta = g.value;
    }
    if (d.maxHp !== void 0) {
      const g = Vt(d.maxHp, 1, 1e5, `${o}.${f}.maxHp`);
      if (!g.ok) return g;
      m.maxHp = g.value;
    }
    if (d.ac !== void 0) {
      const g = Vt(d.ac, 0, 60, `${o}.${f}.ac`);
      if (!g.ok) return g;
      m.ac = g.value;
    }
    if (d.dc !== void 0) {
      const g = Vt(d.dc, 0, 60, `${o}.${f}.dc`);
      if (!g.ok) return g;
      m.dc = g.value;
    }
    if (d.action !== void 0) {
      const g = Xo(d.action, 140, `${o}.${f}.action`);
      if (!g.ok) return g;
      m.action = g.value;
    }
    if (d.status !== void 0) {
      const g = Xo(d.status, 100, `${o}.${f}.status`);
      if (!g.ok) return g;
      m.status = g.value;
    }
    if (d.count !== void 0) {
      const g = Vt(d.count, 0, 999, `${o}.${f}.count`);
      if (!g.ok) return g;
      m.count = g.value;
    }
    if (d.maxCount !== void 0) {
      const g = Vt(d.maxCount, 1, 999, `${o}.${f}.maxCount`);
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
  if (!Ui(n))
    return { ok: !1, reason: "d20-combat delta must be a plain object" };
  let i;
  if (n.damage !== void 0) {
    const x = Vt(n.damage, 0, 1e5, "damage");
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
    const x = Vt(n.heal, 0, 1e5, "heal");
    if (!x.ok) return x;
    r = x.value;
  }
  let c;
  if (n.hpDelta !== void 0) {
    const x = Vt(n.hpDelta, -1e5, 1e5, "hpDelta");
    if (!x.ok) return x;
    c = x.value;
  }
  let f;
  if (n.mpDelta !== void 0) {
    const x = Vt(n.mpDelta, -1e4, 1e4, "mpDelta");
    if (!x.ok) return x;
    f = x.value;
  }
  let d;
  if (n.mpSet !== void 0) {
    const x = Vt(n.mpSet, 0, 1e4, "mpSet");
    if (!x.ok) return x;
    d = x.value;
  }
  let m;
  if (n.expDelta !== void 0) {
    const x = Vt(n.expDelta, 0, 5e5, "expDelta");
    if (!x.ok) return x;
    m = x.value;
  }
  let g;
  if (n.pbSet !== void 0) {
    const x = Vt(n.pbSet, 0, 20, "pbSet");
    if (!x.ok) return x;
    g = x.value;
  }
  let p;
  if (n.roleTitle !== void 0) {
    const x = Xo(n.roleTitle, 60, "roleTitle");
    if (!x.ok) return x;
    p = x.value;
  }
  let h;
  if (n.weapon !== void 0) {
    const x = Xo(n.weapon, 120, "weapon");
    if (!x.ok) return x;
    h = x.value;
  }
  let y;
  if (n.armor !== void 0) {
    const x = Xo(n.armor, 120, "armor");
    if (!x.ok) return x;
    y = x.value;
  }
  let b;
  if (n.attributes !== void 0) {
    if (!Ui(n.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const x = {};
    for (const O of ["str", "dex", "con", "int", "wis", "cha"])
      if (n.attributes[O] !== void 0) {
        const K = Vt(n.attributes[O], 1, 30, `attributes.${O}`);
        if (!K.ok) return K;
        x[O] = K.value;
      }
    b = x;
  }
  let _;
  if (n.rest !== void 0) {
    if (!Ui(n.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (n.rest.mode !== "short" && n.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let x;
    if (n.rest.explicitRoll !== void 0) {
      const O = Vt(n.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!O.ok) return O;
      x = O.value;
    }
    _ = {
      mode: n.rest.mode,
      ...x !== void 0 ? { explicitRoll: x } : {}
    };
  }
  let D;
  if (n.encounter !== void 0) {
    if (!Ui(n.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const x = {};
    if (n.encounter.active !== void 0) {
      if (typeof n.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      x.active = n.encounter.active;
    }
    if (n.encounter.round !== void 0) {
      const O = Vt(n.encounter.round, 0, 999, "encounter.round");
      if (!O.ok) return O;
      x.round = O.value;
    }
    if (n.encounter.initiativeOwner !== void 0) {
      const O = n.encounter.initiativeOwner;
      if (O !== "player" && O !== "enemy" && O !== "none")
        return { ok: !1, reason: "encounter.initiativeOwner must be player|enemy|none" };
      x.initiativeOwner = O;
    }
    if (n.encounter.alliesSet !== void 0) {
      const O = ov(n.encounter.alliesSet, Sd, "encounter.alliesSet");
      if (!O.ok) return O;
      x.alliesSet = O.value;
    }
    if (n.encounter.enemiesSet !== void 0) {
      const O = ov(
        n.encounter.enemiesSet,
        _d,
        "encounter.enemiesSet"
      );
      if (!O.ok) return O;
      x.enemiesSet = O.value;
    }
    if (n.encounter.clear !== void 0) {
      if (typeof n.encounter.clear != "boolean")
        return { ok: !1, reason: "encounter.clear must be boolean" };
      x.clear = n.encounter.clear;
    }
    D = x;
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
      ...p !== void 0 ? { roleTitle: p } : {},
      ...h !== void 0 ? { weapon: h } : {},
      ...y !== void 0 ? { armor: y } : {},
      ...b !== void 0 ? { attributes: b } : {},
      ..._ !== void 0 ? { rest: _ } : {},
      ...D !== void 0 ? { encounter: D } : {}
    }
  };
}
const b0 = [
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
function x0(n, i, o) {
  return Math.max(0, 8 + Math.max(0, n) + Math.max(tn(i), tn(o)));
}
function t_(n, i = b0) {
  let o = i[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const r of i)
    n >= r.exp && (o = r);
  return o;
}
const rv = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Gf(n, i, o = null, r = null) {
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
  ), p = c.match(
    /(?:力调|体调|智调|感调|魅调|属性调|调整值|STR|CON|INT|WIS|CHA)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), h = g && g[1] !== void 0 ? Number(g[1]) : null, y = p && p[1] !== void 0 ? Number(p[1]) : null, b = /中甲|中护/.test(c), _ = /重甲|重护/.test(c), D = h !== null ? h : _ ? 0 : b ? 2 : Number.POSITIVE_INFINITY;
  let x = 0, O = !1, K = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(c) && (!_ || h !== null) && (x += Math.min(m, D), O = !0);
  const E = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: tn(i.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: tn(i.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: tn(i.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: tn(i.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: tn(i.cha) }
  ];
  for (const k of E)
    k.re.test(c) && (x += k.mod, K = !0);
  !O && K && y !== null && (x = Math.min(x, y));
  let A = 0;
  if (o) {
    const k = (T) => {
      if (!T || !r || r.length === 0) return !1;
      for (const j of r)
        if (j.length >= 2 && T.includes(j)) return !0;
      return !1;
    };
    for (const [T, j] of Object.entries(o)) {
      if (rv.test(T) || !j.trim()) continue;
      const z = k(T);
      for (const Y of j.split(/[|｜,，;；\n]+/)) {
        if (!Y || rv.test(Y)) continue;
        const oe = z || k(Y);
        for (const te of Y.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const se = te[1] === "-";
          if (se && oe) continue;
          const ae = Number(te[2]) || 0;
          A += se ? -ae : ae;
        }
      }
    }
  }
  return Math.max(0, d + x + A);
}
function S0(n, i, o, r, c = Ws) {
  const f = Gf(n, i, o, r);
  return f !== null ? f : Gf(c, i, o, r) ?? Gf(Ws, i, o, r) ?? Math.max(0, 10 + tn(i.dex));
}
const n_ = /[（(]\s*护盾\s*[）)]/, a_ = /[（(]\s*载具\s*[）)]/, l_ = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, i_ = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, o_ = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function sv(n) {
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
    const m = sv(d);
    if (m <= 0) continue;
    const g = Math.min(m, r);
    c += g, r -= g;
  }
  for (const d of Object.values(i)) {
    if (r <= 0) break;
    if (!a_.test(d)) continue;
    const m = sv(d);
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
function uv(n, i) {
  if (!i || n.maxHp <= 0 || n.hp <= 0)
    return n;
  const o = n.hp <= n.maxHp * 0.5;
  return o && n.status.includes("围攻") ? { ...n, status: n.status.replace("围攻", "崩溃") } : !o && n.status.includes("崩溃") ? { ...n, status: n.status.replace("崩溃", "围攻") } : n;
}
function wi(n, i) {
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
            wi("力", n.attributes.str),
            wi("敏", n.attributes.dex),
            wi("体", n.attributes.con),
            wi("智", n.attributes.int),
            wi("感", n.attributes.wis),
            wi("魅", n.attributes.cha)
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
    panelId: `${Zo}-panel`,
    pluginId: Zo,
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
`), Pt = {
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
  defaultWeapon: y0,
  defaultArmor: Ws,
  defaultRoleTitle: "冒险者"
}, Li = {
  active: !1,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};
function _0() {
  const n = {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10
  };
  return {
    roleTitle: Pt.defaultRoleTitle,
    level: 1,
    pb: 2,
    exp: 0,
    hp: 12,
    maxHp: 12,
    mp: 10,
    maxMp: 10,
    ac: 10,
    dc: 10,
    weapon: y0,
    armor: Ws,
    attributes: n,
    encounter: Li,
    config: Pt
  };
}
function jl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function We(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function f_(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  if (!jl(i) || !jl(i.buffs)) return null;
  const o = {};
  for (const [r, c] of Object.entries(i.buffs))
    typeof c == "string" && (o[r] = c);
  return o;
}
function d_(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  return !jl(i) || !jl(i.roles) ? null : new Set(Object.keys(i.roles));
}
function m_(n) {
  const i = [];
  for (const o of Object.keys(n)) {
    const r = o.trim();
    r.length >= 2 && i.push(r);
  }
  return i;
}
function A0(n) {
  const i = {};
  for (const [o, r] of Object.entries(n))
    i[o] = { hp: r.hp, maxHp: r.maxHp };
  return i;
}
function cv(n, i, o) {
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
function g_(n) {
  const i = _0();
  if (!jl(n))
    return i;
  const o = jl(n.attributes) ? n.attributes : {}, r = {
    str: typeof o.str == "number" ? We(o.str, 1, 30) : i.attributes.str,
    dex: typeof o.dex == "number" ? We(o.dex, 1, 30) : i.attributes.dex,
    con: typeof o.con == "number" ? We(o.con, 1, 30) : i.attributes.con,
    int: typeof o.int == "number" ? We(o.int, 1, 30) : i.attributes.int,
    wis: typeof o.wis == "number" ? We(o.wis, 1, 30) : i.attributes.wis,
    cha: typeof o.cha == "number" ? We(o.cha, 1, 30) : i.attributes.cha
  }, c = typeof n.maxHp == "number" ? We(n.maxHp, 1, 1e5) : i.maxHp, f = typeof n.hp == "number" ? We(n.hp, 0, c) : c, d = typeof n.maxMp == "number" ? We(n.maxMp, 0, 1e5) : i.maxMp, m = typeof n.mp == "number" ? We(n.mp, 0, d) : d, g = typeof n.level == "number" ? We(n.level, 1, 20) : i.level, p = typeof n.pb == "number" ? We(n.pb, 0, 20) : i.pb, h = typeof n.exp == "number" ? We(n.exp, 0, 1e7) : i.exp, y = typeof n.weapon == "string" && n.weapon.trim().length > 0 ? n.weapon.slice(0, 120) : i.weapon, b = typeof n.armor == "string" && n.armor.trim().length > 0 ? n.armor.slice(0, 120) : i.armor, _ = typeof n.ac == "number" ? We(n.ac, 0, 60) : S0(b, r, null, null), D = typeof n.dc == "number" ? We(n.dc, 0, 60) : x0(p, r.wis, r.con), x = jl(n.config) ? n.config : {}, O = {
    autoCalcAC: typeof x.autoCalcAC == "boolean" ? x.autoCalcAC : Pt.autoCalcAC,
    autoCalcDC: typeof x.autoCalcDC == "boolean" ? x.autoCalcDC : Pt.autoCalcDC,
    autoCalcConHp: typeof x.autoCalcConHp == "boolean" ? x.autoCalcConHp : Pt.autoCalcConHp,
    autoLevelUp: typeof x.autoLevelUp == "boolean" ? x.autoLevelUp : Pt.autoLevelUp,
    autoCombatClose: typeof x.autoCombatClose == "boolean" ? x.autoCombatClose : Pt.autoCombatClose,
    autoSwarmState: typeof x.autoSwarmState == "boolean" ? x.autoSwarmState : Pt.autoSwarmState,
    autoSyncPB: typeof x.autoSyncPB == "boolean" ? x.autoSyncPB : Pt.autoSyncPB,
    autoDefaultEquipFill: typeof x.autoDefaultEquipFill == "boolean" ? x.autoDefaultEquipFill : Pt.autoDefaultEquipFill,
    autoEnemyZeroPrune: typeof x.autoEnemyZeroPrune == "boolean" ? x.autoEnemyZeroPrune : Pt.autoEnemyZeroPrune,
    autoProtagonistZeroDown: typeof x.autoProtagonistZeroDown == "boolean" ? x.autoProtagonistZeroDown : Pt.autoProtagonistZeroDown,
    autoRestFormula: typeof x.autoRestFormula == "boolean" ? x.autoRestFormula : Pt.autoRestFormula,
    protagonistMinHP: typeof x.protagonistMinHP == "number" ? We(x.protagonistMinHP, 0, 100) : Pt.protagonistMinHP,
    defaultWeapon: typeof x.defaultWeapon == "string" && x.defaultWeapon.trim().length > 0 ? x.defaultWeapon.slice(0, 120) : Pt.defaultWeapon,
    defaultArmor: typeof x.defaultArmor == "string" && x.defaultArmor.trim().length > 0 ? x.defaultArmor.slice(0, 120) : Pt.defaultArmor,
    defaultRoleTitle: typeof x.defaultRoleTitle == "string" && x.defaultRoleTitle.trim().length > 0 ? x.defaultRoleTitle.slice(0, 60) : Pt.defaultRoleTitle
  };
  return {
    roleTitle: typeof n.roleTitle == "string" && n.roleTitle.trim().length > 0 ? n.roleTitle.slice(0, 60) : i.roleTitle,
    level: g,
    pb: p,
    exp: h,
    hp: f,
    maxHp: c,
    mp: m,
    maxMp: d,
    ac: _,
    dc: D,
    weapon: y,
    armor: b,
    attributes: r,
    encounter: Li,
    config: O
  };
}
function qn(n, i, o) {
  var ge, ne, X, ee, W, re;
  const r = [], c = [], f = n.config, d = f_(o), m = d_(o), g = {
    str: ((ge = i.attributes) == null ? void 0 : ge.str) ?? n.attributes.str,
    dex: ((ne = i.attributes) == null ? void 0 : ne.dex) ?? n.attributes.dex,
    con: ((X = i.attributes) == null ? void 0 : X.con) ?? n.attributes.con,
    int: ((ee = i.attributes) == null ? void 0 : ee.int) ?? n.attributes.int,
    wis: ((W = i.attributes) == null ? void 0 : W.wis) ?? n.attributes.wis,
    cha: ((re = i.attributes) == null ? void 0 : re.cha) ?? n.attributes.cha
  };
  let p = n.maxHp, h = n.hp, y = n.maxMp, b = n.mp, _ = n.level, D = i.pbSet !== void 0 ? We(i.pbSet, 0, 20) : n.pb;
  const x = We(n.exp + (i.expDelta ?? 0), 0, 1e7), O = i.roleTitle !== void 0 && i.roleTitle.trim().length > 0 ? i.roleTitle.trim() : n.roleTitle;
  if (f.autoCalcConHp) {
    const V = tn(g.con) - tn(n.attributes.con);
    V !== 0 && (p = Math.max(1, p + V * _), V > 0 ? h = Math.min(p, h + V * _) : h = Math.min(p, h));
  }
  let K = i.weapon !== void 0 ? i.weapon.trim() : n.weapon, E = i.armor !== void 0 ? i.armor.trim() : n.armor;
  f.autoDefaultEquipFill && ((!K || K === "无") && (K = f.defaultWeapon), (!E || E === "无") && (E = f.defaultArmor));
  let A = i.damage ?? 0, k = !!i.bypassShield;
  if (i.hpDelta !== void 0 && i.hpDelta < 0 && (A += Math.abs(i.hpDelta)), A > 0) {
    if (k)
      h = Math.max(0, h - A);
    else {
      const V = r_(A, d);
      V.absorbedByShield + V.absorbedByVehicle > 0 && r.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: A }
      }), h = Math.max(0, h - V.overflowToHp);
    }
    c.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: h - n.hp },
      tone: h <= 0 ? "critical" : "warning"
    });
  }
  i.hpDelta !== void 0 && i.hpDelta > 0 && (h = Math.min(p, h + i.hpDelta)), i.heal !== void 0 && i.heal > 0 && (h = Math.min(p, h + i.heal)), i.mpSet !== void 0 ? b = We(i.mpSet, 0, y) : i.mpDelta !== void 0 && (b = We(b + i.mpDelta, 0, y));
  const T = n.encounter.active;
  let j = n.encounter, z = n.encounter.allies, Y = !1;
  if (i.encounter)
    if (i.encounter.clear)
      j = Li, T && (Y = !0);
    else {
      const V = { ...n.encounter.enemies };
      if (i.encounter.enemiesSet)
        for (const [N, I] of Object.entries(i.encounter.enemiesSet))
          I === null ? delete V[N] : V[N] = cv(N, V[N], I);
      const w = { ...n.encounter.allies };
      if (i.encounter.alliesSet)
        for (const [N, I] of Object.entries(i.encounter.alliesSet))
          I === null ? delete w[N] : (Object.keys(w).length < Sd || N in w) && (w[N] = cv(N, w[N], I));
      for (const [N, I] of Object.entries(V)) {
        if (I.hp <= 0) {
          f.autoEnemyZeroPrune && delete V[N];
          continue;
        }
        V[N] = uv(I, f.autoSwarmState);
      }
      for (const [N, I] of Object.entries(w)) {
        if (I.hp <= 0) {
          if (f.autoEnemyZeroPrune) {
            const ie = m !== null ? m.has(N) : !1, fe = I.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${N} ${I.status}`);
            if (!ie && fe && !/倒地|濒死/.test(I.status)) {
              delete w[N];
              continue;
            }
            /倒地|濒死/.test(I.status) || (w[N] = { ...I, status: "倒地濒死" });
          }
          continue;
        }
        w[N] = uv(I, f.autoSwarmState);
      }
      z = w;
      const le = Object.keys(V).length, de = i.encounter.active !== void 0 ? i.encounter.active : le > 0;
      if (f.autoCombatClose && le === 0 && (T || i.encounter.enemiesSet))
        j = Li, Y = !0;
      else {
        const N = {};
        for (const I of Object.keys(V).slice(0, _d)) {
          const ie = V[I];
          ie && (N[I] = ie);
        }
        j = {
          active: de,
          round: i.encounter.round ?? (T ? n.encounter.round : 1),
          initiativeOwner: i.encounter.initiativeOwner ?? n.encounter.initiativeOwner,
          allies: w,
          enemies: N
        };
      }
    }
  let oe = !1;
  if (f.autoProtagonistZeroDown && h <= 0 && (oe = !0, f.protagonistMinHP > 0 && p >= f.protagonistMinHP && (h = f.protagonistMinHP), (n.hp > 0 || j.active) && (f.autoCombatClose && j.active && (z = j.allies, j = Li, Y = !0), r.push({ type: "combat.downed", payload: { hp: h } }))), Y && r.push({
    type: "combat.closed",
    payload: {
      allies: A0(z)
    }
  }), i.rest && f.autoRestFormula) {
    const V = f.autoCalcConHp ? tn(g.con) : 0;
    if (i.rest.mode === "long")
      h = p, b = y, r.push({ type: "combat.rest.long", payload: {} });
    else {
      const w = i.rest.explicitRoll ?? (o ? o.rng.rollDice(1, 6)[0] ?? 4 : 4), le = Math.max(1, w + V), de = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      h = Math.min(p, h + le), b = Math.min(y, b + de);
    }
  }
  if (f.autoLevelUp) {
    const V = t_(x, b0);
    if (V.lvl > _) {
      const w = _, le = V.lvl - w, de = f.autoCalcConHp ? tn(g.con) : 0, N = Math.max(1, 5 + de) * le, I = 4 * le;
      _ = V.lvl, f.autoSyncPB && (D = V.pb), p += N, y += I, oe || (h = p, b = y);
      let ie = 0;
      for (let fe = w + 1; fe <= V.lvl; fe++)
        fe % 2 === 0 && ie++;
      r.push({
        type: "combat.level_up",
        payload: {
          fromLvl: w,
          toLvl: V.lvl,
          pb: D,
          gained: le,
          evenLevels: ie,
          hpGain: N,
          mpGain: I
        }
      }), c.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: le, maxHp: N, maxMp: I },
        tone: "positive"
      });
    }
  }
  const te = m_(j.enemies), se = f.autoCalcAC ? S0(E, g, d, te, f.defaultArmor) : n.ac, ae = f.autoCalcDC ? x0(D, g.wis, g.con) : n.dc;
  return f.protagonistMinHP > 0 && p >= f.protagonistMinHP && h < f.protagonistMinHP && (h = f.protagonistMinHP), {
    nextState: {
      roleTitle: O,
      level: _,
      pb: D,
      exp: x,
      hp: We(h, 0, p),
      maxHp: p,
      mp: We(b, 0, y),
      maxMp: y,
      ac: se,
      dc: ae,
      weapon: K,
      armor: E,
      attributes: g,
      encounter: j,
      config: f
    },
    ...r.length > 0 ? { events: r } : {},
    ...c.length > 0 ? { cues: c } : {}
  };
}
function h_(n, i, o) {
  const r = qn(n, i);
  return r.rejected ? n : r.nextState;
}
function p_(n, i, o, r) {
  if (i === "apply_damage") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "apply_damage requires positive finite amount" };
    const f = o.bypassShield === !0, d = qn(n, { damage: Math.round(c), bypassShield: f }, r);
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
    const f = qn(n, { heal: Math.round(c) }, r);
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
    const c = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 6 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 6)[0] ?? 4, f = qn(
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
    const c = qn(n, { rest: { mode: "long" } }, r);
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
    const f = qn(n, { expDelta: Math.round(c) }, r);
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
    const c = Object.values(n.encounter.enemies).map((h) => h.dc), f = c.length > 0 ? Math.max(...c) : 10, d = r.rng.rollDice(1, 20)[0] ?? 10, m = tn(n.attributes.dex), g = d + m, p = g >= f ? "player" : "enemy";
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
          summary: `先攻检定 d20(${d})+敏调(${m})=${g} vs DC${f} -> ${p === "player" ? "我方先攻" : "敌方先攻"}`,
          tags: ["combat", "initiative"]
        }
      ]
    };
  }
  if (i === "close_combat") {
    if (!n.encounter.active)
      return { rejected: !0, reason: "Combat is not active" };
    const c = qn(n, { encounter: { clear: !0 } }, r);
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
    const r = A0(n.encounter.allies);
    return {
      nextState: {
        ...n,
        encounter: Li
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
    return r === "weapon" ? qn(n, { weapon: c || "无" }, o) : r === "armor" ? qn(n, { armor: c || "无" }, o) : { nextState: n };
  }
  if (i.type === "items.carrier.depleted") {
    const r = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!r || !n.config.autoDefaultEquipFill)
      return { nextState: n };
    const c = n.weapon.includes(r), f = n.armor.includes(r);
    return !c && !f ? { nextState: n } : qn(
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
    id: Zo,
    version: KS,
    schemaVersion: QS,
    manifest: ZS,
    gmPrompt: u_,
    initialState: _0,
    migrate: (n) => g_(n),
    extractionSpec: {
      promptHint: c_,
      collectionCaps: {
        allies: Sd,
        enemies: _d
      },
      validate: e_
    },
    reduce: h_,
    reduceV2: qn,
    handleAction: p_,
    handleEvent: v_,
    buildCodexEntries: JS,
    buildDeclarativePanel: s_,
    formatSummary: y_
  };
}
const Jo = "items-economy", x_ = "1.0.0", S_ = 1, __ = {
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
      id: `${Jo}:artifact:${r}`,
      pluginId: Jo,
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
    panelId: `${Jo}-panel`,
    pluginId: Jo,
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
function zl(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function fv(n) {
  const i = zl(n);
  return i.core.length > 0 && /详见/.test(i.note);
}
function Gt(n, i, o = !0) {
  if (!i) return null;
  if (Object.prototype.hasOwnProperty.call(n, i))
    return i;
  const r = zl(i);
  if (!r.core) return null;
  const c = [];
  for (const f of Object.keys(n)) {
    const d = zl(f);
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
const Ea = 64, Wo = 24, C0 = "无(徒手1d4钝击|力或敏)", E0 = "无(基础AC10+敏调)", D_ = "【精良】技能领悟卷轴(领悟或强化1技能)", O_ = "【稀有】属性潜能结晶(任意属性+1)", w_ = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), Yf = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Io(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function qo(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(n);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function qs(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function Ad(n) {
  return typeof n == "string" && w_.has(n);
}
function R_(n) {
  if (!Io(n))
    return { ok: !1, reason: "items-economy delta must be a plain object" };
  let i;
  if (n.inventoryAdd !== void 0) {
    if (!Io(n.inventoryAdd))
      return { ok: !1, reason: "inventoryAdd must be a plain object" };
    const d = Object.keys(n.inventoryAdd);
    if (d.length > Ea)
      return { ok: !1, reason: `inventoryAdd exceeds cap (${Ea})` };
    i = {};
    for (const m of d) {
      if (Yf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventoryAdd has invalid key '${m}'` };
      const g = qo(n.inventoryAdd[m], -9999, 9999, `inventoryAdd.${m}`);
      if (!g.ok) return g;
      i[m] = g.value;
    }
  }
  let o;
  if (n.inventorySet !== void 0) {
    if (!Io(n.inventorySet))
      return { ok: !1, reason: "inventorySet must be a plain object" };
    const d = Object.keys(n.inventorySet);
    if (d.length > Ea)
      return { ok: !1, reason: `inventorySet exceeds cap (${Ea})` };
    o = {};
    for (const m of d) {
      if (Yf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventorySet has invalid key '${m}'` };
      const g = n.inventorySet[m];
      if (g === null)
        o[m] = null;
      else {
        const p = qo(g, 0, 99999, `inventorySet.${m}`);
        if (!p.ok) return p;
        o[m] = p.value;
      }
    }
  }
  let r;
  if (n.artifactCodexSet !== void 0) {
    if (!Io(n.artifactCodexSet))
      return { ok: !1, reason: "artifactCodexSet must be a plain object" };
    const d = Object.keys(n.artifactCodexSet);
    if (d.length > Wo)
      return { ok: !1, reason: `artifactCodexSet exceeds cap (${Wo})` };
    r = {};
    for (const m of d) {
      if (Yf.has(m) || m.trim().length === 0 || m.length > 80)
        return { ok: !1, reason: `artifactCodexSet has invalid key '${m}'` };
      const g = n.artifactCodexSet[m];
      if (g === null) {
        r[m] = null;
        continue;
      }
      if (!Io(g))
        return { ok: !1, reason: `artifactCodexSet.${m} must be an object or null` };
      const p = {};
      if (g.quality !== void 0) {
        if (!Ad(g.quality))
          return { ok: !1, reason: `artifactCodexSet.${m}.quality is invalid` };
        p.quality = g.quality;
      }
      if (g.charges !== void 0) {
        const h = qo(g.charges, 0, 999, `artifactCodexSet.${m}.charges`);
        if (!h.ok) return h;
        p.charges = h.value;
      }
      if (g.chargesDelta !== void 0) {
        const h = qo(g.chargesDelta, -999, 999, `artifactCodexSet.${m}.chargesDelta`);
        if (!h.ok) return h;
        p.chargesDelta = h.value;
      }
      if (g.maxCharges !== void 0) {
        const h = qo(g.maxCharges, 0, 999, `artifactCodexSet.${m}.maxCharges`);
        if (!h.ok) return h;
        p.maxCharges = h.value;
      }
      if (g.actionCost !== void 0) {
        const h = qs(g.actionCost, 60, `artifactCodexSet.${m}.actionCost`);
        if (!h.ok) return h;
        p.actionCost = h.value;
      }
      if (g.orthogonalTags !== void 0) {
        if (!Array.isArray(g.orthogonalTags) || g.orthogonalTags.length > 6 || !g.orthogonalTags.every((h) => typeof h == "string" && h.length <= 20))
          return { ok: !1, reason: `artifactCodexSet.${m}.orthogonalTags is invalid` };
        p.orthogonalTags = [...g.orthogonalTags];
      }
      if (g.effect !== void 0) {
        const h = qs(g.effect, 200, `artifactCodexSet.${m}.effect`);
        if (!h.ok) return h;
        p.effect = h.value;
      }
      r[m] = p;
    }
  }
  let c;
  if (n.equippedWeapon !== void 0) {
    const d = qs(n.equippedWeapon, 120, "equippedWeapon");
    if (!d.ok) return d;
    c = d.value;
  }
  let f;
  if (n.equippedArmor !== void 0) {
    const d = qs(n.equippedArmor, 120, "equippedArmor");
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
  defaultWeapon: C0,
  defaultArmor: E0,
  levelUpSkillItem: D_,
  levelUpStatItem: O_
};
function N0() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: C0,
    equippedArmor: E0,
    fallbackWalletGold: 20,
    config: j_
  };
}
function Go(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ia(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function Hi(n, i) {
  const o = Object.keys(n);
  if (o.length <= i) return n;
  const r = {};
  for (const c of o.slice(o.length - i)) {
    const f = n[c];
    f !== void 0 && (r[c] = f);
  }
  return r;
}
function dv(n, i) {
  if (i) {
    const o = i.readNamespace("mvu-base");
    if (Go(o) && typeof o.gold == "number" && Number.isFinite(o.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(o.gold)) };
  }
  return { hasMvuBase: !1, gold: n.fallbackWalletGold };
}
function U_(n) {
  const i = N0();
  if (!Go(n))
    return i;
  const o = {};
  if (Go(n.inventory))
    for (const [m, g] of Object.entries(n.inventory))
      typeof g == "number" && Number.isFinite(g) && g > 0 && (o[m.slice(0, 100)] = ia(g, 1, 99999));
  const r = {};
  if (Go(n.artifactCodex))
    for (const [m, g] of Object.entries(n.artifactCodex)) {
      if (!Go(g)) continue;
      const p = Ad(g.quality) ? g.quality : "普通", h = typeof g.maxCharges == "number" ? ia(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? ia(g.charges, 0, h) : h;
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
  const c = typeof n.equippedWeapon == "string" && n.equippedWeapon.trim().length > 0 ? n.equippedWeapon.slice(0, 120) : i.equippedWeapon, f = typeof n.equippedArmor == "string" && n.equippedArmor.trim().length > 0 ? n.equippedArmor.slice(0, 120) : i.equippedArmor, d = typeof n.fallbackWalletGold == "number" && Number.isFinite(n.fallbackWalletGold) ? ia(n.fallbackWalletGold, 0, 1e8) : i.fallbackWalletGold;
  return {
    inventory: Hi(o, Ea),
    artifactCodex: Hi(r, Wo),
    equippedWeapon: c,
    equippedArmor: f,
    fallbackWalletGold: d,
    config: i.config
  };
}
function z_(n, i) {
  const o = /* @__PURE__ */ new Set();
  for (const [c, f] of Object.entries(i))
    f <= 0 || fv(c) && o.add(zl(c).core);
  const r = [];
  for (const [c, f] of Object.entries(n)) {
    if (f <= 0 || c in i && (i[c] ?? 0) > 0 || !fv(c)) continue;
    const d = zl(c).core;
    d && !o.has(d) && !r.includes(d) && r.push(d);
  }
  return r;
}
function md(n, i, o, r, c, f) {
  const d = [], m = {};
  for (const [b, _] of Object.entries(i))
    Number.isFinite(_) && _ > 0 && (m[b] = ia(_, 1, 99999));
  const g = { ...o }, p = z_(n.inventory, m);
  for (const b of p) {
    const _ = Gt(g, b, !1);
    _ && !f.has(_) && delete g[_], d.push({
      type: "items.carrier.depleted",
      payload: { coreName: b }
    });
  }
  let h = r.trim(), y = c.trim();
  if ((!h || h === "无") && (h = n.config.defaultWeapon), (!y || y === "无") && (y = n.config.defaultArmor), !h.startsWith("无(")) {
    const b = Gt(m, h, !1);
    if (b)
      h = b;
    else if (Gt(n.inventory, h, !1)) {
      const _ = zl(h).core;
      h = n.config.defaultWeapon, _ && !p.includes(_) && d.push({ type: "items.carrier.depleted", payload: { coreName: _ } });
    }
  }
  if (!y.startsWith("无(")) {
    const b = Gt(m, y, !1);
    if (b)
      y = b;
    else if (Gt(n.inventory, y, !1)) {
      const _ = zl(y).core;
      y = n.config.defaultArmor, _ && !p.includes(_) && d.push({ type: "items.carrier.depleted", payload: { coreName: _ } });
    }
  }
  return h !== n.equippedWeapon && d.push({
    type: "items.equip.changed",
    payload: { slot: "weapon", itemName: h }
  }), y !== n.equippedArmor && d.push({
    type: "items.equip.changed",
    payload: { slot: "armor", itemName: y }
  }), {
    inventory: Hi(m, Ea),
    artifactCodex: Hi(g, Wo),
    equippedWeapon: h,
    equippedArmor: y,
    events: d
  };
}
function Cd(n, i, o) {
  const r = { ...n.inventory };
  if (i.inventorySet)
    for (const [m, g] of Object.entries(i.inventorySet))
      if (g === null || g <= 0) {
        const p = Gt(r, m, !1);
        p && delete r[p];
      } else {
        const p = Gt(r, m, !0);
        r[p ?? m] = ia(g, 1, 99999);
      }
  if (i.inventoryAdd)
    for (const [m, g] of Object.entries(i.inventoryAdd)) {
      if (g === 0) continue;
      const p = Gt(r, m, g > 0);
      if (g < 0 && !p)
        continue;
      const h = p ?? m, b = (r[h] ?? 0) + g;
      b <= 0 ? delete r[h] : r[h] = ia(b, 1, 99999);
    }
  const c = { ...n.artifactCodex }, f = /* @__PURE__ */ new Set();
  if (i.artifactCodexSet)
    for (const [m, g] of Object.entries(i.artifactCodexSet)) {
      if (g === null) {
        const _ = Gt(c, m, !1);
        _ && delete c[_];
        continue;
      }
      const p = Gt(c, m, !0) ?? m, h = c[p], y = g.maxCharges !== void 0 ? ia(g.maxCharges, 0, 999) : (h == null ? void 0 : h.maxCharges) ?? 1, b = g.charges !== void 0 ? ia(g.charges, 0, y) : ia(((h == null ? void 0 : h.charges) ?? y) + (g.chargesDelta ?? 0), 0, y);
      c[p] = {
        name: p,
        quality: g.quality ?? (h == null ? void 0 : h.quality) ?? "普通",
        charges: b,
        maxCharges: y,
        actionCost: g.actionCost ?? (h == null ? void 0 : h.actionCost) ?? "[附赠]",
        orthogonalTags: g.orthogonalTags ?? (h == null ? void 0 : h.orthogonalTags) ?? [],
        effect: g.effect ?? (h == null ? void 0 : h.effect) ?? ""
      }, f.add(p);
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
  const r = Cd(n, i);
  return r.rejected ? n : r.nextState;
}
function L_(n, i, o, r) {
  if (i === "buy_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.unitPrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "buy_item requires valid itemName, positive unitPrice, and qty" };
    const m = Math.round(f) * d, g = dv(n, r);
    if (g.gold < m)
      return {
        rejected: !0,
        reason: `Insufficient gold to buy ${c}: need ${m}, have ${g.gold}`
      };
    const p = { ...n.inventory }, h = Gt(p, c, !0) ?? c;
    p[h] = (p[h] ?? 0) + d;
    const y = g.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: -m, reason: `购买 ${c}×${d}` } }] : [], b = {
      summary: `购入 ${c}×${d}，花费 ${m} 金币`,
      tags: ["economy", "buy"]
    };
    return {
      nextState: {
        ...n,
        inventory: Hi(p, Ea),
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
    const m = Gt(n.inventory, c, !1), g = m ? n.inventory[m] ?? 0 : 0;
    if (!m || g < d)
      return { rejected: !0, reason: `Cannot sell ${c}×${d}: only hold ${g}` };
    const p = M_(f) * d, h = { ...n.inventory };
    g - d <= 0 ? delete h[m] : h[m] = g - d;
    const y = md(
      n,
      h,
      { ...n.artifactCodex },
      n.equippedWeapon,
      n.equippedArmor,
      /* @__PURE__ */ new Set()
    ), b = dv(n, r), _ = [
      ...y.events,
      ...b.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: p, reason: `出售 ${m}×${d}` } }] : []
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
      ..._.length > 0 ? { events: _ } : {},
      actionFacts: [
        {
          summary: `半价出售 ${m}×${d}，回收 ${p} 金币`,
          tags: ["economy", "sell"]
        }
      ]
    };
  }
  if (i === "equip_item") {
    const c = o.slot, f = typeof o.itemName == "string" ? o.itemName.trim() : "";
    if (c !== "weapon" && c !== "armor" || !f)
      return { rejected: !0, reason: "equip_item requires slot ('weapon'|'armor') and itemName" };
    const d = Gt(n.inventory, f, !1);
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
    const d = Gt(n.inventory, c, !1), m = d ? n.inventory[d] ?? 0 : 0;
    if (!d || m < f)
      return { rejected: !0, reason: `Insufficient quantity for ${c}: have ${m}, need ${f}` };
    const g = Cd(n, { inventoryAdd: { [d]: -f } });
    return g.rejected ? g : {
      ...g,
      actionFacts: [{ summary: `消耗道具 ${d}×${f}`, tags: ["consume"] }]
    };
  }
  if (i === "use_artifact_charge") {
    const c = typeof o.artifactName == "string" ? o.artifactName.trim() : "", f = typeof o.cost == "number" && Number.isFinite(o.cost) ? Math.floor(o.cost) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "use_artifact_charge requires artifactName and positive cost" };
    const d = Gt(n.artifactCodex, c, !1), m = d ? n.artifactCodex[d] : void 0;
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
    const c = typeof o.materialKey == "string" ? o.materialKey.trim() : "", f = typeof o.materialQty == "number" && Number.isFinite(o.materialQty) ? Math.floor(o.materialQty) : 1, d = typeof o.outputItemName == "string" ? o.outputItemName.trim() : "", m = Ad(o.quality) ? o.quality : "普通", g = typeof o.modifier == "number" && Number.isFinite(o.modifier) ? Math.round(o.modifier) : 0;
    if (!c || f <= 0 || !d)
      return { rejected: !0, reason: "craft_item requires materialKey, positive materialQty, and outputItemName" };
    const p = Gt(n.inventory, c, !1), h = p ? n.inventory[p] ?? 0 : 0;
    if (!p || h < f)
      return { rejected: !0, reason: `Insufficient material ${c}: have ${h}, need ${f}` };
    const y = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 20 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 20)[0] ?? 10, b = k_(m, y, g, f), _ = { ...n.inventory }, D = h - b.materialsConsumed;
    if (D <= 0 ? delete _[p] : _[p] = D, b.craftedQty > 0) {
      const O = Gt(_, d, !0) ?? d;
      _[O] = (_[O] ?? 0) + b.craftedQty;
    }
    const x = md(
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
        inventory: Hi(f, Ea)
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
    id: Jo,
    version: x_,
    schemaVersion: S_,
    manifest: __,
    gmPrompt: E_,
    initialState: N0,
    migrate: (n) => U_(n),
    extractionSpec: {
      promptHint: N_,
      collectionCaps: {
        inventory: Ea,
        artifactCodex: Wo
      },
      validate: R_
    },
    reduce: $_,
    reduceV2: Cd,
    handleAction: L_,
    handleEvent: B_,
    buildCodexEntries: A_,
    buildDeclarativePanel: C_,
    formatSummary: H_
  };
}
const zi = "atlas", q_ = "1.0.0", P_ = 1, V_ = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, Ed = 64, Nd = 128, Td = 48, $l = 6, Md = 32, T0 = 8, mv = 1200, Ul = 240, G_ = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], gv = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function kd(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Pn(n, i) {
  return typeof n == "string" && n.length <= i;
}
function Y_(n) {
  return typeof n == "string" && G_.includes(n);
}
function Dd(n) {
  return n === "normal" || n === "danger";
}
function X_(n) {
  if (!kd(n) || n.name !== void 0 && !Pn(n.name, Ul) || n.dossier !== void 0 && !Pn(n.dossier, mv) || n.rawCard !== void 0 && !Pn(n.rawCard, mv) || n.locked !== void 0 && typeof n.locked != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > Ul)
        return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > T0 * 2)
        return !1;
      for (const i of n.keywords)
        if (!Pn(i, 64))
          return !1;
    } else
      return !1;
  return typeof n.name == "string" && n.name.trim().length > 0 || typeof n.rawCard == "string" && n.rawCard.trim().length > 0;
}
function F_(n) {
  return !(!kd(n) || !Pn(n.name, Ul) || n.name.trim().length === 0 || !Pn(n.text, Ul) || n.text.trim().length === 0 || n.time !== void 0 && !Pn(n.time, 64));
}
function K_(n) {
  if (!kd(n))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (n.location !== void 0 && !Pn(n.location, Ul))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (n.locationSummary !== void 0 && !Pn(n.locationSummary, Ul))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (n.time !== void 0 && !Pn(n.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (n.inCombat !== void 0 && typeof n.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (n.danger !== void 0 && !Dd(n.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (n.connectedFrom !== void 0 && !Pn(n.connectedFrom, Ul))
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
]), hv = /* @__PURE__ */ new Set([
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
function M0(n) {
  let i = 2166136261;
  for (let o = 0; o < n.length; o++)
    i ^= n.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function il(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.replace(/(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: i, quality: r, core: f || c.trim() };
}
function Z_(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function k0(n) {
  const i = n.trim();
  return /地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(i) ? "metro" : /城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(i) ? "castle" : /森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(i) ? "forest" : /港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(i) ? "port" : /遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(i) ? "ruin" : /雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(i) ? "mountain" : /据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(i) ? "town" : "landmark";
}
const Ps = [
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
  const r = n ? Math.round(n.x) : 0, c = n ? Math.round(n.y) : 0, f = new Set(
    Object.values(o).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`)
  );
  if (!n && !f.has("0,0"))
    return { x: 0, y: 0 };
  const d = i ? parseInt(M0(i), 36) % Ps.length : 0, m = d > 0 ? [...Ps.slice(d), ...Ps.slice(0, d)] : Ps;
  for (const [g, p] of m) {
    const h = r + g, y = c + p;
    if (!f.has(`${h},${y}`))
      return { x: h, y };
  }
  for (let g = 2; g <= 64; g++) {
    for (const [p, h] of m) {
      const y = r + p * g, b = c + h * g;
      if (!f.has(`${y},${b}`))
        return { x: y, y: b };
    }
    for (let p = -g + 1; p <= g - 1; p++) {
      if (p === 0) continue;
      const h = [
        [r + g, c + p],
        [r - g, c + p],
        [r + p, c - g],
        [r + p, c + g]
      ];
      for (const [y, b] of h)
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
  (r.length >= 2 || i.length >= 2 && !hv.has(i)) && o.add(i);
  for (const f of c.split(/[·•\-/\\|\s、，,：:]+/).map((d) => d.trim()).filter(Boolean))
    f.length >= 2 && !hv.has(f) && o.add(f);
  return o.size === 0 && (i.length >= 3 || r.length >= 2) && o.add(i), [...o];
}
function mu(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = il(i).core, f = (m, g = !1) => {
    const p = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    p && (!g && (p.length < 2 || Q_.has(p)) || r.has(p) || (r.add(p), o.push(p)));
  };
  c.length >= 2 && f(c, !0);
  const d = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const m of d)
    f(m, !1);
  return o.length === 0 && c.length > 0 && f(c, !0), o.slice(0, T0);
}
function eA(n, i = "") {
  const o = n.split(/\r?\n/).map((d) => Z_(d.trim())).filter(Boolean);
  let r = "", c = "";
  for (const d of o) {
    if (!r) {
      const g = d.match(/^目标[:：]\s*(.+)$/);
      if (g && g[1]) {
        const p = g[1].replace(/\*\*|__|`/g, "").trim(), h = p.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
        h ? r = h : r = [
          ...p.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)
        ].map((b) => (b[1] ?? "").trim()).filter(
          (b) => b.length > 0 && !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(b)
        )[0] ?? p.replace(/[\[【（(\]】）)]/g, "").trim();
        continue;
      }
    }
    const m = d.match(/^触发词[:：]\s*(.+)$/);
    m && m[1] && (c = m[1].replace(/\*\*|__|`/g, "").trim());
  }
  const f = il(r || i).core || r || i || `角色_${M0(n)}`;
  return {
    name: f,
    keywords: mu(c, f),
    dossier: o.join(`
`)
  };
}
function Ii(n, i, o = $l) {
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
  const r = i.trim(), c = il(r).core;
  if (!c) return null;
  if (Object.prototype.hasOwnProperty.call(n, r)) return r;
  const f = Object.keys(n), d = f.find((m) => il(m).core === c);
  if (d) return d;
  if (o && c.length >= 2) {
    const m = f.filter((g) => {
      const p = il(g).core;
      return p.length >= 2 && (p.includes(c) || c.includes(p));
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
      id: `${zi}:loc:${r.name}`,
      pluginId: zi,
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
      id: `${zi}:char:${r.name}`,
      pluginId: zi,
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
  const o = Object.values(n.nodes), r = Object.values(n.roster), c = Object.keys(n.pendingLore).length, f = n.currentLocation ? n.nodes[n.currentLocation] : void 0, d = f ? gv[f.biome].label : "未记录", m = o.slice(0, 12).map((p) => ({
    id: p.name,
    label: `${p.name === n.currentLocation ? "★ " : ""}${p.name}`,
    detail: `${gv[p.biome].label}${p.danger === "danger" ? " · ⚠曾交锋" : ""}${p.summary ? ` · ${p.summary.slice(0, 32)}` : ""}`,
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
    pluginId: zi,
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
function _a(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function gu(n) {
  const i = n.trim();
  return i.length === 0 || i === "无" || i === "未知";
}
function D0(n, i, o) {
  return n.some(
    (r) => r.from === i && r.to === o || r.from === o && r.to === i
  );
}
function O0(n) {
  var o;
  const i = Object.values(n);
  return i.length === 0 ? "" : (i.sort((r, c) => c.visitCount !== r.visitCount ? c.visitCount - r.visitCount : r.name < c.name ? -1 : r.name > c.name ? 1 : 0), ((o = i[0]) == null ? void 0 : o.name) ?? "");
}
function Od(n, i, o) {
  var b, _;
  const r = i.trim();
  if (gu(r))
    return { state: n, locationChanged: !1 };
  const c = ((b = o.time) == null ? void 0 : b.trim()) || "未知", f = ((_ = o.summary) == null ? void 0 : _.trim()) ?? "", d = o.inCombat === !0 || o.danger === "danger", m = { ...n.nodes };
  let g = [...n.edges];
  const p = o.connectedFrom && m[o.connectedFrom.trim()] ? o.connectedFrom.trim() : n.currentLocation && m[n.currentLocation] ? n.currentLocation : null, h = m[r];
  if (h)
    m[r] = {
      ...h,
      danger: d ? "danger" : o.danger ?? h.danger,
      summary: f.length > 0 ? f : h.summary,
      lastTime: c !== "未知" ? c : h.lastTime,
      visitCount: h.visitCount + 1
    };
  else {
    if (Object.keys(m).length >= Ed)
      return { state: n, locationChanged: !1 };
    const D = p ? m[p] ?? null : null, x = J_(D, r, m);
    m[r] = {
      name: r,
      x: x.x,
      y: x.y,
      biome: k0(r),
      danger: d ? "danger" : "normal",
      summary: f,
      firstTime: c,
      lastTime: c,
      visitCount: 1,
      locked: !1
    };
  }
  p && p !== r && m[p] && g.length < Nd && !D0(g, p, r) && (g = [...g, { from: p, to: r }]);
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
function w0(n, i) {
  const o = typeof i.rawCard == "string" && i.rawCard.trim().length > 0 ? eA(i.rawCard, i.name ?? "") : null, r = (i.name ?? (o == null ? void 0 : o.name) ?? "").trim();
  if (!r)
    return { state: n, charName: null };
  const c = il(r).core || r, d = eu(n.roster, r, !1) ?? c, m = n.roster[d];
  if (!m && Object.keys(n.roster).length >= Td)
    return { state: n, charName: null };
  const g = mu(
    i.keywords ?? (o == null ? void 0 : o.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    d
  ), p = (i.dossier ?? (o == null ? void 0 : o.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), h = typeof i.locked == "boolean" ? i.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...n.pendingLore
  };
  let b = [];
  const _ = Object.keys(n.roster).filter((O) => O !== d).map((O) => il(O).core);
  for (const O of Object.keys(y)) {
    const K = O === c || O === d, E = !K && c.length >= 2 && O.length >= 2 && (c.includes(O) || O.includes(c)) && !_.some(
      (A) => A.length > 0 && (A === O || A.includes(O) || O.includes(A))
    );
    (K || E) && (b = Ii(
      b,
      y[O],
      $l
    ), delete y[O]);
  }
  const D = Ii(
    m == null ? void 0 : m.chronicle,
    b,
    $l
  ), x = {
    ...n.roster,
    [d]: {
      name: d,
      keywords: g,
      dossier: p,
      chronicle: D,
      locked: h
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
function wd(n, i) {
  var m;
  const o = i.text.trim(), r = il(i.name).core;
  if (!r || !o)
    return n;
  const c = ((m = i.time) == null ? void 0 : m.trim()) || "近期", f = eu(n.roster, i.name, !0);
  if (f) {
    const g = n.roster[f];
    if (!g) return n;
    const p = Ii(
      g.chronicle,
      [{ time: c, text: o }],
      $l
    );
    return {
      ...n,
      roster: {
        ...n.roster,
        [f]: {
          ...g,
          chronicle: p
        }
      }
    };
  }
  const d = {
    ...n.pendingLore
  };
  return !Object.prototype.hasOwnProperty.call(d, r) && Object.keys(d).length >= Md ? n : (d[r] = Ii(
    d[r],
    [{ time: c, text: o }],
    $l
  ), {
    ...n,
    pendingLore: d
  });
}
function R0() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function iA(n) {
  if (!_a(n))
    return R0();
  const i = {};
  if (_a(n.nodes))
    for (const [m, g] of Object.entries(n.nodes).slice(0, Ed)) {
      if (!_a(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const h = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      i[p] = {
        name: p,
        x: h,
        y,
        biome: Y_(g.biome) ? g.biome : k0(p),
        danger: Dd(g.danger) ? g.danger : "normal",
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
      if (o.length >= Nd) break;
      if (!_a(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", p = typeof m.to == "string" ? m.to.trim() : "";
      !g || !p || g === p || !i[g] || !i[p] || D0(o, g, p) || o.push({ from: g, to: p });
    }
  const r = {};
  if (_a(n.roster))
    for (const [m, g] of Object.entries(n.roster).slice(0, Td)) {
      if (!_a(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const h = Array.isArray(g.keywords) ? g.keywords.filter((b) => typeof b == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(_a).map((b) => ({
        time: typeof b.time == "string" ? b.time : "近期",
        text: typeof b.text == "string" ? b.text : ""
      })).filter((b) => b.text.trim().length > 0) : [];
      r[p] = {
        name: p,
        keywords: mu(h, p),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: Ii([], y, $l),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const c = {};
  if (_a(n.pendingLore))
    for (const [m, g] of Object.entries(n.pendingLore).slice(
      0,
      Md
    )) {
      if (!Array.isArray(g)) continue;
      const p = g.filter(_a).map((h) => ({
        time: typeof h.time == "string" ? h.time : "近期",
        text: typeof h.text == "string" ? h.text : ""
      })).filter((h) => h.text.trim().length > 0);
      p.length > 0 && (c[m] = Ii([], p, $l));
    }
  const f = typeof n.currentLocation == "string" ? n.currentLocation.trim() : "";
  return {
    currentLocation: f && i[f] ? f : O0(i),
    nodes: i,
    edges: o,
    roster: r,
    pendingLore: c
  };
}
function j0(n, i) {
  let o = n;
  if (typeof i.location == "string" && !gu(i.location))
    o = Od(o, i.location, {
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
      o = w0(o, r).state;
  if (i.loreEvents)
    for (const r of i.loreEvents)
      o = wd(o, r);
  return o;
}
function oA(n, i, o) {
  const r = j0(n, i), c = [];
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
      if (gu(c))
        return { rejected: !0, reason: "地点名称不能为空或无效。" };
      const f = typeof o.summary == "string" ? o.summary : void 0, d = typeof o.time == "string" ? o.time : void 0, m = Dd(o.danger) ? o.danger : void 0, g = typeof o.connectedFrom == "string" ? o.connectedFrom : void 0, { state: p, locationChanged: h } = Od(n, c, {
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
      ], b = h ? [
        {
          type: "atlas.location.changed",
          payload: { from: n.currentLocation, to: c }
        }
      ] : [];
      return {
        nextState: p,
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
        (p) => p.from !== c && p.to !== c
      ), g = n.currentLocation === c ? O0(d) : n.currentLocation;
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
      const c = typeof o.rawCard == "string" ? o.rawCard : void 0, f = typeof o.name == "string" ? o.name : void 0, d = typeof o.dossier == "string" ? o.dossier : void 0, m = typeof o.locked == "boolean" ? o.locked : void 0, g = Array.isArray(o.keywords) ? o.keywords.filter((y) => typeof y == "string") : typeof o.keywords == "string" ? o.keywords : void 0, { state: p, charName: h } = w0(n, {
        ...c !== void 0 ? { rawCard: c } : {},
        ...f !== void 0 ? { name: f } : {},
        ...d !== void 0 ? { dossier: d } : {},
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = typeof o.text == "string" ? o.text.trim() : "", d = typeof o.time == "string" ? o.time.trim() : void 0;
      return !c || !f ? { rejected: !0, reason: "追加角色经历需要有效的角色名与内容。" } : {
        nextState: wd(n, {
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
function sA(n, i, o) {
  if (i.type === "mvu.location.changed" || i.type === "atlas.record_location") {
    const r = typeof i.payload.location == "string" ? i.payload.location : typeof i.payload.to == "string" ? i.payload.to : "";
    if (gu(r))
      return { nextState: n };
    const c = typeof i.payload.summary == "string" ? i.payload.summary : void 0, f = typeof i.payload.time == "string" ? i.payload.time : void 0, d = i.payload.inCombat === !0, { state: m } = Od(n, r, {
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
      nextState: wd(n, {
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
    id: zi,
    version: q_,
    schemaVersion: P_,
    manifest: V_,
    gmPrompt: aA,
    initialState: R0,
    migrate: (n) => iA(n),
    extractionSpec: {
      promptHint: lA,
      collectionCaps: {
        nodes: Ed,
        edges: Nd,
        roster: Td,
        pendingLore: Md
      },
      validate: K_
    },
    reduce: j0,
    reduceV2: oA,
    handleAction: rA,
    handleEvent: sA,
    buildCodexEntries: tA,
    buildDeclarativePanel: nA,
    formatSummary: uA
  };
}
const $i = "memory-codex", fA = "1.0.0", dA = 1, mA = {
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
  const o = ((m = i.activeRealm) == null ? void 0 : m.realmId) ?? null, r = n.records.filter(
    (g) => gA(g, o)
  );
  if (r.length === 0)
    return [];
  const c = [], f = r.slice(-n.recentWindow), d = new Set(f.map((g) => g.id));
  if (f.length > 0) {
    const g = f.map(
      (p) => `- [${p.time}] ${p.title}：${p.summary}`
    );
    c.push({
      id: `${$i}:recent-window`,
      pluginId: $i,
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
      id: `${$i}:rec:${g.id}`,
      pluginId: $i,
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
const qi = 80, U0 = 8, Rd = 4, er = 1, tr = 10, jd = 80, Ud = 360;
function z0(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ir(n) {
  return n === 1 || n === 2 || n === 3;
}
function hu(n) {
  return Number.isFinite(n) ? Math.max(
    er,
    Math.min(tr, Math.floor(n))
  ) : Rd;
}
function gd(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = (d) => {
    const m = d.trim();
    m.length < 2 || m.length > 48 || r.has(m) || (r.add(m), o.push(m));
  }, f = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const d of f)
    c(d);
  return o.length === 0 && c(i), o.slice(0, U0);
}
function pA(n) {
  if (!z0(n) || typeof n.title != "string" || n.title.trim().length === 0 || n.title.length > jd || typeof n.summary != "string" || n.summary.trim().length === 0 || n.summary.length > Ud || n.id !== void 0 && (typeof n.id != "string" || n.id.trim().length === 0 || n.id.length > 64) || n.importance !== void 0 && !ir(n.importance) || n.pinned !== void 0 && typeof n.pinned != "boolean" || n.time !== void 0 && (typeof n.time != "string" || n.time.length > 64) || n.realmScoped !== void 0 && typeof n.realmScoped != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > 240) return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > U0 * 2) return !1;
      for (const i of n.keywords)
        if (typeof i != "string" || i.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function vA(n) {
  if (!z0(n))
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
    if (typeof n.recentWindow != "number" || !Number.isFinite(n.recentWindow) || n.recentWindow < er || n.recentWindow > tr)
      return {
        ok: !1,
        reason: `memory-codex.recentWindow must be between ${er} and ${tr}.`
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
    pluginId: $i,
    title: "🧠 剧情记忆库",
    subtitle: `已沉淀 ${n.records.length}/${qi} 条 · 置顶 ${o} 条`,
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
            max: qi,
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
                params: { recentWindow: Math.max(er, n.recentWindow - 1) },
                disabled: n.recentWindow <= er
              },
              {
                label: "窗口 +1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.min(tr, n.recentWindow + 1) },
                disabled: n.recentWindow >= tr,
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
function pv(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function $0(n) {
  if (n.length <= qi)
    return n;
  const i = [...n];
  for (; i.length > qi; ) {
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
function nr(n, i, o, r) {
  var D, x;
  const c = i.title.trim().slice(0, jd), f = i.summary.trim().slice(0, Ud);
  if (!c || !f)
    return { state: n, record: null };
  const d = ((D = i.time) == null ? void 0 : D.trim()) || `T${o}`, m = ir(i.importance) ? i.importance : 2, g = i.pinned === !0, p = gd(i.keywords, c), h = i.realmScoped === !0 && r ? r : void 0, y = n.records.findIndex(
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
    keywords: p,
    importance: m,
    pinned: g,
    ...h !== void 0 ? { realmId: h } : {}
  };
  return {
    state: {
      ...n,
      nextSeq: n.nextSeq + 1,
      records: $0([...n.records, _])
    },
    record: _
  };
}
function L0() {
  return {
    records: [],
    recentWindow: Rd,
    nextSeq: 1
  };
}
function SA(n) {
  if (!pv(n))
    return L0();
  const i = [];
  if (Array.isArray(n.records)) {
    let c = 1;
    for (const f of n.records) {
      if (!pv(f)) continue;
      const d = typeof f.title == "string" ? f.title.trim().slice(0, jd) : "", m = typeof f.summary == "string" ? f.summary.trim().slice(0, Ud) : "";
      if (!d || !m) continue;
      const g = typeof f.id == "string" && f.id.trim().length > 0 ? f.id.trim() : `mem_${c++}`, p = typeof f.turn == "number" && Number.isFinite(f.turn) && f.turn >= 0 ? Math.floor(f.turn) : 0, h = Array.isArray(f.keywords) ? f.keywords.filter((b) => typeof b == "string") : void 0, y = typeof f.realmId == "string" && f.realmId.trim().length > 0 ? f.realmId.trim() : void 0;
      i.push({
        id: g,
        turn: p,
        time: typeof f.time == "string" ? f.time : `T${p}`,
        title: d,
        summary: m,
        keywords: gd(h, d),
        importance: ir(f.importance) ? f.importance : 2,
        pinned: f.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const o = typeof n.recentWindow == "number" ? hu(n.recentWindow) : Rd, r = typeof n.nextSeq == "number" && Number.isFinite(n.nextSeq) && n.nextSeq > i.length ? Math.floor(n.nextSeq) : i.length + 1;
  return {
    records: $0(i),
    recentWindow: o,
    nextSeq: r
  };
}
function _A(n, i) {
  let o = n;
  if (typeof i.recentWindow == "number" && (o = {
    ...o,
    recentWindow: hu(i.recentWindow)
  }), i.entries)
    for (const r of i.entries)
      o = nr(o, r, o.nextSeq, null).state;
  return o;
}
function AA(n, i, o) {
  var c;
  let r = n;
  if (typeof i.recentWindow == "number" && (r = {
    ...r,
    recentWindow: hu(i.recentWindow)
  }), i.entries) {
    const f = ((c = o.activeRealm) == null ? void 0 : c.realmId) ?? null;
    for (const d of i.entries)
      r = nr(
        r,
        d,
        o.logicalClock.turn,
        f
      ).state;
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
      const m = Array.isArray(o.keywords) ? o.keywords.filter((D) => typeof D == "string") : typeof o.keywords == "string" ? o.keywords : void 0, g = ir(o.importance) ? o.importance : 2, p = o.pinned === !0, h = typeof o.time == "string" ? o.time : void 0, y = o.realmScoped === !0, { state: b, record: _ } = nr(
        n,
        {
          title: f,
          summary: d,
          importance: g,
          pinned: p,
          realmScoped: y,
          ...m !== void 0 ? { keywords: m } : {},
          ...h !== void 0 ? { time: h } : {}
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
      const f = typeof o.id == "string" ? o.id.trim() : "", d = n.records.findIndex((h) => h.id === f);
      if (d < 0)
        return { rejected: !0, reason: `未找到记忆条目: ${f}` };
      const m = n.records[d];
      if (!m)
        return { rejected: !0, reason: `未找到记忆条目: ${f}` };
      const g = !m.pinned, p = [...n.records];
      return p[d] = { ...m, pinned: g }, {
        nextState: { ...n, records: p },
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
function EA(n, i, o) {
  var r, c;
  if (i.type === "memory.record") {
    const f = typeof i.payload.title == "string" ? i.payload.title.trim() : "", d = typeof i.payload.summary == "string" ? i.payload.summary.trim() : "";
    if (!f || !d)
      return { nextState: n };
    const m = Array.isArray(i.payload.keywords) ? i.payload.keywords.filter((b) => typeof b == "string") : typeof i.payload.keywords == "string" ? i.payload.keywords : void 0, g = ir(i.payload.importance) ? i.payload.importance : 2, p = i.payload.pinned === !0, h = i.payload.realmScoped === !0, { state: y } = nr(
      n,
      {
        title: f,
        summary: d,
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
    const f = typeof i.payload.displayName == "string" ? i.payload.displayName : typeof i.payload.key == "string" ? i.payload.key : "底线", { state: d } = nr(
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
  return `记忆:${n.records.length}/${qi}(置顶${i}|窗口${n.recentWindow})${r}`;
}
function TA() {
  return {
    id: $i,
    version: fA,
    schemaVersion: dA,
    manifest: mA,
    gmPrompt: bA,
    initialState: L0,
    migrate: (n) => SA(n),
    extractionSpec: {
      promptHint: xA,
      collectionCaps: {
        records: qi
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
function Xf(n) {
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
      const p = d[1].split(/[/、,]/).map((h) => h.trim()).filter((h) => h.length > 0).slice(0, 6);
      p.length > 0 && (i.orthogonalTags = p);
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
  const i = {}, o = {}, r = {}, c = {}, f = {}, d = {}, m = {}, g = [], p = {}, h = {}, y = {};
  let b = null;
  const _ = {}, D = {}, x = {}, O = {}, K = () => (b || (b = {}), b);
  for (const A of n) {
    if (A.method === "dmg") {
      const j = typeof A.args[0] == "number" ? A.args[0] : 0, z = A.args[1] === !0, Y = typeof p.damage == "number" ? p.damage : 0;
      p.damage = Y + j, z && (p.bypassShield = !0);
      continue;
    }
    if (A.method === "heal") {
      const j = typeof A.args[0] == "number" ? A.args[0] : 0, z = typeof p.heal == "number" ? p.heal : 0;
      p.heal = z + j;
      continue;
    }
    if (A.method === "rest") {
      const j = A.args[0] === "long" ? "long" : "short", z = typeof A.args[1] == "number" ? A.args[1] : void 0;
      p.rest = {
        mode: j,
        ...z !== void 0 ? { explicitRoll: z } : {}
      };
      continue;
    }
    if (A.method === "lore") {
      const j = typeof A.args[0] == "string" ? A.args[0] : "", z = typeof A.args[1] == "string" ? A.args[1] : "";
      j && z && g.push({ name: j, text: z });
      continue;
    }
    const k = A.path ?? "", T = A.args[0];
    if (A.method === "set") {
      if (k === "环境.时间" && typeof T == "string")
        o.time = T, O.time = T;
      else if (k === "环境.地点" && typeof T == "string")
        o.location = T, O.location = T;
      else if (k === "环境.当前目标" && typeof T == "string")
        o.currentGoal = T;
      else if (k === "环境.地点简记" && typeof T == "string")
        o.locationNote = T, O.locationSummary = T;
      else if (k === "主角.金钱" && typeof T == "number")
        i.goldSet = Math.max(0, Math.floor(T));
      else if ((k === "主角.精力或法力" || k === "主角.精力" || k === "主角.法力") && typeof T == "number")
        p.mpSet = Math.max(0, Math.floor(T));
      else if (k.startsWith("主角.") && k.endsWith("(底线)") && typeof T == "number") {
        const j = k.slice(3);
        r[j] = {
          ...r[j] ?? {},
          current: Math.max(0, Math.round(T))
        };
      } else if (k === "主角.当前武器" && typeof T == "string")
        _.equippedWeapon = T, p.weapon = T;
      else if (k === "主角.当前防具" && typeof T == "string")
        _.equippedArmor = T, p.armor = T;
      else if (k.startsWith("状态Buff.") && typeof T == "string")
        c[k.slice(7)] = T;
      else if (k.startsWith("任务.") && typeof T == "string")
        f[k.slice(3)] = LA(T);
      else if (k.startsWith("角色.") && typeof T == "string")
        d[k.slice(3)] = BA(T);
      else if (k.startsWith("技能.") && typeof T == "string")
        m[k.slice(3)] = T;
      else if (k.startsWith("器物志.") && typeof T == "string")
        x[k.slice(4)] = HA(T);
      else if (k === "战斗" && Xf(T)) {
        const j = IA(T);
        b = { ...b ?? {}, ...j };
      } else if (k.startsWith("战斗.敌方.") && typeof T == "string") {
        const j = k.slice(6);
        j && (y[j] = tu(T));
      } else if (k.startsWith("战斗.友方.") && typeof T == "string") {
        const j = k.slice(6);
        j && (h[j] = tu(T));
      }
    } else if (A.method === "add" && typeof T == "number") {
      if (k === "主角.金钱") {
        const j = typeof i.goldDelta == "number" ? i.goldDelta : 0;
        i.goldDelta = j + T;
      } else if (k === "主角.精力或法力" || k === "主角.精力" || k === "主角.法力") {
        const j = typeof p.mpDelta == "number" ? p.mpDelta : 0;
        p.mpDelta = j + T;
      } else if (k === "主角.经验值" || k === "主角.经验") {
        const j = typeof p.expDelta == "number" ? p.expDelta : 0;
        p.expDelta = Math.max(0, j + T);
      } else if (k.startsWith("主角.") && k.endsWith("(底线)")) {
        const j = k.slice(3), z = ((E = r[j]) == null ? void 0 : E.delta) ?? 0;
        r[j] = {
          ...r[j] ?? {},
          delta: z + Math.round(T)
        };
      } else if (k.startsWith("道具.")) {
        const j = k.slice(3);
        D[j] = (D[j] ?? 0) + T;
      }
    } else if (A.method === "unset") {
      if (k.startsWith("状态Buff."))
        c[k.slice(7)] = null;
      else if (k.startsWith("任务."))
        f[k.slice(3)] = null;
      else if (k.startsWith("角色."))
        d[k.slice(3)] = null;
      else if (k.startsWith("技能."))
        m[k.slice(3)] = null;
      else if (k.startsWith("器物志."))
        x[k.slice(4)] = null;
      else if (k.startsWith("战斗.友方.")) {
        const j = k.slice(6);
        j && (h[j] = null);
      } else if (k.startsWith("战斗.敌方.")) {
        const j = k.slice(6);
        j && (y[j] = null);
      }
    }
  }
  if (Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r), Object.keys(c).length > 0 && (i.buffsSet = c), Object.keys(f).length > 0 && (i.tasksSet = f), Object.keys(d).length > 0 && (i.rolesSet = d), Object.keys(m).length > 0 && (i.skillsSet = m), g.length > 0 && (i.loreAdd = g), Object.keys(h).length > 0) {
    const A = K(), k = Xf(A.alliesSet) ? A.alliesSet : {};
    A.alliesSet = { ...k, ...h };
  }
  if (Object.keys(y).length > 0) {
    const A = K(), k = Xf(A.enemiesSet) ? A.enemiesSet : {};
    A.enemiesSet = { ...k, ...y };
  }
  return b && (p.encounter = b), Object.keys(D).length > 0 && (_.inventoryAdd = D), Object.keys(x).length > 0 && (_.artifactCodexSet = x), { mvuBase: i, d20Combat: p, itemsEcon: _, atlas: O };
}
function qA() {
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
const PA = "masic-v810-main-gm", VA = "masic-v810-subapi", GA = [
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
  packId: PA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 主 AI 规则包（原版一字不改）",
  description: "包含原版 UID=1/2/3 主 AI 裁决与面板协议，独立可开关、可编辑、可一键还原或完全让位于酒馆外部世界书。",
  sections: GA
}, Ff = {
  packId: VA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 副 AI 编译与宪章包（原版一字不改）",
  description: "包含原版 UID=4/5/6 变量编译法典及原生 3 套副 AI 编译器提示词（宪章/坍缩补丁/尾锚锁），支持双轨解析与自由编排。",
  sections: YA
}, B0 = 145, H0 = 86, FA = 0.45, KA = 2.4, QA = 30, nu = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function Aa(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ZA(n) {
  if (!Aa(n))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const i = {};
  if (Aa(n.nodes))
    for (const [d, m] of Object.entries(n.nodes)) {
      if (!Aa(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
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
    for (const d of n.edges) {
      if (!Aa(d)) continue;
      const m = typeof d.from == "string" ? d.from : "", g = typeof d.to == "string" ? d.to : "";
      m && g && i[m] && i[g] && o.push({ from: m, to: g });
    }
  const r = {};
  if (Aa(n.roster))
    for (const [d, m] of Object.entries(n.roster)) {
      if (!Aa(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const p = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], h = Array.isArray(m.chronicle) ? m.chronicle.filter(Aa).map((y) => ({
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
  const c = Aa(n.pendingLore) ? Object.keys(n.pendingLore).filter((d) => {
    const m = n.pendingLore && Aa(n.pendingLore) ? n.pendingLore[d] : null;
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
    f + (n * B0 - o.camX) * o.zoom,
    d + (i * H0 - o.camY) * o.zoom
  ];
}
function eC(n, i, o, r, c, f, d = QA) {
  let m = null, g = d;
  for (const p of o) {
    const [h, y] = Qs(
      p.x,
      p.y,
      r,
      c,
      f
    ), b = Math.hypot(n - h, i - y);
    b < g && (g = b, m = p);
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
function vv(n) {
  if (!n) return 0;
  let i = 0;
  const o = n.querySelectorAll("canvas");
  for (const r of o)
    r.width = 0, r.height = 0, i += 1;
  return i;
}
function yv(n, i, o, r) {
  if (!n.isConnected) return;
  const c = n.getContext("2d", { alpha: !1 });
  if (!c) return;
  const f = n.getBoundingClientRect(), d = Math.max(120, Math.round(f.width || 300)), m = Math.max(120, Math.round(f.height || 240)), g = i.ownerDocument.defaultView, p = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), h = Math.round(d * p), y = Math.round(m * p);
  (n.width !== h || n.height !== y) && (n.width = h, n.height = y);
  const b = aC(i);
  c.setTransform(p, 0, 0, p, 0, 0), c.fillStyle = b.bg, c.fillRect(0, 0, d, m), c.save(), c.globalAlpha = 0.45, c.strokeStyle = b.gold, c.lineWidth = 1.5, c.beginPath();
  for (const x of o.edges) {
    const O = o.nodes[x.from], K = o.nodes[x.to];
    if (!O || !K) continue;
    const [E, A] = Qs(O.x, O.y, r, d, m), [k, T] = Qs(K.x, K.y, r, d, m);
    c.moveTo(E, A), c.lineTo(k, T);
  }
  c.stroke(), c.restore();
  const _ = Object.values(o.nodes), D = WA(_);
  c.textAlign = "center";
  for (const x of _) {
    const [O, K] = Qs(x.x, x.y, r, d, m);
    if (O < -90 || O > d + 90 || K < -40 || K > m + 40) continue;
    const E = x.name === o.currentLocation, A = x.name === r.selectedLoc, k = nu[x.biome] ?? nu.landmark;
    k && (A && (c.strokeStyle = b.cyan, c.lineWidth = 1.5, c.beginPath(), c.arc(O, K, 12.5, 0, Math.PI * 2), c.stroke()), c.fillStyle = E ? b.gold : x.danger === "danger" ? "#2c0b12" : k.fill, c.strokeStyle = E ? b.goldHi : x.danger === "danger" ? b.crimson : k.stroke, c.lineWidth = E ? 2.2 : 1.6, c.beginPath(), c.arc(O, K, 9, 0, Math.PI * 2), c.fill(), c.stroke(), c.font = "800 9px monospace", c.fillStyle = E ? b.bg : x.danger === "danger" ? "#ff859d" : k.stroke, c.fillText(k.sym, O, K + 3), c.font = "700 11px monospace", c.fillStyle = E ? b.gold : A ? b.cyan : b.txt, c.fillText(D.get(x.name) ?? x.name, O, K + 22));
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
      const g = d.ownerDocument, p = g.defaultView, h = {
        camX: 0,
        camY: 0,
        zoom: 1,
        selectedLoc: "",
        hasUserPanned: !1
      };
      let y = "map", b = null, _ = null, D = null, x = "", O = "";
      const K = /* @__PURE__ */ new Set();
      let E = !1;
      const A = (W, re) => {
        if (!p) return;
        const V = p.setTimeout(() => {
          K.delete(V), E || W();
        }, re);
        K.add(V);
      }, k = () => {
        b !== null && p && typeof p.cancelAnimationFrame == "function" && p.cancelAnimationFrame(b), b = null;
      }, T = () => ZA(m.getPluginState()), j = (W) => {
        const re = W.currentLocation ? W.nodes[W.currentLocation] : void 0;
        re ? (h.camX = re.x * B0, h.camY = re.y * H0, h.selectedLoc = re.name) : (h.camX = 0, h.camY = 0, h.selectedLoc = ""), h.zoom = 1, h.hasUserPanned = !1;
      }, z = g.createElement("div");
      z.setAttribute("data-mvu-atlas-view", "true"), z.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const Y = g.createElement("div");
      Y.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const oe = g.createElement("button");
      oe.type = "button", oe.setAttribute("data-atlas-tab", "map");
      const te = g.createElement("button");
      te.type = "button", te.setAttribute("data-atlas-tab", "roster");
      const se = g.createElement("div");
      se.style.cssText = "display:flex;flex-direction:column;gap:8px;", Y.append(oe, te), z.append(Y, se), d.replaceChildren(z);
      const ae = (W, re) => {
        W.style.cssText = re ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, ce = () => {
        if (E || y !== "map" || !_) return;
        const W = _;
        if (p && typeof p.requestAnimationFrame == "function") {
          if (b !== null) return;
          b = p.requestAnimationFrame(() => {
            b = null, !E && y === "map" && _ === W && yv(W, z, T(), h);
          });
        } else
          yv(W, z, T(), h);
      }, ge = (W, re = "default") => {
        const V = g.createElement("button");
        V.type = "button", V.textContent = W;
        const w = re === "danger" ? "var(--mvu-crimson,#ff2e55)" : re === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", le = re === "danger" ? "#ff9eb0" : re === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return V.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${le};border:1px solid ${w};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, V;
      }, ne = () => {
        if (E) return;
        const W = T();
        if (oe.textContent = `🗺️ 探索地图(${Object.keys(W.nodes).length})`, te.textContent = `♟ 角色志(${Object.keys(W.roster).length})`, ae(oe, y === "map"), ae(te, y === "roster"), k(), D && (D.disconnect(), D = null), vv(se), _ = null, se.replaceChildren(), y === "map") {
          !h.hasUserPanned && W.currentLocation && W.nodes[W.currentLocation] && j(W), (!h.selectedLoc || !W.nodes[h.selectedLoc]) && (h.selectedLoc = W.currentLocation || Object.keys(W.nodes)[0] || "");
          const re = g.createElement("div");
          re.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const V = g.createElement("span");
          V.setAttribute("data-atlas-zoom", "true"), V.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const w = () => {
            V.textContent = `${Math.round(h.zoom * 100)}%`;
          };
          w();
          const le = ge("＋ 放大");
          le.addEventListener("click", () => {
            h.zoom = Gs(h.zoom * 1.2), w(), ce();
          });
          const de = ge("－ 缩小");
          de.addEventListener("click", () => {
            h.zoom = Gs(h.zoom / 1.2), w(), ce();
          });
          const N = ge("⌖ 回到当前", "cyan");
          N.addEventListener("click", () => {
            j(T()), w(), ye(), ce();
          }), re.append(le, V, de, N);
          const I = g.createElement("canvas");
          I.setAttribute("data-atlas-canvas", "true"), I.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", _ = I;
          const ie = g.createElement("div");
          ie.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", ie.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const fe = g.createElement("div");
          fe.setAttribute("data-atlas-detail", "true"), fe.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const U = g.createElement("div");
          U.style.cssText = "white-space:pre-wrap;";
          const he = g.createElement("div");
          he.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const ve = ge("📌 锁定", "cyan"), ue = ge("✕ 移除此地标", "danger");
          he.append(ve, ue), fe.append(U, he);
          const ye = () => {
            const Ee = T(), Be = h.selectedLoc ? Ee.nodes[h.selectedLoc] : void 0;
            if (!Be) {
              x = "", U.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", he.style.display = "none";
              return;
            }
            x && x !== Be.name && (x = "");
            const nt = nu[Be.biome] ?? nu.landmark, Kt = [
              Be.name === Ee.currentLocation ? "当前所在" : "",
              (nt == null ? void 0 : nt.label) ?? "地标",
              Be.danger === "danger" ? "⚠曾发生交锋" : "",
              Be.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), On = Be.summary ? `
地点笔记：${Be.summary}` : `
地点笔记：（暂无记录）`;
            U.textContent = `◈ ${Be.name} [${Kt}]
记录时间：${Be.lastTime || Be.firstTime || "未知"}${On}`, ve.textContent = Be.locked ? "🔓 解锁地标" : "📌 锁定地标", ue.textContent = x === Be.name ? "⚠ 再点确认移除" : "✕ 移除此地标", ue.disabled = Be.locked, he.style.display = "flex";
          };
          ve.addEventListener("click", () => {
            h.selectedLoc && (m.dispatchAction("toggle_location_lock", {
              location: h.selectedLoc
            }), ye());
          }), ue.addEventListener("click", () => {
            const Ee = h.selectedLoc;
            if (Ee) {
              if (x !== Ee) {
                x = Ee, ue.textContent = "⚠ 再点确认移除", A(() => {
                  x === Ee && (x = "", ye());
                }, 3e3);
                return;
              }
              x = "", m.dispatchAction("remove_location", { location: Ee }), ne();
            }
          });
          const Ne = /* @__PURE__ */ new Map();
          let ft = !1, bt = !1, rt = !1, Ye = null, Me = 0, Mt = 0, Ae = 0, pt = 0, jt = 0, Vn = 1;
          const Sn = () => {
            const Ee = [...Ne.values()];
            if (Ee.length < 2) return 0;
            const Be = Ee[0], nt = Ee[1];
            return !Be || !nt ? 0 : Math.hypot(Be.x - nt.x, Be.y - nt.y);
          };
          I.addEventListener("pointerdown", (Ee) => {
            if (Ne.set(Ee.pointerId, { x: Ee.clientX, y: Ee.clientY }), typeof I.setPointerCapture == "function")
              try {
                I.setPointerCapture(Ee.pointerId);
              } catch {
              }
            Ne.size === 1 ? (ft = !0, bt = !1, rt = !1, Ye = Ee.pointerId, Me = Ae = Ee.clientX, Mt = pt = Ee.clientY) : Ne.size === 2 && (ft = !1, bt = !0, rt = !0, Ye = null, jt = Math.max(10, Sn()), Vn = h.zoom);
          }), I.addEventListener("pointermove", (Ee) => {
            if (Ne.has(Ee.pointerId)) {
              if (Ne.set(Ee.pointerId, { x: Ee.clientX, y: Ee.clientY }), Ne.size >= 2) {
                const Be = Sn();
                jt > 0 && Be > 0 && (h.zoom = Gs(
                  Vn * (Be / jt)
                ), w(), ce());
                return;
              }
              !ft || Ee.pointerId !== Ye || (!bt && (Math.abs(Ee.clientX - Me) > 6 || Math.abs(Ee.clientY - Mt) > 6) && (bt = !0), bt && (h.hasUserPanned = !0, h.camX -= (Ee.clientX - Ae) / h.zoom, h.camY -= (Ee.clientY - pt) / h.zoom, Ae = Ee.clientX, pt = Ee.clientY, ce()));
            }
          });
          const nn = (Ee) => {
            if (Ne.delete(Ee.pointerId), typeof I.releasePointerCapture == "function")
              try {
                I.releasePointerCapture(Ee.pointerId);
              } catch {
              }
            if (Ne.size === 1) {
              const nt = Ne.entries().next().value;
              nt && (ft = !0, bt = !0, Ye = nt[0], Ae = nt[1].x, pt = nt[1].y);
              return;
            }
            const Be = !rt && ft && !bt && Ee.type === "pointerup" && Ee.pointerId === Ye;
            if (ft = !1, Ye = null, Ne.size === 0 && (rt = !1), Be) {
              const nt = I.getBoundingClientRect(), Kt = Ee.clientX - nt.left, On = Ee.clientY - nt.top, Gn = eC(
                Kt,
                On,
                Object.values(T().nodes),
                h,
                nt.width || 300,
                nt.height || 240
              );
              Gn && (h.selectedLoc = Gn.name, ye(), ce());
            }
          };
          I.addEventListener("pointerup", nn), I.addEventListener("pointercancel", nn), I.addEventListener(
            "wheel",
            (Ee) => {
              Ee.preventDefault(), h.zoom = Gs(
                h.zoom * (Ee.deltaY < 0 ? 1.1 : 0.9)
              ), w(), ce();
            },
            { passive: !1 }
          ), p && typeof p.ResizeObserver == "function" && (D = new p.ResizeObserver(() => {
            ce();
          }), D.observe(I)), se.append(re, I, ie, fe), ye(), ce();
        } else {
          const re = Object.values(W.roster);
          if (re.length === 0) {
            const V = g.createElement("div");
            V.style.cssText = "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;", V.textContent = "暂无已收录角色（重要人物登场并建档后将显示在此）。", se.appendChild(V);
          } else
            for (const V of re) {
              const w = g.createElement("div");
              w.setAttribute("data-atlas-char", V.name), w.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${V.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;
              const le = g.createElement("div");
              le.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const de = g.createElement("strong");
              de.style.color = "var(--mvu-gold-hi,#ffe97d)", de.textContent = `【${V.name}】触发词: ${V.keywords.join(", ")}${V.locked ? " · 📌永久保留" : ""}`;
              const N = g.createElement("div");
              N.style.cssText = "display:flex;gap:5px;";
              const I = ge(
                V.locked ? "🔓 取消保留" : "📌 永久保留",
                "cyan"
              );
              I.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: V.name
                }), ne();
              });
              const ie = ge("✕ 移除", "danger");
              ie.disabled = V.locked, ie.addEventListener("click", () => {
                if (O !== V.name) {
                  O = V.name, ie.textContent = "⚠ 确认移除?", A(() => {
                    O === V.name && (O = "", ne());
                  }, 3e3);
                  return;
                }
                O = "", m.dispatchAction("remove_character", { name: V.name }), ne();
              }), N.append(I, ie), le.append(de, N);
              const fe = g.createElement("div");
              if (fe.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", fe.textContent = V.dossier || "（暂无微雕档案）", w.append(le, fe), V.chronicle.length > 0) {
                const U = g.createElement("div");
                U.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", U.textContent = `【近期经历】
${V.chronicle.map((he) => `- [${he.time || "近期"}] ${he.text}`).join(`
`)}`, w.appendChild(U);
              }
              se.appendChild(w);
            }
          if (W.pendingLoreKeys.length > 0) {
            const V = g.createElement("div");
            V.setAttribute("data-atlas-pending-lore", "true"), V.style.cssText = "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;", V.textContent = `⏳ 暂存的角色经历（${W.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`, se.appendChild(V);
          }
        }
      };
      oe.addEventListener("click", () => {
        y !== "map" && (y = "map", ne());
      }), te.addEventListener("click", () => {
        y !== "roster" && (y = "roster", ne());
      });
      const X = m.subscribe(() => {
        E || ne();
      });
      ne();
      const ee = () => {
        if (!E) {
          if (E = !0, k(), p)
            for (const W of K)
              p.clearTimeout(W);
          K.clear(), D && (D.disconnect(), D = null), X(), vv(d), _ = null, d.replaceChildren(), f === ee && (f = null);
        }
      };
      return f = ee, ee;
    },
    unmount() {
      f && (f(), f = null);
    }
  };
}
var Kf = { exports: {} }, Po = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bv;
function iC() {
  if (bv) return Po;
  bv = 1;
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
  return Po.Fragment = i, Po.jsx = o, Po.jsxs = o, Po;
}
var xv;
function oC() {
  return xv || (xv = 1, Kf.exports = iC()), Kf.exports;
}
var C = oC(), Qf = { exports: {} }, Te = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sv;
function rC() {
  if (Sv) return Te;
  Sv = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function D(N) {
    return N === null || typeof N != "object" ? null : (N = _ && N[_] || N["@@iterator"], typeof N == "function" ? N : null);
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
  }, O = Object.assign, K = {};
  function E(N, I, ie) {
    this.props = N, this.context = I, this.refs = K, this.updater = ie || x;
  }
  E.prototype.isReactComponent = {}, E.prototype.setState = function(N, I) {
    if (typeof N != "object" && typeof N != "function" && N != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, N, I, "setState");
  }, E.prototype.forceUpdate = function(N) {
    this.updater.enqueueForceUpdate(this, N, "forceUpdate");
  };
  function A() {
  }
  A.prototype = E.prototype;
  function k(N, I, ie) {
    this.props = N, this.context = I, this.refs = K, this.updater = ie || x;
  }
  var T = k.prototype = new A();
  T.constructor = k, O(T, E.prototype), T.isPureReactComponent = !0;
  var j = Array.isArray;
  function z() {
  }
  var Y = { H: null, A: null, T: null, S: null }, oe = Object.prototype.hasOwnProperty;
  function te(N, I, ie) {
    var fe = ie.ref;
    return {
      $$typeof: n,
      type: N,
      key: I,
      ref: fe !== void 0 ? fe : null,
      props: ie
    };
  }
  function se(N, I) {
    return te(N.type, I, N.props);
  }
  function ae(N) {
    return typeof N == "object" && N !== null && N.$$typeof === n;
  }
  function ce(N) {
    var I = { "=": "=0", ":": "=2" };
    return "$" + N.replace(/[=:]/g, function(ie) {
      return I[ie];
    });
  }
  var ge = /\/+/g;
  function ne(N, I) {
    return typeof N == "object" && N !== null && N.key != null ? ce("" + N.key) : I.toString(36);
  }
  function X(N) {
    switch (N.status) {
      case "fulfilled":
        return N.value;
      case "rejected":
        throw N.reason;
      default:
        switch (typeof N.status == "string" ? N.then(z, z) : (N.status = "pending", N.then(
          function(I) {
            N.status === "pending" && (N.status = "fulfilled", N.value = I);
          },
          function(I) {
            N.status === "pending" && (N.status = "rejected", N.reason = I);
          }
        )), N.status) {
          case "fulfilled":
            return N.value;
          case "rejected":
            throw N.reason;
        }
    }
    throw N;
  }
  function ee(N, I, ie, fe, U) {
    var he = typeof N;
    (he === "undefined" || he === "boolean") && (N = null);
    var ve = !1;
    if (N === null) ve = !0;
    else
      switch (he) {
        case "bigint":
        case "string":
        case "number":
          ve = !0;
          break;
        case "object":
          switch (N.$$typeof) {
            case n:
            case i:
              ve = !0;
              break;
            case h:
              return ve = N._init, ee(
                ve(N._payload),
                I,
                ie,
                fe,
                U
              );
          }
      }
    if (ve)
      return U = U(N), ve = fe === "" ? "." + ne(N, 0) : fe, j(U) ? (ie = "", ve != null && (ie = ve.replace(ge, "$&/") + "/"), ee(U, I, ie, "", function(Ne) {
        return Ne;
      })) : U != null && (ae(U) && (U = se(
        U,
        ie + (U.key == null || N && N.key === U.key ? "" : ("" + U.key).replace(
          ge,
          "$&/"
        ) + "/") + ve
      )), I.push(U)), 1;
    ve = 0;
    var ue = fe === "" ? "." : fe + ":";
    if (j(N))
      for (var ye = 0; ye < N.length; ye++)
        fe = N[ye], he = ue + ne(fe, ye), ve += ee(
          fe,
          I,
          ie,
          he,
          U
        );
    else if (ye = D(N), typeof ye == "function")
      for (N = ye.call(N), ye = 0; !(fe = N.next()).done; )
        fe = fe.value, he = ue + ne(fe, ye++), ve += ee(
          fe,
          I,
          ie,
          he,
          U
        );
    else if (he === "object") {
      if (typeof N.then == "function")
        return ee(
          X(N),
          I,
          ie,
          fe,
          U
        );
      throw I = String(N), Error(
        "Objects are not valid as a React child (found: " + (I === "[object Object]" ? "object with keys {" + Object.keys(N).join(", ") + "}" : I) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ve;
  }
  function W(N, I, ie) {
    if (N == null) return N;
    var fe = [], U = 0;
    return ee(N, fe, "", "", function(he) {
      return I.call(ie, he, U++);
    }), fe;
  }
  function re(N) {
    if (N._status === -1) {
      var I = N._result, ie = I();
      ie.then(
        function(fe) {
          (N._status === 0 || N._status === -1) && (N._status = 1, N._result = fe, ie.status === void 0 && (ie.status = "fulfilled", ie.value = fe));
        },
        function(fe) {
          (N._status === 0 || N._status === -1) && (N._status = 2, N._result = fe, ie.status === void 0 && (ie.status = "rejected", ie.reason = fe));
        }
      ), N._status === -1 && (N._status = 0, N._result = ie);
    }
    if (N._status === 1) return N._result.default;
    throw N._result;
  }
  var V = typeof reportError == "function" ? reportError : function(N) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var I = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof N == "object" && N !== null && typeof N.message == "string" ? String(N.message) : String(N),
        error: N
      });
      if (!window.dispatchEvent(I)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", N);
      return;
    }
    console.error(N);
  };
  function w(N) {
    var I = Y.T, ie = {};
    ie.types = I !== null ? I.types : null, Y.T = ie;
    try {
      var fe = N(), U = Y.S;
      U !== null && U(ie, fe), typeof fe == "object" && fe !== null && typeof fe.then == "function" && fe.then(z, V);
    } catch (he) {
      V(he);
    } finally {
      I !== null && ie.types !== null && (I.types = ie.types), Y.T = I;
    }
  }
  function le(N) {
    var I = Y.T;
    if (I !== null) {
      var ie = I.types;
      ie === null ? I.types = [N] : ie.indexOf(N) === -1 && ie.push(N);
    } else w(le.bind(null, N));
  }
  var de = {
    map: W,
    forEach: function(N, I, ie) {
      W(
        N,
        function() {
          I.apply(this, arguments);
        },
        ie
      );
    },
    count: function(N) {
      var I = 0;
      return W(N, function() {
        I++;
      }), I;
    },
    toArray: function(N) {
      return W(N, function(I) {
        return I;
      }) || [];
    },
    only: function(N) {
      if (!ae(N))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return N;
    }
  };
  return Te.Activity = y, Te.Children = de, Te.Component = E, Te.Fragment = o, Te.Profiler = c, Te.PureComponent = k, Te.StrictMode = r, Te.Suspense = g, Te.ViewTransition = b, Te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, Te.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(N) {
      return Y.H.useMemoCache(N);
    }
  }, Te.addTransitionType = le, Te.cache = function(N) {
    return function() {
      return N.apply(null, arguments);
    };
  }, Te.cacheSignal = function() {
    return null;
  }, Te.cloneElement = function(N, I, ie) {
    if (N == null)
      throw Error(
        "The argument must be a React element, but you passed " + N + "."
      );
    var fe = O({}, N.props), U = N.key;
    if (I != null)
      for (he in I.key !== void 0 && (U = "" + I.key), I)
        !oe.call(I, he) || he === "key" || he === "__self" || he === "__source" || he === "ref" && I.ref === void 0 || (fe[he] = I[he]);
    var he = arguments.length - 2;
    if (he === 1) fe.children = ie;
    else if (1 < he) {
      for (var ve = Array(he), ue = 0; ue < he; ue++)
        ve[ue] = arguments[ue + 2];
      fe.children = ve;
    }
    return te(N.type, U, fe);
  }, Te.createContext = function(N) {
    return N = {
      $$typeof: d,
      _currentValue: N,
      _currentValue2: N,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, N.Provider = N, N.Consumer = {
      $$typeof: f,
      _context: N
    }, N;
  }, Te.createElement = function(N, I, ie) {
    var fe, U = {}, he = null;
    if (I != null)
      for (fe in I.key !== void 0 && (he = "" + I.key), I)
        oe.call(I, fe) && fe !== "key" && fe !== "__self" && fe !== "__source" && (U[fe] = I[fe]);
    var ve = arguments.length - 2;
    if (ve === 1) U.children = ie;
    else if (1 < ve) {
      for (var ue = Array(ve), ye = 0; ye < ve; ye++)
        ue[ye] = arguments[ye + 2];
      U.children = ue;
    }
    if (N && N.defaultProps)
      for (fe in ve = N.defaultProps, ve)
        U[fe] === void 0 && (U[fe] = ve[fe]);
    return te(N, he, U);
  }, Te.createRef = function() {
    return { current: null };
  }, Te.forwardRef = function(N) {
    return { $$typeof: m, render: N };
  }, Te.isValidElement = ae, Te.lazy = function(N) {
    return {
      $$typeof: h,
      _payload: { _status: -1, _result: N },
      _init: re
    };
  }, Te.memo = function(N, I) {
    return {
      $$typeof: p,
      type: N,
      compare: I === void 0 ? null : I
    };
  }, Te.startTransition = w, Te.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, Te.use = function(N) {
    return Y.H.use(N);
  }, Te.useActionState = function(N, I, ie) {
    return Y.H.useActionState(N, I, ie);
  }, Te.useCallback = function(N, I) {
    return Y.H.useCallback(N, I);
  }, Te.useContext = function(N) {
    return Y.H.useContext(N);
  }, Te.useDebugValue = function() {
  }, Te.useDeferredValue = function(N, I) {
    return Y.H.useDeferredValue(N, I);
  }, Te.useEffect = function(N, I) {
    return Y.H.useEffect(N, I);
  }, Te.useEffectEvent = function(N) {
    return Y.H.useEffectEvent(N);
  }, Te.useId = function() {
    return Y.H.useId();
  }, Te.useImperativeHandle = function(N, I, ie) {
    return Y.H.useImperativeHandle(N, I, ie);
  }, Te.useInsertionEffect = function(N, I) {
    return Y.H.useInsertionEffect(N, I);
  }, Te.useLayoutEffect = function(N, I) {
    return Y.H.useLayoutEffect(N, I);
  }, Te.useMemo = function(N, I) {
    return Y.H.useMemo(N, I);
  }, Te.useOptimistic = function(N, I) {
    return Y.H.useOptimistic(N, I);
  }, Te.useReducer = function(N, I, ie) {
    return Y.H.useReducer(N, I, ie);
  }, Te.useRef = function(N) {
    return Y.H.useRef(N);
  }, Te.useState = function(N) {
    return Y.H.useState(N);
  }, Te.useSyncExternalStore = function(N, I, ie) {
    return Y.H.useSyncExternalStore(
      N,
      I,
      ie
    );
  }, Te.useTransition = function() {
    return Y.H.useTransition();
  }, Te.version = "19.3.1", Te;
}
var _v;
function zd() {
  return _v || (_v = 1, Qf.exports = rC()), Qf.exports;
}
var ot = zd();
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
function ar(n) {
  return n === "hd2d" || n === "cyber" || n === "parchment" || n === "default" ? n : "default";
}
const uC = /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/, Av = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/, Cv = /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i, cC = /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;
function au(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function Et(n) {
  return n.trim().replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2").trim();
}
function fC(n) {
  return n.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
}
function Yo(n) {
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
function Ev(n, i = "") {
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
`).map((T) => au(T.trim())).filter(Boolean);
  let o = !1, r = !1, c = "", f = "", d = "", m = "", g = "", p = "", h = "", y = "";
  const b = [], _ = [], D = [], x = [], O = [], K = () => D.length > 0 ? D[D.length - 1] ?? null : null, E = (T = !1) => {
    const j = K();
    if (!j || T) {
      const z = { topic: "", formula: "", result: "", effect: "" };
      return D.push(z), z;
    }
    return j;
  };
  for (const T of i)
    if (/^类型[:：]/.test(T)) {
      let j = !1, z = !1, Y = "";
      for (const oe of Yo(T)) {
        let te;
        if (te = oe.match(/^类型[:：]\s*(.+)$/)) {
          const se = Et(te[1] ?? "");
          /结算/.test(se) ? (r = !0, z = !0) : /检定|探索|事件|非战/.test(se) && (o = !0, j = !0);
        } else (te = oe.match(/^回合[:：]\s*(.+)$/)) ? c = Et(te[1] ?? "") : (te = oe.match(/^先攻[:：]\s*(.+)$/)) ? f = Et(te[1] ?? "") : (te = oe.match(/^项目[:：]\s*(.+)$/)) && (Y = Et(te[1] ?? ""), d || (d = Y));
      }
      if (j || Y && !z && !r) {
        const oe = K(), te = E(
          !!(oe && (oe.formula || oe.result || oe.effect || oe.topic))
        );
        Y && (te.topic = Y);
      }
    } else if (/^项目[:：]/.test(T)) {
      const j = Et(T.replace(/^项目[:：]\s*/, ""));
      if (d || (d = j), !r) {
        o = !0;
        const z = K(), Y = E(
          !!(z && (z.formula || z.result || z.effect || z.topic))
        );
        Y.topic = j;
      }
    } else if (/^变动[:：]/.test(T)) {
      const j = Et(T.replace(/^变动[:：]\s*/, ""));
      j && x.push(j), !o && b.length === 0 && !c && (r = !0);
    } else if (/^规则[:：]/.test(T)) {
      const j = Et(T.replace(/^规则[:：]\s*/, ""));
      j && O.push(j);
    } else if (/^基线[:：]/.test(T)) {
      const j = Et(T.replace(/^基线[:：]\s*/, ""));
      j && (m = m ? `${m}；${j}` : j);
    } else if (/^结算[:：]/.test(T)) {
      const j = Et(T.replace(/^结算[:：]\s*/, ""));
      j && (g = g ? `${g} | ${j}` : j);
    } else if (uC.test(T)) {
      const j = /^敌方/.test(T), z = /^(?:友方|队友)/.test(T);
      let Y = "", oe = "", te = "", se = "";
      for (const ae of Yo(T)) {
        let ce;
        (ce = ae.match(
          /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/
        )) ? Y = Et(ce[1] ?? "") : (ce = ae.match(/^检定[:：]\s*(.+)$/)) ? oe = Et(ce[1] ?? "") : (ce = ae.match(/^结果[:：]\s*(.+)$/)) ? te = Et(ce[1] ?? "") : (ce = ae.match(/^伤害[:：]\s*(.+)$/)) && (se = Et(ce[1] ?? ""));
      }
      (Y || oe || te || se) && b.push({
        side: j ? "foe" : "ally",
        isCompanion: z,
        move: Y,
        roll: oe,
        result: te,
        dmg: se,
        outcome: Ev(te, oe)
      });
    } else if (Av.test(T)) {
      const j = /^敌方/.test(T) ? "foe" : "ally", z = T.replace(Av, "").trim(), Y = Yo(z), oe = (ae) => {
        const ce = ae.replace(/\*\*|__|`/g, "").trim();
        return !ce || Cv.test(ce) ? !1 : /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(ce) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(ce);
      }, te = [];
      for (const ae of Y)
        te.length > 0 && !oe(ae) ? te[te.length - 1] = `${te[te.length - 1]} | ${ae}` : te.push(ae);
      const se = te.length > 1 && te.every(oe) ? te : [z];
      for (const ae of se) {
        const ce = ae.replace(/\*\*|__|`/g, "").trim(), ge = ce.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i), ne = ce.match(/\[([^\]]+)\]/), X = ce.replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "").replace(/\[[^\]]+\]/g, "").split(/[|｜]+/).map((V) => V.replace(/\s+/g, " ").trim()).filter(Boolean), ee = X.join(" · ") || (j === "foe" ? "敌方" : "主角"), re = (X.find((V) => !Cv.test(V)) ?? X[0] ?? "").replace(cC, "").replace(/\s+/g, " ").trim() || (j === "foe" ? "敌方" : "主角");
        _.push({
          side: j,
          name: ee,
          actorName: re,
          hp: ge ? Number(ge[1]) : null,
          maxHp: ge ? Number(ge[2]) : null,
          tag: ne != null && ne[1] ? ne[1].trim() : ""
        });
      }
    } else if (/^公式[:：]/.test(T)) {
      o = !0;
      const j = K(), z = E(!!(j && (j.formula || j.result)));
      for (const Y of Yo(T)) {
        let oe;
        (oe = Y.match(/^公式[:：]\s*(.+)$/)) ? (z.formula = Et(oe[1] ?? ""), p = z.formula) : (oe = Y.match(/^结果[:：]\s*(.+)$/)) ? (z.result = Et(oe[1] ?? ""), h = z.result) : (oe = Y.match(/^项目[:：]\s*(.+)$/)) && (z.topic = Et(oe[1] ?? ""), d || (d = z.topic));
      }
    } else if (/^效果[:：]/.test(T)) {
      const j = Et(T.replace(/^效果[:：]\s*/, ""));
      if (y = j, o || K()) {
        const z = E(!1);
        z.effect = z.effect ? `${z.effect}；${j}` : j;
      }
    }
  const A = D.filter((T) => T.formula || T.result || T.effect).map((T) => ({
    topic: T.topic,
    formula: T.formula,
    result: T.result,
    effect: T.effect,
    outcome: Ev(T.result, T.formula)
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
    checks: A,
    changes: x,
    rules: O,
    baseline: m,
    settlement: g,
    formula: p,
    result: h,
    effect: y,
    rawLines: i
  };
}
function gC(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((p) => au(p.trim())).filter(Boolean);
  let o = "未知角色", r = "未知角色", c = "中立", f = "", d = "", m = [];
  const g = [];
  for (const p of i) {
    let h;
    if (h = p.match(/^目标[:：]\s*(.+)$/)) {
      o = (h[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const y = [...o.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)].map((D) => (D[1] ?? "").trim()).filter(Boolean), b = fC(o);
      b ? r = b : r = y.filter(
        (x) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(x)
      )[0] ?? (o.replace(/[\[【（(\]】）)]/g, "").trim() || o);
      const _ = y.find((D) => /友方|敌方|敌对|中立|首领|反派|BOSS/i.test(D)) ?? (y.length > 0 ? y[y.length - 1] ?? "" : "");
      _ && (c = _);
    } else (h = p.match(/^职业[:：]\s*(.+)$/)) ? f = Et(h[1] ?? "") : (h = p.match(/^面板[:：]\s*(.+)$/)) ? d = Et(h[1] ?? "") : (h = p.match(/^触发词[:：]\s*(.+)$/)) ? m = (h[1] ?? "").replace(/\*\*|__|`/g, "").split(/[,，、/|;；]+/).map((y) => y.trim()).filter(Boolean) : (h = p.match(/^([^:：]{2,8})[:：]\s*(.+)$/)) ? g.push({
      key: (h[1] ?? "").trim(),
      value: Et(h[2] ?? "")
    }) : g.push({ key: "档案", value: p });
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
  const i = n.replace(/\r?\n/g, " ").replace(/^\s*⏱\s*/, "").trim(), o = Yo(i), r = o[0] ?? i, c = o[1] ?? "", f = o.slice(2);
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
const I0 = /* @__PURE__ */ new Set(["fight", "character", "time", "director_notes"]), bC = /^[a-z][a-z0-9_-]{0,31}$/i;
function xC(n) {
  if (!n || n.length === 0) return [];
  const i = /* @__PURE__ */ new Set(), o = [];
  for (const r of n) {
    const c = r.trim().toLowerCase();
    !c || I0.has(c) || !bC.test(c) || i.has(c) || (i.add(c), o.push(c));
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
  let p;
  for (; (p = f.exec(o)) !== null; ) {
    const y = p.index;
    if (y < g || yC(y, d))
      continue;
    const b = (p[1] ?? "").toLowerCase(), _ = I0.has(b), D = !_ && c.has(b);
    if (!_ && !D)
      continue;
    const x = b, O = y + p[0].length, K = new RegExp(`</${x}\\s*>`, "gi"), E = new RegExp(`<${x}(?:\\s[^>]*)?>`, "gi");
    K.lastIndex = O, E.lastIndex = O;
    const A = K.exec(o), k = E.exec(o);
    let T, j, z = !1;
    if (A && (!k || A.index < k.index))
      T = o.slice(O, A.index).trim(), j = A.index + A[0].length;
    else {
      const oe = SC(o, O, x);
      T = o.slice(O, oe).trim(), j = oe, z = !0;
    }
    const Y = o.slice(g, y);
    Y.trim().length > 0 && m.push({ kind: "markdown", text: Y }), x === "fight" ? m.push({
      kind: "fight",
      raw: T,
      parsed: mC(T),
      unclosed: z
    }) : x === "character" ? m.push({
      kind: "character",
      raw: T,
      parsed: gC(T),
      unclosed: z
    }) : x === "time" ? m.push({
      kind: "time",
      raw: T,
      parsed: hC(T),
      unclosed: z
    }) : x === "director_notes" ? m.push({
      kind: "director_notes",
      raw: T,
      parsed: pC(T),
      unclosed: z
    }) : m.push({
      kind: "custom",
      tagName: x,
      raw: T,
      unclosed: z
    }), g = j, f.lastIndex = g;
  }
  const h = o.slice(g);
  return h.trim().length > 0 && m.push({ kind: "markdown", text: h }), m;
}
function CC(n, i) {
  return !Number.isFinite(n) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(n / i * 100)));
}
function Nv(n) {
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
            c,
            "（点击展开）"
          ] }),
          /* @__PURE__ */ C.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: "展开" })
        ]
      }
    );
  const f = r.mode === "settlement" ? "SETTLEMENT" : r.init ? r.init : r.mode === "check" ? "CHECK" : "COMBAT", d = r.mode === "settlement" || r.init ? "mvu-tag-pill mvu-tag-pill-gold" : r.mode === "check" ? "mvu-tag-pill mvu-tag-pill-accent" : "mvu-tag-pill mvu-tag-pill-crimson", m = r.mode === "settlement" ? r.changes.length > 0 || r.rules.length > 0 || !!r.effect || !!r.settlement : r.mode === "check" ? r.checks.length > 0 || r.rules.length > 0 || !!r.formula || !!r.result || !!r.effect : r.actions.length > 0 || r.statuses.length > 0 || !!r.effect || !!r.settlement || !!r.baseline, g = r.checks.length > 0 ? r.checks : r.formula || r.result || r.effect ? [{ topic: r.topic, formula: r.formula, result: r.result, effect: r.effect, outcome: "hit" }] : [];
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
            /* @__PURE__ */ C.jsx("span", { children: c })
          ] }),
          /* @__PURE__ */ C.jsx("span", { className: d, children: f })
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
                  /* @__PURE__ */ C.jsx("span", { className: Nv(p.outcome), children: p.result || "结算" })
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
                        className: p.side === "foe" ? "mvu-tag-pill mvu-tag-pill-crimson" : Nv(p.outcome),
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
              const y = p.hp !== null && p.maxHp !== null ? CC(p.hp, p.maxHp) : 100, b = p.side === "foe" || y <= 30 ? "mvu-tag-fill mvu-tag-fill-foe" : y <= 60 ? "mvu-tag-fill mvu-tag-fill-mid" : "mvu-tag-fill", _ = `${p.hp !== null && p.maxHp !== null ? `HP ${p.hp}/${p.maxHp}` : ""}${p.tag ? ` [${p.tag}]` : ""}`.trim() || "状态";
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
                          children: _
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
function TC(n) {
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
function MC(n) {
  const i = n.data;
  return /* @__PURE__ */ C.jsxs(
    "div",
    {
      className: `mvu-time-slate mvu-time-atmo-${i.atmosphere}`,
      "data-mvu-card": "time",
      "data-mvu-atmo": i.atmosphere,
      children: [
        /* @__PURE__ */ C.jsx("span", { className: "mvu-time-icon", "aria-hidden": "true", children: EC(i.atmosphere) }),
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
function kC(n) {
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
function Tv(n) {
  const i = n.pendingConfirmKey === n.actionKey, o = OC(n.action.tone), r = n.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", c = () => {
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
        onClick: c,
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
  }, d = (m, g, p) => {
    const h = `${g}-w-${p}`;
    switch (m.kind) {
      case "stat_bar": {
        const y = DC(m.value, m.max), b = m.unit ? ` ${m.unit}` : "";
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
          /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-track", children: /* @__PURE__ */ C.jsx(
            "div",
            {
              className: wC(m.tone, y),
              style: { width: `${y}%` }
            }
          ) })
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
          Tv,
          {
            pluginId: n.spec.pluginId,
            action: y,
            actionKey: `${h}-a-${b}`,
            pendingConfirmKey: i,
            onRequestConfirm: o,
            onExecute: f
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
              Tv,
              {
                pluginId: n.spec.pluginId,
                action: y.action,
                actionKey: `${h}-item-${y.id}`,
                pendingConfirmKey: i,
                onRequestConfirm: o,
                onExecute: f,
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
          m.widgets.map((g, p) => d(g, m.id, p))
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
  return i.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: n.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-stack", children: i.map((o) => /* @__PURE__ */ C.jsx(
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
function hd(n) {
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
function LC(n) {
  var f;
  const [i, o] = ot.useState(!1), r = n.stagedDraft;
  if (!r || r.pendingFacts.length === 0)
    return null;
  const c = r.pendingFacts.length;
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
              onClick: () => o((d) => !d),
              children: [
                /* @__PURE__ */ C.jsxs("span", { className: "mvu-pill mvu-pill-warning", children: [
                  "暂存 ",
                  c
                ] }),
                /* @__PURE__ */ C.jsx("span", { className: "mvu-staged-summary-text", children: ((f = r.pendingFacts[c - 1]) == null ? void 0 : f.summary) ?? "待随下回合提交的确定性操作" }),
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
        i ? /* @__PURE__ */ C.jsx("ul", { className: "mvu-staged-list", "data-mvu-staged-list": "true", children: r.pendingFacts.map((d) => /* @__PURE__ */ C.jsxs("li", { className: "mvu-staged-item", children: [
          /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: d.pluginId }),
          /* @__PURE__ */ C.jsx("span", { className: "mvu-staged-item-text", children: d.summary })
        ] }, d.factId)) }) : null
      ]
    }
  );
}
function BC(n) {
  const i = n.cues ?? [], o = n.summary.split("|").map((r) => r.trim()).filter((r) => r.length > 0);
  return /* @__PURE__ */ C.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ C.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ C.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      n.budgetWarning ? /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      n.walNotice ? /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: n.walNotice }) : null
    ] }),
    /* @__PURE__ */ C.jsx("div", { className: "mvu-stage-chips", children: o.length > 0 ? o.map((r, c) => /* @__PURE__ */ C.jsx("span", { className: "mvu-chip", children: r }, `chip-${c}`)) : /* @__PURE__ */ C.jsx("span", { className: "mvu-chip", children: n.summary || "等待状态同步…" }) }),
    i.length > 0 ? /* @__PURE__ */ C.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: i.slice(0, 4).map((r, c) => /* @__PURE__ */ C.jsx("span", { className: `mvu-pill mvu-pill-${r.tone}`, children: r.tags && r.tags.length > 0 ? r.tags.join("/") : r.type }, `cue-${c}`)) }) : null
  ] });
}
const Zf = {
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
function qC(n) {
  switch (n) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function Mv(n) {
  return n.pluginId === "atlas" || n.id.toLowerCase().includes("atlas");
}
function PC(n) {
  var ee, W, re, V;
  const i = (((ee = n.declarativePanels) == null ? void 0 : ee.length) ?? 0) > 0, o = (((W = n.modules) == null ? void 0 : W.length) ?? 0) > 0 || (((re = n.realms) == null ? void 0 : re.length) ?? 0) > 0, r = (n.drawerCustomViews ?? []).filter((w) => w.slot === "drawer_tab"), c = r.filter(Mv), f = r.filter((w) => !Mv(w)), d = HC(n.initialTab) ?? (i ? "panels" : o ? "modules" : "subapi"), [m, g] = ot.useState(d), [p, h] = ot.useState(
    ((V = f[0]) == null ? void 0 : V.id) ?? null
  ), [y, b] = ot.useState(""), [_, D] = ot.useState(""), [x, O] = ot.useState("slot2_after_dsl"), [K, E] = ot.useState("");
  if (!n.open) return null;
  const A = Object.entries(n.pluginSummaries ?? {}), k = n.circuitStates ?? [], T = n.diagnostics ?? [], j = n.modules ?? [], z = n.realms ?? [], Y = n.subApiCustomPrompts ?? [], oe = (n.subApiPromptPacks ?? []).flatMap(
    (w) => w.sections.filter((le) => le.target === "sub_api")
  ), te = c[0] ?? null, se = f.find((w) => w.id === p) ?? f[0] ?? null, ae = () => {
    const w = y.trim();
    !w || !n.onCreateRealm || (n.onCreateRealm(w), b(""));
  }, ce = () => {
    const w = K.trim();
    if (!w || !n.onChangeSubApiCustomPrompts) return;
    const le = {
      id: `custom-${Date.now()}-${Y.length + 1}`,
      slot: x,
      enabled: !0,
      content: w
    };
    n.onChangeSubApiCustomPrompts([...Y, le]), E("");
  }, ge = (w, le) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(
      Y.map((de) => de.id === w ? { ...de, enabled: le } : de)
    );
  }, ne = (w) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(Y.filter((le) => le.id !== w));
  }, X = /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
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
          UC,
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
            " 个命名空间）"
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
        te && n.createCustomViewBridge ? /* @__PURE__ */ C.jsx(
          hd,
          {
            renderer: te,
            bridge: n.createCustomViewBridge(te)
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
                onChange: (w) => {
                  var le;
                  return (le = n.onSelectSubApiProfile) == null ? void 0 : le.call(n, w.target.value);
                },
                children: [
                  /* @__PURE__ */ C.jsx("option", { value: "", children: "自动降级（酒馆默认静默通道）" }),
                  (n.subApiProfiles ?? []).map((w) => /* @__PURE__ */ C.jsx("option", { value: w.id, children: w.label }, w.id))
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
                onChange: (w) => {
                  var le;
                  return (le = n.onSelectPaintApiProfile) == null ? void 0 : le.call(n, w.target.value);
                },
                children: [
                  /* @__PURE__ */ C.jsx("option", { value: "", children: "复用副 API 通道 / 酒馆静默通道" }),
                  (n.subApiProfiles ?? []).map((w) => /* @__PURE__ */ C.jsx("option", { value: w.id, children: w.label }, w.id))
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-item-body", children: "所有凭据均由 SillyTavern ConnectionManager 原生托管，本扩展绝不落地明文 API Key。" })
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
                value: _,
                placeholder: "可选纠偏指令，例如：本回合主角额外损失 15 金币…",
                onChange: (w) => D(w.target.value)
              }
            ),
            /* @__PURE__ */ C.jsx(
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
        oe.length > 0 ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-charters", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "原生宪章与编译法典（支持热编辑与一键还原）" }),
          oe.map((w) => {
            const le = pd(w, n.subApiPromptOverrides);
            return /* @__PURE__ */ C.jsxs(
              "details",
              {
                className: "mvu-drawer-item",
                "data-mvu-prompt-section": w.id,
                children: [
                  /* @__PURE__ */ C.jsxs("summary", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ C.jsxs("span", { className: "mvu-drawer-item-title", children: [
                      w.title,
                      le.isCustomized ? "（已自定义）" : ""
                    ] }),
                    /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: le.enabled ? "启用" : "停用" })
                  ] }),
                  w.description ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-item-body", children: w.description }) : null,
                  /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ C.jsxs("label", { className: "mvu-switch-label", children: [
                      /* @__PURE__ */ C.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: le.enabled,
                          "data-mvu-prompt-toggle": w.id,
                          disabled: !n.onUpdatePromptOverride,
                          onChange: (de) => {
                            var N, I;
                            return (I = n.onUpdatePromptOverride) == null ? void 0 : I.call(n, w.id, {
                              ...(N = n.subApiPromptOverrides) == null ? void 0 : N[w.id],
                              enabled: de.target.checked
                            });
                          }
                        }
                      ),
                      /* @__PURE__ */ C.jsx("span", { children: le.enabled ? "已启用" : "已停用" })
                    ] }),
                    le.isCustomized && n.onResetPromptOverride ? /* @__PURE__ */ C.jsx(
                      "button",
                      {
                        type: "button",
                        className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                        "data-mvu-prompt-reset": w.id,
                        onClick: () => {
                          var de;
                          return (de = n.onResetPromptOverride) == null ? void 0 : de.call(n, w.id);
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
                      "data-mvu-prompt-editor": w.id,
                      value: le.content,
                      readOnly: !n.onUpdatePromptOverride,
                      onChange: (de) => {
                        var N, I;
                        return (I = n.onUpdatePromptOverride) == null ? void 0 : I.call(n, w.id, {
                          ...(N = n.subApiPromptOverrides) == null ? void 0 : N[w.id],
                          content: de.target.value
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
                onChange: (w) => {
                  var le;
                  return (le = n.onChangeSubApiExtraNote) == null ? void 0 : le.call(n, w.target.value);
                }
              }
            )
          ] }) : null,
          n.onChangeSubApiCustomPrompts ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
            Y.map((w) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", "data-mvu-custom-slot-item": w.id, children: [
              /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-info", children: Zf[w.slot] }),
                /* @__PURE__ */ C.jsxs("div", { className: "mvu-stage-chips", children: [
                  /* @__PURE__ */ C.jsxs("label", { className: "mvu-switch-label", children: [
                    /* @__PURE__ */ C.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: w.enabled,
                        onChange: (le) => ge(w.id, le.target.checked)
                      }
                    ),
                    /* @__PURE__ */ C.jsx("span", { children: w.enabled ? "启用" : "停用" })
                  ] }),
                  /* @__PURE__ */ C.jsx(
                    "button",
                    {
                      type: "button",
                      className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                      onClick: () => ne(w.id),
                      children: "删除"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: w.content })
            ] }, w.id)),
            /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", children: [
              /* @__PURE__ */ C.jsx(
                "select",
                {
                  className: "mvu-text-input",
                  "aria-label": "选择注入槽位",
                  value: x,
                  onChange: (w) => O(w.target.value),
                  children: Object.keys(Zf).map((w) => /* @__PURE__ */ C.jsx("option", { value: w, children: Zf[w] }, w))
                }
              ),
              /* @__PURE__ */ C.jsxs("div", { className: "mvu-realm-create", children: [
                /* @__PURE__ */ C.jsx(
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
                /* @__PURE__ */ C.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                    "data-mvu-add-slot-btn": "true",
                    disabled: !K.trim(),
                    onClick: ce,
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
          T.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : T.slice().reverse().map((w) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
            /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-critical", children: w.failureKind }),
              /* @__PURE__ */ C.jsxs("span", { className: "mvu-drawer-meta", children: [
                "尝试 ",
                w.attempts,
                " 次 · ",
                w.elapsedMs,
                "ms"
              ] })
            ] }),
            /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: w.reason }),
            w.rawReplyPreview ? /* @__PURE__ */ C.jsx("pre", { className: "mvu-diag-pre", children: w.rawReplyPreview }) : null
          ] }, w.id))
        ] }),
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
          k.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : k.map((w) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": w.pluginId, children: [
            /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ C.jsx("span", { className: "mvu-drawer-item-title", children: w.pluginId }),
              /* @__PURE__ */ C.jsxs(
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
            w.lastError ? /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: w.lastError }) : null,
            w.status === "circuit_open" && n.onResetCircuit ? /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                onClick: () => {
                  var le;
                  return (le = n.onResetCircuit) == null ? void 0 : le.call(n, w.pluginId);
                },
                children: "恢复插件"
              }
            ) : null
          ] }, w.pluginId))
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
        f.length > 0 ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
          /* @__PURE__ */ C.jsx("div", { className: "mvu-stage-chips", children: f.map((w) => /* @__PURE__ */ C.jsx(
            "button",
            {
              type: "button",
              className: `mvu-btn mvu-touch-btn mvu-btn-compact${(se == null ? void 0 : se.id) === w.id ? " mvu-btn-primary" : ""}`,
              "data-mvu-cview-pick": w.id,
              onClick: () => h(w.id),
              children: w.title
            },
            w.id
          )) }),
          se && n.createCustomViewBridge ? /* @__PURE__ */ C.jsx(
            hd,
            {
              renderer: se,
              bridge: n.createCustomViewBridge(se)
            }
          ) : /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
        ] }) : /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "点击上方按钮按需挂载 HD-2D 像素剧场或 1D 像素工坊（零首屏体积负担）。" })
      ] }) : null,
      m === "modules" ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "modules", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "模块热开关（关闭即 0 Token）" }),
          j.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : j.map((w) => /* @__PURE__ */ C.jsxs(
            "div",
            {
              className: "mvu-drawer-item",
              "data-mvu-module-item": w.pluginId,
              children: [
                /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-titles", children: [
                    /* @__PURE__ */ C.jsx("span", { className: "mvu-drawer-item-title", children: w.displayName || w.pluginId }),
                    /* @__PURE__ */ C.jsx("span", { className: "mvu-drawer-meta", children: w.pluginId })
                  ] }),
                  /* @__PURE__ */ C.jsxs("label", { className: "mvu-switch-label", children: [
                    /* @__PURE__ */ C.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: w.enabled,
                        disabled: !w.toggleable || !n.onToggleModule,
                        "data-mvu-module-toggle": w.pluginId,
                        onChange: (le) => {
                          var de;
                          return (de = n.onToggleModule) == null ? void 0 : de.call(n, w.pluginId, le.target.checked);
                        }
                      }
                    ),
                    /* @__PURE__ */ C.jsxs("span", { children: [
                      w.enabled ? "已开启" : "已休眠",
                      w.toggleable ? "" : " · 锁定"
                    ] })
                  ] })
                ] }),
                w.description ? /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: w.description }) : null,
                /* @__PURE__ */ C.jsxs("div", { className: "mvu-stage-chips", children: [
                  /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: IC(w.scope) }),
                  /* @__PURE__ */ C.jsx(
                    "span",
                    {
                      className: `mvu-pill ${w.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                      children: w.criticality === "critical" ? "核心" : "可选"
                    }
                  ),
                  /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-positive", children: qC(w.extractionMode) })
                ] })
              ]
            },
            w.pluginId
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
                onChange: (w) => {
                  var le;
                  return (le = n.onToggleIncludePluginGmPrompts) == null ? void 0 : le.call(n, w.target.checked);
                }
              }
            ),
            /* @__PURE__ */ C.jsx("span", { children: "向主 AI 注入内置 GM 规则包（默认关闭，保留你的原版世界书与预设）" })
          ] })
        ] }) : null,
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
          z.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ C.jsx("div", { className: "mvu-realm-list", children: z.map((w) => {
            const le = w.realmId === n.activeRealmId;
            return /* @__PURE__ */ C.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-realm-btn${le ? " mvu-btn-primary" : ""}`,
                "data-mvu-realm-select": w.realmId,
                onClick: () => {
                  var de;
                  return (de = n.onSwitchRealm) == null ? void 0 : de.call(n, w.realmId);
                },
                children: [
                  /* @__PURE__ */ C.jsx("span", { children: w.name }),
                  /* @__PURE__ */ C.jsx("span", { className: "mvu-pill", children: w.kind === "hub" ? "主世界" : "副本" })
                ]
              },
              w.realmId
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
                onChange: (w) => b(w.target.value)
              }
            ),
            /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-realm-create": "true",
                disabled: !y.trim(),
                onClick: ae,
                children: "创建"
              }
            )
          ] }) : null
        ] }),
        n.onThemeChange ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
          /* @__PURE__ */ C.jsx("div", { className: "mvu-theme-grid", children: sC.map((w) => {
            const le = (n.theme ?? "default") === w.id;
            return /* @__PURE__ */ C.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-theme-btn${le ? " mvu-btn-primary" : ""}`,
                "data-mvu-theme-pick": w.id,
                onClick: () => {
                  var de;
                  return (de = n.onThemeChange) == null ? void 0 : de.call(n, w.id);
                },
                children: [
                  /* @__PURE__ */ C.jsx(
                    "span",
                    {
                      className: "mvu-theme-swatch",
                      style: { background: w.palette.accent, borderColor: w.palette.gold }
                    }
                  ),
                  /* @__PURE__ */ C.jsx("span", { children: w.name })
                ]
              },
              w.id
            );
          }) })
        ] }) : null,
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
          A.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : A.map(([w, le]) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-title", children: w }),
            /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: le })
          ] }, w))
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
                onChange: (w) => n.onToggleExternalKeyboardEnterSend(w.target.checked)
              }
            ),
            /* @__PURE__ */ C.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
          ] })
        ] })
      ] }) : null
    ] })
  ] });
  return n.inline ? /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer mvu-drawer-inline", "data-mvu-drawer": "true", "aria-label": "MVU 集合控制台", children: X }) : /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: n.onClose, children: /* @__PURE__ */ C.jsx(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (w) => w.stopPropagation(),
      children: X
    }
  ) });
}
const VC = "mvu_core_studio_wal", sl = "chat_entries", GC = "mvu_core_studio_wal_v1";
function YC(n) {
  return Array.isArray(n);
}
function Jf(n) {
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
function kv(n, i) {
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
      c.objectStoreNames.contains(sl) || c.createObjectStore(sl, { keyPath: "chatId" });
    }, r.onsuccess = () => i(r.result), r.onerror = () => o(r.error ?? new Error("IndexedDB open failed"));
  });
}
function Dv(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(sl, "readonly").objectStore(sl).get(i);
    d.onsuccess = () => {
      const m = d.result;
      o(m && Array.isArray(m.entries) ? m.entries : []);
    }, d.onerror = () => r(d.error ?? new Error("IndexedDB get failed"));
  });
}
function FC(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(sl, "readwrite").objectStore(sl).put(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB put failed"));
  });
}
function KC(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(sl, "readwrite").objectStore(sl).delete(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB delete failed"));
  });
}
function QC(n = {}) {
  const i = n.dbName ?? VC, o = n.localStorageKey ?? GC, r = n.maxPerChat ?? yd, c = Math.min(
    od,
    n.globalLruCap ?? od
  );
  let f = !n.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function p() {
    if (f !== "indexeddb") return null;
    d || (d = XC(i).then((x) => (m = x, x)));
    try {
      return await d;
    } catch {
      return f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, null;
    }
  }
  async function h(x) {
    const O = await p();
    if (O)
      try {
        const E = await Dv(O, x.chatId), A = rd(E, x, r);
        await FC(O, { chatId: x.chatId, entries: A });
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const E = Jf(o), A = y1(E, x, c);
      if (kv(o, A)) return;
      f = "memory";
    }
    const K = g.get(x.chatId) ?? [];
    g.set(x.chatId, rd(K, x, r));
  }
  async function y(x) {
    const O = await p();
    if (O)
      try {
        return await Dv(O, x);
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return f === "localstorage" ? Jf(o).filter((K) => K.chatId === x) : g.get(x) ?? [];
  }
  async function b(x) {
    const O = await p();
    if (O)
      try {
        await KC(O, x);
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const K = Jf(o).filter((E) => E.chatId !== x);
      kv(o, K);
      return;
    }
    g.delete(x);
  }
  async function _(x, O) {
    const K = await y(x), E = S1(K, x, O);
    return K.length > 0 && E.discards.length === K.length && await b(x), E;
  }
  function D() {
    m && (m.close(), m = null), d = null, g.clear();
  }
  return {
    getBackend: () => f,
    append: h,
    listForChat: y,
    clearChat: b,
    recoverForChat: _,
    dispose: D
  };
}
var Wf = { exports: {} }, Vo = {}, ed = { exports: {} }, td = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ov;
function ZC() {
  return Ov || (Ov = 1, (function(n) {
    function i(X, ee) {
      var W = X.length;
      X.push(ee);
      e: for (; 0 < W; ) {
        var re = W - 1 >>> 1, V = X[re];
        if (0 < c(V, ee))
          X[re] = ee, X[W] = V, W = re;
        else break e;
      }
    }
    function o(X) {
      return X.length === 0 ? null : X[0];
    }
    function r(X) {
      if (X.length === 0) return null;
      var ee = X[0], W = X.pop();
      if (W !== ee) {
        X[0] = W;
        e: for (var re = 0, V = X.length, w = V >>> 1; re < w; ) {
          var le = 2 * (re + 1) - 1, de = X[le], N = le + 1, I = X[N];
          if (0 > c(de, W))
            N < V && 0 > c(I, de) ? (X[re] = I, X[N] = W, re = N) : (X[re] = de, X[le] = W, re = le);
          else if (N < V && 0 > c(I, W))
            X[re] = I, X[N] = W, re = N;
          else break e;
        }
      }
      return ee;
    }
    function c(X, ee) {
      var W = X.sortIndex - ee.sortIndex;
      return W !== 0 ? W : X.id - ee.id;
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
    var g = [], p = [], h = 1, y = null, b = 3, _ = !1, D = !1, x = !1, O = !1, K = typeof setTimeout == "function" ? setTimeout : null, E = typeof clearTimeout == "function" ? clearTimeout : null, A = typeof setImmediate < "u" ? setImmediate : null;
    function k(X) {
      for (var ee = o(p); ee !== null; ) {
        if (ee.callback === null) r(p);
        else if (ee.startTime <= X)
          r(p), ee.sortIndex = ee.expirationTime, i(g, ee);
        else break;
        ee = o(p);
      }
    }
    function T(X) {
      if (x = !1, k(X), !D)
        if (o(g) !== null)
          D = !0, j || (j = !0, ae());
        else {
          var ee = o(p);
          ee !== null && ne(T, ee.startTime - X);
        }
    }
    var j = !1, z = -1, Y = 5, oe = -1;
    function te() {
      return O ? !0 : !(n.unstable_now() - oe < Y);
    }
    function se() {
      if (O = !1, j) {
        var X = n.unstable_now();
        oe = X;
        var ee = !0;
        try {
          e: {
            D = !1, x && (x = !1, E(z), z = -1), _ = !0;
            var W = b;
            try {
              t: {
                for (k(X), y = o(g); y !== null && !(y.expirationTime > X && te()); ) {
                  var re = y.callback;
                  if (typeof re == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var V = re(
                      y.expirationTime <= X
                    );
                    if (X = n.unstable_now(), typeof V == "function") {
                      y.callback = V, k(X), ee = !0;
                      break t;
                    }
                    y === o(g) && r(g), k(X);
                  } else r(g);
                  y = o(g);
                }
                if (y !== null) ee = !0;
                else {
                  var w = o(p);
                  w !== null && ne(
                    T,
                    w.startTime - X
                  ), ee = !1;
                }
              }
              break e;
            } finally {
              y = null, b = W, _ = !1;
            }
            ee = void 0;
          }
        } finally {
          ee ? ae() : j = !1;
        }
      }
    }
    var ae;
    if (typeof A == "function")
      ae = function() {
        A(se);
      };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), ge = ce.port2;
      ce.port1.onmessage = se, ae = function() {
        ge.postMessage(null);
      };
    } else
      ae = function() {
        K(se, 0);
      };
    function ne(X, ee) {
      z = K(function() {
        X(n.unstable_now());
      }, ee);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(X) {
      X.callback = null;
    }, n.unstable_forceFrameRate = function(X) {
      0 > X || 125 < X ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Y = 0 < X ? Math.floor(1e3 / X) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, n.unstable_next = function(X) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var ee = 3;
          break;
        default:
          ee = b;
      }
      var W = b;
      b = ee;
      try {
        return X();
      } finally {
        b = W;
      }
    }, n.unstable_requestPaint = function() {
      O = !0;
    }, n.unstable_runWithPriority = function(X, ee) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var W = b;
      b = X;
      try {
        return ee();
      } finally {
        b = W;
      }
    }, n.unstable_scheduleCallback = function(X, ee, W) {
      var re = n.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? re + W : re) : W = re, X) {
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
      return V = W + V, X = {
        id: h++,
        callback: ee,
        priorityLevel: X,
        startTime: W,
        expirationTime: V,
        sortIndex: -1
      }, W > re ? (X.sortIndex = W, i(p, X), o(g) === null && X === o(p) && (x ? (E(z), z = -1) : x = !0, ne(T, W - re))) : (X.sortIndex = V, i(g, X), D || _ || (D = !0, j || (j = !0, ae()))), X;
    }, n.unstable_shouldYield = te, n.unstable_wrapCallback = function(X) {
      var ee = b;
      return function() {
        var W = b;
        b = ee;
        try {
          return X.apply(this, arguments);
        } finally {
          b = W;
        }
      };
    };
  })(td)), td;
}
var wv;
function JC() {
  return wv || (wv = 1, ed.exports = ZC()), ed.exports;
}
var nd = { exports: {} }, qt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rv;
function WC() {
  if (Rv) return qt;
  Rv = 1;
  var n = zd();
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
  }, c = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function m(h, y, b) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: _ == null ? null : _ === d ? d : "" + _,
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
  return qt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, qt.browser = function(h) {
    return { $$typeof: f, _reason: h };
  }, qt.createPortal = function(h, y) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return m(h, y, null, b);
  }, qt.flushSync = function(h) {
    var y = g.T, b = r.p;
    try {
      if (g.T = null, r.p = 2, h) return h();
    } finally {
      g.T = y, r.p = b, r.d.f();
    }
  }, qt.preconnect = function(h, y) {
    typeof h == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, r.d.C(h, y));
  }, qt.prefetchDNS = function(h) {
    typeof h == "string" && r.d.D(h);
  }, qt.preinit = function(h, y) {
    if (typeof h == "string" && y && typeof y.as == "string") {
      var b = y.as, _ = p(b, y.crossOrigin), D = typeof y.integrity == "string" ? y.integrity : void 0, x = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      b === "style" ? r.d.S(
        h,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: _,
          integrity: D,
          fetchPriority: x
        }
      ) : b === "script" && r.d.X(h, {
        crossOrigin: _,
        integrity: D,
        fetchPriority: x,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, qt.preinitModule = function(h, y) {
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
  }, qt.preload = function(h, y) {
    if (typeof h == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var b = y.as, _ = p(b, y.crossOrigin);
      r.d.L(h, b, {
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
  }, qt.preloadModule = function(h, y) {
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
  }, qt.requestFormReset = function(h) {
    r.d.r(h);
  }, qt.unstable_batchedUpdates = function(h, y) {
    return h(y);
  }, qt.useFormState = function(h, y, b) {
    return g.H.useFormState(h, y, b);
  }, qt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, qt.version = "19.3.1", qt;
}
var jv;
function eE() {
  if (jv) return nd.exports;
  jv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), nd.exports = WC(), nd.exports;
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
var Uv;
function tE() {
  if (Uv) return Vo;
  Uv = 1;
  var n = JC(), i = zd(), o = eE();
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
  function p(e) {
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
        for (var v = !1, S = s.child; S; ) {
          if (S === a) {
            v = !0, a = s, l = u;
            break;
          }
          if (S === l) {
            v = !0, l = s, a = u;
            break;
          }
          S = S.sibling;
        }
        if (!v) {
          for (S = u.child; S; ) {
            if (S === a) {
              v = !0, a = u, l = s;
              break;
            }
            if (S === l) {
              v = !0, l = u, a = s;
              break;
            }
            S = S.sibling;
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
  function D(e) {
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
  var K = null, E = null;
  function A(e, t, a) {
    return e === a ? !0 : e === t ? (K = e, !0) : !1;
  }
  function k(e, t, a) {
    return e === a ? (E = e, !1) : e === t ? (E !== null && (K = e), !0) : !1;
  }
  function T(e) {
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
  var z = Object.assign, Y = Symbol.for("react.element"), oe = Symbol.for("react.transitional.element"), te = Symbol.for("react.portal"), se = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), ce = Symbol.for("react.profiler"), ge = Symbol.for("react.consumer"), ne = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), W = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), V = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), le = Symbol.for("react.legacy_hidden"), de = Symbol.for("react.memo_cache_sentinel"), N = Symbol.for("react.view_transition"), I = Symbol.for("react.recoverable"), ie = Symbol.iterator;
  function fe(e) {
    return e === null || typeof e != "object" ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var U = Symbol.for("react.client.reference");
  function he(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === U ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case se:
        return "Fragment";
      case ce:
        return "Profiler";
      case ae:
        return "StrictMode";
      case ee:
        return "Suspense";
      case W:
        return "SuspenseList";
      case w:
        return "Activity";
      case N:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case te:
          return "Portal";
        case ne:
          return e.displayName || "Context";
        case ge:
          return (e._context.displayName || "Context") + ".Consumer";
        case X:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case re:
          return t = e.displayName || null, t !== null ? t : he(e.type) || "Memo";
        case V:
          t = e._payload, e = e._init;
          try {
            return he(e(t));
          } catch {
          }
      }
    return null;
  }
  var ve = Array.isArray, ue = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ne = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ft = [], bt = -1;
  function rt(e) {
    return { current: e };
  }
  function Ye(e) {
    0 > bt || (e.current = ft[bt], ft[bt] = null, bt--);
  }
  function Me(e, t) {
    bt++, ft[bt] = e.current, e.current = t;
  }
  var Mt = rt(null), Ae = rt(null), pt = rt(null), jt = rt(null);
  function Vn(e, t) {
    switch (Me(pt, t), Me(Ae, e), Me(Mt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? lp(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = lp(t), e = ip(t, e);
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
    Ye(Mt), Me(Mt, e);
  }
  function Sn() {
    Ye(Mt), Ye(Ae), Ye(pt);
  }
  function nn(e) {
    var t = e.memoizedState;
    t !== null && (ki._currentValue = t.memoizedState, Me(jt, e)), t = Mt.current;
    var a = ip(t, e.type);
    t !== a && (Me(Ae, e), Me(Mt, a));
  }
  function Ee(e) {
    Ae.current === e && (Ye(Mt), Ye(Ae)), jt.current === e && (Ye(jt), ki._currentValue = Ne);
  }
  var Be, nt;
  function Kt(e) {
    if (Be === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Be = t && t[1] || "", nt = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Be + e + nt;
  }
  var On = !1;
  function Gn(e, t) {
    if (!e || On) return "";
    On = !0;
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
                  var P = Object.getOwnPropertyDescriptor(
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
                  J && (P !== void 0 ? Object.defineProperty(e.prototype, "props", P) : delete e.prototype.props);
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
      var u = l.DetermineComponentFrameRoot(), v = u[0], S = u[1];
      if (v && S) {
        var M = v.split(`
`), H = S.split(`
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
                  var G = `
` + M[l].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= l && 0 <= s);
            break;
          }
      }
    } finally {
      On = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? Kt(a) : "";
  }
  function or(e, t) {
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
        return Gn(e.type, !1);
      case 11:
        return Gn(e.type.render, !1);
      case 1:
        return Gn(e.type, !0);
      case 31:
        return Kt("Activity");
      case 30:
        return Kt("ViewTransition");
      default:
        return "";
    }
  }
  function Pi(e) {
    try {
      var t = "", a = null;
      do
        t += or(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Ll = Object.prototype.hasOwnProperty, Bl = n.unstable_scheduleCallback, Hl = n.unstable_cancelCallback, rr = n.unstable_shouldYield, sr = n.unstable_requestPaint, Yt = n.unstable_now, ur = n.unstable_getCurrentPriorityLevel, wn = n.unstable_ImmediatePriority, cr = n.unstable_UserBlockingPriority, Il = n.unstable_NormalPriority, Ta = n.unstable_LowPriority, Vi = n.unstable_IdlePriority, fr = n.log, dr = n.unstable_setDisableYieldValue, Ma = null, Xt = null;
  function Rn(e) {
    if (typeof fr == "function" && dr(e), Xt && typeof Xt.setStrictMode == "function")
      try {
        Xt.setStrictMode(Ma, e);
      } catch {
      }
  }
  var at = Math.clz32 ? Math.clz32 : Ld, Gi = Math.log, $d = Math.LN2;
  function Ld(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Gi(e) / $d | 0) | 0;
  }
  var ul = 256, L = 262144, F = 4194304;
  function Q(e) {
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
  function be(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var s = 0, u = e.suspendedLanes, v = e.pingedLanes;
    e = e.warmLanes;
    var S = l & 134217727;
    return S !== 0 ? (l = S & ~u, l !== 0 ? s = Q(l) : (v &= S, v !== 0 ? s = Q(v) : a || (a = S & ~e, a !== 0 && (s = Q(a))))) : (S = l & ~u, S !== 0 ? s = Q(S) : v !== 0 ? s = Q(v) : a || (a = l & ~e, a !== 0 && (s = Q(a)))), s === 0 ? 0 : t !== 0 && t !== s && (t & u) === 0 && (u = s & -s, a = t & -t, u >= a || u === 32 && (a & 4194048) !== 0) ? t : s;
  }
  function Oe(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ie(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var l = 31 - at(a), s = 1 << l;
        t |= e[l], a &= ~s;
      }
    return t;
  }
  function ze(e, t) {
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
  function Re() {
    var e = F;
    return F <<= 1, (F & 62914560) === 0 && (F = 4194304), e;
  }
  function st(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Ut(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Fe(e, t, a, l, s, u) {
    var v = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var S = e.entanglements, M = e.expirationTimes, H = e.hiddenUpdates;
    for (a = v & ~a; 0 < a; ) {
      var G = 31 - at(a), J = 1 << G;
      S[G] = 0, M[G] = -1;
      var $ = H[G];
      if ($ !== null)
        for (H[G] = null, G = 0; G < $.length; G++) {
          var P = $[G];
          P !== null && (P.lane &= -536870913);
        }
      a &= ~J;
    }
    l !== 0 && ut(e, l, 0), u !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(v & ~t));
  }
  function ut(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - at(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function ql(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - at(a), s = 1 << l;
      s & t | e[l] & t && (e[l] |= t), a &= ~s;
    }
  }
  function mr(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : ka(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function ka(e) {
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
  function Pl(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Yi() {
    var e = ye.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : qp(e.type));
  }
  function Yn(e, t) {
    var a = ye.p;
    try {
      return ye.p = e, t();
    } finally {
      ye.p = a;
    }
  }
  var xt = Math.random().toString(36).slice(2), mt = "__reactFiber$" + xt, zt = "__reactProps$" + xt, oa = "__reactContainer$" + xt, gr = "__reactEvents$" + xt, hr = "__reactListeners$" + xt, an = "__reactHandles$" + xt, Da = "__reactResources$" + xt, Xi = "__reactMarker$" + xt, pr = "__reactLoad$" + xt;
  function vr(e) {
    delete e[mt], delete e[zt], delete e[hr], delete e[an];
  }
  function cl(e) {
    var t;
    if (t = e[mt]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[oa] || a[mt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = _p(e); e !== null; ) {
            if (a = e[mt]) return a;
            e = _p(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Vl(e) {
    if (e = e[mt] || e[oa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Fi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Gl(e) {
    var t = e[Da];
    return t || (t = e[Da] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function kt(e) {
    e[Xi] = !0;
  }
  function Bd(e) {
    e[pr] = void 0;
  }
  var Hd = /* @__PURE__ */ new Set(), Id = {};
  function fl(e, t) {
    Yl(e, t), Yl(e + "Capture", t);
  }
  function Yl(e, t) {
    for (Id[e] = t, e = 0; e < t.length; e++)
      Hd.add(t[e]);
  }
  var X0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), qd = {}, Pd = {};
  function F0(e) {
    return Ll.call(Pd, e) ? !0 : Ll.call(qd, e) ? !1 : X0.test(e) ? Pd[e] = !0 : (qd[e] = !0, !1);
  }
  var Pe = !1;
  function Vd() {
    var e = Pe;
    return Pe = !1, e;
  }
  function yr(e, t, a) {
    if (F0(t))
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
  function ra(e, t, a, l) {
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
  function Gd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function K0(e, t, a) {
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
        set: function(v) {
          a = "" + v, u.call(this, v);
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
  function pu(e) {
    if (!e._valueTracker) {
      var t = Gd(e) ? "checked" : "value";
      e._valueTracker = K0(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Yd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Gd(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  var Q0 = /[\n"\\]/g;
  function _n(e) {
    return e.replace(
      Q0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function vu(e, t, a, l, s, u, v, S) {
    e.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.type = v : e.removeAttribute("type"), t != null ? v === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + dn(t)) : e.value !== "" + dn(t) && (e.value = "" + dn(t)) : v !== "submit" && v !== "reset" || e.removeAttribute("value"), t != null ? v === "number" && e.value == t ? yu(e, dn(e.value)) : yu(e, dn(t)) : a != null ? yu(e, dn(a)) : l != null && e.removeAttribute("value"), s == null && u != null && (e.defaultChecked = !!u), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), S != null && typeof S != "function" && typeof S != "symbol" && typeof S != "boolean" ? e.name = "" + dn(S) : e.removeAttribute("name");
  }
  function Xd(e, t, a, l, s, u, v, S) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        pu(e);
        return;
      }
      a = a != null ? "" + dn(a) : "", t = t != null ? "" + dn(t) : a, S || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = S ? e.checked : !!l, e.defaultChecked = !!l, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (e.name = v), pu(e);
  }
  function yu(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Xl(e, t, a, l) {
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
  function Fd(e, t, a) {
    if (t != null && (t = "" + dn(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + dn(a) : "";
  }
  function Kd(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(r(92));
        if (ve(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = dn(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), pu(e);
  }
  function Fl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Z0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Qd(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Z0.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Zd(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", Pe = !0);
      for (var s in t)
        l = t[s], t.hasOwnProperty(s) && a[s] !== l && (Qd(e, s, l), Pe = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Qd(e, u, t[u]);
  }
  function bu(e) {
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
  var J0 = /* @__PURE__ */ new Map([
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
  ]), W0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function xr(e) {
    return W0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Xn() {
  }
  var xu = null;
  function Su(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Kl = null, Ql = null;
  function Jd(e) {
    var t = Vl(e);
    if (t && (e = t.stateNode)) {
      var a = e[zt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (vu(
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
                var s = l[zt] || null;
                if (!s) throw Error(r(90));
                vu(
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
              l = a[t], l.form === e.form && Yd(l);
          }
          break e;
        case "textarea":
          Fd(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Xl(e, !!a.multiple, t, !1);
      }
    }
  }
  var _u = !1;
  function Wd(e, t, a) {
    if (_u) return e(t, a);
    _u = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (_u = !1, (Kl !== null || Ql !== null) && (xs(), Kl && (t = Kl, e = Ql, Ql = Kl = null, Jd(t), e)))
        for (t = 0; t < e.length; t++) Jd(e[t]);
    }
  }
  function Ki(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[zt] || null;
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
  var sa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Au = !1;
  if (sa)
    try {
      var Qi = {};
      Object.defineProperty(Qi, "passive", {
        get: function() {
          Au = !0;
        }
      }), window.addEventListener("test", Qi, Qi), window.removeEventListener("test", Qi, Qi);
    } catch {
      Au = !1;
    }
  var Oa = null, Cu = null, Sr = null;
  function em() {
    if (Sr) return Sr;
    var e, t = Cu, a = t.length, l, s = "value" in Oa ? Oa.value : Oa.textContent, u = s.length;
    for (e = 0; e < a && t[e] === s[e]; e++) ;
    var v = a - e;
    for (l = 1; l <= v && t[a - l] === s[u - l]; l++) ;
    return Sr = s.slice(e, 1 < l ? 1 - l : void 0);
  }
  function _r(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ar() {
    return !0;
  }
  function tm() {
    return !1;
  }
  function Qt(e) {
    function t(a, l, s, u, v) {
      this._reactName = a, this._targetInst = s, this.type = l, this.nativeEvent = u, this.target = v, this.currentTarget = null;
      for (var S in e)
        e.hasOwnProperty(S) && (a = e[S], this[S] = a ? a(u) : u[S]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ar : tm, this.isPropagationStopped = tm, this;
    }
    return z(t.prototype, {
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
  var wa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Cr = Qt(wa), Zi = z({}, wa, { view: 0, detail: 0 }), ey = Qt(Zi), Eu, Nu, Ji, Er = z({}, Zi, {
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
    getModifierState: Mu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ji && (Ji && e.type === "mousemove" ? (Eu = e.screenX - Ji.screenX, Nu = e.screenY - Ji.screenY) : Nu = Eu = 0, Ji = e), Eu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Nu;
    }
  }), nm = Qt(Er), ty = z({}, Er, { dataTransfer: 0 }), ny = Qt(ty), ay = z({}, Zi, { relatedTarget: 0 }), Tu = Qt(ay), ly = z({}, wa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), iy = Qt(ly), oy = z({}, wa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), ry = Qt(oy), sy = z({}, wa, { data: 0 }), am = Qt(sy), uy = {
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
  }, cy = {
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
  }, fy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function dy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = fy[e]) ? !!t[e] : !1;
  }
  function Mu() {
    return dy;
  }
  var my = z({}, Zi, {
    key: function(e) {
      if (e.key) {
        var t = uy[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = _r(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? cy[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Mu,
    charCode: function(e) {
      return e.type === "keypress" ? _r(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? _r(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), gy = Qt(my), hy = z({}, Er, {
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
  }), lm = Qt(hy), py = z({}, wa, { submitter: 0 }), vy = Qt(py), yy = z({}, Zi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Mu
  }), by = Qt(yy), xy = z({}, wa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Sy = Qt(xy), _y = z({}, Er, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ay = Qt(_y), Cy = z({}, wa, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Ey = Qt(Cy), Ny = [9, 13, 27, 32], ku = sa && "CompositionEvent" in window, Wi = null;
  sa && "documentMode" in document && (Wi = document.documentMode);
  var Ty = sa && "TextEvent" in window && !Wi, im = sa && (!ku || Wi && 8 < Wi && 11 >= Wi), om = " ", rm = !1;
  function sm(e, t) {
    switch (e) {
      case "keyup":
        return Ny.indexOf(t.keyCode) !== -1;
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
  function um(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Zl = !1;
  function My(e, t) {
    switch (e) {
      case "compositionend":
        return um(t);
      case "keypress":
        return t.which !== 32 ? null : (rm = !0, om);
      case "textInput":
        return e = t.data, e === om && rm ? null : e;
      default:
        return null;
    }
  }
  function ky(e, t) {
    if (Zl)
      return e === "compositionend" || !ku && sm(e, t) ? (e = em(), Sr = Cu = Oa = null, Zl = !1, e) : null;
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
        return im && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Dy = {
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
  function cm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Dy[e.type] : t === "textarea";
  }
  function fm(e, t, a, l) {
    Kl ? Ql ? Ql.push(l) : Ql = [l] : Kl = l, t = Ns(t, "onChange"), 0 < t.length && (a = new Cr(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var eo = null, to = null;
  function Oy(e) {
    Jh(e, 0);
  }
  function Nr(e) {
    var t = Fi(e);
    if (Yd(t)) return e;
  }
  function dm(e, t) {
    if (e === "change") return t;
  }
  var mm = !1;
  if (sa) {
    var Du;
    if (sa) {
      var Ou = "oninput" in document;
      if (!Ou) {
        var gm = document.createElement("div");
        gm.setAttribute("oninput", "return;"), Ou = typeof gm.oninput == "function";
      }
      Du = Ou;
    } else Du = !1;
    mm = Du && (!document.documentMode || 9 < document.documentMode);
  }
  function hm() {
    eo && (eo.detachEvent("onpropertychange", pm), to = eo = null);
  }
  function pm(e) {
    if (e.propertyName === "value" && Nr(to)) {
      var t = [];
      fm(
        t,
        to,
        e,
        Su(e)
      ), Wd(Oy, t);
    }
  }
  function wy(e, t, a) {
    e === "focusin" ? (hm(), eo = t, to = a, eo.attachEvent("onpropertychange", pm)) : e === "focusout" && hm();
  }
  function Ry(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Nr(to);
  }
  function jy(e, t) {
    if (e === "click") return Nr(t);
  }
  function Uy(e, t) {
    if (e === "input" || e === "change")
      return Nr(t);
  }
  function zy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mn = typeof Object.is == "function" ? Object.is : zy;
  function no(e, t) {
    if (mn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var s = a[l];
      if (!Ll.call(t, s) || !mn(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function wu(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function vm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ym(e, t) {
    var a = vm(e);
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
      a = vm(a);
    }
  }
  function bm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? bm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function xm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = wu(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = wu(e.document);
    }
    return t;
  }
  function Ru(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var $y = sa && "documentMode" in document && 11 >= document.documentMode, Jl = null, ju = null, ao = null, Uu = !1;
  function Sm(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Uu || Jl == null || Jl !== wu(l) || (l = Jl, "selectionStart" in l && Ru(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), ao && no(ao, l) || (ao = l, l = Ns(ju, "onSelect"), 0 < l.length && (t = new Cr(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = Jl)));
  }
  function dl(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var Wl = {
    animationend: dl("Animation", "AnimationEnd"),
    animationiteration: dl("Animation", "AnimationIteration"),
    animationstart: dl("Animation", "AnimationStart"),
    transitionrun: dl("Transition", "TransitionRun"),
    transitionstart: dl("Transition", "TransitionStart"),
    transitioncancel: dl("Transition", "TransitionCancel"),
    transitionend: dl("Transition", "TransitionEnd")
  }, zu = {}, _m = {};
  sa && (_m = document.createElement("div").style, "AnimationEvent" in window || (delete Wl.animationend.animation, delete Wl.animationiteration.animation, delete Wl.animationstart.animation), "TransitionEvent" in window || delete Wl.transitionend.transition);
  function ml(e) {
    if (zu[e]) return zu[e];
    if (!Wl[e]) return e;
    var t = Wl[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in _m)
        return zu[e] = t[a];
    return e;
  }
  var Am = ml("animationend"), Cm = ml("animationiteration"), Em = ml("animationstart"), Ly = ml("transitionrun"), By = ml("transitionstart"), Hy = ml("transitioncancel"), Nm = ml("transitionend"), Tm = /* @__PURE__ */ new Map(), $u = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  $u.push("scrollEnd");
  function jn(e, t) {
    Tm.set(e, t), fl(t, [e]);
  }
  var Iy = 0;
  function ua(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Ln.identifierPrefix;
    var a = Iy++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function Mm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, a = bi;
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
  function ca(e, t) {
    return e = Mm(e), t = Mm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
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
  }, An = [], ei = 0, Lu = 0;
  function Mr() {
    for (var e = ei, t = Lu = ei = 0; t < e; ) {
      var a = An[t];
      An[t++] = null;
      var l = An[t];
      An[t++] = null;
      var s = An[t];
      An[t++] = null;
      var u = An[t];
      if (An[t++] = null, l !== null && s !== null) {
        var v = l.pending;
        v === null ? s.next = s : (s.next = v.next, v.next = s), l.pending = s;
      }
      u !== 0 && km(a, s, u);
    }
  }
  function kr(e, t, a, l) {
    An[ei++] = e, An[ei++] = t, An[ei++] = a, An[ei++] = l, Lu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Bu(e, t, a, l) {
    return kr(e, t, a, l), Dr(e);
  }
  function gl(e, t) {
    return kr(e, null, null, t), Dr(e);
  }
  function km(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var s = !1, u = e.return; u !== null; )
      u.childLanes |= a, l = u.alternate, l !== null && (l.childLanes |= a), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (s = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, s && t !== null && (s = 31 - at(a), e = u.hiddenUpdates, l = e[s], l === null ? e[s] = [t] : l.push(t), t.lane = a | 536870912), u) : null;
  }
  function Dr(e) {
    if (50 < No)
      throw No = 0, bs = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ti = {};
  function qy(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ln(e, t, a, l) {
    return new qy(e, t, a, l);
  }
  function Hu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function fa(e, t) {
    var a = e.alternate;
    return a === null ? (a = ln(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Dm(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Or(e, t, a, l, s, u) {
    var v = 0;
    if (l = e, typeof l == "function") Hu(l) && (v = 1);
    else if (typeof l == "string")
      v = px(
        e,
        a,
        Mt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case w:
          return e = ln(31, a, t, s), e.elementType = w, e.lanes = u, e;
        case se:
          return hl(a.children, s, u, t);
        case ae:
          v = 8, s |= 24;
          break;
        case ce:
          return e = ln(12, a, t, s | 2), e.elementType = ce, e.lanes = u, e;
        case ee:
          return e = ln(13, a, t, s), e.elementType = ee, e.lanes = u, e;
        case W:
          return e = ln(19, a, t, s), e.elementType = W, e.lanes = u, e;
        case le:
        case N:
          return e = s | 32, e = ln(30, a, t, e), e.elementType = N, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case ne:
                v = 10;
                break e;
              case ge:
                v = 9;
                break e;
              case X:
                v = 11;
                break e;
              case re:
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
    return t = ln(v, a, t, s), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function hl(e, t, a, l) {
    return e = ln(7, e, l, t), e.lanes = a, e;
  }
  function Iu(e, t, a) {
    return e = ln(6, e, null, t), e.lanes = a, e;
  }
  function Om(e) {
    var t = ln(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function qu(e, t, a) {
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
  var wm = /* @__PURE__ */ new WeakMap();
  function Cn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = wm.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Pi(t)
      }, wm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Pi(t)
    };
  }
  var ni = [], ai = 0, wr = null, lo = 0, En = [], Nn = 0, Ra = null, Fn = 1, Kn = "";
  function da(e, t) {
    ni[ai++] = lo, ni[ai++] = wr, wr = e, lo = t;
  }
  function Rm(e, t, a) {
    En[Nn++] = Fn, En[Nn++] = Kn, En[Nn++] = Ra, Ra = e;
    var l = Fn;
    e = Kn;
    var s = 32 - at(l) - 1;
    l &= ~(1 << s), a += 1;
    var u = 32 - at(t) + s;
    if (30 < u) {
      var v = s - s % 5;
      u = (l & (1 << v) - 1).toString(32), l >>= v, s -= v, Fn = 1 << 32 - at(t) + s | a << s | l, Kn = u + e;
    } else
      Fn = 1 << u | a << s | l, Kn = e;
  }
  function Rr(e) {
    e.return !== null && (da(e, 1), Rm(e, 1, 0));
  }
  function Pu(e) {
    for (; e === wr; )
      wr = ni[--ai], ni[ai] = null, lo = ni[--ai], ni[ai] = null;
    for (; e === Ra; )
      Ra = En[--Nn], En[Nn] = null, Kn = En[--Nn], En[Nn] = null, Fn = En[--Nn], En[Nn] = null;
  }
  function jm(e, t) {
    En[Nn++] = Fn, En[Nn++] = Kn, En[Nn++] = Ra, Fn = t.id, Kn = t.overflow, Ra = e;
  }
  var Dt = null, lt = null, we = !1, ja = null, Tn = !1, Vu = Error(r(519));
  function Ua(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw io(Cn(t, e)), Vu;
  }
  function Um(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[mt] = e, t[zt] = l, a) {
      case "dialog":
        Ue("cancel", t), Ue("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ue("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Mo.length; a++)
          Ue(Mo[a], t);
        break;
      case "source":
        Ue("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ue("error", t), Ue("load", t);
        break;
      case "details":
        Ue("toggle", t);
        break;
      case "input":
        Ue("invalid", t), Xd(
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
        Ue("invalid", t);
        break;
      case "textarea":
        Ue("invalid", t), Kd(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || np(t.textContent, a) ? (l.popover != null && (Ue("beforetoggle", t), Ue("toggle", t)), l.onScroll != null && Ue("scroll", t), l.onScrollEnd != null && Ue("scrollend", t), l.onClick != null && (t.onclick = Xn), t = !0) : t = !1, t || Ua(e, !0);
  }
  function jr(e) {
    for (Dt = e.return; Dt; )
      switch (Dt.tag) {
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
          Dt = Dt.return;
      }
  }
  function li(e) {
    if (e !== Dt) return !1;
    if (!we) return jr(e), we = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Sf(e.type, e.memoizedProps)), a = !a), a && lt && Ua(e), jr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      lt = Sp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      lt = Sp(e);
    } else
      t === 27 ? (t = lt, Za(e.type) ? (e = Df, Df = null, lt = e) : lt = t) : lt = Dt ? kn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function pl() {
    lt = Dt = null, we = !1;
  }
  function Gu() {
    var e = ja;
    return e !== null && (sn === null ? sn = e : sn.push.apply(
      sn,
      e
    ), ja = null), e;
  }
  function io(e) {
    ja === null ? ja = [e] : ja.push(e);
  }
  var Yu = rt(null), vl = null, ma = null;
  function za(e, t, a) {
    Me(Yu, t._currentValue), t._currentValue = a;
  }
  function ga(e) {
    e._currentValue = Yu.current, Ye(Yu);
  }
  function Ur(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Xu(e, t, a, l) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var u = s.dependencies;
      if (u !== null) {
        var v = s.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var S = u;
          u = s;
          for (var M = 0; M < t.length; M++)
            if (S.context === t[M]) {
              u.lanes |= a, S = u.alternate, S !== null && (S.lanes |= a), Ur(
                u.return,
                a,
                e
              ), l || (v = null);
              break e;
            }
          u = S.next;
        }
      } else if (s.tag === 18) {
        if (v = s.return, v === null) throw Error(r(341));
        v.lanes |= a, u = v.alternate, u !== null && (u.lanes |= a), Ur(v, a, e), v = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= a, v = s.alternate, v !== null && (v.lanes |= a), Ur(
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
  function yl(e, t, a, l) {
    e = null;
    for (var s = t, u = !1; s !== null; ) {
      if (!u) {
        if ((s.flags & 524288) !== 0) u = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var v = s.alternate;
        if (v === null) throw Error(r(387));
        if (v = v.memoizedProps, v !== null) {
          var S = s.type;
          mn(s.pendingProps.value, v.value) || (e !== null ? e.push(S) : e = [S]);
        }
      } else if (s === jt.current) {
        if (v = s.alternate, v === null) throw Error(r(387));
        v.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(ki) : e = [ki]);
      }
      s = s.return;
    }
    return e !== null && Xu(
      t,
      e,
      a,
      l
    ), t.flags |= 262144, e !== null;
  }
  function zr(e) {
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
  function bl(e) {
    vl = e, ma = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function $t(e) {
    return zm(vl, e);
  }
  function $r(e, t) {
    return vl === null && bl(e), zm(e, t);
  }
  function zm(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, ma === null) {
      if (e === null) throw Error(r(308));
      ma = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ma = ma.next = t;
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
  }, Vy = n.unstable_scheduleCallback, Gy = n.unstable_NormalPriority, St = {
    $$typeof: ne,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Fu() {
    return {
      controller: new Py(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function oo(e) {
    e.refCount--, e.refCount === 0 && Vy(Gy, function() {
      e.controller.abort();
    });
  }
  function $m(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var ro = null;
  function Yy(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var so = null, Ku = 0, xl = 0, ii = null;
  function Xy(e, t) {
    if (so === null) {
      var a = so = [];
      Ku = 0, xl = df(), ii = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Ku++, t.then(Lm, Lm), t;
  }
  function Lm() {
    if (--Ku === 0 && (ro = null, so !== null)) {
      ii !== null && (ii.status = "fulfilled");
      var e = so;
      so = null, xl = 0, ii = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Fy(e, t) {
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
  var Bm = ue.S;
  ue.S = function(e, t) {
    if (Oh = Yt(), typeof t == "object" && t !== null && typeof t.then == "function" && Xy(e, t), ro !== null)
      for (var a = Ai; a !== null; )
        $m(a, ro), a = a.next;
    if (a = e.types, a !== null) {
      for (var l = Ai; l !== null; )
        $m(l, a), l = l.next;
      if (xl !== 0) {
        l = ro, l === null && (l = ro = []);
        for (var s = 0; s < a.length; s++) {
          var u = a[s];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Bm !== null && Bm(e, t);
  };
  var Sl = rt(null);
  function Qu() {
    var e = Sl.current;
    return e !== null ? e : tt.pooledCache;
  }
  function Lr(e, t) {
    t === null ? Me(Sl, Sl.current) : Me(Sl, t.pool);
  }
  function Hm() {
    var e = Qu();
    return e === null ? null : { parent: St._currentValue, pool: e };
  }
  var oi = Error(r(460)), Zu = Error(r(474)), Br = Error(r(542)), Hr = { then: function() {
  } };
  function Im(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function qm(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Xn, Xn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Vm(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Xn, Xn);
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
            throw e = t.reason, Vm(e), e;
        }
        throw Al = t, oi;
    }
  }
  function _l(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Al = a, oi) : a;
    }
  }
  var Al = null;
  function Pm() {
    if (Al === null) throw Error(r(459));
    var e = Al;
    return Al = null, e;
  }
  function Vm(e) {
    if (e === oi || e === Br)
      throw Error(r(483));
  }
  var ri = null, uo = 0;
  function Ir(e) {
    var t = uo;
    return uo += 1, ri === null && (ri = []), qm(ri, e, t);
  }
  function $a(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function qr(e, t) {
    throw t.$$typeof === Y ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Gm(e) {
    function t(B, R) {
      if (e) {
        var q = B.deletions;
        q === null ? (B.deletions = [R], B.flags |= 16) : q.push(R);
      }
    }
    function a(B, R) {
      if (!e) return null;
      for (; R !== null; )
        t(B, R), R = R.sibling;
      return null;
    }
    function l(B) {
      for (var R = /* @__PURE__ */ new Map(); B !== null; )
        B.key === null ? R.set(B.index, B) : R.set(B.key, B), B = B.sibling;
      return R;
    }
    function s(B, R) {
      return B = fa(B, R), B.index = 0, B.sibling = null, B;
    }
    function u(B, R, q) {
      return B.index = q, e ? (q = B.alternate, q !== null ? (q = q.index, q < R ? (B.flags |= 2, R) : q) : (B.flags |= 134217730, R)) : (B.flags |= 1048576, R);
    }
    function v(B) {
      return e && B.alternate === null && (B.flags |= 134217730), B;
    }
    function S(B, R, q, Z) {
      return R === null || R.tag !== 6 ? (R = Iu(q, B.mode, Z), R.return = B, R) : (R = s(R, q), R.return = B, R);
    }
    function M(B, R, q, Z) {
      var pe = q.type;
      return pe === se ? (B = G(
        B,
        R,
        q.props.children,
        Z,
        q.key
      ), $a(B, q), B) : R !== null && (R.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === V && _l(pe) === R.type) ? (R = s(R, q.props), $a(R, q), R.return = B, R) : (R = Or(
        q.type,
        q.key,
        q.props,
        null,
        B.mode,
        Z
      ), $a(R, q), R.return = B, R);
    }
    function H(B, R, q, Z) {
      return R === null || R.tag !== 4 || R.stateNode.containerInfo !== q.containerInfo || R.stateNode.implementation !== q.implementation ? (R = qu(q, B.mode, Z), R.return = B, R) : (R = s(R, q.children || []), R.return = B, R);
    }
    function G(B, R, q, Z, pe) {
      return R === null || R.tag !== 7 ? (R = hl(
        q,
        B.mode,
        Z,
        pe
      ), R.return = B, R) : (R = s(R, q), R.return = B, R);
    }
    function J(B, R, q) {
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return R = Iu(
          "" + R,
          B.mode,
          q
        ), R.return = B, R;
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case oe:
            return q = Or(
              R.type,
              R.key,
              R.props,
              null,
              B.mode,
              q
            ), $a(q, R), q.return = B, q;
          case te:
            return R = qu(
              R,
              B.mode,
              q
            ), R.return = B, R;
          case V:
            return R = _l(R), J(B, R, q);
        }
        if (ve(R) || fe(R))
          return R = hl(
            R,
            B.mode,
            q,
            null
          ), R.return = B, R;
        if (typeof R.then == "function")
          return J(B, Ir(R), q);
        if (R.$$typeof === ne)
          return J(
            B,
            $r(B, R),
            q
          );
        qr(B, R);
      }
      return null;
    }
    function $(B, R, q, Z) {
      var pe = R !== null ? R.key : null;
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint")
        return pe !== null ? null : S(B, R, "" + q, Z);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case oe:
            return q.key === pe ? M(B, R, q, Z) : null;
          case te:
            return q.key === pe ? H(B, R, q, Z) : null;
          case V:
            return q = _l(q), $(B, R, q, Z);
        }
        if (ve(q) || fe(q))
          return pe !== null ? null : G(B, R, q, Z, null);
        if (typeof q.then == "function")
          return $(
            B,
            R,
            Ir(q),
            Z
          );
        if (q.$$typeof === ne)
          return $(
            B,
            R,
            $r(B, q),
            Z
          );
        qr(B, q);
      }
      return null;
    }
    function P(B, R, q, Z, pe) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number" || typeof Z == "bigint")
        return B = B.get(q) || null, S(R, B, "" + Z, pe);
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case oe:
            return B = B.get(
              Z.key === null ? q : Z.key
            ) || null, M(R, B, Z, pe);
          case te:
            return B = B.get(
              Z.key === null ? q : Z.key
            ) || null, H(R, B, Z, pe);
          case V:
            return Z = _l(Z), P(
              B,
              R,
              q,
              Z,
              pe
            );
        }
        if (ve(Z) || fe(Z))
          return B = B.get(q) || null, G(R, B, Z, pe, null);
        if (typeof Z.then == "function")
          return P(
            B,
            R,
            q,
            Ir(Z),
            pe
          );
        if (Z.$$typeof === ne)
          return P(
            B,
            R,
            q,
            $r(R, Z),
            pe
          );
        qr(R, Z);
      }
      return null;
    }
    function me(B, R, q, Z) {
      for (var pe = null, Le = null, Se = R, Ce = R = 0, Ct = null; Se !== null && Ce < q.length; Ce++) {
        Se.index > Ce ? (Ct = Se, Se = null) : Ct = Se.sibling;
        var He = $(
          B,
          Se,
          q[Ce],
          Z
        );
        if (He === null) {
          Se === null && (Se = Ct);
          break;
        }
        e && Se && He.alternate === null && t(B, Se), R = u(He, R, Ce), Le === null ? pe = He : Le.sibling = He, Le = He, Se = Ct;
      }
      if (Ce === q.length)
        return a(B, Se), we && da(B, Ce), pe;
      if (Se === null) {
        for (; Ce < q.length; Ce++)
          Se = J(B, q[Ce], Z), Se !== null && (R = u(
            Se,
            R,
            Ce
          ), Le === null ? pe = Se : Le.sibling = Se, Le = Se);
        return we && da(B, Ce), pe;
      }
      for (Se = l(Se); Ce < q.length; Ce++)
        Ct = P(
          Se,
          B,
          Ce,
          q[Ce],
          Z
        ), Ct !== null && (e && (He = Ct.alternate, He !== null && Se.delete(He.key === null ? Ce : He.key)), R = u(
          Ct,
          R,
          Ce
        ), Le === null ? pe = Ct : Le.sibling = Ct, Le = Ct);
      return e && Se.forEach(function(nl) {
        return t(B, nl);
      }), we && da(B, Ce), pe;
    }
    function xe(B, R, q, Z) {
      if (q == null) throw Error(r(151));
      for (var pe = null, Le = null, Se = R, Ce = R = 0, Ct = null, He = q.next(); Se !== null && !He.done; Ce++, He = q.next()) {
        Se.index > Ce ? (Ct = Se, Se = null) : Ct = Se.sibling;
        var nl = $(B, Se, He.value, Z);
        if (nl === null) {
          Se === null && (Se = Ct);
          break;
        }
        e && Se && nl.alternate === null && t(B, Se), R = u(nl, R, Ce), Le === null ? pe = nl : Le.sibling = nl, Le = nl, Se = Ct;
      }
      if (He.done)
        return a(B, Se), we && da(B, Ce), pe;
      if (Se === null) {
        for (; !He.done; Ce++, He = q.next())
          He = J(B, He.value, Z), He !== null && (R = u(He, R, Ce), Le === null ? pe = He : Le.sibling = He, Le = He);
        return we && da(B, Ce), pe;
      }
      for (Se = l(Se); !He.done; Ce++, He = q.next())
        He = P(Se, B, Ce, He.value, Z), He !== null && (e && (Ct = He.alternate, Ct !== null && Se.delete(
          Ct.key === null ? Ce : Ct.key
        )), R = u(He, R, Ce), Le === null ? pe = He : Le.sibling = He, Le = He);
      return e && Se.forEach(function(Mx) {
        return t(B, Mx);
      }), we && da(B, Ce), pe;
    }
    function De(B, R, q, Z) {
      if (typeof q == "object" && q !== null && q.type === se && q.key === null && q.props.ref === void 0 && (q = q.props.children), typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case oe:
            e: {
              for (var pe = q.key; R !== null; ) {
                if (R.key === pe) {
                  if (pe = q.type, pe === se) {
                    if (R.tag === 7) {
                      a(
                        B,
                        R.sibling
                      ), Z = s(
                        R,
                        q.props.children
                      ), $a(Z, q), Z.return = B, B = Z;
                      break e;
                    }
                  } else if (R.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === V && _l(pe) === R.type) {
                    a(
                      B,
                      R.sibling
                    ), Z = s(R, q.props), $a(Z, q), Z.return = B, B = Z;
                    break e;
                  }
                  a(B, R);
                  break;
                } else t(B, R);
                R = R.sibling;
              }
              q.type === se ? (Z = hl(
                q.props.children,
                B.mode,
                Z,
                q.key
              ), $a(Z, q), Z.return = B, B = Z) : (Z = Or(
                q.type,
                q.key,
                q.props,
                null,
                B.mode,
                Z
              ), $a(Z, q), Z.return = B, B = Z);
            }
            return v(B);
          case te:
            e: {
              for (pe = q.key; R !== null; ) {
                if (R.key === pe)
                  if (R.tag === 4 && R.stateNode.containerInfo === q.containerInfo && R.stateNode.implementation === q.implementation) {
                    a(
                      B,
                      R.sibling
                    ), Z = s(R, q.children || []), Z.return = B, B = Z;
                    break e;
                  } else {
                    a(B, R);
                    break;
                  }
                else t(B, R);
                R = R.sibling;
              }
              Z = qu(q, B.mode, Z), Z.return = B, B = Z;
            }
            return v(B);
          case V:
            return q = _l(q), De(
              B,
              R,
              q,
              Z
            );
        }
        if (ve(q))
          return me(
            B,
            R,
            q,
            Z
          );
        if (fe(q)) {
          if (pe = fe(q), typeof pe != "function") throw Error(r(150));
          return q = pe.call(q), xe(
            B,
            R,
            q,
            Z
          );
        }
        if (typeof q.then == "function")
          return De(
            B,
            R,
            Ir(q),
            Z
          );
        if (q.$$typeof === ne)
          return De(
            B,
            R,
            $r(B, q),
            Z
          );
        qr(B, q);
      }
      return typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint" ? (q = "" + q, R !== null && R.tag === 6 ? (a(B, R.sibling), Z = s(R, q), Z.return = B, B = Z) : (a(B, R), Z = Iu(q, B.mode, Z), Z.return = B, B = Z), v(B)) : a(B, R);
    }
    return function(B, R, q, Z) {
      try {
        uo = 0;
        var pe = De(
          B,
          R,
          q,
          Z
        );
        return ri = null, pe;
      } catch (Se) {
        if (Se === oi || Se === Br) throw Se;
        var Le = ln(29, Se, null, B.mode);
        return Le.lanes = Z, Le.return = B, Le;
      } finally {
      }
    };
  }
  var Cl = Gm(!0), Ym = Gm(!1), La = !1;
  function Ju(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Wu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ba(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ha(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Ge & 2) !== 0) {
      var s = l.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), l.pending = t, t = Dr(e), km(e, null, a), t;
    }
    return kr(e, l, t, a), Dr(e);
  }
  function co(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, ql(e, a);
    }
  }
  function ec(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var s = null, u = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var v = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          u === null ? s = u = v : u = u.next = v, a = a.next;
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
  var tc = !1;
  function fo() {
    if (tc) {
      var e = ii;
      if (e !== null) throw e;
    }
  }
  function mo(e, t, a, l) {
    tc = !1;
    var s = e.updateQueue;
    La = !1;
    var u = s.firstBaseUpdate, v = s.lastBaseUpdate, S = s.shared.pending;
    if (S !== null) {
      s.shared.pending = null;
      var M = S, H = M.next;
      M.next = null, v === null ? u = H : v.next = H, v = M;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, S = G.lastBaseUpdate, S !== v && (S === null ? G.firstBaseUpdate = H : S.next = H, G.lastBaseUpdate = M));
    }
    if (u !== null) {
      var J = s.baseState;
      v = 0, G = H = M = null, S = u;
      do {
        var $ = S.lane & -536870913, P = $ !== S.lane;
        if (P ? ($e & $) === $ : (l & $) === $) {
          $ !== 0 && $ === xl && (tc = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: S.tag,
            payload: S.payload,
            callback: null,
            next: null
          });
          e: {
            var me = e, xe = S;
            $ = t;
            var De = a;
            switch (xe.tag) {
              case 1:
                if (me = xe.payload, typeof me == "function") {
                  J = me.call(De, J, $);
                  break e;
                }
                J = me;
                break e;
              case 3:
                me.flags = me.flags & -65537 | 128;
              case 0:
                if (me = xe.payload, $ = typeof me == "function" ? me.call(De, J, $) : me, $ == null) break e;
                J = z({}, J, $);
                break e;
              case 2:
                La = !0;
            }
          }
          $ = S.callback, $ !== null && (e.flags |= 64, P && (e.flags |= 8192), P = s.callbacks, P === null ? s.callbacks = [$] : P.push($));
        } else
          P = {
            lane: $,
            tag: S.tag,
            payload: S.payload,
            callback: S.callback,
            next: null
          }, G === null ? (H = G = P, M = J) : G = G.next = P, v |= $;
        if (S = S.next, S === null) {
          if (S = s.shared.pending, S === null)
            break;
          P = S, S = P.next, P.next = null, s.lastBaseUpdate = P, s.shared.pending = null;
        }
      } while (!0);
      G === null && (M = J), s.baseState = M, s.firstBaseUpdate = H, s.lastBaseUpdate = G, u === null && (s.shared.lanes = 0), Xa |= v, e.lanes = v, e.memoizedState = J;
    }
  }
  function Xm(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Fm(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Xm(a[e], t);
  }
  var Ia = rt(null), Pr = rt(0);
  function Km(e, t) {
    e = ba, Me(Pr, e), Me(Ia, t), ba = e | t.baseLanes;
  }
  function nc() {
    Me(Pr, ba), Me(Ia, Ia.current);
  }
  function ac() {
    ba = Pr.current, Ye(Ia), Ye(Pr);
  }
  var Lt = rt(null), Ft = null;
  function qa(e) {
    var t = e.alternate;
    Me(Bt, Bt.current & 1), Me(Lt, e), Ft === null && (t === null || Ia.current !== null || t.memoizedState !== null) && (Ft = e);
  }
  function lc(e) {
    Me(Bt, Bt.current), Me(Lt, e), Ft === null && (Ft = e);
  }
  function Qm(e) {
    e.tag === 22 ? (Me(Bt, Bt.current), Me(Lt, e), Ft === null && (Ft = e)) : Pa();
  }
  function Pa() {
    Me(Bt, Bt.current), Me(Lt, Lt.current);
  }
  function gn(e) {
    Ye(Lt), Ft === e && (Ft = null), Ye(Bt);
  }
  var Bt = rt(0);
  function go(e, t) {
    Me(Lt, Lt.current), Me(Bt, t);
  }
  function ic(e) {
    Ye(Bt), Ye(Lt), Ft === e && (Ft = null);
  }
  function Vr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Mf(a) || kf(a)))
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
  var ha = 0, ke = null, Je = null, _t = null, Gr = !1, si = !1, El = !1, Yr = 0, ho = 0, ui = null, Ky = 0;
  function gt() {
    throw Error(r(321));
  }
  function oc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!mn(e[a], t[a])) return !1;
    return !0;
  }
  function rc(e, t, a, l, s, u) {
    return ha = u, ke = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ue.H = e === null || e.memoizedState === null ? Rg : jg, El = !1, u = a(l, s), El = !1, si && (u = Jm(
      t,
      a,
      l,
      s
    )), Zm(e), u;
  }
  function Zm(e) {
    ue.H = Wr;
    var t = Je !== null && Je.next !== null;
    if (ha = 0, _t = Je = ke = null, Gr = !1, ho = 0, ui = null, t) throw Error(r(300));
    e === null || At || (e = e.dependencies, e !== null && zr(e) && (At = !0));
  }
  function Jm(e, t, a, l) {
    ke = e;
    var s = 0;
    do {
      if (si && (ui = null), ho = 0, si = !1, 25 <= s) throw Error(r(301));
      if (s += 1, _t = Je = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      ue.H = ab, u = t(a, l);
    } while (si);
    return u;
  }
  function Qy() {
    var e = ue.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? po(t) : t, e = e.useState()[0], (Je !== null ? Je.memoizedState : null) !== e && (ke.flags |= 1024), t;
  }
  function sc() {
    var e = Yr !== 0;
    return Yr = 0, e;
  }
  function uc(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function cc(e) {
    if (Gr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Gr = !1;
    }
    ha = 0, _t = Je = ke = null, si = !1, ho = Yr = 0, ui = null;
  }
  function Zt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return _t === null ? ke.memoizedState = _t = e : _t = _t.next = e, _t;
  }
  function vt() {
    if (Je === null) {
      var e = ke.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Je.next;
    var t = _t === null ? ke.memoizedState : _t.next;
    if (t !== null)
      _t = t, Je = e;
    else {
      if (e === null)
        throw ke.alternate === null ? Error(r(467)) : Error(r(310));
      Je = e, e = {
        memoizedState: Je.memoizedState,
        baseState: Je.baseState,
        baseQueue: Je.baseQueue,
        queue: Je.queue,
        next: null
      }, _t === null ? ke.memoizedState = _t = e : _t = _t.next = e;
    }
    return _t;
  }
  function Xr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function po(e) {
    var t = ho;
    return ho += 1, ui === null && (ui = []), e = qm(ui, e, t), t = ke, (_t === null ? t.memoizedState : _t.next) === null && (t = t.alternate, ue.H = t === null || t.memoizedState === null ? Rg : jg), e;
  }
  function Fr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return po(e);
      if (e.$$typeof === I) return;
      if (e.$$typeof === ne) return $t(e);
    }
    throw Error(r(438, String(e)));
  }
  function fc(e) {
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
  function pa(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Kr(e) {
    var t = vt();
    return dc(t, Je, e);
  }
  function dc(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = a;
    var s = e.baseQueue, u = l.pending;
    if (u !== null) {
      if (s !== null) {
        var v = s.next;
        s.next = u.next, u.next = v;
      }
      t.baseQueue = s = u, l.pending = null;
    }
    if (u = e.baseState, s === null) e.memoizedState = u;
    else {
      t = s.next;
      var S = v = null, M = null, H = t, G = !1;
      do {
        var J = H.lane & -536870913;
        if (J !== H.lane ? ($e & J) === J : (ha & J) === J) {
          var $ = H.revertLane;
          if ($ === 0)
            M !== null && (M = M.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), J === xl && (G = !0);
          else if ((ha & $) === $) {
            H = H.next, $ === xl && (G = !0);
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
            }, M === null ? (S = M = J, v = u) : M = M.next = J, ke.lanes |= $, Xa |= $;
          J = H.action, El && a(u, J), u = H.hasEagerState ? H.eagerState : a(u, J);
        } else
          $ = {
            lane: J,
            revertLane: H.revertLane,
            gesture: H.gesture,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, M === null ? (S = M = $, v = u) : M = M.next = $, ke.lanes |= J, Xa |= J;
        H = H.next;
      } while (H !== null && H !== t);
      if (M === null ? v = u : M.next = S, !mn(u, e.memoizedState) && (At = !0, G && (a = ii, a !== null)))
        throw a;
      e.memoizedState = u, e.baseState = v, e.baseQueue = M, l.lastRenderedState = u;
    }
    return s === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function mc(e) {
    var t = vt(), a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, s = a.pending, u = t.memoizedState;
    if (s !== null) {
      a.pending = null;
      var v = s = s.next;
      do
        u = e(u, v.action), v = v.next;
      while (v !== s);
      mn(u, t.memoizedState) || (At = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), a.lastRenderedState = u;
    }
    return [u, l];
  }
  function Wm(e, t, a) {
    var l = ke, s = vt(), u = we;
    if (u) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var v = !mn(
      (Je || s).memoizedState,
      a
    );
    if (v && (s.memoizedState = a, At = !0), s = s.queue, pc(ng.bind(null, l, s, e), [
      e
    ]), e = s.getSnapshot !== t || v || _t !== null && (_t.memoizedState.tag & 1) !== 0, ci(
      e ? 9 : 8,
      { destroy: void 0 },
      tg.bind(null, l, s, a, t),
      null
    ), e) {
      if (l.flags |= 2048, tt === null) throw Error(r(349));
      u || (ha & 127) !== 0 || eg(l, t, a);
    }
    return a;
  }
  function eg(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = ke.updateQueue, t === null ? (t = Xr(), ke.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function tg(e, t, a, l) {
    t.value = a, t.getSnapshot = l, ag(t) && lg(e);
  }
  function ng(e, t, a) {
    return a(function() {
      ag(t) && lg(e);
    });
  }
  function ag(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !mn(e, a);
    } catch {
      return !0;
    }
  }
  function lg(e) {
    var t = gl(e, 2);
    t !== null && un(t, e, 2);
  }
  function gc(e) {
    var t = Zt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), El) {
        Rn(!0);
        try {
          a();
        } finally {
          Rn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pa,
      lastRenderedState: e
    }, t;
  }
  function ig(e, t, a, l) {
    return e.baseState = a, dc(
      e,
      Je,
      typeof l == "function" ? l : pa
    );
  }
  function Zy(e, t, a, l, s) {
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
        then: function(v) {
          u.listeners.push(v);
        }
      };
      ue.T !== null ? a(!0) : u.isTransition = !1, l(u), a = t.pending, a === null ? (u.next = t.pending = u, og(t, u)) : (u.next = a.next, t.pending = a.next = u);
    }
  }
  function og(e, t) {
    var a = t.action, l = t.payload, s = e.state;
    if (t.isTransition) {
      var u = ue.T, v = {};
      v.types = u !== null ? u.types : null, ue.T = v;
      try {
        var S = a(s, l), M = ue.S;
        M !== null && M(v, S), rg(e, t, S);
      } catch (H) {
        hc(e, t, H);
      } finally {
        u !== null && v.types !== null && (u.types = v.types), ue.T = u;
      }
    } else
      try {
        u = a(s, l), rg(e, t, u);
      } catch (H) {
        hc(e, t, H);
      }
  }
  function rg(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        sg(e, t, l);
      },
      function(l) {
        return hc(e, t, l);
      }
    ) : sg(e, t, a);
  }
  function sg(e, t, a) {
    t.status = "fulfilled", t.value = a, ug(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, og(e, a)));
  }
  function hc(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, ug(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function ug(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function cg(e, t) {
    return t;
  }
  function fg(e, t) {
    if (we) {
      var a = tt.formState;
      if (a !== null) {
        e: {
          var l = ke;
          if (we) {
            if (lt) {
              t: {
                for (var s = lt, u = Tn; s.nodeType !== 8; ) {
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
                lt = kn(
                  s.nextSibling
                ), l = s.data === "F!";
                break e;
              }
            }
            Ua(l);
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
      lastRenderedReducer: cg,
      lastRenderedState: t
    }, a.queue = l, a = Dg.bind(
      null,
      ke,
      l
    ), l.dispatch = a, l = gc(!1), u = Sc.bind(
      null,
      ke,
      !1,
      l.queue
    ), l = Zt(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = s, a = Zy.bind(
      null,
      ke,
      s,
      u,
      a
    ), s.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function dg(e) {
    var t = vt();
    return mg(t, Je, e);
  }
  function mg(e, t, a) {
    if (t = dc(
      e,
      t,
      cg
    )[0], e = Kr(pa)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = po(t);
      } catch (v) {
        throw v === oi ? Br : v;
      }
    else l = t;
    t = vt();
    var s = t.queue, u = s.dispatch;
    return a !== t.memoizedState && (ke.flags |= 2048, ci(
      9,
      { destroy: void 0 },
      Jy.bind(null, s, a),
      null
    )), [l, u, e];
  }
  function Jy(e, t) {
    e.action = t;
  }
  function gg(e) {
    var t = vt(), a = Je;
    if (a !== null)
      return mg(t, a, e);
    vt(), t = t.memoizedState, a = vt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function ci(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = ke.updateQueue, t === null && (t = Xr(), ke.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function hg() {
    return vt().memoizedState;
  }
  function Qr(e, t, a, l) {
    var s = Zt();
    ke.flags |= e, s.memoizedState = ci(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function Zr(e, t, a, l) {
    var s = vt();
    l = l === void 0 ? null : l;
    var u = s.memoizedState.inst;
    Je !== null && l !== null && oc(l, Je.memoizedState.deps) ? s.memoizedState = ci(t, u, a, l) : (ke.flags |= e, s.memoizedState = ci(
      1 | t,
      u,
      a,
      l
    ));
  }
  function pg(e, t) {
    Qr(8390656, 8, e, t);
  }
  function pc(e, t) {
    Zr(2048, 8, e, t);
  }
  function Wy(e) {
    ke.flags |= 4;
    var t = ke.updateQueue;
    if (t === null)
      t = Xr(), ke.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function vg(e) {
    var t = vt().memoizedState;
    return Wy({ ref: t, nextImpl: e }), function() {
      if ((Ge & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function yg(e, t) {
    return Zr(4, 2, e, t);
  }
  function bg(e, t) {
    return Zr(4, 4, e, t);
  }
  function xg(e, t) {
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
  function Sg(e, t, a) {
    a = a != null ? a.concat([e]) : null, Zr(4, 4, xg.bind(null, t, e), a);
  }
  function vc() {
  }
  function _g(e, t) {
    var a = vt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && oc(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Ag(e, t) {
    var a = vt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && oc(t, l[1]))
      return l[0];
    if (l = e(), El) {
      Rn(!0);
      try {
        e();
      } finally {
        Rn(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function yc(e, t, a) {
    return a === void 0 || (ha & 1073741824) !== 0 && ($e & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Rh(), ke.lanes |= e, Xa |= e, a);
  }
  function Cg(e, t, a, l) {
    return mn(a, t) ? a : Ia.current !== null ? (e = yc(e, a, l), mn(e, t) || (At = !0), e) : (ha & 106) === 0 || (ha & 1073741824) !== 0 && ($e & 261930) === 0 ? (At = !0, e.memoizedState = a) : (e = Rh(), ke.lanes |= e, Xa |= e, t);
  }
  function Eg(e, t, a, l, s) {
    var u = ye.p;
    ye.p = u !== 0 && 8 > u ? u : 8;
    var v = ue.T, S = {};
    S.types = v !== null ? v.types : null, ue.T = S, Sc(e, !1, t, a);
    try {
      var M = s(), H = ue.S;
      if (H !== null && H(S, M), M !== null && typeof M == "object" && typeof M.then == "function") {
        var G = Fy(
          M,
          l
        );
        vo(
          e,
          t,
          G,
          yn(e)
        );
      } else
        vo(
          e,
          t,
          l,
          yn(e)
        );
    } catch (J) {
      vo(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: J },
        yn()
      );
    } finally {
      ye.p = u, v !== null && S.types !== null && (v.types = S.types), ue.T = v;
    }
  }
  function eb() {
  }
  function bc(e, t, a, l) {
    if (e.tag !== 5) throw Error(r(476));
    var s = Ng(e).queue;
    Eg(
      e,
      s,
      t,
      Ne,
      a === null ? eb : function() {
        return Tg(e), a(l);
      }
    );
  }
  function Ng(e) {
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
        lastRenderedReducer: pa,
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
        lastRenderedReducer: pa,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Tg(e) {
    var t = Ng(e);
    t.next === null && (t = e.alternate.memoizedState), vo(
      e,
      t.next.queue,
      {},
      yn()
    );
  }
  function xc() {
    return $t(ki);
  }
  function Mg() {
    return vt().memoizedState;
  }
  function kg() {
    return vt().memoizedState;
  }
  function tb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = yn();
          e = Ba(a);
          var l = Ha(t, e, a);
          l !== null && (un(l, t, a), co(l, t, a)), t = { cache: Fu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function nb(e, t, a) {
    var l = yn();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Jr(e) ? Og(t, a) : (a = Bu(e, t, a, l), a !== null && (un(a, e, l), wg(a, t, l)));
  }
  function Dg(e, t, a) {
    var l = yn();
    vo(e, t, a, l);
  }
  function vo(e, t, a, l) {
    var s = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Jr(e)) Og(t, s);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var v = t.lastRenderedState, S = u(v, a);
          if (s.hasEagerState = !0, s.eagerState = S, mn(S, v))
            return kr(e, t, s, 0), tt === null && Mr(), !1;
        } catch {
        } finally {
        }
      if (a = Bu(e, t, s, l), a !== null)
        return un(a, e, l), wg(a, t, l), !0;
    }
    return !1;
  }
  function Sc(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: df(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Jr(e)) {
      if (t) throw Error(r(479));
    } else
      t = Bu(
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
  function Og(e, t) {
    si = Gr = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function wg(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, ql(e, a);
    }
  }
  var Wr = {
    readContext: $t,
    use: Fr,
    useCallback: gt,
    useContext: gt,
    useEffect: gt,
    useImperativeHandle: gt,
    useLayoutEffect: gt,
    useInsertionEffect: gt,
    useMemo: gt,
    useReducer: gt,
    useRef: gt,
    useState: gt,
    useDebugValue: gt,
    useDeferredValue: gt,
    useTransition: gt,
    useSyncExternalStore: gt,
    useId: gt,
    useHostTransitionStatus: gt,
    useFormState: gt,
    useActionState: gt,
    useOptimistic: gt,
    useMemoCache: gt,
    useCacheRefresh: gt,
    useEffectEvent: gt
  }, Rg = {
    readContext: $t,
    use: Fr,
    useCallback: function(e, t) {
      return Zt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: $t,
    useEffect: pg,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Qr(
        4194308,
        4,
        xg.bind(null, t, e),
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
      if (El) {
        Rn(!0);
        try {
          e();
        } finally {
          Rn(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = Zt();
      if (a !== void 0) {
        var s = a(t);
        if (El) {
          Rn(!0);
          try {
            a(t);
          } finally {
            Rn(!1);
          }
        }
      } else s = t;
      return l.memoizedState = l.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, l.queue = e, e = e.dispatch = nb.bind(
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
      e = gc(e);
      var t = e.queue, a = Dg.bind(null, ke, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: vc,
    useDeferredValue: function(e, t) {
      var a = Zt();
      return yc(a, e, t);
    },
    useTransition: function() {
      var e = gc(!1);
      return e = Eg.bind(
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
        ($e & 127) !== 0 || eg(l, t, a);
      }
      s.memoizedState = a;
      var u = { value: a, getSnapshot: t };
      return s.queue = u, pg(ng.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, ci(
        9,
        { destroy: void 0 },
        tg.bind(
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
        var a = Kn, l = Fn;
        a = (l & ~(1 << 32 - at(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Yr++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Ky++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: xc,
    useFormState: fg,
    useActionState: fg,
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
      return t.queue = a, t = Sc.bind(
        null,
        ke,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: fc,
    useCacheRefresh: function() {
      return Zt().memoizedState = tb.bind(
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
  }, jg = {
    readContext: $t,
    use: Fr,
    useCallback: _g,
    useContext: $t,
    useEffect: pc,
    useImperativeHandle: Sg,
    useInsertionEffect: yg,
    useLayoutEffect: bg,
    useMemo: Ag,
    useReducer: Kr,
    useRef: hg,
    useState: function() {
      return Kr(pa);
    },
    useDebugValue: vc,
    useDeferredValue: function(e, t) {
      var a = vt();
      return Cg(
        a,
        Je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Kr(pa)[0], t = vt().memoizedState;
      return [
        typeof e == "boolean" ? e : po(e),
        t
      ];
    },
    useSyncExternalStore: Wm,
    useId: Mg,
    useHostTransitionStatus: xc,
    useFormState: dg,
    useActionState: dg,
    useOptimistic: function(e, t) {
      var a = vt();
      return ig(a, Je, e, t);
    },
    useMemoCache: fc,
    useCacheRefresh: kg,
    useEffectEvent: vg
  }, ab = {
    readContext: $t,
    use: Fr,
    useCallback: _g,
    useContext: $t,
    useEffect: pc,
    useImperativeHandle: Sg,
    useInsertionEffect: yg,
    useLayoutEffect: bg,
    useMemo: Ag,
    useReducer: mc,
    useRef: hg,
    useState: function() {
      return mc(pa);
    },
    useDebugValue: vc,
    useDeferredValue: function(e, t) {
      var a = vt();
      return Je === null ? yc(a, e, t) : Cg(
        a,
        Je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = mc(pa)[0], t = vt().memoizedState;
      return [
        typeof e == "boolean" ? e : po(e),
        t
      ];
    },
    useSyncExternalStore: Wm,
    useId: Mg,
    useHostTransitionStatus: xc,
    useFormState: gg,
    useActionState: gg,
    useOptimistic: function(e, t) {
      var a = vt();
      return Je !== null ? ig(a, Je, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: fc,
    useCacheRefresh: kg,
    useEffectEvent: vg
  };
  function _c(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : z({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var Ac = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = yn(), s = Ba(l);
      s.payload = t, a != null && (s.callback = a), t = Ha(e, s, l), t !== null && (un(t, e, l), co(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = yn(), s = Ba(l);
      s.tag = 1, s.payload = t, a != null && (s.callback = a), t = Ha(e, s, l), t !== null && (un(t, e, l), co(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = yn(), l = Ba(a);
      l.tag = 2, t != null && (l.callback = t), t = Ha(e, l, a), t !== null && (un(t, e, a), co(t, e, a));
    }
  };
  function Ug(e, t, a, l, s, u, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, v) : t.prototype && t.prototype.isPureReactComponent ? !no(a, l) || !no(s, u) : !0;
  }
  function zg(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && Ac.enqueueReplaceState(t, t.state, null);
  }
  function Nl(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = z({}, a));
      for (var s in e)
        a[s] === void 0 && (a[s] = e[s]);
    }
    return a;
  }
  function $g(e) {
    Tr(e);
  }
  function Lg(e) {
    console.error(e);
  }
  function Bg(e) {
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
  function Hg(e, t, a) {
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
  function Cc(e, t, a) {
    return a = Ba(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      es(e, t);
    }, a;
  }
  function Ig(e) {
    return e = Ba(e), e.tag = 3, e;
  }
  function qg(e, t, a, l) {
    var s = a.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = l.value;
      e.payload = function() {
        return s(u);
      }, e.callback = function() {
        Hg(t, a, l);
      };
    }
    var v = a.stateNode;
    v !== null && typeof v.componentDidCatch == "function" && (e.callback = function() {
      Hg(t, a, l), typeof s != "function" && (Fa === null ? Fa = /* @__PURE__ */ new Set([this]) : Fa.add(this));
      var S = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: S !== null ? S : ""
      });
    });
  }
  function lb(e, t, a, l, s) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && yl(
        t,
        a,
        s,
        !0
      ), a = Lt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return Ft === null ? Ss() : a.alternate === null && ht === 0 && (ht = 3), a.flags &= -257, a.flags |= 65536, a.lanes = s, l === Hr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), uf(e, l, s)), !1;
          case 22:
            return a.flags |= 65536, l === Hr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), uf(e, l, s)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return uf(e, l, s), Ss(), !1;
    }
    if (we)
      return t = Lt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, l !== Vu && (e = Error(r(422), { cause: l }), io(Cn(e, a)))) : (l !== Vu && (t = Error(r(423), {
        cause: l
      }), io(
        Cn(t, a)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, l = Cn(l, a), s = Cc(
        e.stateNode,
        l,
        s
      ), ec(e, s), ht !== 4 && (ht = 2)), !1;
    var u = Error(r(520), { cause: l });
    if (u = Cn(u, a), Eo === null ? Eo = [u] : Eo.push(u), ht !== 4 && (ht = 2), t === null) return !0;
    l = Cn(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = s & -s, a.lanes |= e, e = Cc(a.stateNode, l, e), ec(a, e), !1;
        case 1:
          if (t = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Fa === null || !Fa.has(u))))
            return a.flags |= 65536, s &= -s, a.lanes |= s, s = Ig(s), qg(
              s,
              e,
              a,
              l
            ), ec(a, s), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Ec = Error(r(461)), At = !1;
  function Tt(e, t, a, l) {
    t.child = e === null ? Ym(t, null, a, l) : Cl(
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
      var v = {};
      for (var S in l)
        S !== "ref" && (v[S] = l[S]);
    } else v = l;
    return bl(t), l = rc(
      e,
      t,
      a,
      v,
      u,
      s
    ), S = sc(), e !== null && !At ? (uc(e, t, s), va(e, t, s)) : (we && S && Rr(t), t.flags |= 1, Tt(e, t, l, s), t.child);
  }
  function Vg(e, t, a, l, s) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" && !Hu(u) && u.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = u, Gg(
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
    if (u = e.child, !Rc(e, s)) {
      var v = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : no, a(v, l) && e.ref === t.ref)
        return va(e, t, s);
    }
    return t.flags |= 1, e = fa(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Gg(e, t, a, l, s) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (no(u, l) && e.ref === t.ref)
        if (At = !1, t.pendingProps = l = u, Rc(e, s))
          (e.flags & 131072) !== 0 && (At = !0);
        else
          return t.lanes = e.lanes, va(e, t, s);
    }
    return Nc(
      e,
      t,
      a,
      l,
      s
    );
  }
  function Yg(e, t, a, l) {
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
        return Xg(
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
        ), u !== null ? Km(t, u) : nc(), Qm(t);
      else
        return l = t.lanes = 536870912, Xg(
          e,
          t,
          u !== null ? u.baseLanes | a : a,
          a,
          l
        );
    } else
      u !== null ? (Lr(t, u.cachePool), Km(t, u), Pa(), t.memoizedState = null) : (e !== null && Lr(t, null), nc(), Pa());
    return Tt(e, t, s, a), t.child;
  }
  function yo(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Xg(e, t, a, l, s) {
    var u = Qu();
    return u = u === null ? null : { parent: St._currentValue, pool: u }, t.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, e !== null && Lr(t, null), nc(), Qm(t), e !== null && yl(e, t, l, !0), t.childLanes = s, null;
  }
  function ts(e, t) {
    return t = ns(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Fg(e, t, a) {
    return Cl(t, e.child, null, a), e = ts(t, t.pendingProps), e.flags |= 2, gn(t), t.memoizedState = null, e;
  }
  function ib(e, t, a) {
    var l = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (we) {
        if (l.mode === "hidden")
          return e = ts(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, yo(null, e);
        if (lc(t), (e = lt) ? (e = xp(
          e,
          Tn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ra !== null ? { id: Fn, overflow: Kn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Om(e), a.return = t, t.child = a, Dt = t, lt = null)) : e = null, e === null) throw Ua(t);
        return t.lanes = 536870912, null;
      }
      return ts(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var v = u.dehydrated;
      if (lc(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = Fg(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (At || yl(e, t, a, !1), s = (a & e.childLanes) !== 0, At || s) {
        if (Ia.current === null) {
          if (l = tt, l !== null && (v = mr(l, a), v !== 0 && v !== u.retryLane))
            throw u.retryLane = v, gl(e, v), un(l, e, v), Ec;
          Ss();
        }
        t = Fg(
          e,
          t,
          a
        );
      } else
        e = u.treeContext, lt = kn(v.nextSibling), Dt = t, we = !0, ja = null, Tn = !1, e !== null && jm(t, e), t = ts(t, l), t.flags |= 134221824;
      return t;
    }
    return e = fa(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function fi(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Nc(e, t, a, l, s) {
    return bl(t), a = rc(
      e,
      t,
      a,
      l,
      void 0,
      s
    ), l = sc(), e !== null && !At ? (uc(e, t, s), va(e, t, s)) : (we && l && Rr(t), t.flags |= 1, Tt(e, t, a, s), t.child);
  }
  function Kg(e, t, a, l, s, u) {
    return bl(t), t.updateQueue = null, a = Jm(
      t,
      l,
      a,
      s
    ), Zm(e), l = sc(), e !== null && !At ? (uc(e, t, u), va(e, t, u)) : (we && l && Rr(t), t.flags |= 1, Tt(e, t, a, u), t.child);
  }
  function Qg(e, t, a, l, s) {
    if (bl(t), t.stateNode === null) {
      var u = ti, v = a.contextType;
      typeof v == "object" && v !== null && (u = $t(v)), u = new a(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ac, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, Ju(t), v = a.contextType, u.context = typeof v == "object" && v !== null ? $t(v) : ti, u.state = t.memoizedState, v = a.getDerivedStateFromProps, typeof v == "function" && (_c(
        t,
        a,
        v,
        l
      ), u.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (v = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), v !== u.state && Ac.enqueueReplaceState(u, u.state, null), mo(t, l, u, s), fo(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var S = t.memoizedProps, M = Nl(a, S);
      u.props = M;
      var H = u.context, G = a.contextType;
      v = ti, typeof G == "object" && G !== null && (v = $t(G));
      var J = a.getDerivedStateFromProps;
      G = typeof J == "function" || typeof u.getSnapshotBeforeUpdate == "function", S = t.pendingProps !== S, G || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (S || H !== v) && zg(
        t,
        u,
        l,
        v
      ), La = !1;
      var $ = t.memoizedState;
      u.state = $, mo(t, l, u, s), fo(), H = t.memoizedState, S || $ !== H || La ? (typeof J == "function" && (_c(
        t,
        a,
        J,
        l
      ), H = t.memoizedState), (M = La || Ug(
        t,
        a,
        M,
        l,
        $,
        H,
        v
      )) ? (G || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = H), u.props = l, u.state = H, u.context = v, l = M) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, Wu(e, t), v = t.memoizedProps, G = Nl(a, v), u.props = G, J = t.pendingProps, $ = u.context, H = a.contextType, M = ti, typeof H == "object" && H !== null && (M = $t(H)), S = a.getDerivedStateFromProps, (H = typeof S == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (v !== J || $ !== M) && zg(
        t,
        u,
        l,
        M
      ), La = !1, $ = t.memoizedState, u.state = $, mo(t, l, u, s), fo();
      var P = t.memoizedState;
      v !== J || $ !== P || La || e !== null && e.dependencies !== null && zr(e.dependencies) ? (typeof S == "function" && (_c(
        t,
        a,
        S,
        l
      ), P = t.memoizedState), (G = La || Ug(
        t,
        a,
        G,
        l,
        $,
        P,
        M
      ) || e !== null && e.dependencies !== null && zr(e.dependencies)) ? (H || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, P, M), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        P,
        M
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || v === e.memoizedProps && $ === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && $ === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = P), u.props = l, u.state = P, u.context = M, l = G) : (typeof u.componentDidUpdate != "function" || v === e.memoizedProps && $ === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && $ === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, fi(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = Cl(
      t,
      e.child,
      null,
      s
    ), t.child = Cl(
      t,
      null,
      a,
      s
    )) : Tt(e, t, a, s), t.memoizedState = u.state, e = t.child) : e = va(
      e,
      t,
      s
    ), e;
  }
  function Zg(e, t, a, l) {
    return pl(), t.flags |= 256, Tt(e, t, a, l), t.child;
  }
  var Tc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Mc(e) {
    return { baseLanes: e, cachePool: Hm() };
  }
  function kc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= vn), e;
  }
  function Jg(e, t, a) {
    var l = t.pendingProps, s = !1, u = (t.flags & 128) !== 0, v;
    if ((v = u) || (v = e !== null && e.memoizedState === null ? !1 : (Bt.current & 2) !== 0), v && (s = !0, t.flags &= -129), v = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (we) {
        if (s ? qa(t) : Pa(), (e = lt) ? (e = xp(
          e,
          Tn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ra !== null ? { id: Fn, overflow: Kn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Om(e), a.return = t, t.child = a, Dt = t, lt = null)) : e = null, e === null) throw Ua(t);
        return kf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, s ? (Pa(), s = t.mode, u = ns(
        { mode: "hidden", children: u },
        s
      ), l = hl(
        l,
        s,
        a,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = Mc(a), l.childLanes = kc(
        e,
        v,
        a
      ), t.memoizedState = Tc, yo(null, l)) : (qa(t), Dc(t, u));
    }
    var S = e.memoizedState;
    if (S !== null) {
      var M = S.dehydrated;
      if (M !== null)
        return ob(
          e,
          t,
          u,
          v,
          l,
          M,
          S,
          a
        );
    }
    return s ? (Pa(), s = l.fallback, u = t.mode, S = e.child, M = S.sibling, l = fa(S, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = S.subtreeFlags & 1206910976, M !== null ? s = fa(M, s) : (s = hl(
      s,
      u,
      a,
      null
    ), s.flags |= 2), s.return = t, l.return = t, l.sibling = s, t.child = l, yo(null, l), l = t.child, s = e.child.memoizedState, s === null ? s = Mc(a) : (u = s.cachePool, u !== null ? (S = St._currentValue, u = u.parent !== S ? { parent: S, pool: S } : u) : u = Hm(), s = {
      baseLanes: s.baseLanes | a,
      cachePool: u
    }), l.memoizedState = s, l.childLanes = kc(
      e,
      v,
      a
    ), t.memoizedState = Tc, yo(e.child, l)) : (qa(t), a = e.child, e = a.sibling, a = fa(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (v = t.deletions, v === null ? (t.deletions = [e], t.flags |= 16) : v.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Dc(e, t) {
    return t = ns(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function ns(e, t) {
    return e = ln(22, e, null, t), e.lanes = 0, e;
  }
  function as(e, t, a) {
    return Cl(t, e.child, null, a), e = Dc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function ob(e, t, a, l, s, u, v, S) {
    if (a)
      return t.flags & 256 ? (qa(t), t.flags &= -257, as(
        e,
        t,
        S
      )) : t.memoizedState !== null ? (Pa(), t.child = e.child, t.flags |= 128, null) : (Pa(), u = s.fallback, v = t.mode, s = ns(
        { mode: "visible", children: s.children },
        v
      ), u = hl(
        u,
        v,
        S,
        null
      ), u.flags |= 2, s.return = t, u.return = t, s.sibling = u, t.child = s, Cl(t, e.child, null, S), s = t.child, s.memoizedState = Mc(S), s.childLanes = kc(
        e,
        l,
        S
      ), t.memoizedState = Tc, yo(null, s));
    if (qa(t), kf(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var M = l.dgst;
      return l = M, l !== "" && (s = Error(r(419)), s.stack = "", s.digest = l, io({ value: s, source: null, stack: null })), as(
        e,
        t,
        S
      );
    }
    if (At || yl(e, t, S, !1), l = (S & e.childLanes) !== 0, At || l) {
      if (Ia.current !== null)
        return as(
          e,
          t,
          S
        );
      if (l = tt, l !== null && (s = mr(
        l,
        S
      ), s !== 0 && s !== v.retryLane))
        throw v.retryLane = s, gl(e, s), un(l, e, s), Ec;
      return Mf(u) || Ss(), as(
        e,
        t,
        S
      );
    }
    return Mf(u) ? (t.flags |= 192, t.child = e.child, null) : (e = v.treeContext, lt = kn(u.nextSibling), Dt = t, we = !0, ja = null, Tn = !1, e !== null && jm(t, e), t = Dc(
      t,
      s.children
    ), t.flags |= 134221824, t);
  }
  function Wg(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Ur(e.return, t, a);
  }
  function eh(e) {
    for (var t = null; e !== null; ) {
      var a = e.alternate;
      a !== null && Vr(a) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function ls(e, t, a, l, s, u) {
    var v = e.memoizedState;
    v === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: s,
      treeForkCount: u
    } : (v.isBackwards = t, v.rendering = null, v.renderingStartTime = 0, v.last = l, v.tail = a, v.tailMode = s, v.treeForkCount = u);
  }
  function Oc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function wc(e, t, a) {
    var l = t.pendingProps, s = l.revealOrder, u = l.tail;
    l = l.children;
    var v = Bt.current;
    if (t.flags & 128)
      return go(t, v), null;
    var S = (v & 2) !== 0;
    if (S ? (v = v & 1 | 2, t.flags |= 128) : v &= 1, go(t, v), s === "backwards" && e !== null ? (Oc(e), Tt(e, t, l, a), Oc(e)) : Tt(e, t, l, a), l = we ? lo : 0, !S && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Wg(e, a, t);
        else if (e.tag === 19)
          Wg(e, a, t);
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
        a = eh(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null, Oc(t)), ls(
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
        a = eh(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null), ls(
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
  function th(e, t, a) {
    var l = t.pendingProps;
    return za(t, t.type, l.value), Tt(e, t, l.children, a), t.child;
  }
  function va(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Xa |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (yl(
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
      for (e = t.child, a = fa(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = fa(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Rc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && zr(e)));
  }
  function rb(e, t, a) {
    switch (t.tag) {
      case 3:
        Vn(t, t.stateNode.containerInfo), za(t, St, e.memoizedState.cache), pl();
        break;
      case 27:
      case 5:
        nn(t);
        break;
      case 4:
        Vn(t, t.stateNode.containerInfo);
        break;
      case 10:
        za(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, lc(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return qa(t), t.flags |= 128, null;
          l = yl(
            e,
            t,
            a,
            !1
          );
          var s = t.child.childLanes;
          return l || (a & s) !== 0 ? Jg(e, t, a) : (qa(t), e = va(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        }
        qa(t);
        break;
      case 19:
        if (t.flags & 128)
          return wc(
            e,
            t,
            a
          );
        if (s = (e.flags & 128) !== 0, l = (a & t.childLanes) !== 0, l || (yl(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), s) {
          if (l)
            return wc(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), go(t, Bt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Yg(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        za(t, St, e.memoizedState.cache);
    }
    return va(e, t, a);
  }
  function nh(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        At = !0;
      else {
        if (!Rc(e, a) && (t.flags & 128) === 0)
          return At = !1, rb(
            e,
            t,
            a
          );
        At = (e.flags & 131072) !== 0;
      }
    else
      At = !1, we && (t.flags & 1048576) !== 0 && Rm(t, lo, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = _l(t.elementType), t.type = e, typeof e == "function")
            Hu(e) ? (l = Nl(e, l), t.tag = 1, t = Qg(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = Nc(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === X) {
                t.tag = 11, t = Pg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === re) {
                t.tag = 14, t = Vg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === ne) {
                t.tag = 10, t.type = e, t = th(
                  null,
                  t,
                  a
                );
                break e;
              }
            }
            throw t = he(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Nc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, s = Nl(
          l,
          t.pendingProps
        ), Qg(
          e,
          t,
          l,
          s,
          a
        );
      case 3:
        e: {
          if (Vn(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          s = u.element, Wu(e, t), mo(t, l, null, a);
          var v = t.memoizedState;
          if (l = v.cache, za(t, St, l), l !== u.cache && Xu(
            t,
            [St],
            a,
            !0
          ), fo(), l = v.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: v.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Zg(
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
              ), io(s), t = Zg(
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
              for (lt = kn(e.firstChild), Dt = t, we = !0, ja = null, Tn = !0, a = Ym(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (pl(), l === s) {
              t = va(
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
        return fi(e, t), e === null ? (a = Tp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : we || (t.stateNode = op(
          t.type,
          t.pendingProps,
          pt.current,
          t
        )) : t.memoizedState = Tp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return nn(t), e === null && we && (l = t.stateNode = Ap(
          t.type,
          t.pendingProps,
          pt.current
        ), Dt = t, Tn = !0, s = lt, Za(t.type) ? (Df = s, lt = kn(l.firstChild)) : lt = s), Tt(
          e,
          t,
          t.pendingProps.children,
          a
        ), fi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && we && ((s = l = lt) && (l = tx(
          l,
          t.type,
          t.pendingProps,
          Tn
        ), l !== null ? (t.stateNode = l, Dt = t, lt = kn(l.firstChild), Tn = !1, s = !0) : s = !1), s || Ua(t)), nn(t), s = t.type, u = t.pendingProps, v = e !== null ? e.memoizedProps : null, l = u.children, Sf(s, u) ? l = null : v !== null && Sf(s, v) && (t.flags |= 32), t.memoizedState !== null && (s = rc(
          e,
          t,
          Qy,
          null,
          null,
          a
        ), ki._currentValue = s), fi(e, t), Tt(e, t, l, a), t.child;
      case 6:
        return e === null && we && ((e = a = lt) && (a = nx(
          a,
          t.pendingProps,
          Tn
        ), a !== null ? (t.stateNode = a, Dt = t, lt = null, e = !0) : e = !1), e || Ua(t)), null;
      case 13:
        return Jg(e, t, a);
      case 4:
        return Vn(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = Cl(
          t,
          null,
          l,
          a
        ) : Tt(e, t, l, a), t.child;
      case 11:
        return Pg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return l = t.pendingProps, fi(e, t), Tt(e, t, l, a), t.child;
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
        return th(e, t, a);
      case 9:
        return s = t.type._context, l = t.pendingProps.children, bl(t), s = $t(s), l = l(s), t.flags |= 1, Tt(e, t, l, a), t.child;
      case 14:
        return Vg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Gg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return wc(e, t, a);
      case 31:
        return ib(e, t, a);
      case 22:
        return Yg(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return bl(t), l = $t(St), e === null ? (s = Qu(), s === null && (s = tt, u = Fu(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= a), s = u), t.memoizedState = { parent: l, cache: s }, Ju(t), za(t, St, s)) : ((e.lanes & a) !== 0 && (Wu(e, t), mo(t, null, null, a), fo()), s = e.memoizedState, u = t.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), za(t, St, l)) : (l = u.cache, za(t, St, l), l !== s.cache && Xu(
          t,
          [St],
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : we && Rr(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : fi(e, t), Tt(e, t, l.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function ya(e) {
    e.flags |= 4;
  }
  function jc(e, t, a, l, s) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = a === null ? Op(t, l) : Op(t, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), u) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if ($h()) e.flags |= 8192;
        else
          throw Al = Hr, Zu;
    } else e.flags &= -16777217;
  }
  function ah(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !wp(t))
      if ($h()) e.flags |= 8192;
      else
        throw Al = Hr, Zu;
  }
  function is(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Re() : 536870912, e.lanes |= t, pi |= t);
  }
  function bo(e, t) {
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
  function sb(e, t, a) {
    var l = t.pendingProps;
    switch (Pu(t), t.tag) {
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
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ga(St), Sn(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (li(t) ? ya(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Gu())), it(t), null;
      case 26:
        var s = t.type, u = t.memoizedState;
        return e === null ? (ya(t), u !== null ? (it(t), ah(t, u)) : (it(t), jc(
          t,
          s,
          null,
          l,
          a
        ))) : u ? u !== e.memoizedState ? (ya(t), it(t), ah(t, u)) : (it(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ya(t), it(t), jc(
          t,
          s,
          e,
          l,
          a
        )), null;
      case 27:
        if (Ee(t), a = pt.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ya(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return it(t), t.subtreeFlags &= -33554433, null;
          }
          e = Mt.current, li(t) ? Um(t) : (e = Ap(s, l, a), t.stateNode = e, ya(t));
        }
        return it(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ee(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ya(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return it(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Mt.current, li(t))
            Um(t);
          else {
            var v = Do(
              pt.current
            );
            switch (u) {
              case 1:
                u = v.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                u = v.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    u = v.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    u = v.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    u = v.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? v.createElement("select", {
                      is: l.is
                    }) : v.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? v.createElement(s, { is: l.is }) : v.createElement(s);
                }
            }
            u[mt] = t, u[zt] = l;
            e: for (v = t.child; v !== null; ) {
              if (v.tag === 5 || v.tag === 6)
                u.appendChild(v.stateNode);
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
            t.stateNode = u;
            e: switch (It(u, s, l), s) {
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
            l && ya(t);
          }
        }
        return it(t), t.subtreeFlags &= -33554433, jc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && ya(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = pt.current, li(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, s = Dt, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            e[mt] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || np(e.nodeValue, a)), e || Ua(t, !0);
          } else
            e = Do(e).createTextNode(
              l
            ), e[mt] = t, t.stateNode = e;
        }
        return it(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = li(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[mt] = t;
            } else
              pl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            it(t), e = !1;
          } else
            a = Gu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (gn(t), t) : (gn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return it(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = li(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(r(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(r(317));
              s[mt] = t;
            } else
              pl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            it(t), s = !1;
          } else
            s = Gu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (gn(t), t) : (gn(t), null);
        }
        return gn(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== s && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), is(t, t.updateQueue), it(t), null);
      case 4:
        return Sn(), e === null && pf(t.stateNode.containerInfo), t.flags |= 67108864, it(t), null;
      case 10:
        return ga(t.type), it(t), null;
      case 19:
        if (ic(t), l = t.memoizedState, l === null) return it(t), null;
        if (s = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (s) bo(l, !1);
          else {
            if (ht !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Vr(e), u !== null) {
                  for (t.flags |= 128, bo(l, !1), e = u.updateQueue, t.updateQueue = e, is(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Dm(a, e), a = a.sibling;
                  return go(
                    t,
                    Bt.current & 1 | 2
                  ), we && da(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Yt() > vs && (t.flags |= 128, s = !0, bo(l, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = Vr(u), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, is(t, e), bo(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !we)
                return it(t), null;
            } else
              2 * Yt() - l.renderingStartTime > vs && a !== 536870912 && (t.flags |= 128, s = !0, bo(l, !1), t.lanes = 4194304);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Yt(), e.sibling = null, u = Bt.current, u = s ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || we ? go(t, u) : (a = u, Me(Lt, t), Me(Bt, a), Ft === null && (Ft = t)), we && da(t, l.treeForkCount), e;
        }
        return it(t), null;
      case 22:
      case 23:
        return gn(t), ac(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (it(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : it(t), a = t.updateQueue, a !== null && is(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && Ye(Sl), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ga(St), it(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, it(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function ub(e, t) {
    switch (Pu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ga(St), Sn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ee(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (gn(t), t.alternate === null)
            throw Error(r(340));
          pl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (gn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          pl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ic(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sn(), null;
      case 10:
        return ga(t.type), null;
      case 22:
      case 23:
        return gn(t), ac(), e !== null && Ye(Sl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ga(St), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function lh(e, t) {
    switch (Pu(t), t.tag) {
      case 3:
        ga(St), Sn();
        break;
      case 26:
      case 27:
      case 5:
        Ee(t);
        break;
      case 4:
        Sn();
        break;
      case 31:
        t.memoizedState !== null && gn(t);
        break;
      case 13:
        gn(t);
        break;
      case 19:
        ic(t);
        break;
      case 10:
        ga(t.type);
        break;
      case 22:
      case 23:
        gn(t), ac(), e !== null && Ye(Sl);
        break;
      case 24:
        ga(St);
    }
  }
  function xo(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var s = l.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var u = a.create, v = a.inst;
            l = u(), v.destroy = l;
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (S) {
      Qe(t, t.return, S);
    }
  }
  function Va(e, t, a) {
    try {
      var l = t.updateQueue, s = l !== null ? l.lastEffect : null;
      if (s !== null) {
        var u = s.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var v = l.inst, S = v.destroy;
            if (S !== void 0) {
              v.destroy = void 0, s = t;
              var M = a, H = S;
              try {
                H();
              } catch (G) {
                Qe(
                  s,
                  M,
                  G
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (G) {
      Qe(t, t.return, G);
    }
  }
  function ih(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Fm(t, a);
      } catch (l) {
        Qe(e, e.return, l);
      }
    }
  }
  function oh(e, t, a) {
    a.props = Nl(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Qe(e, t, l);
    }
  }
  function Qn(e, t) {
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
            var s = e.stateNode, u = ua(e.memoizedProps, s);
            (s.ref === null || s.ref.name !== u) && (s.ref = mp(u)), l = s.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var v = new bn(e);
              y(
                e.child,
                !1,
                Wb,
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
    } catch (S) {
      Qe(e, t, S);
    }
  }
  function Ht(e, t) {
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
  function os(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        bp(
          e.stateNode,
          t[a]
        );
  }
  function rh(e) {
    for (var t = e.return; t !== null && (zc(t) && bp(e.stateNode, t.stateNode), !Uc(t)); )
      t = t.return;
  }
  function So(e) {
    for (var t = e.return; t !== null && (zc(t) && ex(e.stateNode, t.stateNode), !Uc(t)); )
      t = t.return;
  }
  function Uc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function zc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function $c(e) {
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
  function Lc(e, t, a) {
    try {
      var l = e.stateNode;
      Ub(l, e.type, a, t), l[zt] = t;
    } catch (s) {
      Qe(e, e.return, s);
    }
  }
  function sh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Za(e.type) || e.tag === 4;
  }
  function Bc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || sh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Za(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Hc(e, t, a, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(s, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(s), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Xn)), os(e, l), Pe = !0;
    else if (s !== 4 && (s === 27 && (os(e, l), l = null, Za(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null))
      for (Hc(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        Hc(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function rs(e, t, a, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? a.insertBefore(s, t) : a.appendChild(s), os(e, l), Pe = !0;
    else if (s !== 4 && (s === 27 && (os(e, l), l = null, Za(e.type) && (a = e.stateNode)), e = e.child, e !== null))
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
  function uh(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      It(t, l, a), t[mt] = e, t[zt] = a;
    } catch (u) {
      Qe(e, e.return, u);
    }
  }
  var ss = !1, hn = null;
  function ch(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ss = !0);
  }
  var Zn = null;
  function fh() {
    var e = Zn;
    return Zn = null, e;
  }
  var on = 0;
  function di(e, t, a, l, s) {
    return on = 0, dh(
      e.child,
      t,
      a,
      l,
      s
    );
  }
  function dh(e, t, a, l, s) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var v = e.stateNode;
        if (l !== null) {
          var S = Cf(v);
          l.push(S), S.view && (u = !0);
        } else
          u || Cf(v).view && (u = !0);
        ss = !0, fp(
          v,
          on === 0 ? t : t + "_" + on,
          a
        ), on++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s || dh(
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
  function Jn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? dp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Jn(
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
          t = ca(t.default, t.share), t !== "none" && (di(
            e,
            a,
            t,
            null,
            !1
          ) || Jn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Ic(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, l = e.memoizedProps, s = ua(l, a), u = ca(
        l.default,
        a.paired ? l.share : l.enter
      );
      u !== "none" ? di(e, s, u, null, !1) ? (us(e), a.paired || t || xi(e, l.onEnter)) : Jn(e.child, !1) : us(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ic(e, t), e = e.sibling;
    else us(e);
  }
  function qc(e) {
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
                  var u = ca(
                    a.default,
                    a.share
                  );
                  if (u !== "none" && (di(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, s.paired = u, u.paired = s, xi(e, a.onShare)) : Jn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            qc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Pc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = ua(t, e.stateNode), l = hn !== null ? hn.get(a) : void 0, s = ca(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      s !== "none" && (di(e, a, s, null, !1) ? l !== void 0 ? (s = e.stateNode, l.paired = s, s.paired = l, hn.delete(a), xi(e, t.onShare)) : xi(e, t.onExit) : Jn(e.child, !1)), hn !== null && qc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Pc(e), e = e.sibling;
    else
      hn !== null && qc(e);
  }
  function mh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = ua(t, e.stateNode);
        t = ca(t.default, t.update), e.flags &= -5, t !== "none" && di(
          e,
          a,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && mh(e);
      e = e.sibling;
    }
  }
  function Vc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Jn(e.child, !1));
          }
          Vc(e);
        }
        e = e.sibling;
      }
  }
  function cs(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Jn(e.child, !1), Vc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        cs(e), e = e.sibling;
    else Vc(e);
  }
  function gh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Jn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && gh(e), e = e.sibling;
  }
  function Gc(e, t, a, l, s, u, v) {
    for (var S = !1; t !== null; ) {
      if (t.tag === 5) {
        var M = t.stateNode;
        if (u !== null && on < u.length) {
          var H = u[on], G = Cf(M);
          (H.view || G.view) && (S = !0);
          var J;
          if (J = (e.flags & 4) === 0)
            if (G.clip) J = !0;
            else {
              J = H.rect;
              var $ = G.rect;
              J = J.y !== $.y || J.x !== $.x || J.height !== $.height || J.width !== $.width;
            }
          J && (e.flags |= 4), G.abs ? G = !H.abs : (H = H.rect, G = G.rect, G = H.height !== G.height || H.width !== G.width), G && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && fp(
          M,
          on === 0 ? a : a + "_" + on,
          s
        ), S && (e.flags & 4) !== 0 || (Zn === null && (Zn = []), Zn.push(
          M,
          on === 0 ? l : l + "_" + on,
          t.memoizedProps
        )), on++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && v ? e.flags |= t.flags & 32 : Gc(
        e,
        t.child,
        a,
        l,
        s,
        u,
        v
      ) && (S = !0));
      t = t.sibling;
    }
    return S;
  }
  function hh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, l = e.stateNode, s = ua(a, l), u = ca(a.default, a.update), v;
        v = e.memoizedState, e.memoizedState = null, l = e;
        var S = e.child;
        on = 0, s = Gc(
          l,
          S,
          s,
          s,
          u,
          v,
          !1
        ), (e.flags & 4) !== 0 && s && xi(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && hh(e);
      e = e.sibling;
    }
  }
  var Ot = !1, Xe = !1, Wn = !1, Yc = !1, ph = typeof WeakSet == "function" ? WeakSet : Set, wt = null, ea = !1, _o = !1, fs = !1, Xc = !1;
  function cb(e, t, a) {
    if (e = e.containerInfo, bf = Di, e = xm(e), Ru(e)) {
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
            var u = s.anchorOffset, v = s.focusNode;
            s = s.focusOffset;
            try {
              l.nodeType, v.nodeType;
            } catch {
              l = null;
              break e;
            }
            var S = 0, M = -1, H = -1, G = 0, J = 0, $ = e, P = null;
            t: for (; ; ) {
              for (var me; $ !== l || u !== 0 && $.nodeType !== 3 || (M = S + u), $ !== v || s !== 0 && $.nodeType !== 3 || (H = S + s), $.nodeType === 3 && (S += $.nodeValue.length), (me = $.firstChild) !== null; )
                P = $, $ = me;
              for (; ; ) {
                if ($ === e) break t;
                if (P === l && ++G === u && (M = S), P === v && ++J === s && (H = S), (me = $.nextSibling) !== null) break;
                $ = P, P = $.parentNode;
              }
              $ = me;
            }
            l = M === -1 || H === -1 ? null : { start: M, end: H };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (xf = { focusedElem: e, selectionRange: l }, Di = !1, a = (a & 335544064) === a, wt = t, t = a ? 9270 : 1024; wt !== null; ) {
      if (e = wt, a && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          a && Pc(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && ch(e), ds(a);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && Pc(l), ds(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && ch(e), ds(a);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, wt = l) : (a && mh(e), ds(a));
      }
    }
    hn = null;
  }
  function ds(e) {
    for (; wt !== null; ) {
      var t = wt, a = e, l = t.alternate, s = t.flags;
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
              var v = Nl(
                t.type,
                s
              );
              a = u.getSnapshotBeforeUpdate(
                v,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = a;
            } catch (S) {
              Qe(t, t.return, S);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
              Tf(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Tf(l);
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
          a && l !== null && (a = ua(
            l.memoizedProps,
            l.stateNode
          ), s = t.memoizedProps, s = ca(s.default, s.update), s !== "none" && di(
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
        l.return = t.return, wt = l;
        break;
      }
      wt = t.return;
    }
  }
  function vh(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ta(e, a), l & 4 && xo(5, a);
        break;
      case 1:
        if (ta(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (v) {
              Qe(a, a.return, v);
            }
          else {
            var s = Nl(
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
              Qe(
                a,
                a.return,
                v
              );
            }
          }
        l & 64 && ih(a), l & 512 && Qn(a, a.return);
        break;
      case 3:
        if (ta(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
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
            Fm(e, t);
          } catch (v) {
            Qe(a, a.return, v);
          }
        }
        break;
      case 27:
        t === null && l & 4 && uh(a);
      case 26:
      case 5:
        ta(e, a), t === null && l & 4 && $c(a), l & 512 && Qn(a, a.return);
        break;
      case 12:
        ta(e, a);
        break;
      case 31:
        ta(e, a), l & 4 && Sh(e, a);
        break;
      case 13:
        ta(e, a), l & 4 && _h(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = _b.bind(
          null,
          a
        ), ax(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Ot, !l) {
          var u = t !== null && t.memoizedState !== null || Xe;
          t = Ot, s = Xe, Ot = l, (Xe = u) && !s ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), $n(
            e,
            a,
            l
          )) : ta(e, a), Ot = t, Xe = s;
        }
        break;
      case 30:
        ta(e, a), l & 512 && Qn(a, a.return);
        break;
      case 7:
        l & 512 && Qn(a, a.return);
      default:
        ta(e, a);
    }
  }
  function Fc(e, t) {
    for (e = e.child; e !== null; )
      yh(e, t), e = e.sibling;
  }
  function yh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (t) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var s = e.stateNode, u = e.memoizedProps.style, v = u != null && u.hasOwnProperty("display") ? u.display : null;
            s.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
          }
        } catch (M) {
          Qe(e, e.return, M);
        }
        Kc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Pe = !0;
        } catch (M) {
          Qe(e, e.return, M);
        }
        break;
      case 18:
        try {
          var S = e.stateNode;
          t ? cp(S, !0) : cp(e.stateNode, !1);
        } catch (M) {
          Qe(e, e.return, M);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Fc(e, t);
        break;
      default:
        Fc(e, t);
    }
  }
  function Kc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, l = t;
          switch (a.tag) {
            case 4:
              yh(a, l);
              break e;
            case 22:
              a.memoizedState === null && Kc(a, l);
              break e;
            default:
              Kc(a, l);
          }
        }
        e = e.sibling;
      }
  }
  function bh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, bh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && vr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var ct = null, rn = !1;
  function Un(e, t, a) {
    for (a = a.child; a !== null; )
      xh(e, t, a), a = a.sibling;
  }
  function xh(e, t, a) {
    if (Xt && typeof Xt.onCommitFiberUnmount == "function")
      try {
        Xt.onCommitFiberUnmount(Ma, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Xe || Ht(a, t), Un(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !Xe && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Xe || Ht(a, t), So(a);
        var l = ct, s = rn;
        Za(a.type) && (ct = a.stateNode, rn = !1), Un(
          e,
          t,
          a
        ), Cp(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), ct = l, rn = s;
        break;
      case 5:
        Xe || Ht(a, t), So(a);
      case 6:
        if (a.tag === 6 && So(a), l = ct, s = rn, ct = null, Un(
          e,
          t,
          a
        ), ct = l, rn = s, ct !== null)
          if (rn)
            try {
              (ct.nodeType === 9 ? ct.body : ct.nodeName === "HTML" ? ct.ownerDocument.body : ct).removeChild(a.stateNode), Pe = !0;
            } catch (u) {
              Qe(
                a,
                t,
                u
              );
            }
          else
            try {
              ct.removeChild(a.stateNode), Pe = !0;
            } catch (u) {
              Qe(
                a,
                t,
                u
              );
            }
        break;
      case 18:
        ct !== null && (rn ? (e = ct, up(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Oi(e)) : up(ct, a.stateNode));
        break;
      case 4:
        l = ct, s = rn, ct = a.stateNode.containerInfo, rn = !0, Un(
          e,
          t,
          a
        ), ct = l, rn = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Va(2, a, t), Xe || Va(4, a, t), Un(
          e,
          t,
          a
        );
        break;
      case 1:
        Xe || (Ht(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && oh(
          a,
          t,
          l
        )), Un(
          e,
          t,
          a
        );
        break;
      case 21:
        Un(
          e,
          t,
          a
        );
        break;
      case 22:
        Xe = (l = Xe) || a.memoizedState !== null, Un(
          e,
          t,
          a
        ), Xe = l;
        break;
      case 30:
        Ht(a, t), Un(
          e,
          t,
          a
        );
        break;
      case 7:
        Xe || Ht(a, t), Un(
          e,
          t,
          a
        );
        break;
      default:
        Un(
          e,
          t,
          a
        );
    }
  }
  function Sh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Oi(e);
      } catch (a) {
        Qe(t, t.return, a);
      }
    }
  }
  function _h(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Oi(e);
      } catch (a) {
        Qe(t, t.return, a);
      }
  }
  function fb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new ph()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new ph()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function ms(e, t) {
    var a = fb(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var s = Ab.bind(null, e, l);
        l.then(s, s);
      }
    });
  }
  function Jt(e, t, a) {
    var l = t.deletions;
    if (l !== null)
      for (var s = 0; s < l.length; s++) {
        var u = l[s], v = e, S = t, M = S;
        e: for (; M !== null; ) {
          switch (M.tag) {
            case 27:
              if (Za(M.type)) {
                ct = M.stateNode, rn = !1;
                break e;
              }
              break;
            case 5:
              ct = M.stateNode, rn = !1;
              break e;
            case 3:
            case 4:
              ct = M.stateNode.containerInfo, rn = !0;
              break e;
          }
          M = M.return;
        }
        if (ct === null) throw Error(r(160));
        xh(v, S, u), ct = null, rn = !1, v = u.alternate, v !== null && (v.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Ah(t, e, a), t = t.sibling;
  }
  var zn = null;
  function Ah(e, t, a) {
    var l = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (s & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var v = l[u];
            v.ref.impl = v.nextImpl;
          }
        Jt(t, e, a), Wt(e), s & 4 && (Va(3, e, e.return), xo(3, e), Va(5, e, e.return));
        break;
      case 1:
        Jt(t, e, a), Wt(e), s & 512 && (Xe || l === null || Ht(l, l.return)), s & 64 && Ot && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (u = zn, Jt(t, e, a), Wt(e), s & 512 && (Xe || l === null || Ht(l, l.return)), s & 4)
          if (s = l !== null ? l.memoizedState : null, a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null)
                if (Ot)
                  e.stateNode = op(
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
                        l = s.getElementsByTagName("title")[0], (!l || l[Xi] || l[mt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = s.createElement(t), s.head.insertBefore(
                          l,
                          s.querySelector("head > title")
                        )), It(l, t, a), l[mt] = e, kt(l), t = l;
                        break e;
                      case "link":
                        if (u = Dp(
                          "link",
                          "href",
                          s
                        ).get(t + (a.href || ""))) {
                          for (v = 0; v < u.length; v++)
                            if (l = u[v], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              u.splice(v, 1);
                              break t;
                            }
                        }
                        l = s.createElement(t), It(l, t, a), s.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = Dp(
                          "meta",
                          "content",
                          s
                        ).get(t + (a.content || ""))) {
                          for (v = 0; v < u.length; v++)
                            if (l = u[v], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              u.splice(v, 1);
                              break t;
                            }
                        }
                        l = s.createElement(t), It(l, t, a), s.head.appendChild(l);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    l[mt] = e, kt(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                Ot || jf(u, e.type, e.stateNode);
            else
              e.stateNode = kp(
                u,
                a,
                e.memoizedProps
              );
          else
            s !== a ? (s === null ? (t = l.stateNode, t === null || Xe || t.parentNode.removeChild(t)) : s.count--, a === null ? Ot || jf(u, e.type, e.stateNode) : kp(u, a, e.memoizedProps)) : a === null && e.stateNode !== null && Lc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Jt(t, e, a), Wt(e), s & 512 && (Xe || l === null || Ht(l, l.return)), l !== null && s & 4 && Lc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = Wn, Wn = !1, Jt(t, e, a), Wn = u, Wt(e), s & 512 && (Xe || l === null || Ht(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Fl(t, ""), Pe = !0;
          } catch (G) {
            Qe(e, e.return, G);
          }
        }
        s & 4 && e.stateNode != null && (t = e.memoizedProps, Lc(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), s & 1024 && (Yc = !0);
        break;
      case 6:
        if (Jt(t, e, a), Wt(e), s & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, Pe = !0;
          } catch (G) {
            Qe(e, e.return, G);
          }
        }
        break;
      case 3:
        if (Pe = !1, Ms = null, u = zn, zn = Oo(t.containerInfo), Jt(t, e, a), zn = u, Wt(e), s & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Oi(t.containerInfo);
          } catch (G) {
            Qe(e, e.return, G);
          }
        Yc && (Yc = !1, Ch(e)), Pe = !1;
        break;
      case 4:
        s = Wn, Wn = Ot, l = Vd(), u = zn, zn = Oo(
          e.stateNode.containerInfo
        ), Jt(t, e, a), Wt(e), zn = u, Pe && _o && (fs = !0), Pe = l, Wn = s;
        break;
      case 12:
        Jt(t, e, a), Wt(e);
        break;
      case 31:
        Jt(t, e, a), Wt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ms(e, t)));
        break;
      case 13:
        Jt(t, e, a), Wt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (ps = Yt()), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ms(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, v = l !== null && l.memoizedState !== null;
        var S = Ot, M = Xe, H = Wn;
        Ot = S || u, Wn = H || u, Xe = M || v, Jt(t, e, a), Xe = M, Wn = H, Ot = S, Wt(e), s & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || v || Ot || Xe || (t = v || Xe, a = Ot, l = Xe, Ot = u || Ot, Xe = t, Ga(e, 2), Ot = a, Xe = l), !u && Wn || Fc(e, u)), s & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, ms(e, a))));
        break;
      case 19:
        Jt(t, e, a), Wt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ms(e, t)));
        break;
      case 30:
        s & 512 && (Xe || l === null || Ht(l, l.return)), s = Vd(), u = _o, v = (a & 335544064) === a, S = e.memoizedProps, _o = v && ca(
          S.default,
          S.update
        ) !== "none", Jt(t, e, a), Wt(e), v && l !== null && Pe && (e.flags |= 4), _o = u, Pe = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (Xe || l === null || Ht(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Jt(t, e, a), Wt(e);
    }
  }
  function Wt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (sh(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var s = e.return; s !== null; ) {
          if (zc(s)) {
            var u = s.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (Uc(s)) break;
          s = s.return;
        }
        var v = l;
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var S = a.stateNode, M = Bc(e);
            rs(
              e,
              M,
              S,
              v
            );
            break;
          case 5:
            var H = a.stateNode;
            a.flags & 32 && (Fl(H, ""), a.flags &= -33);
            var G = Bc(e);
            rs(
              e,
              G,
              H,
              v
            );
            break;
          case 3:
          case 4:
            var J = a.stateNode.containerInfo, $ = Bc(e);
            Hc(
              e,
              $,
              J,
              v
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (P) {
        Qe(e, e.return, P);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ch(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Ch(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Di = !0, t.reset(), Di = !1), e = e.sibling;
      }
  }
  function mi(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Eh(t, e), t = t.sibling;
    else hh(t);
  }
  function Eh(e, t) {
    var a = e.alternate;
    if (a === null) Ic(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Xc = ea = !1, fh(), mi(t, e), !ea && !fs) {
            if (e = Zn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                a = e[l];
                var s = e[l + 1];
                dp(a, e[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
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
            )), Xc = !0;
          }
          Zn = null;
          break;
        case 5:
          mi(t, e);
          break;
        case 4:
          l = ea, ea = !1, mi(t, e), ea && (fs = !0), ea = l;
          break;
        case 22:
          e.memoizedState === null && (a.memoizedState !== null ? Ic(e, !1) : mi(t, e));
          break;
        case 30:
          l = ea, s = fh(), ea = !1, mi(t, e), ea && (e.flags |= 4);
          var u = e.memoizedProps, v = e.stateNode;
          t = ua(u, v), v = ua(a.memoizedProps, v);
          var S = ca(u.default, u.update);
          S === "none" ? t = !1 : (u = a.memoizedState, a.memoizedState = null, a = e.child, on = 0, t = Gc(
            e,
            a,
            t,
            v,
            S,
            u,
            !0
          ), on !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (xi(
            e,
            e.memoizedProps.onUpdate
          ), Zn = s) : s !== null && (s.push.apply(s, Zn), Zn = s), ea = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          mi(t, e);
      }
  }
  function ta(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        vh(e, t.alternate, t), t = t.sibling;
  }
  function Ga(e, t) {
    for (e = e.child; e !== null; ) {
      var a = e, l = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Va(4, a, a.return), Ga(
            a,
            l
          );
          break;
        case 1:
          Ht(a, a.return);
          var s = a.stateNode;
          typeof s.componentWillUnmount == "function" && oh(
            a,
            a.return,
            s
          ), Ga(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && Cp(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          Ht(a, a.return), a.tag !== 5 && a.tag !== 27 || So(a), Ga(
            a,
            l
          );
          break;
        case 6:
          So(a);
          break;
        case 26:
          Ht(a, a.return), s = a.stateNode, a.memoizedState !== null || s === null || Xe || s.parentNode.removeChild(s), Ga(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && Ga(
            a,
            l
          );
          break;
        case 30:
          Ht(a, a.return), Ga(
            a,
            l
          );
          break;
        case 7:
          Ht(a, a.return);
        default:
          Ga(
            a,
            l
          );
      }
      e = e.sibling;
    }
  }
  function $n(e, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var l = t.alternate, s = e, u = t, v = u.flags, S = (a & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          $n(
            s,
            u,
            a
          ), xo(4, u);
          break;
        case 1:
          if ($n(
            s,
            u,
            a
          ), l = u, s = l.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (G) {
              Qe(l, l.return, G);
            }
          if (l = u, s = l.updateQueue, s !== null) {
            var M = l.stateNode;
            try {
              var H = s.shared.hiddenCallbacks;
              if (H !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < H.length; s++)
                  Xm(H[s], M);
            } catch (G) {
              Qe(l, l.return, G);
            }
          }
          S && v & 64 && ih(u), Qn(u, u.return);
          break;
        case 27:
          (a & 2) !== 0 && uh(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || rh(u), $n(
            s,
            u,
            a
          ), S && l === null && v & 4 && $c(u), Qn(u, u.return);
          break;
        case 6:
          rh(u);
          break;
        case 26:
          M = u.stateNode, u.memoizedState !== null || M === null || Ot || jf(
            Oo(M.ownerDocument),
            u.type,
            M
          ), $n(
            s,
            u,
            a
          ), S && l === null && v & 4 && $c(u), Qn(u, u.return);
          break;
        case 12:
          $n(
            s,
            u,
            a
          );
          break;
        case 31:
          $n(
            s,
            u,
            a
          ), S && v & 4 && Sh(s, u);
          break;
        case 13:
          $n(
            s,
            u,
            a
          ), S && v & 4 && _h(s, u);
          break;
        case 22:
          u.memoizedState === null && $n(
            s,
            u,
            a
          ), Qn(u, u.return);
          break;
        case 30:
          $n(
            s,
            u,
            a
          ), Qn(u, u.return);
          break;
        case 7:
          Qn(u, u.return);
        default:
          $n(
            s,
            u,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Qc(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && oo(a));
  }
  function Zc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && oo(e));
  }
  function Mn(e, t, a, l) {
    var s = (a & 335544064) === a;
    if (t.subtreeFlags & (s ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Nh(
          e,
          t,
          a,
          l
        ), t = t.sibling;
    else s && gh(t);
  }
  function Nh(e, t, a, l) {
    var s = (a & 335544064) === a;
    s && t.alternate === null && t.return !== null && t.return.alternate !== null && cs(t);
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
        ), u & 2048 && xo(9, t);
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
        ), s && Xc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && oo(u)));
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
            var v = t.memoizedProps, S = v.id, M = v.onPostCommit;
            typeof M == "function" && M(
              S,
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
        v = t.stateNode, S = t.alternate, t.memoizedState !== null ? (s && S !== null && S.memoizedState === null && cs(S), v._visibility & 2 ? Mn(
          e,
          t,
          a,
          l
        ) : Ao(
          e,
          t
        )) : (s && S !== null && S.memoizedState !== null && cs(t), v._visibility & 2 ? Mn(
          e,
          t,
          a,
          l
        ) : (v._visibility |= 2, gi(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Qc(S, t);
        break;
      case 24:
        Mn(
          e,
          t,
          a,
          l
        ), u & 2048 && Zc(t.alternate, t);
        break;
      case 30:
        s && (u = t.alternate, u !== null && (Jn(u.child, !0), Jn(t.child, !0))), Mn(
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
  function gi(e, t, a, l, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, v = t, S = a, M = l, H = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          gi(
            u,
            v,
            S,
            M,
            s
          ), xo(8, v);
          break;
        case 23:
          break;
        case 22:
          var G = v.stateNode;
          v.memoizedState !== null ? G._visibility & 2 ? gi(
            u,
            v,
            S,
            M,
            s
          ) : Ao(
            u,
            v
          ) : (G._visibility |= 2, gi(
            u,
            v,
            S,
            M,
            s
          )), s && H & 2048 && Qc(
            v.alternate,
            v
          );
          break;
        case 24:
          gi(
            u,
            v,
            S,
            M,
            s
          ), s && H & 2048 && Zc(v.alternate, v);
          break;
        default:
          gi(
            u,
            v,
            S,
            M,
            s
          );
      }
      t = t.sibling;
    }
  }
  function Ao(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, s = l.flags;
        switch (l.tag) {
          case 22:
            Ao(a, l), s & 2048 && Qc(
              l.alternate,
              l
            );
            break;
          case 24:
            Ao(a, l), s & 2048 && Zc(l.alternate, l);
            break;
          default:
            Ao(a, l);
        }
        t = t.sibling;
      }
  }
  var Tl = 8192;
  function Ml(e, t, a) {
    if (e.subtreeFlags & Tl)
      for (e = e.child; e !== null; )
        Th(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function Th(e, t, a) {
    switch (e.tag) {
      case 26:
        Ml(
          e,
          t,
          a
        ), e.flags & Tl && (e.memoizedState !== null ? vx(
          a,
          zn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && jp(a, e)));
        break;
      case 5:
        Ml(
          e,
          t,
          a
        ), e.flags & Tl && (e = e.stateNode, (t & 335544128) === t && jp(a, e));
        break;
      case 3:
      case 4:
        var l = zn;
        zn = Oo(e.stateNode.containerInfo), Ml(
          e,
          t,
          a
        ), zn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Tl, Tl = 16777216, Ml(
          e,
          t,
          a
        ), Tl = l) : Ml(
          e,
          t,
          a
        ));
        break;
      case 30:
        if ((e.flags & Tl) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var s = e.stateNode;
          s.paired = null, hn === null && (hn = /* @__PURE__ */ new Map()), hn.set(l, s);
        }
        Ml(
          e,
          t,
          a
        );
        break;
      default:
        Ml(
          e,
          t,
          a
        );
    }
  }
  function Mh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Co(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          wt = l, Dh(
            l,
            e
          );
        }
      Mh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        kh(e), e = e.sibling;
  }
  function kh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Co(e), e.flags & 2048 && Va(9, e, e.return);
        break;
      case 3:
        Co(e);
        break;
      case 12:
        Co(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, gs(e)) : Co(e);
        break;
      default:
        Co(e);
    }
  }
  function gs(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          wt = l, Dh(
            l,
            e
          );
        }
      Mh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Va(8, t, t.return), gs(t);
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
  function Dh(e, t) {
    for (; wt !== null; ) {
      var a = wt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Va(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          oo(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, wt = l;
      else
        e: for (a = e; wt !== null; ) {
          l = wt;
          var s = l.sibling, u = l.return;
          if (bh(l), l === a) {
            wt = null;
            break e;
          }
          if (s !== null) {
            s.return = u, wt = s;
            break e;
          }
          wt = u;
        }
    }
  }
  var db = {
    getCacheForType: function(e) {
      var t = $t(St), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return $t(St).controller.signal;
    }
  }, mb = typeof WeakMap == "function" ? WeakMap : Map, Ge = 0, tt = null, je = null, $e = 0, Ke = 0, pn = null, Ya = !1, hi = !1, Jc = !1, ba = 0, ht = 0, Xa = 0, kl = 0, hs = 0, vn = 0, pi = 0, Eo = null, sn = null, Wc = !1, ps = 0, Oh = 0, vs = 1 / 0, ys = null, Fa = null, dt = 0, Ln = null, Dl = null, na = 0, ef = 0, tf = null, wh = null, vi = null, yi = null, bi = null, No = 0, bs = null;
  function yn() {
    return (Ge & 2) !== 0 && $e !== 0 ? $e & -$e : ue.T !== null ? df() : Yi();
  }
  function Rh() {
    if (vn === 0)
      if (($e & 536870912) === 0 || we) {
        var e = L;
        L <<= 1, (L & 3932160) === 0 && (L = 262144), vn = e;
      } else vn = 536870912;
    return e = Lt.current, e !== null && (e.flags |= 32), vn;
  }
  function xi(e, t) {
    if (t != null) {
      var a = e.stateNode, l = a.ref;
      l === null && (l = a.ref = mp(
        ua(e.memoizedProps, a)
      )), yi === null && (yi = []), yi.push(t.bind(null, l));
    }
  }
  function un(e, t, a) {
    (e === tt && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null) && (Si(e, 0), Ka(
      e,
      $e,
      vn,
      !1
    )), Ut(e, a), ((Ge & 2) === 0 || e !== tt) && (e === tt && ((Ge & 2) === 0 && (kl |= a), ht === 4 && Ka(
      e,
      $e,
      vn,
      !1
    )), aa(e));
  }
  function jh(e, t, a) {
    if ((Ge & 6) !== 0) throw Error(r(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Oe(e, t), s = l ? pb(e, t) : af(e, t, !0), u = l;
    do {
      if (s === 0) {
        hi && !l && Ka(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, u && !gb(a)) {
          s = af(e, t, !1), u = !1;
          continue;
        }
        if (s === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var v = 0;
          else
            v = e.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
          if (v !== 0) {
            t = v;
            e: {
              var S = e;
              s = Eo;
              var M = S.current.memoizedState.isDehydrated;
              if (M && (Si(S, v).flags |= 256), v = af(
                S,
                v,
                !1
              ), v !== 2 && v !== 6) {
                if (Jc && !M) {
                  S.errorRecoveryDisabledLanes |= u, kl |= u, s = 4;
                  break e;
                }
                u = sn, sn = s, u !== null && (sn === null ? sn = u : sn.push.apply(
                  sn,
                  u
                ));
              }
              s = v;
            }
            if (u = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          Si(e, 0), Ka(e, t, 0, !0);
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
              Ka(
                l,
                t,
                vn,
                !Ya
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
          if ((t & 62914560) === t && (s = ps + 300 - Yt(), 10 < s)) {
            if (Ka(
              l,
              t,
              vn,
              !Ya
            ), be(l, 0, !0) !== 0) break e;
            na = t, l.timeoutHandle = Af(
              Uh.bind(
                null,
                l,
                a,
                sn,
                ys,
                Wc,
                t,
                vn,
                kl,
                pi,
                Ya,
                u,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          Uh(
            l,
            a,
            sn,
            ys,
            Wc,
            t,
            vn,
            kl,
            pi,
            Ya,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    aa(e);
  }
  function Uh(e, t, a, l, s, u, v, S, M, H, G, J, $, P) {
    e.timeoutHandle = -1;
    var me = t.subtreeFlags, xe = (u & 335544064) === u;
    if (J = null, (xe || me & 8192 || (me & 16785408) === 16785408) && (J = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Xn
    }, hn = null, Th(
      t,
      u,
      J
    ), xe && (me = J, xe = e.containerInfo, xe = (xe.nodeType === 9 ? xe : xe.ownerDocument).__reactViewTransition, xe != null && (me.count++, me.waitingForViewTransition = !0, me = jo.bind(me), xe.finished.then(me, me))), me = (u & 62914560) === u ? ps - Yt() : (u & 4194048) === u ? Oh - Yt() : 0, me = yx(
      J,
      me
    ), me !== null)) {
      na = u, e.cancelPendingCommit = me(
        Ph.bind(
          null,
          e,
          t,
          u,
          a,
          l,
          s,
          v,
          S,
          M,
          H,
          G,
          J,
          null,
          $,
          P
        )
      ), Ka(e, u, v, !H);
      return;
    }
    Ph(
      e,
      t,
      u,
      a,
      l,
      s,
      v,
      S,
      M,
      H,
      G,
      J
    );
  }
  function gb(e) {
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
  function Ka(e, t, a, l) {
    t = Ie(e, t), t &= ~hs, t &= ~kl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var u = 31 - at(s), v = 1 << u;
      l[u] = -1, s &= ~v;
    }
    a !== 0 && ut(e, a, t);
  }
  function xs() {
    return (Ge & 6) === 0 ? (To(0), !1) : !0;
  }
  function nf() {
    if (je !== null) {
      if (Ke === 0)
        var e = je.return;
      else
        e = je, ma = vl = null, cc(e), ri = null, uo = 0, e = je;
      for (; e !== null; )
        lh(e.alternate, e), e = e.return;
      je = null;
    }
  }
  function Si(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, Lb(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), na = 0, nf(), tt = e, je = a = fa(e.current, null), $e = t, Ke = 0, pn = null, Ya = !1, hi = Oe(e, t), Jc = !1, pi = vn = hs = kl = Xa = ht = 0, sn = Eo = null, Wc = !1, ba = Ie(e, t), Mr(), a;
  }
  function zh(e, t) {
    ke = null, ue.H = Wr, t === oi || t === Br ? (t = Pm(), Ke = 3) : t === Zu ? (t = Pm(), Ke = 4) : Ke = t === Ec ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, pn = t, je === null && (ht = 1, es(
      e,
      Cn(t, e.current)
    ));
  }
  function $h() {
    var e = Lt.current;
    return e === null ? !0 : ($e & 4194048) === $e ? Ft === null : ($e & 62914560) === $e || ($e & 536870912) !== 0 ? e === Ft : !1;
  }
  function Lh() {
    var e = ue.H;
    return ue.H = Wr, e === null ? Wr : e;
  }
  function Bh() {
    var e = ue.A;
    return ue.A = db, e;
  }
  function Ss() {
    ht = 4, Ya || ($e & 4194048) !== $e && Lt.current !== null || (hi = !0), (Xa & 134217727) === 0 && (kl & 134217727) === 0 || tt === null || Ka(
      tt,
      $e,
      vn,
      !1
    );
  }
  function af(e, t, a) {
    var l = Ge;
    Ge |= 2;
    var s = Lh(), u = Bh();
    (tt !== e || $e !== t) && (ys = null, Si(e, t)), t = !1;
    var v = ht;
    e: do
      try {
        if (Ke !== 0 && je !== null) {
          var S = je, M = pn;
          switch (Ke) {
            case 8:
              nf(), v = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Lt.current === null && (t = !0);
              var H = Ke;
              if (Ke = 0, pn = null, _i(e, S, M, H), a && hi) {
                v = 0;
                break e;
              }
              break;
            default:
              H = Ke, Ke = 0, pn = null, _i(e, S, M, H);
          }
        }
        hb(), v = ht;
        break;
      } catch (G) {
        zh(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ma = vl = null, Ge = l, ue.H = s, ue.A = u, je === null && (tt = null, $e = 0, Mr()), v;
  }
  function hb() {
    for (; je !== null; ) Hh(je);
  }
  function pb(e, t) {
    var a = Ge;
    Ge |= 2;
    var l = Lh(), s = Bh();
    tt !== e || $e !== t ? (ys = null, vs = Yt() + 500, Si(e, t)) : hi = Oe(
      e,
      t
    );
    e: do
      try {
        if (Ke !== 0 && je !== null) {
          t = je;
          var u = pn;
          t: switch (Ke) {
            case 1:
              Ke = 0, pn = null, _i(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Im(u)) {
                Ke = 0, pn = null, Ih(t);
                break;
              }
              t = function() {
                Ke !== 2 && Ke !== 9 || tt !== e || (Ke = 7), aa(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ke = 7;
              break e;
            case 4:
              Ke = 5;
              break e;
            case 7:
              Im(u) ? (Ke = 0, pn = null, Ih(t)) : (Ke = 0, pn = null, _i(e, t, u, 7));
              break;
            case 5:
              var v = null;
              switch (je.tag) {
                case 26:
                  v = je.memoizedState;
                case 5:
                case 27:
                  var S = je;
                  if (v ? wp(v) : S.stateNode.complete) {
                    Ke = 0, pn = null;
                    var M = S.sibling;
                    if (M !== null) je = M;
                    else {
                      var H = S.return;
                      H !== null ? (je = H, _s(H)) : je = null;
                    }
                    break t;
                  }
              }
              Ke = 0, pn = null, _i(e, t, u, 5);
              break;
            case 6:
              Ke = 0, pn = null, _i(e, t, u, 6);
              break;
            case 8:
              nf(), ht = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        vb();
        break;
      } catch (G) {
        zh(e, G);
      }
    while (!0);
    return ma = vl = null, ue.H = l, ue.A = s, Ge = a, je !== null ? 0 : (tt = null, $e = 0, Mr(), ht);
  }
  function vb() {
    for (; je !== null && !rr(); )
      Hh(je);
  }
  function Hh(e) {
    var t = nh(e.alternate, e, ba);
    e.memoizedProps = e.pendingProps, t === null ? _s(e) : je = t;
  }
  function Ih(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Kg(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          $e
        );
        break;
      case 11:
        t = Kg(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          $e
        );
        break;
      case 5:
        cc(t);
        var l = t;
        l === Dt && (we ? (jr(l), l.tag === 5 && l.stateNode != null && (lt = l.stateNode)) : (jr(l), we = !0));
      default:
        lh(a, t), t = je = Dm(t, ba), t = nh(a, t, ba);
    }
    e.memoizedProps = e.pendingProps, t === null ? _s(e) : je = t;
  }
  function _i(e, t, a, l) {
    ma = vl = null, cc(t), ri = null, uo = 0;
    var s = t.return;
    try {
      if (lb(
        e,
        s,
        t,
        a,
        $e
      )) {
        ht = 1, es(
          e,
          Cn(a, e.current)
        ), je = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw je = s, u;
      ht = 1, es(
        e,
        Cn(a, e.current)
      ), je = null;
      return;
    }
    t.flags & 32768 ? (we || l === 1 ? e = !0 : hi || ($e & 536870912) !== 0 ? e = !1 : (Ya = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Lt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), qh(t, e)) : _s(t);
  }
  function _s(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        qh(
          t,
          Ya
        );
        return;
      }
      e = t.return;
      var a = sb(
        t.alternate,
        t,
        ba
      );
      if (a !== null) {
        je = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        je = t;
        return;
      }
      je = t = e;
    } while (t !== null);
    ht === 0 && (ht = 5);
  }
  function qh(e, t) {
    do {
      var a = ub(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, je = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        je = e;
        return;
      }
      je = e = a;
    } while (e !== null);
    ht = 6, je = null;
  }
  function Ph(e, t, a, l, s, u, v, S, M, H, G, J) {
    e.cancelPendingCommit = null;
    do
      As();
    while (dt !== 0);
    if ((Ge & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === tt && (je = tt = null, $e = 0), Dl = t, Ln = e, na = a, tf = s, wh = l, yb(
        e,
        t,
        a,
        v,
        S,
        M,
        J
      );
    }
  }
  function yb(e, t, a, l, s, u, v) {
    var S = t.lanes | t.childLanes;
    if (ef = S, S |= Lu, Fe(
      e,
      a,
      S,
      l,
      s,
      u
    ), yi = null, (a & 335544064) === a ? (bi = Yy(e), l = 10262) : (bi = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Cb(Il, function() {
      return sf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ss = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = ue.T, ue.T = null, s = ye.p, ye.p = 2, u = Ge, Ge |= 4;
      try {
        cb(e, t, a);
      } finally {
        Ge = u, ye.p = s, ue.T = l;
      }
    }
    dt = 1, ss ? vi = Vb(
      v,
      e.containerInfo,
      bi,
      lf,
      of,
      xb,
      rf,
      sf,
      bb
    ) : (lf(), of(), rf());
  }
  function bb(e) {
    if (dt !== 0) {
      var t = Ln.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function xb() {
    dt === 3 && (dt = 0, Eh(Dl, Ln), dt = 4);
  }
  function lf() {
    if (dt === 1) {
      dt = 0;
      var e = Ln, t = Dl, a = na, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = ue.T, ue.T = null;
        var s = ye.p;
        ye.p = 2;
        var u = Ge;
        Ge |= 4;
        try {
          _o = fs = !1, Ah(t, e, a), a = xf;
          var v = xm(e.containerInfo), S = a.focusedElem, M = a.selectionRange;
          if (v !== S && S && S.ownerDocument && bm(
            S.ownerDocument.documentElement,
            S
          )) {
            if (M !== null && Ru(S)) {
              var H = M.start, G = M.end;
              if (G === void 0 && (G = H), "selectionStart" in S)
                S.selectionStart = H, S.selectionEnd = Math.min(
                  G,
                  S.value.length
                );
              else {
                var J = S.ownerDocument || document, $ = J && J.defaultView || window;
                if ($.getSelection) {
                  var P = $.getSelection(), me = S.textContent.length, xe = Math.min(M.start, me), De = M.end === void 0 ? xe : Math.min(M.end, me);
                  !P.extend && xe > De && (v = De, De = xe, xe = v);
                  var B = ym(
                    S,
                    xe
                  ), R = ym(
                    S,
                    De
                  );
                  if (B && R && (P.rangeCount !== 1 || P.anchorNode !== B.node || P.anchorOffset !== B.offset || P.focusNode !== R.node || P.focusOffset !== R.offset)) {
                    var q = J.createRange();
                    q.setStart(B.node, B.offset), P.removeAllRanges(), xe > De ? (P.addRange(q), P.extend(R.node, R.offset)) : (q.setEnd(R.node, R.offset), P.addRange(q));
                  }
                }
              }
            }
            for (J = [], P = S; P = P.parentNode; )
              P.nodeType === 1 && J.push({
                element: P,
                left: P.scrollLeft,
                top: P.scrollTop
              });
            for (typeof S.focus == "function" && S.focus(), S = 0; S < J.length; S++) {
              var Z = J[S];
              Z.element.scrollLeft = Z.left, Z.element.scrollTop = Z.top;
            }
          }
          Di = !!bf, xf = bf = null;
        } finally {
          Ge = u, ye.p = s, ue.T = l;
        }
      }
      e.current = t, dt = 2;
    }
  }
  function of() {
    if (dt === 2) {
      dt = 0;
      var e = Ln, t = Dl, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = ue.T, ue.T = null;
        var l = ye.p;
        ye.p = 2;
        var s = Ge;
        Ge |= 4;
        try {
          vh(e, t.alternate, t);
        } finally {
          Ge = s, ye.p = l, ue.T = a;
        }
      }
      dt = 3;
    }
  }
  function rf() {
    if (dt === 4 || dt === 3) {
      dt = 0;
      var e = vi;
      vi = null, sr();
      var t = Ln, a = Dl, l = na, s = wh, u = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & u) !== 0 || (a.flags & u) !== 0 ? dt = 5 : (dt = 0, Dl = Ln = null, Vh(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Fa = null), Pl(l), a = a.stateNode, Xt && typeof Xt.onCommitFiberRoot == "function")
        try {
          Xt.onCommitFiberRoot(
            Ma,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        a = ue.T, u = ye.p, ye.p = 2, ue.T = null;
        try {
          for (var v = t.onRecoverableError, S = 0; S < s.length; S++) {
            var M = s[S];
            v(M.value, {
              componentStack: M.stack
            });
          }
        } finally {
          ue.T = a, ye.p = u;
        }
      }
      if (s = yi, v = bi, bi = null, s !== null && (yi = null, v === null && (v = []), e !== null))
        for (M = 0; M < s.length; M++)
          a = (0, s[M])(
            v
          ), a !== void 0 && e.finished.finally(a);
      (na & 3) !== 0 && As(), aa(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === bs ? No++ : (No = 0, bs = t) : (No = 0, bs = null), To(0);
    }
  }
  function Vh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, oo(t)));
  }
  function As() {
    return vi !== null && (vi.skipTransition(), vi = null), lf(), of(), rf(), sf();
  }
  function sf() {
    if (dt !== 5) return !1;
    var e = Ln, t = ef;
    ef = 0;
    var a = Pl(na), l = ue.T, s = ye.p;
    try {
      ye.p = 32 > a ? 32 : a, ue.T = null, a = tf, tf = null;
      var u = Ln, v = na;
      if (dt = 0, Dl = Ln = null, na = 0, (Ge & 6) !== 0) throw Error(r(331));
      var S = Ge;
      if (Ge |= 4, kh(u.current), Nh(
        u,
        u.current,
        v,
        a
      ), Ge = S, To(0, !1), Xt && typeof Xt.onPostCommitFiberRoot == "function")
        try {
          Xt.onPostCommitFiberRoot(Ma, u);
        } catch {
        }
      return !0;
    } finally {
      ye.p = s, ue.T = l, Vh(e, t);
    }
  }
  function Gh(e, t, a) {
    t = Cn(a, t), t = Cc(e.stateNode, t, 2), e = Ha(e, t, 2), e !== null && (Ut(e, 2), aa(e));
  }
  function Qe(e, t, a) {
    if (e.tag === 3)
      Gh(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Gh(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Fa === null || !Fa.has(l))) {
            e = Cn(a, e), a = Ig(2), l = Ha(t, a, 2), l !== null && (qg(
              a,
              l,
              t,
              e
            ), Ut(l, 2), aa(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function uf(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new mb();
      var s = /* @__PURE__ */ new Set();
      l.set(t, s);
    } else
      s = l.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(t, s));
    s.has(a) || (Jc = !0, s.add(a), e = Sb.bind(null, e, t, a), t.then(e, e));
  }
  function Sb(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, tt === e && ($e & a) === a && ((ht === 4 || ht === 3 && ($e & 62914560) === $e && 300 > Yt() - ps) && (Ge & 2) === 0 ? Si(e, 0) : hs |= a, pi === $e && (pi = 0)), aa(e);
  }
  function Yh(e, t) {
    t === 0 && (t = Re()), e = gl(e, t), e !== null && (Ut(e, t), aa(e));
  }
  function _b(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Yh(e, a);
  }
  function Ab(e, t) {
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
    l !== null && l.delete(t), Yh(e, a);
  }
  function Cb(e, t) {
    return Bl(e, t);
  }
  var Ai = null, Ci = null, cf = !1, Cs = !1, ff = !1, Qa = 0;
  function aa(e) {
    e !== Ci && e.next === null && (Ci === null ? Ai = Ci = e : Ci = Ci.next = e), Cs = !0, cf || (cf = !0, Nb());
  }
  function To(e, t) {
    if (!ff && Cs) {
      ff = !0;
      do
        for (var a = !1, l = Ai; l !== null; ) {
          if (e !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var v = l.suspendedLanes, S = l.pingedLanes;
              u = (1 << 31 - at(42 | e) + 1) - 1, u &= s & ~(v & ~S), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, Qh(l, u));
          } else
            u = $e, u = be(
              l,
              l === tt ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Oe(l, u) || (a = !0, Qh(l, u));
          l = l.next;
        }
      while (a);
      ff = !1;
    }
  }
  function Eb() {
    Xh();
  }
  function Xh() {
    Cs = cf = !1;
    var e = 0;
    Qa !== 0 && $b() && (e = Qa);
    for (var t = Yt(), a = null, l = Ai; l !== null; ) {
      var s = l.next, u = Fh(l, t);
      u === 0 ? (l.next = null, a === null ? Ai = s : a.next = s, s === null && (Ci = a)) : (a = l, (e !== 0 || (u & 3) !== 0) && (Cs = !0)), l = s;
    }
    dt !== 0 && dt !== 5 || To(e), Qa !== 0 && (Qa = 0);
  }
  function Fh(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, s = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var v = 31 - at(u), S = 1 << v, M = s[v];
      M === -1 ? ((S & a) === 0 || (S & l) !== 0) && (s[v] = ze(S, t)) : M <= t && (e.expiredLanes |= S), u &= ~S;
    }
    if (t = tt, a = $e, a = be(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Hl(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Oe(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && Hl(l), Pl(a)) {
        case 2:
        case 8:
          a = cr;
          break;
        case 32:
          a = Il;
          break;
        case 268435456:
          a = Vi;
          break;
        default:
          a = Il;
      }
      return l = Kh.bind(null, e), a = Bl(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && Hl(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Kh(e, t) {
    if (dt !== 0 && dt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (As() && e.callbackNode !== a)
      return null;
    var l = $e;
    return l = be(
      e,
      e === tt ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (jh(e, l, t), Fh(e, Yt()), e.callbackNode != null && e.callbackNode === a ? Kh.bind(null, e) : null);
  }
  function Qh(e, t) {
    if (As()) return null;
    jh(e, t, !0);
  }
  function Nb() {
    Bb(function() {
      (Ge & 6) !== 0 ? Bl(
        wn,
        Eb
      ) : Xh();
    });
  }
  function df() {
    if (Qa === 0) {
      var e = xl;
      e === 0 && (e = ul, ul <<= 1, (ul & 261888) === 0 && (ul = 256)), Qa = e;
    }
    return Qa;
  }
  function Zh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : xr(e);
  }
  function Tb(e, t, a, l, s) {
    if (t === "submit" && a && a.stateNode === s) {
      var u = Zh(
        (s[zt] || null).action
      ), v = l.submitter;
      v && (t = (t = v[zt] || null) ? Zh(t.formAction) : v.getAttribute("formAction"), t !== null && (u = t, v = null));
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
                if (Qa !== 0) {
                  var M = new FormData(s, v);
                  bc(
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
                typeof u == "function" && (S.preventDefault(), M = new FormData(s, v), bc(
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
  for (var mf = 0; mf < $u.length; mf++) {
    var gf = $u[mf], Mb = gf.toLowerCase(), kb = gf[0].toUpperCase() + gf.slice(1);
    jn(
      Mb,
      "on" + kb
    );
  }
  jn(Am, "onAnimationEnd"), jn(Cm, "onAnimationIteration"), jn(Em, "onAnimationStart"), jn("dblclick", "onDoubleClick"), jn("focusin", "onFocus"), jn("focusout", "onBlur"), jn(Ly, "onTransitionRun"), jn(By, "onTransitionStart"), jn(Hy, "onTransitionCancel"), jn(Nm, "onTransitionEnd"), Yl("onMouseEnter", ["mouseout", "mouseover"]), Yl("onMouseLeave", ["mouseout", "mouseover"]), Yl("onPointerEnter", ["pointerout", "pointerover"]), Yl("onPointerLeave", ["pointerout", "pointerover"]), fl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), fl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), fl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), fl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), fl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), fl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Mo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Db = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mo)
  );
  function Jh(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], s = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var v = l.length - 1; 0 <= v; v--) {
            var S = l[v], M = S.instance, H = S.currentTarget;
            if (S = S.listener, M !== u && s.isPropagationStopped())
              break e;
            u = S, s.currentTarget = H;
            try {
              u(s);
            } catch (G) {
              Tr(G);
            }
            s.currentTarget = null, u = M;
          }
        else
          for (v = 0; v < l.length; v++) {
            if (S = l[v], M = S.instance, H = S.currentTarget, S = S.listener, M !== u && s.isPropagationStopped())
              break e;
            u = S, s.currentTarget = H;
            try {
              u(s);
            } catch (G) {
              Tr(G);
            }
            s.currentTarget = null, u = M;
          }
      }
    }
  }
  function Ue(e, t) {
    var a = t[gr];
    a === void 0 && (a = t[gr] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (Wh(t, e, 2, !1), a.add(l));
  }
  function hf(e, t, a) {
    var l = 0;
    t && (l |= 4), Wh(
      a,
      e,
      l,
      t
    );
  }
  var Es = "_reactListening" + Math.random().toString(36).slice(2);
  function pf(e) {
    if (!e[Es]) {
      e[Es] = !0, Hd.forEach(function(a) {
        a !== "selectionchange" && (Db.has(a) || hf(a, !1, e), hf(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Es] || (t[Es] = !0, hf("selectionchange", !1, t));
    }
  }
  function Wh(e, t, a, l) {
    switch (qp(t)) {
      case 2:
        var s = _x;
        break;
      case 8:
        s = Ax;
        break;
      default:
        s = zf;
    }
    a = s.bind(
      null,
      t,
      a,
      e
    ), s = void 0, !Au || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), l ? s !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, a, !0) : s !== void 0 ? e.addEventListener(t, a, {
      passive: s
    }) : e.addEventListener(t, a, !1);
  }
  function vf(e, t, a, l, s) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var v = l.tag;
        if (v === 3 || v === 4) {
          var S = l.stateNode.containerInfo;
          if (S === s) break;
          if (v === 4)
            for (v = l.return; v !== null; ) {
              var M = v.tag;
              if ((M === 3 || M === 4) && v.stateNode.containerInfo === s)
                return;
              v = v.return;
            }
          for (; S !== null; ) {
            if (v = cl(S), v === null) return;
            if (M = v.tag, M === 5 || M === 6 || M === 26 || M === 27) {
              l = u = v;
              continue e;
            }
            S = S.parentNode;
          }
        }
        l = l.return;
      }
    Wd(function() {
      var H = u, G = Su(a), J = [];
      e: {
        var $ = Tm.get(e);
        if ($ !== void 0) {
          var P = Cr, me = e;
          switch (e) {
            case "keypress":
              if (_r(a) === 0) break e;
            case "keydown":
            case "keyup":
              P = gy;
              break;
            case "focusin":
              me = "focus", P = Tu;
              break;
            case "focusout":
              me = "blur", P = Tu;
              break;
            case "beforeblur":
            case "afterblur":
              P = Tu;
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
              P = nm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              P = ny;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              P = by;
              break;
            case Am:
            case Cm:
            case Em:
              P = iy;
              break;
            case Nm:
              P = Sy;
              break;
            case "scroll":
            case "scrollend":
              P = ey;
              break;
            case "wheel":
              P = Ay;
              break;
            case "copy":
            case "cut":
            case "paste":
              P = ry;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              P = lm;
              break;
            case "submit":
              P = vy;
              break;
            case "toggle":
            case "beforetoggle":
              P = Ey;
          }
          var xe = (t & 4) !== 0, De = !xe && (e === "scroll" || e === "scrollend"), B = xe ? $ !== null ? $ + "Capture" : null : $;
          xe = [];
          for (var R = H, q; R !== null; ) {
            var Z = R;
            if (q = Z.stateNode, Z = Z.tag, Z !== 5 && Z !== 26 && Z !== 27 || q === null || B === null || (Z = Ki(R, B), Z != null && xe.push(
              ko(R, Z, q)
            )), De) break;
            R = R.return;
          }
          0 < xe.length && ($ = new P(
            $,
            me,
            null,
            a,
            G
          ), J.push({ event: $, listeners: xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (P = e === "mouseover" || e === "pointerover", $ = e === "mouseout" || e === "pointerout", P && a !== xu && (me = a.relatedTarget || a.fromElement) && (cl(me) || me[oa]))
            break e;
          ($ || P) && (me = G.window === G ? G : (P = G.ownerDocument) ? P.defaultView || P.parentWindow : window, $ ? (P = a.relatedTarget || a.toElement, $ = H, P = P ? cl(P) : null, P !== null && (De = f(P), xe = P.tag, P !== De || xe !== 5 && xe !== 27 && xe !== 6) && (P = null)) : ($ = null, P = H), $ !== P && (xe = nm, Z = "onMouseLeave", B = "onMouseEnter", R = "mouse", (e === "pointerout" || e === "pointerover") && (xe = lm, Z = "onPointerLeave", B = "onPointerEnter", R = "pointer"), De = $ == null ? me : Fi($), q = P == null ? me : Fi(P), me = new xe(
            Z,
            R + "leave",
            $,
            a,
            G
          ), me.target = De, me.relatedTarget = q, Z = null, cl(G) === H && (xe = new xe(
            B,
            R + "enter",
            P,
            a,
            G
          ), xe.target = q, xe.relatedTarget = De, Z = xe), De = Z, xe = $ && P ? j(
            $,
            P,
            Ob
          ) : null, $ !== null && ep(
            J,
            me,
            $,
            xe,
            !1
          ), P !== null && De !== null && ep(
            J,
            De,
            P,
            xe,
            !0
          )));
        }
        e: {
          if ($ = H ? Fi(H) : window, P = $.nodeName && $.nodeName.toLowerCase(), P === "select" || P === "input" && $.type === "file")
            var pe = dm;
          else if (cm($))
            if (mm)
              pe = Uy;
            else {
              pe = Ry;
              var Le = wy;
            }
          else
            P = $.nodeName, !P || P.toLowerCase() !== "input" || $.type !== "checkbox" && $.type !== "radio" ? H && bu(H.elementType) && (pe = dm) : pe = jy;
          if (pe && (pe = pe(e, H))) {
            fm(
              J,
              pe,
              a,
              G
            );
            break e;
          }
          Le && Le(e, $, H);
        }
        switch (Le = H ? Fi(H) : window, e) {
          case "focusin":
            (cm(Le) || Le.contentEditable === "true") && (Jl = Le, ju = H, ao = null);
            break;
          case "focusout":
            ao = ju = Jl = null;
            break;
          case "mousedown":
            Uu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Uu = !1, Sm(J, a, G);
            break;
          case "selectionchange":
            if ($y) break;
          case "keydown":
          case "keyup":
            Sm(J, a, G);
        }
        var Se;
        if (ku)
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
          Zl ? sm(e, a) && (Ce = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (im && a.locale !== "ko" && (Zl || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && Zl && (Se = em()) : (Oa = G, Cu = "value" in Oa ? Oa.value : Oa.textContent, Zl = !0)), Le = Ns(H, Ce), 0 < Le.length && (Ce = new am(
          Ce,
          e,
          null,
          a,
          G
        ), J.push({ event: Ce, listeners: Le }), Se ? Ce.data = Se : (Se = um(a), Se !== null && (Ce.data = Se)))), (Se = Ty ? My(e, a) : ky(e, a)) && (Ce = Ns(H, "onBeforeInput"), 0 < Ce.length && (Le = new am(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          G
        ), J.push({
          event: Le,
          listeners: Ce
        }), Le.data = Se)), Tb(
          J,
          e,
          H,
          a,
          G
        );
      }
      Jh(J, t);
    });
  }
  function ko(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Ns(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var s = e, u = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || u === null || (s = Ki(e, a), s != null && l.unshift(
        ko(e, s, u)
      ), s = Ki(e, t), s != null && l.push(
        ko(e, s, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function Ob(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function ep(e, t, a, l, s) {
    for (var u = t._reactName, v = []; a !== null && a !== l; ) {
      var S = a, M = S.alternate, H = S.stateNode;
      if (S = S.tag, M !== null && M === l) break;
      S !== 5 && S !== 26 && S !== 27 || H === null || (M = H, s ? (H = Ki(a, u), H != null && v.unshift(
        ko(a, H, M)
      )) : s || (H = Ki(a, u), H != null && v.push(
        ko(a, H, M)
      ))), a = a.return;
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var wb = /\r\n?/g, Rb = /\u0000|\uFFFD/g;
  function tp(e) {
    return (typeof e == "string" ? e : "" + e).replace(wb, `
`).replace(Rb, "");
  }
  function np(e, t) {
    return t = tp(t), tp(e) === t;
  }
  function Ze(e, t, a, l, s, u) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Fl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Fl(e, "" + l);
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
        Zd(e, l, u);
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
        l = xr(l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Xn);
        return;
      case "onScroll":
        l != null && Ue("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Ue("scrollend", e);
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
        Ue("beforetoggle", e), Ue("toggle", e), yr(e, "popover", l);
        break;
      case "xlinkActuate":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        ra(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        ra(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        ra(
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
          a = J0.get(a) || a, yr(e, a, l);
        else return;
    }
    Pe = !0;
  }
  function yf(e, t, a, l, s, u) {
    switch (a) {
      case "style":
        Zd(e, l, u);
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
        if (typeof l == "string") Fl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Fl(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && Ue("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Ue("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Xn);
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
        if (!Id.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (s = a.endsWith("Capture"), u = a.slice(2, s ? a.length - 7 : void 0), t = e[zt] || null, t = t != null ? t[a] : null, typeof t == "function" && e.removeEventListener(u, t, s), typeof l == "function")) {
              typeof t != "function" && t !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(u, l, s);
              break e;
            }
            Pe = !0, a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : yr(e, a, l);
          }
        return;
    }
    Pe = !0;
  }
  function It(e, t, a) {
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
        Ue("error", e), Ue("load", e);
        var l = !1, s = !1, u;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var v = a[u];
            if (v != null)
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
                  Ze(e, t, u, v, a, null);
              }
          }
        s && Ze(e, t, "srcSet", a.srcSet, a, null), l && Ze(e, t, "src", a.src, a, null);
        return;
      case "input":
        Ue("invalid", e);
        var S = u = v = s = null, M = null, H = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var G = a[l];
            if (G != null)
              switch (l) {
                case "name":
                  s = G;
                  break;
                case "type":
                  v = G;
                  break;
                case "checked":
                  M = G;
                  break;
                case "defaultChecked":
                  H = G;
                  break;
                case "value":
                  u = G;
                  break;
                case "defaultValue":
                  S = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ze(e, t, l, G, a, null);
              }
          }
        Xd(
          e,
          u,
          S,
          M,
          H,
          v,
          s,
          !1
        );
        return;
      case "select":
        Ue("invalid", e), l = v = u = null;
        for (s in a)
          if (a.hasOwnProperty(s) && (S = a[s], S != null))
            switch (s) {
              case "value":
                u = S;
                break;
              case "defaultValue":
                v = S;
                break;
              case "multiple":
                l = S;
              default:
                Ze(e, t, s, S, a, null);
            }
        t = u, a = v, e.multiple = !!l, t != null ? Xl(e, !!l, t, !1) : a != null && Xl(e, !!l, a, !0);
        return;
      case "textarea":
        Ue("invalid", e), u = s = l = null;
        for (v in a)
          if (a.hasOwnProperty(v) && (S = a[v], S != null))
            switch (v) {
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
                Ze(e, t, v, S, a, null);
            }
        Kd(e, l, s, u);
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
        Ue("beforetoggle", e), Ue("toggle", e), Ue("cancel", e), Ue("close", e);
        break;
      case "iframe":
      case "object":
        Ue("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Mo.length; l++)
          Ue(Mo[l], e);
        break;
      case "image":
        Ue("error", e), Ue("load", e);
        break;
      case "details":
        Ue("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ue("error", e), Ue("load", e);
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
        if (bu(t)) {
          for (G in a)
            a.hasOwnProperty(G) && (l = a[G], l !== void 0 && yf(
              e,
              t,
              G,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (S in a)
      a.hasOwnProperty(S) && (l = a[S], l != null && Ze(e, t, S, l, a, null));
  }
  var jb = {};
  function Ub(e, t, a, l) {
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
        var s = null, u = null, v = null, S = null, M = null, H = null, G = null;
        for (P in a) {
          var J = a[P];
          if (a.hasOwnProperty(P) && J != null)
            switch (P) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                M = J;
              default:
                l.hasOwnProperty(P) || Ze(e, t, P, null, l, J);
            }
        }
        for (var $ in l) {
          var P = l[$];
          if (J = a[$], l.hasOwnProperty($) && (P != null || J != null))
            switch ($) {
              case "type":
                P !== J && (Pe = !0), u = P;
                break;
              case "name":
                P !== J && (Pe = !0), s = P;
                break;
              case "checked":
                P !== J && (Pe = !0), H = P;
                break;
              case "defaultChecked":
                P !== J && (Pe = !0), G = P;
                break;
              case "value":
                P !== J && (Pe = !0), v = P;
                break;
              case "defaultValue":
                P !== J && (Pe = !0), S = P;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (P != null)
                  throw Error(r(137, t));
                break;
              default:
                P !== J && Ze(
                  e,
                  t,
                  $,
                  P,
                  l,
                  J
                );
            }
        }
        vu(
          e,
          v,
          S,
          M,
          H,
          G,
          u,
          s
        );
        return;
      case "select":
        P = v = S = $ = null;
        for (u in a)
          if (M = a[u], a.hasOwnProperty(u) && M != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                P = M;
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
                u !== M && (Pe = !0), $ = u;
                break;
              case "defaultValue":
                u !== M && (Pe = !0), S = u;
                break;
              case "multiple":
                u !== M && (Pe = !0), v = u;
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
        t = S, a = v, l = P, $ != null ? Xl(e, !!a, $, !1) : !!l != !!a && (t != null ? Xl(e, !!a, t, !0) : Xl(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        P = $ = null;
        for (S in a)
          if (s = a[S], a.hasOwnProperty(S) && s != null && !l.hasOwnProperty(S))
            switch (S) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ze(e, t, S, null, l, s);
            }
        for (v in l)
          if (s = l[v], u = a[v], l.hasOwnProperty(v) && (s != null || u != null))
            switch (v) {
              case "value":
                s !== u && (Pe = !0), $ = s;
                break;
              case "defaultValue":
                s !== u && (Pe = !0), P = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(r(91));
                break;
              default:
                s !== u && Ze(e, t, v, s, l, u);
            }
        Fd(e, $, P);
        return;
      case "option":
        for (var me in a)
          if ($ = a[me], a.hasOwnProperty(me) && $ != null && !l.hasOwnProperty(me))
            switch (me) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ze(
                  e,
                  t,
                  me,
                  null,
                  l,
                  $
                );
            }
        for (M in l)
          if ($ = l[M], P = a[M], l.hasOwnProperty(M) && $ !== P && ($ != null || P != null))
            switch (M) {
              case "selected":
                $ !== P && (Pe = !0), e.selected = $ && typeof $ != "function" && typeof $ != "symbol";
                break;
              default:
                Ze(
                  e,
                  t,
                  M,
                  $,
                  l,
                  P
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
          $ = a[xe], a.hasOwnProperty(xe) && $ != null && !l.hasOwnProperty(xe) && Ze(e, t, xe, null, l, $);
        for (H in l)
          if ($ = l[H], P = a[H], l.hasOwnProperty(H) && $ !== P && ($ != null || P != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if ($ != null)
                  throw Error(r(137, t));
                break;
              default:
                Ze(
                  e,
                  t,
                  H,
                  $,
                  l,
                  P
                );
            }
        return;
      default:
        if (bu(t)) {
          for (var De in a)
            $ = a[De], a.hasOwnProperty(De) && $ !== void 0 && !l.hasOwnProperty(De) && yf(
              e,
              t,
              De,
              void 0,
              l,
              $
            );
          for (G in l)
            $ = l[G], P = a[G], !l.hasOwnProperty(G) || $ === P || $ === void 0 && P === void 0 || yf(
              e,
              t,
              G,
              $,
              l,
              P
            );
          return;
        }
    }
    for (var B in a)
      $ = a[B], a.hasOwnProperty(B) && $ != null && !l.hasOwnProperty(B) && Ze(e, t, B, null, l, $);
    for (J in l)
      $ = l[J], P = a[J], !l.hasOwnProperty(J) || $ === P || $ == null && P == null || Ze(e, t, J, $, l, P);
  }
  function ap(e) {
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
  function zb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var s = a[l], u = s.transferSize, v = s.initiatorType, S = s.duration;
        if (u && S && ap(v)) {
          for (v = 0, S = s.responseEnd, l += 1; l < a.length; l++) {
            var M = a[l], H = M.startTime;
            if (H > S) break;
            var G = M.transferSize, J = M.initiatorType;
            G && ap(J) && (M = M.responseEnd, v += G * (M < S ? 1 : (S - H) / (M - H)));
          }
          if (--l, t += 8 * (u + v) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var bf = null, xf = null;
  function Do(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function lp(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ip(e, t) {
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
  function op(e, t, a, l) {
    return a = Do(
      a
    ).createElement(e), a[mt] = l, a[zt] = t, It(a, e, t), kt(a), a;
  }
  function Sf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var _f = null;
  function $b() {
    var e = window.event;
    return e && e.type === "popstate" ? e === _f ? !1 : (_f = e, !0) : (_f = null, !1);
  }
  var Af = typeof setTimeout == "function" ? setTimeout : void 0, Lb = typeof clearTimeout == "function" ? clearTimeout : void 0, rp = typeof Promise == "function" ? Promise : void 0, sp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Af, Bb = typeof queueMicrotask == "function" ? queueMicrotask : typeof rp < "u" ? function(e) {
    return rp.resolve(null).then(e).catch(Hb);
  } : Af;
  function Hb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Za(e) {
    return e === "head";
  }
  function up(e, t) {
    var a = t, l = 0;
    do {
      var s = a.nextSibling;
      if (e.removeChild(a), s && s.nodeType === 8)
        if (a = s.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(s), Oi(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          Of(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, Of(a);
          for (var u = a.firstChild; u; ) {
            var v = u.nextSibling, S = u.nodeName;
            u[Xi] || S === "SCRIPT" || S === "STYLE" || S === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = v;
          }
        } else
          a === "body" && Of(e.ownerDocument.body);
      a = s;
    } while (a);
    Oi(t);
  }
  function cp(e, t) {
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
  function fp(e, t, a) {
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
  function dp(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Ib(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function Cf(e) {
    var t = e.getBoundingClientRect(), a = getComputedStyle(e);
    return Ib(t, a, e);
  }
  function qb(e) {
    return e.documentElement.clientHeight;
  }
  function Pb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Vb(e, t, a, l, s, u, v, S, M) {
    var H = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var G = H.startViewTransition({
        update: function() {
          var $ = H.defaultView, P = $.navigation && $.navigation.transition, me = H.fonts.status;
          l();
          var xe = [];
          if (me === "loaded" && (qb(H), H.fonts.status === "loading" && xe.push(H.fonts.ready)), me = xe.length, e !== null)
            for (var De = e.suspenseyImages, B = 0, R = 0; R < De.length; R++) {
              var q = De[R];
              if (!q.complete) {
                var Z = q.getBoundingClientRect();
                if (0 < Z.bottom && 0 < Z.right && Z.top < $.innerHeight && Z.left < $.innerWidth) {
                  if (B += Rp(q), B > ks) {
                    xe.length = me;
                    break;
                  }
                  q = new Promise(
                    Pb.bind(q)
                  ), xe.push(q);
                }
              }
            }
          if (0 < xe.length)
            return $ = Promise.race([
              Promise.all(xe),
              new Promise(function(pe) {
                return setTimeout(pe, 500);
              })
            ]).then(s, s), (P ? Promise.allSettled([P.finished, $]) : $).then(u, u);
          if (s(), P)
            return P.finished.then(
              u,
              u
            );
          u();
        },
        types: a
      });
      H.__reactViewTransition = G;
      var J = [];
      return G.ready.then(
        function() {
          for (var $ = H.documentElement.getAnimations({
            subtree: !0
          }), P = 0; P < $.length; P++) {
            var me = $[P], xe = me.effect, De = xe.pseudoElement;
            if (De != null && De.startsWith("::view-transition")) {
              J.push(me), me = xe.getKeyframes();
              for (var B = De = void 0, R = !0, q = 0; q < me.length; q++) {
                var Z = me[q], pe = Z.width;
                if (De === void 0) De = pe;
                else if (De !== pe) {
                  R = !1;
                  break;
                }
                if (pe = Z.height, B === void 0) B = pe;
                else if (B !== pe) {
                  R = !1;
                  break;
                }
                delete Z.width, delete Z.height, Z.transform === "none" && delete Z.transform;
              }
              R && De !== void 0 && B !== void 0 && (xe.setKeyframes(me), R = getComputedStyle(
                xe.target,
                xe.pseudoElement
              ), R.width !== De || R.height !== B) && (R = me[0], R.width = De, R.height = B, R = me[me.length - 1], R.width = De, R.height = B, xe.setKeyframes(me));
            }
          }
          v();
        },
        function($) {
          H.__reactViewTransition === G && (H.__reactViewTransition = null);
          try {
            if (typeof $ == "object" && $ !== null)
              switch ($.name) {
                case "InvalidStateError":
                  ($.message === "View transition was skipped because document visibility state is hidden." || $.message === "Skipping view transition because document visibility state has become hidden." || $.message === "Skipping view transition because viewport size changed." || $.message === "Transition was aborted because of invalid state") && ($ = null);
              }
            $ !== null && M($);
          } finally {
            l(), s(), v();
          }
        }
      ), G.finished.finally(function() {
        for (var $ = 0; $ < J.length; $++)
          J[$].cancel();
        H.__reactViewTransition === G && (H.__reactViewTransition = null), S();
      }), G;
    } catch {
      return l(), s(), v(), null;
    }
  }
  function Ol(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ol.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : z({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ol.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, a = e.getAnimations({ subtree: !0 }), l = [], s = 0; s < a.length; s++) {
      var u = a[s].effect;
      u !== null && u.target === e && u.pseudoElement === t && l.push(a[s]);
    }
    return l;
  }, Ol.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function mp(e) {
    return {
      name: e,
      group: new Ol("group", e),
      imagePair: new Ol("image-pair", e),
      old: new Ol("old", e),
      new: new Ol("new", e)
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
      if (hp(u, e, t, a) === -1) {
        var v = this, S = t;
        a != null && typeof a != "boolean" && a.once === !0 && (S = function(M) {
          v.removeEventListener(
            e,
            t,
            a
          ), typeof t == "function" ? t.call(this, M) : t.handleEvent(M);
        }), l !== null && (s = v.removeEventListener.bind(
          v,
          e,
          t,
          a
        ), l.addEventListener("abort", s, { once: !0 }), s = l.removeEventListener.bind(l, "abort", s)), l = Ei(a), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: S,
          cleanup: s
        }), y(
          this._fragmentFiber.child,
          !1,
          Gb,
          e,
          S,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Gb(e, t, a, l) {
    return O(e).addEventListener(
      t,
      a,
      l
    ), !1;
  }
  bn.prototype.removeEventListener = function(e, t, a) {
    var l = this._eventListeners;
    if (l !== null && (t = hp(
      l,
      e,
      t,
      a
    ), t !== -1)) {
      var s = l[t];
      a = s.attachedListener;
      var u = s.cleanup;
      s = Ei(s.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        Yb,
        e,
        a,
        s
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function Yb(e, t, a, l) {
    return O(e).removeEventListener(
      t,
      a,
      l
    ), !1;
  }
  function Ei(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function gp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function hp(e, t, a, l) {
    if (e.length === 0) return -1;
    l = gp(l);
    for (var s = 0; s < e.length; s++) {
      var u = e[s];
      if (u.type === t && u.listener === a && gp(u.optionsOrUseCapture) === l)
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
            Ei(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), a)
        for (s = 0; s < a.length; s++)
          u = a[s], l.removeEventListener(
            u.type,
            u.attachedListener,
            Ei(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, bn.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      pp,
      e,
      void 0,
      void 0
    );
  };
  function pp(e, t) {
    return e.tag === 6 ? !1 : (e = O(e), lx(e, t));
  }
  bn.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      Ef,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !pp(t[a], e); a--) ;
  };
  function Ef(e, t) {
    return t.push(e), !1;
  }
  bn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = O(e), e = Do(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      Xb,
      e,
      void 0,
      void 0
    ));
  };
  function Xb(e, t) {
    return e.tag === 6 ? !1 : (e = O(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  bn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Fb,
      e,
      void 0,
      void 0
    );
  };
  function Fb(e, t) {
    return e.tag === 6 || (e = O(e), t.observe(e)), !1;
  }
  bn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        Kb,
        e,
        void 0,
        void 0
      );
      for (var a = t = 0; a < Bn.length; a++) {
        var l = Bn[a];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : Bn[t++] = l;
      }
      Bn.length = t;
    }
  };
  function Kb(e, t) {
    return e.tag === 6 || (e = O(e), t.unobserve(e)), !1;
  }
  var Bn = [], Nf = !1;
  function Qb(e, t, a) {
    Bn.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), Nf || (Nf = !0, ix(function() {
      Nf = !1;
      var l = Bn;
      Bn = [];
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
      Zb,
      e,
      void 0,
      void 0
    ), e;
  };
  function Zb(e, t) {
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
      Ef,
      a,
      void 0,
      void 0
    );
    var l = O(t);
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
      return a === e ? s = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = D(t)[1], a === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (e = O(a).compareDocumentPosition(
        e
      ), s = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = O(a[0]), s = O(a[a.length - 1]);
    var u = _(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var v = t.compareDocumentPosition(e), S = s.compareDocumentPosition(e), M = v & Node.DOCUMENT_POSITION_CONTAINED_BY || S & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return S = l && u && v & Node.DOCUMENT_POSITION_FOLLOWING && S & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && s === e || M || S ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && s === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : v, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Jb(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Jb(e, t, a, l, s) {
    var u = cl(s);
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
      T
    ), t === null ? t = !1 : (y(
      t,
      !0,
      A,
      u,
      a
    ), u = K, K = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = j(
      l,
      u,
      T
    ), t === null ? t = !1 : (y(
      t,
      !0,
      k,
      u,
      l
    ), u = K, E = K = null, t = u !== null)), t) : !1;
  }
  function vp(e, t) {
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
      Ef,
      t,
      void 0,
      void 0
    );
    var a = e !== !1;
    if (t.length === 0) {
      var l = D(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || b(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = O(l), vp(e, a);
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
      s.tag === 6 ? (s = O(s), vp(s, a)) : O(s).scrollIntoView(e), l += a ? -1 : 1;
    }
  };
  function Wb(e, t) {
    return e = O(e), yp(e, t), !1;
  }
  function yp(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function bp(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        e.addEventListener(
          s.type,
          s.attachedListener,
          Ei(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(u) {
      for (var v = 0, S = 0; S < Bn.length; S++) {
        var M = Bn[S];
        (M.fragmentInstance !== t || M.observer !== u || M.instance !== e) && (Bn[v++] = M);
      }
      Bn.length = v, u.observe(e);
    }), yp(e, t));
  }
  function ex(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        e.removeEventListener(
          s.type,
          s.attachedListener,
          Ei(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(u) {
      typeof u.rootMargin == "string" ? Qb(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Tf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Tf(a), vr(a);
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
  function tx(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var s = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Xi])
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
  function nx(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = kn(e.nextSibling), e === null)) return null;
    return e;
  }
  function xp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = kn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Mf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function kf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function ax(e, t) {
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
  var Df = null;
  function Sp(e) {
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
  function _p(e) {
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
  function lx(e, t) {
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
  function ix(e) {
    sp(function() {
      sp(function(t) {
        return e(t);
      });
    });
  }
  function Ap(e, t, a) {
    switch (t = Do(a), e) {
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
  function Cp(e, t, a) {
    for (var l in a) {
      var s = a[l];
      a.hasOwnProperty(l) && s != null && Ze(e, t, l, null, jb, s);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Xn && (e.onclick = null), vr(e);
  }
  function Of(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    vr(e);
  }
  var Dn = /* @__PURE__ */ new Map(), Ep = /* @__PURE__ */ new Set();
  function Oo(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var xa = ye.d;
  ye.d = {
    f: ox,
    r: rx,
    D: sx,
    C: ux,
    L: cx,
    m: fx,
    X: mx,
    S: dx,
    M: gx
  };
  function ox() {
    var e = xa.f(), t = xs();
    return e || t;
  }
  function rx(e) {
    var t = Vl(e);
    t !== null && t.tag === 5 && t.type === "form" ? Tg(t) : xa.r(e);
  }
  var Ni = typeof document > "u" ? null : document;
  function Np(e, t, a) {
    var l = Ni;
    if (l && typeof t == "string" && t) {
      var s = _n(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof a == "string" && (s += '[crossorigin="' + a + '"]'), Ep.has(s) || (Ep.add(s), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(s) === null && (t = l.createElement("link"), It(t, "link", e), kt(t), l.head.appendChild(t)));
    }
  }
  function sx(e) {
    xa.D(e), Np("dns-prefetch", e, null);
  }
  function ux(e, t) {
    xa.C(e, t), Np("preconnect", e, t);
  }
  function cx(e, t, a) {
    xa.L(e, t, a);
    var l = Ni;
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
          u = Ti(e);
          break;
        case "script":
          u = Mi(e);
      }
      if (!(Dn.has(u) || (e = z(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), Dn.set(u, e), l.querySelector(s) !== null || t === "style" && l.querySelector(wo(u)) || t === "script" && l.querySelector(Ro(u))))) {
        var v = l.createElement("link");
        It(v, "link", e), t === "style" && (v[pr] = !0, v.onload = v.onerror = function() {
          Bd(v);
        }), kt(v), l.head.appendChild(v);
      }
    }
  }
  function fx(e, t) {
    xa.m(e, t);
    var a = Ni;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + _n(l) + '"][href="' + _n(e) + '"]', u = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Mi(e);
      }
      if (!Dn.has(u) && (e = z({ rel: "modulepreload", href: e }, t), Dn.set(u, e), a.querySelector(s) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Ro(u)))
              return;
        }
        l = a.createElement("link"), It(l, "link", e), kt(l), a.head.appendChild(l);
      }
    }
  }
  function dx(e, t, a) {
    xa.S(e, t, a);
    var l = Ni;
    if (l && e) {
      var s = Gl(l).hoistableStyles, u = Ti(e);
      t = t || "default";
      var v = s.get(u);
      if (!v) {
        var S = { loading: 0, preload: null };
        if (v = l.querySelector(
          wo(u)
        ))
          S.loading = 5;
        else {
          e = z(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = Dn.get(u)) && wf(e, a);
          var M = v = l.createElement("link");
          kt(M), It(M, "link", e), M._p = new Promise(function(H, G) {
            M.onload = H, M.onerror = G;
          }), M.addEventListener("load", function() {
            S.loading |= 1;
          }), M.addEventListener("error", function() {
            S.loading |= 2;
          }), S.loading |= 4, Ts(v, t, l);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: S
        }, s.set(u, v);
      }
    }
  }
  function mx(e, t) {
    xa.X(e, t);
    var a = Ni;
    if (a && e) {
      var l = Gl(a).hoistableScripts, s = Mi(e), u = l.get(s);
      u || (u = a.querySelector(Ro(s)), u || (e = z({ src: e, async: !0 }, t), (t = Dn.get(s)) && Rf(e, t), u = a.createElement("script"), kt(u), It(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function gx(e, t) {
    xa.M(e, t);
    var a = Ni;
    if (a && e) {
      var l = Gl(a).hoistableScripts, s = Mi(e), u = l.get(s);
      u || (u = a.querySelector(Ro(s)), u || (e = z({ src: e, async: !0, type: "module" }, t), (t = Dn.get(s)) && Rf(e, t), u = a.createElement("script"), kt(u), It(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function Tp(e, t, a, l) {
    var s = (s = pt.current) ? Oo(s) : null;
    if (!s) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Ti(a.href), t = Gl(
          s
        ).hoistableStyles, l = t.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Ti(a.href);
          var u = Gl(
            s
          ).hoistableStyles, v = u.get(e);
          if (v || (s = s.ownerDocument || s, v = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, v), (u = s.querySelector(
            wo(e)
          )) ? u._p || (v.instance = u, v.state.loading = 5) : (u = Dn.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Dn.set(e, u)), hx(
            s,
            e,
            u,
            v.state
          ))), t && l === null)
            throw Error(r(528, ""));
          return v;
        }
        if (t && l !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = Mi(a), t = Gl(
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
  function Ti(e) {
    return 'href="' + _n(e) + '"';
  }
  function wo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Mp(e) {
    return z({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function hx(e, t, a, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[pr] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[pr] = !0, t.onload = t.onerror = Bd.bind(null, t), It(t, "link", a), kt(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Mi(e) {
    return '[src="' + _n(e) + '"]';
  }
  function Ro(e) {
    return "script[async]" + e;
  }
  function kp(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + _n(a.href) + '"]'
          );
          if (l)
            return t.instance = l, kt(l), l;
          var s = z({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), kt(l), It(l, "style", s), Ts(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          s = Ti(a.href);
          var u = e.querySelector(
            wo(s)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, kt(u), u;
          l = Mp(a), (s = Dn.get(s)) && wf(l, s), u = (e.ownerDocument || e).createElement("link"), kt(u);
          var v = u;
          return v._p = new Promise(function(S, M) {
            v.onload = S, v.onerror = M;
          }), It(u, "link", l), t.state.loading |= 4, Ts(u, a.precedence, e), t.instance = u;
        case "script":
          return u = Mi(a.src), (s = e.querySelector(
            Ro(u)
          )) ? (t.instance = s, kt(s), s) : (l = a, (s = Dn.get(u)) && (l = z({}, a), Rf(l, s)), e = e.ownerDocument || e, s = e.createElement("script"), kt(s), It(s, "link", l), e.head.appendChild(s), t.instance = s);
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
    ), s = l.length ? l[l.length - 1] : null, u = s, v = 0; v < l.length; v++) {
      var S = l[v];
      if (S.dataset.precedence === t) u = S;
      else if (u !== s) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function wf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Rf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ms = null;
  function Dp(e, t, a) {
    if (Ms === null) {
      var l = /* @__PURE__ */ new Map(), s = Ms = /* @__PURE__ */ new Map();
      s.set(a, l);
    } else
      s = Ms, l = s.get(a), l || (l = /* @__PURE__ */ new Map(), s.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), s = 0; s < a.length; s++) {
      var u = a[s];
      if (!(u[Xi] || u[mt] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var v = u.getAttribute(t) || "";
        v = e + v;
        var S = l.get(v);
        S ? S.push(u) : l.set(v, [u]);
      }
    }
    return l;
  }
  function jf(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function px(e, t, a) {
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
  function Op(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function wp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Rp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function jp(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Rp(t), e.suspenseyImages.push(t)), e = bx.bind(e), t.decode().then(e, e));
  }
  function vx(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var s = Ti(l.href), u = t.querySelector(
          wo(s)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = jo.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = u, kt(u);
          return;
        }
        u = t.ownerDocument || t, l = Mp(l), (s = Dn.get(s)) && wf(l, s), u = u.createElement("link"), kt(u);
        var v = u;
        v._p = new Promise(function(S, M) {
          v.onload = S, v.onerror = M;
        }), It(u, "link", l), a.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = jo.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var ks = 0;
  function yx(e, t) {
    return e.stylesheets && e.count === 0 && Os(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Os(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ks === 0 && (ks = 62500 * zb());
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
  function Up(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Os(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function jo() {
    this.count--, Up(this);
  }
  function bx() {
    this.imgCount--, Up(this);
  }
  var Ds = null;
  function Os(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ds = /* @__PURE__ */ new Map(), t.forEach(xx, e), Ds = null, jo.call(e));
  }
  function xx(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Ds.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Ds.set(e, a);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < s.length; u++) {
          var v = s[u];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (a.set(v.dataset.precedence, v), l = v);
        }
        l && a.set(null, l);
      }
      s = t.instance, v = s.getAttribute("data-precedence"), u = a.get(v) || l, u === l && a.set(null, s), a.set(v, s), this.count++, l = jo.bind(this), s.addEventListener("load", l), s.addEventListener("error", l), u ? u.parentNode.insertBefore(s, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var ki = {
    $$typeof: ne,
    Provider: null,
    Consumer: null,
    _currentValue: Ne,
    _currentValue2: Ne,
    _threadCount: 0
  };
  function Sx(e, t, a, l, s, u, v, S, M) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = st(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = st(0), this.hiddenUpdates = st(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = M, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function zp(e, t, a, l, s, u, v, S, M, H, G, J) {
    return e = new Sx(
      e,
      t,
      a,
      v,
      M,
      H,
      G,
      J,
      S
    ), t = 1, u === !0 && (t |= 24), u = ln(3, null, null, t), e.current = u, u.stateNode = e, t = Fu(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, Ju(u), e;
  }
  function $p(e) {
    return e ? (e = ti, e) : ti;
  }
  function Lp(e, t, a, l, s, u) {
    s = $p(s), l.context === null ? l.context = s : l.pendingContext = s, l = Ba(t), l.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (l.callback = u), a = Ha(e, l, t), a !== null && (un(a, e, t), co(a, e, t));
  }
  function Bp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Uf(e, t) {
    Bp(e, t), (e = e.alternate) && Bp(e, t);
  }
  function Hp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = gl(e, 67108864);
      t !== null && un(t, e, 67108864), Uf(e, 67108864);
    }
  }
  function Ip(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = yn();
      t = ka(t);
      var a = gl(e, t);
      a !== null && un(a, e, t), Uf(e, t);
    }
  }
  var Di = !0;
  function _x(e, t, a, l) {
    var s = ue.T;
    ue.T = null;
    var u = ye.p;
    try {
      ye.p = 2, zf(e, t, a, l);
    } finally {
      ye.p = u, ue.T = s;
    }
  }
  function Ax(e, t, a, l) {
    var s = ue.T;
    ue.T = null;
    var u = ye.p;
    try {
      ye.p = 8, zf(e, t, a, l);
    } finally {
      ye.p = u, ue.T = s;
    }
  }
  function zf(e, t, a, l) {
    if (Di) {
      var s = $f(l);
      if (s === null)
        vf(
          e,
          t,
          l,
          ws,
          a
        ), Pp(e, l);
      else if (Ex(
        s,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (Pp(e, l), t & 4 && -1 < Cx.indexOf(e)) {
        for (; s !== null; ) {
          var u = Vl(s);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var v = Q(u.pendingLanes);
                  if (v !== 0) {
                    var S = u;
                    for (S.pendingLanes |= 2, S.entangledLanes |= 2; v; ) {
                      var M = 1 << 31 - at(v);
                      S.entanglements[1] |= M, v &= ~M;
                    }
                    aa(u), (Ge & 6) === 0 && (vs = Yt() + 500, To(0));
                  }
                }
                break;
              case 31:
              case 13:
                S = gl(u, 2), S !== null && un(S, u, 2), xs(), Uf(u, 2);
            }
          if (u = $f(l), u === null && vf(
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
        vf(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function $f(e) {
    return e = Su(e), Lf(e);
  }
  var ws = null;
  function Lf(e) {
    if (ws = null, e = cl(e), e !== null) {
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
        switch (ur()) {
          case wn:
            return 2;
          case cr:
            return 8;
          case Il:
          case Ta:
            return 32;
          case Vi:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Bf = !1, Ja = null, Wa = null, el = null, Uo = /* @__PURE__ */ new Map(), zo = /* @__PURE__ */ new Map(), tl = [], Cx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Pp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ja = null;
        break;
      case "dragenter":
      case "dragleave":
        Wa = null;
        break;
      case "mouseover":
      case "mouseout":
        el = null;
        break;
      case "pointerover":
      case "pointerout":
        Uo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        zo.delete(t.pointerId);
    }
  }
  function $o(e, t, a, l, s, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [s]
    }, t !== null && (t = Vl(t), t !== null && Hp(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Ex(e, t, a, l, s) {
    switch (t) {
      case "focusin":
        return Ja = $o(
          Ja,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "dragenter":
        return Wa = $o(
          Wa,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "mouseover":
        return el = $o(
          el,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "pointerover":
        var u = s.pointerId;
        return Uo.set(
          u,
          $o(
            Uo.get(u) || null,
            e,
            t,
            a,
            l,
            s
          )
        ), !0;
      case "gotpointercapture":
        return u = s.pointerId, zo.set(
          u,
          $o(
            zo.get(u) || null,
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
  function Vp(e) {
    var t = cl(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = d(a), t !== null) {
            e.blockedOn = t, Yn(e.priority, function() {
              Ip(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, Yn(e.priority, function() {
              Ip(a);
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
      var a = $f(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        xu = l, a.target.dispatchEvent(l), xu = null;
      } else
        return t = Vl(a), t !== null && Hp(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Gp(e, t, a) {
    Rs(e) && a.delete(t);
  }
  function Nx() {
    Bf = !1, Ja !== null && Rs(Ja) && (Ja = null), Wa !== null && Rs(Wa) && (Wa = null), el !== null && Rs(el) && (el = null), Uo.forEach(Gp), zo.forEach(Gp);
  }
  function js(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Bf || (Bf = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      Nx
    )));
  }
  var Us = null;
  function Yp(e) {
    Us !== e && (Us = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Us === e && (Us = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], s = e[t + 2];
          if (typeof l != "function") {
            if (Lf(l || a) === null)
              continue;
            break;
          }
          var u = Vl(a);
          u !== null && (e.splice(t, 3), t -= 3, bc(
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
  function Oi(e) {
    function t(M) {
      return js(M, e);
    }
    Ja !== null && js(Ja, e), Wa !== null && js(Wa, e), el !== null && js(el, e), Uo.forEach(t), zo.forEach(t);
    for (var a = 0; a < tl.length; a++) {
      var l = tl[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < tl.length && (a = tl[0], a.blockedOn === null); )
      Vp(a), a.blockedOn === null && tl.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var s = a[l], u = a[l + 1], v = s[zt] || null;
        if (typeof u == "function")
          v || Yp(a);
        else if (v) {
          var S = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, v = u[zt] || null)
              S = v.formAction;
            else if (Lf(s) !== null) continue;
          } else S = v.action;
          typeof S == "function" ? a[l + 1] = S : (a.splice(l, 3), l -= 3), Yp(a);
        }
      }
  }
  function Xp() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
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
  function Hf(e) {
    this._internalRoot = e;
  }
  zs.prototype.render = Hf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, l = yn();
    Lp(a, l, e, t, null, null);
  }, zs.prototype.unmount = Hf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Lp(e.current, 2, null, e, null, null), xs(), t[oa] = null;
    }
  };
  function zs(e) {
    this._internalRoot = e;
  }
  zs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Yi();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < tl.length && t !== 0 && t < tl[a].priority; a++) ;
      tl.splice(a, 0, e), a === 0 && Vp(e);
    }
  };
  var Fp = i.version;
  if (Fp !== "19.3.1")
    throw Error(
      r(
        527,
        Fp,
        "19.3.1"
      )
    );
  ye.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = p(t), e = e !== null ? h(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Tx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ue,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var $s = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!$s.isDisabled && $s.supportsFiber)
      try {
        Ma = $s.inject(
          Tx
        ), Xt = $s;
      } catch {
      }
  }
  return Vo.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var a = !1, l = "", s = $g, u = Lg, v = Bg;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (v = t.onRecoverableError)), t = zp(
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
      v,
      Xp
    ), e[oa] = t.current, pf(e), new Hf(t);
  }, Vo.hydrateRoot = function(e, t, a) {
    if (!c(e)) throw Error(r(299));
    var l = !1, s = "", u = $g, v = Lg, S = Bg, M = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (s = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (v = a.onCaughtError), a.onRecoverableError !== void 0 && (S = a.onRecoverableError), a.formState !== void 0 && (M = a.formState)), t = zp(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      s,
      M,
      u,
      v,
      S,
      Xp
    ), t.context = $p(null), a = t.current, l = yn(), l = ka(l), s = Ba(l), s.callback = null, Ha(a, s, l), a = l, t.current.lanes = a, Ut(t, a), aa(t), e[oa] = t.current, pf(e), new zs(t);
  }, Vo.version = "19.3.1", Vo;
}
var zv;
function nE() {
  if (zv) return Wf.exports;
  zv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), Wf.exports = tE(), Wf.exports;
}
var q0 = nE();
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
  const [i, o] = ot.useState(n.initialExpanded ?? !1), [r, c] = ot.useState(!1), [f, d] = ot.useState(ar(n.theme)), m = ot.useRef(null), g = n.theme ? ar(n.theme) : f, p = (A) => {
    var k;
    d(A), (k = n.onThemeChange) == null || k.call(n, A);
  }, h = n.messages ?? n.initialMessages ?? [], y = (n.customViews ?? []).filter((A) => A.slot === "stage"), b = (n.customViews ?? []).filter((A) => A.slot === "drawer_tab"), _ = n.syncStatus ?? "idle", D = lE(_), x = _ === "sync_failed" || h.some((A) => A.role === "assistant" && A.status === "sync_failed"), O = (E = [...h].reverse().find((A) => A.role === "assistant" && A.status === "sync_failed")) == null ? void 0 : E.turnUid;
  ot.useEffect(() => {
    n.registerController({
      setExpanded: (A) => {
        var k;
        o(A), (k = n.onExpandChange) == null || k.call(n, A);
      },
      clearMarkdownCache: () => {
      }
    });
  }, [n.registerController, n.onExpandChange]), ot.useEffect(() => {
    if (!i) return;
    const A = window.visualViewport;
    if (!A) return;
    let k = 0;
    const T = () => {
      k = 0;
      const z = m.current;
      z && (z.style.height = `${Math.round(A.height)}px`, z.style.top = `${Math.round(A.offsetTop)}px`);
    }, j = () => {
      k === 0 && (k = window.requestAnimationFrame(T));
    };
    return T(), A.addEventListener("resize", j), A.addEventListener("scroll", j), () => {
      A.removeEventListener("resize", j), A.removeEventListener("scroll", j), k !== 0 && window.cancelAnimationFrame(k);
    };
  }, [i]);
  const K = (A) => {
    var k;
    o(A), (k = n.onExpandChange) == null || k.call(n, A);
  };
  if (!i) {
    const A = _ === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : _ === "stale" || _ === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ C.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "data-mvu-theme": g,
        "aria-label": "Open MVU Core Studio",
        onClick: () => K(!0),
        children: [
          /* @__PURE__ */ C.jsx("span", { className: A }),
          /* @__PURE__ */ C.jsx("span", { children: "MVU" })
        ]
      }
    );
  }
  return /* @__PURE__ */ C.jsxs(
    "div",
    {
      ref: m,
      className: "mvu-overlay",
      "data-mvu-overlay": "true",
      "data-mvu-theme": g,
      children: [
        /* @__PURE__ */ C.jsxs("header", { className: "mvu-header", children: [
          /* @__PURE__ */ C.jsxs("div", { className: "mvu-title-group", children: [
            /* @__PURE__ */ C.jsxs("div", { className: "mvu-title-row", children: [
              /* @__PURE__ */ C.jsx("h1", { className: "mvu-title", children: "MVU Core Studio · 集合控制台" }),
              /* @__PURE__ */ C.jsx(
                "span",
                {
                  className: `mvu-pill mvu-pill-${D.tone}`,
                  "data-mvu-sync-badge": _,
                  children: D.label
                }
              )
            ] }),
            /* @__PURE__ */ C.jsx("p", { className: "mvu-subtitle", children: n.hostLabel })
          ] }),
          /* @__PURE__ */ C.jsxs("div", { className: "mvu-header-actions", children: [
            x && n.onRetryFailed ? /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                "data-mvu-retry-badge": "true",
                onClick: () => {
                  var A;
                  return (A = n.onRetryFailed) == null ? void 0 : A.call(n, O);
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
                onClick: () => K(!1),
                children: "收起控制台"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ C.jsx(
          BC,
          {
            summary: n.stageSummary ?? "等待状态初始化…",
            ...n.stageCues ? { cues: n.stageCues } : {},
            ...n.budgetWarning !== void 0 ? { budgetWarning: n.budgetWarning } : {},
            ...n.walNotice !== void 0 ? { walNotice: n.walNotice } : {}
          }
        ),
        y.length > 0 && n.createCustomViewBridge ? /* @__PURE__ */ C.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: y.map((A) => /* @__PURE__ */ C.jsx(
          hd,
          {
            renderer: A,
            bridge: n.createCustomViewBridge(A)
          },
          A.id
        )) }) : null,
        n.stagedDraft ? /* @__PURE__ */ C.jsx(
          LC,
          {
            stagedDraft: n.stagedDraft,
            ...n.onDiscardStagedDraft ? { onDiscard: n.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ C.jsx("div", { className: "mvu-console-body", "data-mvu-console-body": "true", children: /* @__PURE__ */ C.jsx(
          PC,
          {
            open: !0,
            inline: !0,
            onClose: () => K(!1),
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
            onThemeChange: p,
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
  const p = q0.createRoot(f), h = () => {
    p.render(
      /* @__PURE__ */ C.jsx(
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
      y || (y = !0, m.clearMarkdownCache(), o.removeEventListener("keydown", d, !1), o.removeEventListener("keyup", d, !1), o.removeEventListener("keypress", d, !1), p.unmount(), o.remove());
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
    socketVersion: wx,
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
}, V0 = /* @__PURE__ */ new WeakMap();
function $v() {
  if (typeof globalThis.AbortController != "function")
    return vd();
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
  return V0.set(o, n.signal), {
    signal: o,
    abort(r) {
      n.abort(r);
    }
  };
}
function fE(n) {
  return V0.get(n);
}
function Nt(n) {
  return typeof n != "object" || n === null || Array.isArray(n) ? null : Object.prototype.toString.call(n) === "[object Object]" ? n : null;
}
function ol(n, i) {
  if (!n) return;
  const o = n[i];
  return typeof o == "string" && o.trim().length > 0 ? o.trim() : void 0;
}
function G0(n) {
  const i = Nt(n.extensionSettings), o = Nt(i == null ? void 0 : i[lu]);
  if (!o) return cE;
  const r = typeof o.subApiProfileId == "string" ? o.subApiProfileId.trim() : "", c = !!o.externalKeyboardEnterSend, f = ar(typeof o.theme == "string" ? o.theme : void 0), d = Nt(o.expandedByCharacter), m = {};
  if (d)
    for (const [x, O] of Object.entries(d))
      typeof O == "boolean" && (m[x] = O);
  const g = typeof o.paintApiProfileId == "string" ? o.paintApiProfileId.trim() : "", p = o.includePluginGmPrompts === !0, h = typeof o.subApiExtraNote == "string" ? o.subApiExtraNote : "", y = {}, b = Nt(o.subApiPromptOverrides);
  if (b)
    for (const [x, O] of Object.entries(b)) {
      const K = Nt(O);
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
  ]), D = [];
  if (Array.isArray(o.subApiCustomPrompts))
    for (const x of o.subApiCustomPrompts) {
      const O = Nt(x);
      if (!O) continue;
      const K = ol(O, "id"), E = typeof O.slot == "string" && _.has(O.slot) ? O.slot : null, A = typeof O.content == "string" ? O.content : "";
      K && E && D.push({
        id: K,
        slot: E,
        enabled: O.enabled !== !1,
        content: A
      });
    }
  return {
    subApiProfileId: r,
    paintApiProfileId: g,
    expandedByCharacter: m,
    externalKeyboardEnterSend: c,
    theme: f,
    includePluginGmPrompts: p,
    subApiExtraNote: h,
    subApiPromptOverrides: y,
    subApiCustomPrompts: D
  };
}
function dE(n, i) {
  const o = G0(n), r = {
    subApiProfileId: i.subApiProfileId ?? o.subApiProfileId,
    paintApiProfileId: i.paintApiProfileId ?? o.paintApiProfileId,
    expandedByCharacter: i.expandedByCharacter ?? o.expandedByCharacter,
    externalKeyboardEnterSend: i.externalKeyboardEnterSend ?? o.externalKeyboardEnterSend,
    theme: i.theme !== void 0 ? ar(i.theme) : o.theme,
    includePluginGmPrompts: i.includePluginGmPrompts ?? o.includePluginGmPrompts,
    subApiExtraNote: i.subApiExtraNote ?? o.subApiExtraNote,
    subApiPromptOverrides: i.subApiPromptOverrides ?? o.subApiPromptOverrides,
    subApiCustomPrompts: i.subApiCustomPrompts ?? o.subApiCustomPrompts
  }, c = Nt(n.extensionSettings);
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
function Lv(n) {
  const i = Nt(n.extensionSettings), o = Nt(i == null ? void 0 : i.connectionManager), r = o == null ? void 0 : o.profiles;
  if (!Array.isArray(r))
    return [];
  const c = /* @__PURE__ */ new Set(), f = [];
  for (const d of r) {
    const m = Nt(d), g = ol(m, "id");
    if (!g || c.has(g)) continue;
    c.add(g);
    const p = ol(m, "name") ?? g, h = ol(m, "model");
    f.push({
      id: g,
      label: h ? `${p} (${h})` : p
    });
  }
  return f;
}
function ad(n) {
  return typeof n.characterId == "number" || typeof n.characterId == "string" ? String(n.characterId) : "default";
}
function ld(n, i, o) {
  let r = i;
  if (r === void 0 && Array.isArray(n.characters) && n.characterId !== void 0) {
    const d = typeof n.characterId == "number" ? n.characterId : Number.parseInt(n.characterId, 10);
    Number.isInteger(d) && d >= 0 && d < n.characters.length && (r = n.characters[d]);
  }
  const c = r !== void 0 ? D1(r) : null, f = o !== void 0 ? O1(o) : null;
  return w1({
    ...c && c.ok ? { card: c.data } : {},
    ...f && f.ok ? { worldbook: f.data } : {}
  });
}
function mE(n, i) {
  const o = ol(n, "mvu_state_payload");
  return o ? i.decode(o) : null;
}
function gE(n, i, o) {
  const r = [], c = [], f = [], d = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < n.length; g++) {
    const p = n[g];
    if (!p) continue;
    const h = p.is_system ? "system" : p.is_user ? "user" : "assistant", y = typeof p.send_date == "string" ? p.send_date : "", b = typeof p.mes == "string" ? p.mes : "", _ = Nt(p.extra);
    let D = ol(_, "mvu_turn_uid");
    if (!D && Array.isArray(p.swipe_info))
      for (const te of p.swipe_info) {
        const se = Nt(te == null ? void 0 : te.extra), ae = ol(se, "mvu_turn_uid");
        if (ae) {
          D = ae;
          break;
        }
      }
    if (D || (D = Ko("turn", `${o}|${g}|${y}`)), h !== "assistant") {
      const te = {
        turnUid: D,
        role: h,
        status: "idle",
        content: b,
        state: null,
        sendDate: y
      };
      r.push(te), d.set(D, g), f.push({
        id: `${D}-${g}`,
        role: h,
        text: b,
        turnUid: D
      });
      continue;
    }
    const x = Array.isArray(p.swipes) && p.swipes.length > 0 ? p.swipes : [b], O = typeof p.swipe_id == "number" && p.swipe_id >= 0 && p.swipe_id < x.length ? p.swipe_id : 0, K = /* @__PURE__ */ new Set(), E = [], A = [];
    for (let te = 0; te < x.length; te++) {
      const se = x[te] ?? "", ae = Array.isArray(p.swipe_info) ? p.swipe_info[te] : void 0, ce = Nt(ae == null ? void 0 : ae.extra) ?? (te === O ? _ : null), ge = typeof (ae == null ? void 0 : ae.send_date) == "string" && ae.send_date.length > 0 ? ae.send_date : y;
      let X = ol(ce, "mvu_swipe_uid") ?? "", ee = !1;
      (!X || K.has(X)) && (X && K.has(X) && (ee = !0, m.push(g)), X = Ko(
        "swipe",
        `${D}|${te}|${ge}|${xn(se)}`
      )), K.add(X);
      let W = ee ? null : mE(ce, i);
      const re = xn(se);
      let V = "idle";
      W ? W.meta.contentFingerprint !== re ? V = "stale" : V = W.meta.status : ee && (V = "syncing_state", W = null), E.push({
        swipeUid: X,
        mirroredTurnUid: D,
        sendDate: ge,
        content: se,
        contentFingerprint: re,
        status: V,
        state: W
      }), A.push({
        swipeIndex: te,
        sendDate: ge,
        content: se,
        existingEnvelope: W
      });
    }
    const k = E[O] ?? E[0], T = k ? k.content : b, j = k ? k.state : null, z = k ? k.status : "idle", Y = k ? k.swipeUid : `${D}_s0`, oe = {
      turnUid: D,
      role: "assistant",
      status: z,
      content: T,
      state: j,
      activeSwipeUid: Y,
      sendDate: (k == null ? void 0 : k.sendDate) ?? y,
      swipes: E
    };
    r.push(oe), d.set(D, g), c.push({
      messageIndex: g,
      role: "assistant",
      sendDate: (k == null ? void 0 : k.sendDate) ?? y,
      content: T,
      activeSwipeIndex: O,
      swipes: A,
      existingEnvelope: j
    }), f.push({
      id: `${D}-${Y}`,
      role: "assistant",
      text: T,
      turnUid: D,
      status: z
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
function id(n, i, o) {
  var h;
  let r, c = 0;
  if (i.state) {
    const y = o.encode(i.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    r = y.payload, c = y.byteLength;
  }
  const f = i.activeSwipeUid ?? `${i.turnUid}_s0`, d = Hx(i.turnUid, f, r);
  Nt(n.extra) || (n.extra = {});
  const m = Nt(n.extra);
  m && (m.mvu_turn_uid = d.mvu_turn_uid, m.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? m.mvu_state_payload = d.mvu_state_payload : delete m.mvu_state_payload);
  const g = Array.isArray(n.swipes) ? n.swipes.length : 0, p = typeof n.swipe_id == "number" && n.swipe_id >= 0 ? n.swipe_id : 0;
  if (g > 0 || Array.isArray(n.swipe_info)) {
    const y = Math.max(g, ((h = n.swipe_info) == null ? void 0 : h.length) ?? 0, p + 1);
    Array.isArray(n.swipe_info) || (n.swipe_info = []);
    for (let b = 0; b < y; b++) {
      n.swipe_info[b] || (n.swipe_info[b] = {});
      const _ = n.swipe_info[b];
      if (!_) continue;
      Nt(_.extra) || (_.extra = {});
      const D = Nt(_.extra);
      D && (D.mvu_turn_uid = i.turnUid, b === p && (D.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? D.mvu_state_payload = d.mvu_state_payload : delete D.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: c };
}
function Y0(n) {
  if (typeof n == "string") return n;
  const i = Nt(n);
  if (!i) return "";
  if (typeof i.content == "string") return i.content;
  if (typeof i.text == "string") return i.text;
  if (Array.isArray(i.choices) && i.choices.length > 0) {
    const o = Nt(i.choices[0]), r = Nt(o == null ? void 0 : o.message);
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
        rawText: Y0(g),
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
          o.map((p) => ({ role: p.role, content: p.content })),
          d,
          { stream: !1, extractData: !0, includePreset: !1 }
        );
        return Y0(g);
      }
      const m = r.generateQuietPrompt;
      if (typeof m == "function") {
        const g = o.map((h) => `[${h.role}]
${h.content}`).join(`

`), p = await n.runWithQuietReentrancyGuard(
          () => m({
            quietPrompt: g,
            quietToLoud: !1,
            skipWIAN: !0
          })
        );
        return typeof p == "string" ? p : "";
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
    const p = /* @__PURE__ */ new Set();
    let h = 0;
    const y = ar(m);
    for (const b of d) {
      const _ = yE(b.content, i);
      if (_.length === 0) {
        r(b.messageIndex);
        continue;
      }
      const D = g.querySelector(`.mes[mesid="${b.messageIndex}"]`);
      if (!D)
        continue;
      p.add(b.messageIndex);
      const x = `${y}:${xn(b.content)}`, O = o.get(b.messageIndex);
      if (O && O.fingerprint === x && O.hostEl.isConnected) {
        h++;
        continue;
      }
      O && r(b.messageIndex);
      const K = document.createElement("div");
      K.setAttribute("data-mvu-floor-card-host", String(b.messageIndex));
      const E = K.attachShadow({ mode: "open" }), A = document.createElement("style");
      A.textContent = vE, E.appendChild(A);
      const k = document.createElement("div");
      E.appendChild(k);
      const T = D.querySelector(".mes_text");
      T && T.parentNode ? T.parentNode.insertBefore(K, T.nextSibling) : D.appendChild(K);
      const j = q0.createRoot(k);
      j.render(ot.createElement(bE, { segments: _, theme: y, ...i ? { tagRegistry: i } : {} })), o.set(b.messageIndex, { hostEl: K, root: j, fingerprint: x }), h++;
    }
    for (const b of [...o.keys()])
      p.has(b) || r(b);
    return h;
  }, dispose: () => {
    for (const d of [...o.keys()])
      r(d);
  } };
}
function SE(n, i) {
  const o = (n || "Char").trim().replace(/[^\p{L}\p{N}_-]+/gu, "_").slice(0, 24) || "Char", r = xn(i || "default-chat").slice(0, 8);
  return `MVU_${o}_${r}`;
}
function Bv() {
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
      ...(c.keywords ?? []).map((p) => p.trim()).filter((p) => p.length > 0 && p !== f)
    ], g = c.chronicle && c.chronicle.length > 0 ? `
【近期经历】
${c.chronicle.map((p) => `- [${p.time || "近期"}] ${p.text}`).join(`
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
function Hv(n) {
  return (n.name ?? n.comment ?? "").trim();
}
function Iv(n, i) {
  const o = [...n];
  for (const r of i) {
    const c = Hv(r), f = o.findIndex((d) => Hv(d) === c);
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
      i.updateWorldbookWith(o, (g) => Iv(g, r))
    ), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: r.length };
  if (i.getWorldbook && i.replaceWorldbook) {
    let g = [];
    try {
      g = await Promise.resolve(i.getWorldbook(o));
    } catch {
      g = [];
    }
    const p = Iv(g, r);
    return await Promise.resolve(i.replaceWorldbook(o, p)), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: r.length };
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
function ji(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function qv(n) {
  if (!n) return null;
  const i = CE.exec(n);
  if (!i || !i[1]) return null;
  const o = i[1].trim(), r = o.indexOf("{"), c = o.lastIndexOf("}");
  if (r < 0 || c <= r) return null;
  try {
    const f = JSON.parse(o.slice(r, c + 1));
    if (ji(f))
      return f;
  } catch {
    return null;
  }
  return null;
}
function EE(n) {
  const i = {}, o = {}, r = {}, c = {}, f = {}, d = {}, m = n.环境;
  ji(m) && (typeof m.时间 == "string" && m.时间.trim() && (o.time = m.时间.trim(), d.time = m.时间.trim()), typeof m.地点 == "string" && m.地点.trim() && (o.location = m.地点.trim(), d.location = m.地点.trim()), typeof m.当前目标 == "string" && m.当前目标.trim() && (o.currentGoal = m.当前目标.trim()), typeof m.地点简记 == "string" && m.地点简记.trim() && (o.locationNote = m.地点简记.trim(), d.locationSummary = m.地点简记.trim()));
  const g = n.主角;
  if (ji(g)) {
    typeof g.金钱 == "number" && Number.isFinite(g.金钱) && (i.goldSet = Math.max(0, Math.floor(g.金钱)));
    const _ = g.精力或法力 ?? g.精力 ?? g.法力;
    typeof _ == "number" && Number.isFinite(_) && (c.mpSet = Math.max(0, Math.floor(_))), typeof g.当前武器 == "string" && g.当前武器.trim() && (f.equippedWeapon = g.当前武器.trim(), c.weapon = g.当前武器.trim()), typeof g.当前防具 == "string" && g.当前防具.trim() && (f.equippedArmor = g.当前防具.trim(), c.armor = g.当前防具.trim());
    for (const [D, x] of Object.entries(g))
      D.endsWith("(底线)") && typeof x == "number" && Number.isFinite(x) && (r[D] = { current: Math.max(0, Math.round(x)) });
  }
  const p = n.道具;
  if (ji(p)) {
    const _ = {};
    for (const [D, x] of Object.entries(p))
      typeof x == "number" && Number.isFinite(x) && x > 0 && (_[D] = Math.floor(x));
    Object.keys(_).length > 0 && (f.inventorySet = _);
  }
  const h = n.状态Buff;
  if (ji(h)) {
    const _ = {};
    for (const [D, x] of Object.entries(h))
      typeof x == "string" && x.trim() && (_[D] = x.trim());
    Object.keys(_).length > 0 && (i.buffsSet = _);
  }
  const y = n.技能;
  if (ji(y)) {
    const _ = {};
    for (const [D, x] of Object.entries(y))
      typeof x == "string" && x.trim() && (_[D] = x.trim());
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
function kE(n, i) {
  var ul;
  const o = typeof n == "function" ? n : () => n, r = i && typeof i == "object" && "nodeType" in i ? { mountTarget: i } : i ?? {}, c = lu, f = r.scheduler ?? ME(), d = ou(), m = o();
  let g = ld(m);
  const p = Gv({
    createAbortController: $v
  }), h = p1({
    world: g,
    codec: d,
    tokenManager: p
  }), y = a0(), b = QC(), _ = uE(P0()), D = zC(), x = /* @__PURE__ */ new Map(), O = [];
  let K = 0, E = !1, A = [], k = /* @__PURE__ */ new Map(), T = [], j = [], z = !1, Y = "idle", oe = `WAL 就绪 (${b.getBackend()})`;
  const te = async (L) => {
    K++;
    try {
      return await L();
    } finally {
      K--;
    }
  }, se = () => G0(o()), ae = (L) => dE(o(), L), ce = hE({
    getFreshContext: o,
    getSettings: se,
    runWithQuietReentrancyGuard: te
  }), ge = gS({
    scheduler: f,
    createAbortController: $v,
    requestSubApi: ce,
    debounceMs: r.debounceMs ?? iu,
    ...r.timeoutMs !== void 0 ? { timeoutMs: r.timeoutMs } : {},
    ...r.maxRetries !== void 0 ? { maxRetries: r.maxRetries } : {},
    diagnostics: y,
    validateToken: (L) => p.validate(L)
  }), ne = (L) => {
    const F = o();
    typeof F.setExtensionPrompt == "function" && F.setExtensionPrompt(c, L, 1, 0);
  }, X = (L) => {
    if (h.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const F = h.formatSummaries(L), Q = Object.values(F).filter((be) => be.length > 0);
    return Q.length > 0 ? Q.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, ee = () => {
    const L = Ri(A, "normal", A.length);
    return L.ancestorState ? {
      envelope: L.ancestorState,
      baseTurnUid: L.ancestorState.meta.turnUid,
      baseSwipeUid: L.ancestorState.meta.swipeUid
    } : {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  }, W = () => {
    const L = Ri(A, "normal", A.length);
    return X(L.ancestorState);
  }, re = () => {
    const L = Ri(A, "normal", A.length);
    return h.formatSummaries(L.ancestorState);
  }, V = () => Object.values(h.getCircuitStates()), w = () => {
    const L = h.getRealmManager();
    return h.listPluginIds().map((F) => {
      const Q = h.getPluginManifest(F);
      return {
        pluginId: F,
        displayName: (Q == null ? void 0 : Q.displayName) ?? F,
        ...(Q == null ? void 0 : Q.description) !== void 0 ? { description: Q.description } : {},
        scope: (Q == null ? void 0 : Q.scope) ?? "global",
        criticality: (Q == null ? void 0 : Q.criticality) ?? "critical",
        extractionMode: (Q == null ? void 0 : Q.extractionMode) ?? "subapi",
        toggleable: (Q == null ? void 0 : Q.toggleable) ?? !0,
        enabled: L.isModuleEnabledFlag(F)
      };
    });
  }, le = () => {
    const L = ee();
    return h.buildDeclarativePanels(L.envelope);
  }, de = (L, F, Q) => {
    const be = ee(), Oe = h.dispatchAction({
      pluginId: L,
      actionType: F,
      ...Q !== void 0 ? { params: Q } : {},
      baseEnvelope: be.envelope,
      baseTurnUid: be.baseTurnUid,
      baseSwipeUid: be.baseSwipeUid,
      nowMs: f.now(),
      persistToStagedDraft: !0
    });
    return Oe.ok && Ae(), Oe;
  }, N = (L) => $C({
    pluginId: L.pluginId,
    slot: L.slot,
    getSnapshot: () => {
      var Q;
      const F = h.getStagedDraftManager().getDraft();
      return F ? F.draftNamespaces : ((Q = ee().envelope) == null ? void 0 : Q.namespaces) ?? {};
    },
    dispatchAction: (F, Q, be) => {
      const Oe = de(F, Q, be);
      return Oe.ok ? { ok: !0 } : { ok: !1, reason: Oe.reason ?? Oe.failureCode ?? "DISPATCH_FAILED" };
    }
  }), I = (L = "normal", F) => {
    var Ut, Fe;
    const Q = Px(A, L, A.length), be = h.getStagedDraftManager().getDraft() !== null;
    if (Q.clearPrompt && !be || h.getActivePluginIds().length === 0)
      return null;
    const Oe = ((Ut = Q.ancestorState) == null ? void 0 : Ut.meta.turnUid) ?? "turn_0", Ie = ((Fe = Q.ancestorState) == null ? void 0 : Fe.meta.swipeUid) ?? "swipe_turn_0_0", ze = A.slice(-6).map((ut) => ({
      role: ut.role,
      content: ut.content
    })), Re = se(), st = Bv() !== null;
    return h.assembleContext({
      baseEnvelope: Q.ancestorState,
      turnUid: Oe,
      swipeUid: Ie,
      recentMessages: ze,
      ...F !== void 0 ? { queryText: F } : {},
      includeDicePool: !0,
      includePluginGmPrompts: Re.includePluginGmPrompts,
      includeDynamicCodex: !st,
      promptPacks: [XA],
      promptOverrides: Re.subApiPromptOverrides
    });
  };
  let ie = null;
  const fe = xE();
  let U = "idle", he = "idle", ve = null, ue = null, ye = null, Ne = null, ft = "", bt = null, rt;
  const Ye = () => {
    var F;
    const L = h.getStagedDraftManager().getDraft();
    return L ? L.draftNamespaces : ((F = ee().envelope) == null ? void 0 : F.namespaces) ?? null;
  }, Me = (L, F) => {
    const Q = Bv();
    if (!Q) return;
    const be = F.namespaces.atlas;
    if (typeof be != "object" || be === null || Array.isArray(be)) return;
    const Oe = be, Ie = Oe.nodes, ze = Oe.roster, Re = [];
    if (typeof Ie == "object" && Ie !== null && !Array.isArray(Ie)) {
      for (const Fe of Object.values(Ie))
        if (typeof Fe == "object" && Fe !== null && typeof Fe.name == "string") {
          const ut = Fe;
          Re.push({
            name: String(ut.name),
            ...typeof ut.summary == "string" ? { summary: ut.summary } : {},
            ...typeof ut.danger == "string" ? { danger: ut.danger } : {}
          });
        }
    }
    const st = [];
    if (typeof ze == "object" && ze !== null && !Array.isArray(ze)) {
      for (const Fe of Object.values(ze))
        if (typeof Fe == "object" && Fe !== null && typeof Fe.name == "string") {
          const ut = Fe;
          st.push({
            name: String(ut.name),
            dossier: typeof ut.dossier == "string" ? ut.dossier : "",
            ...Array.isArray(ut.keywords) ? { keywords: ut.keywords.filter((ql) => typeof ql == "string") } : {}
          });
        }
    }
    if (Re.length === 0 && st.length === 0) return;
    const Ut = g.characterId || ad(o());
    AE({
      api: Q,
      characterName: Ut,
      chatId: L,
      locations: Re,
      characters: st
    }).then((Fe) => {
      Fe.ok && (bt = `已同步 ${Fe.bookName}（+${Fe.upsertedCount} 条绿灯条目${Fe.forkedFrom ? ` · 分叉自 ${Fe.forkedFrom}` : ""}）`, ie == null || ie.update({ worldbookStatus: bt }));
    });
  }, Mt = () => {
    if (!Ne) return;
    const L = [...A].reverse().find((Q) => Q.role === "assistant" && Q.content.trim().length > 0);
    if (!L) return;
    const F = `${L.turnUid}:${L.activeSwipeUid ?? ""}:${xn(L.content)}`;
    F !== ft && (ft = F, Ne(L.content));
  }, Ae = () => {
    var Oe;
    const L = W(), F = se(), Q = Lv(o());
    _.dispatchFrame({
      world: g,
      summary: L,
      cues: j,
      budgetWarning: z,
      walNotice: oe
    }), Mt();
    const be = [];
    for (const Ie of A) {
      if (Ie.role !== "assistant") continue;
      const ze = k.get(Ie.turnUid);
      ze !== void 0 && be.push({ messageIndex: ze, content: Ie.content });
    }
    fe.syncFloors(be, F.theme), ie == null || ie.update({
      messages: [...T],
      stageSummary: L,
      stageCues: j,
      budgetWarning: z,
      syncStatus: Y,
      pluginSummaries: re(),
      circuitStates: V(),
      diagnostics: y.list(),
      walNotice: oe,
      stateSnapshot: Ye(),
      worldbookStatus: bt,
      theme: F.theme,
      subApiProfiles: Q,
      subApiProfileId: F.subApiProfileId,
      paintApiProfileId: F.paintApiProfileId,
      includePluginGmPrompts: F.includePluginGmPrompts,
      subApiPromptPacks: [Ff],
      subApiPromptOverrides: F.subApiPromptOverrides,
      subApiCustomPrompts: F.subApiCustomPrompts,
      subApiExtraNote: F.subApiExtraNote,
      hd2dStageStatus: U,
      studioPaintStatus: he,
      visualNotice: ve,
      enableStructuredCards: !0,
      declarativePanels: le(),
      customViews: D.listAll(),
      createCustomViewBridge: N,
      modules: w(),
      realms: h.getRealmManager().listRealms(),
      activeRealmId: ((Oe = h.getActiveRealm()) == null ? void 0 : Oe.realmId) ?? null,
      stagedDraft: h.getStagedDraftManager().getDraft()
    });
  }, pt = () => {
    T = A.map((L, F) => ({
      id: `${L.turnUid}-${L.activeSwipeUid ?? F}`,
      role: L.role,
      text: L.content,
      turnUid: L.turnUid,
      ...L.role === "assistant" ? { status: L.status } : {}
    }));
  }, jt = () => {
    const L = o(), F = L.chatId ?? "default-chat", Q = Array.isArray(L.chat) ? L.chat : [], be = gE(Q, d, F);
    return A = [...be.floors], k = new Map(be.floorIndexToMessageIndex), T = [...be.shellMessages], { chatId: F, hostSnapshots: be.hostSnapshots };
  }, Vn = () => {
    if (h.listPluginIds().length === 0 || A.length === 0 || Ri(A, "normal", A.length).ancestorState !== null) return !1;
    const F = A.findIndex((Fe) => Fe.role === "assistant");
    if (F < 0) return !1;
    const Q = A[F];
    if (!Q) return !1;
    let be = null;
    for (const Fe of g.loreEntries)
      if (be = qv(Fe), be) break;
    if (be || (be = qv(Q.content)), !be) return !1;
    const Oe = EE(be);
    if (Object.keys(Oe).length === 0) return !1;
    const Ie = Q.activeSwipeUid ?? `${Q.turnUid}_s0`, ze = p.issueToken({
      floorTurnUid: Q.turnUid,
      swipeUid: Ie
    }), Re = h.commitTurn({
      turnUid: Q.turnUid,
      swipeUid: Ie,
      content: Q.content,
      updatedAtMs: f.now(),
      ancestorState: null,
      rawDeltas: Oe,
      token: ze
    });
    if (Re.status !== "committed" || !Re.envelope) return !1;
    const st = Bo(Q, Ie, "committed", Re.envelope);
    A[F] = st, Y = "committed";
    const Ut = k.get(Q.turnUid);
    if (Ut !== void 0) {
      const Fe = o(), ut = Array.isArray(Fe.chat) ? Fe.chat[Ut] : void 0;
      ut && id(ut, st, d);
    }
    return pt(), !0;
  }, Sn = async () => {
    const L = o();
    typeof L.saveChat == "function" ? await L.saveChat() : typeof L.saveChatConditional == "function" && await L.saveChatConditional();
  }, nn = (L) => {
    h.registerPlugin(L), x.set(L.id, {
      id: L.id,
      extractionSpec: L.extractionSpec
    }), Ae();
  }, Ee = (L) => {
    const F = h.unregisterPlugin(L);
    return x.delete(L), F && Ae(), F;
  }, Be = (L) => {
    D.register(L), Ae();
  };
  r.registerDefaultPlugin !== !1 && nn(_S()), r.registerV2DefaultPack === !0 && (nn(FS()), nn(b_()), nn(I_()), nn(cA()), nn(TA()), Be(lC()));
  const nt = async (L, F = {}) => {
    var hr;
    if (E) return null;
    const Q = o(), Oe = (Array.isArray(Q.chat) ? Q.chat : [])[L];
    if (!Oe || Oe.is_user || Oe.is_system)
      return null;
    const Ie = jt(), ze = A.findIndex((an) => k.get(an.turnUid) === L);
    if (ze < 0) return null;
    const Re = A[ze];
    if (!Re || Re.role !== "assistant") return null;
    const st = Re.activeSwipeUid ?? `${Re.turnUid}_s0`, Ut = Ri(A, "regenerate", ze), Fe = X(Ut.ancestorState);
    A[ze] = Bo(Re, st, "syncing_state", null), Y = "syncing_state", pt(), Ae();
    const ut = p.issueToken({
      floorTurnUid: Re.turnUid,
      swipeUid: st
    }), ql = new Set(h.getSubApiExtractablePluginIds()), mr = [...x.values()].filter((an) => ql.has(an.id)), ka = se(), Pl = ((hr = F.overrideHint) == null ? void 0 : hr.trim()) ?? "", Yi = {
      ancestorSummary: Fe,
      latestStory: Re.content,
      plugins: mr,
      token: ut,
      promptPacks: [Ff],
      dslRoutes: qA(),
      promptOverrides: ka.subApiPromptOverrides,
      customPrompts: ka.subApiCustomPrompts,
      ...ka.subApiExtraNote.trim().length > 0 ? { extraNote: ka.subApiExtraNote.trim() } : {},
      ...Pl.length > 0 ? { overrideHint: Pl } : {}
    }, Yn = F.debounced ? await ge.scheduleDebounced(Yi) : await ge.executeNow(Yi);
    if (E || !p.validate(ut).valid)
      return {
        turnUid: Re.turnUid,
        swipeUid: st,
        status: "stale",
        summary: W(),
        cues: j,
        budgetWarning: z,
        subApiResult: Yn
      };
    if (!Yn.ok) {
      const an = Yn.floorStatusSuggestion, Da = A[ze];
      return Da && (A[ze] = Bo(Da, st, an, null)), Y = an, pt(), Ae(), {
        turnUid: Re.turnUid,
        swipeUid: st,
        status: an,
        summary: W(),
        cues: j,
        budgetWarning: z,
        subApiResult: Yn
      };
    }
    const xt = h.commitTurn({
      turnUid: Re.turnUid,
      swipeUid: st,
      content: Re.content,
      updatedAtMs: f.now(),
      ancestorState: Ut.ancestorState,
      rawDeltas: Yn.deltas,
      token: ut
    });
    if (xt.status !== "committed" || !xt.envelope) {
      const an = xt.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", Da = A[ze];
      return Da && (A[ze] = Bo(Da, st, an, null)), Y = an, pt(), Ae(), {
        turnUid: Re.turnUid,
        swipeUid: st,
        status: an,
        summary: W(),
        cues: j,
        budgetWarning: z,
        subApiResult: Yn
      };
    }
    const mt = Bo(
      A[ze] ?? Re,
      st,
      "committed",
      xt.envelope
    );
    A[ze] = mt, j = xt.stageCues, z = xt.budgetWarning, Y = "committed";
    const zt = o(), oa = Array.isArray(zt.chat) ? zt.chat[L] : void 0;
    oa && id(oa, mt, d).ok && await Sn();
    const gr = v1(
      Ie.chatId,
      mt.sendDate ?? new Date(f.now()).toISOString(),
      mt.content,
      xt.envelope,
      f.now()
    );
    return await b.append(gr), oe = `WAL 已写入 (${b.getBackend()})`, Me(Ie.chatId, xt.envelope), pt(), Ae(), {
      turnUid: Re.turnUid,
      swipeUid: st,
      status: "committed",
      summary: W(),
      cues: xt.stageCues,
      budgetWarning: xt.budgetWarning,
      subApiResult: Yn
    };
  }, Kt = async (L) => {
    jt();
    const F = [...A].reverse().find((be) => be.role === "assistant");
    if (!F) return null;
    const Q = k.get(F.turnUid);
    return Q === void 0 ? null : nt(Q, {
      debounced: !1,
      ...L ? { overrideHint: L } : {}
    });
  }, On = async (L) => {
    const F = k.get(L);
    return F === void 0 ? null : nt(F, { debounced: !1 });
  }, Gn = async (L, F) => {
    const Q = await b.recoverForChat(L, F);
    if (Q.recoveries.length > 0) {
      const be = o(), Oe = Array.isArray(be.chat) ? be.chat : [];
      let Ie = !1;
      for (const ze of Q.recoveries) {
        const Re = Oe[ze.messageIndex];
        if (!Re) continue;
        const st = {
          turnUid: ze.entry.envelope.meta.turnUid,
          content: typeof Re.mes == "string" ? Re.mes : "",
          state: ze.entry.envelope,
          activeSwipeUid: ze.entry.envelope.meta.swipeUid,
          sendDate: ze.entry.sendDate
        };
        id(Re, st, d).ok && (Ie = !0);
      }
      Ie && (await Sn(), jt()), oe = `WAL 已补写恢复 ${Q.recoveries.length} 条状态`, Ae();
    }
    return Q;
  }, or = (...L) => {
    const F = typeof L[0] == "string" ? L[0] : "normal", Q = !!L[2], be = NE(F), Ie = qx({
      dryRun: Q,
      rawType: F,
      quietReentrancyDepth: K
    });
    if (O.push({
      timestampMs: Date.now(),
      rawType: F,
      dryRun: Q,
      quietReentrancyDepth: K,
      skippedByGuard: Ie,
      argTypes: L.map((Re) => Re === null ? "null" : typeof Re)
    }), Ie)
      return;
    const ze = I(be);
    !ze || ze.combinedPrompt.trim().length === 0 ? ne("") : ne(ze.combinedPrompt), be !== "impersonate" && (Y = "streaming", Ae());
  }, Pi = (...L) => {
    const F = o(), Q = Array.isArray(F.chat) ? F.chat : [], be = Xs(L[0]) ?? Q.length - 1;
    be < 0 || be >= Q.length || nt(be, { debounced: !1 });
  }, Ll = (...L) => {
    const F = o(), Q = Array.isArray(F.chat) ? F.chat : [], be = Xs(L[0]) ?? Q.length - 1;
    if (be < 0 || be >= Q.length) return;
    jt();
    const Oe = A.find((Ie) => k.get(Ie.turnUid) === be);
    if (!(!Oe || Oe.role !== "assistant")) {
      if (Oe.status === "committed" && Oe.state) {
        Y = "committed", pt(), Ae();
        return;
      }
      nt(be, { debounced: !0 });
    }
  }, Bl = (...L) => {
    const F = Xs(L[0]);
    if (F !== null && F < A.length) {
      const Q = A[F];
      Q && (A = [...Gx(A, Q.turnUid, f.now()).floors]);
    }
    jt(), Ae();
  }, Hl = (...L) => {
    var Oe;
    const F = Xs(L[0]), Q = o(), be = Array.isArray(Q.chat) ? Q.chat : [];
    if (F !== null && F < A.length && be[F]) {
      const Ie = A[F], ze = typeof ((Oe = be[F]) == null ? void 0 : Oe.mes) == "string" ? be[F].mes : "";
      if (Ie) {
        A = [...Vx(A, Ie.turnUid, ze, f.now()).floors], Y = "stale", pt(), Ae();
        return;
      }
    }
    jt(), Ae();
  }, rr = (L, F) => {
    const Q = L.trim() || `动态副本-${h.getRealmManager().listRealms().length + 1}`, Oe = {
      realmId: Ko(
        "realm",
        `${Q}|${f.now()}|${h.getRealmManager().listRealms().length}`
      ),
      name: Q,
      kind: "realm",
      createdAtMs: f.now(),
      ...F !== void 0 ? { rulesPrompt: F } : {}
    }, Ie = h.enterRealm(Oe);
    return Ae(), Ie;
  }, sr = () => {
    ne(""), p.advanceChatEpoch("chat_changed"), ge.cancelPending(), h.getStagedDraftManager().discard(), h.exitRealm();
    const L = o();
    g = ld(L), _.resetActive(), j = [], z = !1, Y = "idle";
    const { chatId: F, hostSnapshots: Q } = jt();
    Vn(), oe = `切聊已清空注入 (${b.getBackend()})`, Ae(), Q.length > 0 && Gn(F, Q);
  }, Yt = () => ue || (U = "loading", ve = "正在按需加载 HD-2D 像素剧场…", Ae(), ue = (async () => {
    try {
      const L = await import("./src-CPdYBSnk.js"), F = L.createHd2dStageRenderer(
        rt ? { worldAdapters: rt } : {}
      );
      rt = F.suite.worldAdapters, Ne = (be) => F.enqueueFromText(be), ft = "";
      const Q = L.createHd2dStageCustomView({
        controller: F
      });
      return _.register(F), _.setActive(F.id), U = "ready", ve = "HD-2D 像素剧场已按需就绪", Be(Q), F.id;
    } catch (L) {
      throw ue = null, U = "error", ve = `HD-2D 剧场加载失败：${L instanceof Error ? L.message : String(L)}`, Ae(), L;
    }
  })(), ue), ur = () => ye || (he = "loading", ve = "正在按需加载 1D 像素工坊…", Ae(), ye = (async () => {
    try {
      const L = await import("./src-KHSvxddX.js"), F = pE({
        getFreshContext: o,
        getSettings: se,
        runWithQuietReentrancyGuard: te
      }), Q = L.createStudioPaintCustomView({
        ...rt ? { worldAdapters: rt } : {},
        painterFetcher: F
      });
      return he = "ready", ve = "1D 像素工坊已就绪（请切至「视图」标签页打开）", Be(Q), Q.id;
    } catch (L) {
      throw ye = null, he = "error", ve = `1D 像素工坊加载失败：${L instanceof Error ? L.message : String(L)}`, Ae(), L;
    }
  })(), ye), wn = se(), cr = ad(m), Il = wn.expandedByCharacter[cr] ?? !1;
  r.mountTarget && (ie = oE(r.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V2)",
    initialExpanded: Il,
    messages: T,
    stageSummary: W(),
    stageCues: j,
    pluginSummaries: re(),
    circuitStates: V(),
    diagnostics: y.list(),
    syncStatus: Y,
    walNotice: oe,
    theme: wn.theme,
    onThemeChange: (L) => {
      ae({ theme: L }), Ae();
    },
    subApiProfiles: Lv(m),
    subApiProfileId: wn.subApiProfileId,
    onSelectSubApiProfile: (L) => {
      ae({ subApiProfileId: L.trim() }), Ae();
    },
    paintApiProfileId: wn.paintApiProfileId,
    onSelectPaintApiProfile: (L) => {
      ae({ paintApiProfileId: L.trim() }), Ae();
    },
    includePluginGmPrompts: wn.includePluginGmPrompts,
    onToggleIncludePluginGmPrompts: (L) => {
      ae({ includePluginGmPrompts: L }), Ae();
    },
    subApiPromptPacks: [Ff],
    subApiPromptOverrides: wn.subApiPromptOverrides,
    onUpdatePromptOverride: (L, F) => {
      const Q = se();
      ae({
        subApiPromptOverrides: {
          ...Q.subApiPromptOverrides,
          [L]: F
        }
      }), Ae();
    },
    onResetPromptOverride: (L) => {
      const Q = { ...se().subApiPromptOverrides };
      delete Q[L], ae({ subApiPromptOverrides: Q }), Ae();
    },
    subApiCustomPrompts: wn.subApiCustomPrompts,
    onChangeSubApiCustomPrompts: (L) => {
      ae({ subApiCustomPrompts: L }), Ae();
    },
    subApiExtraNote: wn.subApiExtraNote,
    onChangeSubApiExtraNote: (L) => {
      ae({ subApiExtraNote: L }), Ae();
    },
    onRecompileCurrentFloor: (L) => {
      Kt(L);
    },
    hd2dStageStatus: U,
    studioPaintStatus: he,
    visualNotice: ve,
    onLoadHd2dStage: () => {
      Yt();
    },
    onLoadStudioPaint: () => {
      ur();
    },
    enableStructuredCards: !0,
    declarativePanels: le(),
    customViews: D.listAll(),
    createCustomViewBridge: N,
    modules: w(),
    realms: h.getRealmManager().listRealms(),
    activeRealmId: ((ul = h.getActiveRealm()) == null ? void 0 : ul.realmId) ?? null,
    stagedDraft: h.getStagedDraftManager().getDraft(),
    onSend: (L) => {
      const F = o(), Q = typeof document < "u" ? document.getElementById("send_textarea") : null;
      Q instanceof HTMLTextAreaElement && (Q.value = L, Q.dispatchEvent(new Event("input", { bubbles: !0 })));
      const be = typeof document < "u" ? document.getElementById("send_but") : null;
      be instanceof HTMLElement ? be.click() : typeof F.generate == "function" && F.generate("normal");
    },
    onSwipe: () => {
      var F;
      const L = o();
      typeof ((F = L.swipe) == null ? void 0 : F.right) == "function" ? L.swipe.right() : typeof L.generate == "function" && L.generate("swipe");
    },
    onRetryFailed: (L) => {
      if (L) {
        On(L);
        return;
      }
      const F = [...A].reverse().find((Q) => Q.role === "assistant" && (Q.status === "sync_failed" || Q.status === "stale"));
      F && On(F.turnUid);
    },
    onResetCircuit: (L) => {
      h.resetPluginCircuit(L), Ae();
    },
    onClearDiagnostics: () => {
      y.clear(), Ae();
    },
    onDispatchAction: (L, F, Q) => {
      de(L, F, Q);
    },
    onToggleModule: (L, F) => {
      h.setModuleEnabled(L, F), Ae();
    },
    onSwitchRealm: (L) => {
      const F = h.getRealmManager().listRealms().find((Q) => Q.realmId === L);
      F ? h.enterRealm(F) : h.exitRealm(), Ae();
    },
    onCreateRealm: (L) => {
      rr(L);
    },
    onDiscardStagedDraft: () => {
      h.getStagedDraftManager().discard(), Ae();
    },
    onExpandChange: (L) => {
      const F = o(), Q = ad(F), be = se();
      ae({
        expandedByCharacter: {
          ...be.expandedByCharacter,
          [Q]: L
        }
      });
    }
  }));
  const Ta = TE(m), Vi = Ta.GENERATION_STARTED ?? "generation_started", fr = Ta.MESSAGE_RECEIVED ?? "message_received", dr = Ta.MESSAGE_SWIPED ?? "message_swiped", Ma = Ta.MESSAGE_DELETED ?? "message_deleted", Xt = Ta.MESSAGE_EDITED ?? "message_edited", Rn = Ta.CHAT_CHANGED ?? "chat_id_changed", at = m.eventSource;
  at && (at.on(Vi, or), at.on(fr, Pi), at.on(dr, Ll), at.on(Ma, Bl), at.on(Xt, Hl), at.on(Rn, sr));
  const Gi = jt();
  return Vn(), Ae(), Gi.hostSnapshots.length > 0 && Gn(Gi.chatId, Gi.hostSnapshots), {
    promptKey: c,
    walStore: b,
    stageRendererRegistry: _,
    customViewRegistry: D,
    registerPlugin: nn,
    unregisterPlugin: Ee,
    getRegisteredPluginIds: () => [...x.keys()],
    registerCustomView: Be,
    registerStageRenderer: (L) => _.register(L),
    setActiveStageRenderer: (L) => _.setActive(L),
    mountLazyStagePack: async (L) => {
      const F = await L();
      return _.register(F.stageRenderer), _.setActive(F.stageRenderer.id), F.stageView ? Be(F.stageView) : Ae(), F.stageRenderer.id;
    },
    mountLazyCustomView: async (L) => {
      const F = await L();
      return Be(F), F.id;
    },
    loadHd2dStage: Yt,
    loadStudioPaint: ur,
    setModuleEnabled: (L, F) => {
      const Q = h.setModuleEnabled(L, F);
      return Q.ok && Ae(), Q;
    },
    getModuleToggleItems: w,
    enterRealm: (L) => {
      const F = h.enterRealm(L);
      return Ae(), F;
    },
    createDynamicRealm: rr,
    exitRealm: () => {
      h.exitRealm(), Ae();
    },
    listRealms: () => h.getRealmManager().listRealms(),
    getActiveRealm: () => h.getActiveRealm(),
    dispatchAction: de,
    getStagedDraft: () => h.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const L = h.getStagedDraftManager().discard();
      return L && Ae(), L;
    },
    buildDeclarativePanels: le,
    assemblePromptContext: I,
    getFloors: () => [...A],
    getActiveSummary: W,
    getCircuitStates: V,
    getDiagnostics: () => y.list(),
    clearDiagnostics: () => {
      y.clear(), Ae();
    },
    getSettings: se,
    updateSettings: ae,
    getWorldDomain: () => g,
    loadWorldDomain: (L, F) => (g = ld(o(), L, F), Ae(), g),
    getRecordedGenerations: () => [...O],
    setPromptContext: ne,
    runWithQuietReentrancyGuard: te,
    syncAssistantFloor: nt,
    recompileCurrentFloor: Kt,
    retryFailedFloor: On,
    recoverChatWal: Gn,
    dispose: () => {
      if (!E) {
        if (E = !0, ne(""), p.dispose(), ge.dispose(), h.dispose(), at) {
          const L = (F, Q) => {
            typeof at.removeListener == "function" ? at.removeListener(F, Q) : typeof at.off == "function" && at.off(F, Q);
          };
          L(Vi, or), L(fr, Pi), L(dr, Ll), L(Ma, Bl), L(Xt, Hl), L(Rn, sr);
        }
        _.disposeAll(), Ne = null, ft = "", fe.dispose(), b.dispose(), ie == null || ie.dispose();
      }
    }
  };
}
let Fs = null;
function DE() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const n = window.SillyTavern;
  return !n || typeof n.getContext != "function" ? null : (Fs && Fs.dispose(), Fs = kE(
    () => {
      var i, o;
      return ((o = (i = window.SillyTavern) == null ? void 0 : i.getContext) == null ? void 0 : o.call(i)) ?? {};
    },
    { mountTarget: document.body, registerV2DefaultPack: !0 }
  ), Fs);
}
if (typeof window < "u" && typeof document < "u") {
  const n = () => {
    DE();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", n) : n();
}
export {
  OE as C,
  cE as D,
  wx as S,
  SE as a,
  DE as b,
  EE as c,
  kE as d,
  $v as e,
  xE as f,
  pE as g,
  yE as h,
  ld as i,
  gE as j,
  id as k,
  Lv as l,
  Bv as m,
  qv as p,
  G0 as r,
  AE as s,
  dE as w
};

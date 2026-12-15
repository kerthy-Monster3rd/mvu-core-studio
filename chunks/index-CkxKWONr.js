const Ro = "clock.tick";
const XC = 1;
function Dp(a, o) {
  const i = o == null ? void 0 : o[a.id], s = (i == null ? void 0 : i.enabled) !== void 0 ? i.enabled : a.defaultEnabled, c = typeof (i == null ? void 0 : i.content) == "string", f = c ? i.content : a.content, d = (i == null ? void 0 : i.enabled) !== void 0 && i.enabled !== a.defaultEnabled || c && i.content !== a.content;
  return { section: a, enabled: s, content: f, isCustomized: d };
}
function id() {
  let a = !1, o;
  const i = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return a;
      },
      get reason() {
        return o;
      },
      addEventListener(c, f) {
        if (a) {
          f();
          return;
        }
        i.add(f);
      },
      removeEventListener(c, f) {
        i.delete(f);
      }
    },
    abort(c) {
      if (a) return;
      a = !0, o = c;
      const f = [...i];
      i.clear();
      for (const d of f)
        d();
    }
  };
}
function el(a) {
  let o = 0;
  for (let i = 0; i < a.length; i++) {
    const s = a.charCodeAt(i);
    if (s <= 127)
      o += 1;
    else if (s <= 2047)
      o += 2;
    else if (s >= 55296 && s <= 56319) {
      const c = i + 1 < a.length ? a.charCodeAt(i + 1) : 0;
      c >= 56320 && c <= 57343 ? (o += 4, i++) : o += 3;
    } else s >= 56320 && s <= 57343, o += 3;
  }
  return o;
}
const yx = 8 * 1024, bx = 16 * 1024, Ps = "mvu_core_studio", xx = 3, Ks = 600, od = 3, Zf = 6, Sx = 1;
function Op(a, o = 2166136261) {
  let i = o >>> 0;
  for (let s = 0; s < a.length; s++)
    i ^= a.charCodeAt(s), i = Math.imul(i, 16777619);
  return i >>> 0;
}
function Go(a, o = 2166136261) {
  return Op(a, o).toString(16).padStart(8, "0");
}
function Ex(a) {
  return a.replace(/\r\n?/g, `
`).trim();
}
function ea(a) {
  const o = Ex(a), i = Go(o, 2166136261), s = Go(`${o.length}${o}`, 2654435769);
  return `${i}${s}`;
}
function _x(a) {
  let o = a >>> 0;
  return () => {
    o = o + 1831565813 >>> 0;
    let i = Math.imul(o ^ o >>> 15, 1 | o);
    return i = i + Math.imul(i ^ i >>> 7, 61 | i) ^ i, ((i ^ i >>> 14) >>> 0) / 4294967296;
  };
}
function Yo(a, o, i = 0) {
  const s = a.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", c = ea(`${s}:${i}:${o}`);
  return `${s}-${c}`;
}
function Fe(a) {
  if (typeof a != "object" || a === null || Array.isArray(a))
    return !1;
  const o = Object.getPrototypeOf(a);
  return o === Object.prototype || o === null;
}
function Ct(a, o = 32) {
  const i = /* @__PURE__ */ new Set(), s = (c, f, d) => {
    if (d > o)
      return {
        ok: !1,
        reason: "MAX_DEPTH_EXCEEDED",
        path: f,
        detail: `Nesting depth exceeded limit (${o})`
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
      if (i.has(c))
        return {
          ok: !1,
          reason: "CIRCULAR_REFERENCE",
          path: f,
          detail: "Circular reference detected"
        };
      if (Array.isArray(c)) {
        i.add(c);
        for (let p = 0; p < c.length; p++) {
          const v = s(c[p], `${f}[${p}]`, d + 1);
          if (!v.ok)
            return i.delete(c), v;
        }
        return i.delete(c), { ok: !0 };
      }
      if (!Fe(c))
        return {
          ok: !1,
          reason: "UNSUPPORTED_OBJECT",
          path: f,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      i.add(c);
      const g = Object.keys(c);
      for (const p of g) {
        const v = s(c[p], `${f}.${p}`, d + 1);
        if (!v.ok)
          return i.delete(c), v;
      }
      return i.delete(c), { ok: !0 };
    }
    return {
      ok: !1,
      reason: "UNSUPPORTED_OBJECT",
      path: f,
      detail: "Unsupported value type"
    };
  };
  return s(a, "$", 0);
}
function Ee(a) {
  const o = /* @__PURE__ */ new Set(), i = (s) => {
    if (!(typeof s != "object" || s === null) && !o.has(s)) {
      if (o.add(s), Array.isArray(s)) {
        for (const c of s)
          i(c);
        Object.freeze(s);
        return;
      }
      if (Fe(s)) {
        for (const c of Object.keys(s))
          i(s[c]);
        Object.freeze(s);
        return;
      }
      Object.freeze(s);
    }
  };
  return i(a), a;
}
function Ue(a, o = 32) {
  const i = Ct(a, o);
  if (!i.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${i.path}: ${i.detail}`);
  const s = (c) => {
    if (c === null || typeof c != "object")
      return c;
    if (Array.isArray(c))
      return c.map((f) => s(f));
    if (Fe(c)) {
      const f = {};
      for (const d of Object.keys(c))
        f[d] = s(c[d]);
      return f;
    }
    return c;
  };
  return s(a);
}
const Cx = "mvu-full-snapshot-v1";
function Ax(a) {
  return a === "idle" || a === "streaming" || a === "syncing_state" || a === "committed" || a === "sync_failed" || a === "stale";
}
function Tx(a) {
  if (!Fe(a))
    return null;
  const o = {};
  for (const i of Object.keys(a)) {
    if (i.length === 0)
      return null;
    const s = a[i];
    if (typeof s != "number" || !Number.isInteger(s) || s < 1)
      return null;
    o[i] = s;
  }
  return o;
}
function Nx(a) {
  if (!Fe(a))
    return null;
  const o = a.turn, i = a.elapsedHours, s = a.elapsedMinutes;
  return typeof o != "number" || !Number.isInteger(o) || o < 0 || typeof i != "number" || !Number.isFinite(i) || i < 0 || typeof s != "number" || !Number.isFinite(s) || s < 0 ? null : { turn: o, elapsedHours: i, elapsedMinutes: s };
}
function Mx(a) {
  if (!Fe(a))
    return null;
  const o = a.turnUid, i = a.swipeUid, s = a.contentFingerprint, c = a.status, f = a.updatedAtMs, d = Tx(a.schemaVersions);
  if (typeof o != "string" || o.length === 0 || typeof i != "string" || i.length === 0 || typeof s != "string" || s.length === 0 || !Ax(c) || typeof f != "number" || !Number.isFinite(f) || f < 0 || d === null)
    return null;
  let m;
  if (a.activeRealmId !== void 0) {
    if (typeof a.activeRealmId != "string" || a.activeRealmId.trim().length === 0)
      return null;
    m = a.activeRealmId;
  }
  let g;
  if (a.enabledModuleIds !== void 0) {
    if (!Array.isArray(a.enabledModuleIds) || !a.enabledModuleIds.every((v) => typeof v == "string" && v.trim().length > 0))
      return null;
    g = [...a.enabledModuleIds];
  }
  let p;
  if (a.logicalClock !== void 0) {
    const v = Nx(a.logicalClock);
    if (v === null)
      return null;
    p = v;
  }
  return {
    turnUid: o,
    swipeUid: i,
    contentFingerprint: s,
    status: c,
    updatedAtMs: f,
    schemaVersions: d,
    ...m !== void 0 ? { activeRealmId: m } : {},
    ...g !== void 0 ? { enabledModuleIds: g } : {},
    ...p !== void 0 ? { logicalClock: p } : {}
  };
}
function jf(a) {
  if (!Fe(a))
    return null;
  const o = Mx(a.meta);
  if (o === null)
    return null;
  const i = a.namespaces;
  if (!Fe(i) || !Ct(i).ok)
    return null;
  const c = {};
  for (const f of Object.keys(i))
    c[f] = Ue(i[f]);
  return Ee({
    meta: o,
    namespaces: c
  });
}
function Qs(a) {
  const o = yx, i = bx;
  if (!Number.isFinite(o) || o <= 0 || !Number.isFinite(i) || i < o)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: Cx,
    encode(s) {
      const c = Ct(s);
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
      const f = jf(s);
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
      const d = JSON.stringify(f), m = el(d);
      return m > i ? {
        ok: !1,
        payload: "",
        byteLength: m,
        warning: !0,
        exceededHardLimit: !0,
        reason: "EXCEEDED_HARD_LIMIT",
        detail: `Snapshot size ${m} bytes exceeds hard limit ${i} bytes`
      } : {
        ok: !0,
        payload: d,
        byteLength: m,
        warning: m > o,
        exceededHardLimit: !1
      };
    },
    decode(s) {
      if (typeof s == "string") {
        if (s.trim().length === 0)
          return null;
        try {
          const c = JSON.parse(s);
          return jf(c);
        } catch {
          return null;
        }
      }
      return jf(s);
    }
  };
}
function kx(a, o, i) {
  return i !== void 0 ? {
    mvu_turn_uid: a,
    mvu_swipe_uid: o,
    mvu_state_payload: i
  } : {
    mvu_turn_uid: a,
    mvu_swipe_uid: o
  };
}
function Ns(a, o, i, s) {
  var g;
  const c = Dx(a);
  let f = !1;
  const d = c.map((p) => p.swipeUid !== o ? p : (f = !0, {
    ...p,
    mirroredTurnUid: a.turnUid,
    status: i,
    state: s
  }));
  if (!f)
    throw new Error(`Swipe '${o}' does not exist on floor '${a.turnUid}'`);
  return (a.activeSwipeUid ?? ((g = d[0]) == null ? void 0 : g.swipeUid)) === o ? {
    ...a,
    status: i,
    state: s,
    swipes: d
  } : {
    ...a,
    swipes: d
  };
}
function Dx(a) {
  var i, s;
  return a.swipes && a.swipes.length > 0 ? a.swipes : [
    {
      swipeUid: a.activeSwipeUid ?? ((i = a.state) == null ? void 0 : i.meta.swipeUid) ?? `${a.turnUid}-s0`,
      mirroredTurnUid: a.turnUid,
      sendDate: a.sendDate ?? "",
      content: a.content,
      contentFingerprint: ((s = a.state) == null ? void 0 : s.meta.contentFingerprint) ?? ea(a.content),
      status: a.status,
      state: a.state
    }
  ];
}
function Ox(a) {
  return a.dryRun || a.rawType === "quiet" || a.quietReentrancyDepth > 0;
}
function Ho(a, o, i) {
  var f;
  let s = a.length - 1;
  if (o === "swipe" || o === "regenerate" || o === "continue")
    if (typeof i == "number")
      s = Math.min(i - 1, a.length - 1);
    else {
      let d = -1;
      for (let m = a.length - 1; m >= 0; m--)
        if (((f = a[m]) == null ? void 0 : f.role) === "assistant") {
          d = m;
          break;
        }
      s = d >= 0 ? d - 1 : a.length - 1;
    }
  let c = null;
  for (let d = s; d >= 0; d--) {
    const m = a[d];
    if (m && m.role === "assistant" && m.status === "committed" && m.state !== null) {
      c = m;
      break;
    }
  }
  return {
    mode: o,
    ancestorFloor: c,
    ancestorState: c ? c.state : null,
    shouldWriteBack: o !== "impersonate"
  };
}
function wx(a, o, i) {
  const s = Ho(a, o, i);
  let c = null;
  for (let d = a.length - 1; d >= 0; d--) {
    const m = a[d];
    if (m && m.role === "assistant") {
      c = m;
      break;
    }
  }
  const f = (o === "normal" || o === "impersonate") && c !== null && c.status === "sync_failed";
  return {
    mode: o,
    ancestorFloor: s.ancestorFloor,
    ancestorState: s.ancestorState,
    shouldWriteBack: s.shouldWriteBack,
    clearPrompt: s.ancestorFloor === null,
    hasPendingRetryHint: f
  };
}
function wp(a, o) {
  var f;
  if (a.role !== "assistant" || a.status === "idle")
    return a;
  const i = a.state ? {
    meta: {
      ...a.state.meta,
      status: "stale",
      updatedAtMs: o
    },
    namespaces: a.state.namespaces
  } : null, s = a.activeSwipeUid, c = (f = a.swipes) == null ? void 0 : f.map((d) => {
    if (s !== void 0 && d.swipeUid !== s)
      return d;
    const m = d.state ? {
      meta: {
        ...d.state.meta,
        status: "stale",
        updatedAtMs: o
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
    ...a,
    status: "stale",
    state: i,
    ...c ? { swipes: c } : {}
  };
}
function Rx(a, o, i, s) {
  const c = a.findIndex((v) => v.turnUid === o);
  if (c < 0)
    return {
      floors: [...a],
      staleTurnUids: [],
      changed: !1
    };
  const f = a[c];
  if (!f)
    return {
      floors: [...a],
      staleTurnUids: [],
      changed: !1
    };
  const d = ea(f.content), m = ea(i);
  if (d === m)
    return {
      floors: [...a],
      staleTurnUids: [],
      changed: !1
    };
  const g = [];
  return {
    floors: a.map((v, y) => {
      var b;
      if (y < c)
        return v;
      if (y === c) {
        const S = (b = v.swipes) == null ? void 0 : b.map((k) => {
          if (v.activeSwipeUid !== void 0 && k.swipeUid !== v.activeSwipeUid)
            return k;
          const _ = k.state ? {
            meta: {
              ...k.state.meta,
              contentFingerprint: m,
              status: v.role === "assistant" ? "stale" : k.state.meta.status,
              updatedAtMs: s
            },
            namespaces: k.state.namespaces
          } : null;
          return {
            ...k,
            content: i,
            contentFingerprint: m,
            status: v.role === "assistant" ? "stale" : k.status,
            state: _
          };
        });
        if (v.role === "assistant") {
          g.push(v.turnUid);
          const k = v.state ? {
            meta: {
              ...v.state.meta,
              contentFingerprint: m,
              status: "stale",
              updatedAtMs: s
            },
            namespaces: v.state.namespaces
          } : null;
          return {
            ...v,
            content: i,
            status: "stale",
            state: k,
            ...S ? { swipes: S } : {}
          };
        }
        return {
          ...v,
          content: i,
          ...S ? { swipes: S } : {}
        };
      }
      return v.role === "assistant" && v.status !== "idle" ? (g.push(v.turnUid), wp(v, s)) : v;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function jx(a, o, i) {
  const s = a.findIndex((d) => d.turnUid === o);
  if (s < 0)
    return {
      floors: [...a],
      staleTurnUids: [],
      changed: !1
    };
  const c = [], f = [];
  for (let d = 0; d < a.length; d++) {
    const m = a[d];
    !m || d === s || (d > s && m.role === "assistant" && m.status !== "idle" ? (c.push(m.turnUid), f.push(wp(m, i))) : f.push(m));
  }
  return {
    floors: f,
    staleTurnUids: c,
    changed: !0
  };
}
function Rp(a) {
  const o = (a == null ? void 0 : a.createAbortController) ?? id, i = (a == null ? void 0 : a.swipeDebounceMs) ?? Ks;
  let s = 1, c = 0;
  const f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), m = (g) => {
    const p = [...d.values()];
    d.clear();
    for (const v of p)
      v.controller.abort(g);
  };
  return {
    getChatEpoch() {
      return s;
    },
    getLatestGenerationToken() {
      return c;
    },
    getSwipeDebounceMs() {
      return i;
    },
    issueToken(g) {
      if (g.supersedePrior ?? !0)
        m("generation_superseded");
      else
        for (const [b, S] of d.entries())
          S.token.floorTurnUid === g.floorTurnUid && (d.delete(b), S.controller.abort("floor_superseded"));
      c += 1, f.set(g.floorTurnUid, c);
      const v = o(), y = {
        chatEpoch: s,
        generationToken: c,
        floorTurnUid: g.floorTurnUid,
        swipeUid: g.swipeUid,
        signal: v.signal
      };
      return d.set(c, { token: y, controller: v }), y;
    },
    validate(g) {
      if (g.chatEpoch !== s)
        return { valid: !1, reason: "CHAT_EPOCH_MISMATCH" };
      const p = f.get(g.floorTurnUid);
      return p === void 0 || g.generationToken !== p ? { valid: !1, reason: "GENERATION_SUPERSEDED" } : g.signal.aborted ? { valid: !1, reason: "SIGNAL_ABORTED" } : { valid: !0 };
    },
    invalidateFloor(g, p = "floor_invalidated") {
      f.delete(g);
      let v = 0;
      for (const [y, b] of d.entries())
        b.token.floorTurnUid === g && (d.delete(y), b.controller.abort(p), v++);
      return v;
    },
    advanceChatEpoch(g = "chat_changed") {
      return s += 1, c = 0, f.clear(), m(g), s;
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
const rd = Ee([
  { tagName: "think", minDepth: 0, mode: "strip" },
  { tagName: "director_notes", minDepth: 2, mode: "strip" },
  { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" },
  { tagName: "character", minDepth: 4, mode: "collapse", placeholder: "[角色卡已折叠]" },
  { tagName: "time", minDepth: 4, mode: "strip" }
]);
function zx(a) {
  return a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function $x(a, o) {
  const i = zx(o.tagName.trim());
  if (!i)
    return a;
  const s = new RegExp(`<${i}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${i}>`, "gi"), c = o.mode === "collapse" ? o.placeholder ?? "" : "";
  return a.replace(s, c);
}
function Ux(a, o, i = rd) {
  if (!a)
    return "";
  let s = a;
  for (const c of i)
    o >= c.minDepth && (s = $x(s, c));
  return s.replace(/\n{3,}/g, `

`).trim();
}
function Lx(a, o = rd) {
  const i = a.length - 1;
  return a.map((s, c) => {
    const f = i - c, d = Ux(s.content, f, o);
    return d === s.content ? s : {
      role: s.role,
      content: d
    };
  });
}
const qv = [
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
function jp(a, o, i = 0, s = "mvu-v2-rng") {
  const c = Number.isInteger(i) && i >= 0 ? i : 0, f = Op(`${s}${a}${o}${c}`), d = _x(f), m = () => d(), g = (y, b) => {
    const S = Math.ceil(Math.min(y, b)), k = Math.floor(Math.max(y, b));
    if (k <= S)
      return S;
    const _ = k - S + 1;
    return S + Math.floor(d() * _);
  };
  return {
    nextFloat: m,
    nextInt: g,
    rollDice: (y, b) => {
      const S = Math.max(0, Math.min(64, Math.floor(y))), k = Math.max(2, Math.min(1e3, Math.floor(b))), _ = [];
      for (let U = 0; U < S; U++)
        _.push(g(1, k));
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
function Bx(a) {
  const o = a.salt ?? "mvu-v2-dice-pool", i = Math.max(0, Math.min(20, Math.floor(a.d20Count ?? 6))), s = Math.max(0, Math.min(20, Math.floor(a.d100Count ?? 3))), c = Math.max(0, Math.min(12, Math.floor(a.damageCountPerDie ?? 4))), f = Math.max(0, Math.min(qv.length, Math.floor(a.mbtiCount ?? 3))), d = jp(a.turnUid, a.swipeUid, 0, o), m = d.rollDice(i, 20), g = d.rollDice(s, 100), p = {
    d4: d.rollDice(c, 4),
    d6: d.rollDice(c, 6),
    d8: d.rollDice(c, 8),
    d10: d.rollDice(c, 10),
    d12: d.rollDice(c, 12)
  }, v = [...qv], y = [];
  for (let b = 0; b < f && v.length > 0; b++) {
    const S = d.nextInt(0, v.length - 1), k = v[S];
    k !== void 0 && (y.push(k), v.splice(S, 1));
  }
  return Ee({
    seedKey: `${a.turnUid}:${a.swipeUid}`,
    d20: m,
    d100: g,
    damageDice: p,
    mbtiCandidates: y
  });
}
function Hx(a) {
  const o = ["[DETERMINISTIC_DICE_POOL]"];
  a.d20.length > 0 && o.push(`d20: [${a.d20.join(", ")}]`), a.d100.length > 0 && o.push(`d100: [${a.d100.join(", ")}]`);
  const i = [], s = ["d4", "d6", "d8", "d10", "d12"];
  for (const c of s) {
    const f = a.damageDice[c];
    f.length > 0 && i.push(`${c}=[${f.join(",")}]`);
  }
  return i.length > 0 && o.push(`damage: ${i.join(" ")}`), a.mbtiCandidates.length > 0 && o.push(`mbti: [${a.mbtiCandidates.join(", ")}]`), o.join(`
`);
}
const qx = 4096;
function Ix(a) {
  if (!a.enabled)
    return null;
  const o = a.content.trim();
  return o ? {
    id: `wb:${a.uid}`,
    keys: a.keys,
    alwaysOn: a.constant,
    priority: a.order,
    content: o
  } : null;
}
function Vx(a, o) {
  return a.scope === "global" ? !0 : a.scope === "hub" ? o === null : !(o === null || a.realmId !== void 0 && a.realmId !== o.realmId);
}
function Gx(a, o) {
  for (const i of o) {
    const s = i.trim().toLowerCase();
    if (s.length > 0 && a.includes(s))
      return !0;
  }
  return !1;
}
function Yx(a) {
  const o = a.activeRealm ?? null, i = a.includePluginGmPrompts !== !1, s = a.includeDynamicCodex !== !1, c = [], f = [];
  if (i) {
    const Q = new Set(a.activeModulePrompts.map((w) => w.pluginId)), ie = /* @__PURE__ */ new Set(), fe = [];
    for (const w of a.promptPacks ?? [])
      for (const X of w.sections) {
        if (X.target !== "main_gm" || X.linkedPluginId && (ie.add(X.linkedPluginId), !Q.has(X.linkedPluginId)))
          continue;
        const ce = Dp(X, a.promptOverrides);
        if (!ce.enabled) continue;
        const P = ce.content.trim();
        P && fe.push({
          order: X.order,
          id: X.linkedPluginId ?? X.id,
          content: P
        });
      }
    const K = [
      ...fe.map((w) => ({ ...w, raw: !0 })),
      ...a.activeModulePrompts.filter((w) => !ie.has(w.pluginId) && w.gmPrompt.trim().length > 0).map((w) => ({
        order: w.order,
        id: w.pluginId,
        content: w.gmPrompt.trim(),
        raw: !1
      }))
    ].sort((w, X) => w.order !== X.order ? w.order - X.order : w.id < X.id ? -1 : w.id > X.id ? 1 : 0);
    for (const w of K)
      f.push(w.id), c.push(w.raw ? w.content : `[MODULE:${w.id}]
${w.content}`);
  }
  o != null && o.rulesPrompt && o.rulesPrompt.trim().length > 0 && c.push(`[REALM:${o.realmId}]
${o.rulesPrompt.trim()}`);
  const d = c.join(`

`), m = el(d), g = a.recentMessages ?? [], p = Lx(
    g,
    a.denoiseRules ?? rd
  ), v = Math.max(1, Math.floor(a.codexScanWindow ?? 4)), b = p.slice(-v).map((Q) => Q.content);
  a.queryText && a.queryText.trim().length > 0 && b.push(a.queryText), o && b.push(o.name, o.realmId);
  const S = b.join(`
`).toLowerCase(), k = [];
  if (s)
    for (const Q of a.dynamicCodexEntries ?? []) {
      if (!Vx(Q, o))
        continue;
      const ie = Q.content.trim();
      ie && k.push({
        id: Q.id,
        keys: Q.keys,
        alwaysOn: !!Q.alwaysOn,
        priority: Q.priority,
        content: ie
      });
    }
  for (const Q of a.staticWorldbookEntries ?? []) {
    const ie = Ix(Q);
    ie !== null && k.push(ie);
  }
  k.sort((Q, ie) => Q.priority !== ie.priority ? ie.priority - Q.priority : Q.id < ie.id ? -1 : Q.id > ie.id ? 1 : 0);
  const _ = Math.max(0, Math.floor(a.maxCodexBytes ?? qx)), U = [], J = [];
  let C = 0;
  for (const Q of k) {
    if (!(Q.alwaysOn || Gx(S, Q.keys)))
      continue;
    const fe = `[CODEX:${Q.id}]
${Q.content}`, K = J.length > 0 ? 2 : 0, w = el(fe);
    C + K + w > _ || (J.push(fe), U.push(Q.id), C += K + w);
  }
  const A = J.join(`

`), V = el(A), R = [];
  a.logicalClock && R.push(
    `[LOGICAL_CLOCK] Turn ${a.logicalClock.turn} | +${a.logicalClock.elapsedHours}h ${a.logicalClock.elapsedMinutes}m`
  );
  const q = Object.entries(a.activeSummaries ?? {}).filter(([, Q]) => Q.trim().length > 0).sort(([Q], [ie]) => Q < ie ? -1 : Q > ie ? 1 : 0);
  if (q.length > 0) {
    const Q = q.map(([ie, fe]) => `- ${ie}: ${fe.trim()}`);
    R.push(`[LIVE_STATE]
${Q.join(`
`)}`);
  }
  const M = a.pendingFacts ?? [];
  if (M.length > 0) {
    const Q = M.map(
      (ie) => `- (#${ie.seq} ${ie.pluginId}.${ie.actionType}) ${ie.summary}`
    );
    R.push(`[EXECUTED_ACTIONS]
${Q.join(`
`)}`);
  }
  const I = a.dicePool ?? null;
  I !== null && R.push(Hx(I));
  const W = R.join(`

`), ee = el(W), ae = [d, A, W].filter((Q) => Q.length > 0).join(`

`);
  return Ee({
    layerA: {
      text: d,
      byteLength: m,
      includedPluginIds: f
    },
    layerB: {
      text: A,
      byteLength: V,
      denoisedMessages: p,
      recalledCodexIds: U
    },
    layerC: {
      text: W,
      byteLength: ee,
      pendingFactCount: M.length,
      dicePool: I
    },
    combinedPrompt: ae,
    totalBytes: el(ae)
  });
}
function Xx(a) {
  const o = (a == null ? void 0 : a.scope) ?? "global", i = (a == null ? void 0 : a.criticality) ?? "critical", s = (a == null ? void 0 : a.extractionMode) ?? "subapi", c = (a == null ? void 0 : a.toggleable) ?? !0, f = (a == null ? void 0 : a.defaultEnabled) ?? !0, d = a == null ? void 0 : a.order, m = typeof d == "number" && Number.isFinite(d) ? Math.floor(d) : 100, g = a != null && a.customViewSlots ? [...a.customViewSlots] : [];
  return Ee({
    scope: o,
    criticality: i,
    extractionMode: s,
    toggleable: c,
    defaultEnabled: f,
    order: m,
    ...(a == null ? void 0 : a.displayName) !== void 0 ? { displayName: a.displayName } : {},
    ...(a == null ? void 0 : a.description) !== void 0 ? { description: a.description } : {},
    customViewSlots: g
  });
}
function Px(a) {
  if (!a.realmId || a.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const o = Ct(a);
  if (!o.ok)
    throw new TypeError(`RealmStateSlot is not JSON-serializable at ${o.path}: ${o.detail}`);
  const i = Ue(a);
  return Ee(i);
}
function Kx() {
  const a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  let s = null;
  const c = (d) => {
    var v, y;
    const m = a.get(d);
    if (!m || !(o.get(d) ?? m.defaultEnabled))
      return !1;
    const p = s !== null ? i.get(s) ?? null : null;
    return p !== null ? (v = p.disabledModuleIds) != null && v.includes(d) ? !1 : (y = p.enabledModuleIds) != null && y.includes(d) ? !0 : m.scope === "global" || m.scope === "realm" : m.scope === "global" || m.scope === "hub";
  }, f = (d) => {
    const m = [];
    for (const [g, p] of a.entries())
      d != null && d.has(g) || c(g) && m.push({ id: g, order: p.order });
    return m.sort((g, p) => g.order !== p.order ? g.order - p.order : g.id < p.id ? -1 : g.id > p.id ? 1 : 0), m.map((g) => g.id);
  };
  return {
    registerModule(d, m) {
      const g = Xx(m);
      return a.set(d, g), o.has(d) || o.set(d, g.defaultEnabled), g;
    },
    unregisterModule(d) {
      return o.delete(d), a.delete(d);
    },
    getManifest(d) {
      return a.get(d) ?? null;
    },
    setModuleEnabled(d, m) {
      const g = a.get(d);
      return g ? !m && !g.toggleable ? { ok: !1, reason: `Module '${d}' is non-toggleable and cannot be disabled` } : (o.set(d, m), { ok: !0 }) : { ok: !1, reason: `Module '${d}' is not registered` };
    },
    isModuleEnabledFlag(d) {
      const m = a.get(d);
      return m ? o.get(d) ?? m.defaultEnabled : !1;
    },
    isModuleActive: c,
    enterRealm(d) {
      const m = Px(d);
      return i.set(m.realmId, m), s = m.kind === "hub" ? null : m.realmId, m;
    },
    exitRealm() {
      s = null;
    },
    getActiveRealm() {
      return s === null ? null : i.get(s) ?? null;
    },
    listRealms() {
      return [...i.values()];
    },
    getOrderedActiveModuleIds: f,
    getSubApiExtractableModuleIds(d) {
      return f(d).filter((m) => {
        const g = a.get(m);
        return g !== void 0 && g.extractionMode !== "none";
      });
    },
    getToggleSnapshot() {
      var g;
      const d = {}, m = [...a.keys()].sort();
      for (const p of m)
        d[p] = o.get(p) ?? ((g = a.get(p)) == null ? void 0 : g.defaultEnabled) ?? !0;
      return Ee(d);
    },
    restoreToggles(d) {
      for (const [m, g] of Object.entries(d)) {
        const p = a.get(m);
        if (p) {
          if (!g && !p.toggleable) {
            o.set(m, !0);
            continue;
          }
          o.set(m, !!g);
        }
      }
    }
  };
}
const Iv = Ee({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function Qx(a) {
  return Fe(a) ? typeof a.turn == "number" && Number.isInteger(a.turn) && a.turn >= 0 && typeof a.elapsedHours == "number" && Number.isFinite(a.elapsedHours) && a.elapsedHours >= 0 && typeof a.elapsedMinutes == "number" && Number.isFinite(a.elapsedMinutes) && a.elapsedMinutes >= 0 : !1;
}
function Zx(a) {
  return !(!Fe(a) || typeof a.factId != "string" || a.factId.length === 0 || typeof a.seq != "number" || !Number.isInteger(a.seq) || a.seq < 1 || typeof a.pluginId != "string" || a.pluginId.length === 0 || typeof a.actionType != "string" || a.actionType.length === 0 || typeof a.summary != "string" || typeof a.createdAtMs != "number" || !Number.isFinite(a.createdAtMs) || a.createdAtMs < 0 || a.tags !== void 0 && (!Array.isArray(a.tags) || !a.tags.every((o) => typeof o == "string")) || a.payload !== void 0 && !Fe(a.payload));
}
function Fx(a) {
  if (!Fe(a) || typeof a.baseTurnUid != "string" || typeof a.baseSwipeUid != "string" || typeof a.actionSeq != "number" || !Number.isInteger(a.actionSeq) || a.actionSeq < 0 || typeof a.updatedAtMs != "number" || !Number.isFinite(a.updatedAtMs) || a.updatedAtMs < 0 || a.activeRealmId !== null && typeof a.activeRealmId != "string" || !Qx(a.logicalClock) || !Fe(a.draftNamespaces) || !Array.isArray(a.pendingFacts) || !a.pendingFacts.every(Zx) || !Ct(a).ok)
    return null;
  const i = Ue(a);
  return Ee(i);
}
function Jx() {
  let a = null;
  const o = (i, s) => a !== null && a.baseTurnUid === i && a.baseSwipeUid === s;
  return {
    getDraft() {
      return a;
    },
    isCompatibleWith: o,
    commitDraftStep(i) {
      const s = Ct(i.draftNamespaces);
      if (!s.ok)
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${s.path}: ${s.detail}`
        );
      const c = o(i.baseTurnUid, i.baseSwipeUid) ? a : null, f = ((c == null ? void 0 : c.actionSeq) ?? 0) + 1, d = [
        ...(c == null ? void 0 : c.pendingFacts) ?? [],
        ...i.appendedFacts
      ], m = Ee({
        baseTurnUid: i.baseTurnUid,
        baseSwipeUid: i.baseSwipeUid,
        actionSeq: f,
        updatedAtMs: i.updatedAtMs,
        activeRealmId: i.activeRealmId,
        logicalClock: {
          turn: i.logicalClock.turn,
          elapsedHours: i.logicalClock.elapsedHours,
          elapsedMinutes: i.logicalClock.elapsedMinutes
        },
        draftNamespaces: Ue(i.draftNamespaces),
        pendingFacts: Ue(d)
      });
      return a = m, m;
    },
    consumeIfCompatible(i, s) {
      if (!o(i, s))
        return a = null, null;
      const c = a;
      return a = null, c;
    },
    discard() {
      return a === null ? !1 : (a = null, !0);
    },
    serialize() {
      return a === null ? null : JSON.stringify(a);
    },
    restore(i) {
      let s = i;
      if (typeof i == "string") {
        if (i.trim().length === 0)
          return a = null, null;
        try {
          s = JSON.parse(i);
        } catch {
          return null;
        }
      }
      const c = Fx(s);
      return c === null ? null : (a = c, c);
    }
  };
}
function kl(a) {
  return a instanceof Error ? a.message || a.name : String(a);
}
function Wx(a, o) {
  const i = typeof o.turnsDelta == "number" && Number.isFinite(o.turnsDelta) ? Math.max(0, Math.floor(o.turnsDelta)) : 0, s = typeof o.hoursDelta == "number" && Number.isFinite(o.hoursDelta) ? Math.max(0, Math.floor(o.hoursDelta)) : 0, c = typeof o.minutesDelta == "number" && Number.isFinite(o.minutesDelta) ? Math.max(0, Math.floor(o.minutesDelta)) : 0, f = a.elapsedMinutes + c, d = Math.floor(f / 60), m = f % 60;
  return {
    turn: a.turn + i,
    elapsedHours: a.elapsedHours + s + d,
    elapsedMinutes: m
  };
}
function Vv(a) {
  return a.turn > 0 || a.elapsedHours > 0 || a.elapsedMinutes > 0;
}
function e1(a) {
  return Fe(a) ? !!(a.rejected === !0 && typeof a.reason == "string" || Object.prototype.hasOwnProperty.call(a, "nextState")) : !1;
}
function t1(a) {
  const o = Ct(a);
  if (!o.ok)
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${o.path}: ${o.detail}`);
  const i = a.metadata !== void 0 ? Ue(a.metadata) : void 0, s = {
    worldId: a.worldId,
    characterId: a.characterId,
    loreEntries: [...a.loreEntries],
    ...i !== void 0 ? { metadata: i } : {}
  };
  return Ee(s);
}
function n1(a) {
  return a === "neutral" || a === "positive" || a === "warning" || a === "critical";
}
function Ms(a) {
  if (!Array.isArray(a))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const o = [];
  for (let i = 0; i < a.length; i++) {
    const s = a[i];
    if (!Fe(s))
      return { ok: !1, message: `StageCue[${i}] must be a plain object` };
    if (typeof s.type != "string" || s.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${i}].type must be a non-empty string` };
    if (!Array.isArray(s.actors) || !s.actors.every((g) => typeof g == "string"))
      return { ok: !1, message: `StageCue[${i}].actors must be a string array` };
    if (!n1(s.tone))
      return { ok: !1, message: `StageCue[${i}].tone is invalid` };
    if (!Fe(s.deltas))
      return { ok: !1, message: `StageCue[${i}].deltas must be a plain object` };
    const c = {};
    for (const g of Object.keys(s.deltas)) {
      const p = s.deltas[g];
      if (typeof p == "number") {
        if (!Number.isFinite(p))
          return { ok: !1, message: `StageCue[${i}].deltas.${g} must be finite` };
        c[g] = p;
      } else if (typeof p == "string" || typeof p == "boolean")
        c[g] = p;
      else
        return {
          ok: !1,
          message: `StageCue[${i}].deltas.${g} must be finite number, string, or boolean`
        };
    }
    let f;
    if (s.tags !== void 0) {
      if (!Array.isArray(s.tags) || !s.tags.every((g) => typeof g == "string"))
        return { ok: !1, message: `StageCue[${i}].tags must be a string array` };
      f = [...s.tags];
    }
    let d;
    if (s.payload !== void 0) {
      if (!Fe(s.payload))
        return { ok: !1, message: `StageCue[${i}].payload must be a plain object` };
      const g = Ct(s.payload);
      if (!g.ok)
        return {
          ok: !1,
          message: `StageCue[${i}].payload is not serializable at ${g.path}: ${g.detail}`
        };
      const p = Ue(s.payload);
      if (!Fe(p))
        return { ok: !1, message: `StageCue[${i}].payload failed clone validation` };
      d = p;
    }
    const m = {
      type: s.type,
      actors: [...s.actors],
      deltas: c,
      tone: s.tone,
      ...f !== void 0 ? { tags: f } : {},
      ...d !== void 0 ? { payload: d } : {}
    };
    o.push(Ee(m));
  }
  return { ok: !0, cues: Ee(o) };
}
function Gv(a, o, i, s, c, f, d, m) {
  if (!a || a.length === 0)
    return [];
  const g = [];
  for (let p = 0; p < a.length; p++) {
    const v = a[p];
    if (!v || typeof v.summary != "string")
      continue;
    let y;
    if (v.payload !== void 0 && Ct(v.payload).ok) {
      const k = Ue(v.payload);
      Fe(k) && (y = k);
    }
    const b = {
      factId: Yo(
        "fact",
        `${f}:${d}:${s}:${o}:${i}:${v.summary}`,
        m + p
      ),
      seq: s,
      pluginId: o,
      actionType: i,
      summary: v.summary,
      ...v.tags ? { tags: [...v.tags] } : {},
      ...y !== void 0 ? { payload: y } : {},
      createdAtMs: c
    };
    g.push(Ee(b));
  }
  return g;
}
function a1(a, o) {
  return {
    id: a.id,
    version: a.version,
    schemaVersion: a.schemaVersion,
    manifest: o,
    ...a.gmPrompt !== void 0 ? { gmPrompt: a.gmPrompt } : {},
    resolveBaseState(i, s) {
      if (s !== void 0 && Object.prototype.hasOwnProperty.call(s, a.id))
        return { ok: !0, state: s[a.id] };
      if (!(i !== null && Object.prototype.hasOwnProperty.call(i.namespaces, a.id)))
        try {
          return { ok: !0, state: a.initialState() };
        } catch (m) {
          return { ok: !1, phase: "initialState", message: kl(m) };
        }
      const f = i.namespaces[a.id], d = i.meta.schemaVersions[a.id];
      if (d !== a.schemaVersion)
        try {
          const m = typeof d == "number" ? d : 0;
          return { ok: !0, state: a.migrate(f, m) };
        } catch (m) {
          return { ok: !1, phase: "migrate", message: kl(m) };
        }
      return { ok: !0, state: f };
    },
    validateDelta(i) {
      const s = a.extractionSpec.validate(i);
      return s.ok ? { ok: !0, value: s.value } : { ok: !1, message: s.reason };
    },
    reduce(i, s, c) {
      const f = i, d = s;
      return a.reduce(f, d, c);
    },
    ...a.reduceV2 ? {
      reduceV2(i, s, c) {
        const f = i, d = s;
        return a.reduceV2(f, d, c);
      }
    } : {},
    ...a.handleAction ? {
      handleAction(i, s, c, f) {
        const d = i;
        return a.handleAction(d, s, c, f);
      }
    } : {},
    ...a.handleEvent ? {
      handleEvent(i, s, c) {
        const f = i;
        return a.handleEvent(f, s, c);
      }
    } : {},
    ...a.buildCodexEntries ? {
      buildCodexEntries(i, s) {
        const c = i;
        return a.buildCodexEntries(c, s);
      }
    } : {},
    ...a.buildDeclarativePanel ? {
      buildDeclarativePanel(i, s) {
        const c = i;
        return a.buildDeclarativePanel(c, s);
      }
    } : {},
    formatSummary(i) {
      const s = i;
      return a.formatSummary(s);
    },
    ...a.postCommit ? { postCommit: a.postCommit } : {}
  };
}
function l1(a) {
  const o = t1(a.world), i = a.codec ?? Qs(), s = a.circuitBreakerThreshold ?? xx;
  if (!Number.isInteger(s) || s < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const c = a.tokenManager ?? Rp(), f = a.realmManager ?? Kx(), d = a.stagedDraftManager ?? Jx(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), p = () => {
    const C = /* @__PURE__ */ new Set();
    for (const [A, V] of g.entries())
      V.status === "circuit_open" && C.add(A);
    return C;
  }, v = () => {
    const C = {};
    for (const [A, V] of g.entries())
      C[A] = Ee({
        pluginId: A,
        consecutiveFailures: V.consecutiveFailures,
        threshold: s,
        status: V.status,
        ...V.lastError !== void 0 ? { lastError: V.lastError } : {},
        ...V.trippedAtMs !== void 0 ? { trippedAtMs: V.trippedAtMs } : {}
      });
    return Ee(C);
  }, y = (C, A, V) => {
    const R = g.get(C);
    R && (R.consecutiveFailures += 1, R.lastError = A, R.consecutiveFailures >= s ? (R.status = "circuit_open", R.trippedAtMs = V) : R.status = "degraded");
  }, b = (C) => {
    const A = g.get(C);
    A && (A.consecutiveFailures = 0, A.status = "healthy", delete A.lastError, delete A.trippedAtMs);
  }, S = (C, A) => ({
    world: o,
    activeRealm: f.getActiveRealm(),
    logicalClock: Ee({ ...A }),
    readNamespace(V) {
      if (Object.prototype.hasOwnProperty.call(C, V))
        return C[V];
    }
  }), k = (C, A, V, R, q) => ({
    ...S(C, A),
    turnUid: V,
    swipeUid: R,
    actionSeq: q,
    rng: jp(V, R, q)
  }), _ = (C, A, V, R, q, M, I, W) => {
    const ee = [...C];
    let ue = V;
    const ae = [], Q = [], ie = [];
    let fe = 0, K = W;
    for (; ee.length > 0; ) {
      const w = ee.shift();
      if (!w)
        break;
      if (w.hop > 8)
        return {
          ok: !1,
          failureCode: "MAX_EVENT_HOPS_EXCEEDED",
          reason: `DomainEvent '${w.input.type}' exceeded max hop limit (8)`,
          logicalClock: ue,
          emittedEvents: ae,
          emittedFacts: Q,
          stageCues: ie
        };
      const X = Ct(w.input.payload);
      if (!X.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${w.input.type}' payload not serializable at ${X.path}: ${X.detail}`,
          logicalClock: ue,
          emittedEvents: ae,
          emittedFacts: Q,
          stageCues: ie
        };
      const ce = Ue(w.input.payload);
      if (!Fe(ce))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${w.input.type}' payload must be a plain object`,
          logicalClock: ue,
          emittedEvents: ae,
          emittedFacts: Q,
          stageCues: ie
        };
      const P = Ee({
        eventId: Yo(
          "evt",
          `${R}:${q}:${M}:${w.sourcePluginId}:${w.input.type}:${w.hop}`,
          fe++
        ),
        sourcePluginId: w.sourcePluginId,
        hop: w.hop,
        type: w.input.type,
        ...w.input.targetPluginId !== void 0 ? { targetPluginId: w.input.targetPluginId } : {},
        payload: ce
      });
      ae.push(P), P.type === Ro && (ue = Wx(ue, P.payload));
      const me = [];
      if (P.targetPluginId !== void 0) {
        const ve = m.get(P.targetPluginId), be = g.get(P.targetPluginId);
        ve && ve.handleEvent && (be == null ? void 0 : be.status) !== "circuit_open" && f.isModuleActive(ve.id) && me.push(ve.id);
      } else {
        const ve = [...m.keys()].sort();
        for (const be of ve) {
          if (be === P.sourcePluginId)
            continue;
          const T = m.get(be), B = g.get(be);
          T && T.handleEvent && (B == null ? void 0 : B.status) !== "circuit_open" && f.isModuleActive(be) && me.push(be);
        }
      }
      for (const ve of me) {
        const be = m.get(ve);
        if (!be || !be.handleEvent)
          continue;
        const T = Object.prototype.hasOwnProperty.call(A, ve) ? Ee(Ue(A[ve])) : Ee(Ue(be.resolveBaseState(null).ok ? be.resolveBaseState(null).state : {})), B = k(
          A,
          ue,
          R,
          q,
          M
        );
        let ne;
        try {
          ne = be.handleEvent(T, P, B);
        } catch (O) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${ve}' threw in handleEvent('${P.type}'): ${kl(O)}`,
            logicalClock: ue,
            emittedEvents: ae,
            emittedFacts: Q,
            stageCues: ie
          };
        }
        if (ne.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: ne.reason,
            logicalClock: ue,
            emittedEvents: ae,
            emittedFacts: Q,
            stageCues: ie
          };
        const se = Ct(ne.nextState);
        if (!se.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${ve}' produced non-serializable state at ${se.path}: ${se.detail}`,
            logicalClock: ue,
            emittedEvents: ae,
            emittedFacts: Q,
            stageCues: ie
          };
        if (A[ve] = Ee(Ue(ne.nextState)), ne.cues && ne.cues.length > 0) {
          const O = Ms(ne.cues);
          if (!O.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${ve}' emitted invalid StageCue: ${O.message}`,
              logicalClock: ue,
              emittedEvents: ae,
              emittedFacts: Q,
              stageCues: ie
            };
          ie.push(...O.cues);
        }
        if (ne.actionFacts && ne.actionFacts.length > 0) {
          const O = Gv(
            ne.actionFacts,
            ve,
            `event:${P.type}`,
            M,
            I,
            R,
            q,
            K
          );
          K += O.length, Q.push(...O);
        }
        if (ne.events && ne.events.length > 0)
          for (const O of ne.events)
            ee.push({
              sourcePluginId: ve,
              hop: P.hop + 1,
              input: O
            });
      }
    }
    return {
      ok: !0,
      logicalClock: ue,
      emittedEvents: ae,
      emittedFacts: Q,
      stageCues: ie
    };
  }, U = (C, A, V) => {
    const R = A ?? (C == null ? void 0 : C.meta.turnUid) ?? "", q = V ?? (C == null ? void 0 : C.meta.swipeUid) ?? "", M = d.isCompatibleWith(R, q) ? d.getDraft() : null, I = {};
    if (C)
      for (const ee of Object.keys(C.namespaces))
        I[ee] = Ue(C.namespaces[ee]);
    if (M)
      for (const ee of Object.keys(M.draftNamespaces))
        I[ee] = Ue(M.draftNamespaces[ee]);
    for (const [ee, ue] of m.entries())
      if (!Object.prototype.hasOwnProperty.call(I, ee)) {
        const ae = ue.resolveBaseState(C);
        ae.ok && Ct(ae.state).ok && (I[ee] = Ue(ae.state));
      }
    const W = M ? { ...M.logicalClock } : C != null && C.meta.logicalClock ? { ...C.meta.logicalClock } : { ...Iv };
    return { namespaces: I, logicalClock: W, compatibleDraft: M };
  }, J = (C) => {
    var ve, be;
    const A = U(
      C.baseEnvelope,
      C.baseTurnUid,
      C.baseSwipeUid
    ), V = Ee(Ue(A.namespaces)), R = Ee({ ...A.logicalClock }), q = (((ve = A.compatibleDraft) == null ? void 0 : ve.actionSeq) ?? 0) + 1, M = (T, B) => ({
      ok: !1,
      failureCode: T,
      reason: B,
      draftNamespaces: V,
      logicalClock: R,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: d.getDraft()
    }), I = C.params ?? {}, W = Ct(I);
    if (!W.ok)
      return M(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${W.path}: ${W.detail}`
      );
    const ee = Ee(Ue(I)), ue = Ue(A.namespaces);
    let ae = { ...A.logicalClock };
    const Q = [], ie = [], fe = [];
    if (C.pluginId === "kernel" && C.actionType === Ro)
      Q.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: Ro,
          payload: ee
        }
      });
    else {
      const T = m.get(C.pluginId);
      if (!T)
        return M("PLUGIN_NOT_FOUND", `Plugin '${C.pluginId}' is not registered`);
      const B = g.get(C.pluginId);
      if ((B == null ? void 0 : B.status) === "circuit_open")
        return M("PLUGIN_CIRCUIT_OPEN", `Plugin '${C.pluginId}' circuit breaker is open`);
      if (!f.isModuleActive(C.pluginId))
        return M("PLUGIN_INACTIVE", `Plugin '${C.pluginId}' is currently inactive`);
      if (!T.handleAction)
        return M(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${C.pluginId}' does not implement handleAction`
        );
      const ne = Ee(Ue(ue[C.pluginId])), se = k(
        ue,
        ae,
        C.baseTurnUid,
        C.baseSwipeUid,
        q
      );
      let O;
      try {
        O = T.handleAction(ne, C.actionType, ee, se);
      } catch (pe) {
        return M("PLUGIN_EXCEPTION", kl(pe));
      }
      if (O.rejected === !0)
        return M("TRANSACTION_REJECTED", O.reason);
      const ge = Ct(O.nextState);
      if (!ge.ok)
        return M(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${ge.path}: ${ge.detail}`
        );
      if (ue[C.pluginId] = Ee(Ue(O.nextState)), O.cues && O.cues.length > 0) {
        const pe = Ms(O.cues);
        if (!pe.ok)
          return M("NON_SERIALIZABLE_STATE", pe.message);
        fe.push(...pe.cues);
      }
      if (O.actionFacts && O.actionFacts.length > 0 && ie.push(
        ...Gv(
          O.actionFacts,
          C.pluginId,
          C.actionType,
          q,
          C.nowMs,
          C.baseTurnUid,
          C.baseSwipeUid,
          0
        )
      ), O.events && O.events.length > 0)
        for (const pe of O.events)
          Q.push({
            sourcePluginId: C.pluginId,
            hop: 1,
            input: pe
          });
    }
    const K = _(
      Q,
      ue,
      ae,
      C.baseTurnUid,
      C.baseSwipeUid,
      q,
      C.nowMs,
      ie.length
    );
    if (!K.ok)
      return M(
        K.failureCode ?? "TRANSACTION_REJECTED",
        K.reason ?? "Event cascade rejected"
      );
    ae = K.logicalClock;
    const w = Ee([...ie, ...K.emittedFacts]), X = Ee([...fe, ...K.stageCues]), ce = Ee(
      Ue(ue)
    ), P = Ee({ ...ae });
    let me = d.getDraft();
    return C.persistToStagedDraft !== !1 && (me = d.commitDraftStep({
      baseTurnUid: C.baseTurnUid,
      baseSwipeUid: C.baseSwipeUid,
      updatedAtMs: C.nowMs,
      activeRealmId: ((be = f.getActiveRealm()) == null ? void 0 : be.realmId) ?? null,
      logicalClock: P,
      draftNamespaces: ce,
      appendedFacts: w
    })), {
      ok: !0,
      draftNamespaces: ce,
      logicalClock: P,
      emittedEvents: Ee(K.emittedEvents),
      emittedFacts: w,
      stageCues: X,
      stagedDraft: me
    };
  };
  return {
    getWorldDomain() {
      return o;
    },
    getTokenManager() {
      return c;
    },
    getCodec() {
      return i;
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
      const A = f.registerModule(C.id, C.manifest);
      m.set(C.id, a1(C, A)), g.set(C.id, {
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
    setModuleEnabled(C, A) {
      return f.setModuleEnabled(C, A);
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
      return f.getOrderedActiveModuleIds(p());
    },
    getSubApiExtractablePluginIds() {
      return f.getSubApiExtractableModuleIds(p());
    },
    getCircuitStates() {
      return v();
    },
    resetPluginCircuit(C) {
      const A = g.get(C);
      return A ? (A.consecutiveFailures = 0, A.status = "healthy", delete A.lastError, delete A.trippedAtMs, !0) : !1;
    },
    formatSummaries(C) {
      const A = {};
      if (!C)
        return A;
      for (const [V, R] of m.entries()) {
        const q = g.get(V);
        if ((q == null ? void 0 : q.status) !== "circuit_open" && f.isModuleActive(V) && Object.prototype.hasOwnProperty.call(C.namespaces, V))
          try {
            A[V] = R.formatSummary(C.namespaces[V]);
          } catch {
          }
      }
      return A;
    },
    dispatchAction: J,
    tickClock(C) {
      const A = {};
      return C.payload.turnsDelta !== void 0 && (A.turnsDelta = C.payload.turnsDelta), C.payload.hoursDelta !== void 0 && (A.hoursDelta = C.payload.hoursDelta), C.payload.minutesDelta !== void 0 && (A.minutesDelta = C.payload.minutesDelta), C.payload.reason !== void 0 && (A.reason = C.payload.reason), J({
        pluginId: "kernel",
        actionType: Ro,
        params: A,
        baseEnvelope: C.baseEnvelope,
        baseTurnUid: C.baseTurnUid,
        baseSwipeUid: C.baseSwipeUid,
        nowMs: C.nowMs,
        ...C.persistToStagedDraft !== void 0 ? { persistToStagedDraft: C.persistToStagedDraft } : {}
      });
    },
    assembleContext(C) {
      var ee, ue, ae;
      const A = U(
        C.baseEnvelope,
        ((ee = C.baseEnvelope) == null ? void 0 : ee.meta.turnUid) ?? "",
        ((ue = C.baseEnvelope) == null ? void 0 : ue.meta.swipeUid) ?? ""
      ), V = f.getOrderedActiveModuleIds(p()), R = S(A.namespaces, A.logicalClock), q = [], M = [], I = {};
      for (const Q of V) {
        const ie = m.get(Q);
        if (ie && (ie.gmPrompt && ie.gmPrompt.trim().length > 0 && q.push({
          pluginId: Q,
          order: ie.manifest.order,
          gmPrompt: ie.gmPrompt
        }), Object.prototype.hasOwnProperty.call(A.namespaces, Q))) {
          const fe = Ee(Ue(A.namespaces[Q]));
          try {
            const K = ie.formatSummary(fe);
            K.trim().length > 0 && (I[Q] = K);
          } catch {
          }
          if (ie.buildCodexEntries)
            try {
              const K = ie.buildCodexEntries(fe, R);
              Array.isArray(K) && M.push(...K);
            } catch {
            }
        }
      }
      const W = C.includeDicePool ? Bx({
        turnUid: C.turnUid,
        swipeUid: C.swipeUid
      }) : null;
      return Yx({
        activeModulePrompts: q,
        activeRealm: f.getActiveRealm(),
        ...C.recentMessages ? { recentMessages: C.recentMessages } : {},
        ...C.queryText !== void 0 ? { queryText: C.queryText } : {},
        dynamicCodexEntries: M,
        ...C.staticWorldbookEntries ? { staticWorldbookEntries: C.staticWorldbookEntries } : {},
        activeSummaries: I,
        pendingFacts: ((ae = A.compatibleDraft) == null ? void 0 : ae.pendingFacts) ?? [],
        logicalClock: Vv(A.logicalClock) ? A.logicalClock : null,
        dicePool: W,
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
      const A = U(
        C,
        (C == null ? void 0 : C.meta.turnUid) ?? "",
        (C == null ? void 0 : C.meta.swipeUid) ?? ""
      ), V = f.getOrderedActiveModuleIds(p()), R = S(A.namespaces, A.logicalClock), q = [];
      for (const M of V) {
        const I = m.get(M);
        if (!(!I || !I.buildDeclarativePanel) && Object.prototype.hasOwnProperty.call(A.namespaces, M))
          try {
            const W = Ee(Ue(A.namespaces[M])), ee = I.buildDeclarativePanel(W, R);
            if (ee !== null && Ct(ee).ok) {
              const ae = Ee(Ue(ee));
              q.push({
                spec: ae,
                order: ee.order ?? I.manifest.order
              });
            }
          } catch {
          }
      }
      return q.sort((M, I) => M.order !== I.order ? M.order - I.order : M.spec.pluginId < I.spec.pluginId ? -1 : M.spec.pluginId > I.spec.pluginId ? 1 : 0), Ee(q.map((M) => M.spec));
    },
    commitTurn(C) {
      if (C.token !== void 0) {
        const O = c.validate(C.token);
        if (!O.valid)
          return {
            status: "sync_failed",
            failureReason: "TOKEN_INVALIDATED",
            tokenInvalidationReason: O.reason,
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: [],
            skippedCircuitOpenPlugins: [],
            circuitStates: v()
          };
      }
      const A = C.ancestorState ? Ee({
        meta: {
          ...C.ancestorState.meta,
          schemaVersions: { ...C.ancestorState.meta.schemaVersions }
        },
        namespaces: Ue(C.ancestorState.namespaces)
      }) : null, V = (A == null ? void 0 : A.meta.turnUid) ?? "", R = (A == null ? void 0 : A.meta.swipeUid) ?? "", q = d.isCompatibleWith(V, R) ? d.getDraft() : null;
      let M = q ? { ...q.logicalClock } : A != null && A.meta.logicalClock ? { ...A.meta.logicalClock } : { ...Iv };
      const I = [], W = [], ee = C.rawDeltas ?? {}, ue = [], ae = {}, Q = {}, ie = [...m.values()];
      for (const O of ie) {
        const ge = g.get(O.id), pe = O.manifest.criticality === "optional";
        if ((ge == null ? void 0 : ge.status) === "circuit_open") {
          W.push(O.id), q && Object.prototype.hasOwnProperty.call(q.draftNamespaces, O.id) ? (ae[O.id] = Ue(q.draftNamespaces[O.id]), Q[O.id] = O.schemaVersion) : A && Object.prototype.hasOwnProperty.call(A.namespaces, O.id) && (ae[O.id] = Ue(A.namespaces[O.id]), Q[O.id] = A.meta.schemaVersions[O.id] ?? O.schemaVersion);
          continue;
        }
        if (!f.isModuleActive(O.id)) {
          q && Object.prototype.hasOwnProperty.call(q.draftNamespaces, O.id) ? (ae[O.id] = Ue(q.draftNamespaces[O.id]), Q[O.id] = O.schemaVersion) : A && Object.prototype.hasOwnProperty.call(A.namespaces, O.id) && (ae[O.id] = Ue(A.namespaces[O.id]), Q[O.id] = A.meta.schemaVersions[O.id] ?? O.schemaVersion);
          continue;
        }
        const re = O.resolveBaseState(
          A,
          q == null ? void 0 : q.draftNamespaces
        );
        if (!re.ok) {
          I.push({
            pluginId: O.id,
            phase: re.phase,
            message: re.message
          }), y(O.id, re.message, C.updatedAtMs), A && Object.prototype.hasOwnProperty.call(A.namespaces, O.id) && (ae[O.id] = Ue(A.namespaces[O.id]), Q[O.id] = A.meta.schemaVersions[O.id] ?? O.schemaVersion);
          continue;
        }
        const le = Ct(re.state);
        if (!le.ok) {
          const Ae = `Non-serializable base state at ${le.path}: ${le.detail}`;
          I.push({
            pluginId: O.id,
            phase: "serialize",
            message: Ae
          }), y(O.id, Ae, C.updatedAtMs);
          continue;
        }
        const Te = Ee(Ue(re.state)), et = Object.prototype.hasOwnProperty.call(ee, O.id);
        if (O.manifest.extractionMode === "none" && !et) {
          ae[O.id] = Te, Q[O.id] = O.schemaVersion, ue.push({
            entry: O,
            frozenBaseState: Te,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const yt = et ? ee[O.id] : {};
        let Je;
        try {
          const Ae = O.validateDelta(yt);
          if (!Ae.ok) {
            if (I.push({
              pluginId: O.id,
              phase: "validate",
              message: Ae.message
            }), pe) {
              y(O.id, Ae.message, C.updatedAtMs), ae[O.id] = Te, Q[O.id] = O.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: I,
              skippedCircuitOpenPlugins: W,
              circuitStates: v()
            };
          }
          Je = Ae.value;
        } catch (Ae) {
          const ct = kl(Ae);
          I.push({
            pluginId: O.id,
            phase: "validate",
            message: ct
          }), y(O.id, ct, C.updatedAtMs), ae[O.id] = Te, Q[O.id] = O.schemaVersion;
          continue;
        }
        const qe = Ct(Je);
        if (!qe.ok) {
          const Ae = `Non-serializable validated delta at ${qe.path}: ${qe.detail}`;
          if (I.push({
            pluginId: O.id,
            phase: "validate",
            message: Ae
          }), pe) {
            y(O.id, Ae, C.updatedAtMs), ae[O.id] = Te, Q[O.id] = O.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: I,
            skippedCircuitOpenPlugins: W,
            circuitStates: v()
          };
        }
        ue.push({
          entry: O,
          frozenBaseState: Te,
          validatedDelta: Ee(Ue(Je)),
          skipReduce: !1
        });
      }
      const fe = /* @__PURE__ */ new Set(), K = [], w = [], X = {};
      for (const O of ue)
        X[O.entry.id] = O.frozenBaseState;
      for (const O of ue) {
        if (O.skipReduce) {
          fe.add(O.entry.id);
          continue;
        }
        const ge = O.entry.manifest.criticality === "optional";
        try {
          let pe;
          if (O.entry.reduceV2) {
            const le = k(
              X,
              M,
              C.turnUid,
              C.swipeUid,
              0
            ), Te = O.entry.reduceV2(
              O.frozenBaseState,
              O.validatedDelta,
              le
            );
            if (e1(Te)) {
              if (Te.rejected === !0) {
                if (I.push({
                  pluginId: O.entry.id,
                  phase: "reduce",
                  message: Te.reason
                }), ge) {
                  y(O.entry.id, Te.reason, C.updatedAtMs), ae[O.entry.id] = O.frozenBaseState, Q[O.entry.id] = O.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: !1,
                  stageCues: [],
                  pluginErrors: I,
                  skippedCircuitOpenPlugins: W,
                  circuitStates: v()
                };
              }
              if (pe = Te.nextState, Te.cues && Te.cues.length > 0) {
                const et = Ms(Te.cues);
                et.ok && w.push(...et.cues);
              }
              if (Te.events && Te.events.length > 0)
                for (const et of Te.events)
                  K.push({
                    sourcePluginId: O.entry.id,
                    hop: 1,
                    input: et
                  });
            } else
              pe = Te;
          } else
            pe = O.entry.reduce(
              O.frozenBaseState,
              O.validatedDelta,
              o
            );
          const re = Ct(pe);
          if (!re.ok) {
            const le = `Non-serializable reduced state at ${re.path}: ${re.detail}`;
            I.push({
              pluginId: O.entry.id,
              phase: "serialize",
              message: le
            }), y(O.entry.id, le, C.updatedAtMs), ae[O.entry.id] = O.frozenBaseState, Q[O.entry.id] = O.entry.schemaVersion;
            continue;
          }
          ae[O.entry.id] = Ee(Ue(pe)), Q[O.entry.id] = O.entry.schemaVersion, fe.add(O.entry.id);
        } catch (pe) {
          const re = kl(pe);
          I.push({
            pluginId: O.entry.id,
            phase: "reduce",
            message: re
          }), y(O.entry.id, re, C.updatedAtMs), ae[O.entry.id] = O.frozenBaseState, Q[O.entry.id] = O.entry.schemaVersion;
        }
      }
      if (C.clockTick) {
        const O = {};
        C.clockTick.turnsDelta !== void 0 && (O.turnsDelta = C.clockTick.turnsDelta), C.clockTick.hoursDelta !== void 0 && (O.hoursDelta = C.clockTick.hoursDelta), C.clockTick.minutesDelta !== void 0 && (O.minutesDelta = C.clockTick.minutesDelta), C.clockTick.reason !== void 0 && (O.reason = C.clockTick.reason), K.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: Ro,
            payload: O
          }
        });
      }
      if (K.length > 0) {
        const O = _(
          K,
          ae,
          M,
          C.turnUid,
          C.swipeUid,
          0,
          C.updatedAtMs,
          0
        );
        if (!O.ok)
          return I.push({
            pluginId: "kernel",
            phase: "handleEvent",
            message: O.reason ?? "DomainEvent cascade failed"
          }), {
            status: "sync_failed",
            failureReason: O.failureCode === "MAX_EVENT_HOPS_EXCEEDED" ? "MAX_EVENT_HOPS_EXCEEDED" : "TRANSACTION_REJECTED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: I,
            skippedCircuitOpenPlugins: W,
            circuitStates: v()
          };
        M = O.logicalClock, w.push(...O.stageCues);
      }
      const ce = Object.keys(ae).sort(), P = {}, me = {};
      for (const O of ce) {
        P[O] = ae[O];
        const ge = Q[O];
        ge !== void 0 && (me[O] = ge);
      }
      const ve = f.getActiveRealm(), be = [...m.keys()].some(
        (O) => !f.isModuleActive(O)
      ), T = f.getOrderedActiveModuleIds(p()), B = Vv(M) || (A == null ? void 0 : A.meta.logicalClock) !== void 0, ne = Ee({
        meta: {
          turnUid: C.turnUid,
          swipeUid: C.swipeUid,
          contentFingerprint: ea(C.content),
          status: "committed",
          updatedAtMs: C.updatedAtMs,
          schemaVersions: me,
          ...ve !== null ? { activeRealmId: ve.realmId } : {},
          ...be || ve !== null ? { enabledModuleIds: T } : {},
          ...B ? { logicalClock: M } : {}
        },
        namespaces: P
      }), se = i.encode(ne);
      if (!se.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: se,
          budgetWarning: se.warning,
          stageCues: [],
          pluginErrors: I,
          skippedCircuitOpenPlugins: W,
          circuitStates: v()
        };
      q !== null && d.consumeIfCompatible(V, R);
      for (const O of ue) {
        const ge = O.entry.id;
        if (fe.has(ge)) {
          if (!O.entry.postCommit) {
            b(ge);
            continue;
          }
          try {
            const pe = O.entry.postCommit(
              ne.namespaces,
              o
            ), re = Ms(pe);
            if (!re.ok) {
              I.push({
                pluginId: ge,
                phase: "postCommit",
                message: re.message
              }), y(ge, re.message, C.updatedAtMs);
              continue;
            }
            w.push(...re.cues), b(ge);
          } catch (pe) {
            const re = kl(pe);
            I.push({
              pluginId: ge,
              phase: "postCommit",
              message: re
            }), y(ge, re, C.updatedAtMs);
          }
        }
      }
      return C.token !== void 0 && c.completeToken(C.token), {
        status: "committed",
        envelope: ne,
        encodeResult: se,
        budgetWarning: se.warning,
        stageCues: Ee(w),
        pluginErrors: I,
        skippedCircuitOpenPlugins: W,
        circuitStates: v()
      };
    },
    dispose() {
      d.discard(), c.dispose();
    }
  };
}
function i1(a, o, i, s, c) {
  return {
    chatId: a,
    sendDate: o,
    normalizedContentFingerprint: ea(i),
    envelope: s,
    savedAtMs: c
  };
}
function Ff(a, o, i = od) {
  const s = Math.max(1, Math.floor(i)), c = a.filter((m) => m.chatId !== o.chatId), d = a.filter((m) => m.chatId === o.chatId).concat(o).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-s);
  return [...c, ...d];
}
function o1(a, o, i = Zf, s = od) {
  const c = Ff(a, o, s), f = Math.max(1, Math.floor(i));
  return [...c].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-f);
}
function r1(a, o) {
  return a === null ? !0 : a.meta.updatedAtMs < o.meta.updatedAtMs;
}
function s1(a, o, i, s) {
  if (a.chatId !== o)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: a
    };
  const f = (s ?? Qs()).decode(a.envelope);
  if (f === null || f.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: a
    };
  let d = -1, m = -1, g = "active", p = null;
  for (const v of i) {
    if (v.role !== "assistant")
      continue;
    const y = v.swipes && v.activeSwipeIndex >= 0 && v.activeSwipeIndex < v.swipes.length ? v.swipes[v.activeSwipeIndex] : void 0, b = (y == null ? void 0 : y.sendDate) ?? v.sendDate, S = (y == null ? void 0 : y.content) ?? v.content, k = ea(S);
    if (b === a.sendDate && k === a.normalizedContentFingerprint) {
      d = v.messageIndex, m = v.activeSwipeIndex, g = "active", p = y ? y.existingEnvelope : v.existingEnvelope;
      break;
    }
    if (v.swipes && v.swipes.length > 0) {
      for (let _ = 0; _ < v.swipes.length; _++) {
        if (_ === v.activeSwipeIndex)
          continue;
        const U = v.swipes[_];
        if (!U)
          continue;
        const J = U.sendDate ?? v.sendDate, C = ea(U.content);
        if (J === a.sendDate && C === a.normalizedContentFingerprint) {
          d = v.messageIndex, m = _, g = "swipe_scan", p = U.existingEnvelope;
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
    entry: a
  } : r1(p, f) ? {
    action: "recover",
    messageIndex: d,
    matchedSwipeIndex: m,
    matchedVia: g,
    entry: a
  } : {
    action: "discard",
    reason: "EXISTING_STATE_NEWER_OR_EQUAL",
    entry: a
  };
}
function u1(a, o, i, s) {
  const c = Qs(), f = [], d = /* @__PURE__ */ new Map();
  for (const m of a) {
    const g = s1(m, o, i, c);
    if (g.action === "discard") {
      f.push(g);
      continue;
    }
    const p = `${g.messageIndex}:${g.matchedSwipeIndex}`, v = d.get(p);
    v ? g.entry.envelope.meta.updatedAtMs > v.entry.envelope.meta.updatedAtMs ? (f.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: v.entry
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
const c1 = Ee({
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
    lockedSwipeDebounceMs: Ks
  }
}), f1 = Ee({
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
}), d1 = Ee({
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
}), m1 = Ee({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), g1 = Ee({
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
  promptStoreKey: Ps,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), h1 = Ee({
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
  probeA: c1,
  probeB: f1,
  probeC: d1,
  probeD: m1,
  probeE: g1,
  probeF: h1
});
const Jf = 200, v1 = 2e3, p1 = 4e3;
function Sa(a, o, i = p1) {
  const s = a[o];
  if (typeof s != "string") return "";
  const c = s.trim();
  return c.length <= i ? c : c.slice(0, i);
}
function Wf(a, o, i) {
  if (!Array.isArray(a)) return [];
  const s = [];
  for (const c of a) {
    if (s.length >= o) break;
    if (typeof c == "string") {
      const f = c.trim();
      f.length > 0 && s.push(f.length <= i ? f : f.slice(0, i));
    }
  }
  return s;
}
function zp(a) {
  if (typeof a == "string") {
    const o = a.trim();
    if (!o)
      return { ok: !1, reason: "Empty JSON input" };
    try {
      return { ok: !0, value: JSON.parse(o) };
    } catch (i) {
      return { ok: !1, reason: `JSON parse failed: ${i instanceof Error ? i.message : "Invalid JSON"}` };
    }
  }
  return typeof a == "object" && a !== null ? { ok: !0, value: a } : { ok: !1, reason: "Input must be a JSON string or object" };
}
function $p(a, o) {
  let i = [];
  if (Array.isArray(a))
    i = a;
  else if (Fe(a))
    i = Object.values(a);
  else
    return [];
  const s = [];
  for (let c = 0; c < i.length; c++) {
    if (s.length >= Jf) {
      o.push(`Worldbook entries capped at ${Jf}`);
      break;
    }
    const f = i[c];
    if (!Fe(f)) continue;
    const d = Sa(f, "content", v1);
    if (!d) continue;
    const m = Array.isArray(f.keys) ? Wf(f.keys, 32, 64) : Wf(f.key, 32, 64), g = Sa(f, "comment", 128) || Sa(f, "name", 128) || `entry_${c}`, p = f.uid ?? f.id, v = typeof p == "string" || typeof p == "number" ? String(p) : `wb_${Go(`${g}:${d}`).slice(0, 8)}`, y = typeof f.enabled == "boolean" ? f.enabled : typeof f.disable == "boolean" ? !f.disable : !0, b = !!f.constant, S = f.order ?? f.insertion_order, k = typeof S == "number" && Number.isFinite(S) ? Math.floor(S) : c;
    s.push({
      uid: v,
      keys: m,
      comment: g,
      content: d,
      enabled: y,
      constant: b,
      order: k
    });
  }
  return s.sort((c, f) => c.order - f.order), s;
}
function y1(a) {
  const o = zp(a);
  if (!o.ok) return o;
  if (!Fe(o.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const i = o.value, s = [];
  let c = "legacy_v1", f = i;
  i.spec === "chara_card_v3" && Fe(i.data) ? (c = "chara_card_v3", f = i.data) : (i.spec === "chara_card_v2" && Fe(i.data) || Fe(i.data) && typeof i.data.name == "string") && (c = "chara_card_v2", f = i.data);
  const d = Sa(f, "name", 128);
  if (!d)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = Sa(f, "description"), g = Sa(f, "personality"), p = Sa(f, "scenario"), v = Sa(f, "first_mes"), y = Wf(f.tags, 32, 48);
  let b = [];
  Fe(f.character_book) && (b = $p(f.character_book.entries, s));
  const S = `char_${Go(`${c}:${d}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: Ee({
      spec: c,
      characterId: S,
      name: d,
      description: m,
      personality: g,
      scenario: p,
      firstMessage: v,
      tags: y,
      embeddedLoreEntries: b
    }),
    warnings: s
  };
}
function b1(a) {
  const o = zp(a);
  if (!o.ok) return o;
  const i = [];
  let s = "Imported Worldbook", c = null;
  if (Array.isArray(o.value))
    c = o.value;
  else if (Fe(o.value)) {
    const g = Sa(o.value, "name", 128);
    g && (s = g), c = o.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const f = $p(c, i);
  if (f.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const d = f.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Go(`${s}:${d}`)}`;
  return {
    ok: !0,
    data: Ee({
      worldId: m,
      name: s,
      entries: f
    }),
    warnings: i
  };
}
function x1(a) {
  var g, p, v, y, b, S, k, _;
  const o = [], i = /* @__PURE__ */ new Set(), s = (U) => {
    if (U)
      for (const J of U)
        J.enabled && (i.has(J.uid) || (i.add(J.uid), o.push(J)));
  };
  s((g = a.worldbook) == null ? void 0 : g.entries), s((p = a.card) == null ? void 0 : p.embeddedLoreEntries), o.sort((U, J) => U.order - J.order);
  const c = o.slice(0, Jf).map((U) => `${U.keys.length > 0 ? `[${U.keys.join(", ")}] ` : ""}${U.comment}: ${U.content}`), f = a.worldIdOverride ?? ((v = a.worldbook) == null ? void 0 : v.worldId) ?? (a.card ? `world_from_${a.card.characterId}` : "world_default"), d = a.characterIdOverride ?? ((y = a.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((b = a.card) == null ? void 0 : b.spec) ?? "worldbook_only",
    characterName: ((S = a.card) == null ? void 0 : S.name) ?? "",
    worldbookName: ((k = a.worldbook) == null ? void 0 : k.name) ?? "",
    scenario: ((_ = a.card) == null ? void 0 : _.scenario) ?? "",
    tags: a.card ? [...a.card.tags] : [],
    activeLoreCount: c.length
  };
  return Ee({
    worldId: f,
    characterId: d,
    loreEntries: c,
    metadata: m
  });
}
const S1 = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function Up(a) {
  return S1;
}
let zf;
// @__NO_SIDE_EFFECTS__
function E1(a) {
  return zf == null ? void 0 : zf.get(a);
}
let $f;
// @__NO_SIDE_EFFECTS__
function _1(a) {
  return $f == null ? void 0 : $f.get(a);
}
let Uf;
// @__NO_SIDE_EFFECTS__
function C1(a, o) {
  var i;
  return (i = Uf == null ? void 0 : Uf.get(a)) == null ? void 0 : i.get(o);
}
// @__NO_SIDE_EFFECTS__
function A1(a) {
  var i, s;
  const o = typeof a;
  return o === "string" ? `"${a}"` : o === "number" || o === "bigint" || o === "boolean" ? `${a}` : o === "object" || o === "function" ? (a && ((s = (i = Object.getPrototypeOf(a)) == null ? void 0 : i.constructor) == null ? void 0 : s.name)) ?? "null" : o;
}
function $i(a, o, i, s, c) {
  const f = c && "input" in c ? c.input : i.value, d = (c == null ? void 0 : c.expected) ?? a.expects ?? null, m = (c == null ? void 0 : c.received) ?? /* @__PURE__ */ A1(f), g = {
    kind: a.kind,
    type: a.type,
    input: f,
    expected: d,
    received: m,
    message: `Invalid ${o}: ${d ? `Expected ${d} but r` : "R"}eceived ${m}`,
    requirement: a.requirement,
    path: c == null ? void 0 : c.path,
    issues: c == null ? void 0 : c.issues,
    lang: s.lang,
    abortEarly: s.abortEarly,
    abortPipeEarly: s.abortPipeEarly
  }, p = a.kind === "schema", v = (c == null ? void 0 : c.message) ?? a.message ?? /* @__PURE__ */ C1(a.reference, g.lang) ?? (p ? /* @__PURE__ */ _1(g.lang) : null) ?? s.message ?? /* @__PURE__ */ E1(g.lang);
  v !== void 0 && (g.message = typeof v == "function" ? v(g) : v), p && (i.typed = !1), i.issues ? i.issues.push(g) : i.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function T1(a, o) {
  return Object.prototype.hasOwnProperty.call(a, o) && o !== "__proto__" && o !== "prototype" && o !== "constructor";
}
function Wo(a) {
  return a["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (o) => a["~run"]({ value: o }, /* @__PURE__ */ Up())
  }, a;
}
// @__NO_SIDE_EFFECTS__
function Lp(a, o) {
  return {
    kind: "validation",
    type: "max_length",
    reference: Lp,
    async: !1,
    expects: `<=${a}`,
    requirement: a,
    message: o,
    "~run"(i, s) {
      return i.typed && i.value.length > this.requirement && $i(this, "length", i, s, { received: `${i.value.length}` }), i;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Bp(a, o) {
  return {
    kind: "validation",
    type: "min_length",
    reference: Bp,
    async: !1,
    expects: `>=${a}`,
    requirement: a,
    message: o,
    "~run"(i, s) {
      return i.typed && i.value.length < this.requirement && $i(this, "length", i, s, { received: `${i.value.length}` }), i;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function N1(a, o, i) {
  return typeof a.fallback == "function" ? a.fallback(o, i) : a.fallback;
}
// @__NO_SIDE_EFFECTS__
function M1(a, o, i) {
  return typeof a.default == "function" ? a.default(o, i) : a.default;
}
// @__NO_SIDE_EFFECTS__
function Hp(a, o) {
  return Wo({
    kind: "schema",
    type: "object",
    reference: Hp,
    expects: "Object",
    async: !1,
    entries: a,
    message: o,
    "~run"(i, s) {
      var f;
      const c = i.value;
      if (c && typeof c == "object") {
        i.typed = !0, i.value = {};
        for (const d in this.entries) {
          const m = this.entries[d], g = d in c;
          if (g || (m.type === "exact_optional" || m.type === "optional" || m.type === "nullish") && m.default !== void 0) {
            const p = g ? c[d] : /* @__PURE__ */ M1(m), v = m["~run"]({ value: p }, s);
            if (v.issues) {
              const y = {
                type: "object",
                origin: "value",
                input: c,
                key: d,
                value: p
              };
              for (const b of v.issues)
                b.path ? b.path.unshift(y) : b.path = [y], (f = i.issues) == null || f.push(b);
              if (i.issues || (i.issues = v.issues), s.abortEarly) {
                i.typed = !1;
                break;
              }
            }
            v.typed || (i.typed = !1), i.value[d] = v.value;
          } else if (m.fallback !== void 0) i.value[d] = /* @__PURE__ */ N1(m);
          else if (m.type !== "exact_optional" && m.type !== "optional" && m.type !== "nullish" && ($i(this, "key", i, s, {
            input: void 0,
            expected: `"${d}"`,
            path: [{
              type: "object",
              origin: "key",
              input: c,
              key: d,
              value: c[d]
            }]
          }), s.abortEarly))
            break;
        }
      } else $i(this, "type", i, s);
      return i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function qp(a, o, i) {
  return Wo({
    kind: "schema",
    type: "record",
    reference: qp,
    expects: "Object",
    async: !1,
    key: a,
    value: o,
    message: i,
    "~run"(s, c) {
      var d, m;
      const f = s.value;
      if (f && typeof f == "object") {
        s.typed = !0, s.value = {};
        for (const g in f) if (/* @__PURE__ */ T1(f, g)) {
          const p = f[g], v = this.key["~run"]({ value: g }, c);
          if (v.issues) {
            const b = {
              type: "object",
              origin: "key",
              input: f,
              key: g,
              value: p
            };
            for (const S of v.issues)
              S.path = [b], (d = s.issues) == null || d.push(S);
            if (s.issues || (s.issues = v.issues), c.abortEarly) {
              s.typed = !1;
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
            for (const S of y.issues)
              S.path ? S.path.unshift(b) : S.path = [b], (m = s.issues) == null || m.push(S);
            if (s.issues || (s.issues = y.issues), c.abortEarly) {
              s.typed = !1;
              break;
            }
          }
          (!v.typed || !y.typed) && (s.typed = !1), v.typed && (s.value[v.value] = y.value);
        }
      } else $i(this, "type", s, c);
      return s;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Ip(a) {
  return Wo({
    kind: "schema",
    type: "string",
    reference: Ip,
    expects: "string",
    async: !1,
    message: a,
    "~run"(o, i) {
      return typeof o.value == "string" ? o.typed = !0 : $i(this, "type", o, i), o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Vp() {
  return Wo({
    kind: "schema",
    type: "unknown",
    reference: Vp,
    expects: "unknown",
    async: !1,
    "~run"(a) {
      return a.typed = !0, a;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function k1(...a) {
  return Wo({
    ...a[0],
    pipe: a,
    "~run"(o, i) {
      for (const s of a) if (s.kind !== "metadata") {
        if (o.issues && (s.kind === "schema" || s.kind === "transformation")) {
          o.typed = !1;
          break;
        }
        (!o.issues || !i.abortEarly && !i.abortPipeEarly) && (o = s["~run"](o, i));
      }
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function D1(a, o, i) {
  const s = a["~run"]({ value: o }, /* @__PURE__ */ Up());
  return {
    typed: s.typed,
    success: !s.issues,
    output: s.value,
    issues: s.issues
  };
}
const ks = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;
function O1(a) {
  ks.lastIndex = 0;
  let o = null, i = ks.exec(a);
  for (; i !== null; )
    o = i[1] ?? "", i = ks.exec(a);
  return ks.lastIndex = 0, o === null ? { found: !1, block: "" } : { found: !0, block: o.trim() };
}
function Nl(a) {
  const o = a.trim();
  if (o.length < 2) return null;
  const i = o[0];
  return i !== "'" && i !== '"' || o[o.length - 1] !== i ? null : o.slice(1, -1);
}
function w1(a) {
  const o = [];
  let i = "", s = null, c = 0;
  for (let f = 0; f < a.length; f++) {
    const d = a[f] ?? "";
    if (s !== null) {
      i += d, d === "\\" && f + 1 < a.length ? (f++, i += a[f] ?? "") : d === s && (s = null);
      continue;
    }
    if (d === "'" || d === '"') {
      s = d, i += d;
      continue;
    }
    if (d === "{" || d === "[" || d === "(") {
      c++, i += d;
      continue;
    }
    if (d === "}" || d === "]" || d === ")") {
      c = Math.max(0, c - 1), i += d;
      continue;
    }
    if (d === "," && c === 0) {
      o.push(i.trim()), i = "";
      continue;
    }
    i += d;
  }
  return i.trim().length > 0 && o.push(i.trim()), o;
}
function R1(a) {
  const o = [], i = /_\.(set|add|unset|dmg|heal|rest|lore)\s*\(/g;
  let s = 0;
  for (; s < a.length; ) {
    i.lastIndex = s;
    const c = i.exec(a);
    if (!c) break;
    const f = c[1] ?? "", d = i.lastIndex;
    let m = d, g = 1, p = null;
    for (; m < a.length && g > 0; ) {
      const v = a[m] ?? "";
      if (p !== null) {
        if (v === "\\" && m + 1 < a.length) {
          m += 2;
          continue;
        }
        v === p && (p = null);
      } else v === "'" || v === '"' ? p = v : v === "(" ? g++ : v === ")" && g--;
      m++;
    }
    if (g === 0)
      o.push({ method: f, argStr: a.slice(d, m - 1) }), s = m;
    else
      break;
  }
  return o;
}
function j1(a) {
  const { found: o, block: i } = O1(a);
  if (!o)
    return { found: !1, rawBlock: "", calls: [] };
  if (i.length === 0)
    return { found: !0, rawBlock: "", calls: [] };
  const s = [];
  for (const { method: c, argStr: f } of R1(i)) {
    const d = w1(f);
    if (c === "set" && d.length >= 2) {
      const m = Nl(d[0] ?? ""), g = (d[1] ?? "").trim();
      if (m)
        if (g === "{}")
          s.push({ method: "set", path: m, value: {} });
        else {
          const p = Nl(g);
          if (p !== null)
            s.push({ method: "set", path: m, value: p });
          else {
            const v = Number(g);
            Number.isFinite(v) && s.push({ method: "set", path: m, value: v });
          }
        }
    } else if (c === "add" && d.length >= 2) {
      const m = Nl(d[0] ?? ""), g = Number(d[1] ?? "");
      m && Number.isFinite(g) && s.push({ method: "add", path: m, delta: g });
    } else if (c === "unset" && d.length >= 1) {
      const m = Nl(d[0] ?? "");
      m && s.push({ method: "unset", path: m });
    } else if (c === "dmg" && d.length >= 1) {
      const m = Number(d[0] ?? ""), g = (d[1] ?? "").trim() === "true";
      Number.isFinite(m) && m >= 0 && s.push({ method: "dmg", amount: m, bypassShield: g });
    } else if (c === "heal" && d.length >= 1) {
      const m = Number(d[0] ?? "");
      Number.isFinite(m) && m >= 0 && s.push({ method: "heal", amount: m });
    } else if (c === "rest" && d.length >= 1) {
      const m = Nl(d[0] ?? "");
      if (m === "short" || m === "long") {
        const g = d[1] !== void 0 ? Number(d[1]) : Number.NaN;
        s.push({
          method: "rest",
          mode: m,
          ...Number.isFinite(g) ? { roll: g } : {}
        });
      }
    } else if (c === "lore" && d.length >= 2) {
      const m = Nl(d[0] ?? ""), g = Nl(d[1] ?? "");
      m && g && s.push({ method: "lore", name: m, text: g });
    }
  }
  return { found: !0, rawBlock: i, calls: s };
}
function z1(a) {
  const o = j1(a);
  if (!o.found)
    return { found: !1, rawBlock: "", deltas: {} };
  const i = {}, s = {}, c = {}, f = {}, d = [], m = {}, g = {}, p = {}, v = {};
  for (const b of o.calls) {
    if (b.method === "dmg") {
      const k = typeof m.damage == "number" ? m.damage : 0;
      m.damage = k + b.amount, b.bypassShield && (m.bypassShield = !0);
      continue;
    }
    if (b.method === "heal") {
      const k = typeof m.heal == "number" ? m.heal : 0;
      m.heal = k + b.amount;
      continue;
    }
    if (b.method === "rest") {
      m.rest = b.mode, b.roll !== void 0 && (m.restRoll = b.roll);
      continue;
    }
    if (b.method === "lore") {
      d.push({ name: b.name, text: b.text });
      continue;
    }
    const S = b.path;
    if (b.method === "set")
      S === "环境.时间" && typeof b.value == "string" ? s.time = b.value : S === "环境.地点" && typeof b.value == "string" ? (s.location = b.value, v.location = b.value) : S === "环境.当前目标" && typeof b.value == "string" ? s.currentGoal = b.value : S === "主角.金钱" && typeof b.value == "number" ? i.goldSet = Math.max(0, Math.floor(b.value)) : S === "主角.当前武器" && typeof b.value == "string" ? g.equipWeapon = b.value : S === "主角.当前防具" && typeof b.value == "string" ? g.equipArmor = b.value : S.startsWith("状态Buff.") && typeof b.value == "string" ? c[S.slice(7)] = b.value : S.startsWith("技能.") && typeof b.value == "string" ? f[S.slice(3)] = b.value : S === "战斗" && typeof b.value == "object" && (m.encounter = { clear: !0 });
    else if (b.method === "add") {
      if (S === "主角.金钱") {
        const k = typeof i.goldDelta == "number" ? i.goldDelta : 0;
        i.goldDelta = k + b.delta;
      } else if (S.startsWith("道具.")) {
        const k = S.slice(3);
        p[k] = (p[k] ?? 0) + b.delta;
      }
    } else b.method === "unset" && (S.startsWith("状态Buff.") ? c[S.slice(7)] = null : S.startsWith("技能.") && (f[S.slice(3)] = null));
  }
  Object.keys(s).length > 0 && (i.env = s), Object.keys(c).length > 0 && (i.buffsSet = c), Object.keys(f).length > 0 && (i.skillsSet = f), d.length > 0 && (i.loreAdd = d), Object.keys(p).length > 0 && (g.itemsDelta = p);
  const y = {};
  return Object.keys(i).length > 0 && (y["mvu-base"] = i), Object.keys(m).length > 0 && (y["d20-combat"] = m), Object.keys(g).length > 0 && (y["items-economy"] = g), Object.keys(v).length > 0 && (y.atlas = v), { found: !0, rawBlock: o.rawBlock, deltas: y };
}
function $1(a) {
  let o = a.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const i = /<\/think>/gi;
  let s = -1;
  for (let f = i.exec(o); f !== null; f = i.exec(o))
    s = f.index + f[0].length;
  s >= 0 && (o = o.slice(s));
  const c = o.search(/<think\b[^>]*>/i);
  return c >= 0 && (o = o.slice(0, c)), o.trim();
}
function U1(a) {
  var s;
  const o = [], i = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let c = i.exec(a); c !== null; c = i.exec(a)) {
    const f = (s = c[1]) == null ? void 0 : s.trim();
    f && f.length > 0 && o.push(f);
  }
  return o;
}
function L1(a) {
  const o = [];
  let i = !1, s = !1, c = 0, f = -1;
  for (let d = 0; d < a.length; d++) {
    const m = a.charAt(d);
    if (i) {
      s ? s = !1 : m === "\\" ? s = !0 : m === '"' && (i = !1);
      continue;
    }
    if (m === '"') {
      c > 0 && (i = !0);
      continue;
    }
    if (m === "{") {
      c === 0 && (f = d), c++;
      continue;
    }
    m === "}" && c > 0 && (c--, c === 0 && f >= 0 && (o.push(a.slice(f, d + 1)), f = -1));
  }
  return o;
}
const B1 = /* @__PURE__ */ Hp({
  deltas: /* @__PURE__ */ qp(
    /* @__PURE__ */ k1(/* @__PURE__ */ Ip(), /* @__PURE__ */ Bp(1), /* @__PURE__ */ Lp(64)),
    /* @__PURE__ */ Vp()
  )
});
function H1(a) {
  const o = /* @__PURE__ */ D1(B1, a);
  return o.success ? { ok: !0, data: o.output } : { ok: !1, reason: o.issues.map((s) => s.message).join("; ") || "Invalid sub-API envelope" };
}
function Yv(a, o) {
  var d;
  let i;
  try {
    i = JSON.parse(a);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const s = H1(i);
  if (!s.ok)
    return { ok: !1, code: "ENVELOPE_INVALID", reason: s.reason };
  const c = {}, f = [];
  for (const [m, g] of Object.entries(s.data.deltas)) {
    const p = o.get(m);
    if (!p)
      continue;
    const v = p.extractionSpec.validate(g);
    if (!v.ok) {
      if (((d = p.manifest) == null ? void 0 : d.criticality) === "optional") {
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
function q1(a, o) {
  var b;
  const i = $1(a);
  if (i.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: i,
      candidateCount: 0
    };
  const s = /* @__PURE__ */ new Map();
  for (const S of o)
    s.set(S.id, S);
  let c = 0;
  const f = (S, k) => {
    let _ = null;
    for (let U = S.length - 1; U >= 0; U--) {
      const J = S[U];
      if (!J) continue;
      c++;
      const C = Yv(J, s);
      if (C.ok)
        return {
          hit: {
            ok: !0,
            stage: k,
            matchedSlice: J,
            deltas: C.deltas,
            candidateCount: c,
            optionalPluginErrors: C.optionalPluginErrors
          }
        };
      (!_ || C.code === "PLUGIN_SCHEMA_INVALID") && (_ = { code: C.code, reason: C.reason });
    }
    return { hit: null, error: _ };
  }, d = U1(i), m = f(d, "fence");
  if (m.hit)
    return m.hit;
  const g = L1(i), p = f(g, "balanced_brace");
  if (p.hit)
    return p.hit;
  const v = z1(i);
  if (v.found) {
    c++;
    const S = JSON.stringify({ deltas: v.deltas }), k = Yv(S, s);
    return k.ok ? {
      ok: !0,
      stage: "update_variable_dsl",
      matchedSlice: v.rawBlock,
      deltas: k.deltas,
      candidateCount: c,
      optionalPluginErrors: k.optionalPluginErrors
    } : {
      ok: !1,
      code: k.code,
      reason: k.reason,
      strippedText: i,
      candidateCount: c
    };
  }
  if (c === 0)
    return {
      ok: !1,
      code: "NO_JSON_CANDIDATE",
      reason: "No fenced JSON block or balanced {...} object found in sub-API reply",
      strippedText: i,
      candidateCount: 0
    };
  const y = ((b = m.error) == null ? void 0 : b.code) === "PLUGIN_SCHEMA_INVALID" ? m.error : p.error ?? m.error;
  return {
    ok: !1,
    code: y ? y.code : "ENVELOPE_INVALID",
    reason: y ? y.reason : "All JSON candidates failed validation",
    strippedText: i,
    candidateCount: c
  };
}
const I1 = 2e3, V1 = 4e3;
function Gp(a) {
  var s, c;
  const o = [], i = [];
  for (const f of a) {
    const d = f.enabled !== !1 && ((s = f.manifest) == null ? void 0 : s.defaultEnabled) !== !1 ? !0 : f.enabled === !0, m = ((c = f.manifest) == null ? void 0 : c.extractionMode) === "none";
    if (!d || m) {
      i.push(f.id);
      continue;
    }
    o.push(f);
  }
  return o.sort((f, d) => {
    var p, v;
    const m = typeof ((p = f.manifest) == null ? void 0 : p.order) == "number" && Number.isFinite(f.manifest.order) ? Math.floor(f.manifest.order) : 100, g = typeof ((v = d.manifest) == null ? void 0 : v.order) == "number" && Number.isFinite(d.manifest.order) ? Math.floor(d.manifest.order) : 100;
    return m !== g ? m - g : f.id < d.id ? -1 : f.id > d.id ? 1 : 0;
  }), { extractable: o, skippedIds: i };
}
function Xv(a, o, i) {
  const s = a.trim();
  if (s.length <= o)
    return { value: s, truncated: !1 };
  const c = "...[truncated]...", f = Math.max(0, o - c.length);
  return f === 0 ? { value: s.slice(0, o), truncated: !0 } : i ? {
    value: `${c}${s.slice(s.length - f)}`,
    truncated: !0
  } : {
    value: `${s.slice(0, f)}${c}`,
    truncated: !0
  };
}
function Ds(a, o) {
  if (!a || a.length === 0)
    return [];
  const i = [];
  for (const s of a)
    if (s.enabled && s.slot === o) {
      const c = s.content.trim();
      c.length > 0 && i.push(c);
    }
  return i;
}
function Os(a, o, i, s) {
  if (!a || a.length === 0)
    return { texts: [], hasCharter: !1 };
  const c = [];
  for (const f of a)
    for (const d of f.sections) {
      if (d.target !== "sub_api" || (d.slot ?? "slot1_head") !== s || d.linkedPluginId && !i.has(d.linkedPluginId))
        continue;
      const g = Dp(d, o);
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
function G1(a) {
  var ue, ae, Q, ie, fe, K, w;
  const o = Math.max(128, a.maxAncestorSummaryChars ?? I1), i = Math.max(256, a.maxStoryChars ?? V1), s = Xv(a.ancestorSummary, o, !1), c = Xv(a.latestStory, i, !0), { extractable: f, skippedIds: d } = Gp(a.plugins), m = f.map((X) => X.id), g = new Set(m), p = f.map((X) => {
    var ve;
    const ce = Object.entries(X.extractionSpec.collectionCaps).map(([be, T]) => `${be}<=${T}`).join(", "), P = ce.length > 0 ? ` [caps: ${ce}]` : "", me = ((ve = X.manifest) == null ? void 0 : ve.criticality) === "optional" ? " (optional)" : "";
    return `- "${X.id}"${me}: ${X.extractionSpec.promptHint}${P}`;
  }), v = Os(a.promptPacks, a.promptOverrides, g, "slot1_head"), y = Os(a.promptPacks, a.promptOverrides, g, "slot2_after_dsl"), b = Os(a.promptPacks, a.promptOverrides, g, "slot3_before_scene"), S = Os(a.promptPacks, a.promptOverrides, g, "slot4_tail"), k = [];
  k.push(...Ds(a.customPrompts, "slot1_head"));
  const _ = ((ue = a.charterPrompt) == null ? void 0 : ue.trim()) ?? "";
  _.length > 0 && k.push(_), k.push(...v.texts), _.length === 0 && !v.hasCharter ? k.push(
    [
      "You are a deterministic RPG state extractor.",
      'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
      "Do not include prose, explanations, or markdown outside the JSON object.",
      "Only emit finite numbers within declared bounds and respect collection caps.",
      "Active plugin extraction specs:",
      ...p
    ].join(`
`)
  ) : p.length > 0 && k.push(["Active plugin extraction specs:", ...p].join(`
`));
  const U = ((ae = a.anomalyPatchPrompt) == null ? void 0 : ae.trim()) ?? "";
  U.length > 0 && k.push(U), k.push(...y.texts);
  const J = ((Q = a.extraNote) == null ? void 0 : Q.trim()) ?? "";
  J.length > 0 && k.push(`<user_custom_compiler_note>
${J}
</user_custom_compiler_note>`), k.push(...Ds(a.customPrompts, "slot2_after_dsl"));
  const C = k.join(`

`), A = [];
  A.push(...b.texts), A.push(...Ds(a.customPrompts, "slot3_before_scene"));
  const V = [
    "[ANCESTOR_STATE_SUMMARY]",
    s.value || "(initial state)"
  ], R = ((ie = a.userInput) == null ? void 0 : ie.trim()) ?? "";
  R.length > 0 && V.push("", "[USER_INPUT]", R), V.push("", "[LATEST_STORY_FLOOR]", c.value || "(empty story)"), A.push(V.join(`
`));
  const q = ((fe = a.overrideHint) == null ? void 0 : fe.trim()) ?? "";
  q.length > 0 && A.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${q}
</override_hint>`
  ), A.push(...S.texts);
  const M = ((K = a.tailLockPrompt) == null ? void 0 : K.trim()) ?? "";
  M.length > 0 && A.push(M), A.push(...Ds(a.customPrompts, "slot4_tail"));
  const I = ((w = a.repairFeedback) == null ? void 0 : w.trim()) ?? "";
  I.length > 0 && A.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${I}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。
</syntax_repair_feedback>`
  );
  const W = A.join(`

`), ee = el(C) + el(W);
  return {
    systemPrompt: C,
    userPrompt: W,
    estimatedBytes: ee,
    activePluginIds: m,
    skippedPluginIds: d,
    storyTruncated: c.truncated,
    summaryTruncated: s.truncated,
    hasOverrideHint: q.length > 0,
    hasRepairFeedback: I.length > 0
  };
}
const Y1 = 20, X1 = 600;
function P1(a, o = X1) {
  return a.length <= o ? a : `${a.slice(0, o)}...(truncated ${a.length - o} chars)`;
}
function Yp(a = Y1) {
  const o = Math.max(1, a), i = [];
  let s = 0;
  return {
    record(c) {
      s++;
      const f = {
        ...c,
        id: `diag_${s}`,
        rawReplyPreview: P1(c.rawReplyPreview)
      };
      return i.push(f), i.length > o && i.splice(0, i.length - o), f;
    },
    list() {
      return [...i];
    },
    latest() {
      return i.length > 0 ? i[i.length - 1] ?? null : null;
    },
    clear() {
      i.length = 0;
    }
  };
}
const K1 = 35e3, Q1 = 2, Z1 = 300;
function F1(a) {
  if (typeof a != "object" || a === null) return null;
  if ("status" in a) {
    const o = a.status;
    if (typeof o == "number" && Number.isFinite(o))
      return o;
  }
  return null;
}
function J1(a) {
  const o = a instanceof Error ? a.message : typeof a == "string" ? a : "Unknown sub-API error", i = o.toLowerCase(), s = F1(a);
  return a instanceof Error && a.name === "AbortError" || i.includes("abort") ? { kind: "aborted", retryable: !1, message: o } : s === 429 || i.includes("429") || i.includes("rate limit") || i.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: o } : s !== null && s >= 500 && s <= 599 || i.includes("network") || i.includes("fetch") || i.includes("econnreset") || i.includes("econnrefused") || i.includes("socket") || i.includes("temporarily unavailable") || i.includes("502") || i.includes("503") || i.includes("504") ? { kind: "network", retryable: !0, message: o } : { kind: "unknown", retryable: !1, message: o };
}
function W1(a, o, i) {
  return i.aborted ? Promise.resolve(!1) : new Promise((s) => {
    let c = !1;
    const f = () => {
      c || (c = !0, a.clearTimeout(d), i.removeEventListener("abort", f), s(!1));
    }, d = a.setTimeout(() => {
      c || (c = !0, i.removeEventListener("abort", f), s(!0));
    }, o);
    i.addEventListener("abort", f);
  });
}
function eS(a) {
  const { scheduler: o } = a, i = a.createAbortController ?? id, s = a.timeoutMs ?? K1, c = a.debounceMs ?? Ks, f = Math.max(0, a.maxRetries ?? Q1), d = Math.max(10, a.retryBaseDelayMs ?? Z1), m = Math.max(0, Math.min(2, a.maxRepairAttempts ?? 0)), g = a.diagnostics ?? Yp(), p = a.validateToken;
  let v = !1, y = null, b = null, S = null;
  function k(A) {
    if (v)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!A)
      return { valid: !0 };
    if (A.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (p) {
      const V = p(A);
      if (!V.valid)
        return {
          valid: !1,
          kind: V.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${V.reason}`
        };
    }
    return { valid: !0 };
  }
  function _(A, V, R, q, M, I) {
    return g.record({
      timestampMs: o.now(),
      ...A.token ? { floorTurnUid: A.token.floorTurnUid, swipeUid: A.token.swipeUid } : {},
      ...A.provider ? { provider: A.provider } : {},
      failureKind: V,
      reason: R,
      rawReplyPreview: q,
      attempts: M,
      elapsedMs: I
    });
  }
  async function U(A, V, R, q) {
    const M = i();
    let I = !1;
    const W = () => {
      M.abort(q.reason ?? "Outer signal aborted");
    };
    q.aborted ? M.abort(q.reason ?? "Outer signal aborted") : q.addEventListener("abort", W);
    let ee = null;
    try {
      const ue = new Promise((ie) => {
        ee = o.setTimeout(() => {
          I = !0, M.abort("SUBAPI_TIMEOUT"), ie({ timedOut: !0 });
        }, s);
      }), ae = A({
        systemPrompt: V,
        userPrompt: R,
        signal: M.signal
      }).then((ie) => ({ timedOut: !1, response: ie })), Q = await Promise.race([ae, ue]);
      return Q.timedOut || I ? (ae.catch(() => {
      }), { timedOut: !0 }) : Q;
    } finally {
      ee !== null && o.clearTimeout(ee), q.removeEventListener("abort", W);
    }
  }
  async function J(A, V) {
    var X, ce;
    const R = o.now(), { extractable: q } = Gp(A.plugins);
    if (q.length === 0)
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
    const M = a.requestSubApi;
    if (!M) {
      const P = "No requestSubApi transport configured", me = _(A, "unknown", P, "", 0, o.now() - R);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: P,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: o.now() - R,
        diagnostic: me
      };
    }
    const I = k(A.token);
    if (!I.valid)
      return {
        ok: !1,
        failureKind: I.kind,
        reason: I.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: o.now() - R
      };
    if (V != null && V.aborted)
      return {
        ok: !1,
        failureKind: "token_invalidated",
        reason: "Superseded by newer request",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: o.now() - R
      };
    const W = i(), ee = () => W.abort("TOKEN_ABORTED"), ue = () => W.abort("SUPERSEDED");
    (X = A.token) == null || X.signal.addEventListener("abort", ee), V == null || V.addEventListener("abort", ue);
    const ae = Math.max(
      0,
      Math.min(2, A.maxRepairAttempts ?? m)
    ), Q = (P) => G1({
      ancestorSummary: A.ancestorSummary,
      latestStory: A.latestStory,
      plugins: q,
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
      ...P !== void 0 ? { repairFeedback: P } : {}
    });
    let ie = Q(), fe = 0, K = 0, w = 0;
    try {
      for (; ; ) {
        const P = k(A.token);
        if (!P.valid)
          return {
            ok: !1,
            failureKind: P.kind,
            reason: P.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: fe,
            repairAttemptsUsed: w,
            elapsedMs: o.now() - R
          };
        if (V != null && V.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: fe,
            repairAttemptsUsed: w,
            elapsedMs: o.now() - R
          };
        fe++;
        try {
          const me = await U(
            M,
            ie.systemPrompt,
            ie.userPrompt,
            W.signal
          );
          if (me.timedOut) {
            const B = o.now() - R, ne = `Sub-API request timed out after ${s}ms`, se = _(A, "timeout", ne, "", fe, B);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: ne,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: fe,
              repairAttemptsUsed: w,
              elapsedMs: B,
              diagnostic: se
            };
          }
          const ve = k(A.token);
          if (!ve.valid)
            return {
              ok: !1,
              failureKind: ve.kind,
              reason: ve.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: w,
              elapsedMs: o.now() - R
            };
          if (V != null && V.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: w,
              elapsedMs: o.now() - R
            };
          const be = q1(me.response.rawText, q), T = o.now() - R;
          if (!be.ok) {
            if (w < ae) {
              w++, ie = Q(be.reason);
              continue;
            }
            const B = _(
              A,
              "schema_invalid",
              be.reason,
              me.response.rawText,
              fe,
              T
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: be.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: fe,
              repairAttemptsUsed: w,
              elapsedMs: T,
              diagnostic: B
            };
          }
          return {
            ok: !0,
            deltas: be.deltas,
            stage: be.stage,
            attempts: fe,
            repairAttemptsUsed: w,
            elapsedMs: T,
            channel: me.response.channel,
            optionalPluginErrors: be.optionalPluginErrors
          };
        } catch (me) {
          const ve = k(A.token);
          if (!ve.valid)
            return {
              ok: !1,
              failureKind: ve.kind,
              reason: ve.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: w,
              elapsedMs: o.now() - R
            };
          if (V != null && V.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: w,
              elapsedMs: o.now() - R
            };
          const be = J1(me);
          if (be.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: be.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: w,
              elapsedMs: o.now() - R
            };
          if (be.retryable && K < f) {
            K++;
            const se = d * Math.pow(2, K - 1);
            if (!await W1(o, se, W.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: fe,
                repairAttemptsUsed: w,
                elapsedMs: o.now() - R
              };
            continue;
          }
          const B = o.now() - R, ne = _(
            A,
            be.kind,
            be.message,
            "",
            fe,
            B
          );
          return {
            ok: !1,
            failureKind: be.kind,
            reason: be.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: fe,
            repairAttemptsUsed: w,
            elapsedMs: B,
            diagnostic: ne
          };
        }
      }
    } finally {
      (ce = A.token) == null || ce.signal.removeEventListener("abort", ee), V == null || V.removeEventListener("abort", ue);
    }
  }
  function C(A = "Cancelled pending debounced sub-API request") {
    if (y !== null && (o.clearTimeout(y), y = null), b) {
      const V = b;
      b = null, V({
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
    S && (S.abort(A), S = null);
  }
  return {
    executeNow(A) {
      return J(A);
    },
    scheduleDebounced(A) {
      return C("Superseded by newer debounced swipe/request"), v ? Promise.resolve({
        ok: !1,
        failureKind: "aborted",
        reason: "Sub-API orchestrator disposed",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      }) : new Promise((V) => {
        b = V, y = o.setTimeout(() => {
          y = null, b = null;
          const R = i();
          S = R, J(A, R.signal).then((q) => {
            S === R && (S = null), V(q);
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
const Ls = 40, ed = 20, tS = 2;
function nl(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function dt(a, o, i) {
  return typeof a == "number" && Number.isFinite(a) && a >= o && a <= i;
}
function _a(a, o, i) {
  return typeof a == "string" && a.length >= o && a.length <= i;
}
function td(a) {
  return a <= -25 ? "hostile" : a >= 70 ? "bonded" : a >= 25 ? "friendly" : "neutral";
}
function Pv(a, o, i, s, c) {
  const f = s > c, d = a <= Math.floor(o * 0.2), m = i <= 0, g = [];
  return f && g.push("ENCUMBERED"), d && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: f, criticalHp: d, exhausted: m, derivedTags: g };
}
function nS(a) {
  if (!Array.isArray(a)) return [];
  const o = [];
  for (const i of a) {
    if (o.length >= Ls) break;
    if (!nl(i) || !_a(i.id, 1, 64) || !_a(i.name, 1, 64) || !dt(i.qty, 1, 9999))
      continue;
    const s = i.weight !== void 0 && dt(i.weight, 0, 500) ? i.weight : void 0;
    o.push({
      id: i.id,
      name: i.name,
      qty: Math.floor(i.qty),
      ...s !== void 0 ? { weight: s } : {}
    });
  }
  return o;
}
function aS(a) {
  if (!Array.isArray(a)) return [];
  const o = [];
  for (const i of a) {
    if (o.length >= ed) break;
    if (!nl(i) || !_a(i.actorId, 1, 64) || !_a(i.name, 1, 64) || !dt(i.affinity, -100, 100))
      continue;
    const s = Math.round(i.affinity);
    o.push({
      actorId: i.actorId,
      name: i.name,
      affinity: s,
      tier: td(s)
    });
  }
  return o;
}
function lS(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const o = [];
  for (const i of a) {
    if (!nl(i))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!_a(i.id, 1, 64) || !_a(i.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!dt(i.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (i.weight !== void 0 && !dt(i.weight, 0, 500))
      return { ok: !1, reason: "inventoryAdd weight out of bounds (0..500)" };
    o.push({
      id: i.id,
      name: i.name,
      qty: Math.floor(i.qty),
      ...i.weight !== void 0 ? { weight: i.weight } : {}
    });
  }
  return { ok: !0, value: o };
}
function iS(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const o = [];
  for (const i of a) {
    if (!nl(i))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!_a(i.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!dt(i.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    o.push({ id: i.id, qty: Math.floor(i.qty) });
  }
  return { ok: !0, value: o };
}
function oS(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const o = [];
  for (const i of a) {
    if (!nl(i))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!_a(i.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (i.name !== void 0 && !_a(i.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!dt(i.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    o.push({
      actorId: i.actorId,
      ...i.name !== void 0 ? { name: i.name } : {},
      affinityDelta: i.affinityDelta
    });
  }
  return { ok: !0, value: o };
}
function rS(a) {
  return nl(a) && typeof a.hp == "number" && typeof a.maxHp == "number" && typeof a.encumbered == "boolean" && typeof a.criticalHp == "boolean" && typeof a.exhausted == "boolean";
}
function sS() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: tS,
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
    migrate(a, o) {
      const i = this.initialState();
      if (!nl(a) || !dt(a.hp, 0, 9999) || !dt(a.maxHp, 1, 9999) || !dt(a.load, 0, 9999) || !dt(a.maxLoad, 1, 9999))
        return i;
      const s = Math.min(a.hp, a.maxHp), c = a.maxHp, f = dt(a.maxMp, 1, 9999) ? a.maxMp : i.maxMp, d = dt(a.mp, 0, f) ? a.mp : Math.min(i.mp, f), m = dt(a.maxStamina, 1, 9999) ? a.maxStamina : i.maxStamina, g = dt(a.stamina, 0, m) ? a.stamina : Math.min(i.stamina, m), p = dt(a.gold, 0, 9999999) ? Math.floor(a.gold) : i.gold, v = a.load, y = a.maxLoad, b = Pv(s, c, g, v, y);
      return {
        hp: s,
        maxHp: c,
        mp: d,
        maxMp: f,
        stamina: g,
        maxStamina: m,
        gold: p,
        load: v,
        maxLoad: y,
        ...b,
        inventory: nS(a.inventory),
        relationships: aS(a.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Ls,
        relationships: ed
      },
      validate(a) {
        if (!nl(a))
          return { ok: !1, reason: "Delta must be an object" };
        const o = a.hpDelta, i = a.mpDelta, s = a.staminaDelta, c = a.goldDelta, f = a.loadDelta;
        if (o !== void 0 && !dt(o, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (i !== void 0 && !dt(i, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (s !== void 0 && !dt(s, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (c !== void 0 && !dt(c, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (f !== void 0 && !dt(f, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let d;
        if (a.inventoryAdd !== void 0) {
          const p = lS(a.inventoryAdd);
          if (!p.ok) return p;
          d = p.value;
        }
        let m;
        if (a.inventoryRemove !== void 0) {
          const p = iS(a.inventoryRemove);
          if (!p.ok) return p;
          m = p.value;
        }
        let g;
        if (a.relationshipDeltas !== void 0) {
          const p = oS(a.relationshipDeltas);
          if (!p.ok) return p;
          g = p.value;
        }
        return {
          ok: !0,
          value: {
            ...o !== void 0 ? { hpDelta: o } : {},
            ...i !== void 0 ? { mpDelta: i } : {},
            ...s !== void 0 ? { staminaDelta: s } : {},
            ...c !== void 0 ? { goldDelta: c } : {},
            ...f !== void 0 ? { loadDelta: f } : {},
            ...d !== void 0 ? { inventoryAdd: d } : {},
            ...m !== void 0 ? { inventoryRemove: m } : {},
            ...g !== void 0 ? { relationshipDeltas: g } : {}
          }
        };
      }
    },
    reduce(a, o, i) {
      const s = Math.max(0, Math.min(a.maxHp, a.hp + (o.hpDelta ?? 0))), c = Math.max(0, Math.min(a.maxMp, a.mp + (o.mpDelta ?? 0))), f = Math.max(
        0,
        Math.min(a.maxStamina, a.stamina + (o.staminaDelta ?? 0))
      ), d = Math.max(0, Math.floor(a.gold + (o.goldDelta ?? 0))), m = Math.max(0, a.load + (o.loadDelta ?? 0)), g = /* @__PURE__ */ new Map();
      for (const S of a.inventory)
        g.set(S.id, S);
      if (o.inventoryAdd)
        for (const S of o.inventoryAdd) {
          const k = g.get(S.id);
          k ? g.set(S.id, {
            ...k,
            name: S.name,
            qty: Math.min(9999, k.qty + S.qty),
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          }) : g.size < Ls && g.set(S.id, {
            id: S.id,
            name: S.name,
            qty: S.qty,
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          });
        }
      if (o.inventoryRemove)
        for (const S of o.inventoryRemove) {
          const k = g.get(S.id);
          if (!k) continue;
          const _ = k.qty - S.qty;
          _ <= 0 ? g.delete(S.id) : g.set(S.id, { ...k, qty: _ });
        }
      const p = [...g.values()], v = /* @__PURE__ */ new Map();
      for (const S of a.relationships)
        v.set(S.actorId, S);
      if (o.relationshipDeltas)
        for (const S of o.relationshipDeltas) {
          const k = v.get(S.actorId);
          if (k) {
            const _ = Math.max(-100, Math.min(100, Math.round(k.affinity + S.affinityDelta)));
            v.set(S.actorId, {
              actorId: k.actorId,
              name: S.name ?? k.name,
              affinity: _,
              tier: td(_)
            });
          } else if (v.size < ed) {
            const _ = Math.max(-100, Math.min(100, Math.round(S.affinityDelta)));
            v.set(S.actorId, {
              actorId: S.actorId,
              name: S.name ?? S.actorId,
              affinity: _,
              tier: td(_)
            });
          }
        }
      const y = [...v.values()], b = Pv(s, a.maxHp, f, m, a.maxLoad);
      return {
        ...a,
        hp: s,
        mp: c,
        stamina: f,
        gold: d,
        load: m,
        ...b,
        inventory: p,
        relationships: y
      };
    },
    formatSummary(a) {
      const o = a.derivedTags.map((f) => `[${f}]`).join(" "), i = o.length > 0 ? ` ${o}` : "", s = a.inventory.length > 0 ? ` | Bag ${a.inventory.length}/${Ls}` : "", c = a.relationships.length > 0 ? ` | Rel ${a.relationships.map((f) => `${f.name}:${f.affinity}(${f.tier})`).join(",")}` : "";
      return `HP ${a.hp}/${a.maxHp} | MP ${a.mp}/${a.maxMp} | STA ${a.stamina}/${a.maxStamina} | Gold ${a.gold} | Load ${a.load}/${a.maxLoad}${s}${c}${i}`;
    },
    postCommit(a, o) {
      const i = a["core-stats-ref"];
      if (!rS(i))
        return [];
      const s = [];
      return i.criticalHp && s.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { hp: i.hp, maxHp: i.maxHp },
        tone: "critical",
        tags: ["CRITICAL_HP"]
      }), i.encumbered && s.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { load: i.load, maxLoad: i.maxLoad },
        tone: "warning",
        tags: ["ENCUMBERED"]
      }), i.exhausted && s.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { stamina: i.stamina },
        tone: "warning",
        tags: ["EXHAUSTED"]
      }), s;
    }
  };
}
const Xo = "mvu-base", uS = "1.0.0", cS = 1, fS = {
  scope: "global",
  criticality: "critical",
  extractionMode: "subapi",
  toggleable: !1,
  defaultEnabled: !0,
  order: 10,
  displayName: "MVU Base Core",
  description: "Universal Masic v8.1.0 core ruleset: fixed/flat containers, 5-atom collapse, dual-track task clocks, baseline collapse loop, hard tail-tags, and NPC roster/lore."
};
function dS(a, o) {
  const i = [];
  for (const [s, c] of Object.entries(a.roles)) {
    const f = c.hpCurrent !== void 0 && c.hpMax !== void 0 ? ` | HP:${c.hpCurrent}/${c.hpMax}` : "", d = a.loreLog.filter((g) => g.name === s).slice(-3).map((g) => `[${g.time}] ${g.text}`).join("；"), m = [
      `角色 ${s}：${c.camp} | ${c.panel}${f} | 好感:${c.affinity} | 状态:${c.status}`,
      ...d ? [`近期履历：${d}`] : []
    ].join(`
`);
    i.push({
      id: `${Xo}:role:${s}`,
      pluginId: Xo,
      scope: "global",
      keys: [s],
      priority: 40,
      content: m,
      tags: ["role", c.camp]
    });
  }
  return i;
}
const mS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), gS = /* @__PURE__ */ new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]), Kv = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), Xp = /[（(]\s*护盾\s*[）)]/, hS = /[（(]\s*载具\s*[）)]/, Pp = /[（(]\s*战时\s*[）)]/, Kp = /[（(]\s*负面\s*[）)]/, vS = /[（(]\s*永久\s*[）)]/, pS = /[（(]\s*底线\s*[）)]/, yS = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, Qp = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, Zp = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, Fp = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function an(a) {
  return mS.has(a);
}
function sd(a) {
  return vS.test(a);
}
function Jp(a) {
  return Xp.test(a);
}
function Wp(a) {
  return hS.test(a);
}
function bS(a) {
  return !sd(a) && (Xp.test(a) || Pp.test(a));
}
function xS(a) {
  return !sd(a) && (Kp.test(a) || Pp.test(a));
}
function SS(a) {
  return Kp.test(a);
}
function Hs(a) {
  const o = a.replace(pS, "").trim();
  return o.length > 0 ? o : a.trim();
}
function nd(a) {
  return a.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function ey(a) {
  const o = a.match(Qp);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "named" };
  const i = a.match(Zp);
  if (i && i[2] !== void 0)
    return { value: Number(i[2]), kind: "lead" };
  const s = a.match(Fp);
  return s && s[2] !== void 0 ? { value: Number(s[2]), kind: "unit" } : null;
}
function ES(a, o, i) {
  const s = Math.max(0, Math.floor(i)), c = o.kind === "named" ? Qp : o.kind === "lead" ? Zp : Fp;
  return a.replace(c, (f, d) => `${d}${String(s)}`);
}
function qs(a) {
  const o = a.trim(), i = o.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = i ? (i[1] ?? i[2] ?? "").trim() : "", c = i ? o.slice(i[0].length) : o, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: o, quality: s, core: m, note: g };
}
function Rn(a, o, i = !1) {
  if (!o)
    return null;
  if (Object.prototype.hasOwnProperty.call(a, o))
    return o;
  const s = qs(o);
  if (!s.core)
    return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = qs(f);
    d.core === s.core && (s.quality && d.quality && s.quality !== d.quality || i && s.note && d.note && s.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function ty(a) {
  const o = a.trim();
  if (gS.has(o.toLowerCase()) || yS.test(o))
    return !0;
  if (Jp(o) || Wp(o)) {
    const i = ey(o);
    if (!i || !Number.isFinite(i.value) || i.value <= 0)
      return !0;
  }
  return !1;
}
function _S(a, o) {
  const i = [
    { kind: "key_value", label: "时间", value: a.env.time },
    { kind: "key_value", label: "地点", value: a.env.location },
    { kind: "key_value", label: "当前目标", value: a.env.currentGoal },
    { kind: "key_value", label: "金钱", value: String(a.gold) }
  ];
  for (const d of Object.values(a.baselineMeters))
    i.push({
      kind: "stat_bar",
      label: `${d.displayName}(底线)`,
      value: d.current,
      max: d.max,
      tone: d.current <= 0 ? "danger" : d.current <= d.max * 0.3 ? "warning" : "primary"
    });
  const s = [
    {
      id: "core_env",
      title: `${a.protagonistName} · 环境与资产`,
      widgets: i
    }
  ], c = Object.entries(a.buffs);
  c.length > 0 && s.push({
    id: "buffs",
    title: "状态 Buff",
    widgets: [
      {
        kind: "tag_list",
        tags: c.map(([d, m]) => `${SS(m) ? "⚠ " : ""}${d}: ${m}`)
      }
    ]
  });
  const f = Object.entries(a.tasks).map(([d, m]) => ({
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
  return f.length > 0 && s.push({
    id: "tasks",
    title: "双轨任务钟",
    widgets: [{ kind: "item_list", items: f }]
  }), {
    panelId: `${Xo}-panel`,
    pluginId: Xo,
    title: "基础档案与环境",
    subtitle: a.env.location,
    order: 10,
    badge: `💰${a.gold}`,
    sections: s
  };
}
const CS = [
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
`), AS = [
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
`), Zs = 32, Fs = 20, Js = 24, Ws = 32, eu = 8, tu = 20;
function wn(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Pt(a, o, i, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < o || c > i ? { ok: !1, reason: `${s} out of range [${o}, ${i}]` } : { ok: !0, value: c };
}
function ya(a, o, i) {
  return typeof a != "string" ? { ok: !1, reason: `${i} must be a string` } : a.length > o ? { ok: !1, reason: `${i} exceeds max length ${o}` } : { ok: !0, value: a };
}
function jo(a, o, i) {
  const s = Object.keys(a);
  if (s.length > o)
    return `${i} exceeds max entries (${o})`;
  for (const c of s)
    if (an(c) || c.trim().length === 0 || c.length > 80)
      return `${i} contains invalid or forbidden key '${c}'`;
  return null;
}
function TS(a) {
  if (!wn(a))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let o;
  if (a.env !== void 0) {
    if (!wn(a.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const b of ["time", "location", "currentGoal", "locationNote"])
      if (a.env[b] !== void 0) {
        const S = ya(a.env[b], 160, `env.${b}`);
        if (!S.ok) return S;
        y[b] = S.value;
      }
    o = y;
  }
  let i;
  if (a.protagonistName !== void 0) {
    const y = ya(a.protagonistName, 60, "protagonistName");
    if (!y.ok) return y;
    i = y.value;
  }
  let s;
  if (a.goldDelta !== void 0) {
    const y = Pt(a.goldDelta, -1e6, 1e6, "goldDelta");
    if (!y.ok) return y;
    s = y.value;
  }
  let c;
  if (a.goldSet !== void 0) {
    const y = Pt(a.goldSet, 0, 1e8, "goldSet");
    if (!y.ok) return y;
    c = y.value;
  }
  let f;
  if (a.baselineMeters !== void 0) {
    if (!wn(a.baselineMeters))
      return { ok: !1, reason: "baselineMeters must be a plain object" };
    const y = jo(a.baselineMeters, eu, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [b, S] of Object.entries(a.baselineMeters)) {
      if (!wn(S))
        return { ok: !1, reason: `baselineMeters.${b} must be an object` };
      const k = {};
      if (S.current !== void 0) {
        const _ = Pt(S.current, 0, 1e4, `baselineMeters.${b}.current`);
        if (!_.ok) return _;
        k.current = _.value;
      }
      if (S.delta !== void 0) {
        const _ = Pt(S.delta, -1e4, 1e4, `baselineMeters.${b}.delta`);
        if (!_.ok) return _;
        k.delta = _.value;
      }
      if (S.max !== void 0) {
        const _ = Pt(S.max, 1, 1e4, `baselineMeters.${b}.max`);
        if (!_.ok) return _;
        k.max = _.value;
      }
      f[b] = k;
    }
  }
  let d;
  if (a.buffsSet !== void 0) {
    if (!wn(a.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = jo(a.buffsSet, Zs, "buffsSet");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [b, S] of Object.entries(a.buffsSet))
      if (S === null)
        d[b] = null;
      else {
        const k = ya(S, 180, `buffsSet.${b}`);
        if (!k.ok) return k;
        d[b] = k.value;
      }
  }
  let m;
  if (a.tasksSet !== void 0) {
    if (!wn(a.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = jo(a.tasksSet, Fs, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [b, S] of Object.entries(a.tasksSet)) {
      if (S === null) {
        m[b] = null;
        continue;
      }
      if (!wn(S))
        return { ok: !1, reason: `tasksSet.${b} must be an object or null` };
      const k = {};
      if (S.progress !== void 0) {
        const _ = Pt(S.progress, 0, 100, `tasksSet.${b}.progress`);
        if (!_.ok) return _;
        k.progress = _.value;
      }
      if (S.progressDelta !== void 0) {
        const _ = Pt(S.progressDelta, -100, 100, `tasksSet.${b}.progressDelta`);
        if (!_.ok) return _;
        k.progressDelta = _.value;
      }
      if (S.maxProgress !== void 0) {
        const _ = Pt(S.maxProgress, 1, 100, `tasksSet.${b}.maxProgress`);
        if (!_.ok) return _;
        k.maxProgress = _.value;
      }
      if (S.risk !== void 0) {
        const _ = Pt(S.risk, 0, 100, `tasksSet.${b}.risk`);
        if (!_.ok) return _;
        k.risk = _.value;
      }
      if (S.riskDelta !== void 0) {
        const _ = Pt(S.riskDelta, -100, 100, `tasksSet.${b}.riskDelta`);
        if (!_.ok) return _;
        k.riskDelta = _.value;
      }
      if (S.maxRisk !== void 0) {
        const _ = Pt(S.maxRisk, 1, 100, `tasksSet.${b}.maxRisk`);
        if (!_.ok) return _;
        k.maxRisk = _.value;
      }
      if (S.note !== void 0) {
        const _ = ya(S.note, 160, `tasksSet.${b}.note`);
        if (!_.ok) return _;
        k.note = _.value;
      }
      m[b] = k;
    }
  }
  let g;
  if (a.rolesSet !== void 0) {
    if (!wn(a.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = jo(a.rolesSet, Js, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [b, S] of Object.entries(a.rolesSet)) {
      if (S === null) {
        g[b] = null;
        continue;
      }
      if (!wn(S))
        return { ok: !1, reason: `rolesSet.${b} must be an object or null` };
      const k = {};
      if (S.camp !== void 0) {
        if (S.camp !== "友方" && S.camp !== "敌方" && S.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${b}.camp must be 友方|敌方|中立` };
        k.camp = S.camp;
      }
      if (S.panel !== void 0) {
        const _ = ya(S.panel, 80, `rolesSet.${b}.panel`);
        if (!_.ok) return _;
        k.panel = _.value;
      }
      if (S.hpCurrent !== void 0) {
        const _ = Pt(S.hpCurrent, 0, 1e5, `rolesSet.${b}.hpCurrent`);
        if (!_.ok) return _;
        k.hpCurrent = _.value;
      }
      if (S.hpMax !== void 0) {
        const _ = Pt(S.hpMax, 1, 1e5, `rolesSet.${b}.hpMax`);
        if (!_.ok) return _;
        k.hpMax = _.value;
      }
      if (S.affinity !== void 0) {
        const _ = Pt(S.affinity, -100, 100, `rolesSet.${b}.affinity`);
        if (!_.ok) return _;
        k.affinity = _.value;
      }
      if (S.affinityDelta !== void 0) {
        const _ = Pt(S.affinityDelta, -100, 100, `rolesSet.${b}.affinityDelta`);
        if (!_.ok) return _;
        k.affinityDelta = _.value;
      }
      if (S.status !== void 0) {
        const _ = ya(S.status, 120, `rolesSet.${b}.status`);
        if (!_.ok) return _;
        k.status = _.value;
      }
      g[b] = k;
    }
  }
  let p;
  if (a.skillsSet !== void 0) {
    if (!wn(a.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = jo(a.skillsSet, Ws, "skillsSet");
    if (y) return { ok: !1, reason: y };
    p = {};
    for (const [b, S] of Object.entries(a.skillsSet))
      if (S === null)
        p[b] = null;
      else {
        const k = ya(S, 180, `skillsSet.${b}`);
        if (!k.ok) return k;
        p[b] = k.value;
      }
  }
  let v;
  if (a.loreAdd !== void 0) {
    if (!Array.isArray(a.loreAdd) || a.loreAdd.length > 8)
      return { ok: !1, reason: "loreAdd must be an array of at most 8 entries" };
    v = [];
    for (let y = 0; y < a.loreAdd.length; y++) {
      const b = a.loreAdd[y];
      if (!wn(b))
        return { ok: !1, reason: `loreAdd[${y}] must be an object` };
      const S = ya(b.name, 60, `loreAdd[${y}].name`);
      if (!S.ok || S.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const k = ya(b.text, 120, `loreAdd[${y}].text`);
      if (!k.ok || k.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].text must be a non-empty string` };
      v.push({ name: S.value.trim(), text: k.value.trim() });
    }
  }
  return {
    ok: !0,
    value: {
      ...o !== void 0 ? { env: o } : {},
      ...i !== void 0 ? { protagonistName: i } : {},
      ...s !== void 0 ? { goldDelta: s } : {},
      ...c !== void 0 ? { goldSet: c } : {},
      ...f !== void 0 ? { baselineMeters: f } : {},
      ...d !== void 0 ? { buffsSet: d } : {},
      ...m !== void 0 ? { tasksSet: m } : {},
      ...g !== void 0 ? { rolesSet: g } : {},
      ...p !== void 0 ? { skillsSet: p } : {},
      ...v !== void 0 ? { loreAdd: v } : {}
    }
  };
}
const Qv = /倒地|濒死/, NS = /倒地|濒死|战后负伤/;
function ny() {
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
function nn(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Be(a, o, i) {
  return Number.isFinite(a) ? Math.max(o, Math.min(i, Math.round(a))) : o;
}
function Jn(a, o) {
  const i = Object.keys(a);
  if (i.length <= o)
    return a;
  const s = {};
  for (const c of i.slice(i.length - o)) {
    const f = a[c];
    f !== void 0 && (s[c] = f);
  }
  return s;
}
function MS(a) {
  const o = ny();
  if (!nn(a))
    return o;
  let i = o.env;
  nn(a.env) && (i = {
    time: typeof a.env.time == "string" && a.env.time.trim().length > 0 ? a.env.time.slice(0, 160) : o.env.time,
    location: typeof a.env.location == "string" && a.env.location.trim().length > 0 ? nd(a.env.location.slice(0, 160)) : o.env.location,
    currentGoal: typeof a.env.currentGoal == "string" ? a.env.currentGoal.slice(0, 160) : o.env.currentGoal,
    locationNote: typeof a.env.locationNote == "string" ? a.env.locationNote.slice(0, 160) : o.env.locationNote
  });
  const s = typeof a.protagonistName == "string" && a.protagonistName.trim().length > 0 ? a.protagonistName.trim().slice(0, 60) : o.protagonistName, c = typeof a.gold == "number" && Number.isFinite(a.gold) ? Be(a.gold, 0, 1e8) : o.gold, f = {};
  if (nn(a.baselineMeters))
    for (const [b, S] of Object.entries(a.baselineMeters)) {
      if (an(b) || !nn(S)) continue;
      const k = typeof S.max == "number" && Number.isFinite(S.max) ? Be(S.max, 1, 1e4) : 10, _ = typeof S.current == "number" && Number.isFinite(S.current) ? Be(S.current, 0, k) : k;
      f[b] = {
        key: b,
        displayName: typeof S.displayName == "string" && S.displayName.trim().length > 0 ? S.displayName.trim() : Hs(b),
        current: _,
        max: k
      };
    }
  const d = {};
  if (nn(a.buffs))
    for (const [b, S] of Object.entries(a.buffs))
      an(b) || typeof S != "string" || ty(S) || (d[b] = S.slice(0, 180));
  const m = {};
  if (nn(a.tasks))
    for (const [b, S] of Object.entries(a.tasks)) {
      if (an(b) || !nn(S)) continue;
      const k = typeof S.maxProgress == "number" ? Be(S.maxProgress, 1, 100) : 3, _ = typeof S.maxRisk == "number" ? Be(S.maxRisk, 1, 100) : 3;
      m[b] = {
        progress: typeof S.progress == "number" ? Be(S.progress, 0, k) : 0,
        maxProgress: k,
        risk: typeof S.risk == "number" ? Be(S.risk, 0, _) : 0,
        maxRisk: _,
        note: typeof S.note == "string" ? S.note.slice(0, 160) : ""
      };
    }
  const g = {};
  if (nn(a.roles))
    for (const [b, S] of Object.entries(a.roles)) {
      if (an(b) || !nn(S)) continue;
      const k = S.camp === "友方" || S.camp === "敌方" || S.camp === "中立" ? S.camp : "中立", _ = typeof S.hpMax == "number" && Number.isFinite(S.hpMax) ? Be(S.hpMax, 1, 1e5) : void 0, U = typeof S.hpCurrent == "number" && Number.isFinite(S.hpCurrent) ? Be(S.hpCurrent, 0, _ ?? 1e5) : void 0;
      g[b] = {
        camp: k,
        panel: typeof S.panel == "string" ? S.panel.slice(0, 80) : "平民",
        ...U !== void 0 ? { hpCurrent: U } : {},
        ..._ !== void 0 ? { hpMax: _ } : {},
        affinity: typeof S.affinity == "number" ? Be(S.affinity, -100, 100) : 0,
        status: typeof S.status == "string" ? S.status.slice(0, 120) : "在场"
      };
    }
  const p = {};
  if (nn(a.skills))
    for (const [b, S] of Object.entries(a.skills))
      an(b) || typeof S != "string" || S.trim().length === 0 || (p[b] = S.slice(0, 180));
  const v = [];
  if (Array.isArray(a.loreLog))
    for (const b of a.loreLog.slice(-tu))
      nn(b) && typeof b.name == "string" && typeof b.text == "string" && v.push({
        name: b.name.slice(0, 60),
        text: b.text.slice(0, 120),
        time: typeof b.time == "string" ? b.time.slice(0, 60) : ""
      });
  const y = nn(a.config) && typeof a.config.autoBaselineCollapse == "boolean" ? a.config.autoBaselineCollapse : o.config.autoBaselineCollapse;
  return {
    env: i,
    protagonistName: s,
    gold: c,
    baselineMeters: Jn(f, eu),
    buffs: Jn(d, Zs),
    tasks: Jn(m, Fs),
    roles: Jn(g, Js),
    skills: Jn(p, Ws),
    loreLog: v,
    config: { autoBaselineCollapse: y }
  };
}
function ay(a, o) {
  if (Object.prototype.hasOwnProperty.call(a, o))
    return o;
  const i = Hs(o), s = Object.keys(a).filter((c) => Hs(c) === i);
  return s.length === 1 && s[0] !== void 0 ? s[0] : o;
}
function ly(a, o, i, s) {
  if (!s)
    return { events: [], cues: [] };
  const c = [], f = [];
  for (const d of Object.values(o)) {
    const m = `${d.displayName}归零`;
    if (d.current <= 0) {
      const g = a[d.key], p = !g || g.current > 0;
      m in i || (i[m] = "核心底线崩溃·强制失控/退场(负面)"), p && (c.push({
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
    } else m in i && delete i[m];
  }
  return { events: c, cues: f };
}
function Dl(a) {
  const o = {};
  for (const [i, s] of Object.entries(a))
    an(i) || ty(s) || (o[i] = s);
  return Jn(o, Zs);
}
function kS(a, o) {
  const i = a.trim();
  if (i === "主角") return !0;
  const s = qs(i).core, c = qs(o).core;
  return !!(c && (i === o || s === c));
}
function iy(a, o, i) {
  var k, _, U, J;
  const s = {
    time: ((k = o.env) == null ? void 0 : k.time) !== void 0 && !Kv.has(o.env.time.trim()) ? o.env.time.trim() : a.env.time,
    location: ((_ = o.env) == null ? void 0 : _.location) !== void 0 && !Kv.has(o.env.location.trim()) ? nd(o.env.location) : nd(a.env.location),
    currentGoal: ((U = o.env) == null ? void 0 : U.currentGoal) !== void 0 ? o.env.currentGoal.trim() : a.env.currentGoal,
    locationNote: ((J = o.env) == null ? void 0 : J.locationNote) !== void 0 ? o.env.locationNote.trim() : a.env.locationNote
  }, c = o.protagonistName !== void 0 && o.protagonistName.trim().length > 0 ? o.protagonistName.trim() : a.protagonistName;
  let f = a.gold;
  o.goldSet !== void 0 ? f = Be(o.goldSet, 0, 1e8) : o.goldDelta !== void 0 && (f = Be(a.gold + o.goldDelta, 0, 1e8));
  const d = { ...a.baselineMeters };
  if (o.baselineMeters)
    for (const [C, A] of Object.entries(o.baselineMeters)) {
      if (an(C)) continue;
      const V = ay(d, C), R = d[V], q = A.max !== void 0 ? Be(A.max, 1, 1e4) : (R == null ? void 0 : R.max) ?? 10;
      let M = (R == null ? void 0 : R.current) ?? q;
      A.current !== void 0 ? M = Be(A.current, 0, q) : A.delta !== void 0 ? M = Be(M + A.delta, 0, q) : M = Be(M, 0, q), d[V] = {
        key: V,
        displayName: (R == null ? void 0 : R.displayName) ?? Hs(V),
        current: M,
        max: q
      };
    }
  const m = { ...a.buffs };
  if (o.buffsSet) {
    for (const [C, A] of Object.entries(o.buffsSet))
      if (!an(C))
        if (A === null) {
          const V = Rn(m, C, !1);
          V && delete m[V];
        } else {
          const V = Rn(m, C, !0);
          m[V ?? C] = A;
        }
  }
  const g = ly(
    a.baselineMeters,
    d,
    m,
    a.config.autoBaselineCollapse
  ), p = { ...a.tasks };
  if (o.tasksSet)
    for (const [C, A] of Object.entries(o.tasksSet)) {
      if (an(C)) continue;
      if (A === null) {
        const ee = Rn(p, C, !1);
        ee && delete p[ee];
        continue;
      }
      const V = Rn(p, C, !0) ?? C, R = p[V], q = A.maxProgress !== void 0 ? Be(A.maxProgress, 1, 100) : (R == null ? void 0 : R.maxProgress) ?? 3, M = A.maxRisk !== void 0 ? Be(A.maxRisk, 1, 100) : (R == null ? void 0 : R.maxRisk) ?? 3, I = A.progress !== void 0 ? Be(A.progress, 0, q) : Be(((R == null ? void 0 : R.progress) ?? 0) + (A.progressDelta ?? 0), 0, q), W = A.risk !== void 0 ? Be(A.risk, 0, M) : Be(((R == null ? void 0 : R.risk) ?? 0) + (A.riskDelta ?? 0), 0, M);
      p[V] = {
        progress: I,
        maxProgress: q,
        risk: W,
        maxRisk: M,
        note: A.note !== void 0 ? A.note : (R == null ? void 0 : R.note) ?? ""
      };
    }
  const v = { ...a.roles };
  if (o.rolesSet)
    for (const [C, A] of Object.entries(o.rolesSet)) {
      if (an(C) || kS(C, c)) continue;
      if (A === null) {
        const W = Rn(v, C, !1);
        W && delete v[W];
        continue;
      }
      const V = Rn(v, C, !0) ?? C, R = v[V], q = A.hpMax !== void 0 ? Be(A.hpMax, 1, 1e5) : R == null ? void 0 : R.hpMax, M = A.hpCurrent !== void 0 ? Be(A.hpCurrent, 0, q ?? 1e5) : (R == null ? void 0 : R.hpCurrent) !== void 0 && q !== void 0 ? Be(R.hpCurrent, 0, q) : R == null ? void 0 : R.hpCurrent, I = A.affinity !== void 0 ? Be(A.affinity, -100, 100) : Be(((R == null ? void 0 : R.affinity) ?? 0) + (A.affinityDelta ?? 0), -100, 100);
      v[V] = {
        camp: A.camp ?? (R == null ? void 0 : R.camp) ?? "中立",
        panel: A.panel ?? (R == null ? void 0 : R.panel) ?? "平民",
        ...M !== void 0 ? { hpCurrent: M } : {},
        ...q !== void 0 ? { hpMax: q } : {},
        affinity: I,
        status: A.status ?? (R == null ? void 0 : R.status) ?? "在场"
      };
    }
  const y = { ...a.skills };
  if (o.skillsSet) {
    for (const [C, A] of Object.entries(o.skillsSet))
      if (!an(C))
        if (A === null || A.trim().length === 0) {
          const V = Rn(y, C, !1);
          V && delete y[V];
        } else {
          const V = Rn(y, C, !0);
          y[V ?? C] = A;
        }
  }
  const b = [...a.loreLog];
  if (o.loreAdd && o.loreAdd.length > 0)
    for (const C of o.loreAdd)
      b.push({
        name: C.name,
        text: C.text,
        time: s.time
      });
  return {
    nextState: {
      env: s,
      protagonistName: c,
      gold: f,
      baselineMeters: Jn(d, eu),
      buffs: Dl(m),
      tasks: Jn(p, Fs),
      roles: Jn(v, Js),
      skills: Jn(y, Ws),
      loreLog: b.slice(-tu),
      config: a.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function DS(a, o, i) {
  const s = iy(a, o);
  return s.rejected ? a : s.nextState;
}
function OS(a, o, i, s) {
  if (o === "adjust_gold") {
    const c = i.delta;
    if (typeof c != "number" || !Number.isFinite(c))
      return { rejected: !0, reason: "adjust_gold requires a finite numeric delta" };
    const f = Math.round(a.gold + c);
    if (f < 0)
      return { rejected: !0, reason: `Insufficient gold: have ${a.gold}, need ${Math.abs(Math.round(c))}` };
    const d = typeof i.reason == "string" ? i.reason.trim() : "", m = {
      summary: `Gold ${c >= 0 ? "+" : ""}${String(Math.round(c))} -> ${String(f)}${d ? ` (${d})` : ""}`,
      tags: ["gold"]
    };
    return {
      nextState: { ...a, gold: Be(f, 0, 1e8) },
      actionFacts: [m]
    };
  }
  if (o === "advance_task_clock") {
    const c = typeof i.taskId == "string" ? i.taskId.trim() : "";
    if (!c || an(c))
      return { rejected: !0, reason: "advance_task_clock requires a valid taskId" };
    const f = a.tasks[c];
    if (!f)
      return { rejected: !0, reason: `Task clock not found: ${c}` };
    const d = typeof i.progressDelta == "number" && Number.isFinite(i.progressDelta) ? Math.round(i.progressDelta) : 0, m = typeof i.riskDelta == "number" && Number.isFinite(i.riskDelta) ? Math.round(i.riskDelta) : 0, g = {
      ...f,
      progress: Be(f.progress + d, 0, f.maxProgress),
      risk: Be(f.risk + m, 0, f.maxRisk),
      note: typeof i.note == "string" ? i.note.slice(0, 160) : f.note
    };
    return {
      nextState: {
        ...a,
        tasks: { ...a.tasks, [c]: g }
      },
      actionFacts: [
        {
          summary: `Task '${c}' clock -> 进度:${g.progress}/${g.maxProgress} | 风险:${g.risk}/${g.maxRisk}`,
          tags: ["task_clock"]
        }
      ]
    };
  }
  if (o === "adjust_baseline") {
    const c = typeof i.key == "string" ? i.key.trim() : "", f = i.delta;
    if (!c || an(c) || typeof f != "number" || !Number.isFinite(f))
      return { rejected: !0, reason: "adjust_baseline requires valid key and finite delta" };
    const d = ay(a.baselineMeters, c), m = a.baselineMeters[d];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${c}` };
    const g = Be(m.current + f, 0, m.max), p = {
      ...a.baselineMeters,
      [d]: { ...m, current: g }
    }, v = { ...a.buffs }, y = ly(
      a.baselineMeters,
      p,
      v,
      a.config.autoBaselineCollapse
    );
    return {
      nextState: {
        ...a,
        baselineMeters: p,
        buffs: Dl(v)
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
  if (o === "add_lore") {
    const c = typeof i.name == "string" ? i.name.trim().slice(0, 60) : "", f = typeof i.text == "string" ? i.text.trim().slice(0, 120) : "";
    if (!c || !f)
      return { rejected: !0, reason: "add_lore requires non-empty name and text" };
    const d = [...a.loreLog, { name: c, text: f, time: a.env.time }].slice(-tu);
    return {
      nextState: { ...a, loreLog: d },
      actionFacts: [{ summary: `Lore(${c}): ${f}`, tags: ["lore"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported mvu-base action: ${o}` };
}
function wS(a, o, i) {
  if (o.type === "mvu.gold.delta") {
    const s = o.payload.delta;
    if (typeof s != "number" || !Number.isFinite(s))
      return { rejected: !0, reason: "mvu.gold.delta requires finite numeric delta" };
    const c = Math.round(a.gold + s);
    return c < 0 ? {
      rejected: !0,
      reason: `Insufficient gold for transaction: have ${a.gold}, delta ${Math.round(s)}`
    } : {
      nextState: { ...a, gold: Be(c, 0, 1e8) }
    };
  }
  if (o.type === "mvu.buffs.absorb_damage") {
    const s = o.payload.amount;
    if (typeof s != "number" || !Number.isFinite(s) || s <= 0)
      return { nextState: a };
    let c = Math.round(s);
    const f = { ...a.buffs }, d = [], m = (p, v) => {
      for (const [y, b] of Object.entries(f)) {
        if (c <= 0) break;
        if (!p(b)) continue;
        const S = ey(b);
        !S || !Number.isFinite(S.value) || S.value <= 0 || (S.value > c ? (f[y] = ES(b, S, S.value - c), c = 0) : (c -= S.value, delete f[y], v && d.push(y)));
      }
    };
    m(Jp, !1), c > 0 && m(Wp, !0);
    const g = d.length > 0 ? [
      {
        type: "mvu.vehicle.broken",
        payload: { brokenVehicles: d }
      }
    ] : [];
    return {
      nextState: { ...a, buffs: Dl(f) },
      ...g.length > 0 ? { events: g } : {}
    };
  }
  if (o.type === "combat.closed") {
    const s = {};
    for (const [d, m] of Object.entries(a.buffs))
      bS(m) || (s[d] = m);
    const c = { ...a.roles }, f = o.payload.allies;
    if (nn(f))
      for (const [d, m] of Object.entries(f)) {
        if (!nn(m)) continue;
        const g = Rn(c, d, !1);
        if (!g) continue;
        const p = c[g];
        if (!p) continue;
        const v = typeof m.hp == "number" && Number.isFinite(m.hp) ? Math.max(0, Math.round(m.hp)) : void 0, y = typeof m.maxHp == "number" && Number.isFinite(m.maxHp) ? Math.max(1, Math.round(m.maxHp)) : p.hpMax;
        if (v === void 0) continue;
        let b = p.status;
        v <= 0 && !Qv.test(b) ? b = "倒地濒死" : v > 0 && Qv.test(b) && (b = "战后负伤"), c[g] = {
          ...p,
          hpCurrent: v,
          ...y !== void 0 ? { hpMax: y } : {},
          status: b
        };
      }
    return {
      nextState: {
        ...a,
        buffs: Dl(s),
        roles: c
      }
    };
  }
  if (o.type === "combat.downed")
    return "重伤虚弱" in a.buffs ? { nextState: a } : {
      nextState: {
        ...a,
        buffs: Dl({ ...a.buffs, 重伤虚弱: "全检定-3(负面)" })
      }
    };
  if (o.type === "combat.rest.long") {
    const s = {};
    for (const [f, d] of Object.entries(a.buffs))
      xS(d) || (s[f] = d);
    const c = { ...a.roles };
    for (const [f, d] of Object.entries(c)) {
      if (d.camp !== "友方" || d.hpMax === void 0) continue;
      const m = NS.test(d.status) ? "休整完毕" : d.status;
      c[f] = {
        ...d,
        hpCurrent: d.hpMax,
        status: m
      };
    }
    return {
      nextState: {
        ...a,
        buffs: Dl(s),
        roles: c
      }
    };
  }
  if (o.type === "items.carrier.depleted") {
    const s = typeof o.payload.coreName == "string" ? o.payload.coreName.trim() : "";
    if (!s)
      return { nextState: a };
    const c = { ...a.skills }, f = Rn(c, s, !1);
    f && delete c[f];
    const d = { ...a.buffs }, m = Rn(d, s, !1);
    return m && d[m] !== void 0 && sd(d[m]) && delete d[m], {
      nextState: {
        ...a,
        skills: c,
        buffs: Dl(d)
      }
    };
  }
  return { nextState: a };
}
function RS(a) {
  const o = [
    `${a.env.time} | ${a.env.location}`,
    `目标:${a.env.currentGoal}`,
    `金钱:${a.gold}`
  ], i = Object.values(a.baselineMeters);
  i.length > 0 && o.push(
    `底线:${i.map((f) => `${f.displayName}${f.current}/${f.max}`).join(",")}`
  );
  const s = Object.keys(a.buffs);
  s.length > 0 && o.push(`Buff:${s.slice(0, 6).join(",")}`);
  const c = Object.entries(a.tasks);
  return c.length > 0 && o.push(
    `任务:${c.slice(0, 4).map(([f, d]) => `${f}(${d.progress}/${d.maxProgress}|险${d.risk}/${d.maxRisk})`).join(",")}`
  ), o.join(" | ");
}
function jS() {
  return {
    id: Xo,
    version: uS,
    schemaVersion: cS,
    manifest: fS,
    gmPrompt: CS,
    initialState: ny,
    migrate: (a) => MS(a),
    extractionSpec: {
      promptHint: AS,
      collectionCaps: {
        buffs: Zs,
        tasks: Fs,
        roles: Js,
        skills: Ws,
        baselineMeters: eu,
        loreLog: tu
      },
      validate: TS
    },
    reduce: DS,
    reduceV2: iy,
    handleAction: OS,
    handleEvent: wS,
    buildCodexEntries: dS,
    buildDeclarativePanel: _S,
    formatSummary: RS
  };
}
const Po = "d20-combat", zS = "1.0.0", $S = 1, US = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 20,
  displayName: "D20 Combat & Progression",
  description: "Masic v8.1.0 D20 combat, AC/DC derivation, shield/vehicle absorption, 20-level EXP progression, swarm collapse, and short/long rest mechanics."
};
function LS(a, o) {
  if (!a.encounter.active)
    return [];
  const i = Object.values(a.encounter.enemies).map(
    (f) => `${f.name}: HP${f.hp}/${f.maxHp} | AC:${f.ac}/DC:${f.dc} | ${f.action} | ${f.status}`
  ), s = Object.values(a.encounter.allies).map(
    (f) => `${f.name}: HP${f.hp}/${f.maxHp} | AC:${f.ac}/DC:${f.dc} | ${f.action} | ${f.status}`
  ), c = [
    `当前战场 R${String(a.encounter.round).padStart(2, "0")} (${a.encounter.initiativeOwner === "player" ? "我方先攻" : a.encounter.initiativeOwner === "enemy" ? "敌方先攻" : "未定先攻"})`,
    ...s.length > 0 ? [`友方：${s.join("；")}`] : [],
    ...i.length > 0 ? [`敌方：${i.join("；")}`] : []
  ].join(`
`);
  return [
    {
      id: `${Po}:active_encounter`,
      pluginId: Po,
      scope: "global",
      keys: ["战斗", ...Object.keys(a.encounter.enemies)],
      alwaysOn: !0,
      priority: 90,
      content: c,
      tags: ["combat"]
    }
  ];
}
const ud = 2, cd = 12, oy = "无(徒手1d4钝击|力或敏)", Is = "无(基础AC10+敏调)", BS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function wi(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function zt(a, o, i, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < o || c > i ? { ok: !1, reason: `${s} out of range [${o}, ${i}]` } : { ok: !0, value: c };
}
function Vo(a, o, i) {
  return typeof a != "string" ? { ok: !1, reason: `${i} must be a string` } : a.length > o ? { ok: !1, reason: `${i} exceeds max length ${o}` } : { ok: !0, value: a };
}
function Zv(a, o, i) {
  if (!wi(a))
    return { ok: !1, reason: `${i} must be a plain object` };
  const s = Object.keys(a);
  if (s.length > o)
    return { ok: !1, reason: `${i} exceeds cap (${o})` };
  const c = {};
  for (const f of s) {
    if (BS.has(f) || f.trim().length === 0 || f.length > 60)
      return { ok: !1, reason: `${i} has invalid key '${f}'` };
    const d = a[f];
    if (d === null) {
      c[f] = null;
      continue;
    }
    if (!wi(d))
      return { ok: !1, reason: `${i}.${f} must be an object or null` };
    const m = {};
    if (d.hp !== void 0) {
      const g = zt(d.hp, 0, 1e5, `${i}.${f}.hp`);
      if (!g.ok) return g;
      m.hp = g.value;
    }
    if (d.hpDelta !== void 0) {
      const g = zt(d.hpDelta, -1e5, 1e5, `${i}.${f}.hpDelta`);
      if (!g.ok) return g;
      m.hpDelta = g.value;
    }
    if (d.maxHp !== void 0) {
      const g = zt(d.maxHp, 1, 1e5, `${i}.${f}.maxHp`);
      if (!g.ok) return g;
      m.maxHp = g.value;
    }
    if (d.ac !== void 0) {
      const g = zt(d.ac, 0, 60, `${i}.${f}.ac`);
      if (!g.ok) return g;
      m.ac = g.value;
    }
    if (d.dc !== void 0) {
      const g = zt(d.dc, 0, 60, `${i}.${f}.dc`);
      if (!g.ok) return g;
      m.dc = g.value;
    }
    if (d.action !== void 0) {
      const g = Vo(d.action, 140, `${i}.${f}.action`);
      if (!g.ok) return g;
      m.action = g.value;
    }
    if (d.status !== void 0) {
      const g = Vo(d.status, 100, `${i}.${f}.status`);
      if (!g.ok) return g;
      m.status = g.value;
    }
    if (d.count !== void 0) {
      const g = zt(d.count, 0, 999, `${i}.${f}.count`);
      if (!g.ok) return g;
      m.count = g.value;
    }
    if (d.maxCount !== void 0) {
      const g = zt(d.maxCount, 1, 999, `${i}.${f}.maxCount`);
      if (!g.ok) return g;
      m.maxCount = g.value;
    }
    if (d.isConstruct !== void 0) {
      if (typeof d.isConstruct != "boolean")
        return { ok: !1, reason: `${i}.${f}.isConstruct must be boolean` };
      m.isConstruct = d.isConstruct;
    }
    c[f] = m;
  }
  return { ok: !0, value: c };
}
function HS(a) {
  if (!wi(a))
    return { ok: !1, reason: "d20-combat delta must be a plain object" };
  let o;
  if (a.damage !== void 0) {
    const _ = zt(a.damage, 0, 1e5, "damage");
    if (!_.ok) return _;
    o = _.value;
  }
  let i;
  if (a.bypassShield !== void 0) {
    if (typeof a.bypassShield != "boolean")
      return { ok: !1, reason: "bypassShield must be a boolean" };
    i = a.bypassShield;
  }
  let s;
  if (a.heal !== void 0) {
    const _ = zt(a.heal, 0, 1e5, "heal");
    if (!_.ok) return _;
    s = _.value;
  }
  let c;
  if (a.hpDelta !== void 0) {
    const _ = zt(a.hpDelta, -1e5, 1e5, "hpDelta");
    if (!_.ok) return _;
    c = _.value;
  }
  let f;
  if (a.mpDelta !== void 0) {
    const _ = zt(a.mpDelta, -1e4, 1e4, "mpDelta");
    if (!_.ok) return _;
    f = _.value;
  }
  let d;
  if (a.mpSet !== void 0) {
    const _ = zt(a.mpSet, 0, 1e4, "mpSet");
    if (!_.ok) return _;
    d = _.value;
  }
  let m;
  if (a.expDelta !== void 0) {
    const _ = zt(a.expDelta, 0, 5e5, "expDelta");
    if (!_.ok) return _;
    m = _.value;
  }
  let g;
  if (a.pbSet !== void 0) {
    const _ = zt(a.pbSet, 0, 20, "pbSet");
    if (!_.ok) return _;
    g = _.value;
  }
  let p;
  if (a.roleTitle !== void 0) {
    const _ = Vo(a.roleTitle, 60, "roleTitle");
    if (!_.ok) return _;
    p = _.value;
  }
  let v;
  if (a.weapon !== void 0) {
    const _ = Vo(a.weapon, 120, "weapon");
    if (!_.ok) return _;
    v = _.value;
  }
  let y;
  if (a.armor !== void 0) {
    const _ = Vo(a.armor, 120, "armor");
    if (!_.ok) return _;
    y = _.value;
  }
  let b;
  if (a.attributes !== void 0) {
    if (!wi(a.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const _ = {};
    for (const U of ["str", "dex", "con", "int", "wis", "cha"])
      if (a.attributes[U] !== void 0) {
        const J = zt(a.attributes[U], 1, 30, `attributes.${U}`);
        if (!J.ok) return J;
        _[U] = J.value;
      }
    b = _;
  }
  let S;
  if (a.rest !== void 0) {
    if (!wi(a.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (a.rest.mode !== "short" && a.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let _;
    if (a.rest.explicitRoll !== void 0) {
      const U = zt(a.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!U.ok) return U;
      _ = U.value;
    }
    S = {
      mode: a.rest.mode,
      ..._ !== void 0 ? { explicitRoll: _ } : {}
    };
  }
  let k;
  if (a.encounter !== void 0) {
    if (!wi(a.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const _ = {};
    if (a.encounter.active !== void 0) {
      if (typeof a.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      _.active = a.encounter.active;
    }
    if (a.encounter.round !== void 0) {
      const U = zt(a.encounter.round, 0, 999, "encounter.round");
      if (!U.ok) return U;
      _.round = U.value;
    }
    if (a.encounter.initiativeOwner !== void 0) {
      const U = a.encounter.initiativeOwner;
      if (U !== "player" && U !== "enemy" && U !== "none")
        return { ok: !1, reason: "encounter.initiativeOwner must be player|enemy|none" };
      _.initiativeOwner = U;
    }
    if (a.encounter.alliesSet !== void 0) {
      const U = Zv(a.encounter.alliesSet, ud, "encounter.alliesSet");
      if (!U.ok) return U;
      _.alliesSet = U.value;
    }
    if (a.encounter.enemiesSet !== void 0) {
      const U = Zv(
        a.encounter.enemiesSet,
        cd,
        "encounter.enemiesSet"
      );
      if (!U.ok) return U;
      _.enemiesSet = U.value;
    }
    if (a.encounter.clear !== void 0) {
      if (typeof a.encounter.clear != "boolean")
        return { ok: !1, reason: "encounter.clear must be boolean" };
      _.clear = a.encounter.clear;
    }
    k = _;
  }
  return {
    ok: !0,
    value: {
      ...o !== void 0 ? { damage: o } : {},
      ...i !== void 0 ? { bypassShield: i } : {},
      ...s !== void 0 ? { heal: s } : {},
      ...c !== void 0 ? { hpDelta: c } : {},
      ...f !== void 0 ? { mpDelta: f } : {},
      ...d !== void 0 ? { mpSet: d } : {},
      ...m !== void 0 ? { expDelta: m } : {},
      ...g !== void 0 ? { pbSet: g } : {},
      ...p !== void 0 ? { roleTitle: p } : {},
      ...v !== void 0 ? { weapon: v } : {},
      ...y !== void 0 ? { armor: y } : {},
      ...b !== void 0 ? { attributes: b } : {},
      ...S !== void 0 ? { rest: S } : {},
      ...k !== void 0 ? { encounter: k } : {}
    }
  };
}
const ry = [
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
function Kt(a) {
  return Math.floor((a - 10) / 2);
}
function sy(a, o, i) {
  return Math.max(0, 8 + Math.max(0, a) + Math.max(Kt(o), Kt(i)));
}
function qS(a, o = ry) {
  let i = o[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const s of o)
    a >= s.exp && (i = s);
  return i;
}
const Fv = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Lf(a, o, i = null, s = null) {
  const c = a.trim();
  if (!c)
    return null;
  const f = c.match(/(?:基础|固定)?\s*AC\s*(\d+)/i);
  if (!f || f[1] === void 0)
    return null;
  const d = Number(f[1]);
  if (!Number.isFinite(d))
    return null;
  const m = Kt(o.dex), g = c.match(
    /(?:敏调|敏捷调整值|敏捷|DEX)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), p = c.match(
    /(?:力调|体调|智调|感调|魅调|属性调|调整值|STR|CON|INT|WIS|CHA)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), v = g && g[1] !== void 0 ? Number(g[1]) : null, y = p && p[1] !== void 0 ? Number(p[1]) : null, b = /中甲|中护/.test(c), S = /重甲|重护/.test(c), k = v !== null ? v : S ? 0 : b ? 2 : Number.POSITIVE_INFINITY;
  let _ = 0, U = !1, J = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(c) && (!S || v !== null) && (_ += Math.min(m, k), U = !0);
  const C = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: Kt(o.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: Kt(o.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: Kt(o.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: Kt(o.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: Kt(o.cha) }
  ];
  for (const V of C)
    V.re.test(c) && (_ += V.mod, J = !0);
  !U && J && y !== null && (_ = Math.min(_, y));
  let A = 0;
  if (i) {
    const V = (R) => {
      if (!R || !s || s.length === 0) return !1;
      for (const q of s)
        if (q.length >= 2 && R.includes(q)) return !0;
      return !1;
    };
    for (const [R, q] of Object.entries(i)) {
      if (Fv.test(R) || !q.trim()) continue;
      const M = V(R);
      for (const I of q.split(/[|｜,，;；\n]+/)) {
        if (!I || Fv.test(I)) continue;
        const W = M || V(I);
        for (const ee of I.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const ue = ee[1] === "-";
          if (ue && W) continue;
          const ae = Number(ee[2]) || 0;
          A += ue ? -ae : ae;
        }
      }
    }
  }
  return Math.max(0, d + _ + A);
}
function uy(a, o, i, s, c = Is) {
  const f = Lf(a, o, i, s);
  return f !== null ? f : Lf(c, o, i, s) ?? Lf(Is, o, i, s) ?? Math.max(0, 10 + Kt(o.dex));
}
const IS = /[（(]\s*护盾\s*[）)]/, VS = /[（(]\s*载具\s*[）)]/, GS = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, YS = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, XS = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function Jv(a) {
  const o = a.match(GS);
  if (o && o[2] !== void 0) return Number(o[2]);
  const i = a.match(YS);
  if (i && i[2] !== void 0) return Number(i[2]);
  const s = a.match(XS);
  return s && s[2] !== void 0 ? Number(s[2]) : 0;
}
function PS(a, o) {
  const i = Math.max(0, Math.round(a));
  if (i <= 0 || !o)
    return {
      absorbedByShield: 0,
      absorbedByVehicle: 0,
      overflowToHp: i
    };
  let s = i, c = 0, f = 0;
  for (const d of Object.values(o)) {
    if (s <= 0) break;
    if (!IS.test(d)) continue;
    const m = Jv(d);
    if (m <= 0) continue;
    const g = Math.min(m, s);
    c += g, s -= g;
  }
  for (const d of Object.values(o)) {
    if (s <= 0) break;
    if (!VS.test(d)) continue;
    const m = Jv(d);
    if (m <= 0) continue;
    const g = Math.min(m, s);
    f += g, s -= g;
  }
  return {
    absorbedByShield: c,
    absorbedByVehicle: f,
    overflowToHp: s
  };
}
function Wv(a, o) {
  if (!o || a.maxHp <= 0 || a.hp <= 0)
    return a;
  const i = a.hp <= a.maxHp * 0.5;
  return i && a.status.includes("围攻") ? { ...a, status: a.status.replace("围攻", "崩溃") } : !i && a.status.includes("崩溃") ? { ...a, status: a.status.replace("崩溃", "围攻") } : a;
}
function Oi(a, o) {
  const i = Kt(o);
  return `${a} ${o}(${i >= 0 ? "+" : ""}${i})`;
}
function KS(a, o) {
  const i = [
    {
      id: "vitals",
      title: `${a.level}级 ${a.roleTitle} (PB+${a.pb})`,
      widgets: [
        {
          kind: "stat_bar",
          label: "生命值 HP",
          value: a.hp,
          max: a.maxHp,
          tone: a.hp <= a.maxHp * 0.25 ? "danger" : "primary"
        },
        {
          kind: "stat_bar",
          label: "精力/法力 MP",
          value: a.mp,
          max: a.maxMp,
          tone: "default"
        },
        { kind: "key_value", label: "护甲 AC / 异常 DC", value: `AC ${a.ac} / DC ${a.dc}` },
        { kind: "key_value", label: "经验值 EXP", value: String(a.exp) },
        { kind: "key_value", label: "当前武器", value: a.weapon },
        { kind: "key_value", label: "当前防具", value: a.armor },
        {
          kind: "tag_list",
          label: "六维属性",
          tags: [
            Oi("力", a.attributes.str),
            Oi("敏", a.attributes.dex),
            Oi("体", a.attributes.con),
            Oi("智", a.attributes.int),
            Oi("感", a.attributes.wis),
            Oi("魅", a.attributes.cha)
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
              disabled: a.encounter.active
            }
          ]
        }
      ]
    }
  ];
  if (a.encounter.active) {
    const s = Object.values(a.encounter.enemies).map((c) => ({
      id: c.name,
      label: `${c.name} (HP ${c.hp}/${c.maxHp})`,
      detail: `AC:${c.ac} | DC:${c.dc} | ${c.status}`
    }));
    i.push({
      id: "encounter",
      title: `战场 R${String(a.encounter.round).padStart(2, "0")}`,
      widgets: [
        { kind: "item_list", title: "敌方单位", items: s },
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
    panelId: `${Po}-panel`,
    pluginId: Po,
    title: "D20 战斗与成长",
    subtitle: a.encounter.active ? `战中 R${a.encounter.round}` : "非战态",
    order: 20,
    badge: `LV.${a.level} AC${a.ac}`,
    sections: i
  };
}
const QS = [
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
`), ZS = [
  "仅抽取战斗与成长源变动（禁手写 AC/DC/升级/脱战清盘善后）：",
  "- damage / bypassShield（常规受击走护盾→载具→HP，穿盾真伤设 bypassShield: true）",
  "- heal / mpDelta / expDelta / pbSet / weapon / armor / attributes",
  "- rest: { mode: 'short'|'long', explicitRoll?: 1..6 }",
  "- encounter: { active?, round?, initiativeOwner?, alliesSet?, enemiesSet?, clear? }（敌方 0HP 自动剔除，全灭自动清盘）"
].join(`
`), jt = {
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
  defaultWeapon: oy,
  defaultArmor: Is,
  defaultRoleTitle: "冒险者"
}, zi = {
  active: !1,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};
function cy() {
  const a = {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10
  };
  return {
    roleTitle: jt.defaultRoleTitle,
    level: 1,
    pb: 2,
    exp: 0,
    hp: 12,
    maxHp: 12,
    mp: 10,
    maxMp: 10,
    ac: 10,
    dc: 10,
    weapon: oy,
    armor: Is,
    attributes: a,
    encounter: zi,
    config: jt
  };
}
function Ol(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Ze(a, o, i) {
  return Number.isFinite(a) ? Math.max(o, Math.min(i, Math.round(a))) : o;
}
function FS(a) {
  if (!a) return null;
  const o = a.readNamespace("mvu-base");
  if (!Ol(o) || !Ol(o.buffs)) return null;
  const i = {};
  for (const [s, c] of Object.entries(o.buffs))
    typeof c == "string" && (i[s] = c);
  return i;
}
function JS(a) {
  if (!a) return null;
  const o = a.readNamespace("mvu-base");
  return !Ol(o) || !Ol(o.roles) ? null : new Set(Object.keys(o.roles));
}
function WS(a) {
  const o = [];
  for (const i of Object.keys(a)) {
    const s = i.trim();
    s.length >= 2 && o.push(s);
  }
  return o;
}
function fy(a) {
  const o = {};
  for (const [i, s] of Object.entries(a))
    o[i] = { hp: s.hp, maxHp: s.maxHp };
  return o;
}
function ep(a, o, i) {
  const s = i.maxHp !== void 0 ? Ze(i.maxHp, 1, 1e5) : (o == null ? void 0 : o.maxHp) ?? 10, c = i.hp !== void 0 ? i.hp : o !== void 0 ? o.hp + (i.hpDelta ?? 0) : s, f = Ze(c, 0, s), d = i.count !== void 0 ? Ze(i.count, 0, 999) : o == null ? void 0 : o.count, m = i.maxCount !== void 0 ? Ze(i.maxCount, 1, 999) : o == null ? void 0 : o.maxCount, g = i.isConstruct !== void 0 ? i.isConstruct : o == null ? void 0 : o.isConstruct;
  return {
    name: a,
    hp: f,
    maxHp: s,
    ac: i.ac !== void 0 ? Ze(i.ac, 0, 60) : (o == null ? void 0 : o.ac) ?? 10,
    dc: i.dc !== void 0 ? Ze(i.dc, 0, 60) : (o == null ? void 0 : o.dc) ?? 10,
    action: i.action ?? (o == null ? void 0 : o.action) ?? "普攻(1d6|钝击|vsAC)",
    status: i.status ?? (o == null ? void 0 : o.status) ?? "正常",
    ...d !== void 0 ? { count: d } : {},
    ...m !== void 0 ? { maxCount: m } : {},
    ...g !== void 0 ? { isConstruct: g } : {}
  };
}
function eE(a) {
  const o = cy();
  if (!Ol(a))
    return o;
  const i = Ol(a.attributes) ? a.attributes : {}, s = {
    str: typeof i.str == "number" ? Ze(i.str, 1, 30) : o.attributes.str,
    dex: typeof i.dex == "number" ? Ze(i.dex, 1, 30) : o.attributes.dex,
    con: typeof i.con == "number" ? Ze(i.con, 1, 30) : o.attributes.con,
    int: typeof i.int == "number" ? Ze(i.int, 1, 30) : o.attributes.int,
    wis: typeof i.wis == "number" ? Ze(i.wis, 1, 30) : o.attributes.wis,
    cha: typeof i.cha == "number" ? Ze(i.cha, 1, 30) : o.attributes.cha
  }, c = typeof a.maxHp == "number" ? Ze(a.maxHp, 1, 1e5) : o.maxHp, f = typeof a.hp == "number" ? Ze(a.hp, 0, c) : c, d = typeof a.maxMp == "number" ? Ze(a.maxMp, 0, 1e5) : o.maxMp, m = typeof a.mp == "number" ? Ze(a.mp, 0, d) : d, g = typeof a.level == "number" ? Ze(a.level, 1, 20) : o.level, p = typeof a.pb == "number" ? Ze(a.pb, 0, 20) : o.pb, v = typeof a.exp == "number" ? Ze(a.exp, 0, 1e7) : o.exp, y = typeof a.weapon == "string" && a.weapon.trim().length > 0 ? a.weapon.slice(0, 120) : o.weapon, b = typeof a.armor == "string" && a.armor.trim().length > 0 ? a.armor.slice(0, 120) : o.armor, S = typeof a.ac == "number" ? Ze(a.ac, 0, 60) : uy(b, s, null, null), k = typeof a.dc == "number" ? Ze(a.dc, 0, 60) : sy(p, s.wis, s.con), _ = Ol(a.config) ? a.config : {}, U = {
    autoCalcAC: typeof _.autoCalcAC == "boolean" ? _.autoCalcAC : jt.autoCalcAC,
    autoCalcDC: typeof _.autoCalcDC == "boolean" ? _.autoCalcDC : jt.autoCalcDC,
    autoCalcConHp: typeof _.autoCalcConHp == "boolean" ? _.autoCalcConHp : jt.autoCalcConHp,
    autoLevelUp: typeof _.autoLevelUp == "boolean" ? _.autoLevelUp : jt.autoLevelUp,
    autoCombatClose: typeof _.autoCombatClose == "boolean" ? _.autoCombatClose : jt.autoCombatClose,
    autoSwarmState: typeof _.autoSwarmState == "boolean" ? _.autoSwarmState : jt.autoSwarmState,
    autoSyncPB: typeof _.autoSyncPB == "boolean" ? _.autoSyncPB : jt.autoSyncPB,
    autoDefaultEquipFill: typeof _.autoDefaultEquipFill == "boolean" ? _.autoDefaultEquipFill : jt.autoDefaultEquipFill,
    autoEnemyZeroPrune: typeof _.autoEnemyZeroPrune == "boolean" ? _.autoEnemyZeroPrune : jt.autoEnemyZeroPrune,
    autoProtagonistZeroDown: typeof _.autoProtagonistZeroDown == "boolean" ? _.autoProtagonistZeroDown : jt.autoProtagonistZeroDown,
    autoRestFormula: typeof _.autoRestFormula == "boolean" ? _.autoRestFormula : jt.autoRestFormula,
    protagonistMinHP: typeof _.protagonistMinHP == "number" ? Ze(_.protagonistMinHP, 0, 100) : jt.protagonistMinHP,
    defaultWeapon: typeof _.defaultWeapon == "string" && _.defaultWeapon.trim().length > 0 ? _.defaultWeapon.slice(0, 120) : jt.defaultWeapon,
    defaultArmor: typeof _.defaultArmor == "string" && _.defaultArmor.trim().length > 0 ? _.defaultArmor.slice(0, 120) : jt.defaultArmor,
    defaultRoleTitle: typeof _.defaultRoleTitle == "string" && _.defaultRoleTitle.trim().length > 0 ? _.defaultRoleTitle.slice(0, 60) : jt.defaultRoleTitle
  };
  return {
    roleTitle: typeof a.roleTitle == "string" && a.roleTitle.trim().length > 0 ? a.roleTitle.slice(0, 60) : o.roleTitle,
    level: g,
    pb: p,
    exp: v,
    hp: f,
    maxHp: c,
    mp: m,
    maxMp: d,
    ac: S,
    dc: k,
    weapon: y,
    armor: b,
    attributes: s,
    encounter: zi,
    config: U
  };
}
function jn(a, o, i) {
  var ie, fe, K, w, X, ce;
  const s = [], c = [], f = a.config, d = FS(i), m = JS(i), g = {
    str: ((ie = o.attributes) == null ? void 0 : ie.str) ?? a.attributes.str,
    dex: ((fe = o.attributes) == null ? void 0 : fe.dex) ?? a.attributes.dex,
    con: ((K = o.attributes) == null ? void 0 : K.con) ?? a.attributes.con,
    int: ((w = o.attributes) == null ? void 0 : w.int) ?? a.attributes.int,
    wis: ((X = o.attributes) == null ? void 0 : X.wis) ?? a.attributes.wis,
    cha: ((ce = o.attributes) == null ? void 0 : ce.cha) ?? a.attributes.cha
  };
  let p = a.maxHp, v = a.hp, y = a.maxMp, b = a.mp, S = a.level, k = o.pbSet !== void 0 ? Ze(o.pbSet, 0, 20) : a.pb;
  const _ = Ze(a.exp + (o.expDelta ?? 0), 0, 1e7), U = o.roleTitle !== void 0 && o.roleTitle.trim().length > 0 ? o.roleTitle.trim() : a.roleTitle;
  if (f.autoCalcConHp) {
    const P = Kt(g.con) - Kt(a.attributes.con);
    P !== 0 && (p = Math.max(1, p + P * S), P > 0 ? v = Math.min(p, v + P * S) : v = Math.min(p, v));
  }
  let J = o.weapon !== void 0 ? o.weapon.trim() : a.weapon, C = o.armor !== void 0 ? o.armor.trim() : a.armor;
  f.autoDefaultEquipFill && ((!J || J === "无") && (J = f.defaultWeapon), (!C || C === "无") && (C = f.defaultArmor));
  let A = o.damage ?? 0, V = !!o.bypassShield;
  if (o.hpDelta !== void 0 && o.hpDelta < 0 && (A += Math.abs(o.hpDelta)), A > 0) {
    if (V)
      v = Math.max(0, v - A);
    else {
      const P = PS(A, d);
      P.absorbedByShield + P.absorbedByVehicle > 0 && s.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: A }
      }), v = Math.max(0, v - P.overflowToHp);
    }
    c.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: v - a.hp },
      tone: v <= 0 ? "critical" : "warning"
    });
  }
  o.hpDelta !== void 0 && o.hpDelta > 0 && (v = Math.min(p, v + o.hpDelta)), o.heal !== void 0 && o.heal > 0 && (v = Math.min(p, v + o.heal)), o.mpSet !== void 0 ? b = Ze(o.mpSet, 0, y) : o.mpDelta !== void 0 && (b = Ze(b + o.mpDelta, 0, y));
  const R = a.encounter.active;
  let q = a.encounter, M = a.encounter.allies, I = !1;
  if (o.encounter)
    if (o.encounter.clear)
      q = zi, R && (I = !0);
    else {
      const P = { ...a.encounter.enemies };
      if (o.encounter.enemiesSet)
        for (const [T, B] of Object.entries(o.encounter.enemiesSet))
          B === null ? delete P[T] : P[T] = ep(T, P[T], B);
      const me = { ...a.encounter.allies };
      if (o.encounter.alliesSet)
        for (const [T, B] of Object.entries(o.encounter.alliesSet))
          B === null ? delete me[T] : (Object.keys(me).length < ud || T in me) && (me[T] = ep(T, me[T], B));
      for (const [T, B] of Object.entries(P)) {
        if (B.hp <= 0) {
          f.autoEnemyZeroPrune && delete P[T];
          continue;
        }
        P[T] = Wv(B, f.autoSwarmState);
      }
      for (const [T, B] of Object.entries(me)) {
        if (B.hp <= 0) {
          if (f.autoEnemyZeroPrune) {
            const ne = m !== null ? m.has(T) : !1, se = B.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${T} ${B.status}`);
            if (!ne && se && !/倒地|濒死/.test(B.status)) {
              delete me[T];
              continue;
            }
            /倒地|濒死/.test(B.status) || (me[T] = { ...B, status: "倒地濒死" });
          }
          continue;
        }
        me[T] = Wv(B, f.autoSwarmState);
      }
      M = me;
      const ve = Object.keys(P).length, be = o.encounter.active !== void 0 ? o.encounter.active : ve > 0;
      if (f.autoCombatClose && ve === 0 && (R || o.encounter.enemiesSet))
        q = zi, I = !0;
      else {
        const T = {};
        for (const B of Object.keys(P).slice(0, cd)) {
          const ne = P[B];
          ne && (T[B] = ne);
        }
        q = {
          active: be,
          round: o.encounter.round ?? (R ? a.encounter.round : 1),
          initiativeOwner: o.encounter.initiativeOwner ?? a.encounter.initiativeOwner,
          allies: me,
          enemies: T
        };
      }
    }
  let W = !1;
  if (f.autoProtagonistZeroDown && v <= 0 && (W = !0, f.protagonistMinHP > 0 && p >= f.protagonistMinHP && (v = f.protagonistMinHP), (a.hp > 0 || q.active) && (f.autoCombatClose && q.active && (M = q.allies, q = zi, I = !0), s.push({ type: "combat.downed", payload: { hp: v } }))), I && s.push({
    type: "combat.closed",
    payload: {
      allies: fy(M)
    }
  }), o.rest && f.autoRestFormula) {
    const P = f.autoCalcConHp ? Kt(g.con) : 0;
    if (o.rest.mode === "long")
      v = p, b = y, s.push({ type: "combat.rest.long", payload: {} });
    else {
      const me = o.rest.explicitRoll ?? (i ? i.rng.rollDice(1, 6)[0] ?? 4 : 4), ve = Math.max(1, me + P), be = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      v = Math.min(p, v + ve), b = Math.min(y, b + be);
    }
  }
  if (f.autoLevelUp) {
    const P = qS(_, ry);
    if (P.lvl > S) {
      const me = S, ve = P.lvl - me, be = f.autoCalcConHp ? Kt(g.con) : 0, T = Math.max(1, 5 + be) * ve, B = 4 * ve;
      S = P.lvl, f.autoSyncPB && (k = P.pb), p += T, y += B, W || (v = p, b = y);
      let ne = 0;
      for (let se = me + 1; se <= P.lvl; se++)
        se % 2 === 0 && ne++;
      s.push({
        type: "combat.level_up",
        payload: {
          fromLvl: me,
          toLvl: P.lvl,
          pb: k,
          gained: ve,
          evenLevels: ne,
          hpGain: T,
          mpGain: B
        }
      }), c.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: ve, maxHp: T, maxMp: B },
        tone: "positive"
      });
    }
  }
  const ee = WS(q.enemies), ue = f.autoCalcAC ? uy(C, g, d, ee, f.defaultArmor) : a.ac, ae = f.autoCalcDC ? sy(k, g.wis, g.con) : a.dc;
  return f.protagonistMinHP > 0 && p >= f.protagonistMinHP && v < f.protagonistMinHP && (v = f.protagonistMinHP), {
    nextState: {
      roleTitle: U,
      level: S,
      pb: k,
      exp: _,
      hp: Ze(v, 0, p),
      maxHp: p,
      mp: Ze(b, 0, y),
      maxMp: y,
      ac: ue,
      dc: ae,
      weapon: J,
      armor: C,
      attributes: g,
      encounter: q,
      config: f
    },
    ...s.length > 0 ? { events: s } : {},
    ...c.length > 0 ? { cues: c } : {}
  };
}
function tE(a, o, i) {
  const s = jn(a, o);
  return s.rejected ? a : s.nextState;
}
function nE(a, o, i, s) {
  if (o === "apply_damage") {
    const c = i.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "apply_damage requires positive finite amount" };
    const f = i.bypassShield === !0, d = jn(a, { damage: Math.round(c), bypassShield: f }, s);
    if (d.rejected) return d;
    const m = {
      summary: `主角受击 ${Math.round(c)} 点${f ? "(穿盾真伤)" : ""} -> HP ${d.nextState.hp}/${d.nextState.maxHp}`,
      tags: ["combat", "damage"]
    };
    return { ...d, actionFacts: [m] };
  }
  if (o === "heal") {
    const c = i.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "heal requires positive finite amount" };
    const f = jn(a, { heal: Math.round(c) }, s);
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
  if (o === "short_rest") {
    const c = typeof i.explicitRoll == "number" && Number.isFinite(i.explicitRoll) && i.explicitRoll >= 1 && i.explicitRoll <= 6 ? Math.floor(i.explicitRoll) : s.rng.rollDice(1, 6)[0] ?? 4, f = jn(
      a,
      { rest: { mode: "short", explicitRoll: c } },
      s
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
  if (o === "long_rest") {
    if (a.encounter.active)
      return { rejected: !0, reason: "Cannot take long rest while combat encounter is active" };
    const c = jn(a, { rest: { mode: "long" } }, s);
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
  if (o === "add_exp") {
    const c = i.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "add_exp requires positive finite amount" };
    const f = jn(a, { expDelta: Math.round(c) }, s);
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
  if (o === "roll_initiative") {
    if (!a.encounter.active)
      return { rejected: !0, reason: "No active combat encounter for initiative roll" };
    const c = Object.values(a.encounter.enemies).map((v) => v.dc), f = c.length > 0 ? Math.max(...c) : 10, d = s.rng.rollDice(1, 20)[0] ?? 10, m = Kt(a.attributes.dex), g = d + m, p = g >= f ? "player" : "enemy";
    return {
      nextState: {
        ...a,
        encounter: {
          ...a.encounter,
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
  if (o === "close_combat") {
    if (!a.encounter.active)
      return { rejected: !0, reason: "Combat is not active" };
    const c = jn(a, { encounter: { clear: !0 } }, s);
    return c.rejected ? c : {
      ...c,
      actionFacts: [{ summary: "战斗已脱战收束", tags: ["combat"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported d20-combat action: ${o}` };
}
function aE(a, o, i) {
  if (o.type === "mvu.baseline.collapsed") {
    if (!a.encounter.active || !a.config.autoCombatClose)
      return { nextState: a };
    const s = fy(a.encounter.allies);
    return {
      nextState: {
        ...a,
        encounter: zi
      },
      events: [
        {
          type: "combat.closed",
          payload: { allies: s, reason: "baseline_collapsed" }
        }
      ]
    };
  }
  if (o.type === "items.equip.changed") {
    const s = o.payload.slot, c = typeof o.payload.itemName == "string" ? o.payload.itemName : "";
    return s === "weapon" ? jn(a, { weapon: c || "无" }, i) : s === "armor" ? jn(a, { armor: c || "无" }, i) : { nextState: a };
  }
  if (o.type === "items.carrier.depleted") {
    const s = typeof o.payload.coreName == "string" ? o.payload.coreName.trim() : "";
    if (!s || !a.config.autoDefaultEquipFill)
      return { nextState: a };
    const c = a.weapon.includes(s), f = a.armor.includes(s);
    return !c && !f ? { nextState: a } : jn(
      a,
      {
        ...c ? { weapon: "无" } : {},
        ...f ? { armor: "无" } : {}
      },
      i
    );
  }
  return { nextState: a };
}
function lE(a) {
  const o = `LV.${a.level} ${a.roleTitle}(PB+${a.pb}) | HP:${a.hp}/${a.maxHp} | MP:${a.mp}/${a.maxMp} | AC:${a.ac} | DC:${a.dc} | EXP:${a.exp}`;
  if (!a.encounter.active)
    return o;
  const i = Object.values(a.encounter.enemies).map((s) => `${s.name}(${s.hp}/${s.maxHp})`).join(",");
  return `${o} | 战中R${a.encounter.round}[${i || "无敌"}]`;
}
function iE() {
  return {
    id: Po,
    version: zS,
    schemaVersion: $S,
    manifest: US,
    gmPrompt: QS,
    initialState: cy,
    migrate: (a) => eE(a),
    extractionSpec: {
      promptHint: ZS,
      collectionCaps: {
        allies: ud,
        enemies: cd
      },
      validate: HS
    },
    reduce: tE,
    reduceV2: jn,
    handleAction: nE,
    handleEvent: aE,
    buildCodexEntries: LS,
    buildDeclarativePanel: KS,
    formatSummary: lE
  };
}
const Ko = "items-economy", oE = "1.0.0", rE = 1, sE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description: "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting."
};
function uE(a, o) {
  const i = [];
  for (const [s, c] of Object.entries(a.artifactCodex)) {
    const f = c.orthogonalTags.length > 0 ? `[${c.orthogonalTags.join("/")}]` : "", d = `器物志「${s}」：${c.quality} | 充能:${c.charges}/${c.maxCharges} | ${c.actionCost}${f} ${c.effect}`;
    i.push({
      id: `${Ko}:artifact:${s}`,
      pluginId: Ko,
      scope: "global",
      keys: [s],
      priority: 60,
      content: d,
      tags: ["artifact", c.quality]
    });
  }
  return i;
}
function cE(a, o) {
  const i = Object.entries(a.inventory).map(([f, d]) => ({
    id: f,
    label: `${f} ×${d}`,
    action: {
      label: "使用-1",
      actionType: "consume_item",
      params: { itemName: f, qty: 1 },
      tone: "default"
    }
  })), s = Object.entries(a.artifactCodex).map(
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
        { kind: "key_value", label: "武器", value: a.equippedWeapon },
        { kind: "key_value", label: "防具", value: a.equippedArmor },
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
      title: `背包 (${i.length})`,
      widgets: i.length > 0 ? [{ kind: "item_list", items: i }] : [{ kind: "text", content: "背包为空" }]
    }
  ];
  return s.length > 0 && c.push({
    id: "artifact_codex",
    title: `器物志 (${s.length})`,
    widgets: [{ kind: "item_list", items: s }]
  }), {
    panelId: `${Ko}-panel`,
    pluginId: Ko,
    title: "背包与器物志",
    subtitle: `${i.length} 件道具 / ${s.length} 件奇物`,
    order: 30,
    badge: `🎒${i.length}`,
    sections: c
  };
}
const fE = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>"
].join(`
`), dE = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）"
].join(`
`), mE = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3e3, maxPrice: 1e4, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15e3, maxPrice: 1e5, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 1e5, maxPermanentBonus: 2 }
};
function gE(a) {
  return !Number.isFinite(a) || a <= 0 ? 0 : Math.max(1, Math.floor(a * 0.5));
}
function jl(a) {
  const o = a.trim(), i = o.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = i ? (i[1] ?? i[2] ?? "").trim() : "", c = i ? o.slice(i[0].length) : o, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: o, quality: s, core: m, note: g };
}
function tp(a) {
  const o = jl(a);
  return o.core.length > 0 && /详见/.test(o.note);
}
function $t(a, o, i = !0) {
  if (!o) return null;
  if (Object.prototype.hasOwnProperty.call(a, o))
    return o;
  const s = jl(o);
  if (!s.core) return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = jl(f);
    d.core === s.core && (s.quality && d.quality && s.quality !== d.quality || i && s.note && d.note && s.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function hE(a, o, i, s) {
  const c = mE[a].dc, f = Math.max(1, Math.floor(s)), d = o + i;
  return o <= 1 ? {
    outcome: "nat1_loss",
    roll: o,
    total: d,
    dc: c,
    materialsConsumed: f,
    craftedQty: 0,
    bonusCharge: 0
  } : d < c ? {
    outcome: "fail_half_loss",
    roll: o,
    total: d,
    dc: c,
    materialsConsumed: Math.max(1, Math.floor(f * 0.5)),
    craftedQty: 0,
    bonusCharge: 0
  } : o >= 20 || d >= c + 5 ? {
    outcome: "masterwork",
    roll: o,
    total: d,
    dc: c,
    materialsConsumed: f,
    craftedQty: 1,
    bonusCharge: 1
  } : {
    outcome: "success",
    roll: o,
    total: d,
    dc: c,
    materialsConsumed: f,
    craftedQty: 1,
    bonusCharge: 0
  };
}
const Ea = 64, Qo = 24, dy = "无(徒手1d4钝击|力或敏)", my = "无(基础AC10+敏调)", vE = "【精良】技能领悟卷轴(领悟或强化1技能)", pE = "【稀有】属性潜能结晶(任意属性+1)", yE = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), Bf = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function zo(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function $o(a, o, i, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < o || c > i ? { ok: !1, reason: `${s} out of range [${o}, ${i}]` } : { ok: !0, value: c };
}
function ws(a, o, i) {
  return typeof a != "string" ? { ok: !1, reason: `${i} must be a string` } : a.length > o ? { ok: !1, reason: `${i} exceeds max length ${o}` } : { ok: !0, value: a };
}
function fd(a) {
  return typeof a == "string" && yE.has(a);
}
function bE(a) {
  if (!zo(a))
    return { ok: !1, reason: "items-economy delta must be a plain object" };
  let o;
  if (a.inventoryAdd !== void 0) {
    if (!zo(a.inventoryAdd))
      return { ok: !1, reason: "inventoryAdd must be a plain object" };
    const d = Object.keys(a.inventoryAdd);
    if (d.length > Ea)
      return { ok: !1, reason: `inventoryAdd exceeds cap (${Ea})` };
    o = {};
    for (const m of d) {
      if (Bf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventoryAdd has invalid key '${m}'` };
      const g = $o(a.inventoryAdd[m], -9999, 9999, `inventoryAdd.${m}`);
      if (!g.ok) return g;
      o[m] = g.value;
    }
  }
  let i;
  if (a.inventorySet !== void 0) {
    if (!zo(a.inventorySet))
      return { ok: !1, reason: "inventorySet must be a plain object" };
    const d = Object.keys(a.inventorySet);
    if (d.length > Ea)
      return { ok: !1, reason: `inventorySet exceeds cap (${Ea})` };
    i = {};
    for (const m of d) {
      if (Bf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventorySet has invalid key '${m}'` };
      const g = a.inventorySet[m];
      if (g === null)
        i[m] = null;
      else {
        const p = $o(g, 0, 99999, `inventorySet.${m}`);
        if (!p.ok) return p;
        i[m] = p.value;
      }
    }
  }
  let s;
  if (a.artifactCodexSet !== void 0) {
    if (!zo(a.artifactCodexSet))
      return { ok: !1, reason: "artifactCodexSet must be a plain object" };
    const d = Object.keys(a.artifactCodexSet);
    if (d.length > Qo)
      return { ok: !1, reason: `artifactCodexSet exceeds cap (${Qo})` };
    s = {};
    for (const m of d) {
      if (Bf.has(m) || m.trim().length === 0 || m.length > 80)
        return { ok: !1, reason: `artifactCodexSet has invalid key '${m}'` };
      const g = a.artifactCodexSet[m];
      if (g === null) {
        s[m] = null;
        continue;
      }
      if (!zo(g))
        return { ok: !1, reason: `artifactCodexSet.${m} must be an object or null` };
      const p = {};
      if (g.quality !== void 0) {
        if (!fd(g.quality))
          return { ok: !1, reason: `artifactCodexSet.${m}.quality is invalid` };
        p.quality = g.quality;
      }
      if (g.charges !== void 0) {
        const v = $o(g.charges, 0, 999, `artifactCodexSet.${m}.charges`);
        if (!v.ok) return v;
        p.charges = v.value;
      }
      if (g.chargesDelta !== void 0) {
        const v = $o(g.chargesDelta, -999, 999, `artifactCodexSet.${m}.chargesDelta`);
        if (!v.ok) return v;
        p.chargesDelta = v.value;
      }
      if (g.maxCharges !== void 0) {
        const v = $o(g.maxCharges, 0, 999, `artifactCodexSet.${m}.maxCharges`);
        if (!v.ok) return v;
        p.maxCharges = v.value;
      }
      if (g.actionCost !== void 0) {
        const v = ws(g.actionCost, 60, `artifactCodexSet.${m}.actionCost`);
        if (!v.ok) return v;
        p.actionCost = v.value;
      }
      if (g.orthogonalTags !== void 0) {
        if (!Array.isArray(g.orthogonalTags) || g.orthogonalTags.length > 6 || !g.orthogonalTags.every((v) => typeof v == "string" && v.length <= 20))
          return { ok: !1, reason: `artifactCodexSet.${m}.orthogonalTags is invalid` };
        p.orthogonalTags = [...g.orthogonalTags];
      }
      if (g.effect !== void 0) {
        const v = ws(g.effect, 200, `artifactCodexSet.${m}.effect`);
        if (!v.ok) return v;
        p.effect = v.value;
      }
      s[m] = p;
    }
  }
  let c;
  if (a.equippedWeapon !== void 0) {
    const d = ws(a.equippedWeapon, 120, "equippedWeapon");
    if (!d.ok) return d;
    c = d.value;
  }
  let f;
  if (a.equippedArmor !== void 0) {
    const d = ws(a.equippedArmor, 120, "equippedArmor");
    if (!d.ok) return d;
    f = d.value;
  }
  return {
    ok: !0,
    value: {
      ...o !== void 0 ? { inventoryAdd: o } : {},
      ...i !== void 0 ? { inventorySet: i } : {},
      ...s !== void 0 ? { artifactCodexSet: s } : {},
      ...c !== void 0 ? { equippedWeapon: c } : {},
      ...f !== void 0 ? { equippedArmor: f } : {}
    }
  };
}
const xE = {
  defaultWeapon: dy,
  defaultArmor: my,
  levelUpSkillItem: vE,
  levelUpStatItem: pE
};
function gy() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: dy,
    equippedArmor: my,
    fallbackWalletGold: 20,
    config: xE
  };
}
function qo(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Wn(a, o, i) {
  return Number.isFinite(a) ? Math.max(o, Math.min(i, Math.round(a))) : o;
}
function Ui(a, o) {
  const i = Object.keys(a);
  if (i.length <= o) return a;
  const s = {};
  for (const c of i.slice(i.length - o)) {
    const f = a[c];
    f !== void 0 && (s[c] = f);
  }
  return s;
}
function np(a, o) {
  if (o) {
    const i = o.readNamespace("mvu-base");
    if (qo(i) && typeof i.gold == "number" && Number.isFinite(i.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(i.gold)) };
  }
  return { hasMvuBase: !1, gold: a.fallbackWalletGold };
}
function SE(a) {
  const o = gy();
  if (!qo(a))
    return o;
  const i = {};
  if (qo(a.inventory))
    for (const [m, g] of Object.entries(a.inventory))
      typeof g == "number" && Number.isFinite(g) && g > 0 && (i[m.slice(0, 100)] = Wn(g, 1, 99999));
  const s = {};
  if (qo(a.artifactCodex))
    for (const [m, g] of Object.entries(a.artifactCodex)) {
      if (!qo(g)) continue;
      const p = fd(g.quality) ? g.quality : "普通", v = typeof g.maxCharges == "number" ? Wn(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? Wn(g.charges, 0, v) : v;
      s[m.slice(0, 80)] = {
        name: typeof g.name == "string" && g.name.trim().length > 0 ? g.name.slice(0, 80) : m,
        quality: p,
        charges: y,
        maxCharges: v,
        actionCost: typeof g.actionCost == "string" ? g.actionCost.slice(0, 60) : "[附赠]",
        orthogonalTags: Array.isArray(g.orthogonalTags) ? g.orthogonalTags.filter((b) => typeof b == "string").slice(0, 6) : [],
        effect: typeof g.effect == "string" ? g.effect.slice(0, 200) : ""
      };
    }
  const c = typeof a.equippedWeapon == "string" && a.equippedWeapon.trim().length > 0 ? a.equippedWeapon.slice(0, 120) : o.equippedWeapon, f = typeof a.equippedArmor == "string" && a.equippedArmor.trim().length > 0 ? a.equippedArmor.slice(0, 120) : o.equippedArmor, d = typeof a.fallbackWalletGold == "number" && Number.isFinite(a.fallbackWalletGold) ? Wn(a.fallbackWalletGold, 0, 1e8) : o.fallbackWalletGold;
  return {
    inventory: Ui(i, Ea),
    artifactCodex: Ui(s, Qo),
    equippedWeapon: c,
    equippedArmor: f,
    fallbackWalletGold: d,
    config: o.config
  };
}
function EE(a, o) {
  const i = /* @__PURE__ */ new Set();
  for (const [c, f] of Object.entries(o))
    f <= 0 || tp(c) && i.add(jl(c).core);
  const s = [];
  for (const [c, f] of Object.entries(a)) {
    if (f <= 0 || c in o && (o[c] ?? 0) > 0 || !tp(c)) continue;
    const d = jl(c).core;
    d && !i.has(d) && !s.includes(d) && s.push(d);
  }
  return s;
}
function ad(a, o, i, s, c, f) {
  const d = [], m = {};
  for (const [b, S] of Object.entries(o))
    Number.isFinite(S) && S > 0 && (m[b] = Wn(S, 1, 99999));
  const g = { ...i }, p = EE(a.inventory, m);
  for (const b of p) {
    const S = $t(g, b, !1);
    S && !f.has(S) && delete g[S], d.push({
      type: "items.carrier.depleted",
      payload: { coreName: b }
    });
  }
  let v = s.trim(), y = c.trim();
  if ((!v || v === "无") && (v = a.config.defaultWeapon), (!y || y === "无") && (y = a.config.defaultArmor), !v.startsWith("无(")) {
    const b = $t(m, v, !1);
    if (b)
      v = b;
    else if ($t(a.inventory, v, !1)) {
      const S = jl(v).core;
      v = a.config.defaultWeapon, S && !p.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  if (!y.startsWith("无(")) {
    const b = $t(m, y, !1);
    if (b)
      y = b;
    else if ($t(a.inventory, y, !1)) {
      const S = jl(y).core;
      y = a.config.defaultArmor, S && !p.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  return v !== a.equippedWeapon && d.push({
    type: "items.equip.changed",
    payload: { slot: "weapon", itemName: v }
  }), y !== a.equippedArmor && d.push({
    type: "items.equip.changed",
    payload: { slot: "armor", itemName: y }
  }), {
    inventory: Ui(m, Ea),
    artifactCodex: Ui(g, Qo),
    equippedWeapon: v,
    equippedArmor: y,
    events: d
  };
}
function dd(a, o, i) {
  const s = { ...a.inventory };
  if (o.inventorySet)
    for (const [m, g] of Object.entries(o.inventorySet))
      if (g === null || g <= 0) {
        const p = $t(s, m, !1);
        p && delete s[p];
      } else {
        const p = $t(s, m, !0);
        s[p ?? m] = Wn(g, 1, 99999);
      }
  if (o.inventoryAdd)
    for (const [m, g] of Object.entries(o.inventoryAdd)) {
      if (g === 0) continue;
      const p = $t(s, m, g > 0);
      if (g < 0 && !p)
        continue;
      const v = p ?? m, b = (s[v] ?? 0) + g;
      b <= 0 ? delete s[v] : s[v] = Wn(b, 1, 99999);
    }
  const c = { ...a.artifactCodex }, f = /* @__PURE__ */ new Set();
  if (o.artifactCodexSet)
    for (const [m, g] of Object.entries(o.artifactCodexSet)) {
      if (g === null) {
        const S = $t(c, m, !1);
        S && delete c[S];
        continue;
      }
      const p = $t(c, m, !0) ?? m, v = c[p], y = g.maxCharges !== void 0 ? Wn(g.maxCharges, 0, 999) : (v == null ? void 0 : v.maxCharges) ?? 1, b = g.charges !== void 0 ? Wn(g.charges, 0, y) : Wn(((v == null ? void 0 : v.charges) ?? y) + (g.chargesDelta ?? 0), 0, y);
      c[p] = {
        name: p,
        quality: g.quality ?? (v == null ? void 0 : v.quality) ?? "普通",
        charges: b,
        maxCharges: y,
        actionCost: g.actionCost ?? (v == null ? void 0 : v.actionCost) ?? "[附赠]",
        orthogonalTags: g.orthogonalTags ?? (v == null ? void 0 : v.orthogonalTags) ?? [],
        effect: g.effect ?? (v == null ? void 0 : v.effect) ?? ""
      }, f.add(p);
    }
  const d = ad(
    a,
    s,
    c,
    o.equippedWeapon ?? a.equippedWeapon,
    o.equippedArmor ?? a.equippedArmor,
    f
  );
  return {
    nextState: {
      ...a,
      inventory: d.inventory,
      artifactCodex: d.artifactCodex,
      equippedWeapon: d.equippedWeapon,
      equippedArmor: d.equippedArmor
    },
    ...d.events.length > 0 ? { events: d.events } : {}
  };
}
function _E(a, o, i) {
  const s = dd(a, o);
  return s.rejected ? a : s.nextState;
}
function CE(a, o, i, s) {
  if (o === "buy_item") {
    const c = typeof i.itemName == "string" ? i.itemName.trim() : "", f = i.unitPrice, d = typeof i.qty == "number" && Number.isFinite(i.qty) ? Math.floor(i.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "buy_item requires valid itemName, positive unitPrice, and qty" };
    const m = Math.round(f) * d, g = np(a, s);
    if (g.gold < m)
      return {
        rejected: !0,
        reason: `Insufficient gold to buy ${c}: need ${m}, have ${g.gold}`
      };
    const p = { ...a.inventory }, v = $t(p, c, !0) ?? c;
    p[v] = (p[v] ?? 0) + d;
    const y = g.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: -m, reason: `购买 ${c}×${d}` } }] : [], b = {
      summary: `购入 ${c}×${d}，花费 ${m} 金币`,
      tags: ["economy", "buy"]
    };
    return {
      nextState: {
        ...a,
        inventory: Ui(p, Ea),
        fallbackWalletGold: g.hasMvuBase ? a.fallbackWalletGold : g.gold - m
      },
      ...y.length > 0 ? { events: y } : {},
      actionFacts: [b]
    };
  }
  if (o === "sell_item") {
    const c = typeof i.itemName == "string" ? i.itemName.trim() : "", f = i.basePrice, d = typeof i.qty == "number" && Number.isFinite(i.qty) ? Math.floor(i.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "sell_item requires valid itemName, positive basePrice, and qty" };
    const m = $t(a.inventory, c, !1), g = m ? a.inventory[m] ?? 0 : 0;
    if (!m || g < d)
      return { rejected: !0, reason: `Cannot sell ${c}×${d}: only hold ${g}` };
    const p = gE(f) * d, v = { ...a.inventory };
    g - d <= 0 ? delete v[m] : v[m] = g - d;
    const y = ad(
      a,
      v,
      { ...a.artifactCodex },
      a.equippedWeapon,
      a.equippedArmor,
      /* @__PURE__ */ new Set()
    ), b = np(a, s), S = [
      ...y.events,
      ...b.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: p, reason: `出售 ${m}×${d}` } }] : []
    ];
    return {
      nextState: {
        ...a,
        inventory: y.inventory,
        artifactCodex: y.artifactCodex,
        equippedWeapon: y.equippedWeapon,
        equippedArmor: y.equippedArmor,
        fallbackWalletGold: b.hasMvuBase ? a.fallbackWalletGold : b.gold + p
      },
      ...S.length > 0 ? { events: S } : {},
      actionFacts: [
        {
          summary: `半价出售 ${m}×${d}，回收 ${p} 金币`,
          tags: ["economy", "sell"]
        }
      ]
    };
  }
  if (o === "equip_item") {
    const c = i.slot, f = typeof i.itemName == "string" ? i.itemName.trim() : "";
    if (c !== "weapon" && c !== "armor" || !f)
      return { rejected: !0, reason: "equip_item requires slot ('weapon'|'armor') and itemName" };
    const d = $t(a.inventory, f, !1);
    if (!d)
      return { rejected: !0, reason: `Cannot equip unowned item: ${f}` };
    const m = c === "weapon" ? d : a.equippedWeapon, g = c === "armor" ? d : a.equippedArmor;
    return {
      nextState: { ...a, equippedWeapon: m, equippedArmor: g },
      events: [{ type: "items.equip.changed", payload: { slot: c, itemName: d } }],
      actionFacts: [{ summary: `装备${c === "weapon" ? "武器" : "防具"}：${d}`, tags: ["equip"] }]
    };
  }
  if (o === "unequip_item") {
    const c = i.slot;
    if (c !== "weapon" && c !== "armor")
      return { rejected: !0, reason: "unequip_item requires slot ('weapon'|'armor')" };
    const f = c === "weapon" ? a.config.defaultWeapon : a.config.defaultArmor;
    return {
      nextState: {
        ...a,
        equippedWeapon: c === "weapon" ? f : a.equippedWeapon,
        equippedArmor: c === "armor" ? f : a.equippedArmor
      },
      events: [{ type: "items.equip.changed", payload: { slot: c, itemName: f } }],
      actionFacts: [{ summary: `卸下${c === "weapon" ? "武器" : "防具"}，恢复默认`, tags: ["equip"] }]
    };
  }
  if (o === "consume_item") {
    const c = typeof i.itemName == "string" ? i.itemName.trim() : "", f = typeof i.qty == "number" && Number.isFinite(i.qty) ? Math.floor(i.qty) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "consume_item requires valid itemName and positive qty" };
    const d = $t(a.inventory, c, !1), m = d ? a.inventory[d] ?? 0 : 0;
    if (!d || m < f)
      return { rejected: !0, reason: `Insufficient quantity for ${c}: have ${m}, need ${f}` };
    const g = dd(a, { inventoryAdd: { [d]: -f } });
    return g.rejected ? g : {
      ...g,
      actionFacts: [{ summary: `消耗道具 ${d}×${f}`, tags: ["consume"] }]
    };
  }
  if (o === "use_artifact_charge") {
    const c = typeof i.artifactName == "string" ? i.artifactName.trim() : "", f = typeof i.cost == "number" && Number.isFinite(i.cost) ? Math.floor(i.cost) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "use_artifact_charge requires artifactName and positive cost" };
    const d = $t(a.artifactCodex, c, !1), m = d ? a.artifactCodex[d] : void 0;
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
        ...a,
        artifactCodex: { ...a.artifactCodex, [d]: g }
      },
      actionFacts: [
        {
          summary: `启动奇物「${d}」，充能 ${g.charges}/${g.maxCharges}`,
          tags: ["artifact"]
        }
      ]
    };
  }
  if (o === "craft_item") {
    const c = typeof i.materialKey == "string" ? i.materialKey.trim() : "", f = typeof i.materialQty == "number" && Number.isFinite(i.materialQty) ? Math.floor(i.materialQty) : 1, d = typeof i.outputItemName == "string" ? i.outputItemName.trim() : "", m = fd(i.quality) ? i.quality : "普通", g = typeof i.modifier == "number" && Number.isFinite(i.modifier) ? Math.round(i.modifier) : 0;
    if (!c || f <= 0 || !d)
      return { rejected: !0, reason: "craft_item requires materialKey, positive materialQty, and outputItemName" };
    const p = $t(a.inventory, c, !1), v = p ? a.inventory[p] ?? 0 : 0;
    if (!p || v < f)
      return { rejected: !0, reason: `Insufficient material ${c}: have ${v}, need ${f}` };
    const y = typeof i.explicitRoll == "number" && Number.isFinite(i.explicitRoll) && i.explicitRoll >= 1 && i.explicitRoll <= 20 ? Math.floor(i.explicitRoll) : s.rng.rollDice(1, 20)[0] ?? 10, b = hE(m, y, g, f), S = { ...a.inventory }, k = v - b.materialsConsumed;
    if (k <= 0 ? delete S[p] : S[p] = k, b.craftedQty > 0) {
      const U = $t(S, d, !0) ?? d;
      S[U] = (S[U] ?? 0) + b.craftedQty;
    }
    const _ = ad(
      a,
      S,
      { ...a.artifactCodex },
      a.equippedWeapon,
      a.equippedArmor,
      /* @__PURE__ */ new Set()
    );
    return {
      nextState: {
        ...a,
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
  return { rejected: !0, reason: `Unsupported items-economy action: ${o}` };
}
function AE(a, o, i) {
  if (o.type === "combat.level_up") {
    const s = typeof o.payload.gained == "number" && Number.isFinite(o.payload.gained) ? Math.max(0, Math.floor(o.payload.gained)) : 0, c = typeof o.payload.evenLevels == "number" && Number.isFinite(o.payload.evenLevels) ? Math.max(0, Math.floor(o.payload.evenLevels)) : 0;
    if (s <= 0 && c <= 0)
      return { nextState: a };
    const f = { ...a.inventory };
    if (s > 0 && a.config.levelUpSkillItem) {
      const d = a.config.levelUpSkillItem;
      f[d] = (f[d] ?? 0) + s;
    }
    if (c > 0 && a.config.levelUpStatItem) {
      const d = a.config.levelUpStatItem;
      f[d] = (f[d] ?? 0) + c;
    }
    return {
      nextState: {
        ...a,
        inventory: Ui(f, Ea)
      }
    };
  }
  return { nextState: a };
}
function TE(a) {
  const o = Object.entries(a.inventory).slice(0, 6).map(([s, c]) => `${s}×${c}`).join(","), i = Object.entries(a.artifactCodex).slice(0, 4).map(([s, c]) => `${s}(${c.charges}/${c.maxCharges})`).join(",");
  return [
    `武器:${a.equippedWeapon}`,
    `防具:${a.equippedArmor}`,
    ...o ? [`道具:${o}`] : ["道具:空"],
    ...i ? [`器物志:${i}`] : []
  ].join(" | ");
}
function NE() {
  return {
    id: Ko,
    version: oE,
    schemaVersion: rE,
    manifest: sE,
    gmPrompt: fE,
    initialState: gy,
    migrate: (a) => SE(a),
    extractionSpec: {
      promptHint: dE,
      collectionCaps: {
        inventory: Ea,
        artifactCodex: Qo
      },
      validate: bE
    },
    reduce: _E,
    reduceV2: dd,
    handleAction: CE,
    handleEvent: AE,
    buildCodexEntries: uE,
    buildDeclarativePanel: cE,
    formatSummary: TE
  };
}
const Ri = "atlas", ME = "1.0.0", kE = 1, DE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, md = 64, gd = 128, hd = 48, zl = 6, vd = 32, hy = 8, ap = 1200, wl = 240, OE = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], lp = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function pd(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function zn(a, o) {
  return typeof a == "string" && a.length <= o;
}
function wE(a) {
  return typeof a == "string" && OE.includes(a);
}
function yd(a) {
  return a === "normal" || a === "danger";
}
function RE(a) {
  if (!pd(a) || a.name !== void 0 && !zn(a.name, wl) || a.dossier !== void 0 && !zn(a.dossier, ap) || a.rawCard !== void 0 && !zn(a.rawCard, ap) || a.locked !== void 0 && typeof a.locked != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > wl)
        return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > hy * 2)
        return !1;
      for (const o of a.keywords)
        if (!zn(o, 64))
          return !1;
    } else
      return !1;
  return typeof a.name == "string" && a.name.trim().length > 0 || typeof a.rawCard == "string" && a.rawCard.trim().length > 0;
}
function jE(a) {
  return !(!pd(a) || !zn(a.name, wl) || a.name.trim().length === 0 || !zn(a.text, wl) || a.text.trim().length === 0 || a.time !== void 0 && !zn(a.time, 64));
}
function zE(a) {
  if (!pd(a))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (a.location !== void 0 && !zn(a.location, wl))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (a.locationSummary !== void 0 && !zn(a.locationSummary, wl))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (a.time !== void 0 && !zn(a.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (a.inCombat !== void 0 && typeof a.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (a.danger !== void 0 && !yd(a.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (a.connectedFrom !== void 0 && !zn(a.connectedFrom, wl))
    return { ok: !1, reason: "atlas.connectedFrom must be a bounded string." };
  let o;
  if (a.characters !== void 0) {
    if (!Array.isArray(a.characters) || a.characters.length > 16)
      return { ok: !1, reason: "atlas.characters must be an array of <= 16 items." };
    o = [];
    for (const s of a.characters) {
      if (!RE(s))
        return { ok: !1, reason: "atlas.characters contains an invalid character entry." };
      o.push(s);
    }
  }
  let i;
  if (a.loreEvents !== void 0) {
    if (!Array.isArray(a.loreEvents) || a.loreEvents.length > 16)
      return { ok: !1, reason: "atlas.loreEvents must be an array of <= 16 items." };
    i = [];
    for (const s of a.loreEvents) {
      if (!jE(s))
        return { ok: !1, reason: "atlas.loreEvents contains an invalid lore entry." };
      i.push(s);
    }
  }
  return {
    ok: !0,
    value: {
      ...a.location !== void 0 ? { location: a.location } : {},
      ...a.locationSummary !== void 0 ? { locationSummary: a.locationSummary } : {},
      ...a.time !== void 0 ? { time: a.time } : {},
      ...a.inCombat !== void 0 ? { inCombat: a.inCombat } : {},
      ...a.danger !== void 0 ? { danger: a.danger } : {},
      ...a.connectedFrom !== void 0 ? { connectedFrom: a.connectedFrom } : {},
      ...o !== void 0 ? { characters: o } : {},
      ...i !== void 0 ? { loreEvents: i } : {}
    }
  };
}
const $E = /* @__PURE__ */ new Set([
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
]), ip = /* @__PURE__ */ new Set([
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
function vy(a) {
  let o = 2166136261;
  for (let i = 0; i < a.length; i++)
    o ^= a.charCodeAt(i), o = Math.imul(o, 16777619);
  return (o >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function tl(a) {
  const o = a.trim(), i = o.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = i ? (i[1] ?? i[2] ?? "").trim() : "", c = i ? o.slice(i[0].length) : o, f = c.replace(/(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: o, quality: s, core: f || c.trim() };
}
function UE(a) {
  return a.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function py(a) {
  const o = a.trim();
  return /地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(o) ? "metro" : /城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(o) ? "castle" : /森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(o) ? "forest" : /港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(o) ? "port" : /遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(o) ? "ruin" : /雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(o) ? "mountain" : /据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(o) ? "town" : "landmark";
}
const Rs = [
  [1, 0],
  [0, -1],
  [-1, 0],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1]
];
function LE(a, o, i) {
  const s = a ? Math.round(a.x) : 0, c = a ? Math.round(a.y) : 0, f = new Set(
    Object.values(i).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`)
  );
  if (!a && !f.has("0,0"))
    return { x: 0, y: 0 };
  const d = o ? parseInt(vy(o), 36) % Rs.length : 0, m = d > 0 ? [...Rs.slice(d), ...Rs.slice(0, d)] : Rs;
  for (const [g, p] of m) {
    const v = s + g, y = c + p;
    if (!f.has(`${v},${y}`))
      return { x: v, y };
  }
  for (let g = 2; g <= 64; g++) {
    for (const [p, v] of m) {
      const y = s + p * g, b = c + v * g;
      if (!f.has(`${y},${b}`))
        return { x: y, y: b };
    }
    for (let p = -g + 1; p <= g - 1; p++) {
      if (p === 0) continue;
      const v = [
        [s + g, c + p],
        [s - g, c + p],
        [s + p, c - g],
        [s + p, c + g]
      ];
      for (const [y, b] of v)
        if (!f.has(`${y},${b}`))
          return { x: y, y: b };
    }
  }
  return { x: s + 65, y: c };
}
function BE(a) {
  const o = a.trim();
  if (!o) return [];
  const i = /* @__PURE__ */ new Set(), s = o.split(/[·•]+/).map((f) => f.trim()).filter(Boolean), c = s.length >= 2 ? s.slice(1).join("·") : o;
  (s.length >= 2 || o.length >= 2 && !ip.has(o)) && i.add(o);
  for (const f of c.split(/[·•\-/\\|\s、，,：:]+/).map((d) => d.trim()).filter(Boolean))
    f.length >= 2 && !ip.has(f) && i.add(f);
  return i.size === 0 && (o.length >= 3 || s.length >= 2) && i.add(o), [...i];
}
function nu(a, o) {
  const i = [], s = /* @__PURE__ */ new Set(), c = tl(o).core, f = (m, g = !1) => {
    const p = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    p && (!g && (p.length < 2 || $E.has(p)) || s.has(p) || (s.add(p), i.push(p)));
  };
  c.length >= 2 && f(c, !0);
  const d = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const m of d)
    f(m, !1);
  return i.length === 0 && c.length > 0 && f(c, !0), i.slice(0, hy);
}
function HE(a, o = "") {
  const i = a.split(/\r?\n/).map((d) => UE(d.trim())).filter(Boolean);
  let s = "", c = "";
  for (const d of i) {
    if (!s) {
      const g = d.match(/^目标[:：]\s*(.+)$/);
      if (g && g[1]) {
        const p = g[1].replace(/\*\*|__|`/g, "").trim(), v = p.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
        v ? s = v : s = [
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
  const f = tl(s || o).core || s || o || `角色_${vy(a)}`;
  return {
    name: f,
    keywords: nu(c, f),
    dossier: i.join(`
`)
  };
}
function Li(a, o, i = zl) {
  const s = a ? [...a] : [];
  for (const c of o ?? []) {
    const f = c.text.trim();
    if (!f) continue;
    const d = c.time.trim() || "近期";
    s.some((m) => m.time === d && m.text === f) || s.push({ time: d, text: f });
  }
  return s.length > i ? s.slice(-i) : s;
}
function Vs(a, o, i = !0) {
  const s = o.trim(), c = tl(s).core;
  if (!c) return null;
  if (Object.prototype.hasOwnProperty.call(a, s)) return s;
  const f = Object.keys(a), d = f.find((m) => tl(m).core === c);
  if (d) return d;
  if (i && c.length >= 2) {
    const m = f.filter((g) => {
      const p = tl(g).core;
      return p.length >= 2 && (p.includes(c) || c.includes(p));
    });
    if (m.length === 1 && m[0] !== void 0)
      return m[0];
  }
  return null;
}
function qE(a, o) {
  const i = [];
  for (const s of Object.values(a.nodes)) {
    const c = BE(s.name);
    if (c.length === 0)
      continue;
    const f = s.summary ? ` ${s.summary}` : " 已探索地标", d = s.danger === "danger" ? " [曾发生交锋]" : "";
    i.push({
      id: `${Ri}:loc:${s.name}`,
      pluginId: Ri,
      scope: "global",
      keys: c,
      priority: 50,
      content: `[LOC_DOSSIER // ${s.name}]${f}${d}`,
      tags: ["atlas", "location", s.biome, s.danger]
    });
  }
  for (const s of Object.values(a.roster)) {
    const c = nu(s.keywords, s.name);
    if (c.length === 0)
      continue;
    const f = s.chronicle.length > 0 ? `
【近期经历】
${s.chronicle.map((d) => `- [${d.time || "近期"}] ${d.text}`).join(`
`)}` : "";
    i.push({
      id: `${Ri}:char:${s.name}`,
      pluginId: Ri,
      scope: "global",
      keys: c,
      priority: 52,
      content: `[CHAR_DOSSIER // ${s.name}]
${s.dossier}${f}`,
      tags: ["atlas", "character"]
    });
  }
  return i;
}
function IE(a, o) {
  const i = Object.values(a.nodes), s = Object.values(a.roster), c = Object.keys(a.pendingLore).length, f = a.currentLocation ? a.nodes[a.currentLocation] : void 0, d = f ? lp[f.biome].label : "未记录", m = i.slice(0, 12).map((p) => ({
    id: p.name,
    label: `${p.name === a.currentLocation ? "★ " : ""}${p.name}`,
    detail: `${lp[p.biome].label}${p.danger === "danger" ? " · ⚠曾交锋" : ""}${p.summary ? ` · ${p.summary.slice(0, 32)}` : ""}`,
    action: {
      label: p.name === a.currentLocation ? "当前" : "前往",
      actionType: "travel_to",
      params: { location: p.name },
      disabled: p.name === a.currentLocation,
      tone: p.name === a.currentLocation ? "default" : "primary"
    }
  })), g = s.slice(0, 12).map((p) => ({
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
    pluginId: Ri,
    title: "🗺️ 地图与角色志",
    subtitle: a.currentLocation ? `当前位置：${a.currentLocation}（${d}）` : "尚未记录已探索地标",
    order: 40,
    badge: `${i.length} 地标 · ${s.length} 角色`,
    sections: [
      {
        id: "overview",
        title: "探索概况",
        widgets: [
          {
            kind: "key_value",
            label: "当前位置",
            value: a.currentLocation || "尚未记录"
          },
          {
            kind: "key_value",
            label: "已探索地标 / 连线",
            value: `${i.length} 节点 / ${a.edges.length} 路径`
          },
          {
            kind: "key_value",
            label: "角色志 / 待合并经历",
            value: `${s.length} 角色 / ${c} 暂存队列`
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
const VE = [
  "【地图与角色志规范】",
  "- 地点命名采用「大区域·具体场所」（如「灰烬港·锈锚酒馆」），避免仅写泛词（如「大厅」「森林」）。",
  "- 重要人物首次正式登场或身份蜕变时，使用 <character> 块记录「目标」「触发词」与核心微雕设定。",
  "- 角色关键经历与阵营变化在剧情中自然呈现，由副通道沉淀入编年史。"
].join(`
`), GE = [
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
function ba(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function au(a) {
  const o = a.trim();
  return o.length === 0 || o === "无" || o === "未知";
}
function yy(a, o, i) {
  return a.some(
    (s) => s.from === o && s.to === i || s.from === i && s.to === o
  );
}
function by(a) {
  var i;
  const o = Object.values(a);
  return o.length === 0 ? "" : (o.sort((s, c) => c.visitCount !== s.visitCount ? c.visitCount - s.visitCount : s.name < c.name ? -1 : s.name > c.name ? 1 : 0), ((i = o[0]) == null ? void 0 : i.name) ?? "");
}
function bd(a, o, i) {
  var b, S;
  const s = o.trim();
  if (au(s))
    return { state: a, locationChanged: !1 };
  const c = ((b = i.time) == null ? void 0 : b.trim()) || "未知", f = ((S = i.summary) == null ? void 0 : S.trim()) ?? "", d = i.inCombat === !0 || i.danger === "danger", m = { ...a.nodes };
  let g = [...a.edges];
  const p = i.connectedFrom && m[i.connectedFrom.trim()] ? i.connectedFrom.trim() : a.currentLocation && m[a.currentLocation] ? a.currentLocation : null, v = m[s];
  if (v)
    m[s] = {
      ...v,
      danger: d ? "danger" : i.danger ?? v.danger,
      summary: f.length > 0 ? f : v.summary,
      lastTime: c !== "未知" ? c : v.lastTime,
      visitCount: v.visitCount + 1
    };
  else {
    if (Object.keys(m).length >= md)
      return { state: a, locationChanged: !1 };
    const k = p ? m[p] ?? null : null, _ = LE(k, s, m);
    m[s] = {
      name: s,
      x: _.x,
      y: _.y,
      biome: py(s),
      danger: d ? "danger" : "normal",
      summary: f,
      firstTime: c,
      lastTime: c,
      visitCount: 1,
      locked: !1
    };
  }
  p && p !== s && m[p] && g.length < gd && !yy(g, p, s) && (g = [...g, { from: p, to: s }]);
  const y = a.currentLocation !== s;
  return {
    state: {
      ...a,
      currentLocation: s,
      nodes: m,
      edges: g
    },
    locationChanged: y
  };
}
function xy(a, o) {
  const i = typeof o.rawCard == "string" && o.rawCard.trim().length > 0 ? HE(o.rawCard, o.name ?? "") : null, s = (o.name ?? (i == null ? void 0 : i.name) ?? "").trim();
  if (!s)
    return { state: a, charName: null };
  const c = tl(s).core || s, d = Vs(a.roster, s, !1) ?? c, m = a.roster[d];
  if (!m && Object.keys(a.roster).length >= hd)
    return { state: a, charName: null };
  const g = nu(
    o.keywords ?? (i == null ? void 0 : i.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    d
  ), p = (o.dossier ?? (i == null ? void 0 : i.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), v = typeof o.locked == "boolean" ? o.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...a.pendingLore
  };
  let b = [];
  const S = Object.keys(a.roster).filter((U) => U !== d).map((U) => tl(U).core);
  for (const U of Object.keys(y)) {
    const J = U === c || U === d, C = !J && c.length >= 2 && U.length >= 2 && (c.includes(U) || U.includes(c)) && !S.some(
      (A) => A.length > 0 && (A === U || A.includes(U) || U.includes(A))
    );
    (J || C) && (b = Li(
      b,
      y[U],
      zl
    ), delete y[U]);
  }
  const k = Li(
    m == null ? void 0 : m.chronicle,
    b,
    zl
  ), _ = {
    ...a.roster,
    [d]: {
      name: d,
      keywords: g,
      dossier: p,
      chronicle: k,
      locked: v
    }
  };
  return {
    state: {
      ...a,
      roster: _,
      pendingLore: y
    },
    charName: d
  };
}
function xd(a, o) {
  var m;
  const i = o.text.trim(), s = tl(o.name).core;
  if (!s || !i)
    return a;
  const c = ((m = o.time) == null ? void 0 : m.trim()) || "近期", f = Vs(a.roster, o.name, !0);
  if (f) {
    const g = a.roster[f];
    if (!g) return a;
    const p = Li(
      g.chronicle,
      [{ time: c, text: i }],
      zl
    );
    return {
      ...a,
      roster: {
        ...a.roster,
        [f]: {
          ...g,
          chronicle: p
        }
      }
    };
  }
  const d = {
    ...a.pendingLore
  };
  return !Object.prototype.hasOwnProperty.call(d, s) && Object.keys(d).length >= vd ? a : (d[s] = Li(
    d[s],
    [{ time: c, text: i }],
    zl
  ), {
    ...a,
    pendingLore: d
  });
}
function Sy() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function YE(a) {
  if (!ba(a))
    return Sy();
  const o = {};
  if (ba(a.nodes))
    for (const [m, g] of Object.entries(a.nodes).slice(0, md)) {
      if (!ba(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const v = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      o[p] = {
        name: p,
        x: v,
        y,
        biome: wE(g.biome) ? g.biome : py(p),
        danger: yd(g.danger) ? g.danger : "normal",
        summary: typeof g.summary == "string" ? g.summary : "",
        firstTime: typeof g.firstTime == "string" ? g.firstTime : "未知",
        lastTime: typeof g.lastTime == "string" ? g.lastTime : "未知",
        visitCount: typeof g.visitCount == "number" && Number.isFinite(g.visitCount) && g.visitCount >= 1 ? Math.floor(g.visitCount) : 1,
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const i = [];
  if (Array.isArray(a.edges))
    for (const m of a.edges) {
      if (i.length >= gd) break;
      if (!ba(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", p = typeof m.to == "string" ? m.to.trim() : "";
      !g || !p || g === p || !o[g] || !o[p] || yy(i, g, p) || i.push({ from: g, to: p });
    }
  const s = {};
  if (ba(a.roster))
    for (const [m, g] of Object.entries(a.roster).slice(0, hd)) {
      if (!ba(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const v = Array.isArray(g.keywords) ? g.keywords.filter((b) => typeof b == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(ba).map((b) => ({
        time: typeof b.time == "string" ? b.time : "近期",
        text: typeof b.text == "string" ? b.text : ""
      })).filter((b) => b.text.trim().length > 0) : [];
      s[p] = {
        name: p,
        keywords: nu(v, p),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: Li([], y, zl),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const c = {};
  if (ba(a.pendingLore))
    for (const [m, g] of Object.entries(a.pendingLore).slice(
      0,
      vd
    )) {
      if (!Array.isArray(g)) continue;
      const p = g.filter(ba).map((v) => ({
        time: typeof v.time == "string" ? v.time : "近期",
        text: typeof v.text == "string" ? v.text : ""
      })).filter((v) => v.text.trim().length > 0);
      p.length > 0 && (c[m] = Li([], p, zl));
    }
  const f = typeof a.currentLocation == "string" ? a.currentLocation.trim() : "";
  return {
    currentLocation: f && o[f] ? f : by(o),
    nodes: o,
    edges: i,
    roster: s,
    pendingLore: c
  };
}
function Ey(a, o) {
  let i = a;
  if (typeof o.location == "string" && !au(o.location))
    i = bd(i, o.location, {
      ...o.locationSummary !== void 0 ? { summary: o.locationSummary } : {},
      ...o.time !== void 0 ? { time: o.time } : {},
      ...o.inCombat !== void 0 ? { inCombat: o.inCombat } : {},
      ...o.danger !== void 0 ? { danger: o.danger } : {},
      ...o.connectedFrom !== void 0 ? { connectedFrom: o.connectedFrom } : {}
    }).state;
  else if ((o.inCombat === !0 || o.danger === "danger") && i.currentLocation && i.nodes[i.currentLocation]) {
    const s = i.nodes[i.currentLocation];
    s && s.danger !== "danger" && (i = {
      ...i,
      nodes: {
        ...i.nodes,
        [s.name]: { ...s, danger: "danger" }
      }
    });
  }
  if (o.characters)
    for (const s of o.characters)
      i = xy(i, s).state;
  if (o.loreEvents)
    for (const s of o.loreEvents)
      i = xd(i, s);
  return i;
}
function XE(a, o, i) {
  const s = Ey(a, o), c = [];
  return s.currentLocation && s.currentLocation !== a.currentLocation && c.push({
    type: "atlas.location.changed",
    payload: {
      from: a.currentLocation,
      to: s.currentLocation
    }
  }), {
    nextState: s,
    ...c.length > 0 ? { events: c } : {}
  };
}
function PE(a, o, i, s) {
  switch (o) {
    case "travel_to":
    case "select_location": {
      const c = typeof i.location == "string" ? i.location.trim() : "";
      if (au(c))
        return { rejected: !0, reason: "地点名称不能为空或无效。" };
      const f = typeof i.summary == "string" ? i.summary : void 0, d = typeof i.time == "string" ? i.time : void 0, m = yd(i.danger) ? i.danger : void 0, g = typeof i.connectedFrom == "string" ? i.connectedFrom : void 0, { state: p, locationChanged: v } = bd(a, c, {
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
          payload: { from: a.currentLocation, to: c }
        }
      ] : [];
      return {
        nextState: p,
        actionFacts: y,
        ...b.length > 0 ? { events: b } : {}
      };
    }
    case "remove_location": {
      const c = typeof i.location == "string" ? i.location.trim() : "", f = a.nodes[c];
      if (!f)
        return { rejected: !0, reason: `地标「${c}」不存在。` };
      if (f.locked)
        return { rejected: !0, reason: `地标「${c}」已锁定，请先解锁再移除。` };
      const d = { ...a.nodes };
      delete d[c];
      const m = a.edges.filter(
        (p) => p.from !== c && p.to !== c
      ), g = a.currentLocation === c ? by(d) : a.currentLocation;
      return {
        nextState: {
          ...a,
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
      const c = typeof i.location == "string" ? i.location.trim() : "", f = a.nodes[c];
      if (!f)
        return { rejected: !0, reason: `地标「${c}」不存在。` };
      const d = !f.locked;
      return {
        nextState: {
          ...a,
          nodes: {
            ...a.nodes,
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
      const c = typeof i.rawCard == "string" ? i.rawCard : void 0, f = typeof i.name == "string" ? i.name : void 0, d = typeof i.dossier == "string" ? i.dossier : void 0, m = typeof i.locked == "boolean" ? i.locked : void 0, g = Array.isArray(i.keywords) ? i.keywords.filter((y) => typeof y == "string") : typeof i.keywords == "string" ? i.keywords : void 0, { state: p, charName: v } = xy(a, {
        ...c !== void 0 ? { rawCard: c } : {},
        ...f !== void 0 ? { name: f } : {},
        ...d !== void 0 ? { dossier: d } : {},
        ...m !== void 0 ? { locked: m } : {},
        ...g !== void 0 ? { keywords: g } : {}
      });
      return v ? {
        nextState: p,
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
      const c = typeof i.name == "string" ? i.name.trim() : "", f = typeof i.text == "string" ? i.text.trim() : "", d = typeof i.time == "string" ? i.time.trim() : void 0;
      return !c || !f ? { rejected: !0, reason: "追加角色经历需要有效的角色名与内容。" } : {
        nextState: xd(a, {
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
      const c = typeof i.name == "string" ? i.name.trim() : "", f = Vs(a.roster, c, !1);
      if (!f || !a.roster[f])
        return { rejected: !0, reason: `角色「${c}」不在角色志中。` };
      const d = a.roster[f], m = !d.locked;
      return {
        nextState: {
          ...a,
          roster: {
            ...a.roster,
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
      const c = typeof i.name == "string" ? i.name.trim() : "", f = Vs(a.roster, c, !1);
      if (!f || !a.roster[f])
        return { rejected: !0, reason: `角色「${c}」不在角色志中。` };
      if (a.roster[f].locked)
        return { rejected: !0, reason: `角色「${f}」已设为永久保留，请先取消保留。` };
      const d = { ...a.roster };
      return delete d[f], {
        nextState: {
          ...a,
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
      return { rejected: !0, reason: `未知的 atlas 动作类型: ${o}` };
  }
}
function KE(a, o, i) {
  if (o.type === "mvu.location.changed" || o.type === "atlas.record_location") {
    const s = typeof o.payload.location == "string" ? o.payload.location : typeof o.payload.to == "string" ? o.payload.to : "";
    if (au(s))
      return { nextState: a };
    const c = typeof o.payload.summary == "string" ? o.payload.summary : void 0, f = typeof o.payload.time == "string" ? o.payload.time : void 0, d = o.payload.inCombat === !0, { state: m } = bd(a, s, {
      ...c !== void 0 ? { summary: c } : {},
      ...f !== void 0 ? { time: f } : {},
      ...d ? { inCombat: !0 } : {}
    });
    return { nextState: m };
  }
  if (o.type === "combat.started" || o.type === "combat.closed" || o.type === "damage_taken") {
    const s = a.currentLocation ? a.nodes[a.currentLocation] : void 0;
    return !s || s.danger === "danger" ? { nextState: a } : {
      nextState: {
        ...a,
        nodes: {
          ...a.nodes,
          [s.name]: { ...s, danger: "danger" }
        }
      }
    };
  }
  if (o.type === "mvu.lore.emitted" || o.type === "atlas.append_lore") {
    const s = typeof o.payload.name == "string" ? o.payload.name : "", c = typeof o.payload.text == "string" ? o.payload.text : "", f = typeof o.payload.time == "string" ? o.payload.time : void 0;
    return !s.trim() || !c.trim() ? { nextState: a } : {
      nextState: xd(a, {
        name: s,
        text: c,
        ...f !== void 0 ? { time: f } : {}
      })
    };
  }
  return { nextState: a };
}
function QE(a) {
  const o = Object.keys(a.nodes).length, i = Object.keys(a.roster).length, s = a.currentLocation || "未记录", c = a.currentLocation ? a.nodes[a.currentLocation] : void 0, f = (c == null ? void 0 : c.danger) === "danger" ? "(交锋区)" : "";
  return `位置:${s}${f} | 已探:${o}点/${a.edges.length}路 | 角色志:${i}人`;
}
function ZE() {
  return {
    id: Ri,
    version: ME,
    schemaVersion: kE,
    manifest: DE,
    gmPrompt: VE,
    initialState: Sy,
    migrate: (a) => YE(a),
    extractionSpec: {
      promptHint: GE,
      collectionCaps: {
        nodes: md,
        edges: gd,
        roster: hd,
        pendingLore: vd
      },
      validate: zE
    },
    reduce: Ey,
    reduceV2: XE,
    handleAction: PE,
    handleEvent: KE,
    buildCodexEntries: qE,
    buildDeclarativePanel: IE,
    formatSummary: QE
  };
}
const ji = "memory-codex", FE = "1.0.0", JE = 1, WE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description: "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。"
};
function e_(a, o) {
  return a.realmId ? o !== null && a.realmId === o : !0;
}
function t_(a, o) {
  var m;
  const i = ((m = o.activeRealm) == null ? void 0 : m.realmId) ?? null, s = a.records.filter(
    (g) => e_(g, i)
  );
  if (s.length === 0)
    return [];
  const c = [], f = s.slice(-a.recentWindow), d = new Set(f.map((g) => g.id));
  if (f.length > 0) {
    const g = f.map(
      (p) => `- [${p.time}] ${p.title}：${p.summary}`
    );
    c.push({
      id: `${ji}:recent-window`,
      pluginId: ji,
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
  for (const g of s)
    d.has(g.id) && !g.pinned || c.push({
      id: `${ji}:rec:${g.id}`,
      pluginId: ji,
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
const Bi = 80, _y = 8, Sd = 4, Zo = 1, Fo = 10, Ed = 80, _d = 360;
function Cy(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function er(a) {
  return a === 1 || a === 2 || a === 3;
}
function lu(a) {
  return Number.isFinite(a) ? Math.max(
    Zo,
    Math.min(Fo, Math.floor(a))
  ) : Sd;
}
function ld(a, o) {
  const i = [], s = /* @__PURE__ */ new Set(), c = (d) => {
    const m = d.trim();
    m.length < 2 || m.length > 48 || s.has(m) || (s.add(m), i.push(m));
  }, f = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const d of f)
    c(d);
  return i.length === 0 && c(o), i.slice(0, _y);
}
function n_(a) {
  if (!Cy(a) || typeof a.title != "string" || a.title.trim().length === 0 || a.title.length > Ed || typeof a.summary != "string" || a.summary.trim().length === 0 || a.summary.length > _d || a.id !== void 0 && (typeof a.id != "string" || a.id.trim().length === 0 || a.id.length > 64) || a.importance !== void 0 && !er(a.importance) || a.pinned !== void 0 && typeof a.pinned != "boolean" || a.time !== void 0 && (typeof a.time != "string" || a.time.length > 64) || a.realmScoped !== void 0 && typeof a.realmScoped != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > 240) return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > _y * 2) return !1;
      for (const o of a.keywords)
        if (typeof o != "string" || o.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function a_(a) {
  if (!Cy(a))
    return { ok: !1, reason: "memory-codex delta must be a plain object." };
  let o;
  if (a.entries !== void 0) {
    if (!Array.isArray(a.entries) || a.entries.length > 12)
      return { ok: !1, reason: "memory-codex.entries must be an array of <= 12 items." };
    o = [];
    for (const s of a.entries) {
      if (!n_(s))
        return { ok: !1, reason: "memory-codex.entries contains an invalid entry." };
      o.push(s);
    }
  }
  let i;
  if (a.recentWindow !== void 0) {
    if (typeof a.recentWindow != "number" || !Number.isFinite(a.recentWindow) || a.recentWindow < Zo || a.recentWindow > Fo)
      return {
        ok: !1,
        reason: `memory-codex.recentWindow must be between ${Zo} and ${Fo}.`
      };
    i = Math.floor(a.recentWindow);
  }
  return {
    ok: !0,
    value: {
      ...o !== void 0 ? { entries: o } : {},
      ...i !== void 0 ? { recentWindow: i } : {}
    }
  };
}
function l_(a, o) {
  const i = a.records.filter((c) => c.pinned).length, s = [...a.records].reverse().slice(0, 12).map((c) => ({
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
    pluginId: ji,
    title: "🧠 剧情记忆库",
    subtitle: `已沉淀 ${a.records.length}/${Bi} 条 · 置顶 ${i} 条`,
    order: 50,
    badge: `窗口 ${a.recentWindow}`,
    sections: [
      {
        id: "stats",
        title: "记忆概览",
        widgets: [
          {
            kind: "stat_bar",
            label: "记忆容量",
            value: a.records.length,
            max: Bi,
            unit: "条"
          },
          {
            kind: "key_value",
            label: "最近常驻窗口 / 置顶数",
            value: `${a.recentWindow} 条 / ${i} 置顶`
          },
          {
            kind: "action_row",
            actions: [
              {
                label: "窗口 -1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.max(Zo, a.recentWindow - 1) },
                disabled: a.recentWindow <= Zo
              },
              {
                label: "窗口 +1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.min(Fo, a.recentWindow + 1) },
                disabled: a.recentWindow >= Fo,
                tone: "primary"
              }
            ]
          }
        ]
      },
      ...s.length > 0 ? [
        {
          id: "entries",
          title: "近期沉淀记录",
          widgets: [{ kind: "item_list", items: s }]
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
const i_ = [
  "【剧情记忆与连续性规范】",
  "- 引用已召回的 [RECENT_MEMORY] 与 [MEMORY // ...] 关键事实，保持承诺、因果与伏笔前后一致。",
  "- 无需在正文输出记忆归档标签，关键事件摘要由副通道自动沉淀。"
].join(`
`), o_ = [
  "memory-codex 插件增量 JSON 字段：",
  "- entries?: Array<{ title: string; summary: string; keywords?: string[]; importance?: 1 | 2 | 3; pinned?: boolean; time?: string; realmScoped?: boolean }>",
  "- recentWindow?: number（最近常驻召回窗口 1..10）"
].join(`
`);
function op(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Ay(a) {
  if (a.length <= Bi)
    return a;
  const o = [...a];
  for (; o.length > Bi; ) {
    let i = -1, s = 4;
    for (let c = 0; c < o.length; c++) {
      const f = o[c];
      if (!(!f || f.pinned) && f.importance < s && (s = f.importance, i = c, s === 1))
        break;
    }
    i < 0 && (i = 0), o.splice(i, 1);
  }
  return o;
}
function Jo(a, o, i, s) {
  var k, _;
  const c = o.title.trim().slice(0, Ed), f = o.summary.trim().slice(0, _d);
  if (!c || !f)
    return { state: a, record: null };
  const d = ((k = o.time) == null ? void 0 : k.trim()) || `T${i}`, m = er(o.importance) ? o.importance : 2, g = o.pinned === !0, p = ld(o.keywords, c), v = o.realmScoped === !0 && s ? s : void 0, y = a.records.findIndex(
    (U) => o.id !== void 0 && U.id === o.id || U.title === c && U.summary === f
  );
  if (y >= 0) {
    const U = a.records[y];
    if (!U) return { state: a, record: null };
    const J = {
      ...U,
      time: d,
      keywords: o.keywords !== void 0 ? ld(o.keywords, c) : U.keywords,
      importance: o.importance !== void 0 ? o.importance : U.importance,
      pinned: o.pinned !== void 0 ? o.pinned : U.pinned
    }, C = [...a.records];
    return C[y] = J, {
      state: { ...a, records: C },
      record: J
    };
  }
  const S = {
    id: ((_ = o.id) == null ? void 0 : _.trim()) || `mem_${a.nextSeq}`,
    turn: i,
    time: d,
    title: c,
    summary: f,
    keywords: p,
    importance: m,
    pinned: g,
    ...v !== void 0 ? { realmId: v } : {}
  };
  return {
    state: {
      ...a,
      nextSeq: a.nextSeq + 1,
      records: Ay([...a.records, S])
    },
    record: S
  };
}
function Ty() {
  return {
    records: [],
    recentWindow: Sd,
    nextSeq: 1
  };
}
function r_(a) {
  if (!op(a))
    return Ty();
  const o = [];
  if (Array.isArray(a.records)) {
    let c = 1;
    for (const f of a.records) {
      if (!op(f)) continue;
      const d = typeof f.title == "string" ? f.title.trim().slice(0, Ed) : "", m = typeof f.summary == "string" ? f.summary.trim().slice(0, _d) : "";
      if (!d || !m) continue;
      const g = typeof f.id == "string" && f.id.trim().length > 0 ? f.id.trim() : `mem_${c++}`, p = typeof f.turn == "number" && Number.isFinite(f.turn) && f.turn >= 0 ? Math.floor(f.turn) : 0, v = Array.isArray(f.keywords) ? f.keywords.filter((b) => typeof b == "string") : void 0, y = typeof f.realmId == "string" && f.realmId.trim().length > 0 ? f.realmId.trim() : void 0;
      o.push({
        id: g,
        turn: p,
        time: typeof f.time == "string" ? f.time : `T${p}`,
        title: d,
        summary: m,
        keywords: ld(v, d),
        importance: er(f.importance) ? f.importance : 2,
        pinned: f.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const i = typeof a.recentWindow == "number" ? lu(a.recentWindow) : Sd, s = typeof a.nextSeq == "number" && Number.isFinite(a.nextSeq) && a.nextSeq > o.length ? Math.floor(a.nextSeq) : o.length + 1;
  return {
    records: Ay(o),
    recentWindow: i,
    nextSeq: s
  };
}
function s_(a, o) {
  let i = a;
  if (typeof o.recentWindow == "number" && (i = {
    ...i,
    recentWindow: lu(o.recentWindow)
  }), o.entries)
    for (const s of o.entries)
      i = Jo(i, s, i.nextSeq, null).state;
  return i;
}
function u_(a, o, i) {
  var c;
  let s = a;
  if (typeof o.recentWindow == "number" && (s = {
    ...s,
    recentWindow: lu(o.recentWindow)
  }), o.entries) {
    const f = ((c = i.activeRealm) == null ? void 0 : c.realmId) ?? null;
    for (const d of o.entries)
      s = Jo(
        s,
        d,
        i.logicalClock.turn,
        f
      ).state;
  }
  return { nextState: s };
}
function c_(a, o, i, s) {
  var c;
  switch (o) {
    case "add_memory": {
      const f = typeof i.title == "string" ? i.title.trim() : "", d = typeof i.summary == "string" ? i.summary.trim() : "";
      if (!f || !d)
        return { rejected: !0, reason: "新增记忆需要有效的标题与摘要。" };
      const m = Array.isArray(i.keywords) ? i.keywords.filter((k) => typeof k == "string") : typeof i.keywords == "string" ? i.keywords : void 0, g = er(i.importance) ? i.importance : 2, p = i.pinned === !0, v = typeof i.time == "string" ? i.time : void 0, y = i.realmScoped === !0, { state: b, record: S } = Jo(
        a,
        {
          title: f,
          summary: d,
          importance: g,
          pinned: p,
          realmScoped: y,
          ...m !== void 0 ? { keywords: m } : {},
          ...v !== void 0 ? { time: v } : {}
        },
        s.logicalClock.turn,
        ((c = s.activeRealm) == null ? void 0 : c.realmId) ?? null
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
      const f = typeof i.id == "string" ? i.id.trim() : "", d = a.records.findIndex((v) => v.id === f);
      if (d < 0)
        return { rejected: !0, reason: `未找到记忆条目: ${f}` };
      const m = a.records[d];
      if (!m)
        return { rejected: !0, reason: `未找到记忆条目: ${f}` };
      const g = !m.pinned, p = [...a.records];
      return p[d] = { ...m, pinned: g }, {
        nextState: { ...a, records: p },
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
      const f = typeof i.id == "string" ? i.id.trim() : "", d = a.records.find((m) => m.id === f);
      return d ? d.pinned ? { rejected: !0, reason: `记忆「${d.title}」已置顶，请先取消置顶再删除。` } : {
        nextState: {
          ...a,
          records: a.records.filter((m) => m.id !== f)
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
      const f = i.recentWindow;
      if (typeof f != "number" || !Number.isFinite(f))
        return { rejected: !0, reason: "最近窗口大小必须为有限数字。" };
      const d = lu(f);
      return {
        nextState: { ...a, recentWindow: d },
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
      return { rejected: !0, reason: `未知的 memory-codex 动作类型: ${o}` };
  }
}
function f_(a, o, i) {
  var s, c;
  if (o.type === "memory.record") {
    const f = typeof o.payload.title == "string" ? o.payload.title.trim() : "", d = typeof o.payload.summary == "string" ? o.payload.summary.trim() : "";
    if (!f || !d)
      return { nextState: a };
    const m = Array.isArray(o.payload.keywords) ? o.payload.keywords.filter((b) => typeof b == "string") : typeof o.payload.keywords == "string" ? o.payload.keywords : void 0, g = er(o.payload.importance) ? o.payload.importance : 2, p = o.payload.pinned === !0, v = o.payload.realmScoped === !0, { state: y } = Jo(
      a,
      {
        title: f,
        summary: d,
        importance: g,
        pinned: p,
        realmScoped: v,
        ...m !== void 0 ? { keywords: m } : {}
      },
      i.logicalClock.turn,
      ((s = i.activeRealm) == null ? void 0 : s.realmId) ?? null
    );
    return { nextState: y };
  }
  if (o.type === "mvu.baseline.collapsed") {
    const f = typeof o.payload.displayName == "string" ? o.payload.displayName : typeof o.payload.key == "string" ? o.payload.key : "底线", { state: d } = Jo(
      a,
      {
        title: `底线崩塌：${f}`,
        summary: `第 ${i.logicalClock.turn} 回合触发底线「${f}」归零崩塌。`,
        keywords: [f, "底线崩塌"],
        importance: 3
      },
      i.logicalClock.turn,
      ((c = i.activeRealm) == null ? void 0 : c.realmId) ?? null
    );
    return { nextState: d };
  }
  return { nextState: a };
}
function d_(a) {
  const o = a.records.filter((c) => c.pinned).length, i = a.records[a.records.length - 1], s = i ? ` | 最新:${i.title}` : "";
  return `记忆:${a.records.length}/${Bi}(置顶${o}|窗口${a.recentWindow})${s}`;
}
function m_() {
  return {
    id: ji,
    version: FE,
    schemaVersion: JE,
    manifest: WE,
    gmPrompt: i_,
    initialState: Ty,
    migrate: (a) => r_(a),
    extractionSpec: {
      promptHint: o_,
      collectionCaps: {
        records: Bi
      },
      validate: a_
    },
    reduce: s_,
    reduceV2: u_,
    handleAction: c_,
    handleEvent: f_,
    buildCodexEntries: t_,
    buildDeclarativePanel: l_,
    formatSummary: d_
  };
}
const Ny = 145, My = 86, g_ = 0.45, h_ = 2.4, v_ = 30, Gs = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function xa(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function p_(a) {
  if (!xa(a))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const o = {};
  if (xa(a.nodes))
    for (const [d, m] of Object.entries(a.nodes)) {
      if (!xa(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const p = typeof m.x == "number" && Number.isFinite(m.x) ? m.x : 0, v = typeof m.y == "number" && Number.isFinite(m.y) ? m.y : 0;
      o[g] = {
        name: g,
        x: p,
        y: v,
        biome: typeof m.biome == "string" ? m.biome : "landmark",
        danger: m.danger === "danger" ? "danger" : "normal",
        summary: typeof m.summary == "string" ? m.summary : "",
        firstTime: typeof m.firstTime == "string" ? m.firstTime : "未知",
        lastTime: typeof m.lastTime == "string" ? m.lastTime : "未知",
        locked: m.locked === !0
      };
    }
  const i = [];
  if (Array.isArray(a.edges))
    for (const d of a.edges) {
      if (!xa(d)) continue;
      const m = typeof d.from == "string" ? d.from : "", g = typeof d.to == "string" ? d.to : "";
      m && g && o[m] && o[g] && i.push({ from: m, to: g });
    }
  const s = {};
  if (xa(a.roster))
    for (const [d, m] of Object.entries(a.roster)) {
      if (!xa(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const p = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], v = Array.isArray(m.chronicle) ? m.chronicle.filter(xa).map((y) => ({
        time: typeof y.time == "string" ? y.time : "近期",
        text: typeof y.text == "string" ? y.text : ""
      })).filter((y) => y.text.trim().length > 0) : [];
      s[g] = {
        name: g,
        keywords: p,
        dossier: typeof m.dossier == "string" ? m.dossier : "",
        chronicle: v,
        locked: m.locked === !0
      };
    }
  const c = xa(a.pendingLore) ? Object.keys(a.pendingLore).filter((d) => {
    const m = a.pendingLore && xa(a.pendingLore) ? a.pendingLore[d] : null;
    return Array.isArray(m) && m.length > 0;
  }) : [];
  return {
    currentLocation: typeof a.currentLocation == "string" ? a.currentLocation.trim() : "",
    nodes: o,
    edges: i,
    roster: s,
    pendingLoreKeys: c
  };
}
function y_(a, o = 10) {
  const i = a.trim();
  if (i.length <= o) return i;
  const s = i.split(/[·•]+/).map((c) => c.trim()).filter(Boolean);
  if (s.length >= 2) {
    let c = s[s.length - 1] ?? i;
    for (let f = s.length - 2; f >= 1; f--) {
      const d = s[f];
      if (!d) continue;
      const m = `${d}·${c}`;
      if (m.length <= o)
        c = m;
      else
        break;
    }
    return c.length > o ? `${c.slice(0, o - 1)}…` : c;
  }
  return `${i.slice(0, o - 1)}…`;
}
function b_(a) {
  const o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const s of a) {
    const c = y_(s.name, 10);
    o.set(s.name, c), i.set(c, (i.get(c) ?? 0) + 1);
  }
  for (const s of a) {
    const c = o.get(s.name) ?? s.name;
    if ((i.get(c) ?? 0) <= 1) continue;
    const f = s.name.trim().split(/[·•]+/).map((m) => m.trim()).filter(Boolean), d = f[0];
    if (f.length >= 2 && d) {
      const g = `${d.slice(0, 2)}·${c}`;
      o.set(
        s.name,
        g.length > 10 ? `${g.slice(0, 9)}…` : g
      );
    }
  }
  return o;
}
function js(a) {
  return Number.isFinite(a) ? Math.min(
    h_,
    Math.max(g_, Number(a.toFixed(2)))
  ) : 1;
}
function Bs(a, o, i, s, c) {
  const f = s / 2, d = c / 2;
  return [
    f + (a * Ny - i.camX) * i.zoom,
    d + (o * My - i.camY) * i.zoom
  ];
}
function x_(a, o, i, s, c, f, d = v_) {
  let m = null, g = d;
  for (const p of i) {
    const [v, y] = Bs(
      p.x,
      p.y,
      s,
      c,
      f
    ), b = Math.hypot(a - v, o - y);
    b < g && (g = b, m = p);
  }
  return m;
}
const S_ = "view-atlas-canvas", E_ = "atlas";
function __(a) {
  const o = a.ownerDocument.defaultView;
  if (!o || typeof o.getComputedStyle != "function")
    return {
      bg: "#050d08",
      gold: "#ffcc00",
      goldHi: "#ffe97d",
      cyan: "#38f2ff",
      crimson: "#ff2e55",
      txt: "#f4fce8"
    };
  const i = o.getComputedStyle(a), s = (c, f) => (i.getPropertyValue(c) || "").trim() || f;
  return {
    bg: s("--mvu-bg", "#050d08"),
    gold: s("--mvu-gold", "#ffcc00"),
    goldHi: s("--mvu-gold-hi", "#ffe97d"),
    cyan: s("--mvu-cyan", "#38f2ff"),
    crimson: s("--mvu-crimson", "#ff2e55"),
    txt: s("--mvu-txt", "#f4fce8")
  };
}
function rp(a) {
  if (!a) return 0;
  let o = 0;
  const i = a.querySelectorAll("canvas");
  for (const s of i)
    s.width = 0, s.height = 0, o += 1;
  return o;
}
function sp(a, o, i, s) {
  if (!a.isConnected) return;
  const c = a.getContext("2d", { alpha: !1 });
  if (!c) return;
  const f = a.getBoundingClientRect(), d = Math.max(120, Math.round(f.width || 300)), m = Math.max(120, Math.round(f.height || 240)), g = o.ownerDocument.defaultView, p = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), v = Math.round(d * p), y = Math.round(m * p);
  (a.width !== v || a.height !== y) && (a.width = v, a.height = y);
  const b = __(o);
  c.setTransform(p, 0, 0, p, 0, 0), c.fillStyle = b.bg, c.fillRect(0, 0, d, m), c.save(), c.globalAlpha = 0.45, c.strokeStyle = b.gold, c.lineWidth = 1.5, c.beginPath();
  for (const _ of i.edges) {
    const U = i.nodes[_.from], J = i.nodes[_.to];
    if (!U || !J) continue;
    const [C, A] = Bs(U.x, U.y, s, d, m), [V, R] = Bs(J.x, J.y, s, d, m);
    c.moveTo(C, A), c.lineTo(V, R);
  }
  c.stroke(), c.restore();
  const S = Object.values(i.nodes), k = b_(S);
  c.textAlign = "center";
  for (const _ of S) {
    const [U, J] = Bs(_.x, _.y, s, d, m);
    if (U < -90 || U > d + 90 || J < -40 || J > m + 40) continue;
    const C = _.name === i.currentLocation, A = _.name === s.selectedLoc, V = Gs[_.biome] ?? Gs.landmark;
    V && (A && (c.strokeStyle = b.cyan, c.lineWidth = 1.5, c.beginPath(), c.arc(U, J, 12.5, 0, Math.PI * 2), c.stroke()), c.fillStyle = C ? b.gold : _.danger === "danger" ? "#2c0b12" : V.fill, c.strokeStyle = C ? b.goldHi : _.danger === "danger" ? b.crimson : V.stroke, c.lineWidth = C ? 2.2 : 1.6, c.beginPath(), c.arc(U, J, 9, 0, Math.PI * 2), c.fill(), c.stroke(), c.font = "800 9px monospace", c.fillStyle = C ? b.bg : _.danger === "danger" ? "#ff859d" : V.stroke, c.fillText(V.sym, U, J + 3), c.font = "700 11px monospace", c.fillStyle = C ? b.gold : A ? b.cyan : b.txt, c.fillText(k.get(_.name) ?? _.name, U, J + 22));
  }
}
function C_(a = {}) {
  const o = a.id ?? S_, i = a.pluginId ?? E_, s = a.slot ?? "drawer_tab", c = a.title ?? "🗺️ 地图与角色志";
  let f = null;
  return {
    id: o,
    pluginId: i,
    slot: s,
    title: c,
    socketVersion: 1,
    mount(d, m) {
      if (!(d instanceof HTMLElement))
        throw new Error("AtlasCanvasView requires an HTMLElement mount container.");
      f && (f(), f = null);
      const g = d.ownerDocument, p = g.defaultView, v = {
        camX: 0,
        camY: 0,
        zoom: 1,
        selectedLoc: "",
        hasUserPanned: !1
      };
      let y = "map", b = null, S = null, k = null, _ = "", U = "";
      const J = /* @__PURE__ */ new Set();
      let C = !1;
      const A = (X, ce) => {
        if (!p) return;
        const P = p.setTimeout(() => {
          J.delete(P), C || X();
        }, ce);
        J.add(P);
      }, V = () => {
        b !== null && p && typeof p.cancelAnimationFrame == "function" && p.cancelAnimationFrame(b), b = null;
      }, R = () => p_(m.getPluginState()), q = (X) => {
        const ce = X.currentLocation ? X.nodes[X.currentLocation] : void 0;
        ce ? (v.camX = ce.x * Ny, v.camY = ce.y * My, v.selectedLoc = ce.name) : (v.camX = 0, v.camY = 0, v.selectedLoc = ""), v.zoom = 1, v.hasUserPanned = !1;
      }, M = g.createElement("div");
      M.setAttribute("data-mvu-atlas-view", "true"), M.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const I = g.createElement("div");
      I.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const W = g.createElement("button");
      W.type = "button", W.setAttribute("data-atlas-tab", "map");
      const ee = g.createElement("button");
      ee.type = "button", ee.setAttribute("data-atlas-tab", "roster");
      const ue = g.createElement("div");
      ue.style.cssText = "display:flex;flex-direction:column;gap:8px;", I.append(W, ee), M.append(I, ue), d.replaceChildren(M);
      const ae = (X, ce) => {
        X.style.cssText = ce ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, Q = () => {
        if (C || y !== "map" || !S) return;
        const X = S;
        if (p && typeof p.requestAnimationFrame == "function") {
          if (b !== null) return;
          b = p.requestAnimationFrame(() => {
            b = null, !C && y === "map" && S === X && sp(X, M, R(), v);
          });
        } else
          sp(X, M, R(), v);
      }, ie = (X, ce = "default") => {
        const P = g.createElement("button");
        P.type = "button", P.textContent = X;
        const me = ce === "danger" ? "var(--mvu-crimson,#ff2e55)" : ce === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", ve = ce === "danger" ? "#ff9eb0" : ce === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return P.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${ve};border:1px solid ${me};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, P;
      }, fe = () => {
        if (C) return;
        const X = R();
        if (W.textContent = `🗺️ 探索地图(${Object.keys(X.nodes).length})`, ee.textContent = `♟ 角色志(${Object.keys(X.roster).length})`, ae(W, y === "map"), ae(ee, y === "roster"), V(), k && (k.disconnect(), k = null), rp(ue), S = null, ue.replaceChildren(), y === "map") {
          !v.hasUserPanned && X.currentLocation && X.nodes[X.currentLocation] && q(X), (!v.selectedLoc || !X.nodes[v.selectedLoc]) && (v.selectedLoc = X.currentLocation || Object.keys(X.nodes)[0] || "");
          const ce = g.createElement("div");
          ce.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const P = g.createElement("span");
          P.setAttribute("data-atlas-zoom", "true"), P.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const me = () => {
            P.textContent = `${Math.round(v.zoom * 100)}%`;
          };
          me();
          const ve = ie("＋ 放大");
          ve.addEventListener("click", () => {
            v.zoom = js(v.zoom * 1.2), me(), Q();
          });
          const be = ie("－ 缩小");
          be.addEventListener("click", () => {
            v.zoom = js(v.zoom / 1.2), me(), Q();
          });
          const T = ie("⌖ 回到当前", "cyan");
          T.addEventListener("click", () => {
            q(R()), me(), le(), Q();
          }), ce.append(ve, P, be, T);
          const B = g.createElement("canvas");
          B.setAttribute("data-atlas-canvas", "true"), B.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", S = B;
          const ne = g.createElement("div");
          ne.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", ne.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const se = g.createElement("div");
          se.setAttribute("data-atlas-detail", "true"), se.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const O = g.createElement("div");
          O.style.cssText = "white-space:pre-wrap;";
          const ge = g.createElement("div");
          ge.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const pe = ie("📌 锁定", "cyan"), re = ie("✕ 移除此地标", "danger");
          ge.append(pe, re), se.append(O, ge);
          const le = () => {
            const _e = R(), Ie = v.selectedLoc ? _e.nodes[v.selectedLoc] : void 0;
            if (!Ie) {
              _ = "", O.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", ge.style.display = "none";
              return;
            }
            _ && _ !== Ie.name && (_ = "");
            const ot = Gs[Ie.biome] ?? Gs.landmark, Ht = [
              Ie.name === _e.currentLocation ? "当前所在" : "",
              (ot == null ? void 0 : ot.label) ?? "地标",
              Ie.danger === "danger" ? "⚠曾发生交锋" : "",
              Ie.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), Un = Ie.summary ? `
地点笔记：${Ie.summary}` : `
地点笔记：（暂无记录）`;
            O.textContent = `◈ ${Ie.name} [${Ht}]
记录时间：${Ie.lastTime || Ie.firstTime || "未知"}${Un}`, pe.textContent = Ie.locked ? "🔓 解锁地标" : "📌 锁定地标", re.textContent = _ === Ie.name ? "⚠ 再点确认移除" : "✕ 移除此地标", re.disabled = Ie.locked, ge.style.display = "flex";
          };
          pe.addEventListener("click", () => {
            v.selectedLoc && (m.dispatchAction("toggle_location_lock", {
              location: v.selectedLoc
            }), le());
          }), re.addEventListener("click", () => {
            const _e = v.selectedLoc;
            if (_e) {
              if (_ !== _e) {
                _ = _e, re.textContent = "⚠ 再点确认移除", A(() => {
                  _ === _e && (_ = "", le());
                }, 3e3);
                return;
              }
              _ = "", m.dispatchAction("remove_location", { location: _e }), fe();
            }
          });
          const Te = /* @__PURE__ */ new Map();
          let et = !1, yt = !1, Je = !1, qe = null, Ae = 0, ct = 0, Qt = 0, At = 0, _n = 0, $n = 1;
          const mn = () => {
            const _e = [...Te.values()];
            if (_e.length < 2) return 0;
            const Ie = _e[0], ot = _e[1];
            return !Ie || !ot ? 0 : Math.hypot(Ie.x - ot.x, Ie.y - ot.y);
          };
          B.addEventListener("pointerdown", (_e) => {
            if (Te.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), typeof B.setPointerCapture == "function")
              try {
                B.setPointerCapture(_e.pointerId);
              } catch {
              }
            Te.size === 1 ? (et = !0, yt = !1, Je = !1, qe = _e.pointerId, Ae = Qt = _e.clientX, ct = At = _e.clientY) : Te.size === 2 && (et = !1, yt = !0, Je = !0, qe = null, _n = Math.max(10, mn()), $n = v.zoom);
          }), B.addEventListener("pointermove", (_e) => {
            if (Te.has(_e.pointerId)) {
              if (Te.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), Te.size >= 2) {
                const Ie = mn();
                _n > 0 && Ie > 0 && (v.zoom = js(
                  $n * (Ie / _n)
                ), me(), Q());
                return;
              }
              !et || _e.pointerId !== qe || (!yt && (Math.abs(_e.clientX - Ae) > 6 || Math.abs(_e.clientY - ct) > 6) && (yt = !0), yt && (v.hasUserPanned = !0, v.camX -= (_e.clientX - Qt) / v.zoom, v.camY -= (_e.clientY - At) / v.zoom, Qt = _e.clientX, At = _e.clientY, Q()));
            }
          });
          const ta = (_e) => {
            if (Te.delete(_e.pointerId), typeof B.releasePointerCapture == "function")
              try {
                B.releasePointerCapture(_e.pointerId);
              } catch {
              }
            if (Te.size === 1) {
              const ot = Te.entries().next().value;
              ot && (et = !0, yt = !0, qe = ot[0], Qt = ot[1].x, At = ot[1].y);
              return;
            }
            const Ie = !Je && et && !yt && _e.type === "pointerup" && _e.pointerId === qe;
            if (et = !1, qe = null, Te.size === 0 && (Je = !1), Ie) {
              const ot = B.getBoundingClientRect(), Ht = _e.clientX - ot.left, Un = _e.clientY - ot.top, Ln = x_(
                Ht,
                Un,
                Object.values(R().nodes),
                v,
                ot.width || 300,
                ot.height || 240
              );
              Ln && (v.selectedLoc = Ln.name, le(), Q());
            }
          };
          B.addEventListener("pointerup", ta), B.addEventListener("pointercancel", ta), B.addEventListener(
            "wheel",
            (_e) => {
              _e.preventDefault(), v.zoom = js(
                v.zoom * (_e.deltaY < 0 ? 1.1 : 0.9)
              ), me(), Q();
            },
            { passive: !1 }
          ), p && typeof p.ResizeObserver == "function" && (k = new p.ResizeObserver(() => {
            Q();
          }), k.observe(B)), ue.append(ce, B, ne, se), le(), Q();
        } else {
          const ce = Object.values(X.roster);
          if (ce.length === 0) {
            const P = g.createElement("div");
            P.style.cssText = "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;", P.textContent = "暂无已收录角色（重要人物登场并建档后将显示在此）。", ue.appendChild(P);
          } else
            for (const P of ce) {
              const me = g.createElement("div");
              me.setAttribute("data-atlas-char", P.name), me.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${P.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;
              const ve = g.createElement("div");
              ve.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const be = g.createElement("strong");
              be.style.color = "var(--mvu-gold-hi,#ffe97d)", be.textContent = `【${P.name}】触发词: ${P.keywords.join(", ")}${P.locked ? " · 📌永久保留" : ""}`;
              const T = g.createElement("div");
              T.style.cssText = "display:flex;gap:5px;";
              const B = ie(
                P.locked ? "🔓 取消保留" : "📌 永久保留",
                "cyan"
              );
              B.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: P.name
                }), fe();
              });
              const ne = ie("✕ 移除", "danger");
              ne.disabled = P.locked, ne.addEventListener("click", () => {
                if (U !== P.name) {
                  U = P.name, ne.textContent = "⚠ 确认移除?", A(() => {
                    U === P.name && (U = "", fe());
                  }, 3e3);
                  return;
                }
                U = "", m.dispatchAction("remove_character", { name: P.name }), fe();
              }), T.append(B, ne), ve.append(be, T);
              const se = g.createElement("div");
              if (se.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", se.textContent = P.dossier || "（暂无微雕档案）", me.append(ve, se), P.chronicle.length > 0) {
                const O = g.createElement("div");
                O.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", O.textContent = `【近期经历】
${P.chronicle.map((ge) => `- [${ge.time || "近期"}] ${ge.text}`).join(`
`)}`, me.appendChild(O);
              }
              ue.appendChild(me);
            }
          if (X.pendingLoreKeys.length > 0) {
            const P = g.createElement("div");
            P.setAttribute("data-atlas-pending-lore", "true"), P.style.cssText = "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;", P.textContent = `⏳ 暂存的角色经历（${X.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`, ue.appendChild(P);
          }
        }
      };
      W.addEventListener("click", () => {
        y !== "map" && (y = "map", fe());
      }), ee.addEventListener("click", () => {
        y !== "roster" && (y = "roster", fe());
      });
      const K = m.subscribe(() => {
        C || fe();
      });
      fe();
      const w = () => {
        if (!C) {
          if (C = !0, V(), p)
            for (const X of J)
              p.clearTimeout(X);
          J.clear(), k && (k.disconnect(), k = null), K(), rp(d), S = null, d.replaceChildren(), f === w && (f = null);
        }
      };
      return f = w, w;
    },
    unmount() {
      f && (f(), f = null);
    }
  };
}
function A_(a) {
  return !(a.key !== "Enter" || a.shiftKey || a.isComposing || a.keyCode === 229 || a.isCoarsePointer && !a.externalKeyboardEnterSend);
}
function T_() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(pointer: coarse)").matches;
}
var Hf = { exports: {} }, Uo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var up;
function N_() {
  if (up) return Uo;
  up = 1;
  var a = Symbol.for("react.transitional.element"), o = Symbol.for("react.fragment");
  function i(s, c, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), c.key !== void 0 && (d = "" + c.key), "key" in c) {
      f = {};
      for (var m in c)
        m !== "key" && (f[m] = c[m]);
    } else f = c;
    return c = f.ref, {
      $$typeof: a,
      type: s,
      key: d,
      ref: c !== void 0 ? c : null,
      props: f
    };
  }
  return Uo.Fragment = o, Uo.jsx = i, Uo.jsxs = i, Uo;
}
var cp;
function M_() {
  return cp || (cp = 1, Hf.exports = N_()), Hf.exports;
}
var E = M_(), qf = { exports: {} }, Ne = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fp;
function k_() {
  if (fp) return Ne;
  fp = 1;
  var a = Symbol.for("react.transitional.element"), o = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), S = Symbol.iterator;
  function k(T) {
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
  }, U = Object.assign, J = {};
  function C(T, B, ne) {
    this.props = T, this.context = B, this.refs = J, this.updater = ne || _;
  }
  C.prototype.isReactComponent = {}, C.prototype.setState = function(T, B) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, B, "setState");
  }, C.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function A() {
  }
  A.prototype = C.prototype;
  function V(T, B, ne) {
    this.props = T, this.context = B, this.refs = J, this.updater = ne || _;
  }
  var R = V.prototype = new A();
  R.constructor = V, U(R, C.prototype), R.isPureReactComponent = !0;
  var q = Array.isArray;
  function M() {
  }
  var I = { H: null, A: null, T: null, S: null }, W = Object.prototype.hasOwnProperty;
  function ee(T, B, ne) {
    var se = ne.ref;
    return {
      $$typeof: a,
      type: T,
      key: B,
      ref: se !== void 0 ? se : null,
      props: ne
    };
  }
  function ue(T, B) {
    return ee(T.type, B, T.props);
  }
  function ae(T) {
    return typeof T == "object" && T !== null && T.$$typeof === a;
  }
  function Q(T) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ne) {
      return B[ne];
    });
  }
  var ie = /\/+/g;
  function fe(T, B) {
    return typeof T == "object" && T !== null && T.key != null ? Q("" + T.key) : B.toString(36);
  }
  function K(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(M, M) : (T.status = "pending", T.then(
          function(B) {
            T.status === "pending" && (T.status = "fulfilled", T.value = B);
          },
          function(B) {
            T.status === "pending" && (T.status = "rejected", T.reason = B);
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
  function w(T, B, ne, se, O) {
    var ge = typeof T;
    (ge === "undefined" || ge === "boolean") && (T = null);
    var pe = !1;
    if (T === null) pe = !0;
    else
      switch (ge) {
        case "bigint":
        case "string":
        case "number":
          pe = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case a:
            case o:
              pe = !0;
              break;
            case v:
              return pe = T._init, w(
                pe(T._payload),
                B,
                ne,
                se,
                O
              );
          }
      }
    if (pe)
      return O = O(T), pe = se === "" ? "." + fe(T, 0) : se, q(O) ? (ne = "", pe != null && (ne = pe.replace(ie, "$&/") + "/"), w(O, B, ne, "", function(Te) {
        return Te;
      })) : O != null && (ae(O) && (O = ue(
        O,
        ne + (O.key == null || T && T.key === O.key ? "" : ("" + O.key).replace(
          ie,
          "$&/"
        ) + "/") + pe
      )), B.push(O)), 1;
    pe = 0;
    var re = se === "" ? "." : se + ":";
    if (q(T))
      for (var le = 0; le < T.length; le++)
        se = T[le], ge = re + fe(se, le), pe += w(
          se,
          B,
          ne,
          ge,
          O
        );
    else if (le = k(T), typeof le == "function")
      for (T = le.call(T), le = 0; !(se = T.next()).done; )
        se = se.value, ge = re + fe(se, le++), pe += w(
          se,
          B,
          ne,
          ge,
          O
        );
    else if (ge === "object") {
      if (typeof T.then == "function")
        return w(
          K(T),
          B,
          ne,
          se,
          O
        );
      throw B = String(T), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return pe;
  }
  function X(T, B, ne) {
    if (T == null) return T;
    var se = [], O = 0;
    return w(T, se, "", "", function(ge) {
      return B.call(ne, ge, O++);
    }), se;
  }
  function ce(T) {
    if (T._status === -1) {
      var B = T._result, ne = B();
      ne.then(
        function(se) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = se, ne.status === void 0 && (ne.status = "fulfilled", ne.value = se));
        },
        function(se) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = se, ne.status === void 0 && (ne.status = "rejected", ne.reason = se));
        }
      ), T._status === -1 && (T._status = 0, T._result = ne);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var P = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function me(T) {
    var B = I.T, ne = {};
    ne.types = B !== null ? B.types : null, I.T = ne;
    try {
      var se = T(), O = I.S;
      O !== null && O(ne, se), typeof se == "object" && se !== null && typeof se.then == "function" && se.then(M, P);
    } catch (ge) {
      P(ge);
    } finally {
      B !== null && ne.types !== null && (B.types = ne.types), I.T = B;
    }
  }
  function ve(T) {
    var B = I.T;
    if (B !== null) {
      var ne = B.types;
      ne === null ? B.types = [T] : ne.indexOf(T) === -1 && ne.push(T);
    } else me(ve.bind(null, T));
  }
  var be = {
    map: X,
    forEach: function(T, B, ne) {
      X(
        T,
        function() {
          B.apply(this, arguments);
        },
        ne
      );
    },
    count: function(T) {
      var B = 0;
      return X(T, function() {
        B++;
      }), B;
    },
    toArray: function(T) {
      return X(T, function(B) {
        return B;
      }) || [];
    },
    only: function(T) {
      if (!ae(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return Ne.Activity = y, Ne.Children = be, Ne.Component = C, Ne.Fragment = i, Ne.Profiler = c, Ne.PureComponent = V, Ne.StrictMode = s, Ne.Suspense = g, Ne.ViewTransition = b, Ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = I, Ne.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return I.H.useMemoCache(T);
    }
  }, Ne.addTransitionType = ve, Ne.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, Ne.cacheSignal = function() {
    return null;
  }, Ne.cloneElement = function(T, B, ne) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var se = U({}, T.props), O = T.key;
    if (B != null)
      for (ge in B.key !== void 0 && (O = "" + B.key), B)
        !W.call(B, ge) || ge === "key" || ge === "__self" || ge === "__source" || ge === "ref" && B.ref === void 0 || (se[ge] = B[ge]);
    var ge = arguments.length - 2;
    if (ge === 1) se.children = ne;
    else if (1 < ge) {
      for (var pe = Array(ge), re = 0; re < ge; re++)
        pe[re] = arguments[re + 2];
      se.children = pe;
    }
    return ee(T.type, O, se);
  }, Ne.createContext = function(T) {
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
  }, Ne.createElement = function(T, B, ne) {
    var se, O = {}, ge = null;
    if (B != null)
      for (se in B.key !== void 0 && (ge = "" + B.key), B)
        W.call(B, se) && se !== "key" && se !== "__self" && se !== "__source" && (O[se] = B[se]);
    var pe = arguments.length - 2;
    if (pe === 1) O.children = ne;
    else if (1 < pe) {
      for (var re = Array(pe), le = 0; le < pe; le++)
        re[le] = arguments[le + 2];
      O.children = re;
    }
    if (T && T.defaultProps)
      for (se in pe = T.defaultProps, pe)
        O[se] === void 0 && (O[se] = pe[se]);
    return ee(T, ge, O);
  }, Ne.createRef = function() {
    return { current: null };
  }, Ne.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Ne.isValidElement = ae, Ne.lazy = function(T) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: T },
      _init: ce
    };
  }, Ne.memo = function(T, B) {
    return {
      $$typeof: p,
      type: T,
      compare: B === void 0 ? null : B
    };
  }, Ne.startTransition = me, Ne.unstable_useCacheRefresh = function() {
    return I.H.useCacheRefresh();
  }, Ne.use = function(T) {
    return I.H.use(T);
  }, Ne.useActionState = function(T, B, ne) {
    return I.H.useActionState(T, B, ne);
  }, Ne.useCallback = function(T, B) {
    return I.H.useCallback(T, B);
  }, Ne.useContext = function(T) {
    return I.H.useContext(T);
  }, Ne.useDebugValue = function() {
  }, Ne.useDeferredValue = function(T, B) {
    return I.H.useDeferredValue(T, B);
  }, Ne.useEffect = function(T, B) {
    return I.H.useEffect(T, B);
  }, Ne.useEffectEvent = function(T) {
    return I.H.useEffectEvent(T);
  }, Ne.useId = function() {
    return I.H.useId();
  }, Ne.useImperativeHandle = function(T, B, ne) {
    return I.H.useImperativeHandle(T, B, ne);
  }, Ne.useInsertionEffect = function(T, B) {
    return I.H.useInsertionEffect(T, B);
  }, Ne.useLayoutEffect = function(T, B) {
    return I.H.useLayoutEffect(T, B);
  }, Ne.useMemo = function(T, B) {
    return I.H.useMemo(T, B);
  }, Ne.useOptimistic = function(T, B) {
    return I.H.useOptimistic(T, B);
  }, Ne.useReducer = function(T, B, ne) {
    return I.H.useReducer(T, B, ne);
  }, Ne.useRef = function(T) {
    return I.H.useRef(T);
  }, Ne.useState = function(T) {
    return I.H.useState(T);
  }, Ne.useSyncExternalStore = function(T, B, ne) {
    return I.H.useSyncExternalStore(
      T,
      B,
      ne
    );
  }, Ne.useTransition = function() {
    return I.H.useTransition();
  }, Ne.version = "19.3.1", Ne;
}
var dp;
function Cd() {
  return dp || (dp = 1, qf.exports = k_()), qf.exports;
}
var it = Cd();
const D_ = 60;
function O_(a) {
  const o = a.trim();
  if (!o) return null;
  try {
    const i = new URL(o);
    return i.protocol === "http:" || i.protocol === "https:" ? i.toString() : null;
  } catch {
    return null;
  }
}
function Lo(a) {
  const o = [];
  let i = 0;
  const s = (c) => {
    if (!c) return;
    const f = o[o.length - 1];
    f && f.kind === "text" ? o[o.length - 1] = { kind: "text", value: f.value + c } : o.push({ kind: "text", value: c });
  };
  for (; i < a.length; ) {
    const c = a.charAt(i);
    if (c === "`") {
      const f = a.indexOf("`", i + 1);
      if (f > i + 1) {
        o.push({ kind: "code", value: a.slice(i + 1, f) }), i = f + 1;
        continue;
      }
    }
    if (c === "*" && a.charAt(i + 1) === "*") {
      const f = a.indexOf("**", i + 2);
      if (f > i + 2) {
        o.push({ kind: "strong", value: a.slice(i + 2, f) }), i = f + 2;
        continue;
      }
    }
    if (c === "*") {
      const f = a.indexOf("*", i + 1);
      if (f > i + 1) {
        o.push({ kind: "em", value: a.slice(i + 1, f) }), i = f + 1;
        continue;
      }
    }
    if (c === "[") {
      const f = a.indexOf("]", i + 1);
      if (f > i + 1 && a.charAt(f + 1) === "(") {
        const d = a.indexOf(")", f + 2);
        if (d > f + 2) {
          const m = a.slice(i + 1, f), g = a.slice(f + 2, d), p = O_(g);
          p ? o.push({ kind: "link", label: m, href: p }) : s(m), i = d + 1;
          continue;
        }
      }
    }
    s(c), i++;
  }
  return o;
}
function ky(a) {
  var f;
  const i = a.replace(/\r\n?/g, `
`).split(`
`), s = [];
  let c = 0;
  for (; c < i.length; ) {
    const m = (i[c] ?? "").trim();
    if (m.length === 0) {
      c++;
      continue;
    }
    if (m.startsWith("```")) {
      const v = m.slice(3).trim().slice(0, 24), y = [];
      for (c++; c < i.length; ) {
        const b = i[c] ?? "";
        if (b.trim().startsWith("```")) {
          c++;
          break;
        }
        y.push(b), c++;
      }
      s.push({ kind: "code_block", lang: v, code: y.join(`
`) });
      continue;
    }
    const g = /^(#{1,3})\s+(.+)$/.exec(m);
    if (g) {
      const v = ((f = g[1]) == null ? void 0 : f.length) ?? 1, y = v === 1 ? 1 : v === 2 ? 2 : 3;
      s.push({
        kind: "heading",
        level: y,
        inlines: Lo(g[2] ?? "")
      }), c++;
      continue;
    }
    if (m.startsWith(">")) {
      const v = [];
      for (; c < i.length; ) {
        const y = (i[c] ?? "").trim();
        if (!y.startsWith(">")) break;
        v.push(Lo(y.replace(/^>\s?/, ""))), c++;
      }
      s.push({ kind: "blockquote", lines: v });
      continue;
    }
    if (/^[-*+]\s+/.test(m)) {
      const v = [];
      for (; c < i.length; ) {
        const y = (i[c] ?? "").trim();
        if (!/^[-*+]\s+/.test(y)) break;
        v.push(Lo(y.replace(/^[-*+]\s+/, ""))), c++;
      }
      s.push({ kind: "list", ordered: !1, items: v });
      continue;
    }
    if (/^\d+\.\s+/.test(m)) {
      const v = [];
      for (; c < i.length; ) {
        const y = (i[c] ?? "").trim();
        if (!/^\d+\.\s+/.test(y)) break;
        v.push(Lo(y.replace(/^\d+\.\s+/, ""))), c++;
      }
      s.push({ kind: "list", ordered: !0, items: v });
      continue;
    }
    const p = [];
    for (; c < i.length; ) {
      const v = i[c] ?? "", y = v.trim();
      if (y.length === 0 || y.startsWith("```") || y.startsWith(">") || /^(#{1,3})\s+/.test(y) || /^[-*+]\s+/.test(y) || /^\d+\.\s+/.test(y))
        break;
      p.push(Lo(v)), c++;
    }
    s.push({ kind: "paragraph", lines: p });
  }
  return s;
}
function w_(a = D_) {
  const o = Math.max(1, a), i = /* @__PURE__ */ new Map();
  return {
    parse(s) {
      const c = i.get(s);
      if (c)
        return i.delete(s), i.set(s, c), c;
      const f = ky(s);
      if (i.set(s, f), i.size > o) {
        const d = i.keys().next().value;
        d !== void 0 && i.delete(d);
      }
      return f;
    },
    size() {
      return i.size;
    },
    clear() {
      i.clear();
    }
  };
}
function Ml(a, o) {
  return a.map((i, s) => {
    const c = `${o}-${s}`;
    switch (i.kind) {
      case "text":
        return /* @__PURE__ */ E.jsx(it.Fragment, { children: i.value }, c);
      case "strong":
        return /* @__PURE__ */ E.jsx("strong", { children: i.value }, c);
      case "em":
        return /* @__PURE__ */ E.jsx("em", { children: i.value }, c);
      case "code":
        return /* @__PURE__ */ E.jsx("code", { className: "mvu-md-code", children: i.value }, c);
      case "link":
        return /* @__PURE__ */ E.jsx(
          "a",
          {
            className: "mvu-md-link",
            href: i.href,
            target: "_blank",
            rel: "noopener noreferrer",
            children: i.label
          },
          c
        );
    }
  });
}
function If(a) {
  const o = a.cache ? a.cache.parse(a.text) : ky(a.text);
  return /* @__PURE__ */ E.jsx("div", { className: "mvu-md", children: o.map((i, s) => {
    const c = `b-${s}`;
    switch (i.kind) {
      case "heading":
        return i.level === 1 ? /* @__PURE__ */ E.jsx("h3", { className: "mvu-md-h1", children: Ml(i.inlines, c) }, c) : i.level === 2 ? /* @__PURE__ */ E.jsx("h4", { className: "mvu-md-h2", children: Ml(i.inlines, c) }, c) : /* @__PURE__ */ E.jsx("h5", { className: "mvu-md-h3", children: Ml(i.inlines, c) }, c);
      case "code_block":
        return /* @__PURE__ */ E.jsx("pre", { className: "mvu-md-pre", children: /* @__PURE__ */ E.jsx("code", { children: i.code }) }, c);
      case "blockquote":
        return /* @__PURE__ */ E.jsx("blockquote", { className: "mvu-md-quote", children: i.lines.map((f, d) => /* @__PURE__ */ E.jsx("p", { className: "mvu-md-p", children: Ml(f, `${c}-q-${d}`) }, `${c}-q-${d}`)) }, c);
      case "list":
        return i.ordered ? /* @__PURE__ */ E.jsx("ol", { className: "mvu-md-list", children: i.items.map((f, d) => /* @__PURE__ */ E.jsx("li", { children: Ml(f, `${c}-li-${d}`) }, `${c}-li-${d}`)) }, c) : /* @__PURE__ */ E.jsx("ul", { className: "mvu-md-list", children: i.items.map((f, d) => /* @__PURE__ */ E.jsx("li", { children: Ml(f, `${c}-li-${d}`) }, `${c}-li-${d}`)) }, c);
      case "paragraph":
        return /* @__PURE__ */ E.jsx("p", { className: "mvu-md-p", children: i.lines.map((f, d) => /* @__PURE__ */ E.jsxs(it.Fragment, { children: [
          d > 0 ? /* @__PURE__ */ E.jsx("br", {}) : null,
          Ml(f, `${c}-l-${d}`)
        ] }, `${c}-l-${d}`)) }, c);
    }
  }) });
}
const zs = {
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
}, R_ = [
  zs.default,
  zs.hd2d,
  zs.cyber,
  zs.parchment
];
function Ys(a) {
  return a === "hd2d" || a === "cyber" || a === "parchment" || a === "default" ? a : "default";
}
const j_ = /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/, mp = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/, gp = /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i, z_ = /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;
function Xs(a) {
  return a.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function pt(a) {
  return a.trim().replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2").trim();
}
function $_(a) {
  return a.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
}
function Io(a) {
  const o = [];
  let i = "", s = 0;
  for (let f = 0; f < a.length; f++) {
    const d = a.charAt(f);
    if (d === "(" || d === "（" || d === "[" || d === "【")
      s++, i += d;
    else if (d === ")" || d === "）" || d === "]" || d === "】")
      s = Math.max(0, s - 1), i += d;
    else if ((d === "|" || d === "｜") && s === 0) {
      const m = Xs(i.trim());
      m && o.push(m), i = "";
    } else
      i += d;
  }
  const c = Xs(i.trim());
  return c && o.push(c), o;
}
function hp(a, o = "") {
  const i = `${a} ${o}`;
  return /大成功|暴击|CRIT|自然20|d20\(20\)/i.test(i) ? "crit" : /大失败|FUMBLE|自然1|d20\(1\)/i.test(i) ? "fumble" : /失败|未通过|闪避|未命中|未破防|格挡|MISS|FAIL/i.test(i) ? "miss" : "hit";
}
function U_(a) {
  const o = a.trim();
  if (!o) return "day";
  const i = o.match(/(\d{1,2})\s*[:：]\s*\d{2}/), s = i ? Number(i[1]) : -1;
  return /夜|凌晨|午夜|深夜|子时|亥时|丑时/.test(o) || s >= 20 || s >= 0 && s < 5 ? "night" : /黄昏|傍晚|夕阳|日落|暮|酉时/.test(o) || s >= 17 && s < 20 ? "dusk" : "day";
}
function L_(a) {
  const o = a.replace(/\r\n?/g, `
`).split(`
`).map((R) => Xs(R.trim())).filter(Boolean);
  let i = !1, s = !1, c = "", f = "", d = "", m = "", g = "", p = "", v = "", y = "";
  const b = [], S = [], k = [], _ = [], U = [], J = () => k.length > 0 ? k[k.length - 1] ?? null : null, C = (R = !1) => {
    const q = J();
    if (!q || R) {
      const M = { topic: "", formula: "", result: "", effect: "" };
      return k.push(M), M;
    }
    return q;
  };
  for (const R of o)
    if (/^类型[:：]/.test(R)) {
      let q = !1, M = !1, I = "";
      for (const W of Io(R)) {
        let ee;
        if (ee = W.match(/^类型[:：]\s*(.+)$/)) {
          const ue = pt(ee[1] ?? "");
          /结算/.test(ue) ? (s = !0, M = !0) : /检定|探索|事件|非战/.test(ue) && (i = !0, q = !0);
        } else (ee = W.match(/^回合[:：]\s*(.+)$/)) ? c = pt(ee[1] ?? "") : (ee = W.match(/^先攻[:：]\s*(.+)$/)) ? f = pt(ee[1] ?? "") : (ee = W.match(/^项目[:：]\s*(.+)$/)) && (I = pt(ee[1] ?? ""), d || (d = I));
      }
      if (q || I && !M && !s) {
        const W = J(), ee = C(
          !!(W && (W.formula || W.result || W.effect || W.topic))
        );
        I && (ee.topic = I);
      }
    } else if (/^项目[:：]/.test(R)) {
      const q = pt(R.replace(/^项目[:：]\s*/, ""));
      if (d || (d = q), !s) {
        i = !0;
        const M = J(), I = C(
          !!(M && (M.formula || M.result || M.effect || M.topic))
        );
        I.topic = q;
      }
    } else if (/^变动[:：]/.test(R)) {
      const q = pt(R.replace(/^变动[:：]\s*/, ""));
      q && _.push(q), !i && b.length === 0 && !c && (s = !0);
    } else if (/^规则[:：]/.test(R)) {
      const q = pt(R.replace(/^规则[:：]\s*/, ""));
      q && U.push(q);
    } else if (/^基线[:：]/.test(R)) {
      const q = pt(R.replace(/^基线[:：]\s*/, ""));
      q && (m = m ? `${m}；${q}` : q);
    } else if (/^结算[:：]/.test(R)) {
      const q = pt(R.replace(/^结算[:：]\s*/, ""));
      q && (g = g ? `${g} | ${q}` : q);
    } else if (j_.test(R)) {
      const q = /^敌方/.test(R), M = /^(?:友方|队友)/.test(R);
      let I = "", W = "", ee = "", ue = "";
      for (const ae of Io(R)) {
        let Q;
        (Q = ae.match(
          /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/
        )) ? I = pt(Q[1] ?? "") : (Q = ae.match(/^检定[:：]\s*(.+)$/)) ? W = pt(Q[1] ?? "") : (Q = ae.match(/^结果[:：]\s*(.+)$/)) ? ee = pt(Q[1] ?? "") : (Q = ae.match(/^伤害[:：]\s*(.+)$/)) && (ue = pt(Q[1] ?? ""));
      }
      (I || W || ee || ue) && b.push({
        side: q ? "foe" : "ally",
        isCompanion: M,
        move: I,
        roll: W,
        result: ee,
        dmg: ue,
        outcome: hp(ee, W)
      });
    } else if (mp.test(R)) {
      const q = /^敌方/.test(R) ? "foe" : "ally", M = R.replace(mp, "").trim(), I = Io(M), W = (ae) => {
        const Q = ae.replace(/\*\*|__|`/g, "").trim();
        return !Q || gp.test(Q) ? !1 : /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(Q) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(Q);
      }, ee = [];
      for (const ae of I)
        ee.length > 0 && !W(ae) ? ee[ee.length - 1] = `${ee[ee.length - 1]} | ${ae}` : ee.push(ae);
      const ue = ee.length > 1 && ee.every(W) ? ee : [M];
      for (const ae of ue) {
        const Q = ae.replace(/\*\*|__|`/g, "").trim(), ie = Q.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i), fe = Q.match(/\[([^\]]+)\]/), K = Q.replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "").replace(/\[[^\]]+\]/g, "").split(/[|｜]+/).map((P) => P.replace(/\s+/g, " ").trim()).filter(Boolean), w = K.join(" · ") || (q === "foe" ? "敌方" : "主角"), ce = (K.find((P) => !gp.test(P)) ?? K[0] ?? "").replace(z_, "").replace(/\s+/g, " ").trim() || (q === "foe" ? "敌方" : "主角");
        S.push({
          side: q,
          name: w,
          actorName: ce,
          hp: ie ? Number(ie[1]) : null,
          maxHp: ie ? Number(ie[2]) : null,
          tag: fe != null && fe[1] ? fe[1].trim() : ""
        });
      }
    } else if (/^公式[:：]/.test(R)) {
      i = !0;
      const q = J(), M = C(!!(q && (q.formula || q.result)));
      for (const I of Io(R)) {
        let W;
        (W = I.match(/^公式[:：]\s*(.+)$/)) ? (M.formula = pt(W[1] ?? ""), p = M.formula) : (W = I.match(/^结果[:：]\s*(.+)$/)) ? (M.result = pt(W[1] ?? ""), v = M.result) : (W = I.match(/^项目[:：]\s*(.+)$/)) && (M.topic = pt(W[1] ?? ""), d || (d = M.topic));
      }
    } else if (/^效果[:：]/.test(R)) {
      const q = pt(R.replace(/^效果[:：]\s*/, ""));
      if (y = q, i || J()) {
        const M = C(!1);
        M.effect = M.effect ? `${M.effect}；${q}` : q;
      }
    }
  const A = k.filter((R) => R.formula || R.result || R.effect).map((R) => ({
    topic: R.topic,
    formula: R.formula,
    result: R.result,
    effect: R.effect,
    outcome: hp(R.result, R.formula)
  }));
  return {
    mode: s && !i && b.length === 0 ? "settlement" : i && b.length === 0 ? "check" : "combat",
    isCheck: i,
    isSettlement: s,
    round: c,
    init: f,
    topic: d,
    actions: b,
    statuses: S,
    checks: A,
    changes: _,
    rules: U,
    baseline: m,
    settlement: g,
    formula: p,
    result: v,
    effect: y,
    rawLines: o
  };
}
function B_(a) {
  const o = a.replace(/\r\n?/g, `
`).split(`
`).map((p) => Xs(p.trim())).filter(Boolean);
  let i = "未知角色", s = "未知角色", c = "中立", f = "", d = "", m = [];
  const g = [];
  for (const p of o) {
    let v;
    if (v = p.match(/^目标[:：]\s*(.+)$/)) {
      i = (v[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const y = [...i.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)].map((k) => (k[1] ?? "").trim()).filter(Boolean), b = $_(i);
      b ? s = b : s = y.filter(
        (_) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(_)
      )[0] ?? (i.replace(/[\[【（(\]】）)]/g, "").trim() || i);
      const S = y.find((k) => /友方|敌方|敌对|中立|首领|反派|BOSS/i.test(k)) ?? (y.length > 0 ? y[y.length - 1] ?? "" : "");
      S && (c = S);
    } else (v = p.match(/^职业[:：]\s*(.+)$/)) ? f = pt(v[1] ?? "") : (v = p.match(/^面板[:：]\s*(.+)$/)) ? d = pt(v[1] ?? "") : (v = p.match(/^触发词[:：]\s*(.+)$/)) ? m = (v[1] ?? "").replace(/\*\*|__|`/g, "").split(/[,，、/|;；]+/).map((y) => y.trim()).filter(Boolean) : (v = p.match(/^([^:：]{2,8})[:：]\s*(.+)$/)) ? g.push({
      key: (v[1] ?? "").trim(),
      value: pt(v[2] ?? "")
    }) : g.push({ key: "档案", value: p });
  }
  return {
    target: i,
    coreName: s,
    camp: c,
    isEnemy: /敌方|敌对|首领|反派|BOSS/i.test(c),
    role: f,
    panel: d,
    keywords: m,
    details: g
  };
}
function H_(a) {
  const o = a.replace(/\r?\n/g, " ").replace(/^\s*⏱\s*/, "").trim(), i = Io(o), s = i[0] ?? o, c = i[1] ?? "", f = i.slice(2);
  return {
    raw: o,
    time: s,
    location: c,
    extras: f,
    atmosphere: U_(s || o)
  };
}
function q_(a) {
  const o = a.replace(/\r\n?/g, `
`).split(`
`).map((c) => c.trim()).filter(Boolean), i = o[0] ?? "", s = i.length > 42 ? `${i.slice(0, 42)}…` : i;
  return {
    raw: a.trim(),
    lines: o,
    summary: s
  };
}
function I_(a) {
  const o = [], i = /(?:^|\n)```[^\n]*\n[\s\S]*?(?:\n```(?=\s*(?:\n|$))|$)/g;
  let s;
  for (; (s = i.exec(a)) !== null; )
    o.push({ start: s.index, end: s.index + s[0].length });
  return o;
}
function V_(a, o) {
  for (const i of o)
    if (a >= i.start && a < i.end) return !0;
  return !1;
}
function G_(a, o, i) {
  const s = a.slice(o);
  if (i === "time") {
    const f = s.search(/\r?\n/);
    return f === -1 ? a.length : o + f;
  }
  const c = s.search(/\r?\n\s*\r?\n|\r?\n<\/?[a-zA-Z][\w-]*\b/);
  return c === -1 ? a.length : o + c;
}
const Vf = /<(fight|character|time|director_notes)(?:\s[^>]*)?>/gi;
function Y_(a) {
  const o = a.replace(/\r\n?/g, `
`);
  if (!o) return [];
  const i = I_(o), s = [];
  let c = 0;
  Vf.lastIndex = 0;
  let f;
  for (; (f = Vf.exec(o)) !== null; ) {
    const m = f.index;
    if (m < c || V_(m, i))
      continue;
    const g = (f[1] ?? "").toLowerCase();
    if (g !== "fight" && g !== "character" && g !== "time" && g !== "director_notes")
      continue;
    const p = g, v = m + f[0].length, y = new RegExp(`</${p}\\s*>`, "gi"), b = new RegExp(`<${p}(?:\\s[^>]*)?>`, "gi");
    y.lastIndex = v, b.lastIndex = v;
    const S = y.exec(o), k = b.exec(o);
    let _, U, J = !1;
    if (S && (!k || S.index < k.index))
      _ = o.slice(v, S.index).trim(), U = S.index + S[0].length;
    else {
      const A = G_(o, v, p);
      _ = o.slice(v, A).trim(), U = A, J = !0;
    }
    const C = o.slice(c, m);
    C.trim().length > 0 && s.push({ kind: "markdown", text: C }), p === "fight" ? s.push({
      kind: "fight",
      raw: _,
      parsed: L_(_),
      unclosed: J
    }) : p === "character" ? s.push({
      kind: "character",
      raw: _,
      parsed: B_(_),
      unclosed: J
    }) : p === "time" ? s.push({
      kind: "time",
      raw: _,
      parsed: H_(_),
      unclosed: J
    }) : s.push({
      kind: "director_notes",
      raw: _,
      parsed: q_(_),
      unclosed: J
    }), c = U, Vf.lastIndex = c;
  }
  const d = o.slice(c);
  return d.trim().length > 0 && s.push({ kind: "markdown", text: d }), s;
}
function X_(a, o) {
  return !Number.isFinite(a) || !Number.isFinite(o) || o <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(a / o * 100)));
}
function vp(a) {
  switch (a) {
    case "crit":
      return "mvu-tag-pill mvu-tag-pill-gold";
    case "miss":
    case "fumble":
      return "mvu-tag-pill mvu-tag-pill-crimson";
    case "hit":
      return "mvu-tag-pill mvu-tag-pill-accent";
  }
}
function P_(a) {
  switch (a) {
    case "night":
      return "🌙";
    case "dusk":
      return "🌇";
    case "day":
      return "☀";
  }
}
function K_(a) {
  const [o, i] = it.useState(!a.defaultFolded), s = a.data, c = s.mode === "settlement" ? `结算 · ${s.topic || "重要变动"}` : s.mode === "check" ? `检定 · ${s.topic || "技能判定"}` : `战斗 · ${s.round || "交锋"}`;
  if (!o)
    return /* @__PURE__ */ E.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-tag-folded",
        "data-mvu-card": "fight",
        "data-mvu-fight-mode": s.mode,
        onClick: () => i(!0),
        children: [
          /* @__PURE__ */ E.jsxs("span", { children: [
            "▸ ",
            s.mode === "settlement" ? "✦" : "⚔",
            " ",
            c,
            "（点击展开）"
          ] }),
          /* @__PURE__ */ E.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: "展开" })
        ]
      }
    );
  const f = s.mode === "settlement" ? "SETTLEMENT" : s.init ? s.init : s.mode === "check" ? "CHECK" : "COMBAT", d = s.mode === "settlement" || s.init ? "mvu-tag-pill mvu-tag-pill-gold" : s.mode === "check" ? "mvu-tag-pill mvu-tag-pill-accent" : "mvu-tag-pill mvu-tag-pill-crimson", m = s.mode === "settlement" ? s.changes.length > 0 || s.rules.length > 0 || !!s.effect || !!s.settlement : s.mode === "check" ? s.checks.length > 0 || s.rules.length > 0 || !!s.formula || !!s.result || !!s.effect : s.actions.length > 0 || s.statuses.length > 0 || !!s.effect || !!s.settlement || !!s.baseline, g = s.checks.length > 0 ? s.checks : s.formula || s.result || s.effect ? [{ topic: s.topic, formula: s.formula, result: s.result, effect: s.effect, outcome: "hit" }] : [];
  return /* @__PURE__ */ E.jsx(
    "div",
    {
      className: `mvu-tag-frame${s.mode === "combat" ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "fight",
      "data-mvu-fight-mode": s.mode,
      children: /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ E.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ E.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ E.jsx("span", { children: c })
          ] }),
          /* @__PURE__ */ E.jsx("span", { className: d, children: f })
        ] }),
        /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-body", children: [
          s.mode === "settlement" ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
            s.changes.map((p, v) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ E.jsx("span", { children: "▸ 变动" }) }),
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: p })
            ] }, `ch-${v}`)),
            s.rules.map((p, v) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ E.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: p })
            ] }, `rl-${v}`)),
            s.effect ? /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: s.effect }) }) : null,
            s.settlement ? /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ E.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: s.settlement })
            ] }) : null
          ] }) : s.mode === "check" ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
            g.map((p, v) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-check-group", children: [
              p.formula || p.result ? /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row", children: [
                /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row-top", children: [
                  /* @__PURE__ */ E.jsx("span", { children: p.topic || (g.length > 1 ? `检定 #${v + 1}` : s.topic || "检定算式") }),
                  /* @__PURE__ */ E.jsx("span", { className: vp(p.outcome), children: p.result || "结算" })
                ] }),
                p.formula ? /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: p.formula }) : null
              ] }) : null,
              p.effect ? /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: p.effect }) }) : null
            ] }, `ck-${v}`)),
            s.rules.map((p, v) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ E.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: p })
            ] }, `crl-${v}`))
          ] }) : /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
            s.actions.map((p, v) => /* @__PURE__ */ E.jsxs(
              "div",
              {
                className: `mvu-tag-row${p.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                children: [
                  /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row-top", children: [
                    /* @__PURE__ */ E.jsxs("span", { children: [
                      p.side === "foe" ? "▪ 敌: " : p.isCompanion ? "▸ 友: " : "▸ 我: ",
                      p.move || "行动"
                    ] }),
                    p.result || p.dmg ? /* @__PURE__ */ E.jsx(
                      "span",
                      {
                        className: p.side === "foe" ? "mvu-tag-pill mvu-tag-pill-crimson" : vp(p.outcome),
                        children: `${p.result}${p.dmg ? ` ${p.dmg}` : ""}`.trim()
                      }
                    ) : null
                  ] }),
                  p.roll ? /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: p.roll }) : null
                ]
              },
              `act-${v}`
            )),
            s.statuses.map((p, v) => {
              const y = p.hp !== null && p.maxHp !== null ? X_(p.hp, p.maxHp) : 100, b = p.side === "foe" || y <= 30 ? "mvu-tag-fill mvu-tag-fill-foe" : y <= 60 ? "mvu-tag-fill mvu-tag-fill-mid" : "mvu-tag-fill", S = `${p.hp !== null && p.maxHp !== null ? `HP ${p.hp}/${p.maxHp}` : ""}${p.tag ? ` [${p.tag}]` : ""}`.trim() || "状态";
              return /* @__PURE__ */ E.jsxs(
                "div",
                {
                  className: `mvu-tag-row${p.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                  children: [
                    /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row-top", children: [
                      /* @__PURE__ */ E.jsx("span", { children: p.name }),
                      /* @__PURE__ */ E.jsx(
                        "span",
                        {
                          className: `mvu-tag-pill ${p.side === "foe" ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                          children: S
                        }
                      )
                    ] }),
                    p.hp !== null && p.maxHp !== null ? /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-track", children: /* @__PURE__ */ E.jsx("div", { className: b, style: { width: `${y}%` } }) }) : null
                  ]
                },
                `st-${v}`
              );
            }),
            s.effect ? /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: s.effect }) }) : null,
            s.settlement ? /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ E.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: s.settlement })
            ] }) : null,
            s.baseline ? /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row mvu-tag-row-muted", children: [
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ E.jsx("span", { children: "▸ 基线" }) }),
              /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: s.baseline })
            ] }) : null
          ] }),
          !m && s.rawLines.length > 0 ? s.rawLines.map((p, v) => /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: p }) }, `raw-${v}`)) : null
        ] })
      ] })
    }
  );
}
function Q_(a) {
  const o = a.data;
  return /* @__PURE__ */ E.jsx(
    "div",
    {
      className: `mvu-tag-frame${o.isEnemy ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "character",
      "data-mvu-char-camp": o.camp,
      children: /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ E.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ E.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ E.jsxs("span", { children: [
              "◈ ",
              o.target
            ] })
          ] }),
          /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-pills", children: [
            /* @__PURE__ */ E.jsx(
              "span",
              {
                className: `mvu-tag-pill ${o.isEnemy ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                children: o.camp
              }
            ),
            a.onSaveCharacter ? /* @__PURE__ */ E.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                "data-mvu-char-save": "true",
                onClick: () => {
                  var i;
                  return (i = a.onSaveCharacter) == null ? void 0 : i.call(a, a.raw, o);
                },
                children: "入档"
              }
            ) : null
          ] })
        ] }),
        /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-body", children: [
          o.role || o.panel ? /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-pills", children: [
            o.role ? /* @__PURE__ */ E.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: o.role }) : null,
            o.panel ? /* @__PURE__ */ E.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-cyan", children: o.panel }) : null
          ] }) : null,
          o.keywords.length > 0 ? /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-pills", children: o.keywords.map((i, s) => /* @__PURE__ */ E.jsxs("span", { className: "mvu-tag-pill", children: [
            "#",
            i
          ] }, `kw-${s}`)) }) : null,
          o.details.map((i, s) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-tag-row", children: [
            /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ E.jsxs("span", { children: [
              "▸ ",
              i.key
            ] }) }),
            /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: i.value })
          ] }, `det-${s}`))
        ] })
      ] })
    }
  );
}
function Z_(a) {
  const o = a.data;
  return /* @__PURE__ */ E.jsxs(
    "div",
    {
      className: `mvu-time-slate mvu-time-atmo-${o.atmosphere}`,
      "data-mvu-card": "time",
      "data-mvu-atmo": o.atmosphere,
      children: [
        /* @__PURE__ */ E.jsx("span", { className: "mvu-time-icon", "aria-hidden": "true", children: P_(o.atmosphere) }),
        /* @__PURE__ */ E.jsx("span", { className: "mvu-time-main", children: o.time || o.raw }),
        o.location ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
          /* @__PURE__ */ E.jsx("span", { className: "mvu-time-sep", children: "|" }),
          /* @__PURE__ */ E.jsx("span", { className: "mvu-time-loc", children: o.location })
        ] }) : null,
        o.extras.map((i, s) => /* @__PURE__ */ E.jsx("span", { className: "mvu-tag-pill", children: i }, `ex-${s}`))
      ]
    }
  );
}
function F_(a) {
  const [o, i] = it.useState(!!a.defaultExpanded), s = a.data;
  return /* @__PURE__ */ E.jsxs("div", { className: "mvu-director-card", "data-mvu-card": "director_notes", children: [
    /* @__PURE__ */ E.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-director-toggle",
        "data-mvu-director-toggle": "true",
        "aria-expanded": o,
        onClick: () => i((c) => !c),
        children: [
          /* @__PURE__ */ E.jsxs("span", { className: "mvu-director-title", children: [
            /* @__PURE__ */ E.jsx("span", { children: "🎬 导演手记" }),
            !o && s.summary ? /* @__PURE__ */ E.jsx("span", { className: "mvu-director-preview", children: s.summary }) : null
          ] }),
          /* @__PURE__ */ E.jsx("span", { className: "mvu-tag-pill", children: o ? "收起 ▴" : "展开 ▾" })
        ]
      }
    ),
    o ? /* @__PURE__ */ E.jsx("div", { className: "mvu-director-body", "data-mvu-director-body": "true", children: s.lines.length === 0 ? /* @__PURE__ */ E.jsx("div", { className: "mvu-tag-sub", children: "（空手记）" }) : s.lines.map((c, f) => /* @__PURE__ */ E.jsx("p", { className: "mvu-director-line", children: c }, `dn-${f}`)) }) : null
  ] });
}
function J_(a) {
  if (a.enableStructuredCards === !1)
    return /* @__PURE__ */ E.jsx(
      If,
      {
        text: a.text,
        ...a.cache ? { cache: a.cache } : {}
      }
    );
  const o = Y_(a.text);
  return o.length === 0 ? /* @__PURE__ */ E.jsx(
    If,
    {
      text: a.text,
      ...a.cache ? { cache: a.cache } : {}
    }
  ) : /* @__PURE__ */ E.jsx("div", { className: "mvu-rich-msg", children: o.map((i, s) => {
    switch (i.kind) {
      case "markdown":
        return /* @__PURE__ */ E.jsx(
          If,
          {
            text: i.text,
            ...a.cache ? { cache: a.cache } : {}
          },
          `md-${s}`
        );
      case "fight":
        return /* @__PURE__ */ E.jsx(K_, { data: i.parsed }, `fight-${s}`);
      case "character":
        return /* @__PURE__ */ E.jsx(
          Q_,
          {
            data: i.parsed,
            raw: i.raw,
            ...a.onSaveCharacter ? { onSaveCharacter: a.onSaveCharacter } : {}
          },
          `char-${s}`
        );
      case "time":
        return /* @__PURE__ */ E.jsx(Z_, { data: i.parsed }, `time-${s}`);
      case "director_notes":
        return /* @__PURE__ */ E.jsx(F_, { data: i.parsed }, `dn-${s}`);
    }
  }) });
}
function W_(a, o) {
  return !Number.isFinite(a) || !Number.isFinite(o) || o <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(a / o * 100)));
}
function eC(a) {
  switch (a) {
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
function tC(a, o) {
  return a === "danger" ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : a === "warning" ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : a === "primary" ? "mvu-dpanel-fill mvu-dpanel-fill-primary" : o <= 25 ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : o <= 55 ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : "mvu-dpanel-fill";
}
function pp(a) {
  const o = a.pendingConfirmKey === a.actionKey, i = eC(a.action.tone), s = a.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", c = () => {
    if (!a.action.disabled) {
      if (a.action.confirmText && !o) {
        a.onRequestConfirm(a.actionKey);
        return;
      }
      a.onRequestConfirm(null), a.onExecute(a.action);
    }
  };
  return /* @__PURE__ */ E.jsxs("span", { className: "mvu-dpanel-action-wrap", children: [
    /* @__PURE__ */ E.jsx(
      "button",
      {
        type: "button",
        className: `${s}${i ? ` ${i}` : ""}`,
        disabled: !!a.action.disabled,
        "data-mvu-panel-action": `${a.pluginId}:${a.action.actionType}`,
        onClick: c,
        children: o ? `确认：${a.action.confirmText}` : a.action.label
      }
    ),
    o ? /* @__PURE__ */ E.jsx(
      "button",
      {
        type: "button",
        className: "mvu-btn mvu-touch-btn mvu-btn-compact",
        "data-mvu-panel-action-cancel": "true",
        onClick: () => a.onRequestConfirm(null),
        children: "取消"
      }
    ) : null
  ] });
}
function nC(a) {
  const [o, i] = it.useState(null), [s, c] = it.useState(
    null
  ), f = (m) => {
    if (!a.onDispatchAction) {
      c({ ok: !1, text: "当前宿主未接入动作派发通道" });
      return;
    }
    try {
      const g = a.onDispatchAction(a.spec.pluginId, m.actionType, m.params);
      g && !g.ok ? c({ ok: !1, text: g.reason || "操作被规则拒绝" }) : c(null);
    } catch (g) {
      c({
        ok: !1,
        text: g instanceof Error ? g.message : "操作执行异常"
      });
    }
  }, d = (m, g, p) => {
    const v = `${g}-w-${p}`;
    switch (m.kind) {
      case "stat_bar": {
        const y = W_(m.value, m.max), b = m.unit ? ` ${m.unit}` : "";
        return /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-stat", "data-mvu-widget": "stat_bar", children: [
          /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-row", children: [
            /* @__PURE__ */ E.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
            /* @__PURE__ */ E.jsxs("span", { className: "mvu-dpanel-value", children: [
              m.value,
              "/",
              m.max,
              b
            ] })
          ] }),
          /* @__PURE__ */ E.jsx("div", { className: "mvu-dpanel-track", children: /* @__PURE__ */ E.jsx(
            "div",
            {
              className: tC(m.tone, y),
              style: { width: `${y}%` }
            }
          ) })
        ] }, v);
      }
      case "key_value":
        return /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-kv", "data-mvu-widget": "key_value", children: [
          /* @__PURE__ */ E.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
          /* @__PURE__ */ E.jsx("span", { className: "mvu-dpanel-value", children: m.value })
        ] }, v);
      case "tag_list":
        return /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-tags", "data-mvu-widget": "tag_list", children: [
          m.label ? /* @__PURE__ */ E.jsx("div", { className: "mvu-dpanel-label", children: m.label }) : null,
          /* @__PURE__ */ E.jsx("div", { className: "mvu-dpanel-tag-row", children: m.tags.length === 0 ? /* @__PURE__ */ E.jsx("span", { className: "mvu-drawer-meta", children: "（无）" }) : m.tags.map((y, b) => /* @__PURE__ */ E.jsx("span", { className: "mvu-chip", children: y }, `${v}-t-${b}`)) })
        ] }, v);
      case "text":
        return /* @__PURE__ */ E.jsx("p", { className: "mvu-dpanel-text", "data-mvu-widget": "text", children: m.content }, v);
      case "action_row":
        return /* @__PURE__ */ E.jsx("div", { className: "mvu-dpanel-actions", "data-mvu-widget": "action_row", children: m.actions.map((y, b) => /* @__PURE__ */ E.jsx(
          pp,
          {
            pluginId: a.spec.pluginId,
            action: y,
            actionKey: `${v}-a-${b}`,
            pendingConfirmKey: o,
            onRequestConfirm: i,
            onExecute: f
          },
          `${v}-a-${b}`
        )) }, v);
      case "item_list":
        return /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-list", "data-mvu-widget": "item_list", children: [
          m.title ? /* @__PURE__ */ E.jsx("div", { className: "mvu-dpanel-label", children: m.title }) : null,
          m.items.length === 0 ? /* @__PURE__ */ E.jsx("div", { className: "mvu-drawer-meta", children: "（暂无条目）" }) : m.items.map((y) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-list-item", children: [
            /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-list-info", children: [
              /* @__PURE__ */ E.jsx("span", { className: "mvu-dpanel-item-name", children: y.label }),
              y.detail ? /* @__PURE__ */ E.jsx("span", { className: "mvu-dpanel-item-detail", children: y.detail }) : null
            ] }),
            y.action ? /* @__PURE__ */ E.jsx(
              pp,
              {
                pluginId: a.spec.pluginId,
                action: y.action,
                actionKey: `${v}-item-${y.id}`,
                pendingConfirmKey: o,
                onRequestConfirm: i,
                onExecute: f,
                compact: !0
              }
            ) : null
          ] }, y.id))
        ] }, v);
      case "divider":
        return /* @__PURE__ */ E.jsx("hr", { className: "mvu-dpanel-divider", "data-mvu-widget": "divider" }, v);
    }
  };
  return /* @__PURE__ */ E.jsxs(
    "section",
    {
      className: "mvu-dpanel",
      "data-mvu-panel": a.spec.panelId,
      "data-mvu-panel-plugin": a.spec.pluginId,
      children: [
        /* @__PURE__ */ E.jsxs("header", { className: "mvu-dpanel-head", children: [
          /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-titles", children: [
            /* @__PURE__ */ E.jsx("h4", { className: "mvu-dpanel-title", children: a.spec.title }),
            a.spec.subtitle ? /* @__PURE__ */ E.jsx("p", { className: "mvu-dpanel-subtitle", children: a.spec.subtitle }) : null
          ] }),
          a.spec.badge ? /* @__PURE__ */ E.jsx("span", { className: "mvu-pill mvu-pill-info", children: a.spec.badge }) : null
        ] }),
        s ? /* @__PURE__ */ E.jsx(
          "div",
          {
            className: `mvu-dpanel-feedback ${s.ok ? "mvu-pill-positive" : "mvu-pill-critical"}`,
            "data-mvu-panel-feedback": "true",
            children: s.text
          }
        ) : null,
        /* @__PURE__ */ E.jsx("div", { className: "mvu-dpanel-body", children: a.spec.sections.map((m) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-section", "data-mvu-panel-section": m.id, children: [
          m.title ? /* @__PURE__ */ E.jsx("div", { className: "mvu-dpanel-sec-title", children: m.title }) : null,
          m.widgets.map((g, p) => d(g, m.id, p))
        ] }, m.id)) })
      ]
    }
  );
}
function aC(a) {
  return [...a].sort(
    (o, i) => (o.order ?? 100) - (i.order ?? 100) || o.panelId.localeCompare(i.panelId)
  );
}
function lC(a) {
  const o = aC(a.panels);
  return o.length === 0 ? /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-empty", children: a.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ E.jsx("div", { className: "mvu-dpanel-stack", children: o.map((i) => /* @__PURE__ */ E.jsx(
    nC,
    {
      spec: i,
      ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {}
    },
    `${i.pluginId}:${i.panelId}`
  )) });
}
function iC(a = []) {
  const o = /* @__PURE__ */ new Map();
  for (const i of a)
    o.set(i.id, i);
  return {
    register(i) {
      return o.set(i.id, i), () => {
        o.get(i.id) === i && o.delete(i.id);
      };
    },
    unregister(i) {
      return o.delete(i);
    },
    getById(i) {
      return o.get(i);
    },
    listBySlot(i) {
      return [...o.values()].filter((s) => s.slot === i);
    },
    listAll() {
      return [...o.values()];
    },
    clear() {
      o.clear();
    }
  };
}
function oC(a) {
  return {
    pluginId: a.pluginId,
    slot: a.slot,
    getSnapshot: () => a.getSnapshot(),
    getPluginState: () => a.getSnapshot()[a.pluginId],
    dispatchAction(o, i) {
      return a.dispatchAction ? a.dispatchAction(a.pluginId, o, i) : { ok: !1, reason: "CustomViewHost has no dispatchAction handler wired." };
    },
    subscribe(o) {
      return a.subscribe ? a.subscribe(o) : () => {
      };
    }
  };
}
function Dy(a) {
  const o = it.useRef(null), [i, s] = it.useState(null);
  return it.useEffect(() => {
    const c = o.current;
    if (!c) return;
    s(null);
    const f = a.renderer.socketVersion ?? 1;
    if (f !== 1) {
      s(`不支持的视图插座版本: v${String(f)}`);
      return;
    }
    let d;
    try {
      d = a.renderer.mount(c, a.bridge);
    } catch (m) {
      s(m instanceof Error ? m.message : "自定义视图挂载失败");
    }
    return () => {
      if (typeof d == "function")
        try {
          d();
        } catch {
        }
      if (typeof a.renderer.unmount == "function")
        try {
          a.renderer.unmount();
        } catch {
        }
      c.replaceChildren();
    };
  }, [a.renderer, a.bridge]), /* @__PURE__ */ E.jsxs(
    "div",
    {
      className: `mvu-cview-host mvu-cview-slot-${a.renderer.slot}${a.className ? ` ${a.className}` : ""}`,
      "data-mvu-custom-view": a.renderer.id,
      "data-mvu-custom-view-slot": a.renderer.slot,
      "data-mvu-custom-view-plugin": a.renderer.pluginId,
      children: [
        i ? /* @__PURE__ */ E.jsxs("div", { className: "mvu-cview-error", "data-mvu-custom-view-error": "true", children: [
          "视图「",
          a.renderer.title,
          "」异常：",
          i
        ] }) : null,
        /* @__PURE__ */ E.jsx("div", { ref: o, className: "mvu-cview-mount" })
      ]
    }
  );
}
function rC(a) {
  var f;
  const [o, i] = it.useState(!1), s = a.stagedDraft;
  if (!s || s.pendingFacts.length === 0)
    return null;
  const c = s.pendingFacts.length;
  return /* @__PURE__ */ E.jsxs(
    "section",
    {
      className: "mvu-staged-bar",
      "data-mvu-staged-draft": "true",
      "aria-label": "待提交本地操作暂存条",
      children: [
        /* @__PURE__ */ E.jsxs("div", { className: "mvu-staged-row", children: [
          /* @__PURE__ */ E.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-staged-summary-btn",
              "data-mvu-staged-toggle": "true",
              onClick: () => i((d) => !d),
              children: [
                /* @__PURE__ */ E.jsxs("span", { className: "mvu-pill mvu-pill-warning", children: [
                  "暂存 ",
                  c
                ] }),
                /* @__PURE__ */ E.jsx("span", { className: "mvu-staged-summary-text", children: ((f = s.pendingFacts[c - 1]) == null ? void 0 : f.summary) ?? "待随下回合提交的确定性操作" }),
                /* @__PURE__ */ E.jsx("span", { className: "mvu-drawer-meta", children: o ? "收起 ▴" : "详情 ▾" })
              ]
            }
          ),
          a.onDiscard ? /* @__PURE__ */ E.jsx(
            "button",
            {
              type: "button",
              className: "mvu-btn mvu-touch-btn mvu-btn-danger mvu-btn-compact",
              "data-mvu-staged-discard": "true",
              onClick: a.onDiscard,
              children: "撤销暂存"
            }
          ) : null
        ] }),
        o ? /* @__PURE__ */ E.jsx("ul", { className: "mvu-staged-list", "data-mvu-staged-list": "true", children: s.pendingFacts.map((d) => /* @__PURE__ */ E.jsxs("li", { className: "mvu-staged-item", children: [
          /* @__PURE__ */ E.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: d.pluginId }),
          /* @__PURE__ */ E.jsx("span", { className: "mvu-staged-item-text", children: d.summary })
        ] }, d.factId)) }) : null
      ]
    }
  );
}
function sC(a) {
  const o = a.cues ?? [], i = a.summary.split("|").map((s) => s.trim()).filter((s) => s.length > 0);
  return /* @__PURE__ */ E.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ E.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ E.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      a.budgetWarning ? /* @__PURE__ */ E.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      a.walNotice ? /* @__PURE__ */ E.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: a.walNotice }) : null
    ] }),
    /* @__PURE__ */ E.jsx("div", { className: "mvu-stage-chips", children: i.length > 0 ? i.map((s, c) => /* @__PURE__ */ E.jsx("span", { className: "mvu-chip", children: s }, `chip-${c}`)) : /* @__PURE__ */ E.jsx("span", { className: "mvu-chip", children: a.summary || "等待状态同步…" }) }),
    o.length > 0 ? /* @__PURE__ */ E.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: o.slice(0, 4).map((s, c) => /* @__PURE__ */ E.jsx("span", { className: `mvu-pill mvu-pill-${s.tone}`, children: s.tags && s.tags.length > 0 ? s.tags.join("/") : s.type }, `cue-${c}`)) }) : null
  ] });
}
function uC(a) {
  switch (a) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}
function cC(a) {
  switch (a) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function fC(a) {
  var A, V, R, q;
  const o = (((A = a.declarativePanels) == null ? void 0 : A.length) ?? 0) > 0, i = (((V = a.modules) == null ? void 0 : V.length) ?? 0) > 0 || (((R = a.realms) == null ? void 0 : R.length) ?? 0) > 0, s = (a.drawerCustomViews ?? []).filter((M) => M.slot === "drawer_tab"), c = s.length > 0, f = a.initialTab ?? (o ? "panels" : i ? "modules" : "diagnostics"), [d, m] = it.useState(f), [g, p] = it.useState(((q = s[0]) == null ? void 0 : q.id) ?? null), [v, y] = it.useState("");
  if (!a.open) return null;
  const b = Object.entries(a.pluginSummaries ?? {}), S = a.circuitStates ?? [], k = a.diagnostics ?? [], _ = a.modules ?? [], U = a.realms ?? [], J = s.find((M) => M.id === g) ?? s[0] ?? null, C = () => {
    const M = v.trim();
    !M || !a.onCreateRealm || (a.onCreateRealm(M), y(""));
  };
  return /* @__PURE__ */ E.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: a.onClose, children: /* @__PURE__ */ E.jsxs(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (M) => M.stopPropagation(),
      children: [
        /* @__PURE__ */ E.jsxs("div", { className: "mvu-drawer-header", children: [
          /* @__PURE__ */ E.jsx("h2", { className: "mvu-drawer-title", children: "控制台与抽屉" }),
          /* @__PURE__ */ E.jsx(
            "button",
            {
              type: "button",
              className: "mvu-btn mvu-touch-btn",
              "data-mvu-drawer-close": "true",
              onClick: a.onClose,
              children: "关闭"
            }
          )
        ] }),
        /* @__PURE__ */ E.jsxs("nav", { className: "mvu-drawer-tabs", role: "tablist", "aria-label": "抽屉功能页签", children: [
          /* @__PURE__ */ E.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": d === "panels",
              className: `mvu-drawer-tab${d === "panels" ? " mvu-drawer-tab-active" : ""}`,
              "data-mvu-drawer-tab": "panels",
              onClick: () => m("panels"),
              children: "操作面板"
            }
          ),
          /* @__PURE__ */ E.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": d === "modules",
              className: `mvu-drawer-tab${d === "modules" ? " mvu-drawer-tab-active" : ""}`,
              "data-mvu-drawer-tab": "modules",
              onClick: () => m("modules"),
              children: "模块/副本"
            }
          ),
          c ? /* @__PURE__ */ E.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": d === "views",
              className: `mvu-drawer-tab${d === "views" ? " mvu-drawer-tab-active" : ""}`,
              "data-mvu-drawer-tab": "views",
              onClick: () => m("views"),
              children: "扩展视图"
            }
          ) : null,
          /* @__PURE__ */ E.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": d === "diagnostics",
              className: `mvu-drawer-tab${d === "diagnostics" ? " mvu-drawer-tab-active" : ""}`,
              "data-mvu-drawer-tab": "diagnostics",
              onClick: () => m("diagnostics"),
              children: "诊断/设置"
            }
          )
        ] }),
        /* @__PURE__ */ E.jsxs("div", { className: "mvu-drawer-body", children: [
          d === "panels" ? /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "panels", children: [
            /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "声明式操作面板（0-Token 确定性操作）" }),
            /* @__PURE__ */ E.jsx(
              lC,
              {
                panels: a.declarativePanels ?? [],
                ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {}
              }
            )
          ] }) : null,
          d === "modules" ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
            /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "modules", children: [
              /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "模块热开关（关闭即 0 Token）" }),
              _.length === 0 ? /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : _.map((M) => /* @__PURE__ */ E.jsxs(
                "div",
                {
                  className: "mvu-drawer-item",
                  "data-mvu-module-item": M.pluginId,
                  children: [
                    /* @__PURE__ */ E.jsxs("div", { className: "mvu-drawer-row", children: [
                      /* @__PURE__ */ E.jsxs("div", { className: "mvu-dpanel-titles", children: [
                        /* @__PURE__ */ E.jsx("span", { className: "mvu-drawer-item-title", children: M.displayName || M.pluginId }),
                        /* @__PURE__ */ E.jsx("span", { className: "mvu-drawer-meta", children: M.pluginId })
                      ] }),
                      /* @__PURE__ */ E.jsxs("label", { className: "mvu-switch-label", children: [
                        /* @__PURE__ */ E.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: M.enabled,
                            disabled: !M.toggleable || !a.onToggleModule,
                            "data-mvu-module-toggle": M.pluginId,
                            onChange: (I) => {
                              var W;
                              return (W = a.onToggleModule) == null ? void 0 : W.call(a, M.pluginId, I.target.checked);
                            }
                          }
                        ),
                        /* @__PURE__ */ E.jsxs("span", { children: [
                          M.enabled ? "已开启" : "已休眠",
                          M.toggleable ? "" : " · 锁定"
                        ] })
                      ] })
                    ] }),
                    M.description ? /* @__PURE__ */ E.jsx("div", { className: "mvu-drawer-item-text", children: M.description }) : null,
                    /* @__PURE__ */ E.jsxs("div", { className: "mvu-stage-chips", children: [
                      /* @__PURE__ */ E.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: uC(M.scope) }),
                      /* @__PURE__ */ E.jsx(
                        "span",
                        {
                          className: `mvu-pill ${M.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                          children: M.criticality === "critical" ? "核心" : "可选"
                        }
                      ),
                      /* @__PURE__ */ E.jsx("span", { className: "mvu-pill mvu-pill-positive", children: cC(M.extractionMode) })
                    ] })
                  ]
                },
                M.pluginId
              ))
            ] }),
            /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
              /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
              U.length === 0 ? /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ E.jsx("div", { className: "mvu-realm-list", children: U.map((M) => {
                const I = M.realmId === a.activeRealmId;
                return /* @__PURE__ */ E.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `mvu-btn mvu-touch-btn mvu-realm-btn${I ? " mvu-btn-primary" : ""}`,
                    "data-mvu-realm-select": M.realmId,
                    onClick: () => {
                      var W;
                      return (W = a.onSwitchRealm) == null ? void 0 : W.call(a, M.realmId);
                    },
                    children: [
                      /* @__PURE__ */ E.jsx("span", { children: M.name }),
                      /* @__PURE__ */ E.jsx("span", { className: "mvu-pill", children: M.kind === "hub" ? "主世界" : "副本" })
                    ]
                  },
                  M.realmId
                );
              }) }),
              a.onCreateRealm ? /* @__PURE__ */ E.jsxs("div", { className: "mvu-realm-create", children: [
                /* @__PURE__ */ E.jsx(
                  "input",
                  {
                    type: "text",
                    className: "mvu-text-input",
                    "data-mvu-realm-input": "true",
                    value: v,
                    placeholder: "新建动态副本名称…",
                    onChange: (M) => y(M.target.value)
                  }
                ),
                /* @__PURE__ */ E.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                    "data-mvu-realm-create": "true",
                    disabled: !v.trim(),
                    onClick: C,
                    children: "创建"
                  }
                )
              ] }) : null
            ] }),
            a.onThemeChange ? /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
              /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
              /* @__PURE__ */ E.jsx("div", { className: "mvu-theme-grid", children: R_.map((M) => {
                const I = (a.theme ?? "default") === M.id;
                return /* @__PURE__ */ E.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `mvu-btn mvu-touch-btn mvu-theme-btn${I ? " mvu-btn-primary" : ""}`,
                    "data-mvu-theme-pick": M.id,
                    onClick: () => {
                      var W;
                      return (W = a.onThemeChange) == null ? void 0 : W.call(a, M.id);
                    },
                    children: [
                      /* @__PURE__ */ E.jsx(
                        "span",
                        {
                          className: "mvu-theme-swatch",
                          style: { background: M.palette.accent, borderColor: M.palette.gold }
                        }
                      ),
                      /* @__PURE__ */ E.jsx("span", { children: M.name })
                    ]
                  },
                  M.id
                );
              }) })
            ] }) : null,
            a.onLoadHd2dStage || a.onLoadStudioPaint ? /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "visual-packs", children: [
              /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "视觉拓展包（按需加载）" }),
              /* @__PURE__ */ E.jsxs("div", { className: "mvu-theme-grid", children: [
                a.onLoadHd2dStage ? /* @__PURE__ */ E.jsx(
                  "button",
                  {
                    type: "button",
                    className: `mvu-btn mvu-touch-btn${a.hd2dStageStatus === "ready" ? " mvu-btn-primary" : ""}`,
                    "data-mvu-load-hd2d": "true",
                    disabled: a.hd2dStageStatus === "loading",
                    onClick: a.onLoadHd2dStage,
                    children: a.hd2dStageStatus === "loading" ? "HD-2D 剧场加载中…" : a.hd2dStageStatus === "ready" ? "HD-2D 剧场已就绪" : "启用 HD-2D 剧场"
                  }
                ) : null,
                a.onLoadStudioPaint ? /* @__PURE__ */ E.jsx(
                  "button",
                  {
                    type: "button",
                    className: `mvu-btn mvu-touch-btn${a.studioPaintStatus === "ready" ? " mvu-btn-primary" : ""}`,
                    "data-mvu-load-studio": "true",
                    disabled: a.studioPaintStatus === "loading",
                    onClick: a.onLoadStudioPaint,
                    children: a.studioPaintStatus === "loading" ? "像素工坊加载中…" : a.studioPaintStatus === "ready" ? "1D 像素工坊已就绪" : "打开 1D 像素工坊"
                  }
                ) : null
              ] }),
              a.visualNotice ? /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-item-body", "data-mvu-visual-notice": "true", children: a.visualNotice }) : null
            ] }) : null,
            a.onSelectSubApiProfile ? /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-profile", children: [
              /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 连接配置（Connection Profile）" }),
              /* @__PURE__ */ E.jsxs(
                "select",
                {
                  className: "mvu-text-input",
                  "data-mvu-subapi-profile-select": "true",
                  "aria-label": "选择副 API 连接配置",
                  value: a.subApiProfileId ?? "",
                  onChange: (M) => {
                    var I;
                    return (I = a.onSelectSubApiProfile) == null ? void 0 : I.call(a, M.target.value);
                  },
                  children: [
                    /* @__PURE__ */ E.jsx("option", { value: "", children: "自动降级（酒馆默认静默通道）" }),
                    (a.subApiProfiles ?? []).map((M) => /* @__PURE__ */ E.jsx("option", { value: M.id, children: M.label }, M.id))
                  ]
                }
              ),
              /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-item-body", children: "推荐选择独立的 ConnectionManager Profile 以避免主对话上下文污染。" })
            ] }) : null
          ] }) : null,
          d === "views" && c ? /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "views", children: [
            /* @__PURE__ */ E.jsx("div", { className: "mvu-stage-chips", children: s.map((M) => /* @__PURE__ */ E.jsx(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-btn-compact${(J == null ? void 0 : J.id) === M.id ? " mvu-btn-primary" : ""}`,
                "data-mvu-cview-pick": M.id,
                onClick: () => p(M.id),
                children: M.title
              },
              M.id
            )) }),
            J && a.createCustomViewBridge ? /* @__PURE__ */ E.jsx(
              Dy,
              {
                renderer: J,
                bridge: a.createCustomViewBridge(J)
              }
            ) : /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
          ] }) : null,
          d === "diagnostics" ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
            /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
              b.length === 0 ? /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : b.map(([M, I]) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-drawer-item", children: [
                /* @__PURE__ */ E.jsx("div", { className: "mvu-drawer-item-title", children: M }),
                /* @__PURE__ */ E.jsx("div", { className: "mvu-drawer-item-text", children: I })
              ] }, M))
            ] }),
            /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
              S.length === 0 ? /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : S.map((M) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": M.pluginId, children: [
                /* @__PURE__ */ E.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ E.jsx("span", { className: "mvu-drawer-item-title", children: M.pluginId }),
                  /* @__PURE__ */ E.jsxs(
                    "span",
                    {
                      className: `mvu-pill ${M.status === "circuit_open" ? "mvu-pill-critical" : M.status === "degraded" ? "mvu-pill-warning" : "mvu-pill-positive"}`,
                      children: [
                        M.status,
                        " (",
                        M.consecutiveFailures,
                        "/",
                        M.threshold,
                        ")"
                      ]
                    }
                  )
                ] }),
                M.lastError ? /* @__PURE__ */ E.jsx("div", { className: "mvu-drawer-item-text", children: M.lastError }) : null,
                M.status === "circuit_open" && a.onResetCircuit ? /* @__PURE__ */ E.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                    onClick: () => {
                      var I;
                      return (I = a.onResetCircuit) == null ? void 0 : I.call(a, M.pluginId);
                    },
                    children: "恢复插件"
                  }
                ) : null
              ] }, M.pluginId))
            ] }),
            /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ E.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
                k.length > 0 && a.onClearDiagnostics ? /* @__PURE__ */ E.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                    "data-mvu-clear-diag": "true",
                    onClick: a.onClearDiagnostics,
                    children: "清空"
                  }
                ) : null
              ] }),
              k.length === 0 ? /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : k.slice().reverse().map((M) => /* @__PURE__ */ E.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
                /* @__PURE__ */ E.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ E.jsx("span", { className: "mvu-pill mvu-pill-critical", children: M.failureKind }),
                  /* @__PURE__ */ E.jsxs("span", { className: "mvu-drawer-meta", children: [
                    "尝试 ",
                    M.attempts,
                    " 次 · ",
                    M.elapsedMs,
                    "ms"
                  ] })
                ] }),
                /* @__PURE__ */ E.jsx("div", { className: "mvu-drawer-item-text", children: M.reason }),
                M.rawReplyPreview ? /* @__PURE__ */ E.jsx("pre", { className: "mvu-diag-pre", children: M.rawReplyPreview }) : null
              ] }, M.id))
            ] }),
            a.walNotice ? /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
              /* @__PURE__ */ E.jsx("p", { className: "mvu-drawer-item-text", children: a.walNotice })
            ] }) : null,
            /* @__PURE__ */ E.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ E.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
              /* @__PURE__ */ E.jsxs("label", { className: "mvu-toggle-row", children: [
                /* @__PURE__ */ E.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: a.externalKeyboardEnterSend,
                    onChange: (M) => a.onToggleExternalKeyboardEnterSend(M.target.checked)
                  }
                ),
                /* @__PURE__ */ E.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
              ] })
            ] })
          ] }) : null
        ] })
      ]
    }
  ) });
}
const dC = "mvu_core_studio_wal", al = "chat_entries", mC = "mvu_core_studio_wal_v1";
function gC(a) {
  return Array.isArray(a);
}
function Gf(a) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const o = globalThis.localStorage.getItem(a);
    if (!o) return [];
    const i = JSON.parse(o);
    return gC(i) ? i : [];
  } catch {
    return [];
  }
}
function yp(a, o) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(a, JSON.stringify(o)), !0);
  } catch {
    return !1;
  }
}
function hC(a) {
  return new Promise((o, i) => {
    if (typeof globalThis.indexedDB > "u") {
      i(new Error("IndexedDB unavailable"));
      return;
    }
    const s = globalThis.indexedDB.open(a, 1);
    s.onupgradeneeded = () => {
      const c = s.result;
      c.objectStoreNames.contains(al) || c.createObjectStore(al, { keyPath: "chatId" });
    }, s.onsuccess = () => o(s.result), s.onerror = () => i(s.error ?? new Error("IndexedDB open failed"));
  });
}
function bp(a, o) {
  return new Promise((i, s) => {
    const d = a.transaction(al, "readonly").objectStore(al).get(o);
    d.onsuccess = () => {
      const m = d.result;
      i(m && Array.isArray(m.entries) ? m.entries : []);
    }, d.onerror = () => s(d.error ?? new Error("IndexedDB get failed"));
  });
}
function vC(a, o) {
  return new Promise((i, s) => {
    const d = a.transaction(al, "readwrite").objectStore(al).put(o);
    d.onsuccess = () => i(), d.onerror = () => s(d.error ?? new Error("IndexedDB put failed"));
  });
}
function pC(a, o) {
  return new Promise((i, s) => {
    const d = a.transaction(al, "readwrite").objectStore(al).delete(o);
    d.onsuccess = () => i(), d.onerror = () => s(d.error ?? new Error("IndexedDB delete failed"));
  });
}
function yC(a = {}) {
  const o = a.dbName ?? dC, i = a.localStorageKey ?? mC, s = a.maxPerChat ?? od, c = Math.min(
    Zf,
    a.globalLruCap ?? Zf
  );
  let f = !a.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function p() {
    if (f !== "indexeddb") return null;
    d || (d = hC(o).then((_) => (m = _, _)));
    try {
      return await d;
    } catch {
      return f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, null;
    }
  }
  async function v(_) {
    const U = await p();
    if (U)
      try {
        const C = await bp(U, _.chatId), A = Ff(C, _, s);
        await vC(U, { chatId: _.chatId, entries: A });
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const C = Gf(i), A = o1(C, _, c);
      if (yp(i, A)) return;
      f = "memory";
    }
    const J = g.get(_.chatId) ?? [];
    g.set(_.chatId, Ff(J, _, s));
  }
  async function y(_) {
    const U = await p();
    if (U)
      try {
        return await bp(U, _);
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return f === "localstorage" ? Gf(i).filter((J) => J.chatId === _) : g.get(_) ?? [];
  }
  async function b(_) {
    const U = await p();
    if (U)
      try {
        await pC(U, _);
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const J = Gf(i).filter((C) => C.chatId !== _);
      yp(i, J);
      return;
    }
    g.delete(_);
  }
  async function S(_, U) {
    const J = await y(_), C = u1(J, _, U);
    return J.length > 0 && C.discards.length === J.length && await b(_), C;
  }
  function k() {
    m && (m.close(), m = null), d = null, g.clear();
  }
  return {
    getBackend: () => f,
    append: v,
    listForChat: y,
    clearChat: b,
    recoverForChat: S,
    dispose: k
  };
}
var Yf = { exports: {} }, Bo = {}, Xf = { exports: {} }, Pf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xp;
function bC() {
  return xp || (xp = 1, (function(a) {
    function o(K, w) {
      var X = K.length;
      K.push(w);
      e: for (; 0 < X; ) {
        var ce = X - 1 >>> 1, P = K[ce];
        if (0 < c(P, w))
          K[ce] = w, K[X] = P, X = ce;
        else break e;
      }
    }
    function i(K) {
      return K.length === 0 ? null : K[0];
    }
    function s(K) {
      if (K.length === 0) return null;
      var w = K[0], X = K.pop();
      if (X !== w) {
        K[0] = X;
        e: for (var ce = 0, P = K.length, me = P >>> 1; ce < me; ) {
          var ve = 2 * (ce + 1) - 1, be = K[ve], T = ve + 1, B = K[T];
          if (0 > c(be, X))
            T < P && 0 > c(B, be) ? (K[ce] = B, K[T] = X, ce = T) : (K[ce] = be, K[ve] = X, ce = ve);
          else if (T < P && 0 > c(B, X))
            K[ce] = B, K[T] = X, ce = T;
          else break e;
        }
      }
      return w;
    }
    function c(K, w) {
      var X = K.sortIndex - w.sortIndex;
      return X !== 0 ? X : K.id - w.id;
    }
    if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      a.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, m = d.now();
      a.unstable_now = function() {
        return d.now() - m;
      };
    }
    var g = [], p = [], v = 1, y = null, b = 3, S = !1, k = !1, _ = !1, U = !1, J = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, A = typeof setImmediate < "u" ? setImmediate : null;
    function V(K) {
      for (var w = i(p); w !== null; ) {
        if (w.callback === null) s(p);
        else if (w.startTime <= K)
          s(p), w.sortIndex = w.expirationTime, o(g, w);
        else break;
        w = i(p);
      }
    }
    function R(K) {
      if (_ = !1, V(K), !k)
        if (i(g) !== null)
          k = !0, q || (q = !0, ae());
        else {
          var w = i(p);
          w !== null && fe(R, w.startTime - K);
        }
    }
    var q = !1, M = -1, I = 5, W = -1;
    function ee() {
      return U ? !0 : !(a.unstable_now() - W < I);
    }
    function ue() {
      if (U = !1, q) {
        var K = a.unstable_now();
        W = K;
        var w = !0;
        try {
          e: {
            k = !1, _ && (_ = !1, C(M), M = -1), S = !0;
            var X = b;
            try {
              t: {
                for (V(K), y = i(g); y !== null && !(y.expirationTime > K && ee()); ) {
                  var ce = y.callback;
                  if (typeof ce == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var P = ce(
                      y.expirationTime <= K
                    );
                    if (K = a.unstable_now(), typeof P == "function") {
                      y.callback = P, V(K), w = !0;
                      break t;
                    }
                    y === i(g) && s(g), V(K);
                  } else s(g);
                  y = i(g);
                }
                if (y !== null) w = !0;
                else {
                  var me = i(p);
                  me !== null && fe(
                    R,
                    me.startTime - K
                  ), w = !1;
                }
              }
              break e;
            } finally {
              y = null, b = X, S = !1;
            }
            w = void 0;
          }
        } finally {
          w ? ae() : q = !1;
        }
      }
    }
    var ae;
    if (typeof A == "function")
      ae = function() {
        A(ue);
      };
    else if (typeof MessageChannel < "u") {
      var Q = new MessageChannel(), ie = Q.port2;
      Q.port1.onmessage = ue, ae = function() {
        ie.postMessage(null);
      };
    } else
      ae = function() {
        J(ue, 0);
      };
    function fe(K, w) {
      M = J(function() {
        K(a.unstable_now());
      }, w);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(K) {
      K.callback = null;
    }, a.unstable_forceFrameRate = function(K) {
      0 > K || 125 < K ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : I = 0 < K ? Math.floor(1e3 / K) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, a.unstable_next = function(K) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var w = 3;
          break;
        default:
          w = b;
      }
      var X = b;
      b = w;
      try {
        return K();
      } finally {
        b = X;
      }
    }, a.unstable_requestPaint = function() {
      U = !0;
    }, a.unstable_runWithPriority = function(K, w) {
      switch (K) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          K = 3;
      }
      var X = b;
      b = K;
      try {
        return w();
      } finally {
        b = X;
      }
    }, a.unstable_scheduleCallback = function(K, w, X) {
      var ce = a.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? ce + X : ce) : X = ce, K) {
        case 1:
          var P = -1;
          break;
        case 2:
          P = 250;
          break;
        case 5:
          P = 1073741823;
          break;
        case 4:
          P = 1e4;
          break;
        default:
          P = 5e3;
      }
      return P = X + P, K = {
        id: v++,
        callback: w,
        priorityLevel: K,
        startTime: X,
        expirationTime: P,
        sortIndex: -1
      }, X > ce ? (K.sortIndex = X, o(p, K), i(g) === null && K === i(p) && (_ ? (C(M), M = -1) : _ = !0, fe(R, X - ce))) : (K.sortIndex = P, o(g, K), k || S || (k = !0, q || (q = !0, ae()))), K;
    }, a.unstable_shouldYield = ee, a.unstable_wrapCallback = function(K) {
      var w = b;
      return function() {
        var X = b;
        b = w;
        try {
          return K.apply(this, arguments);
        } finally {
          b = X;
        }
      };
    };
  })(Pf)), Pf;
}
var Sp;
function xC() {
  return Sp || (Sp = 1, Xf.exports = bC()), Xf.exports;
}
var Kf = { exports: {} }, Rt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ep;
function SC() {
  if (Ep) return Rt;
  Ep = 1;
  var a = Cd();
  function o(v) {
    var y = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        y += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + v + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function i() {
  }
  var s = {
    d: {
      f: i,
      r: function() {
        throw Error(o(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i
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
  var g = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(v, y) {
    if (v === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return Rt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, Rt.browser = function(v) {
    return { $$typeof: f, _reason: v };
  }, Rt.createPortal = function(v, y) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(o(299));
    return m(v, y, null, b);
  }, Rt.flushSync = function(v) {
    var y = g.T, b = s.p;
    try {
      if (g.T = null, s.p = 2, v) return v();
    } finally {
      g.T = y, s.p = b, s.d.f();
    }
  }, Rt.preconnect = function(v, y) {
    typeof v == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, s.d.C(v, y));
  }, Rt.prefetchDNS = function(v) {
    typeof v == "string" && s.d.D(v);
  }, Rt.preinit = function(v, y) {
    if (typeof v == "string" && y && typeof y.as == "string") {
      var b = y.as, S = p(b, y.crossOrigin), k = typeof y.integrity == "string" ? y.integrity : void 0, _ = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      b === "style" ? s.d.S(
        v,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: S,
          integrity: k,
          fetchPriority: _
        }
      ) : b === "script" && s.d.X(v, {
        crossOrigin: S,
        integrity: k,
        fetchPriority: _,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Rt.preinitModule = function(v, y) {
    if (typeof v == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var b = p(
            y.as,
            y.crossOrigin
          );
          s.d.M(v, {
            crossOrigin: b,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && s.d.M(v);
  }, Rt.preload = function(v, y) {
    if (typeof v == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var b = y.as, S = p(b, y.crossOrigin);
      s.d.L(v, b, {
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
  }, Rt.preloadModule = function(v, y) {
    if (typeof v == "string")
      if (y) {
        var b = p(y.as, y.crossOrigin);
        s.d.m(v, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: b,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else s.d.m(v);
  }, Rt.requestFormReset = function(v) {
    s.d.r(v);
  }, Rt.unstable_batchedUpdates = function(v, y) {
    return v(y);
  }, Rt.useFormState = function(v, y, b) {
    return g.H.useFormState(v, y, b);
  }, Rt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Rt.version = "19.3.1", Rt;
}
var _p;
function EC() {
  if (_p) return Kf.exports;
  _p = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (o) {
        console.error(o);
      }
  }
  return a(), Kf.exports = SC(), Kf.exports;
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
var Cp;
function _C() {
  if (Cp) return Bo;
  Cp = 1;
  var a = xC(), o = Cd(), i = EC();
  function s(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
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
      throw Error(s(188));
  }
  function p(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, l = t; ; ) {
      var r = n.return;
      if (r === null) break;
      var u = r.alternate;
      if (u === null) {
        if (l = r.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (r.child === u.child) {
        for (u = r.child; u; ) {
          if (u === n) return g(r), e;
          if (u === l) return g(r), t;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== l.return) n = r, l = u;
      else {
        for (var h = !1, x = r.child; x; ) {
          if (x === n) {
            h = !0, n = r, l = u;
            break;
          }
          if (x === l) {
            h = !0, l = r, n = u;
            break;
          }
          x = x.sibling;
        }
        if (!h) {
          for (x = u.child; x; ) {
            if (x === n) {
              h = !0, n = u, l = r;
              break;
            }
            if (x === l) {
              h = !0, l = u, n = r;
              break;
            }
            x = x.sibling;
          }
          if (!h) throw Error(s(189));
        }
      }
      if (n.alternate !== l) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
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
  function y(e, t, n, l, r, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, l, r, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        t,
        n,
        l,
        r,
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
  function k(e) {
    var t = [null, null], n = b(e);
    return n === null || _(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function _(e, t, n, l) {
    for (; n !== null; ) {
      if (n === t) l.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (l.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && _(
        e,
        t,
        n.child,
        l
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function U(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var J = null, C = null;
  function A(e, t, n) {
    return e === n ? !0 : e === t ? (J = e, !0) : !1;
  }
  function V(e, t, n) {
    return e === n ? (C = e, !1) : e === t ? (C !== null && (J = e), !0) : !1;
  }
  function R(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function q(e, t, n) {
    for (var l = 0, r = e; r; r = n(r)) l++;
    r = 0;
    for (var u = t; u; u = n(u)) r++;
    for (; 0 < l - r; ) e = n(e), l--;
    for (; 0 < r - l; ) t = n(t), r--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var M = Object.assign, I = Symbol.for("react.element"), W = Symbol.for("react.transitional.element"), ee = Symbol.for("react.portal"), ue = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), Q = Symbol.for("react.profiler"), ie = Symbol.for("react.consumer"), fe = Symbol.for("react.context"), K = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), X = Symbol.for("react.suspense_list"), ce = Symbol.for("react.memo"), P = Symbol.for("react.lazy"), me = Symbol.for("react.activity"), ve = Symbol.for("react.legacy_hidden"), be = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), B = Symbol.for("react.recoverable"), ne = Symbol.iterator;
  function se(e) {
    return e === null || typeof e != "object" ? null : (e = ne && e[ne] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var O = Symbol.for("react.client.reference");
  function ge(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === O ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ue:
        return "Fragment";
      case Q:
        return "Profiler";
      case ae:
        return "StrictMode";
      case w:
        return "Suspense";
      case X:
        return "SuspenseList";
      case me:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ee:
          return "Portal";
        case fe:
          return e.displayName || "Context";
        case ie:
          return (e._context.displayName || "Context") + ".Consumer";
        case K:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ce:
          return t = e.displayName || null, t !== null ? t : ge(e.type) || "Memo";
        case P:
          t = e._payload, e = e._init;
          try {
            return ge(e(t));
          } catch {
          }
      }
    return null;
  }
  var pe = Array.isArray, re = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Te = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, et = [], yt = -1;
  function Je(e) {
    return { current: e };
  }
  function qe(e) {
    0 > yt || (e.current = et[yt], et[yt] = null, yt--);
  }
  function Ae(e, t) {
    yt++, et[yt] = e.current, e.current = t;
  }
  var ct = Je(null), Qt = Je(null), At = Je(null), _n = Je(null);
  function $n(e, t) {
    switch (Ae(At, t), Ae(Qt, e), Ae(ct, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Zh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Zh(t), e = Fh(t, e);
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
    qe(ct), Ae(ct, e);
  }
  function mn() {
    qe(ct), qe(Qt), qe(At);
  }
  function ta(e) {
    var t = e.memoizedState;
    t !== null && (Mi._currentValue = t.memoizedState, Ae(_n, e)), t = ct.current;
    var n = Fh(t, e.type);
    t !== n && (Ae(Qt, e), Ae(ct, n));
  }
  function _e(e) {
    Qt.current === e && (qe(ct), qe(Qt)), _n.current === e && (qe(_n), Mi._currentValue = Te);
  }
  var Ie, ot;
  function Ht(e) {
    if (Ie === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Ie = t && t[1] || "", ot = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ie + e + ot;
  }
  var Un = !1;
  function Ln(e, t) {
    if (!e || Un) return "";
    Un = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var F = function() {
                throw Error();
              };
              if (Object.defineProperty(F.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(F, []);
                } catch (de) {
                  var j = de;
                }
                Reflect.construct(e, [], F);
              } else {
                try {
                  F.call();
                } catch (de) {
                  j = de;
                }
                F = !1;
                try {
                  var H = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), F = !0, new e();
                } finally {
                  F && (H !== void 0 ? Object.defineProperty(e.prototype, "props", H) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (de) {
                j = de;
              }
              (F = e()) && typeof F.catch == "function" && F.catch(function() {
              });
            }
          } catch (de) {
            if (de && j && typeof de.stack == "string")
              return [de.stack, j.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      r && r.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = l.DetermineComponentFrameRoot(), h = u[0], x = u[1];
      if (h && x) {
        var N = h.split(`
`), $ = x.split(`
`);
        for (r = l = 0; l < N.length && !N[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; r < $.length && !$[r].includes(
          "DetermineComponentFrameRoot"
        ); )
          r++;
        if (l === N.length || r === $.length)
          for (l = N.length - 1, r = $.length - 1; 1 <= l && 0 <= r && N[l] !== $[r]; )
            r--;
        for (; 1 <= l && 0 <= r; l--, r--)
          if (N[l] !== $[r]) {
            if (l !== 1 || r !== 1)
              do
                if (l--, r--, 0 > r || N[l] !== $[r]) {
                  var G = `
` + N[l].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= l && 0 <= r);
            break;
          }
      }
    } finally {
      Un = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Ht(n) : "";
  }
  function iu(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ht(e.type);
      case 16:
        return Ht("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ht("Suspense Fallback") : Ht("Suspense");
      case 19:
        return Ht("SuspenseList");
      case 0:
      case 15:
        return Ln(e.type, !1);
      case 11:
        return Ln(e.type.render, !1);
      case 1:
        return Ln(e.type, !0);
      case 31:
        return Ht("Activity");
      case 30:
        return Ht("ViewTransition");
      default:
        return "";
    }
  }
  function tr(e) {
    try {
      var t = "", n = null;
      do
        t += iu(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Bn = Object.prototype.hasOwnProperty, $l = a.unstable_scheduleCallback, Ul = a.unstable_cancelCallback, nr = a.unstable_shouldYield, ar = a.unstable_requestPaint, Lt = a.unstable_now, lr = a.unstable_getCurrentPriorityLevel, qt = a.unstable_ImmediatePriority, Ll = a.unstable_UserBlockingPriority, Hi = a.unstable_NormalPriority, Ad = a.unstable_LowPriority, qi = a.unstable_IdlePriority, Y = a.log, te = a.unstable_setDisableYieldValue, oe = null, xe = null;
  function ze(e) {
    if (typeof Y == "function" && te(e), xe && typeof xe.setStrictMode == "function")
      try {
        xe.setStrictMode(oe, e);
      } catch {
      }
  }
  var Ve = Math.clz32 ? Math.clz32 : Tt, tt = Math.log, Ke = Math.LN2;
  function Tt(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (tt(e) / Ke | 0) | 0;
  }
  var Cn = 256, Bl = 262144, Ca = 4194304;
  function na(e) {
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
  function Hl(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var r = 0, u = e.suspendedLanes, h = e.pingedLanes;
    e = e.warmLanes;
    var x = l & 134217727;
    return x !== 0 ? (l = x & ~u, l !== 0 ? r = na(l) : (h &= x, h !== 0 ? r = na(h) : n || (n = x & ~e, n !== 0 && (r = na(n))))) : (x = l & ~u, x !== 0 ? r = na(x) : h !== 0 ? r = na(h) : n || (n = l & ~e, n !== 0 && (r = na(n)))), r === 0 ? 0 : t !== 0 && t !== r && (t & u) === 0 && (u = r & -r, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : r;
  }
  function Aa(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Hn(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var l = 31 - Ve(n), r = 1 << l;
        t |= e[l], n &= ~r;
      }
    return t;
  }
  function An(e, t) {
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
  function ll() {
    var e = Ca;
    return Ca <<= 1, (Ca & 62914560) === 0 && (Ca = 4194304), e;
  }
  function ql(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ta(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ou(e, t, n, l, r, u) {
    var h = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var x = e.entanglements, N = e.expirationTimes, $ = e.hiddenUpdates;
    for (n = h & ~n; 0 < n; ) {
      var G = 31 - Ve(n), F = 1 << G;
      x[G] = 0, N[G] = -1;
      var j = $[G];
      if (j !== null)
        for ($[G] = null, G = 0; G < j.length; G++) {
          var H = j[G];
          H !== null && (H.lane &= -536870913);
        }
      n &= ~F;
    }
    l !== 0 && It(e, l, 0), u !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(h & ~t));
  }
  function It(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Ve(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function Na(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - Ve(n), r = 1 << l;
      r & t | e[l] & t && (e[l] |= t), n &= ~r;
    }
  }
  function Td(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : ru(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function ru(e) {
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
  function su(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Nd() {
    var e = le.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : jv(e.type));
  }
  function Md(e, t) {
    var n = le.p;
    try {
      return le.p = e, t();
    } finally {
      le.p = n;
    }
  }
  var aa = Math.random().toString(36).slice(2), Nt = "__reactFiber$" + aa, Zt = "__reactProps$" + aa, Il = "__reactContainer$" + aa, kd = "__reactEvents$" + aa, jy = "__reactListeners$" + aa, zy = "__reactHandles$" + aa, Dd = "__reactResources$" + aa, Ii = "__reactMarker$" + aa, ir = "__reactLoad$" + aa;
  function or(e) {
    delete e[Nt], delete e[Zt], delete e[jy], delete e[zy];
  }
  function il(e) {
    var t;
    if (t = e[Nt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Il] || n[Nt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = gv(e); e !== null; ) {
            if (n = e[Nt]) return n;
            e = gv(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Vl(e) {
    if (e = e[Nt] || e[Il]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Vi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Gl(e) {
    var t = e[Dd];
    return t || (t = e[Dd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function xt(e) {
    e[Ii] = !0;
  }
  function Od(e) {
    e[ir] = void 0;
  }
  var wd = /* @__PURE__ */ new Set(), Rd = {};
  function ol(e, t) {
    Yl(e, t), Yl(e + "Capture", t);
  }
  function Yl(e, t) {
    for (Rd[e] = t, e = 0; e < t.length; e++)
      wd.add(t[e]);
  }
  var $y = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), jd = {}, zd = {};
  function Uy(e) {
    return Bn.call(zd, e) ? !0 : Bn.call(jd, e) ? !1 : $y.test(e) ? zd[e] = !0 : (jd[e] = !0, !1);
  }
  var Le = !1;
  function $d() {
    var e = Le;
    return Le = !1, e;
  }
  function rr(e, t, n) {
    if (Uy(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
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
        e.setAttribute(t, n);
      }
  }
  function sr(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function la(e, t, n, l) {
    if (l === null) e.removeAttribute(n);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, l);
    }
  }
  function ln(e) {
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
  function Ud(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ly(e, t, n) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var r = l.get, u = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return r.call(this);
        },
        set: function(h) {
          n = "" + h, u.call(this, h);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(h) {
          n = "" + h;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function uu(e) {
    if (!e._valueTracker) {
      var t = Ud(e) ? "checked" : "value";
      e._valueTracker = Ly(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Ld(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = Ud(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  var By = /[\n"\\]/g;
  function gn(e) {
    return e.replace(
      By,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function cu(e, t, n, l, r, u, h, x) {
    e.name = "", h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"), t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + ln(t)) : e.value !== "" + ln(t) && (e.value = "" + ln(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"), t != null ? h === "number" && e.value == t ? fu(e, ln(e.value)) : fu(e, ln(t)) : n != null ? fu(e, ln(n)) : l != null && e.removeAttribute("value"), r == null && u != null && (e.defaultChecked = !!u), r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + ln(x) : e.removeAttribute("name");
  }
  function Bd(e, t, n, l, r, u, h, x) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        uu(e);
        return;
      }
      n = n != null ? "" + ln(n) : "", t = t != null ? "" + ln(t) : n, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? r, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = x ? e.checked : !!l, e.defaultChecked = !!l, h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h), uu(e);
  }
  function fu(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Xl(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var r = 0; r < n.length; r++)
        t["$" + n[r]] = !0;
      for (n = 0; n < e.length; n++)
        r = t.hasOwnProperty("$" + e[n].value), e[n].selected !== r && (e[n].selected = r), r && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ln(n), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === n) {
          e[r].selected = !0, l && (e[r].defaultSelected = !0);
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Hd(e, t, n) {
    if (t != null && (t = "" + ln(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + ln(n) : "";
  }
  function qd(e, t, n, l) {
    if (t == null) {
      if (l != null) {
        if (n != null) throw Error(s(92));
        if (pe(l)) {
          if (1 < l.length) throw Error(s(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), t = n;
    }
    n = ln(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), uu(e);
  }
  function Pl(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Hy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Id(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Hy.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Vd(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", Le = !0);
      for (var r in t)
        l = t[r], t.hasOwnProperty(r) && n[r] !== l && (Id(e, r, l), Le = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Id(e, u, t[u]);
  }
  function du(e) {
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
  var qy = /* @__PURE__ */ new Map([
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
  ]), Iy = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ur(e) {
    return Iy.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function qn() {
  }
  var mu = null;
  function gu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Kl = null, Ql = null;
  function Gd(e) {
    var t = Vl(e);
    if (t && (e = t.stateNode)) {
      var n = e[Zt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (cu(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + gn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var r = l[Zt] || null;
                if (!r) throw Error(s(90));
                cu(
                  l,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              l = n[t], l.form === e.form && Ld(l);
          }
          break e;
        case "textarea":
          Hd(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Xl(e, !!n.multiple, t, !1);
      }
    }
  }
  var hu = !1;
  function Yd(e, t, n) {
    if (hu) return e(t, n);
    hu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (hu = !1, (Kl !== null || Ql !== null) && (us(), Kl && (t = Kl, e = Ql, Ql = Kl = null, Gd(t), e)))
        for (t = 0; t < e.length; t++) Gd(e[t]);
    }
  }
  function Gi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = n[Zt] || null;
    if (l === null) return null;
    n = l[t];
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
    if (n && typeof n != "function")
      throw Error(
        s(231, t, typeof n)
      );
    return n;
  }
  var ia = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), vu = !1;
  if (ia)
    try {
      var Yi = {};
      Object.defineProperty(Yi, "passive", {
        get: function() {
          vu = !0;
        }
      }), window.addEventListener("test", Yi, Yi), window.removeEventListener("test", Yi, Yi);
    } catch {
      vu = !1;
    }
  var Ma = null, pu = null, cr = null;
  function Xd() {
    if (cr) return cr;
    var e, t = pu, n = t.length, l, r = "value" in Ma ? Ma.value : Ma.textContent, u = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++) ;
    var h = n - e;
    for (l = 1; l <= h && t[n - l] === r[u - l]; l++) ;
    return cr = r.slice(e, 1 < l ? 1 - l : void 0);
  }
  function fr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function dr() {
    return !0;
  }
  function Pd() {
    return !1;
  }
  function Vt(e) {
    function t(n, l, r, u, h) {
      this._reactName = n, this._targetInst = r, this.type = l, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(u) : u[x]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? dr : Pd, this.isPropagationStopped = Pd, this;
    }
    return M(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = dr);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = dr);
      },
      persist: function() {
      },
      isPersistent: dr
    }), t;
  }
  var ka = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, mr = Vt(ka), Xi = M({}, ka, { view: 0, detail: 0 }), Vy = Vt(Xi), yu, bu, Pi, gr = M({}, Xi, {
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
    getModifierState: Su,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Pi && (Pi && e.type === "mousemove" ? (yu = e.screenX - Pi.screenX, bu = e.screenY - Pi.screenY) : bu = yu = 0, Pi = e), yu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : bu;
    }
  }), Kd = Vt(gr), Gy = M({}, gr, { dataTransfer: 0 }), Yy = Vt(Gy), Xy = M({}, Xi, { relatedTarget: 0 }), xu = Vt(Xy), Py = M({}, ka, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ky = Vt(Py), Qy = M({}, ka, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Zy = Vt(Qy), Fy = M({}, ka, { data: 0 }), Qd = Vt(Fy), Jy = {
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
  }, Wy = {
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
  }, e0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function t0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = e0[e]) ? !!t[e] : !1;
  }
  function Su() {
    return t0;
  }
  var n0 = M({}, Xi, {
    key: function(e) {
      if (e.key) {
        var t = Jy[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = fr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Wy[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Su,
    charCode: function(e) {
      return e.type === "keypress" ? fr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? fr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), a0 = Vt(n0), l0 = M({}, gr, {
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
  }), Zd = Vt(l0), i0 = M({}, ka, { submitter: 0 }), o0 = Vt(i0), r0 = M({}, Xi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Su
  }), s0 = Vt(r0), u0 = M({}, ka, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), c0 = Vt(u0), f0 = M({}, gr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), d0 = Vt(f0), m0 = M({}, ka, {
    newState: 0,
    oldState: 0,
    source: 0
  }), g0 = Vt(m0), h0 = [9, 13, 27, 32], Eu = ia && "CompositionEvent" in window, Ki = null;
  ia && "documentMode" in document && (Ki = document.documentMode);
  var v0 = ia && "TextEvent" in window && !Ki, Fd = ia && (!Eu || Ki && 8 < Ki && 11 >= Ki), Jd = " ", Wd = !1;
  function em(e, t) {
    switch (e) {
      case "keyup":
        return h0.indexOf(t.keyCode) !== -1;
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
  function tm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Zl = !1;
  function p0(e, t) {
    switch (e) {
      case "compositionend":
        return tm(t);
      case "keypress":
        return t.which !== 32 ? null : (Wd = !0, Jd);
      case "textInput":
        return e = t.data, e === Jd && Wd ? null : e;
      default:
        return null;
    }
  }
  function y0(e, t) {
    if (Zl)
      return e === "compositionend" || !Eu && em(e, t) ? (e = Xd(), cr = pu = Ma = null, Zl = !1, e) : null;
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
        return Fd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var b0 = {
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
  function nm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!b0[e.type] : t === "textarea";
  }
  function am(e, t, n, l) {
    Kl ? Ql ? Ql.push(l) : Ql = [l] : Kl = l, t = hs(t, "onChange"), 0 < t.length && (n = new mr(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var Qi = null, Zi = null;
  function x0(e) {
    Gh(e, 0);
  }
  function hr(e) {
    var t = Vi(e);
    if (Ld(t)) return e;
  }
  function lm(e, t) {
    if (e === "change") return t;
  }
  var im = !1;
  if (ia) {
    var _u;
    if (ia) {
      var Cu = "oninput" in document;
      if (!Cu) {
        var om = document.createElement("div");
        om.setAttribute("oninput", "return;"), Cu = typeof om.oninput == "function";
      }
      _u = Cu;
    } else _u = !1;
    im = _u && (!document.documentMode || 9 < document.documentMode);
  }
  function rm() {
    Qi && (Qi.detachEvent("onpropertychange", sm), Zi = Qi = null);
  }
  function sm(e) {
    if (e.propertyName === "value" && hr(Zi)) {
      var t = [];
      am(
        t,
        Zi,
        e,
        gu(e)
      ), Yd(x0, t);
    }
  }
  function S0(e, t, n) {
    e === "focusin" ? (rm(), Qi = t, Zi = n, Qi.attachEvent("onpropertychange", sm)) : e === "focusout" && rm();
  }
  function E0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return hr(Zi);
  }
  function _0(e, t) {
    if (e === "click") return hr(t);
  }
  function C0(e, t) {
    if (e === "input" || e === "change")
      return hr(t);
  }
  function A0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var on = typeof Object.is == "function" ? Object.is : A0;
  function Fi(e, t) {
    if (on(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var r = n[l];
      if (!Bn.call(t, r) || !on(e[r], t[r]))
        return !1;
    }
    return !0;
  }
  function Au(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function um(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function cm(e, t) {
    var n = um(e);
    e = 0;
    for (var l; n; ) {
      if (n.nodeType === 3) {
        if (l = e + n.textContent.length, e <= t && l >= t)
          return { node: n, offset: t - e };
        e = l;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = um(n);
    }
  }
  function fm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? fm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function dm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Au(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Au(e.document);
    }
    return t;
  }
  function Tu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var T0 = ia && "documentMode" in document && 11 >= document.documentMode, Fl = null, Nu = null, Ji = null, Mu = !1;
  function mm(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Mu || Fl == null || Fl !== Au(l) || (l = Fl, "selectionStart" in l && Tu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Ji && Fi(Ji, l) || (Ji = l, l = hs(Nu, "onSelect"), 0 < l.length && (t = new mr(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: l }), t.target = Fl)));
  }
  function rl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Jl = {
    animationend: rl("Animation", "AnimationEnd"),
    animationiteration: rl("Animation", "AnimationIteration"),
    animationstart: rl("Animation", "AnimationStart"),
    transitionrun: rl("Transition", "TransitionRun"),
    transitionstart: rl("Transition", "TransitionStart"),
    transitioncancel: rl("Transition", "TransitionCancel"),
    transitionend: rl("Transition", "TransitionEnd")
  }, ku = {}, gm = {};
  ia && (gm = document.createElement("div").style, "AnimationEvent" in window || (delete Jl.animationend.animation, delete Jl.animationiteration.animation, delete Jl.animationstart.animation), "TransitionEvent" in window || delete Jl.transitionend.transition);
  function sl(e) {
    if (ku[e]) return ku[e];
    if (!Jl[e]) return e;
    var t = Jl[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in gm)
        return ku[e] = t[n];
    return e;
  }
  var hm = sl("animationend"), vm = sl("animationiteration"), pm = sl("animationstart"), N0 = sl("transitionrun"), M0 = sl("transitionstart"), k0 = sl("transitioncancel"), ym = sl("transitionend"), bm = /* @__PURE__ */ new Map(), Du = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Du.push("scrollEnd");
  function Tn(e, t) {
    bm.set(e, t), ol(t, [e]);
  }
  var D0 = 0;
  function oa(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Dn.identifierPrefix;
    var n = D0++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function xm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = yi;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = e[n[l]];
        if (r != null) {
          if (r === "none") return "none";
          t = t == null ? r : t + (" " + r);
        }
      }
    return t ?? e.default;
  }
  function ra(e, t) {
    return e = xm(e), t = xm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var vr = typeof reportError == "function" ? reportError : function(e) {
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
  }, hn = [], Wl = 0, Ou = 0;
  function pr() {
    for (var e = Wl, t = Ou = Wl = 0; t < e; ) {
      var n = hn[t];
      hn[t++] = null;
      var l = hn[t];
      hn[t++] = null;
      var r = hn[t];
      hn[t++] = null;
      var u = hn[t];
      if (hn[t++] = null, l !== null && r !== null) {
        var h = l.pending;
        h === null ? r.next = r : (r.next = h.next, h.next = r), l.pending = r;
      }
      u !== 0 && Sm(n, r, u);
    }
  }
  function yr(e, t, n, l) {
    hn[Wl++] = e, hn[Wl++] = t, hn[Wl++] = n, hn[Wl++] = l, Ou |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function wu(e, t, n, l) {
    return yr(e, t, n, l), br(e);
  }
  function ul(e, t) {
    return yr(e, null, null, t), br(e);
  }
  function Sm(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var r = !1, u = e.return; u !== null; )
      u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (r = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, r && t !== null && (r = 31 - Ve(n), e = u.hiddenUpdates, l = e[r], l === null ? e[r] = [t] : l.push(t), t.lane = n | 536870912), u) : null;
  }
  function br(e) {
    if (50 < So)
      throw So = 0, ss = null, Error(s(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ei = {};
  function O0(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ft(e, t, n, l) {
    return new O0(e, t, n, l);
  }
  function Ru(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function sa(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ft(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Em(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function xr(e, t, n, l, r, u) {
    var h = 0;
    if (l = e, typeof l == "function") Ru(l) && (h = 1);
    else if (typeof l == "string")
      h = ix(
        e,
        n,
        ct.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case me:
          return e = Ft(31, n, t, r), e.elementType = me, e.lanes = u, e;
        case ue:
          return cl(n.children, r, u, t);
        case ae:
          h = 8, r |= 24;
          break;
        case Q:
          return e = Ft(12, n, t, r | 2), e.elementType = Q, e.lanes = u, e;
        case w:
          return e = Ft(13, n, t, r), e.elementType = w, e.lanes = u, e;
        case X:
          return e = Ft(19, n, t, r), e.elementType = X, e.lanes = u, e;
        case ve:
        case T:
          return e = r | 32, e = Ft(30, n, t, e), e.elementType = T, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case fe:
                h = 10;
                break e;
              case ie:
                h = 9;
                break e;
              case K:
                h = 11;
                break e;
              case ce:
                h = 14;
                break e;
              case P:
                h = 16, l = null;
                break e;
            }
          h = 29, n = Error(
            s(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Ft(h, n, t, r), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function cl(e, t, n, l) {
    return e = Ft(7, e, l, t), e.lanes = n, e;
  }
  function ju(e, t, n) {
    return e = Ft(6, e, null, t), e.lanes = n, e;
  }
  function _m(e) {
    var t = Ft(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function zu(e, t, n) {
    return t = Ft(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Cm = /* @__PURE__ */ new WeakMap();
  function vn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Cm.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: tr(t)
      }, Cm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: tr(t)
    };
  }
  var ti = [], ni = 0, Sr = null, Wi = 0, pn = [], yn = 0, Da = null, In = 1, Vn = "";
  function ua(e, t) {
    ti[ni++] = Wi, ti[ni++] = Sr, Sr = e, Wi = t;
  }
  function Am(e, t, n) {
    pn[yn++] = In, pn[yn++] = Vn, pn[yn++] = Da, Da = e;
    var l = In;
    e = Vn;
    var r = 32 - Ve(l) - 1;
    l &= ~(1 << r), n += 1;
    var u = 32 - Ve(t) + r;
    if (30 < u) {
      var h = r - r % 5;
      u = (l & (1 << h) - 1).toString(32), l >>= h, r -= h, In = 1 << 32 - Ve(t) + r | n << r | l, Vn = u + e;
    } else
      In = 1 << u | n << r | l, Vn = e;
  }
  function Er(e) {
    e.return !== null && (ua(e, 1), Am(e, 1, 0));
  }
  function $u(e) {
    for (; e === Sr; )
      Sr = ti[--ni], ti[ni] = null, Wi = ti[--ni], ti[ni] = null;
    for (; e === Da; )
      Da = pn[--yn], pn[yn] = null, Vn = pn[--yn], pn[yn] = null, In = pn[--yn], pn[yn] = null;
  }
  function Tm(e, t) {
    pn[yn++] = In, pn[yn++] = Vn, pn[yn++] = Da, In = t.id, Vn = t.overflow, Da = e;
  }
  var St = null, nt = null, De = !1, Oa = null, bn = !1, Uu = Error(s(519));
  function wa(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw eo(vn(t, e)), Uu;
  }
  function Nm(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[Nt] = e, t[Zt] = l, n) {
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
        for (n = 0; n < _o.length; n++)
          we(_o[n], t);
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
        we("invalid", t), Bd(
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
        we("invalid", t), qd(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || Kh(t.textContent, n) ? (l.popover != null && (we("beforetoggle", t), we("toggle", t)), l.onScroll != null && we("scroll", t), l.onScrollEnd != null && we("scrollend", t), l.onClick != null && (t.onclick = qn), t = !0) : t = !1, t || wa(e, !0);
  }
  function _r(e) {
    for (St = e.return; St; )
      switch (St.tag) {
        case 5:
        case 31:
        case 13:
          bn = !1;
          return;
        case 27:
        case 3:
          bn = !0;
          return;
        default:
          St = St.return;
      }
  }
  function ai(e) {
    if (e !== St) return !1;
    if (!De) return _r(e), De = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || gf(e.type, e.memoizedProps)), n = !n), n && nt && wa(e), _r(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      nt = mv(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      nt = mv(e);
    } else
      t === 27 ? (t = nt, Ka(e.type) ? (e = _f, _f = null, nt = e) : nt = t) : nt = St ? Sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function fl() {
    nt = St = null, De = !1;
  }
  function Lu() {
    var e = Oa;
    return e !== null && (en === null ? en = e : en.push.apply(
      en,
      e
    ), Oa = null), e;
  }
  function eo(e) {
    Oa === null ? Oa = [e] : Oa.push(e);
  }
  var Bu = Je(null), dl = null, ca = null;
  function Ra(e, t, n) {
    Ae(Bu, t._currentValue), t._currentValue = n;
  }
  function fa(e) {
    e._currentValue = Bu.current, qe(Bu);
  }
  function Cr(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Hu(e, t, n, l) {
    var r = e.child;
    for (r !== null && (r.return = e); r !== null; ) {
      var u = r.dependencies;
      if (u !== null) {
        var h = r.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var x = u;
          u = r;
          for (var N = 0; N < t.length; N++)
            if (x.context === t[N]) {
              u.lanes |= n, x = u.alternate, x !== null && (x.lanes |= n), Cr(
                u.return,
                n,
                e
              ), l || (h = null);
              break e;
            }
          u = x.next;
        }
      } else if (r.tag === 18) {
        if (h = r.return, h === null) throw Error(s(341));
        h.lanes |= n, u = h.alternate, u !== null && (u.lanes |= n), Cr(h, n, e), h = null;
      } else
        r.tag === 13 && r.memoizedState !== null && r.memoizedState.dehydrated === null ? (r.lanes |= n, h = r.alternate, h !== null && (h.lanes |= n), Cr(
          r.return,
          n,
          e
        ), h = r.child, h = h !== null ? h.sibling : null) : h = r.child;
      if (h !== null) h.return = r;
      else
        for (h = r; h !== null; ) {
          if (h === e) {
            h = null;
            break;
          }
          if (r = h.sibling, r !== null) {
            r.return = h.return, h = r;
            break;
          }
          h = h.return;
        }
      r = h;
    }
  }
  function ml(e, t, n, l) {
    e = null;
    for (var r = t, u = !1; r !== null; ) {
      if (!u) {
        if ((r.flags & 524288) !== 0) u = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var h = r.alternate;
        if (h === null) throw Error(s(387));
        if (h = h.memoizedProps, h !== null) {
          var x = r.type;
          on(r.pendingProps.value, h.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (r === _n.current) {
        if (h = r.alternate, h === null) throw Error(s(387));
        h.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push(Mi) : e = [Mi]);
      }
      r = r.return;
    }
    return e !== null && Hu(
      t,
      e,
      n,
      l
    ), t.flags |= 262144, e !== null;
  }
  function Ar(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!on(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function gl(e) {
    dl = e, ca = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Mt(e) {
    return Mm(dl, e);
  }
  function Tr(e, t) {
    return dl === null && gl(e), Mm(e, t);
  }
  function Mm(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, ca === null) {
      if (e === null) throw Error(s(308));
      ca = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ca = ca.next = t;
    return n;
  }
  var w0 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, R0 = a.unstable_scheduleCallback, j0 = a.unstable_NormalPriority, mt = {
    $$typeof: fe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function qu() {
    return {
      controller: new w0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function to(e) {
    e.refCount--, e.refCount === 0 && R0(j0, function() {
      e.controller.abort();
    });
  }
  function km(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        n.indexOf(l) === -1 && n.push(l);
      }
    }
  }
  var no = null;
  function z0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var ao = null, Iu = 0, hl = 0, li = null;
  function $0(e, t) {
    if (ao === null) {
      var n = ao = [];
      Iu = 0, hl = lf(), li = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return Iu++, t.then(Dm, Dm), t;
  }
  function Dm() {
    if (--Iu === 0 && (no = null, ao !== null)) {
      li !== null && (li.status = "fulfilled");
      var e = ao;
      ao = null, hl = 0, li = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function U0(e, t) {
    var n = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(r) {
        n.push(r);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var r = 0; r < n.length; r++) (0, n[r])(t);
      },
      function(r) {
        for (l.status = "rejected", l.reason = r, r = 0; r < n.length; r++)
          (0, n[r])(void 0);
      }
    ), l;
  }
  var Om = re.S;
  re.S = function(e, t) {
    if (_h = Lt(), typeof t == "object" && t !== null && typeof t.then == "function" && $0(e, t), no !== null)
      for (var n = Ei; n !== null; )
        km(n, no), n = n.next;
    if (n = e.types, n !== null) {
      for (var l = Ei; l !== null; )
        km(l, n), l = l.next;
      if (hl !== 0) {
        l = no, l === null && (l = no = []);
        for (var r = 0; r < n.length; r++) {
          var u = n[r];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Om !== null && Om(e, t);
  };
  var vl = Je(null);
  function Vu() {
    var e = vl.current;
    return e !== null ? e : We.pooledCache;
  }
  function Nr(e, t) {
    t === null ? Ae(vl, vl.current) : Ae(vl, t.pool);
  }
  function wm() {
    var e = Vu();
    return e === null ? null : { parent: mt._currentValue, pool: e };
  }
  var ii = Error(s(460)), Gu = Error(s(474)), Mr = Error(s(542)), kr = { then: function() {
  } };
  function Rm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function jm(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(qn, qn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, $m(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
      default:
        if (typeof t.status == "string") t.then(qn, qn);
        else {
          if (e = We, e !== null && 100 < e.shellSuspendCounter)
            throw Error(s(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var r = t;
                r.status = "fulfilled", r.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var r = t;
                r.status = "rejected", r.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, $m(e), e;
        }
        throw yl = t, ii;
    }
  }
  function pl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (yl = n, ii) : n;
    }
  }
  var yl = null;
  function zm() {
    if (yl === null) throw Error(s(459));
    var e = yl;
    return yl = null, e;
  }
  function $m(e) {
    if (e === ii || e === Mr)
      throw Error(s(483));
  }
  var oi = null, lo = 0;
  function Dr(e) {
    var t = lo;
    return lo += 1, oi === null && (oi = []), jm(oi, e, t);
  }
  function ja(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Or(e, t) {
    throw t.$$typeof === I ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(
      s(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Um(e) {
    function t(z, D) {
      if (e) {
        var L = z.deletions;
        L === null ? (z.deletions = [D], z.flags |= 16) : L.push(D);
      }
    }
    function n(z, D) {
      if (!e) return null;
      for (; D !== null; )
        t(z, D), D = D.sibling;
      return null;
    }
    function l(z) {
      for (var D = /* @__PURE__ */ new Map(); z !== null; )
        z.key === null ? D.set(z.index, z) : D.set(z.key, z), z = z.sibling;
      return D;
    }
    function r(z, D) {
      return z = sa(z, D), z.index = 0, z.sibling = null, z;
    }
    function u(z, D, L) {
      return z.index = L, e ? (L = z.alternate, L !== null ? (L = L.index, L < D ? (z.flags |= 2, D) : L) : (z.flags |= 134217730, D)) : (z.flags |= 1048576, D);
    }
    function h(z) {
      return e && z.alternate === null && (z.flags |= 134217730), z;
    }
    function x(z, D, L, Z) {
      return D === null || D.tag !== 6 ? (D = ju(L, z.mode, Z), D.return = z, D) : (D = r(D, L), D.return = z, D);
    }
    function N(z, D, L, Z) {
      var he = L.type;
      return he === ue ? (z = G(
        z,
        D,
        L.props.children,
        Z,
        L.key
      ), ja(z, L), z) : D !== null && (D.elementType === he || typeof he == "object" && he !== null && he.$$typeof === P && pl(he) === D.type) ? (D = r(D, L.props), ja(D, L), D.return = z, D) : (D = xr(
        L.type,
        L.key,
        L.props,
        null,
        z.mode,
        Z
      ), ja(D, L), D.return = z, D);
    }
    function $(z, D, L, Z) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== L.containerInfo || D.stateNode.implementation !== L.implementation ? (D = zu(L, z.mode, Z), D.return = z, D) : (D = r(D, L.children || []), D.return = z, D);
    }
    function G(z, D, L, Z, he) {
      return D === null || D.tag !== 7 ? (D = cl(
        L,
        z.mode,
        Z,
        he
      ), D.return = z, D) : (D = r(D, L), D.return = z, D);
    }
    function F(z, D, L) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = ju(
          "" + D,
          z.mode,
          L
        ), D.return = z, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case W:
            return L = xr(
              D.type,
              D.key,
              D.props,
              null,
              z.mode,
              L
            ), ja(L, D), L.return = z, L;
          case ee:
            return D = zu(
              D,
              z.mode,
              L
            ), D.return = z, D;
          case P:
            return D = pl(D), F(z, D, L);
        }
        if (pe(D) || se(D))
          return D = cl(
            D,
            z.mode,
            L,
            null
          ), D.return = z, D;
        if (typeof D.then == "function")
          return F(z, Dr(D), L);
        if (D.$$typeof === fe)
          return F(
            z,
            Tr(z, D),
            L
          );
        Or(z, D);
      }
      return null;
    }
    function j(z, D, L, Z) {
      var he = D !== null ? D.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return he !== null ? null : x(z, D, "" + L, Z);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case W:
            return L.key === he ? N(z, D, L, Z) : null;
          case ee:
            return L.key === he ? $(z, D, L, Z) : null;
          case P:
            return L = pl(L), j(z, D, L, Z);
        }
        if (pe(L) || se(L))
          return he !== null ? null : G(z, D, L, Z, null);
        if (typeof L.then == "function")
          return j(
            z,
            D,
            Dr(L),
            Z
          );
        if (L.$$typeof === fe)
          return j(
            z,
            D,
            Tr(z, L),
            Z
          );
        Or(z, L);
      }
      return null;
    }
    function H(z, D, L, Z, he) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number" || typeof Z == "bigint")
        return z = z.get(L) || null, x(D, z, "" + Z, he);
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case W:
            return z = z.get(
              Z.key === null ? L : Z.key
            ) || null, N(D, z, Z, he);
          case ee:
            return z = z.get(
              Z.key === null ? L : Z.key
            ) || null, $(D, z, Z, he);
          case P:
            return Z = pl(Z), H(
              z,
              D,
              L,
              Z,
              he
            );
        }
        if (pe(Z) || se(Z))
          return z = z.get(L) || null, G(D, z, Z, he, null);
        if (typeof Z.then == "function")
          return H(
            z,
            D,
            L,
            Dr(Z),
            he
          );
        if (Z.$$typeof === fe)
          return H(
            z,
            D,
            L,
            Tr(D, Z),
            he
          );
        Or(D, Z);
      }
      return null;
    }
    function de(z, D, L, Z) {
      for (var he = null, je = null, Se = D, Ce = D = 0, vt = null; Se !== null && Ce < L.length; Ce++) {
        Se.index > Ce ? (vt = Se, Se = null) : vt = Se.sibling;
        var $e = j(
          z,
          Se,
          L[Ce],
          Z
        );
        if ($e === null) {
          Se === null && (Se = vt);
          break;
        }
        e && Se && $e.alternate === null && t(z, Se), D = u($e, D, Ce), je === null ? he = $e : je.sibling = $e, je = $e, Se = vt;
      }
      if (Ce === L.length)
        return n(z, Se), De && ua(z, Ce), he;
      if (Se === null) {
        for (; Ce < L.length; Ce++)
          Se = F(z, L[Ce], Z), Se !== null && (D = u(
            Se,
            D,
            Ce
          ), je === null ? he = Se : je.sibling = Se, je = Se);
        return De && ua(z, Ce), he;
      }
      for (Se = l(Se); Ce < L.length; Ce++)
        vt = H(
          Se,
          z,
          Ce,
          L[Ce],
          Z
        ), vt !== null && (e && ($e = vt.alternate, $e !== null && Se.delete($e.key === null ? Ce : $e.key)), D = u(
          vt,
          D,
          Ce
        ), je === null ? he = vt : je.sibling = vt, je = vt);
      return e && Se.forEach(function(Wa) {
        return t(z, Wa);
      }), De && ua(z, Ce), he;
    }
    function ye(z, D, L, Z) {
      if (L == null) throw Error(s(151));
      for (var he = null, je = null, Se = D, Ce = D = 0, vt = null, $e = L.next(); Se !== null && !$e.done; Ce++, $e = L.next()) {
        Se.index > Ce ? (vt = Se, Se = null) : vt = Se.sibling;
        var Wa = j(z, Se, $e.value, Z);
        if (Wa === null) {
          Se === null && (Se = vt);
          break;
        }
        e && Se && Wa.alternate === null && t(z, Se), D = u(Wa, D, Ce), je === null ? he = Wa : je.sibling = Wa, je = Wa, Se = vt;
      }
      if ($e.done)
        return n(z, Se), De && ua(z, Ce), he;
      if (Se === null) {
        for (; !$e.done; Ce++, $e = L.next())
          $e = F(z, $e.value, Z), $e !== null && (D = u($e, D, Ce), je === null ? he = $e : je.sibling = $e, je = $e);
        return De && ua(z, Ce), he;
      }
      for (Se = l(Se); !$e.done; Ce++, $e = L.next())
        $e = H(Se, z, Ce, $e.value, Z), $e !== null && (e && (vt = $e.alternate, vt !== null && Se.delete(
          vt.key === null ? Ce : vt.key
        )), D = u($e, D, Ce), je === null ? he = $e : je.sibling = $e, je = $e);
      return e && Se.forEach(function(px) {
        return t(z, px);
      }), De && ua(z, Ce), he;
    }
    function ke(z, D, L, Z) {
      if (typeof L == "object" && L !== null && L.type === ue && L.key === null && L.props.ref === void 0 && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case W:
            e: {
              for (var he = L.key; D !== null; ) {
                if (D.key === he) {
                  if (he = L.type, he === ue) {
                    if (D.tag === 7) {
                      n(
                        z,
                        D.sibling
                      ), Z = r(
                        D,
                        L.props.children
                      ), ja(Z, L), Z.return = z, z = Z;
                      break e;
                    }
                  } else if (D.elementType === he || typeof he == "object" && he !== null && he.$$typeof === P && pl(he) === D.type) {
                    n(
                      z,
                      D.sibling
                    ), Z = r(D, L.props), ja(Z, L), Z.return = z, z = Z;
                    break e;
                  }
                  n(z, D);
                  break;
                } else t(z, D);
                D = D.sibling;
              }
              L.type === ue ? (Z = cl(
                L.props.children,
                z.mode,
                Z,
                L.key
              ), ja(Z, L), Z.return = z, z = Z) : (Z = xr(
                L.type,
                L.key,
                L.props,
                null,
                z.mode,
                Z
              ), ja(Z, L), Z.return = z, z = Z);
            }
            return h(z);
          case ee:
            e: {
              for (he = L.key; D !== null; ) {
                if (D.key === he)
                  if (D.tag === 4 && D.stateNode.containerInfo === L.containerInfo && D.stateNode.implementation === L.implementation) {
                    n(
                      z,
                      D.sibling
                    ), Z = r(D, L.children || []), Z.return = z, z = Z;
                    break e;
                  } else {
                    n(z, D);
                    break;
                  }
                else t(z, D);
                D = D.sibling;
              }
              Z = zu(L, z.mode, Z), Z.return = z, z = Z;
            }
            return h(z);
          case P:
            return L = pl(L), ke(
              z,
              D,
              L,
              Z
            );
        }
        if (pe(L))
          return de(
            z,
            D,
            L,
            Z
          );
        if (se(L)) {
          if (he = se(L), typeof he != "function") throw Error(s(150));
          return L = he.call(L), ye(
            z,
            D,
            L,
            Z
          );
        }
        if (typeof L.then == "function")
          return ke(
            z,
            D,
            Dr(L),
            Z
          );
        if (L.$$typeof === fe)
          return ke(
            z,
            D,
            Tr(z, L),
            Z
          );
        Or(z, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint" ? (L = "" + L, D !== null && D.tag === 6 ? (n(z, D.sibling), Z = r(D, L), Z.return = z, z = Z) : (n(z, D), Z = ju(L, z.mode, Z), Z.return = z, z = Z), h(z)) : n(z, D);
    }
    return function(z, D, L, Z) {
      try {
        lo = 0;
        var he = ke(
          z,
          D,
          L,
          Z
        );
        return oi = null, he;
      } catch (Se) {
        if (Se === ii || Se === Mr) throw Se;
        var je = Ft(29, Se, null, z.mode);
        return je.lanes = Z, je.return = z, je;
      } finally {
      }
    };
  }
  var bl = Um(!0), Lm = Um(!1), za = !1;
  function Yu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Xu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function $a(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ua(e, t, n) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (He & 2) !== 0) {
      var r = l.pending;
      return r === null ? t.next = t : (t.next = r.next, r.next = t), l.pending = t, t = br(e), Sm(e, null, n), t;
    }
    return yr(e, l, t, n), br(e);
  }
  function io(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Na(e, n);
    }
  }
  function Pu(e, t) {
    var n = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var r = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var h = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? r = u = h : u = u.next = h, n = n.next;
        } while (n !== null);
        u === null ? r = u = t : u = u.next = t;
      } else r = u = t;
      n = {
        baseState: l.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Ku = !1;
  function oo() {
    if (Ku) {
      var e = li;
      if (e !== null) throw e;
    }
  }
  function ro(e, t, n, l) {
    Ku = !1;
    var r = e.updateQueue;
    za = !1;
    var u = r.firstBaseUpdate, h = r.lastBaseUpdate, x = r.shared.pending;
    if (x !== null) {
      r.shared.pending = null;
      var N = x, $ = N.next;
      N.next = null, h === null ? u = $ : h.next = $, h = N;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, x = G.lastBaseUpdate, x !== h && (x === null ? G.firstBaseUpdate = $ : x.next = $, G.lastBaseUpdate = N));
    }
    if (u !== null) {
      var F = r.baseState;
      h = 0, G = $ = N = null, x = u;
      do {
        var j = x.lane & -536870913, H = j !== x.lane;
        if (H ? (Re & j) === j : (l & j) === j) {
          j !== 0 && j === hl && (Ku = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var de = e, ye = x;
            j = t;
            var ke = n;
            switch (ye.tag) {
              case 1:
                if (de = ye.payload, typeof de == "function") {
                  F = de.call(ke, F, j);
                  break e;
                }
                F = de;
                break e;
              case 3:
                de.flags = de.flags & -65537 | 128;
              case 0:
                if (de = ye.payload, j = typeof de == "function" ? de.call(ke, F, j) : de, j == null) break e;
                F = M({}, F, j);
                break e;
              case 2:
                za = !0;
            }
          }
          j = x.callback, j !== null && (e.flags |= 64, H && (e.flags |= 8192), H = r.callbacks, H === null ? r.callbacks = [j] : H.push(j));
        } else
          H = {
            lane: j,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, G === null ? ($ = G = H, N = F) : G = G.next = H, h |= j;
        if (x = x.next, x === null) {
          if (x = r.shared.pending, x === null)
            break;
          H = x, x = H.next, H.next = null, r.lastBaseUpdate = H, r.shared.pending = null;
        }
      } while (!0);
      G === null && (N = F), r.baseState = N, r.firstBaseUpdate = $, r.lastBaseUpdate = G, u === null && (r.shared.lanes = 0), Ga |= h, e.lanes = h, e.memoizedState = F;
    }
  }
  function Bm(e, t) {
    if (typeof e != "function")
      throw Error(s(191, e));
    e.call(t);
  }
  function Hm(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Bm(n[e], t);
  }
  var La = Je(null), wr = Je(0);
  function qm(e, t) {
    e = va, Ae(wr, e), Ae(La, t), va = e | t.baseLanes;
  }
  function Qu() {
    Ae(wr, va), Ae(La, La.current);
  }
  function Zu() {
    va = wr.current, qe(La), qe(wr);
  }
  var kt = Je(null), Bt = null;
  function Ba(e) {
    var t = e.alternate;
    Ae(Dt, Dt.current & 1), Ae(kt, e), Bt === null && (t === null || La.current !== null || t.memoizedState !== null) && (Bt = e);
  }
  function Fu(e) {
    Ae(Dt, Dt.current), Ae(kt, e), Bt === null && (Bt = e);
  }
  function Im(e) {
    e.tag === 22 ? (Ae(Dt, Dt.current), Ae(kt, e), Bt === null && (Bt = e)) : Ha();
  }
  function Ha() {
    Ae(Dt, Dt.current), Ae(kt, kt.current);
  }
  function rn(e) {
    qe(kt), Bt === e && (Bt = null), qe(Dt);
  }
  var Dt = Je(0);
  function so(e, t) {
    Ae(kt, kt.current), Ae(Dt, t);
  }
  function Ju(e) {
    qe(Dt), qe(kt), Bt === e && (Bt = null);
  }
  function Rr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Sf(n) || Ef(n)))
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
  var da = 0, Me = null, Qe = null, gt = null, jr = !1, ri = !1, xl = !1, zr = 0, uo = 0, si = null, L0 = 0;
  function st() {
    throw Error(s(321));
  }
  function Wu(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!on(e[n], t[n])) return !1;
    return !0;
  }
  function ec(e, t, n, l, r, u) {
    return da = u, Me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, re.H = e === null || e.memoizedState === null ? Ag : Tg, xl = !1, u = n(l, r), xl = !1, ri && (u = Gm(
      t,
      n,
      l,
      r
    )), Vm(e), u;
  }
  function Vm(e) {
    re.H = Ir;
    var t = Qe !== null && Qe.next !== null;
    if (da = 0, gt = Qe = Me = null, jr = !1, uo = 0, si = null, t) throw Error(s(300));
    e === null || ht || (e = e.dependencies, e !== null && Ar(e) && (ht = !0));
  }
  function Gm(e, t, n, l) {
    Me = e;
    var r = 0;
    do {
      if (ri && (si = null), uo = 0, ri = !1, 25 <= r) throw Error(s(301));
      if (r += 1, gt = Qe = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      re.H = X0, u = t(n, l);
    } while (ri);
    return u;
  }
  function B0() {
    var e = re.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? co(t) : t, e = e.useState()[0], (Qe !== null ? Qe.memoizedState : null) !== e && (Me.flags |= 1024), t;
  }
  function tc() {
    var e = zr !== 0;
    return zr = 0, e;
  }
  function nc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function ac(e) {
    if (jr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      jr = !1;
    }
    da = 0, gt = Qe = Me = null, ri = !1, uo = zr = 0, si = null;
  }
  function Gt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return gt === null ? Me.memoizedState = gt = e : gt = gt.next = e, gt;
  }
  function ft() {
    if (Qe === null) {
      var e = Me.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Qe.next;
    var t = gt === null ? Me.memoizedState : gt.next;
    if (t !== null)
      gt = t, Qe = e;
    else {
      if (e === null)
        throw Me.alternate === null ? Error(s(467)) : Error(s(310));
      Qe = e, e = {
        memoizedState: Qe.memoizedState,
        baseState: Qe.baseState,
        baseQueue: Qe.baseQueue,
        queue: Qe.queue,
        next: null
      }, gt === null ? Me.memoizedState = gt = e : gt = gt.next = e;
    }
    return gt;
  }
  function $r() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function co(e) {
    var t = uo;
    return uo += 1, si === null && (si = []), e = jm(si, e, t), t = Me, (gt === null ? t.memoizedState : gt.next) === null && (t = t.alternate, re.H = t === null || t.memoizedState === null ? Ag : Tg), e;
  }
  function Ur(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return co(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === fe) return Mt(e);
    }
    throw Error(s(438, String(e)));
  }
  function lc(e) {
    var t = null, n = Me.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var l = Me.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(r) {
          return r.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = $r(), Me.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = be;
    return t.index++, n;
  }
  function ma(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Lr(e) {
    var t = ft();
    return ic(t, Qe, e);
  }
  function ic(e, t, n) {
    var l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = n;
    var r = e.baseQueue, u = l.pending;
    if (u !== null) {
      if (r !== null) {
        var h = r.next;
        r.next = u.next, u.next = h;
      }
      t.baseQueue = r = u, l.pending = null;
    }
    if (u = e.baseState, r === null) e.memoizedState = u;
    else {
      t = r.next;
      var x = h = null, N = null, $ = t, G = !1;
      do {
        var F = $.lane & -536870913;
        if (F !== $.lane ? (Re & F) === F : (da & F) === F) {
          var j = $.revertLane;
          if (j === 0)
            N !== null && (N = N.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: $.action,
              hasEagerState: $.hasEagerState,
              eagerState: $.eagerState,
              next: null
            }), F === hl && (G = !0);
          else if ((da & j) === j) {
            $ = $.next, j === hl && (G = !0);
            continue;
          } else
            F = {
              lane: 0,
              revertLane: $.revertLane,
              gesture: null,
              action: $.action,
              hasEagerState: $.hasEagerState,
              eagerState: $.eagerState,
              next: null
            }, N === null ? (x = N = F, h = u) : N = N.next = F, Me.lanes |= j, Ga |= j;
          F = $.action, xl && n(u, F), u = $.hasEagerState ? $.eagerState : n(u, F);
        } else
          j = {
            lane: F,
            revertLane: $.revertLane,
            gesture: $.gesture,
            action: $.action,
            hasEagerState: $.hasEagerState,
            eagerState: $.eagerState,
            next: null
          }, N === null ? (x = N = j, h = u) : N = N.next = j, Me.lanes |= F, Ga |= F;
        $ = $.next;
      } while ($ !== null && $ !== t);
      if (N === null ? h = u : N.next = x, !on(u, e.memoizedState) && (ht = !0, G && (n = li, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = h, e.baseQueue = N, l.lastRenderedState = u;
    }
    return r === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function oc(e) {
    var t = ft(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, r = n.pending, u = t.memoizedState;
    if (r !== null) {
      n.pending = null;
      var h = r = r.next;
      do
        u = e(u, h.action), h = h.next;
      while (h !== r);
      on(u, t.memoizedState) || (ht = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function Ym(e, t, n) {
    var l = Me, r = ft(), u = De;
    if (u) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = t();
    var h = !on(
      (Qe || r).memoizedState,
      n
    );
    if (h && (r.memoizedState = n, ht = !0), r = r.queue, uc(Km.bind(null, l, r, e), [
      e
    ]), e = r.getSnapshot !== t || h || gt !== null && (gt.memoizedState.tag & 1) !== 0, ui(
      e ? 9 : 8,
      { destroy: void 0 },
      Pm.bind(null, l, r, n, t),
      null
    ), e) {
      if (l.flags |= 2048, We === null) throw Error(s(349));
      u || (da & 127) !== 0 || Xm(l, t, n);
    }
    return n;
  }
  function Xm(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Me.updateQueue, t === null ? (t = $r(), Me.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Pm(e, t, n, l) {
    t.value = n, t.getSnapshot = l, Qm(t) && Zm(e);
  }
  function Km(e, t, n) {
    return n(function() {
      Qm(t) && Zm(e);
    });
  }
  function Qm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !on(e, n);
    } catch {
      return !0;
    }
  }
  function Zm(e) {
    var t = ul(e, 2);
    t !== null && tn(t, e, 2);
  }
  function rc(e) {
    var t = Gt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), xl) {
        ze(!0);
        try {
          n();
        } finally {
          ze(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ma,
      lastRenderedState: e
    }, t;
  }
  function Fm(e, t, n, l) {
    return e.baseState = n, ic(
      e,
      Qe,
      typeof l == "function" ? l : ma
    );
  }
  function H0(e, t, n, l, r) {
    if (qr(e)) throw Error(s(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: r,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(h) {
          u.listeners.push(h);
        }
      };
      re.T !== null ? n(!0) : u.isTransition = !1, l(u), n = t.pending, n === null ? (u.next = t.pending = u, Jm(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function Jm(e, t) {
    var n = t.action, l = t.payload, r = e.state;
    if (t.isTransition) {
      var u = re.T, h = {};
      h.types = u !== null ? u.types : null, re.T = h;
      try {
        var x = n(r, l), N = re.S;
        N !== null && N(h, x), Wm(e, t, x);
      } catch ($) {
        sc(e, t, $);
      } finally {
        u !== null && h.types !== null && (u.types = h.types), re.T = u;
      }
    } else
      try {
        u = n(r, l), Wm(e, t, u);
      } catch ($) {
        sc(e, t, $);
      }
  }
  function Wm(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        eg(e, t, l);
      },
      function(l) {
        return sc(e, t, l);
      }
    ) : eg(e, t, n);
  }
  function eg(e, t, n) {
    t.status = "fulfilled", t.value = n, tg(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Jm(e, n)));
  }
  function sc(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, tg(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function tg(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ng(e, t) {
    return t;
  }
  function ag(e, t) {
    if (De) {
      var n = We.formState;
      if (n !== null) {
        e: {
          var l = Me;
          if (De) {
            if (nt) {
              t: {
                for (var r = nt, u = bn; r.nodeType !== 8; ) {
                  if (!u) {
                    r = null;
                    break t;
                  }
                  if (r = Sn(
                    r.nextSibling
                  ), r === null) {
                    r = null;
                    break t;
                  }
                }
                u = r.data, r = u === "F!" || u === "F" ? r : null;
              }
              if (r) {
                nt = Sn(
                  r.nextSibling
                ), l = r.data === "F!";
                break e;
              }
            }
            wa(l);
          }
          l = !1;
        }
        l && (t = n[0]);
      }
    }
    return n = Gt(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ng,
      lastRenderedState: t
    }, n.queue = l, n = Eg.bind(
      null,
      Me,
      l
    ), l.dispatch = n, l = rc(!1), u = gc.bind(
      null,
      Me,
      !1,
      l.queue
    ), l = Gt(), r = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = r, n = H0.bind(
      null,
      Me,
      r,
      u,
      n
    ), r.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function lg(e) {
    var t = ft();
    return ig(t, Qe, e);
  }
  function ig(e, t, n) {
    if (t = ic(
      e,
      t,
      ng
    )[0], e = Lr(ma)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = co(t);
      } catch (h) {
        throw h === ii ? Mr : h;
      }
    else l = t;
    t = ft();
    var r = t.queue, u = r.dispatch;
    return n !== t.memoizedState && (Me.flags |= 2048, ui(
      9,
      { destroy: void 0 },
      q0.bind(null, r, n),
      null
    )), [l, u, e];
  }
  function q0(e, t) {
    e.action = t;
  }
  function og(e) {
    var t = ft(), n = Qe;
    if (n !== null)
      return ig(t, n, e);
    ft(), t = t.memoizedState, n = ft();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function ui(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = Me.updateQueue, t === null && (t = $r(), Me.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function rg() {
    return ft().memoizedState;
  }
  function Br(e, t, n, l) {
    var r = Gt();
    Me.flags |= e, r.memoizedState = ui(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function Hr(e, t, n, l) {
    var r = ft();
    l = l === void 0 ? null : l;
    var u = r.memoizedState.inst;
    Qe !== null && l !== null && Wu(l, Qe.memoizedState.deps) ? r.memoizedState = ui(t, u, n, l) : (Me.flags |= e, r.memoizedState = ui(
      1 | t,
      u,
      n,
      l
    ));
  }
  function sg(e, t) {
    Br(8390656, 8, e, t);
  }
  function uc(e, t) {
    Hr(2048, 8, e, t);
  }
  function I0(e) {
    Me.flags |= 4;
    var t = Me.updateQueue;
    if (t === null)
      t = $r(), Me.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function ug(e) {
    var t = ft().memoizedState;
    return I0({ ref: t, nextImpl: e }), function() {
      if ((He & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function cg(e, t) {
    return Hr(4, 2, e, t);
  }
  function fg(e, t) {
    return Hr(4, 4, e, t);
  }
  function dg(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function mg(e, t, n) {
    n = n != null ? n.concat([e]) : null, Hr(4, 4, dg.bind(null, t, e), n);
  }
  function cc() {
  }
  function gg(e, t) {
    var n = ft();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && Wu(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function hg(e, t) {
    var n = ft();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && Wu(t, l[1]))
      return l[0];
    if (l = e(), xl) {
      ze(!0);
      try {
        e();
      } finally {
        ze(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function fc(e, t, n) {
    return n === void 0 || (da & 1073741824) !== 0 && (Re & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Ah(), Me.lanes |= e, Ga |= e, n);
  }
  function vg(e, t, n, l) {
    return on(n, t) ? n : La.current !== null ? (e = fc(e, n, l), on(e, t) || (ht = !0), e) : (da & 106) === 0 || (da & 1073741824) !== 0 && (Re & 261930) === 0 ? (ht = !0, e.memoizedState = n) : (e = Ah(), Me.lanes |= e, Ga |= e, t);
  }
  function pg(e, t, n, l, r) {
    var u = le.p;
    le.p = u !== 0 && 8 > u ? u : 8;
    var h = re.T, x = {};
    x.types = h !== null ? h.types : null, re.T = x, gc(e, !1, t, n);
    try {
      var N = r(), $ = re.S;
      if ($ !== null && $(x, N), N !== null && typeof N == "object" && typeof N.then == "function") {
        var G = U0(
          N,
          l
        );
        fo(
          e,
          t,
          G,
          fn(e)
        );
      } else
        fo(
          e,
          t,
          l,
          fn(e)
        );
    } catch (F) {
      fo(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: F },
        fn()
      );
    } finally {
      le.p = u, h !== null && x.types !== null && (h.types = x.types), re.T = h;
    }
  }
  function V0() {
  }
  function dc(e, t, n, l) {
    if (e.tag !== 5) throw Error(s(476));
    var r = yg(e).queue;
    pg(
      e,
      r,
      t,
      Te,
      n === null ? V0 : function() {
        return bg(e), n(l);
      }
    );
  }
  function yg(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Te,
      baseState: Te,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ma,
        lastRenderedState: Te
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ma,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function bg(e) {
    var t = yg(e);
    t.next === null && (t = e.alternate.memoizedState), fo(
      e,
      t.next.queue,
      {},
      fn()
    );
  }
  function mc() {
    return Mt(Mi);
  }
  function xg() {
    return ft().memoizedState;
  }
  function Sg() {
    return ft().memoizedState;
  }
  function G0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = fn();
          e = $a(n);
          var l = Ua(t, e, n);
          l !== null && (tn(l, t, n), io(l, t, n)), t = { cache: qu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Y0(e, t, n) {
    var l = fn();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, qr(e) ? _g(t, n) : (n = wu(e, t, n, l), n !== null && (tn(n, e, l), Cg(n, t, l)));
  }
  function Eg(e, t, n) {
    var l = fn();
    fo(e, t, n, l);
  }
  function fo(e, t, n, l) {
    var r = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (qr(e)) _g(t, r);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var h = t.lastRenderedState, x = u(h, n);
          if (r.hasEagerState = !0, r.eagerState = x, on(x, h))
            return yr(e, t, r, 0), We === null && pr(), !1;
        } catch {
        } finally {
        }
      if (n = wu(e, t, r, l), n !== null)
        return tn(n, e, l), Cg(n, t, l), !0;
    }
    return !1;
  }
  function gc(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: lf(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, qr(e)) {
      if (t) throw Error(s(479));
    } else
      t = wu(
        e,
        n,
        l,
        2
      ), t !== null && tn(t, e, 2);
  }
  function qr(e) {
    var t = e.alternate;
    return e === Me || t !== null && t === Me;
  }
  function _g(e, t) {
    ri = jr = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Cg(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Na(e, n);
    }
  }
  var Ir = {
    readContext: Mt,
    use: Ur,
    useCallback: st,
    useContext: st,
    useEffect: st,
    useImperativeHandle: st,
    useLayoutEffect: st,
    useInsertionEffect: st,
    useMemo: st,
    useReducer: st,
    useRef: st,
    useState: st,
    useDebugValue: st,
    useDeferredValue: st,
    useTransition: st,
    useSyncExternalStore: st,
    useId: st,
    useHostTransitionStatus: st,
    useFormState: st,
    useActionState: st,
    useOptimistic: st,
    useMemoCache: st,
    useCacheRefresh: st,
    useEffectEvent: st
  }, Ag = {
    readContext: Mt,
    use: Ur,
    useCallback: function(e, t) {
      return Gt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Mt,
    useEffect: sg,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Br(
        4194308,
        4,
        dg.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Br(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Br(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Gt();
      t = t === void 0 ? null : t;
      var l = e();
      if (xl) {
        ze(!0);
        try {
          e();
        } finally {
          ze(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = Gt();
      if (n !== void 0) {
        var r = n(t);
        if (xl) {
          ze(!0);
          try {
            n(t);
          } finally {
            ze(!1);
          }
        }
      } else r = t;
      return l.memoizedState = l.baseState = r, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: r
      }, l.queue = e, e = e.dispatch = Y0.bind(
        null,
        Me,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Gt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = rc(e);
      var t = e.queue, n = Eg.bind(null, Me, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: cc,
    useDeferredValue: function(e, t) {
      var n = Gt();
      return fc(n, e, t);
    },
    useTransition: function() {
      var e = rc(!1);
      return e = pg.bind(
        null,
        Me,
        e.queue,
        !0,
        !1
      ), Gt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = Me, r = Gt();
      if (De) {
        if (n === void 0)
          throw Error(s(407));
        n = n();
      } else {
        if (n = t(), We === null)
          throw Error(s(349));
        (Re & 127) !== 0 || Xm(l, t, n);
      }
      r.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return r.queue = u, sg(Km.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, ui(
        9,
        { destroy: void 0 },
        Pm.bind(
          null,
          l,
          u,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = Gt(), t = We.identifierPrefix;
      if (De) {
        var n = Vn, l = In;
        n = (l & ~(1 << 32 - Ve(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = zr++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = L0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: mc,
    useFormState: ag,
    useActionState: ag,
    useOptimistic: function(e) {
      var t = Gt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = gc.bind(
        null,
        Me,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: lc,
    useCacheRefresh: function() {
      return Gt().memoizedState = G0.bind(
        null,
        Me
      );
    },
    useEffectEvent: function(e) {
      var t = Gt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((He & 2) !== 0)
          throw Error(s(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Tg = {
    readContext: Mt,
    use: Ur,
    useCallback: gg,
    useContext: Mt,
    useEffect: uc,
    useImperativeHandle: mg,
    useInsertionEffect: cg,
    useLayoutEffect: fg,
    useMemo: hg,
    useReducer: Lr,
    useRef: rg,
    useState: function() {
      return Lr(ma);
    },
    useDebugValue: cc,
    useDeferredValue: function(e, t) {
      var n = ft();
      return vg(
        n,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Lr(ma)[0], t = ft().memoizedState;
      return [
        typeof e == "boolean" ? e : co(e),
        t
      ];
    },
    useSyncExternalStore: Ym,
    useId: xg,
    useHostTransitionStatus: mc,
    useFormState: lg,
    useActionState: lg,
    useOptimistic: function(e, t) {
      var n = ft();
      return Fm(n, Qe, e, t);
    },
    useMemoCache: lc,
    useCacheRefresh: Sg,
    useEffectEvent: ug
  }, X0 = {
    readContext: Mt,
    use: Ur,
    useCallback: gg,
    useContext: Mt,
    useEffect: uc,
    useImperativeHandle: mg,
    useInsertionEffect: cg,
    useLayoutEffect: fg,
    useMemo: hg,
    useReducer: oc,
    useRef: rg,
    useState: function() {
      return oc(ma);
    },
    useDebugValue: cc,
    useDeferredValue: function(e, t) {
      var n = ft();
      return Qe === null ? fc(n, e, t) : vg(
        n,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = oc(ma)[0], t = ft().memoizedState;
      return [
        typeof e == "boolean" ? e : co(e),
        t
      ];
    },
    useSyncExternalStore: Ym,
    useId: xg,
    useHostTransitionStatus: mc,
    useFormState: og,
    useActionState: og,
    useOptimistic: function(e, t) {
      var n = ft();
      return Qe !== null ? Fm(n, Qe, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: lc,
    useCacheRefresh: Sg,
    useEffectEvent: ug
  };
  function hc(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : M({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var vc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = fn(), r = $a(l);
      r.payload = t, n != null && (r.callback = n), t = Ua(e, r, l), t !== null && (tn(t, e, l), io(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = fn(), r = $a(l);
      r.tag = 1, r.payload = t, n != null && (r.callback = n), t = Ua(e, r, l), t !== null && (tn(t, e, l), io(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = fn(), l = $a(n);
      l.tag = 2, t != null && (l.callback = t), t = Ua(e, l, n), t !== null && (tn(t, e, n), io(t, e, n));
    }
  };
  function Ng(e, t, n, l, r, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, h) : t.prototype && t.prototype.isPureReactComponent ? !Fi(n, l) || !Fi(r, u) : !0;
  }
  function Mg(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && vc.enqueueReplaceState(t, t.state, null);
  }
  function Sl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var l in t)
        l !== "ref" && (n[l] = t[l]);
    }
    if (e = e.defaultProps) {
      n === t && (n = M({}, n));
      for (var r in e)
        n[r] === void 0 && (n[r] = e[r]);
    }
    return n;
  }
  function kg(e) {
    vr(e);
  }
  function Dg(e) {
    console.error(e);
  }
  function Og(e) {
    vr(e);
  }
  function Vr(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function wg(e, t, n) {
    try {
      var l = e.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function pc(e, t, n) {
    return n = $a(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Vr(e, t);
    }, n;
  }
  function Rg(e) {
    return e = $a(e), e.tag = 3, e;
  }
  function jg(e, t, n, l) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var u = l.value;
      e.payload = function() {
        return r(u);
      }, e.callback = function() {
        wg(t, n, l);
      };
    }
    var h = n.stateNode;
    h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
      wg(t, n, l), typeof r != "function" && (Ya === null ? Ya = /* @__PURE__ */ new Set([this]) : Ya.add(this));
      var x = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function P0(e, t, n, l, r) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && ml(
        t,
        n,
        r,
        !0
      ), n = kt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Bt === null ? cs() : n.alternate === null && ut === 0 && (ut = 3), n.flags &= -257, n.flags |= 65536, n.lanes = r, l === kr ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), tf(e, l, r)), !1;
          case 22:
            return n.flags |= 65536, l === kr ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), tf(e, l, r)), !1;
        }
        throw Error(s(435, n.tag));
      }
      return tf(e, l, r), cs(), !1;
    }
    if (De)
      return t = kt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = r, l !== Uu && (e = Error(s(422), { cause: l }), eo(vn(e, n)))) : (l !== Uu && (t = Error(s(423), {
        cause: l
      }), eo(
        vn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, r &= -r, e.lanes |= r, l = vn(l, n), r = pc(
        e.stateNode,
        l,
        r
      ), Pu(e, r), ut !== 4 && (ut = 2)), !1;
    var u = Error(s(520), { cause: l });
    if (u = vn(u, n), xo === null ? xo = [u] : xo.push(u), ut !== 4 && (ut = 2), t === null) return !0;
    l = vn(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = r & -r, n.lanes |= e, e = pc(n.stateNode, l, e), Pu(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ya === null || !Ya.has(u))))
            return n.flags |= 65536, r &= -r, n.lanes |= r, r = Rg(r), jg(
              r,
              e,
              n,
              l
            ), Pu(n, r), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var yc = Error(s(461)), ht = !1;
  function bt(e, t, n, l) {
    t.child = e === null ? Lm(t, null, n, l) : bl(
      t,
      e.child,
      n,
      l
    );
  }
  function zg(e, t, n, l, r) {
    n = n.render;
    var u = t.ref;
    if ("ref" in l) {
      var h = {};
      for (var x in l)
        x !== "ref" && (h[x] = l[x]);
    } else h = l;
    return gl(t), l = ec(
      e,
      t,
      n,
      h,
      u,
      r
    ), x = tc(), e !== null && !ht ? (nc(e, t, r), ga(e, t, r)) : (De && x && Er(t), t.flags |= 1, bt(e, t, l, r), t.child);
  }
  function $g(e, t, n, l, r) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Ru(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, Ug(
        e,
        t,
        u,
        l,
        r
      )) : (e = xr(
        n.type,
        null,
        l,
        t,
        t.mode,
        r
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Tc(e, r)) {
      var h = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Fi, n(h, l) && e.ref === t.ref)
        return ga(e, t, r);
    }
    return t.flags |= 1, e = sa(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ug(e, t, n, l, r) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Fi(u, l) && e.ref === t.ref)
        if (ht = !1, t.pendingProps = l = u, Tc(e, r))
          (e.flags & 131072) !== 0 && (ht = !0);
        else
          return t.lanes = e.lanes, ga(e, t, r);
    }
    return bc(
      e,
      t,
      n,
      l,
      r
    );
  }
  function Lg(e, t, n, l) {
    var r = l.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, e !== null) {
          for (l = t.child = e.child, r = 0; l !== null; )
            r = r | l.lanes | l.childLanes, l = l.sibling;
          l = r & ~u;
        } else l = 0, t.child = null;
        return Bg(
          e,
          t,
          u,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Nr(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? qm(t, u) : Qu(), Im(t);
      else
        return l = t.lanes = 536870912, Bg(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          l
        );
    } else
      u !== null ? (Nr(t, u.cachePool), qm(t, u), Ha(), t.memoizedState = null) : (e !== null && Nr(t, null), Qu(), Ha());
    return bt(e, t, r, n), t.child;
  }
  function mo(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Bg(e, t, n, l, r) {
    var u = Vu();
    return u = u === null ? null : { parent: mt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && Nr(t, null), Qu(), Im(t), e !== null && ml(e, t, l, !0), t.childLanes = r, null;
  }
  function Gr(e, t) {
    return t = Yr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Hg(e, t, n) {
    return bl(t, e.child, null, n), e = Gr(t, t.pendingProps), e.flags |= 2, rn(t), t.memoizedState = null, e;
  }
  function K0(e, t, n) {
    var l = t.pendingProps, r = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (De) {
        if (l.mode === "hidden")
          return e = Gr(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, mo(null, e);
        if (Fu(t), (e = nt) ? (e = dv(
          e,
          bn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: In, overflow: Vn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = _m(e), n.return = t, t.child = n, St = t, nt = null)) : e = null, e === null) throw wa(t);
        return t.lanes = 536870912, null;
      }
      return Gr(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var h = u.dehydrated;
      if (Fu(t), r)
        if (t.flags & 256)
          t.flags &= -257, t = Hg(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (ht || ml(e, t, n, !1), r = (n & e.childLanes) !== 0, ht || r) {
        if (La.current === null) {
          if (l = We, l !== null && (h = Td(l, n), h !== 0 && h !== u.retryLane))
            throw u.retryLane = h, ul(e, h), tn(l, e, h), yc;
          cs();
        }
        t = Hg(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, nt = Sn(h.nextSibling), St = t, De = !0, Oa = null, bn = !1, e !== null && Tm(t, e), t = Gr(t, l), t.flags |= 134221824;
      return t;
    }
    return e = sa(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ci(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(s(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function bc(e, t, n, l, r) {
    return gl(t), n = ec(
      e,
      t,
      n,
      l,
      void 0,
      r
    ), l = tc(), e !== null && !ht ? (nc(e, t, r), ga(e, t, r)) : (De && l && Er(t), t.flags |= 1, bt(e, t, n, r), t.child);
  }
  function qg(e, t, n, l, r, u) {
    return gl(t), t.updateQueue = null, n = Gm(
      t,
      l,
      n,
      r
    ), Vm(e), l = tc(), e !== null && !ht ? (nc(e, t, u), ga(e, t, u)) : (De && l && Er(t), t.flags |= 1, bt(e, t, n, u), t.child);
  }
  function Ig(e, t, n, l, r) {
    if (gl(t), t.stateNode === null) {
      var u = ei, h = n.contextType;
      typeof h == "object" && h !== null && (u = Mt(h)), u = new n(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = vc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, Yu(t), h = n.contextType, u.context = typeof h == "object" && h !== null ? Mt(h) : ei, u.state = t.memoizedState, h = n.getDerivedStateFromProps, typeof h == "function" && (hc(
        t,
        n,
        h,
        l
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (h = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), h !== u.state && vc.enqueueReplaceState(u, u.state, null), ro(t, l, u, r), oo(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var x = t.memoizedProps, N = Sl(n, x);
      u.props = N;
      var $ = u.context, G = n.contextType;
      h = ei, typeof G == "object" && G !== null && (h = Mt(G));
      var F = n.getDerivedStateFromProps;
      G = typeof F == "function" || typeof u.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, G || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (x || $ !== h) && Mg(
        t,
        u,
        l,
        h
      ), za = !1;
      var j = t.memoizedState;
      u.state = j, ro(t, l, u, r), oo(), $ = t.memoizedState, x || j !== $ || za ? (typeof F == "function" && (hc(
        t,
        n,
        F,
        l
      ), $ = t.memoizedState), (N = za || Ng(
        t,
        n,
        N,
        l,
        j,
        $,
        h
      )) ? (G || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = $), u.props = l, u.state = $, u.context = h, l = N) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, Xu(e, t), h = t.memoizedProps, G = Sl(n, h), u.props = G, F = t.pendingProps, j = u.context, $ = n.contextType, N = ei, typeof $ == "object" && $ !== null && (N = Mt($)), x = n.getDerivedStateFromProps, ($ = typeof x == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== F || j !== N) && Mg(
        t,
        u,
        l,
        N
      ), za = !1, j = t.memoizedState, u.state = j, ro(t, l, u, r), oo();
      var H = t.memoizedState;
      h !== F || j !== H || za || e !== null && e.dependencies !== null && Ar(e.dependencies) ? (typeof x == "function" && (hc(
        t,
        n,
        x,
        l
      ), H = t.memoizedState), (G = za || Ng(
        t,
        n,
        G,
        l,
        j,
        H,
        N
      ) || e !== null && e.dependencies !== null && Ar(e.dependencies)) ? ($ || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, H, N), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        H,
        N
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = H), u.props = l, u.state = H, u.context = N, l = G) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, ci(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = bl(
      t,
      e.child,
      null,
      r
    ), t.child = bl(
      t,
      null,
      n,
      r
    )) : bt(e, t, n, r), t.memoizedState = u.state, e = t.child) : e = ga(
      e,
      t,
      r
    ), e;
  }
  function Vg(e, t, n, l) {
    return fl(), t.flags |= 256, bt(e, t, n, l), t.child;
  }
  var xc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Sc(e) {
    return { baseLanes: e, cachePool: wm() };
  }
  function Ec(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= cn), e;
  }
  function Gg(e, t, n) {
    var l = t.pendingProps, r = !1, u = (t.flags & 128) !== 0, h;
    if ((h = u) || (h = e !== null && e.memoizedState === null ? !1 : (Dt.current & 2) !== 0), h && (r = !0, t.flags &= -129), h = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (De) {
        if (r ? Ba(t) : Ha(), (e = nt) ? (e = dv(
          e,
          bn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: In, overflow: Vn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = _m(e), n.return = t, t.child = n, St = t, nt = null)) : e = null, e === null) throw wa(t);
        return Ef(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, r ? (Ha(), r = t.mode, u = Yr(
        { mode: "hidden", children: u },
        r
      ), l = cl(
        l,
        r,
        n,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = Sc(n), l.childLanes = Ec(
        e,
        h,
        n
      ), t.memoizedState = xc, mo(null, l)) : (Ba(t), _c(t, u));
    }
    var x = e.memoizedState;
    if (x !== null) {
      var N = x.dehydrated;
      if (N !== null)
        return Q0(
          e,
          t,
          u,
          h,
          l,
          N,
          x,
          n
        );
    }
    return r ? (Ha(), r = l.fallback, u = t.mode, x = e.child, N = x.sibling, l = sa(x, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = x.subtreeFlags & 1206910976, N !== null ? r = sa(N, r) : (r = cl(
      r,
      u,
      n,
      null
    ), r.flags |= 2), r.return = t, l.return = t, l.sibling = r, t.child = l, mo(null, l), l = t.child, r = e.child.memoizedState, r === null ? r = Sc(n) : (u = r.cachePool, u !== null ? (x = mt._currentValue, u = u.parent !== x ? { parent: x, pool: x } : u) : u = wm(), r = {
      baseLanes: r.baseLanes | n,
      cachePool: u
    }), l.memoizedState = r, l.childLanes = Ec(
      e,
      h,
      n
    ), t.memoizedState = xc, mo(e.child, l)) : (Ba(t), n = e.child, e = n.sibling, n = sa(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (h = t.deletions, h === null ? (t.deletions = [e], t.flags |= 16) : h.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function _c(e, t) {
    return t = Yr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Yr(e, t) {
    return e = Ft(22, e, null, t), e.lanes = 0, e;
  }
  function Xr(e, t, n) {
    return bl(t, e.child, null, n), e = _c(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Q0(e, t, n, l, r, u, h, x) {
    if (n)
      return t.flags & 256 ? (Ba(t), t.flags &= -257, Xr(
        e,
        t,
        x
      )) : t.memoizedState !== null ? (Ha(), t.child = e.child, t.flags |= 128, null) : (Ha(), u = r.fallback, h = t.mode, r = Yr(
        { mode: "visible", children: r.children },
        h
      ), u = cl(
        u,
        h,
        x,
        null
      ), u.flags |= 2, r.return = t, u.return = t, r.sibling = u, t.child = r, bl(t, e.child, null, x), r = t.child, r.memoizedState = Sc(x), r.childLanes = Ec(
        e,
        l,
        x
      ), t.memoizedState = xc, mo(null, r));
    if (Ba(t), Ef(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var N = l.dgst;
      return l = N, l !== "" && (r = Error(s(419)), r.stack = "", r.digest = l, eo({ value: r, source: null, stack: null })), Xr(
        e,
        t,
        x
      );
    }
    if (ht || ml(e, t, x, !1), l = (x & e.childLanes) !== 0, ht || l) {
      if (La.current !== null)
        return Xr(
          e,
          t,
          x
        );
      if (l = We, l !== null && (r = Td(
        l,
        x
      ), r !== 0 && r !== h.retryLane))
        throw h.retryLane = r, ul(e, r), tn(l, e, r), yc;
      return Sf(u) || cs(), Xr(
        e,
        t,
        x
      );
    }
    return Sf(u) ? (t.flags |= 192, t.child = e.child, null) : (e = h.treeContext, nt = Sn(u.nextSibling), St = t, De = !0, Oa = null, bn = !1, e !== null && Tm(t, e), t = _c(
      t,
      r.children
    ), t.flags |= 134221824, t);
  }
  function Yg(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Cr(e.return, t, n);
  }
  function Xg(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Rr(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Pr(e, t, n, l, r, u) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: n,
      tailMode: r,
      treeForkCount: u
    } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = l, h.tail = n, h.tailMode = r, h.treeForkCount = u);
  }
  function Cc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Ac(e, t, n) {
    var l = t.pendingProps, r = l.revealOrder, u = l.tail;
    l = l.children;
    var h = Dt.current;
    if (t.flags & 128)
      return so(t, h), null;
    var x = (h & 2) !== 0;
    if (x ? (h = h & 1 | 2, t.flags |= 128) : h &= 1, so(t, h), r === "backwards" && e !== null ? (Cc(e), bt(e, t, l, n), Cc(e)) : bt(e, t, l, n), l = De ? Wi : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Yg(e, n, t);
        else if (e.tag === 19)
          Yg(e, n, t);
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
    switch (r) {
      case "backwards":
        n = Xg(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null, Cc(t)), Pr(
          t,
          !0,
          r,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, r = t.child, t.child = null; r !== null; ) {
          if (e = r.alternate, e !== null && Rr(e) === null) {
            t.child = r;
            break;
          }
          e = r.sibling, r.sibling = n, n = r, r = e;
        }
        Pr(
          t,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "together":
        Pr(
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
        n = Xg(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null), Pr(
          t,
          !1,
          r,
          n,
          u,
          l
        );
    }
    return t.child;
  }
  function Pg(e, t, n) {
    var l = t.pendingProps;
    return Ra(t, t.type, l.value), bt(e, t, l.children, n), t.child;
  }
  function ga(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Ga |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (ml(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = sa(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = sa(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Tc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ar(e)));
  }
  function Z0(e, t, n) {
    switch (t.tag) {
      case 3:
        $n(t, t.stateNode.containerInfo), Ra(t, mt, e.memoizedState.cache), fl();
        break;
      case 27:
      case 5:
        ta(t);
        break;
      case 4:
        $n(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ra(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Fu(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Ba(t), t.flags |= 128, null;
          l = ml(
            e,
            t,
            n,
            !1
          );
          var r = t.child.childLanes;
          return l || (n & r) !== 0 ? Gg(e, t, n) : (Ba(t), e = ga(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        Ba(t);
        break;
      case 19:
        if (t.flags & 128)
          return Ac(
            e,
            t,
            n
          );
        if (r = (e.flags & 128) !== 0, l = (n & t.childLanes) !== 0, l || (ml(
          e,
          t,
          n,
          !1
        ), l = (n & t.childLanes) !== 0), r) {
          if (l)
            return Ac(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (r = t.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), so(t, Dt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Lg(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        Ra(t, mt, e.memoizedState.cache);
    }
    return ga(e, t, n);
  }
  function Kg(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ht = !0;
      else {
        if (!Tc(e, n) && (t.flags & 128) === 0)
          return ht = !1, Z0(
            e,
            t,
            n
          );
        ht = (e.flags & 131072) !== 0;
      }
    else
      ht = !1, De && (t.flags & 1048576) !== 0 && Am(t, Wi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = pl(t.elementType), t.type = e, typeof e == "function")
            Ru(e) ? (l = Sl(e, l), t.tag = 1, t = Ig(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = bc(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var r = e.$$typeof;
              if (r === K) {
                t.tag = 11, t = zg(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (r === ce) {
                t.tag = 14, t = $g(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (r === fe) {
                t.tag = 10, t.type = e, t = Pg(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = ge(e) || e, Error(s(306, t, ""));
          }
        }
        return t;
      case 0:
        return bc(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return l = t.type, r = Sl(
          l,
          t.pendingProps
        ), Ig(
          e,
          t,
          l,
          r,
          n
        );
      case 3:
        e: {
          if ($n(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(s(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          r = u.element, Xu(e, t), ro(t, l, null, n);
          var h = t.memoizedState;
          if (l = h.cache, Ra(t, mt, l), l !== u.cache && Hu(
            t,
            [mt],
            n,
            !0
          ), oo(), l = h.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: h.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Vg(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== r) {
              r = vn(
                Error(s(424)),
                t
              ), eo(r), t = Vg(
                e,
                t,
                l,
                n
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
              for (nt = Sn(e.firstChild), St = t, De = !0, Oa = null, bn = !0, n = Lm(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (fl(), l === r) {
              t = ga(
                e,
                t,
                n
              );
              break e;
            }
            bt(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ci(e, t), e === null ? (n = bv(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : De || (t.stateNode = Jh(
          t.type,
          t.pendingProps,
          At.current,
          t
        )) : t.memoizedState = bv(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ta(t), e === null && De && (l = t.stateNode = hv(
          t.type,
          t.pendingProps,
          At.current
        ), St = t, bn = !0, r = nt, Ka(t.type) ? (_f = r, nt = Sn(l.firstChild)) : nt = r), bt(
          e,
          t,
          t.pendingProps.children,
          n
        ), ci(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && De && ((r = l = nt) && (l = Gb(
          l,
          t.type,
          t.pendingProps,
          bn
        ), l !== null ? (t.stateNode = l, St = t, nt = Sn(l.firstChild), bn = !1, r = !0) : r = !1), r || wa(t)), ta(t), r = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, l = u.children, gf(r, u) ? l = null : h !== null && gf(r, h) && (t.flags |= 32), t.memoizedState !== null && (r = ec(
          e,
          t,
          B0,
          null,
          null,
          n
        ), Mi._currentValue = r), ci(e, t), bt(e, t, l, n), t.child;
      case 6:
        return e === null && De && ((e = n = nt) && (n = Yb(
          n,
          t.pendingProps,
          bn
        ), n !== null ? (t.stateNode = n, St = t, nt = null, e = !0) : e = !1), e || wa(t)), null;
      case 13:
        return Gg(e, t, n);
      case 4:
        return $n(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = bl(
          t,
          null,
          l,
          n
        ) : bt(e, t, l, n), t.child;
      case 11:
        return zg(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return l = t.pendingProps, ci(e, t), bt(e, t, l, n), t.child;
      case 8:
        return bt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return bt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Pg(e, t, n);
      case 9:
        return r = t.type._context, l = t.pendingProps.children, gl(t), r = Mt(r), l = l(r), t.flags |= 1, bt(e, t, l, n), t.child;
      case 14:
        return $g(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Ug(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Ac(e, t, n);
      case 31:
        return K0(e, t, n);
      case 22:
        return Lg(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return gl(t), l = Mt(mt), e === null ? (r = Vu(), r === null && (r = We, u = qu(), r.pooledCache = u, u.refCount++, u !== null && (r.pooledCacheLanes |= n), r = u), t.memoizedState = { parent: l, cache: r }, Yu(t), Ra(t, mt, r)) : ((e.lanes & n) !== 0 && (Xu(e, t), ro(t, null, null, n), oo()), r = e.memoizedState, u = t.memoizedState, r.parent !== l ? (r = { parent: l, cache: l }, t.memoizedState = r, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r), Ra(t, mt, l)) : (l = u.cache, Ra(t, mt, l), l !== r.cache && Hu(
          t,
          [mt],
          n,
          !0
        ))), bt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : De && Er(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : ci(e, t), bt(e, t, l.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function ha(e) {
    e.flags |= 4;
  }
  function Nc(e, t, n, l, r) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? _v(t, l) : _v(t, l) && (l.src !== n.src || l.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (r & 335544128) === r)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (kh()) e.flags |= 8192;
        else
          throw yl = kr, Gu;
    } else e.flags &= -16777217;
  }
  function Qg(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Cv(t))
      if (kh()) e.flags |= 8192;
      else
        throw yl = kr, Gu;
  }
  function Kr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? ll() : 536870912, e.lanes |= t, hi |= t);
  }
  function go(e, t) {
    if (!De)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, l = null; n !== null; )
            n.alternate !== null && (l = n), n = n.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function at(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, l = 0;
    if (t)
      for (var r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags & 1206910976, l |= r.flags & 1206910976, r.return = e, r = r.sibling;
    else
      for (r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags, l |= r.flags, r.return = e, r = r.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function F0(e, t, n) {
    var l = t.pendingProps;
    switch ($u(t), t.tag) {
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
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), fa(mt), mn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ai(t) ? ha(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Lu())), at(t), null;
      case 26:
        var r = t.type, u = t.memoizedState;
        return e === null ? (ha(t), u !== null ? (at(t), Qg(t, u)) : (at(t), Nc(
          t,
          r,
          null,
          l,
          n
        ))) : u ? u !== e.memoizedState ? (ha(t), at(t), Qg(t, u)) : (at(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ha(t), at(t), Nc(
          t,
          r,
          e,
          l,
          n
        )), null;
      case 27:
        if (_e(t), n = At.current, r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ha(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return at(t), t.subtreeFlags &= -33554433, null;
          }
          e = ct.current, ai(t) ? Nm(t) : (e = hv(r, l, n), t.stateNode = e, ha(t));
        }
        return at(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (_e(t), r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ha(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return at(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = ct.current, ai(t))
            Nm(t);
          else {
            var h = Ao(
              At.current
            );
            switch (u) {
              case 1:
                u = h.createElementNS(
                  "http://www.w3.org/2000/svg",
                  r
                );
                break;
              case 2:
                u = h.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  r
                );
                break;
              default:
                switch (r) {
                  case "svg":
                    u = h.createElementNS(
                      "http://www.w3.org/2000/svg",
                      r
                    );
                    break;
                  case "math":
                    u = h.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    u = h.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? h.createElement("select", {
                      is: l.is
                    }) : h.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? h.createElement(r, { is: l.is }) : h.createElement(r);
                }
            }
            u[Nt] = t, u[Zt] = l;
            e: for (h = t.child; h !== null; ) {
              if (h.tag === 5 || h.tag === 6)
                u.appendChild(h.stateNode);
              else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                h.child.return = h, h = h.child;
                continue;
              }
              if (h === t) break e;
              for (; h.sibling === null; ) {
                if (h.return === null || h.return === t)
                  break e;
                h = h.return;
              }
              h.sibling.return = h.return, h = h.sibling;
            }
            t.stateNode = u;
            e: switch (wt(u, r, l), r) {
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
            l && ha(t);
          }
        }
        return at(t), t.subtreeFlags &= -33554433, Nc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && ha(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(s(166));
          if (e = At.current, ai(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, r = St, r !== null)
              switch (r.tag) {
                case 27:
                case 5:
                  l = r.memoizedProps;
              }
            e[Nt] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || Kh(e.nodeValue, n)), e || wa(t, !0);
          } else
            e = Ao(e).createTextNode(
              l
            ), e[Nt] = t, t.stateNode = e;
        }
        return at(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = ai(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[Nt] = t;
            } else
              fl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            at(t), e = !1;
          } else
            n = Lu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (rn(t), t) : (rn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return at(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (r = ai(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!r) throw Error(s(318));
              if (r = t.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(s(317));
              r[Nt] = t;
            } else
              fl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            at(t), r = !1;
          } else
            r = Lu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), r = !0;
          if (!r)
            return t.flags & 256 ? (rn(t), t) : (rn(t), null);
        }
        return rn(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, r = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (r = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== r && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Kr(t, t.updateQueue), at(t), null);
      case 4:
        return mn(), e === null && uf(t.stateNode.containerInfo), t.flags |= 67108864, at(t), null;
      case 10:
        return fa(t.type), at(t), null;
      case 19:
        if (Ju(t), l = t.memoizedState, l === null) return at(t), null;
        if (r = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (r) go(l, !1);
          else {
            if (ut !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Rr(e), u !== null) {
                  for (t.flags |= 128, go(l, !1), e = u.updateQueue, t.updateQueue = e, Kr(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Em(n, e), n = n.sibling;
                  return so(
                    t,
                    Dt.current & 1 | 2
                  ), De && ua(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Lt() > os && (t.flags |= 128, r = !0, go(l, !1), t.lanes = 4194304);
          }
        else {
          if (!r)
            if (e = Rr(u), e !== null) {
              if (t.flags |= 128, r = !0, e = e.updateQueue, t.updateQueue = e, Kr(t, e), go(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !De)
                return at(t), null;
            } else
              2 * Lt() - l.renderingStartTime > os && n !== 536870912 && (t.flags |= 128, r = !0, go(l, !1), t.lanes = 4194304);
          l.isBackwards ? (u.sibling = t.child, t.child = u) : (e = l.last, e !== null ? e.sibling = u : t.child = u, l.last = u);
        }
        if (l.tail !== null) {
          e = l.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Lt(), e.sibling = null, u = Dt.current, u = r ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !n || De ? so(t, u) : (n = u, Ae(kt, t), Ae(Dt, n), Bt === null && (Bt = t)), De && ua(t, l.treeForkCount), e;
        }
        return at(t), null;
      case 22:
      case 23:
        return rn(t), Zu(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (at(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : at(t), n = t.updateQueue, n !== null && Kr(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && qe(vl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), fa(mt), at(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, at(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function J0(e, t) {
    switch ($u(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return fa(mt), mn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return _e(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (rn(t), t.alternate === null)
            throw Error(s(340));
          fl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (rn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          fl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ju(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return mn(), null;
      case 10:
        return fa(t.type), null;
      case 22:
      case 23:
        return rn(t), Zu(), e !== null && qe(vl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return fa(mt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Zg(e, t) {
    switch ($u(t), t.tag) {
      case 3:
        fa(mt), mn();
        break;
      case 26:
      case 27:
      case 5:
        _e(t);
        break;
      case 4:
        mn();
        break;
      case 31:
        t.memoizedState !== null && rn(t);
        break;
      case 13:
        rn(t);
        break;
      case 19:
        Ju(t);
        break;
      case 10:
        fa(t.type);
        break;
      case 22:
      case 23:
        rn(t), Zu(), e !== null && qe(vl);
        break;
      case 24:
        fa(mt);
    }
  }
  function ho(e, t) {
    try {
      var n = t.updateQueue, l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var r = l.next;
        n = r;
        do {
          if ((n.tag & e) === e) {
            l = void 0;
            var u = n.create, h = n.inst;
            l = u(), h.destroy = l;
          }
          n = n.next;
        } while (n !== r);
      }
    } catch (x) {
      Xe(t, t.return, x);
    }
  }
  function qa(e, t, n) {
    try {
      var l = t.updateQueue, r = l !== null ? l.lastEffect : null;
      if (r !== null) {
        var u = r.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var h = l.inst, x = h.destroy;
            if (x !== void 0) {
              h.destroy = void 0, r = t;
              var N = n, $ = x;
              try {
                $();
              } catch (G) {
                Xe(
                  r,
                  N,
                  G
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (G) {
      Xe(t, t.return, G);
    }
  }
  function Fg(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Hm(t, n);
      } catch (l) {
        Xe(e, e.return, l);
      }
    }
  }
  function Jg(e, t, n) {
    n.props = Sl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      Xe(e, t, l);
    }
  }
  function Gn(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            var r = e.stateNode, u = oa(e.memoizedProps, r);
            (r.ref === null || r.ref.name !== u) && (r.ref = iv(u)), l = r.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var h = new dn(e);
              y(
                e.child,
                !1,
                Ib,
                h,
                void 0,
                void 0
              ), e.stateNode = h;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(l) : n.current = l;
      }
    } catch (x) {
      Xe(e, t, x);
    }
  }
  function Ot(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (r) {
          Xe(e, t, r);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Xe(e, t, r);
        }
      else n.current = null;
  }
  function Qr(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        fv(
          e.stateNode,
          t[n]
        );
  }
  function Wg(e) {
    for (var t = e.return; t !== null && (kc(t) && fv(e.stateNode, t.stateNode), !Mc(t)); )
      t = t.return;
  }
  function vo(e) {
    for (var t = e.return; t !== null && (kc(t) && Vb(e.stateNode, t.stateNode), !Mc(t)); )
      t = t.return;
  }
  function Mc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function kc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Dc(e) {
    var t = e.type, n = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && l.focus();
          break e;
        case "img":
          n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet);
      }
    } catch (r) {
      Xe(e, e.return, r);
    }
  }
  function Oc(e, t, n) {
    try {
      var l = e.stateNode;
      Cb(l, e.type, n, t), l[Zt] = t;
    } catch (r) {
      Xe(e, e.return, r);
    }
  }
  function eh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ka(e.type) || e.tag === 4;
  }
  function wc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || eh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ka(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Rc(e, t, n, l) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(r, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(r), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = qn)), Qr(e, l), Le = !0;
    else if (r !== 4 && (r === 27 && (Qr(e, l), l = null, Ka(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Rc(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        Rc(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function Zr(e, t, n, l) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? n.insertBefore(r, t) : n.appendChild(r), Qr(e, l), Le = !0;
    else if (r !== 4 && (r === 27 && (Qr(e, l), l = null, Ka(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Zr(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        Zr(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function th(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, r = t.attributes; r.length; )
        t.removeAttributeNode(r[0]);
      wt(t, l, n), t[Nt] = e, t[Zt] = n;
    } catch (u) {
      Xe(e, e.return, u);
    }
  }
  var Fr = !1, sn = null;
  function nh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Fr = !0);
  }
  var Yn = null;
  function ah() {
    var e = Yn;
    return Yn = null, e;
  }
  var Jt = 0;
  function fi(e, t, n, l, r) {
    return Jt = 0, lh(
      e.child,
      t,
      n,
      l,
      r
    );
  }
  function lh(e, t, n, l, r) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var h = e.stateNode;
        if (l !== null) {
          var x = pf(h);
          l.push(x), x.view && (u = !0);
        } else
          u || pf(h).view && (u = !0);
        Fr = !0, av(
          h,
          Jt === 0 ? t : t + "_" + Jt,
          n
        ), Jt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && r || lh(
        e.child,
        t,
        n,
        l,
        r
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Xn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? lv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Xn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Jr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Jr(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(s(544));
          var n = t.name;
          t = ra(t.default, t.share), t !== "none" && (fi(
            e,
            n,
            t,
            null,
            !1
          ) || Xn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function jc(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, l = e.memoizedProps, r = oa(l, n), u = ra(
        l.default,
        n.paired ? l.share : l.enter
      );
      u !== "none" ? fi(e, r, u, null, !1) ? (Jr(e), n.paired || t || bi(e, l.onEnter)) : Xn(e.child, !1) : Jr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        jc(e, t), e = e.sibling;
    else Jr(e);
  }
  function zc(e) {
    if (sn !== null && sn.size !== 0) {
      var t = sn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, l = n.name;
              if (l != null && l !== "auto") {
                var r = t.get(l);
                if (r !== void 0) {
                  var u = ra(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (fi(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, r.paired = u, u.paired = r, bi(e, n.onShare)) : Xn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            zc(e);
          }
          e = e.sibling;
        }
    }
  }
  function $c(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = oa(t, e.stateNode), l = sn !== null ? sn.get(n) : void 0, r = ra(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      r !== "none" && (fi(e, n, r, null, !1) ? l !== void 0 ? (r = e.stateNode, l.paired = r, r.paired = l, sn.delete(n), bi(e, t.onShare)) : bi(e, t.onExit) : Xn(e.child, !1)), sn !== null && zc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        $c(e), e = e.sibling;
    else
      sn !== null && zc(e);
  }
  function ih(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = oa(t, e.stateNode);
        t = ra(t.default, t.update), e.flags &= -5, t !== "none" && fi(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && ih(e);
      e = e.sibling;
    }
  }
  function Uc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Xn(e.child, !1));
          }
          Uc(e);
        }
        e = e.sibling;
      }
  }
  function Wr(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Xn(e.child, !1), Uc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Wr(e), e = e.sibling;
    else Uc(e);
  }
  function oh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Xn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && oh(e), e = e.sibling;
  }
  function Lc(e, t, n, l, r, u, h) {
    for (var x = !1; t !== null; ) {
      if (t.tag === 5) {
        var N = t.stateNode;
        if (u !== null && Jt < u.length) {
          var $ = u[Jt], G = pf(N);
          ($.view || G.view) && (x = !0);
          var F;
          if (F = (e.flags & 4) === 0)
            if (G.clip) F = !0;
            else {
              F = $.rect;
              var j = G.rect;
              F = F.y !== j.y || F.x !== j.x || F.height !== j.height || F.width !== j.width;
            }
          F && (e.flags |= 4), G.abs ? G = !$.abs : ($ = $.rect, G = G.rect, G = $.height !== G.height || $.width !== G.width), G && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && av(
          N,
          Jt === 0 ? n : n + "_" + Jt,
          r
        ), x && (e.flags & 4) !== 0 || (Yn === null && (Yn = []), Yn.push(
          N,
          Jt === 0 ? l : l + "_" + Jt,
          t.memoizedProps
        )), Jt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && h ? e.flags |= t.flags & 32 : Lc(
        e,
        t.child,
        n,
        l,
        r,
        u,
        h
      ) && (x = !0));
      t = t.sibling;
    }
    return x;
  }
  function rh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, l = e.stateNode, r = oa(n, l), u = ra(n.default, n.update), h;
        h = e.memoizedState, e.memoizedState = null, l = e;
        var x = e.child;
        Jt = 0, r = Lc(
          l,
          x,
          r,
          r,
          u,
          h,
          !1
        ), (e.flags & 4) !== 0 && r && bi(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && rh(e);
      e = e.sibling;
    }
  }
  var Et = !1, Ge = !1, Pn = !1, Bc = !1, sh = typeof WeakSet == "function" ? WeakSet : Set, _t = null, Kn = !1, po = !1, es = !1, Hc = !1;
  function W0(e, t, n) {
    if (e = e.containerInfo, df = ki, e = dm(e), Tu(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var r = l.getSelection && l.getSelection();
          if (r && r.rangeCount !== 0) {
            l = r.anchorNode;
            var u = r.anchorOffset, h = r.focusNode;
            r = r.focusOffset;
            try {
              l.nodeType, h.nodeType;
            } catch {
              l = null;
              break e;
            }
            var x = 0, N = -1, $ = -1, G = 0, F = 0, j = e, H = null;
            t: for (; ; ) {
              for (var de; j !== l || u !== 0 && j.nodeType !== 3 || (N = x + u), j !== h || r !== 0 && j.nodeType !== 3 || ($ = x + r), j.nodeType === 3 && (x += j.nodeValue.length), (de = j.firstChild) !== null; )
                H = j, j = de;
              for (; ; ) {
                if (j === e) break t;
                if (H === l && ++G === u && (N = x), H === h && ++F === r && ($ = x), (de = j.nextSibling) !== null) break;
                j = H, H = j.parentNode;
              }
              j = de;
            }
            l = N === -1 || $ === -1 ? null : { start: N, end: $ };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (mf = { focusedElem: e, selectionRange: l }, ki = !1, n = (n & 335544064) === n, _t = t, t = n ? 9270 : 1024; _t !== null; ) {
      if (e = _t, n && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          n && $c(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && nh(e), ts(n);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && n && $c(l), ts(n);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            n && nh(e), ts(n);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, _t = l) : (n && ih(e), ts(n));
      }
    }
    sn = null;
  }
  function ts(e) {
    for (; _t !== null; ) {
      var t = _t, n = e, l = t.alternate, r = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((r & 1024) !== 0 && l !== null) {
            n = void 0, r = l.memoizedProps, l = l.memoizedState;
            var u = t.stateNode;
            try {
              var h = Sl(
                t.type,
                r
              );
              n = u.getSnapshotBeforeUpdate(
                h,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (x) {
              Xe(t, t.return, x);
            }
          }
          break;
        case 3:
          if ((r & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, n = l.nodeType, n === 9)
              xf(l);
            else if (n === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  xf(l);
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
          n && l !== null && (n = oa(
            l.memoizedProps,
            l.stateNode
          ), r = t.memoizedProps, r = ra(r.default, r.update), r !== "none" && fi(
            l,
            n,
            r,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((r & 1024) !== 0) throw Error(s(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, _t = l;
        break;
      }
      _t = t.return;
    }
  }
  function uh(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Qn(e, n), l & 4 && ho(5, n);
        break;
      case 1:
        if (Qn(e, n), l & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (h) {
              Xe(n, n.return, h);
            }
          else {
            var r = Sl(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                r,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (h) {
              Xe(
                n,
                n.return,
                h
              );
            }
          }
        l & 64 && Fg(n), l & 512 && Gn(n, n.return);
        break;
      case 3:
        if (Qn(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Hm(e, t);
          } catch (h) {
            Xe(n, n.return, h);
          }
        }
        break;
      case 27:
        t === null && l & 4 && th(n);
      case 26:
      case 5:
        Qn(e, n), t === null && l & 4 && Dc(n), l & 512 && Gn(n, n.return);
        break;
      case 12:
        Qn(e, n);
        break;
      case 31:
        Qn(e, n), l & 4 && mh(e, n);
        break;
      case 13:
        Qn(e, n), l & 4 && gh(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = fb.bind(
          null,
          n
        ), Xb(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || Et, !l) {
          var u = t !== null && t.memoizedState !== null || Ge;
          t = Et, r = Ge, Et = l, (Ge = u) && !r ? (l = 2, (n.subtreeFlags & 8772) !== 0 && (l |= 1), kn(
            e,
            n,
            l
          )) : Qn(e, n), Et = t, Ge = r;
        }
        break;
      case 30:
        Qn(e, n), l & 512 && Gn(n, n.return);
        break;
      case 7:
        l & 512 && Gn(n, n.return);
      default:
        Qn(e, n);
    }
  }
  function qc(e, t) {
    for (e = e.child; e !== null; )
      ch(e, t), e = e.sibling;
  }
  function ch(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var l = n.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var r = e.stateNode, u = e.memoizedProps.style, h = u != null && u.hasOwnProperty("display") ? u.display : null;
            r.style.display = h == null || typeof h == "boolean" ? "" : ("" + h).trim();
          }
        } catch (N) {
          Xe(e, e.return, N);
        }
        Ic(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Le = !0;
        } catch (N) {
          Xe(e, e.return, N);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          t ? nv(x, !0) : nv(e.stateNode, !1);
        } catch (N) {
          Xe(e, e.return, N);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && qc(e, t);
        break;
      default:
        qc(e, t);
    }
  }
  function Ic(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, l = t;
          switch (n.tag) {
            case 4:
              ch(n, l);
              break e;
            case 22:
              n.memoizedState === null && Ic(n, l);
              break e;
            default:
              Ic(n, l);
          }
        }
        e = e.sibling;
      }
  }
  function fh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, fh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && or(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var lt = null, Wt = !1;
  function Nn(e, t, n) {
    for (n = n.child; n !== null; )
      dh(e, t, n), n = n.sibling;
  }
  function dh(e, t, n) {
    if (xe && typeof xe.onCommitFiberUnmount == "function")
      try {
        xe.onCommitFiberUnmount(oe, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ge || Ot(n, t), Nn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ge && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ge || Ot(n, t), vo(n);
        var l = lt, r = Wt;
        Ka(n.type) && (lt = n.stateNode, Wt = !1), Nn(
          e,
          t,
          n
        ), vv(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), lt = l, Wt = r;
        break;
      case 5:
        Ge || Ot(n, t), vo(n);
      case 6:
        if (n.tag === 6 && vo(n), l = lt, r = Wt, lt = null, Nn(
          e,
          t,
          n
        ), lt = l, Wt = r, lt !== null)
          if (Wt)
            try {
              (lt.nodeType === 9 ? lt.body : lt.nodeName === "HTML" ? lt.ownerDocument.body : lt).removeChild(n.stateNode), Le = !0;
            } catch (u) {
              Xe(
                n,
                t,
                u
              );
            }
          else
            try {
              lt.removeChild(n.stateNode), Le = !0;
            } catch (u) {
              Xe(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        lt !== null && (Wt ? (e = lt, tv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Di(e)) : tv(lt, n.stateNode));
        break;
      case 4:
        l = lt, r = Wt, lt = n.stateNode.containerInfo, Wt = !0, Nn(
          e,
          t,
          n
        ), lt = l, Wt = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qa(2, n, t), Ge || qa(4, n, t), Nn(
          e,
          t,
          n
        );
        break;
      case 1:
        Ge || (Ot(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && Jg(
          n,
          t,
          l
        )), Nn(
          e,
          t,
          n
        );
        break;
      case 21:
        Nn(
          e,
          t,
          n
        );
        break;
      case 22:
        Ge = (l = Ge) || n.memoizedState !== null, Nn(
          e,
          t,
          n
        ), Ge = l;
        break;
      case 30:
        Ot(n, t), Nn(
          e,
          t,
          n
        );
        break;
      case 7:
        Ge || Ot(n, t), Nn(
          e,
          t,
          n
        );
        break;
      default:
        Nn(
          e,
          t,
          n
        );
    }
  }
  function mh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Di(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
    }
  }
  function gh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Di(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
  }
  function eb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new sh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new sh()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function ns(e, t) {
    var n = eb(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var r = db.bind(null, e, l);
        l.then(r, r);
      }
    });
  }
  function Yt(e, t, n) {
    var l = t.deletions;
    if (l !== null)
      for (var r = 0; r < l.length; r++) {
        var u = l[r], h = e, x = t, N = x;
        e: for (; N !== null; ) {
          switch (N.tag) {
            case 27:
              if (Ka(N.type)) {
                lt = N.stateNode, Wt = !1;
                break e;
              }
              break;
            case 5:
              lt = N.stateNode, Wt = !1;
              break e;
            case 3:
            case 4:
              lt = N.stateNode.containerInfo, Wt = !0;
              break e;
          }
          N = N.return;
        }
        if (lt === null) throw Error(s(160));
        dh(h, x, u), lt = null, Wt = !1, h = u.alternate, h !== null && (h.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        hh(t, e, n), t = t.sibling;
  }
  var Mn = null;
  function hh(e, t, n) {
    var l = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (r & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var h = l[u];
            h.ref.impl = h.nextImpl;
          }
        Yt(t, e, n), Xt(e), r & 4 && (qa(3, e, e.return), ho(3, e), qa(5, e, e.return));
        break;
      case 1:
        Yt(t, e, n), Xt(e), r & 512 && (Ge || l === null || Ot(l, l.return)), r & 64 && Et && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = Mn, Yt(t, e, n), Xt(e), r & 512 && (Ge || l === null || Ot(l, l.return)), r & 4)
          if (r = l !== null ? l.memoizedState : null, n = e.memoizedState, l === null)
            if (n === null)
              if (e.stateNode === null)
                if (Et)
                  e.stateNode = Jh(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, r = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        l = r.getElementsByTagName("title")[0], (!l || l[Ii] || l[Nt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = r.createElement(t), r.head.insertBefore(
                          l,
                          r.querySelector("head > title")
                        )), wt(l, t, n), l[Nt] = e, xt(l), t = l;
                        break e;
                      case "link":
                        if (u = Ev(
                          "link",
                          "href",
                          r
                        ).get(t + (n.href || ""))) {
                          for (h = 0; h < u.length; h++)
                            if (l = u[h], l.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && l.getAttribute("rel") === (n.rel == null ? null : n.rel) && l.getAttribute("title") === (n.title == null ? null : n.title) && l.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(h, 1);
                              break t;
                            }
                        }
                        l = r.createElement(t), wt(l, t, n), r.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = Ev(
                          "meta",
                          "content",
                          r
                        ).get(t + (n.content || ""))) {
                          for (h = 0; h < u.length; h++)
                            if (l = u[h], l.getAttribute("content") === (n.content == null ? null : "" + n.content) && l.getAttribute("name") === (n.name == null ? null : n.name) && l.getAttribute("property") === (n.property == null ? null : n.property) && l.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && l.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(h, 1);
                              break t;
                            }
                        }
                        l = r.createElement(t), wt(l, t, n), r.head.appendChild(l);
                        break;
                      default:
                        throw Error(s(468, t));
                    }
                    l[Nt] = e, xt(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                Et || Nf(u, e.type, e.stateNode);
            else
              e.stateNode = Sv(
                u,
                n,
                e.memoizedProps
              );
          else
            r !== n ? (r === null ? (t = l.stateNode, t === null || Ge || t.parentNode.removeChild(t)) : r.count--, n === null ? Et || Nf(u, e.type, e.stateNode) : Sv(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && Oc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Yt(t, e, n), Xt(e), r & 512 && (Ge || l === null || Ot(l, l.return)), l !== null && r & 4 && Oc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = Pn, Pn = !1, Yt(t, e, n), Pn = u, Xt(e), r & 512 && (Ge || l === null || Ot(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Pl(t, ""), Le = !0;
          } catch (G) {
            Xe(e, e.return, G);
          }
        }
        r & 4 && e.stateNode != null && (t = e.memoizedProps, Oc(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), r & 1024 && (Bc = !0);
        break;
      case 6:
        if (Yt(t, e, n), Xt(e), r & 4) {
          if (e.stateNode === null)
            throw Error(s(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Le = !0;
          } catch (G) {
            Xe(e, e.return, G);
          }
        }
        break;
      case 3:
        if (Le = !1, ps = null, u = Mn, Mn = To(t.containerInfo), Yt(t, e, n), Mn = u, Xt(e), r & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Di(t.containerInfo);
          } catch (G) {
            Xe(e, e.return, G);
          }
        Bc && (Bc = !1, vh(e)), Le = !1;
        break;
      case 4:
        r = Pn, Pn = Et, l = $d(), u = Mn, Mn = To(
          e.stateNode.containerInfo
        ), Yt(t, e, n), Xt(e), Mn = u, Le && po && (es = !0), Le = l, Pn = r;
        break;
      case 12:
        Yt(t, e, n), Xt(e);
        break;
      case 31:
        Yt(t, e, n), Xt(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ns(e, t)));
        break;
      case 13:
        Yt(t, e, n), Xt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (is = Lt()), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ns(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, h = l !== null && l.memoizedState !== null;
        var x = Et, N = Ge, $ = Pn;
        Et = x || u, Pn = $ || u, Ge = N || h, Yt(t, e, n), Ge = N, Pn = $, Et = x, Xt(e), r & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || h || Et || Ge || (t = h || Ge, n = Et, l = Ge, Et = u || Et, Ge = t, Ia(e, 2), Et = n, Ge = l), !u && Pn || qc(e, u)), r & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, ns(e, n))));
        break;
      case 19:
        Yt(t, e, n), Xt(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ns(e, t)));
        break;
      case 30:
        r & 512 && (Ge || l === null || Ot(l, l.return)), r = $d(), u = po, h = (n & 335544064) === n, x = e.memoizedProps, po = h && ra(
          x.default,
          x.update
        ) !== "none", Yt(t, e, n), Xt(e), h && l !== null && Le && (e.flags |= 4), po = u, Le = r;
        break;
      case 21:
        break;
      case 7:
        r & 512 && (Ge || l === null || Ot(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Yt(t, e, n), Xt(e);
    }
  }
  function Xt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, l = e.return; l !== null; ) {
          if (eh(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var r = e.return; r !== null; ) {
          if (kc(r)) {
            var u = r.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (Mc(r)) break;
          r = r.return;
        }
        var h = l;
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var x = n.stateNode, N = wc(e);
            Zr(
              e,
              N,
              x,
              h
            );
            break;
          case 5:
            var $ = n.stateNode;
            n.flags & 32 && (Pl($, ""), n.flags &= -33);
            var G = wc(e);
            Zr(
              e,
              G,
              $,
              h
            );
            break;
          case 3:
          case 4:
            var F = n.stateNode.containerInfo, j = wc(e);
            Rc(
              e,
              j,
              F,
              h
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (H) {
        Xe(e, e.return, H);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function vh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        vh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ki = !0, t.reset(), ki = !1), e = e.sibling;
      }
  }
  function di(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        ph(t, e), t = t.sibling;
    else rh(t);
  }
  function ph(e, t) {
    var n = e.alternate;
    if (n === null) jc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Hc = Kn = !1, ah(), di(t, e), !Kn && !es) {
            if (e = Yn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                n = e[l];
                var r = e[l + 1];
                lv(n, e[l + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + r + ")"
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
            )), Hc = !0;
          }
          Yn = null;
          break;
        case 5:
          di(t, e);
          break;
        case 4:
          l = Kn, Kn = !1, di(t, e), Kn && (es = !0), Kn = l;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? jc(e, !1) : di(t, e));
          break;
        case 30:
          l = Kn, r = ah(), Kn = !1, di(t, e), Kn && (e.flags |= 4);
          var u = e.memoizedProps, h = e.stateNode;
          t = oa(u, h), h = oa(n.memoizedProps, h);
          var x = ra(u.default, u.update);
          x === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, Jt = 0, t = Lc(
            e,
            n,
            t,
            h,
            x,
            u,
            !0
          ), Jt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (bi(
            e,
            e.memoizedProps.onUpdate
          ), Yn = r) : r !== null && (r.push.apply(r, Yn), Yn = r), Kn = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          di(t, e);
      }
  }
  function Qn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        uh(e, t.alternate, t), t = t.sibling;
  }
  function Ia(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, l = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qa(4, n, n.return), Ia(
            n,
            l
          );
          break;
        case 1:
          Ot(n, n.return);
          var r = n.stateNode;
          typeof r.componentWillUnmount == "function" && Jg(
            n,
            n.return,
            r
          ), Ia(
            n,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && vv(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Ot(n, n.return), n.tag !== 5 && n.tag !== 27 || vo(n), Ia(
            n,
            l
          );
          break;
        case 6:
          vo(n);
          break;
        case 26:
          Ot(n, n.return), r = n.stateNode, n.memoizedState !== null || r === null || Ge || r.parentNode.removeChild(r), Ia(
            n,
            l
          );
          break;
        case 22:
          n.memoizedState === null && Ia(
            n,
            l
          );
          break;
        case 30:
          Ot(n, n.return), Ia(
            n,
            l
          );
          break;
        case 7:
          Ot(n, n.return);
        default:
          Ia(
            n,
            l
          );
      }
      e = e.sibling;
    }
  }
  function kn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var l = t.alternate, r = e, u = t, h = u.flags, x = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          kn(
            r,
            u,
            n
          ), ho(4, u);
          break;
        case 1:
          if (kn(
            r,
            u,
            n
          ), l = u, r = l.stateNode, typeof r.componentDidMount == "function")
            try {
              r.componentDidMount();
            } catch (G) {
              Xe(l, l.return, G);
            }
          if (l = u, r = l.updateQueue, r !== null) {
            var N = l.stateNode;
            try {
              var $ = r.shared.hiddenCallbacks;
              if ($ !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < $.length; r++)
                  Bm($[r], N);
            } catch (G) {
              Xe(l, l.return, G);
            }
          }
          x && h & 64 && Fg(u), Gn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && th(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Wg(u), kn(
            r,
            u,
            n
          ), x && l === null && h & 4 && Dc(u), Gn(u, u.return);
          break;
        case 6:
          Wg(u);
          break;
        case 26:
          N = u.stateNode, u.memoizedState !== null || N === null || Et || Nf(
            To(N.ownerDocument),
            u.type,
            N
          ), kn(
            r,
            u,
            n
          ), x && l === null && h & 4 && Dc(u), Gn(u, u.return);
          break;
        case 12:
          kn(
            r,
            u,
            n
          );
          break;
        case 31:
          kn(
            r,
            u,
            n
          ), x && h & 4 && mh(r, u);
          break;
        case 13:
          kn(
            r,
            u,
            n
          ), x && h & 4 && gh(r, u);
          break;
        case 22:
          u.memoizedState === null && kn(
            r,
            u,
            n
          ), Gn(u, u.return);
          break;
        case 30:
          kn(
            r,
            u,
            n
          ), Gn(u, u.return);
          break;
        case 7:
          Gn(u, u.return);
        default:
          kn(
            r,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Vc(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && to(n));
  }
  function Gc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && to(e));
  }
  function xn(e, t, n, l) {
    var r = (n & 335544064) === n;
    if (t.subtreeFlags & (r ? 10262 : 10256))
      for (t = t.child; t !== null; )
        yh(
          e,
          t,
          n,
          l
        ), t = t.sibling;
    else r && oh(t);
  }
  function yh(e, t, n, l) {
    var r = (n & 335544064) === n;
    r && t.alternate === null && t.return !== null && t.return.alternate !== null && Wr(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        xn(
          e,
          t,
          n,
          l
        ), u & 2048 && ho(9, t);
        break;
      case 1:
        xn(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        xn(
          e,
          t,
          n,
          l
        ), r && Hc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && to(u)));
        break;
      case 12:
        if (u & 2048) {
          xn(
            e,
            t,
            n,
            l
          ), u = t.stateNode;
          try {
            var h = t.memoizedProps, x = h.id, N = h.onPostCommit;
            typeof N == "function" && N(
              x,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch ($) {
            Xe(t, t.return, $);
          }
        } else
          xn(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        xn(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        xn(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        h = t.stateNode, x = t.alternate, t.memoizedState !== null ? (r && x !== null && x.memoizedState === null && Wr(x), h._visibility & 2 ? xn(
          e,
          t,
          n,
          l
        ) : yo(
          e,
          t
        )) : (r && x !== null && x.memoizedState !== null && Wr(t), h._visibility & 2 ? xn(
          e,
          t,
          n,
          l
        ) : (h._visibility |= 2, mi(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Vc(x, t);
        break;
      case 24:
        xn(
          e,
          t,
          n,
          l
        ), u & 2048 && Gc(t.alternate, t);
        break;
      case 30:
        r && (u = t.alternate, u !== null && (Xn(u.child, !0), Xn(t.child, !0))), xn(
          e,
          t,
          n,
          l
        );
        break;
      default:
        xn(
          e,
          t,
          n,
          l
        );
    }
  }
  function mi(e, t, n, l, r) {
    for (r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, h = t, x = n, N = l, $ = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          mi(
            u,
            h,
            x,
            N,
            r
          ), ho(8, h);
          break;
        case 23:
          break;
        case 22:
          var G = h.stateNode;
          h.memoizedState !== null ? G._visibility & 2 ? mi(
            u,
            h,
            x,
            N,
            r
          ) : yo(
            u,
            h
          ) : (G._visibility |= 2, mi(
            u,
            h,
            x,
            N,
            r
          )), r && $ & 2048 && Vc(
            h.alternate,
            h
          );
          break;
        case 24:
          mi(
            u,
            h,
            x,
            N,
            r
          ), r && $ & 2048 && Gc(h.alternate, h);
          break;
        default:
          mi(
            u,
            h,
            x,
            N,
            r
          );
      }
      t = t.sibling;
    }
  }
  function yo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, l = t, r = l.flags;
        switch (l.tag) {
          case 22:
            yo(n, l), r & 2048 && Vc(
              l.alternate,
              l
            );
            break;
          case 24:
            yo(n, l), r & 2048 && Gc(l.alternate, l);
            break;
          default:
            yo(n, l);
        }
        t = t.sibling;
      }
  }
  var El = 8192;
  function _l(e, t, n) {
    if (e.subtreeFlags & El)
      for (e = e.child; e !== null; )
        bh(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function bh(e, t, n) {
    switch (e.tag) {
      case 26:
        _l(
          e,
          t,
          n
        ), e.flags & El && (e.memoizedState !== null ? ox(
          n,
          Mn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Tv(n, e)));
        break;
      case 5:
        _l(
          e,
          t,
          n
        ), e.flags & El && (e = e.stateNode, (t & 335544128) === t && Tv(n, e));
        break;
      case 3:
      case 4:
        var l = Mn;
        Mn = To(e.stateNode.containerInfo), _l(
          e,
          t,
          n
        ), Mn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = El, El = 16777216, _l(
          e,
          t,
          n
        ), El = l) : _l(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & El) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var r = e.stateNode;
          r.paired = null, sn === null && (sn = /* @__PURE__ */ new Map()), sn.set(l, r);
        }
        _l(
          e,
          t,
          n
        );
        break;
      default:
        _l(
          e,
          t,
          n
        );
    }
  }
  function xh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function bo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          _t = l, Eh(
            l,
            e
          );
        }
      xh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Sh(e), e = e.sibling;
  }
  function Sh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        bo(e), e.flags & 2048 && qa(9, e, e.return);
        break;
      case 3:
        bo(e);
        break;
      case 12:
        bo(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, as(e)) : bo(e);
        break;
      default:
        bo(e);
    }
  }
  function as(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          _t = l, Eh(
            l,
            e
          );
        }
      xh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          qa(8, t, t.return), as(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, as(t));
          break;
        default:
          as(t);
      }
      e = e.sibling;
    }
  }
  function Eh(e, t) {
    for (; _t !== null; ) {
      var n = _t;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          qa(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          to(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, _t = l;
      else
        e: for (n = e; _t !== null; ) {
          l = _t;
          var r = l.sibling, u = l.return;
          if (fh(l), l === n) {
            _t = null;
            break e;
          }
          if (r !== null) {
            r.return = u, _t = r;
            break e;
          }
          _t = u;
        }
    }
  }
  var tb = {
    getCacheForType: function(e) {
      var t = Mt(mt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Mt(mt).controller.signal;
    }
  }, nb = typeof WeakMap == "function" ? WeakMap : Map, He = 0, We = null, Oe = null, Re = 0, Ye = 0, un = null, Va = !1, gi = !1, Yc = !1, va = 0, ut = 0, Ga = 0, Cl = 0, ls = 0, cn = 0, hi = 0, xo = null, en = null, Xc = !1, is = 0, _h = 0, os = 1 / 0, rs = null, Ya = null, rt = 0, Dn = null, Al = null, Zn = 0, Pc = 0, Kc = null, Ch = null, vi = null, pi = null, yi = null, So = 0, ss = null;
  function fn() {
    return (He & 2) !== 0 && Re !== 0 ? Re & -Re : re.T !== null ? lf() : Nd();
  }
  function Ah() {
    if (cn === 0)
      if ((Re & 536870912) === 0 || De) {
        var e = Bl;
        Bl <<= 1, (Bl & 3932160) === 0 && (Bl = 262144), cn = e;
      } else cn = 536870912;
    return e = kt.current, e !== null && (e.flags |= 32), cn;
  }
  function bi(e, t) {
    if (t != null) {
      var n = e.stateNode, l = n.ref;
      l === null && (l = n.ref = iv(
        oa(e.memoizedProps, n)
      )), pi === null && (pi = []), pi.push(t.bind(null, l));
    }
  }
  function tn(e, t, n) {
    (e === We && (Ye === 2 || Ye === 9) || e.cancelPendingCommit !== null) && (xi(e, 0), Xa(
      e,
      Re,
      cn,
      !1
    )), Ta(e, n), ((He & 2) === 0 || e !== We) && (e === We && ((He & 2) === 0 && (Cl |= n), ut === 4 && Xa(
      e,
      Re,
      cn,
      !1
    )), Fn(e));
  }
  function Th(e, t, n) {
    if ((He & 6) !== 0) throw Error(s(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Aa(e, t), r = l ? ib(e, t) : Zc(e, t, !0), u = l;
    do {
      if (r === 0) {
        gi && !l && Xa(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !ab(n)) {
          r = Zc(e, t, !1), u = !1;
          continue;
        }
        if (r === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var h = 0;
          else
            h = e.pendingLanes & -536870913, h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
          if (h !== 0) {
            t = h;
            e: {
              var x = e;
              r = xo;
              var N = x.current.memoizedState.isDehydrated;
              if (N && (xi(x, h).flags |= 256), h = Zc(
                x,
                h,
                !1
              ), h !== 2 && h !== 6) {
                if (Yc && !N) {
                  x.errorRecoveryDisabledLanes |= u, Cl |= u, r = 4;
                  break e;
                }
                u = en, en = r, u !== null && (en === null ? en = u : en.push.apply(
                  en,
                  u
                ));
              }
              r = h;
            }
            if (u = !1, r !== 2) continue;
          }
        }
        if (r === 1) {
          xi(e, 0), Xa(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, u = r, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Xa(
                l,
                t,
                cn,
                !Va
              );
              break e;
            case 2:
              en = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (r = is + 300 - Lt(), 10 < r)) {
            if (Xa(
              l,
              t,
              cn,
              !Va
            ), Hl(l, 0, !0) !== 0) break e;
            Zn = t, l.timeoutHandle = vf(
              Nh.bind(
                null,
                l,
                n,
                en,
                rs,
                Xc,
                t,
                cn,
                Cl,
                hi,
                Va,
                u,
                "Throttled",
                -0,
                0
              ),
              r
            );
            break e;
          }
          Nh(
            l,
            n,
            en,
            rs,
            Xc,
            t,
            cn,
            Cl,
            hi,
            Va,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Fn(e);
  }
  function Nh(e, t, n, l, r, u, h, x, N, $, G, F, j, H) {
    e.timeoutHandle = -1;
    var de = t.subtreeFlags, ye = (u & 335544064) === u;
    if (F = null, (ye || de & 8192 || (de & 16785408) === 16785408) && (F = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: qn
    }, sn = null, bh(
      t,
      u,
      F
    ), ye && (de = F, ye = e.containerInfo, ye = (ye.nodeType === 9 ? ye : ye.ownerDocument).__reactViewTransition, ye != null && (de.count++, de.waitingForViewTransition = !0, de = ko.bind(de), ye.finished.then(de, de))), de = (u & 62914560) === u ? is - Lt() : (u & 4194048) === u ? _h - Lt() : 0, de = rx(
      F,
      de
    ), de !== null)) {
      Zn = u, e.cancelPendingCommit = de(
        zh.bind(
          null,
          e,
          t,
          u,
          n,
          l,
          r,
          h,
          x,
          N,
          $,
          G,
          F,
          null,
          j,
          H
        )
      ), Xa(e, u, h, !$);
      return;
    }
    zh(
      e,
      t,
      u,
      n,
      l,
      r,
      h,
      x,
      N,
      $,
      G,
      F
    );
  }
  function ab(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var r = n[l], u = r.getSnapshot;
          r = r.value;
          try {
            if (!on(u(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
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
  function Xa(e, t, n, l) {
    t = Hn(e, t), t &= ~ls, t &= ~Cl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var r = t; 0 < r; ) {
      var u = 31 - Ve(r), h = 1 << u;
      l[u] = -1, r &= ~h;
    }
    n !== 0 && It(e, n, t);
  }
  function us() {
    return (He & 6) === 0 ? (Eo(0), !1) : !0;
  }
  function Qc() {
    if (Oe !== null) {
      if (Ye === 0)
        var e = Oe.return;
      else
        e = Oe, ca = dl = null, ac(e), oi = null, lo = 0, e = Oe;
      for (; e !== null; )
        Zg(e.alternate, e), e = e.return;
      Oe = null;
    }
  }
  function xi(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, Nb(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Zn = 0, Qc(), We = e, Oe = n = sa(e.current, null), Re = t, Ye = 0, un = null, Va = !1, gi = Aa(e, t), Yc = !1, hi = cn = ls = Cl = Ga = ut = 0, en = xo = null, Xc = !1, va = Hn(e, t), pr(), n;
  }
  function Mh(e, t) {
    Me = null, re.H = Ir, t === ii || t === Mr ? (t = zm(), Ye = 3) : t === Gu ? (t = zm(), Ye = 4) : Ye = t === yc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, un = t, Oe === null && (ut = 1, Vr(
      e,
      vn(t, e.current)
    ));
  }
  function kh() {
    var e = kt.current;
    return e === null ? !0 : (Re & 4194048) === Re ? Bt === null : (Re & 62914560) === Re || (Re & 536870912) !== 0 ? e === Bt : !1;
  }
  function Dh() {
    var e = re.H;
    return re.H = Ir, e === null ? Ir : e;
  }
  function Oh() {
    var e = re.A;
    return re.A = tb, e;
  }
  function cs() {
    ut = 4, Va || (Re & 4194048) !== Re && kt.current !== null || (gi = !0), (Ga & 134217727) === 0 && (Cl & 134217727) === 0 || We === null || Xa(
      We,
      Re,
      cn,
      !1
    );
  }
  function Zc(e, t, n) {
    var l = He;
    He |= 2;
    var r = Dh(), u = Oh();
    (We !== e || Re !== t) && (rs = null, xi(e, t)), t = !1;
    var h = ut;
    e: do
      try {
        if (Ye !== 0 && Oe !== null) {
          var x = Oe, N = un;
          switch (Ye) {
            case 8:
              Qc(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              kt.current === null && (t = !0);
              var $ = Ye;
              if (Ye = 0, un = null, Si(e, x, N, $), n && gi) {
                h = 0;
                break e;
              }
              break;
            default:
              $ = Ye, Ye = 0, un = null, Si(e, x, N, $);
          }
        }
        lb(), h = ut;
        break;
      } catch (G) {
        Mh(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ca = dl = null, He = l, re.H = r, re.A = u, Oe === null && (We = null, Re = 0, pr()), h;
  }
  function lb() {
    for (; Oe !== null; ) wh(Oe);
  }
  function ib(e, t) {
    var n = He;
    He |= 2;
    var l = Dh(), r = Oh();
    We !== e || Re !== t ? (rs = null, os = Lt() + 500, xi(e, t)) : gi = Aa(
      e,
      t
    );
    e: do
      try {
        if (Ye !== 0 && Oe !== null) {
          t = Oe;
          var u = un;
          t: switch (Ye) {
            case 1:
              Ye = 0, un = null, Si(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Rm(u)) {
                Ye = 0, un = null, Rh(t);
                break;
              }
              t = function() {
                Ye !== 2 && Ye !== 9 || We !== e || (Ye = 7), Fn(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ye = 7;
              break e;
            case 4:
              Ye = 5;
              break e;
            case 7:
              Rm(u) ? (Ye = 0, un = null, Rh(t)) : (Ye = 0, un = null, Si(e, t, u, 7));
              break;
            case 5:
              var h = null;
              switch (Oe.tag) {
                case 26:
                  h = Oe.memoizedState;
                case 5:
                case 27:
                  var x = Oe;
                  if (h ? Cv(h) : x.stateNode.complete) {
                    Ye = 0, un = null;
                    var N = x.sibling;
                    if (N !== null) Oe = N;
                    else {
                      var $ = x.return;
                      $ !== null ? (Oe = $, fs($)) : Oe = null;
                    }
                    break t;
                  }
              }
              Ye = 0, un = null, Si(e, t, u, 5);
              break;
            case 6:
              Ye = 0, un = null, Si(e, t, u, 6);
              break;
            case 8:
              Qc(), ut = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        ob();
        break;
      } catch (G) {
        Mh(e, G);
      }
    while (!0);
    return ca = dl = null, re.H = l, re.A = r, He = n, Oe !== null ? 0 : (We = null, Re = 0, pr(), ut);
  }
  function ob() {
    for (; Oe !== null && !nr(); )
      wh(Oe);
  }
  function wh(e) {
    var t = Kg(e.alternate, e, va);
    e.memoizedProps = e.pendingProps, t === null ? fs(e) : Oe = t;
  }
  function Rh(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = qg(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Re
        );
        break;
      case 11:
        t = qg(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Re
        );
        break;
      case 5:
        ac(t);
        var l = t;
        l === St && (De ? (_r(l), l.tag === 5 && l.stateNode != null && (nt = l.stateNode)) : (_r(l), De = !0));
      default:
        Zg(n, t), t = Oe = Em(t, va), t = Kg(n, t, va);
    }
    e.memoizedProps = e.pendingProps, t === null ? fs(e) : Oe = t;
  }
  function Si(e, t, n, l) {
    ca = dl = null, ac(t), oi = null, lo = 0;
    var r = t.return;
    try {
      if (P0(
        e,
        r,
        t,
        n,
        Re
      )) {
        ut = 1, Vr(
          e,
          vn(n, e.current)
        ), Oe = null;
        return;
      }
    } catch (u) {
      if (r !== null) throw Oe = r, u;
      ut = 1, Vr(
        e,
        vn(n, e.current)
      ), Oe = null;
      return;
    }
    t.flags & 32768 ? (De || l === 1 ? e = !0 : gi || (Re & 536870912) !== 0 ? e = !1 : (Va = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = kt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), jh(t, e)) : fs(t);
  }
  function fs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        jh(
          t,
          Va
        );
        return;
      }
      e = t.return;
      var n = F0(
        t.alternate,
        t,
        va
      );
      if (n !== null) {
        Oe = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Oe = t;
        return;
      }
      Oe = t = e;
    } while (t !== null);
    ut === 0 && (ut = 5);
  }
  function jh(e, t) {
    do {
      var n = J0(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Oe = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Oe = e;
        return;
      }
      Oe = e = n;
    } while (e !== null);
    ut = 6, Oe = null;
  }
  function zh(e, t, n, l, r, u, h, x, N, $, G, F) {
    e.cancelPendingCommit = null;
    do
      ds();
    while (rt !== 0);
    if ((He & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      e === We && (Oe = We = null, Re = 0), Al = t, Dn = e, Zn = n, Kc = r, Ch = l, rb(
        e,
        t,
        n,
        h,
        x,
        N,
        F
      );
    }
  }
  function rb(e, t, n, l, r, u, h) {
    var x = t.lanes | t.childLanes;
    if (Pc = x, x |= Ou, ou(
      e,
      n,
      x,
      l,
      r,
      u
    ), pi = null, (n & 335544064) === n ? (yi = z0(e), l = 10262) : (yi = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, mb(Hi, function() {
      return ef(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Fr = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = re.T, re.T = null, r = le.p, le.p = 2, u = He, He |= 4;
      try {
        W0(e, t, n);
      } finally {
        He = u, le.p = r, re.T = l;
      }
    }
    rt = 1, Fr ? vi = Rb(
      h,
      e.containerInfo,
      yi,
      Fc,
      Jc,
      ub,
      Wc,
      ef,
      sb
    ) : (Fc(), Jc(), Wc());
  }
  function sb(e) {
    if (rt !== 0) {
      var t = Dn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function ub() {
    rt === 3 && (rt = 0, ph(Al, Dn), rt = 4);
  }
  function Fc() {
    if (rt === 1) {
      rt = 0;
      var e = Dn, t = Al, n = Zn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = re.T, re.T = null;
        var r = le.p;
        le.p = 2;
        var u = He;
        He |= 4;
        try {
          po = es = !1, hh(t, e, n), n = mf;
          var h = dm(e.containerInfo), x = n.focusedElem, N = n.selectionRange;
          if (h !== x && x && x.ownerDocument && fm(
            x.ownerDocument.documentElement,
            x
          )) {
            if (N !== null && Tu(x)) {
              var $ = N.start, G = N.end;
              if (G === void 0 && (G = $), "selectionStart" in x)
                x.selectionStart = $, x.selectionEnd = Math.min(
                  G,
                  x.value.length
                );
              else {
                var F = x.ownerDocument || document, j = F && F.defaultView || window;
                if (j.getSelection) {
                  var H = j.getSelection(), de = x.textContent.length, ye = Math.min(N.start, de), ke = N.end === void 0 ? ye : Math.min(N.end, de);
                  !H.extend && ye > ke && (h = ke, ke = ye, ye = h);
                  var z = cm(
                    x,
                    ye
                  ), D = cm(
                    x,
                    ke
                  );
                  if (z && D && (H.rangeCount !== 1 || H.anchorNode !== z.node || H.anchorOffset !== z.offset || H.focusNode !== D.node || H.focusOffset !== D.offset)) {
                    var L = F.createRange();
                    L.setStart(z.node, z.offset), H.removeAllRanges(), ye > ke ? (H.addRange(L), H.extend(D.node, D.offset)) : (L.setEnd(D.node, D.offset), H.addRange(L));
                  }
                }
              }
            }
            for (F = [], H = x; H = H.parentNode; )
              H.nodeType === 1 && F.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < F.length; x++) {
              var Z = F[x];
              Z.element.scrollLeft = Z.left, Z.element.scrollTop = Z.top;
            }
          }
          ki = !!df, mf = df = null;
        } finally {
          He = u, le.p = r, re.T = l;
        }
      }
      e.current = t, rt = 2;
    }
  }
  function Jc() {
    if (rt === 2) {
      rt = 0;
      var e = Dn, t = Al, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = re.T, re.T = null;
        var l = le.p;
        le.p = 2;
        var r = He;
        He |= 4;
        try {
          uh(e, t.alternate, t);
        } finally {
          He = r, le.p = l, re.T = n;
        }
      }
      rt = 3;
    }
  }
  function Wc() {
    if (rt === 4 || rt === 3) {
      rt = 0;
      var e = vi;
      vi = null, ar();
      var t = Dn, n = Al, l = Zn, r = Ch, u = (l & 335544064) === l ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? rt = 5 : (rt = 0, Al = Dn = null, $h(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Ya = null), su(l), n = n.stateNode, xe && typeof xe.onCommitFiberRoot == "function")
        try {
          xe.onCommitFiberRoot(
            oe,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        n = re.T, u = le.p, le.p = 2, re.T = null;
        try {
          for (var h = t.onRecoverableError, x = 0; x < r.length; x++) {
            var N = r[x];
            h(N.value, {
              componentStack: N.stack
            });
          }
        } finally {
          re.T = n, le.p = u;
        }
      }
      if (r = pi, h = yi, yi = null, r !== null && (pi = null, h === null && (h = []), e !== null))
        for (N = 0; N < r.length; N++)
          n = (0, r[N])(
            h
          ), n !== void 0 && e.finished.finally(n);
      (Zn & 3) !== 0 && ds(), Fn(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === ss ? So++ : (So = 0, ss = t) : (So = 0, ss = null), Eo(0);
    }
  }
  function $h(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, to(t)));
  }
  function ds() {
    return vi !== null && (vi.skipTransition(), vi = null), Fc(), Jc(), Wc(), ef();
  }
  function ef() {
    if (rt !== 5) return !1;
    var e = Dn, t = Pc;
    Pc = 0;
    var n = su(Zn), l = re.T, r = le.p;
    try {
      le.p = 32 > n ? 32 : n, re.T = null, n = Kc, Kc = null;
      var u = Dn, h = Zn;
      if (rt = 0, Al = Dn = null, Zn = 0, (He & 6) !== 0) throw Error(s(331));
      var x = He;
      if (He |= 4, Sh(u.current), yh(
        u,
        u.current,
        h,
        n
      ), He = x, Eo(0, !1), xe && typeof xe.onPostCommitFiberRoot == "function")
        try {
          xe.onPostCommitFiberRoot(oe, u);
        } catch {
        }
      return !0;
    } finally {
      le.p = r, re.T = l, $h(e, t);
    }
  }
  function Uh(e, t, n) {
    t = vn(n, t), t = pc(e.stateNode, t, 2), e = Ua(e, t, 2), e !== null && (Ta(e, 2), Fn(e));
  }
  function Xe(e, t, n) {
    if (e.tag === 3)
      Uh(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Uh(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ya === null || !Ya.has(l))) {
            e = vn(n, e), n = Rg(2), l = Ua(t, n, 2), l !== null && (jg(
              n,
              l,
              t,
              e
            ), Ta(l, 2), Fn(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function tf(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new nb();
      var r = /* @__PURE__ */ new Set();
      l.set(t, r);
    } else
      r = l.get(t), r === void 0 && (r = /* @__PURE__ */ new Set(), l.set(t, r));
    r.has(n) || (Yc = !0, r.add(n), e = cb.bind(null, e, t, n), t.then(e, e));
  }
  function cb(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, We === e && (Re & n) === n && ((ut === 4 || ut === 3 && (Re & 62914560) === Re && 300 > Lt() - is) && (He & 2) === 0 ? xi(e, 0) : ls |= n, hi === Re && (hi = 0)), Fn(e);
  }
  function Lh(e, t) {
    t === 0 && (t = ll()), e = ul(e, t), e !== null && (Ta(e, t), Fn(e));
  }
  function fb(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Lh(e, n);
  }
  function db(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, r = e.memoizedState;
        r !== null && (n = r.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    l !== null && l.delete(t), Lh(e, n);
  }
  function mb(e, t) {
    return $l(e, t);
  }
  var Ei = null, _i = null, nf = !1, ms = !1, af = !1, Pa = 0;
  function Fn(e) {
    e !== _i && e.next === null && (_i === null ? Ei = _i = e : _i = _i.next = e), ms = !0, nf || (nf = !0, hb());
  }
  function Eo(e, t) {
    if (!af && ms) {
      af = !0;
      do
        for (var n = !1, l = Ei; l !== null; ) {
          if (e !== 0) {
            var r = l.pendingLanes;
            if (r === 0) var u = 0;
            else {
              var h = l.suspendedLanes, x = l.pingedLanes;
              u = (1 << 31 - Ve(42 | e) + 1) - 1, u &= r & ~(h & ~x), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, Ih(l, u));
          } else
            u = Re, u = Hl(
              l,
              l === We ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Aa(l, u) || (n = !0, Ih(l, u));
          l = l.next;
        }
      while (n);
      af = !1;
    }
  }
  function gb() {
    Bh();
  }
  function Bh() {
    ms = nf = !1;
    var e = 0;
    Pa !== 0 && Tb() && (e = Pa);
    for (var t = Lt(), n = null, l = Ei; l !== null; ) {
      var r = l.next, u = Hh(l, t);
      u === 0 ? (l.next = null, n === null ? Ei = r : n.next = r, r === null && (_i = n)) : (n = l, (e !== 0 || (u & 3) !== 0) && (ms = !0)), l = r;
    }
    rt !== 0 && rt !== 5 || Eo(e), Pa !== 0 && (Pa = 0);
  }
  function Hh(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, r = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var h = 31 - Ve(u), x = 1 << h, N = r[h];
      N === -1 ? ((x & n) === 0 || (x & l) !== 0) && (r[h] = An(x, t)) : N <= t && (e.expiredLanes |= x), u &= ~x;
    }
    if (t = We, n = Re, n = Hl(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (Ye === 2 || Ye === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Ul(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Aa(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && Ul(l), su(n)) {
        case 2:
        case 8:
          n = Ll;
          break;
        case 32:
          n = Hi;
          break;
        case 268435456:
          n = qi;
          break;
        default:
          n = Hi;
      }
      return l = qh.bind(null, e), n = $l(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && Ul(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function qh(e, t) {
    if (rt !== 0 && rt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (ds() && e.callbackNode !== n)
      return null;
    var l = Re;
    return l = Hl(
      e,
      e === We ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Th(e, l, t), Hh(e, Lt()), e.callbackNode != null && e.callbackNode === n ? qh.bind(null, e) : null);
  }
  function Ih(e, t) {
    if (ds()) return null;
    Th(e, t, !0);
  }
  function hb() {
    Mb(function() {
      (He & 6) !== 0 ? $l(
        qt,
        gb
      ) : Bh();
    });
  }
  function lf() {
    if (Pa === 0) {
      var e = hl;
      e === 0 && (e = Cn, Cn <<= 1, (Cn & 261888) === 0 && (Cn = 256)), Pa = e;
    }
    return Pa;
  }
  function Vh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ur(e);
  }
  function vb(e, t, n, l, r) {
    if (t === "submit" && n && n.stateNode === r) {
      var u = Vh(
        (r[Zt] || null).action
      ), h = l.submitter;
      h && (t = (t = h[Zt] || null) ? Vh(t.formAction) : h.getAttribute("formAction"), t !== null && (u = t, h = null));
      var x = new mr(
        "action",
        "action",
        null,
        l,
        r
      );
      e.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Pa !== 0) {
                  var N = new FormData(r, h);
                  dc(
                    n,
                    {
                      pending: !0,
                      data: N,
                      method: r.method,
                      action: u
                    },
                    null,
                    N
                  );
                }
              } else
                typeof u == "function" && (x.preventDefault(), N = new FormData(r, h), dc(
                  n,
                  {
                    pending: !0,
                    data: N,
                    method: r.method,
                    action: u
                  },
                  u,
                  N
                ));
            },
            currentTarget: r
          }
        ]
      });
    }
  }
  for (var of = 0; of < Du.length; of++) {
    var rf = Du[of], pb = rf.toLowerCase(), yb = rf[0].toUpperCase() + rf.slice(1);
    Tn(
      pb,
      "on" + yb
    );
  }
  Tn(hm, "onAnimationEnd"), Tn(vm, "onAnimationIteration"), Tn(pm, "onAnimationStart"), Tn("dblclick", "onDoubleClick"), Tn("focusin", "onFocus"), Tn("focusout", "onBlur"), Tn(N0, "onTransitionRun"), Tn(M0, "onTransitionStart"), Tn(k0, "onTransitionCancel"), Tn(ym, "onTransitionEnd"), Yl("onMouseEnter", ["mouseout", "mouseover"]), Yl("onMouseLeave", ["mouseout", "mouseover"]), Yl("onPointerEnter", ["pointerout", "pointerover"]), Yl("onPointerLeave", ["pointerout", "pointerover"]), ol(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ol(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ol("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ol(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ol(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ol(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var _o = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), bb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_o)
  );
  function Gh(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], r = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var h = l.length - 1; 0 <= h; h--) {
            var x = l[h], N = x.instance, $ = x.currentTarget;
            if (x = x.listener, N !== u && r.isPropagationStopped())
              break e;
            u = x, r.currentTarget = $;
            try {
              u(r);
            } catch (G) {
              vr(G);
            }
            r.currentTarget = null, u = N;
          }
        else
          for (h = 0; h < l.length; h++) {
            if (x = l[h], N = x.instance, $ = x.currentTarget, x = x.listener, N !== u && r.isPropagationStopped())
              break e;
            u = x, r.currentTarget = $;
            try {
              u(r);
            } catch (G) {
              vr(G);
            }
            r.currentTarget = null, u = N;
          }
      }
    }
  }
  function we(e, t) {
    var n = t[kd];
    n === void 0 && (n = t[kd] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Yh(t, e, 2, !1), n.add(l));
  }
  function sf(e, t, n) {
    var l = 0;
    t && (l |= 4), Yh(
      n,
      e,
      l,
      t
    );
  }
  var gs = "_reactListening" + Math.random().toString(36).slice(2);
  function uf(e) {
    if (!e[gs]) {
      e[gs] = !0, wd.forEach(function(n) {
        n !== "selectionchange" && (bb.has(n) || sf(n, !1, e), sf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[gs] || (t[gs] = !0, sf("selectionchange", !1, t));
    }
  }
  function Yh(e, t, n, l) {
    switch (jv(t)) {
      case 2:
        var r = fx;
        break;
      case 8:
        r = dx;
        break;
      default:
        r = kf;
    }
    n = r.bind(
      null,
      t,
      n,
      e
    ), r = void 0, !vu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0), l ? r !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: r
    }) : e.addEventListener(t, n, !0) : r !== void 0 ? e.addEventListener(t, n, {
      passive: r
    }) : e.addEventListener(t, n, !1);
  }
  function cf(e, t, n, l, r) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var h = l.tag;
        if (h === 3 || h === 4) {
          var x = l.stateNode.containerInfo;
          if (x === r) break;
          if (h === 4)
            for (h = l.return; h !== null; ) {
              var N = h.tag;
              if ((N === 3 || N === 4) && h.stateNode.containerInfo === r)
                return;
              h = h.return;
            }
          for (; x !== null; ) {
            if (h = il(x), h === null) return;
            if (N = h.tag, N === 5 || N === 6 || N === 26 || N === 27) {
              l = u = h;
              continue e;
            }
            x = x.parentNode;
          }
        }
        l = l.return;
      }
    Yd(function() {
      var $ = u, G = gu(n), F = [];
      e: {
        var j = bm.get(e);
        if (j !== void 0) {
          var H = mr, de = e;
          switch (e) {
            case "keypress":
              if (fr(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = a0;
              break;
            case "focusin":
              de = "focus", H = xu;
              break;
            case "focusout":
              de = "blur", H = xu;
              break;
            case "beforeblur":
            case "afterblur":
              H = xu;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              H = Kd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = Yy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = s0;
              break;
            case hm:
            case vm:
            case pm:
              H = Ky;
              break;
            case ym:
              H = c0;
              break;
            case "scroll":
            case "scrollend":
              H = Vy;
              break;
            case "wheel":
              H = d0;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = Zy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = Zd;
              break;
            case "submit":
              H = o0;
              break;
            case "toggle":
            case "beforetoggle":
              H = g0;
          }
          var ye = (t & 4) !== 0, ke = !ye && (e === "scroll" || e === "scrollend"), z = ye ? j !== null ? j + "Capture" : null : j;
          ye = [];
          for (var D = $, L; D !== null; ) {
            var Z = D;
            if (L = Z.stateNode, Z = Z.tag, Z !== 5 && Z !== 26 && Z !== 27 || L === null || z === null || (Z = Gi(D, z), Z != null && ye.push(
              Co(D, Z, L)
            )), ke) break;
            D = D.return;
          }
          0 < ye.length && (j = new H(
            j,
            de,
            null,
            n,
            G
          ), F.push({ event: j, listeners: ye }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (H = e === "mouseover" || e === "pointerover", j = e === "mouseout" || e === "pointerout", H && n !== mu && (de = n.relatedTarget || n.fromElement) && (il(de) || de[Il]))
            break e;
          (j || H) && (de = G.window === G ? G : (H = G.ownerDocument) ? H.defaultView || H.parentWindow : window, j ? (H = n.relatedTarget || n.toElement, j = $, H = H ? il(H) : null, H !== null && (ke = f(H), ye = H.tag, H !== ke || ye !== 5 && ye !== 27 && ye !== 6) && (H = null)) : (j = null, H = $), j !== H && (ye = Kd, Z = "onMouseLeave", z = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (ye = Zd, Z = "onPointerLeave", z = "onPointerEnter", D = "pointer"), ke = j == null ? de : Vi(j), L = H == null ? de : Vi(H), de = new ye(
            Z,
            D + "leave",
            j,
            n,
            G
          ), de.target = ke, de.relatedTarget = L, Z = null, il(G) === $ && (ye = new ye(
            z,
            D + "enter",
            H,
            n,
            G
          ), ye.target = L, ye.relatedTarget = ke, Z = ye), ke = Z, ye = j && H ? q(
            j,
            H,
            xb
          ) : null, j !== null && Xh(
            F,
            de,
            j,
            ye,
            !1
          ), H !== null && ke !== null && Xh(
            F,
            ke,
            H,
            ye,
            !0
          )));
        }
        e: {
          if (j = $ ? Vi($) : window, H = j.nodeName && j.nodeName.toLowerCase(), H === "select" || H === "input" && j.type === "file")
            var he = lm;
          else if (nm(j))
            if (im)
              he = C0;
            else {
              he = E0;
              var je = S0;
            }
          else
            H = j.nodeName, !H || H.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? $ && du($.elementType) && (he = lm) : he = _0;
          if (he && (he = he(e, $))) {
            am(
              F,
              he,
              n,
              G
            );
            break e;
          }
          je && je(e, j, $);
        }
        switch (je = $ ? Vi($) : window, e) {
          case "focusin":
            (nm(je) || je.contentEditable === "true") && (Fl = je, Nu = $, Ji = null);
            break;
          case "focusout":
            Ji = Nu = Fl = null;
            break;
          case "mousedown":
            Mu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Mu = !1, mm(F, n, G);
            break;
          case "selectionchange":
            if (T0) break;
          case "keydown":
          case "keyup":
            mm(F, n, G);
        }
        var Se;
        if (Eu)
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
          Zl ? em(e, n) && (Ce = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (Fd && n.locale !== "ko" && (Zl || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && Zl && (Se = Xd()) : (Ma = G, pu = "value" in Ma ? Ma.value : Ma.textContent, Zl = !0)), je = hs($, Ce), 0 < je.length && (Ce = new Qd(
          Ce,
          e,
          null,
          n,
          G
        ), F.push({ event: Ce, listeners: je }), Se ? Ce.data = Se : (Se = tm(n), Se !== null && (Ce.data = Se)))), (Se = v0 ? p0(e, n) : y0(e, n)) && (Ce = hs($, "onBeforeInput"), 0 < Ce.length && (je = new Qd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          G
        ), F.push({
          event: je,
          listeners: Ce
        }), je.data = Se)), vb(
          F,
          e,
          $,
          n,
          G
        );
      }
      Gh(F, t);
    });
  }
  function Co(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function hs(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var r = e, u = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || u === null || (r = Gi(e, n), r != null && l.unshift(
        Co(e, r, u)
      ), r = Gi(e, t), r != null && l.push(
        Co(e, r, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function xb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Xh(e, t, n, l, r) {
    for (var u = t._reactName, h = []; n !== null && n !== l; ) {
      var x = n, N = x.alternate, $ = x.stateNode;
      if (x = x.tag, N !== null && N === l) break;
      x !== 5 && x !== 26 && x !== 27 || $ === null || (N = $, r ? ($ = Gi(n, u), $ != null && h.unshift(
        Co(n, $, N)
      )) : r || ($ = Gi(n, u), $ != null && h.push(
        Co(n, $, N)
      ))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var Sb = /\r\n?/g, Eb = /\u0000|\uFFFD/g;
  function Ph(e) {
    return (typeof e == "string" ? e : "" + e).replace(Sb, `
`).replace(Eb, "");
  }
  function Kh(e, t) {
    return t = Ph(t), Ph(e) === t;
  }
  function Pe(e, t, n, l, r, u) {
    switch (n) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Pl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Pl(e, "" + l);
        else return;
        break;
      case "className":
        sr(e, "class", l);
        break;
      case "tabIndex":
        sr(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        sr(e, n, l);
        break;
      case "style":
        Vd(e, l, u);
        return;
      case "data":
        if (t !== "object") {
          sr(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = ur(l), e.setAttribute(n, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (n === "formAction" ? (t !== "input" && Pe(e, t, "name", r.name, r, null), Pe(
            e,
            t,
            "formEncType",
            r.formEncType,
            r,
            null
          ), Pe(
            e,
            t,
            "formMethod",
            r.formMethod,
            r,
            null
          ), Pe(
            e,
            t,
            "formTarget",
            r.formTarget,
            r,
            null
          )) : (Pe(e, t, "encType", r.encType, r, null), Pe(e, t, "method", r.method, r, null), Pe(e, t, "target", r.target, r, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = ur(l), e.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (e.onclick = qn);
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
            throw Error(s(61));
          if (n = l.__html, n != null) {
            if (r.children != null) throw Error(s(60));
            (u != null ? u.__html : void 0) !== n && (e.innerHTML = n);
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
        n = ur(l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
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
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(n, l) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(n) : e.setAttribute(n, l);
        break;
      case "popover":
        we("beforetoggle", e), we("toggle", e), rr(e, "popover", l);
        break;
      case "xlinkActuate":
        la(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        la(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        la(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        la(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        la(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        la(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        la(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        la(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        la(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        rr(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = qy.get(n) || n, rr(e, n, l);
        else return;
    }
    Le = !0;
  }
  function ff(e, t, n, l, r, u) {
    switch (n) {
      case "style":
        Vd(e, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(s(61));
          if (n = l.__html, n != null) {
            if (r.children != null) throw Error(s(60));
            (u != null ? u.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Pl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Pl(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && we("scroll", e);
        return;
      case "onScrollEnd":
        l != null && we("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = qn);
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
        if (!Rd.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (r = n.endsWith("Capture"), u = n.slice(2, r ? n.length - 7 : void 0), t = e[Zt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, r), typeof l == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, l, r);
              break e;
            }
            Le = !0, n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : rr(e, n, l);
          }
        return;
    }
    Le = !0;
  }
  function wt(e, t, n) {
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
        var l = !1, r = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var h = n[u];
            if (h != null)
              switch (u) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, t));
                default:
                  Pe(e, t, u, h, n, null);
              }
          }
        r && Pe(e, t, "srcSet", n.srcSet, n, null), l && Pe(e, t, "src", n.src, n, null);
        return;
      case "input":
        we("invalid", e);
        var x = u = h = r = null, N = null, $ = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var G = n[l];
            if (G != null)
              switch (l) {
                case "name":
                  r = G;
                  break;
                case "type":
                  h = G;
                  break;
                case "checked":
                  N = G;
                  break;
                case "defaultChecked":
                  $ = G;
                  break;
                case "value":
                  u = G;
                  break;
                case "defaultValue":
                  x = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null)
                    throw Error(s(137, t));
                  break;
                default:
                  Pe(e, t, l, G, n, null);
              }
          }
        Bd(
          e,
          u,
          x,
          N,
          $,
          h,
          r,
          !1
        );
        return;
      case "select":
        we("invalid", e), l = h = u = null;
        for (r in n)
          if (n.hasOwnProperty(r) && (x = n[r], x != null))
            switch (r) {
              case "value":
                u = x;
                break;
              case "defaultValue":
                h = x;
                break;
              case "multiple":
                l = x;
              default:
                Pe(e, t, r, x, n, null);
            }
        t = u, n = h, e.multiple = !!l, t != null ? Xl(e, !!l, t, !1) : n != null && Xl(e, !!l, n, !0);
        return;
      case "textarea":
        we("invalid", e), u = r = l = null;
        for (h in n)
          if (n.hasOwnProperty(h) && (x = n[h], x != null))
            switch (h) {
              case "value":
                l = x;
                break;
              case "defaultValue":
                r = x;
                break;
              case "children":
                u = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(s(91));
                break;
              default:
                Pe(e, t, h, x, n, null);
            }
        qd(e, l, r, u);
        return;
      case "option":
        for (N in n)
          if (n.hasOwnProperty(N) && (l = n[N], l != null))
            switch (N) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Pe(e, t, N, l, n, null);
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
        for (l = 0; l < _o.length; l++)
          we(_o[l], e);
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
        for ($ in n)
          if (n.hasOwnProperty($) && (l = n[$], l != null))
            switch ($) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                Pe(e, t, $, l, n, null);
            }
        return;
      default:
        if (du(t)) {
          for (G in n)
            n.hasOwnProperty(G) && (l = n[G], l !== void 0 && ff(
              e,
              t,
              G,
              l,
              n,
              void 0
            ));
          return;
        }
    }
    for (x in n)
      n.hasOwnProperty(x) && (l = n[x], l != null && Pe(e, t, x, l, n, null));
  }
  var _b = {};
  function Cb(e, t, n, l) {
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
        var r = null, u = null, h = null, x = null, N = null, $ = null, G = null;
        for (H in n) {
          var F = n[H];
          if (n.hasOwnProperty(H) && F != null)
            switch (H) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                N = F;
              default:
                l.hasOwnProperty(H) || Pe(e, t, H, null, l, F);
            }
        }
        for (var j in l) {
          var H = l[j];
          if (F = n[j], l.hasOwnProperty(j) && (H != null || F != null))
            switch (j) {
              case "type":
                H !== F && (Le = !0), u = H;
                break;
              case "name":
                H !== F && (Le = !0), r = H;
                break;
              case "checked":
                H !== F && (Le = !0), $ = H;
                break;
              case "defaultChecked":
                H !== F && (Le = !0), G = H;
                break;
              case "value":
                H !== F && (Le = !0), h = H;
                break;
              case "defaultValue":
                H !== F && (Le = !0), x = H;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (H != null)
                  throw Error(s(137, t));
                break;
              default:
                H !== F && Pe(
                  e,
                  t,
                  j,
                  H,
                  l,
                  F
                );
            }
        }
        cu(
          e,
          h,
          x,
          N,
          $,
          G,
          u,
          r
        );
        return;
      case "select":
        H = h = x = j = null;
        for (u in n)
          if (N = n[u], n.hasOwnProperty(u) && N != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                H = N;
              default:
                l.hasOwnProperty(u) || Pe(
                  e,
                  t,
                  u,
                  null,
                  l,
                  N
                );
            }
        for (r in l)
          if (u = l[r], N = n[r], l.hasOwnProperty(r) && (u != null || N != null))
            switch (r) {
              case "value":
                u !== N && (Le = !0), j = u;
                break;
              case "defaultValue":
                u !== N && (Le = !0), x = u;
                break;
              case "multiple":
                u !== N && (Le = !0), h = u;
              default:
                u !== N && Pe(
                  e,
                  t,
                  r,
                  u,
                  l,
                  N
                );
            }
        t = x, n = h, l = H, j != null ? Xl(e, !!n, j, !1) : !!l != !!n && (t != null ? Xl(e, !!n, t, !0) : Xl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        H = j = null;
        for (x in n)
          if (r = n[x], n.hasOwnProperty(x) && r != null && !l.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Pe(e, t, x, null, l, r);
            }
        for (h in l)
          if (r = l[h], u = n[h], l.hasOwnProperty(h) && (r != null || u != null))
            switch (h) {
              case "value":
                r !== u && (Le = !0), j = r;
                break;
              case "defaultValue":
                r !== u && (Le = !0), H = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(s(91));
                break;
              default:
                r !== u && Pe(e, t, h, r, l, u);
            }
        Hd(e, j, H);
        return;
      case "option":
        for (var de in n)
          if (j = n[de], n.hasOwnProperty(de) && j != null && !l.hasOwnProperty(de))
            switch (de) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Pe(
                  e,
                  t,
                  de,
                  null,
                  l,
                  j
                );
            }
        for (N in l)
          if (j = l[N], H = n[N], l.hasOwnProperty(N) && j !== H && (j != null || H != null))
            switch (N) {
              case "selected":
                j !== H && (Le = !0), e.selected = j && typeof j != "function" && typeof j != "symbol";
                break;
              default:
                Pe(
                  e,
                  t,
                  N,
                  j,
                  l,
                  H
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
        for (var ye in n)
          j = n[ye], n.hasOwnProperty(ye) && j != null && !l.hasOwnProperty(ye) && Pe(e, t, ye, null, l, j);
        for ($ in l)
          if (j = l[$], H = n[$], l.hasOwnProperty($) && j !== H && (j != null || H != null))
            switch ($) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(s(137, t));
                break;
              default:
                Pe(
                  e,
                  t,
                  $,
                  j,
                  l,
                  H
                );
            }
        return;
      default:
        if (du(t)) {
          for (var ke in n)
            j = n[ke], n.hasOwnProperty(ke) && j !== void 0 && !l.hasOwnProperty(ke) && ff(
              e,
              t,
              ke,
              void 0,
              l,
              j
            );
          for (G in l)
            j = l[G], H = n[G], !l.hasOwnProperty(G) || j === H || j === void 0 && H === void 0 || ff(
              e,
              t,
              G,
              j,
              l,
              H
            );
          return;
        }
    }
    for (var z in n)
      j = n[z], n.hasOwnProperty(z) && j != null && !l.hasOwnProperty(z) && Pe(e, t, z, null, l, j);
    for (F in l)
      j = l[F], H = n[F], !l.hasOwnProperty(F) || j === H || j == null && H == null || Pe(e, t, F, j, l, H);
  }
  function Qh(e) {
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
  function Ab() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var r = n[l], u = r.transferSize, h = r.initiatorType, x = r.duration;
        if (u && x && Qh(h)) {
          for (h = 0, x = r.responseEnd, l += 1; l < n.length; l++) {
            var N = n[l], $ = N.startTime;
            if ($ > x) break;
            var G = N.transferSize, F = N.initiatorType;
            G && Qh(F) && (N = N.responseEnd, h += G * (N < x ? 1 : (x - $) / (N - $)));
          }
          if (--l, t += 8 * (u + h) / (r.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var df = null, mf = null;
  function Ao(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Zh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Fh(e, t) {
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
  function Jh(e, t, n, l) {
    return n = Ao(
      n
    ).createElement(e), n[Nt] = l, n[Zt] = t, wt(n, e, t), xt(n), n;
  }
  function gf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var hf = null;
  function Tb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === hf ? !1 : (hf = e, !0) : (hf = null, !1);
  }
  var vf = typeof setTimeout == "function" ? setTimeout : void 0, Nb = typeof clearTimeout == "function" ? clearTimeout : void 0, Wh = typeof Promise == "function" ? Promise : void 0, ev = typeof requestAnimationFrame == "function" ? requestAnimationFrame : vf, Mb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Wh < "u" ? function(e) {
    return Wh.resolve(null).then(e).catch(kb);
  } : vf;
  function kb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ka(e) {
    return e === "head";
  }
  function tv(e, t) {
    var n = t, l = 0;
    do {
      var r = n.nextSibling;
      if (e.removeChild(n), r && r.nodeType === 8)
        if (n = r.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(r), Di(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          Cf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, Cf(n);
          for (var u = n.firstChild; u; ) {
            var h = u.nextSibling, x = u.nodeName;
            u[Ii] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = h;
          }
        } else
          n === "body" && Cf(e.ownerDocument.body);
      n = r;
    } while (n);
    Di(t);
  }
  function nv(e, t) {
    var n = e;
    e = 0;
    do {
      var l = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), l && l.nodeType === 8)
        if (n = l.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = l;
    } while (n);
  }
  function av(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var r = l = 0; r < t.length; r++) {
          var u = t[r];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function lv(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Db(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function pf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return Db(t, n, e);
  }
  function Ob(e) {
    return e.documentElement.clientHeight;
  }
  function wb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Rb(e, t, n, l, r, u, h, x, N) {
    var $ = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var G = $.startViewTransition({
        update: function() {
          var j = $.defaultView, H = j.navigation && j.navigation.transition, de = $.fonts.status;
          l();
          var ye = [];
          if (de === "loaded" && (Ob($), $.fonts.status === "loading" && ye.push($.fonts.ready)), de = ye.length, e !== null)
            for (var ke = e.suspenseyImages, z = 0, D = 0; D < ke.length; D++) {
              var L = ke[D];
              if (!L.complete) {
                var Z = L.getBoundingClientRect();
                if (0 < Z.bottom && 0 < Z.right && Z.top < j.innerHeight && Z.left < j.innerWidth) {
                  if (z += Av(L), z > ys) {
                    ye.length = de;
                    break;
                  }
                  L = new Promise(
                    wb.bind(L)
                  ), ye.push(L);
                }
              }
            }
          if (0 < ye.length)
            return j = Promise.race([
              Promise.all(ye),
              new Promise(function(he) {
                return setTimeout(he, 500);
              })
            ]).then(r, r), (H ? Promise.allSettled([H.finished, j]) : j).then(u, u);
          if (r(), H)
            return H.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      $.__reactViewTransition = G;
      var F = [];
      return G.ready.then(
        function() {
          for (var j = $.documentElement.getAnimations({
            subtree: !0
          }), H = 0; H < j.length; H++) {
            var de = j[H], ye = de.effect, ke = ye.pseudoElement;
            if (ke != null && ke.startsWith("::view-transition")) {
              F.push(de), de = ye.getKeyframes();
              for (var z = ke = void 0, D = !0, L = 0; L < de.length; L++) {
                var Z = de[L], he = Z.width;
                if (ke === void 0) ke = he;
                else if (ke !== he) {
                  D = !1;
                  break;
                }
                if (he = Z.height, z === void 0) z = he;
                else if (z !== he) {
                  D = !1;
                  break;
                }
                delete Z.width, delete Z.height, Z.transform === "none" && delete Z.transform;
              }
              D && ke !== void 0 && z !== void 0 && (ye.setKeyframes(de), D = getComputedStyle(
                ye.target,
                ye.pseudoElement
              ), D.width !== ke || D.height !== z) && (D = de[0], D.width = ke, D.height = z, D = de[de.length - 1], D.width = ke, D.height = z, ye.setKeyframes(de));
            }
          }
          h();
        },
        function(j) {
          $.__reactViewTransition === G && ($.__reactViewTransition = null);
          try {
            if (typeof j == "object" && j !== null)
              switch (j.name) {
                case "InvalidStateError":
                  (j.message === "View transition was skipped because document visibility state is hidden." || j.message === "Skipping view transition because document visibility state has become hidden." || j.message === "Skipping view transition because viewport size changed." || j.message === "Transition was aborted because of invalid state") && (j = null);
              }
            j !== null && N(j);
          } finally {
            l(), r(), h();
          }
        }
      ), G.finished.finally(function() {
        for (var j = 0; j < F.length; j++)
          F[j].cancel();
        $.__reactViewTransition === G && ($.__reactViewTransition = null), x();
      }), G;
    } catch {
      return l(), r(), h(), null;
    }
  }
  function Tl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Tl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : M({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Tl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), l = [], r = 0; r < n.length; r++) {
      var u = n[r].effect;
      u !== null && u.target === e && u.pseudoElement === t && l.push(n[r]);
    }
    return l;
  }, Tl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function iv(e) {
    return {
      name: e,
      group: new Tl("group", e),
      imagePair: new Tl("image-pair", e),
      old: new Tl("old", e),
      new: new Tl("new", e)
    };
  }
  function dn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  dn.prototype.addEventListener = function(e, t, n) {
    var l = null, r = null;
    if (!(n != null && typeof n != "boolean" && (l = n.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (rv(u, e, t, n) === -1) {
        var h = this, x = t;
        n != null && typeof n != "boolean" && n.once === !0 && (x = function(N) {
          h.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, N) : t.handleEvent(N);
        }), l !== null && (r = h.removeEventListener.bind(
          h,
          e,
          t,
          n
        ), l.addEventListener("abort", r, { once: !0 }), r = l.removeEventListener.bind(l, "abort", r)), l = Ci(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: x,
          cleanup: r
        }), y(
          this._fragmentFiber.child,
          !1,
          jb,
          e,
          x,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function jb(e, t, n, l) {
    return U(e).addEventListener(
      t,
      n,
      l
    ), !1;
  }
  dn.prototype.removeEventListener = function(e, t, n) {
    var l = this._eventListeners;
    if (l !== null && (t = rv(
      l,
      e,
      t,
      n
    ), t !== -1)) {
      var r = l[t];
      n = r.attachedListener;
      var u = r.cleanup;
      r = Ci(r.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        zb,
        e,
        n,
        r
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function zb(e, t, n, l) {
    return U(e).removeEventListener(
      t,
      n,
      l
    ), !1;
  }
  function Ci(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function ov(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function rv(e, t, n, l) {
    if (e.length === 0) return -1;
    l = ov(l);
    for (var r = 0; r < e.length; r++) {
      var u = e[r];
      if (u.type === t && u.listener === n && ov(u.optionsOrUseCapture) === l)
        return r;
    }
    return -1;
  }
  dn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = U(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var r = 0; r < n.length; r++) {
          var u = n[r];
          l.addEventListener(
            u.type,
            u.attachedListener,
            Ci(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), n)
        for (r = 0; r < n.length; r++)
          u = n[r], l.removeEventListener(
            u.type,
            u.attachedListener,
            Ci(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, dn.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      sv,
      e,
      void 0,
      void 0
    );
  };
  function sv(e, t) {
    return e.tag === 6 ? !1 : (e = U(e), Pb(e, t));
  }
  dn.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      yf,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !sv(t[n], e); n--) ;
  };
  function yf(e, t) {
    return t.push(e), !1;
  }
  dn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = U(e), e = Ao(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      $b,
      e,
      void 0,
      void 0
    ));
  };
  function $b(e, t) {
    return e.tag === 6 ? !1 : (e = U(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  dn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Ub,
      e,
      void 0,
      void 0
    );
  };
  function Ub(e, t) {
    return e.tag === 6 || (e = U(e), t.observe(e)), !1;
  }
  dn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        Lb,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < On.length; n++) {
        var l = On[n];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : On[t++] = l;
      }
      On.length = t;
    }
  };
  function Lb(e, t) {
    return e.tag === 6 || (e = U(e), t.unobserve(e)), !1;
  }
  var On = [], bf = !1;
  function Bb(e, t, n) {
    On.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), bf || (bf = !0, Kb(function() {
      bf = !1;
      var l = On;
      On = [];
      for (var r = 0; r < l.length; r++) {
        var u = l[r];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  dn.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      Hb,
      e,
      void 0,
      void 0
    ), e;
  };
  function Hb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = U(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  dn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : U(t).getRootNode(e);
  }, dn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    y(
      this._fragmentFiber.child,
      !1,
      yf,
      n,
      void 0,
      void 0
    );
    var l = U(t);
    if (n.length === 0) {
      if (n = l, S(this._fragmentFiber)) {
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
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var r = l = n.compareDocumentPosition(e);
      return n === e ? r = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = k(t)[1], n === null ? r = Node.DOCUMENT_POSITION_PRECEDING : (e = U(n).compareDocumentPosition(
        e
      ), r = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), r |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = U(n[0]), r = U(n[n.length - 1]);
    var u = S(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var h = t.compareDocumentPosition(e), x = r.compareDocumentPosition(e), N = h & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = l && u && h & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && r === e || N || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && r === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : h, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || qb(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function qb(e, t, n, l, r) {
    var u = il(r);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!u)
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              n = !0;
              break e;
            }
            u = u.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = r.ownerDocument, r === u || r === u.documentElement || r === u.body;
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === n) && (t = q(
      n,
      u,
      R
    ), t === null ? t = !1 : (y(
      t,
      !0,
      A,
      u,
      n
    ), u = J, J = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = q(
      l,
      u,
      R
    ), t === null ? t = !1 : (y(
      t,
      !0,
      V,
      u,
      l
    ), u = J, C = J = null, t = u !== null)), t) : !1;
  }
  function uv(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  dn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(s(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      yf,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var l = k(
        this._fragmentFiber
      );
      if (l = n ? l[1] || l[0] || b(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = U(l), uv(e, n);
        return;
      }
      if (l = U(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          n = "host" in l ? l.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = n ? t.length - 1 : 0; l !== (n ? -1 : t.length); ) {
      var r = t[l];
      r.tag === 6 ? (r = U(r), uv(r, n)) : U(r).scrollIntoView(e), l += n ? -1 : 1;
    }
  };
  function Ib(e, t) {
    return e = U(e), cv(e, t), !1;
  }
  function cv(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function fv(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = n[l];
        e.addEventListener(
          r.type,
          r.attachedListener,
          Ci(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var h = 0, x = 0; x < On.length; x++) {
        var N = On[x];
        (N.fragmentInstance !== t || N.observer !== u || N.instance !== e) && (On[h++] = N);
      }
      On.length = h, u.observe(e);
    }), cv(e, t));
  }
  function Vb(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = n[l];
        e.removeEventListener(
          r.type,
          r.attachedListener,
          Ci(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? Bb(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function xf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          xf(n), or(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function Gb(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var r = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Ii])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== r.rel || e.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || e.getAttribute("title") !== (r.title == null ? null : r.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (r.src == null ? null : r.src) || e.getAttribute("type") !== (r.type == null ? null : r.type) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = Sn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Yb(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function dv(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Sf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Ef(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Xb(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), n.removeEventListener("DOMContentLoaded", l);
      };
      n.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function Sn(e) {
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
  var _f = null;
  function mv(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Sn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function gv(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Pb(e, t) {
    function n() {
      l = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var l = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return l;
  }
  function Kb(e) {
    ev(function() {
      ev(function(t) {
        return e(t);
      });
    });
  }
  function hv(e, t, n) {
    switch (t = Ao(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(s(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(s(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(s(454));
        return e;
      default:
        throw Error(s(451));
    }
  }
  function vv(e, t, n) {
    for (var l in n) {
      var r = n[l];
      n.hasOwnProperty(l) && r != null && Pe(e, t, l, null, _b, r);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === qn && (e.onclick = null), or(e);
  }
  function Cf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    or(e);
  }
  var En = /* @__PURE__ */ new Map(), pv = /* @__PURE__ */ new Set();
  function To(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var pa = le.d;
  le.d = {
    f: Qb,
    r: Zb,
    D: Fb,
    C: Jb,
    L: Wb,
    m: ex,
    X: nx,
    S: tx,
    M: ax
  };
  function Qb() {
    var e = pa.f(), t = us();
    return e || t;
  }
  function Zb(e) {
    var t = Vl(e);
    t !== null && t.tag === 5 && t.type === "form" ? bg(t) : pa.r(e);
  }
  var Ai = typeof document > "u" ? null : document;
  function yv(e, t, n) {
    var l = Ai;
    if (l && typeof t == "string" && t) {
      var r = gn(t);
      r = 'link[rel="' + e + '"][href="' + r + '"]', typeof n == "string" && (r += '[crossorigin="' + n + '"]'), pv.has(r) || (pv.add(r), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(r) === null && (t = l.createElement("link"), wt(t, "link", e), xt(t), l.head.appendChild(t)));
    }
  }
  function Fb(e) {
    pa.D(e), yv("dns-prefetch", e, null);
  }
  function Jb(e, t) {
    pa.C(e, t), yv("preconnect", e, t);
  }
  function Wb(e, t, n) {
    pa.L(e, t, n);
    var l = Ai;
    if (l && e && t) {
      var r = 'link[rel="preload"][as="' + gn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (r += '[imagesrcset="' + gn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (r += '[imagesizes="' + gn(
        n.imageSizes
      ) + '"]')) : r += '[href="' + gn(e) + '"]';
      var u = r;
      switch (t) {
        case "style":
          u = Ti(e);
          break;
        case "script":
          u = Ni(e);
      }
      if (!(En.has(u) || (e = M(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), En.set(u, e), l.querySelector(r) !== null || t === "style" && l.querySelector(No(u)) || t === "script" && l.querySelector(Mo(u))))) {
        var h = l.createElement("link");
        wt(h, "link", e), t === "style" && (h[ir] = !0, h.onload = h.onerror = function() {
          Od(h);
        }), xt(h), l.head.appendChild(h);
      }
    }
  }
  function ex(e, t) {
    pa.m(e, t);
    var n = Ai;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", r = 'link[rel="modulepreload"][as="' + gn(l) + '"][href="' + gn(e) + '"]', u = r;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ni(e);
      }
      if (!En.has(u) && (e = M({ rel: "modulepreload", href: e }, t), En.set(u, e), n.querySelector(r) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Mo(u)))
              return;
        }
        l = n.createElement("link"), wt(l, "link", e), xt(l), n.head.appendChild(l);
      }
    }
  }
  function tx(e, t, n) {
    pa.S(e, t, n);
    var l = Ai;
    if (l && e) {
      var r = Gl(l).hoistableStyles, u = Ti(e);
      t = t || "default";
      var h = r.get(u);
      if (!h) {
        var x = { loading: 0, preload: null };
        if (h = l.querySelector(
          No(u)
        ))
          x.loading = 5;
        else {
          e = M(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = En.get(u)) && Af(e, n);
          var N = h = l.createElement("link");
          xt(N), wt(N, "link", e), N._p = new Promise(function($, G) {
            N.onload = $, N.onerror = G;
          }), N.addEventListener("load", function() {
            x.loading |= 1;
          }), N.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, vs(h, t, l);
        }
        h = {
          type: "stylesheet",
          instance: h,
          count: 1,
          state: x
        }, r.set(u, h);
      }
    }
  }
  function nx(e, t) {
    pa.X(e, t);
    var n = Ai;
    if (n && e) {
      var l = Gl(n).hoistableScripts, r = Ni(e), u = l.get(r);
      u || (u = n.querySelector(Mo(r)), u || (e = M({ src: e, async: !0 }, t), (t = En.get(r)) && Tf(e, t), u = n.createElement("script"), xt(u), wt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(r, u));
    }
  }
  function ax(e, t) {
    pa.M(e, t);
    var n = Ai;
    if (n && e) {
      var l = Gl(n).hoistableScripts, r = Ni(e), u = l.get(r);
      u || (u = n.querySelector(Mo(r)), u || (e = M({ src: e, async: !0, type: "module" }, t), (t = En.get(r)) && Tf(e, t), u = n.createElement("script"), xt(u), wt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(r, u));
    }
  }
  function bv(e, t, n, l) {
    var r = (r = At.current) ? To(r) : null;
    if (!r) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Ti(n.href), t = Gl(
          r
        ).hoistableStyles, l = t.get(n), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Ti(n.href);
          var u = Gl(
            r
          ).hoistableStyles, h = u.get(e);
          if (h || (r = r.ownerDocument || r, h = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, h), (u = r.querySelector(
            No(e)
          )) ? u._p || (h.instance = u, h.state.loading = 5) : (u = En.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, En.set(e, u)), lx(
            r,
            e,
            u,
            h.state
          ))), t && l === null)
            throw Error(s(528, ""));
          return h;
        }
        if (t && l !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Ni(n), t = Gl(
          r
        ).hoistableScripts, l = t.get(n), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, e));
    }
  }
  function Ti(e) {
    return 'href="' + gn(e) + '"';
  }
  function No(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function xv(e) {
    return M({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function lx(e, t, n, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ir] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ir] = !0, t.onload = t.onerror = Od.bind(null, t), wt(t, "link", n), xt(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Ni(e) {
    return '[src="' + gn(e) + '"]';
  }
  function Mo(e) {
    return "script[async]" + e;
  }
  function Sv(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + gn(n.href) + '"]'
          );
          if (l)
            return t.instance = l, xt(l), l;
          var r = M({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), xt(l), wt(l, "style", r), vs(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          r = Ti(n.href);
          var u = e.querySelector(
            No(r)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, xt(u), u;
          l = xv(n), (r = En.get(r)) && Af(l, r), u = (e.ownerDocument || e).createElement("link"), xt(u);
          var h = u;
          return h._p = new Promise(function(x, N) {
            h.onload = x, h.onerror = N;
          }), wt(u, "link", l), t.state.loading |= 4, vs(u, n.precedence, e), t.instance = u;
        case "script":
          return u = Ni(n.src), (r = e.querySelector(
            Mo(u)
          )) ? (t.instance = r, xt(r), r) : (l = n, (r = En.get(u)) && (l = M({}, n), Tf(l, r)), e = e.ownerDocument || e, r = e.createElement("script"), xt(r), wt(r, "link", l), e.head.appendChild(r), t.instance = r);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, vs(l, n.precedence, e));
    return t.instance;
  }
  function vs(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), r = l.length ? l[l.length - 1] : null, u = r, h = 0; h < l.length; h++) {
      var x = l[h];
      if (x.dataset.precedence === t) u = x;
      else if (u !== r) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Af(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Tf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var ps = null;
  function Ev(e, t, n) {
    if (ps === null) {
      var l = /* @__PURE__ */ new Map(), r = ps = /* @__PURE__ */ new Map();
      r.set(n, l);
    } else
      r = ps, l = r.get(n), l || (l = /* @__PURE__ */ new Map(), r.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), r = 0; r < n.length; r++) {
      var u = n[r];
      if (!(u[Ii] || u[Nt] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var h = u.getAttribute(t) || "";
        h = e + h;
        var x = l.get(h);
        x ? x.push(u) : l.set(h, [u]);
      }
    }
    return l;
  }
  function Nf(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function ix(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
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
  function _v(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Cv(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Av(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Tv(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Av(t), e.suspenseyImages.push(t)), e = sx.bind(e), t.decode().then(e, e));
  }
  function ox(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var r = Ti(l.href), u = t.querySelector(
          No(r)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = ko.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, xt(u);
          return;
        }
        u = t.ownerDocument || t, l = xv(l), (r = En.get(r)) && Af(l, r), u = u.createElement("link"), xt(u);
        var h = u;
        h._p = new Promise(function(x, N) {
          h.onload = x, h.onerror = N;
        }), wt(u, "link", l), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = ko.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var ys = 0;
  function rx(e, t) {
    return e.stylesheets && e.count === 0 && xs(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && xs(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ys === 0 && (ys = 62500 * Ab());
      var r = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && xs(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > ys ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(r);
      };
    } : null;
  }
  function Nv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) xs(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function ko() {
    this.count--, Nv(this);
  }
  function sx() {
    this.imgCount--, Nv(this);
  }
  var bs = null;
  function xs(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, bs = /* @__PURE__ */ new Map(), t.forEach(ux, e), bs = null, ko.call(e));
  }
  function ux(e, t) {
    if (!(t.state.loading & 4)) {
      var n = bs.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), bs.set(e, n);
        for (var r = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < r.length; u++) {
          var h = r[u];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (n.set(h.dataset.precedence, h), l = h);
        }
        l && n.set(null, l);
      }
      r = t.instance, h = r.getAttribute("data-precedence"), u = n.get(h) || l, u === l && n.set(null, r), n.set(h, r), this.count++, l = ko.bind(this), r.addEventListener("load", l), r.addEventListener("error", l), u ? u.parentNode.insertBefore(r, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(r, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Mi = {
    $$typeof: fe,
    Provider: null,
    Consumer: null,
    _currentValue: Te,
    _currentValue2: Te,
    _threadCount: 0
  };
  function cx(e, t, n, l, r, u, h, x, N) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ql(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ql(0), this.hiddenUpdates = ql(null), this.identifierPrefix = l, this.onUncaughtError = r, this.onCaughtError = u, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = N, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Mv(e, t, n, l, r, u, h, x, N, $, G, F) {
    return e = new cx(
      e,
      t,
      n,
      h,
      N,
      $,
      G,
      F,
      x
    ), t = 1, u === !0 && (t |= 24), u = Ft(3, null, null, t), e.current = u, u.stateNode = e, t = qu(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, Yu(u), e;
  }
  function kv(e) {
    return e ? (e = ei, e) : ei;
  }
  function Dv(e, t, n, l, r, u) {
    r = kv(r), l.context === null ? l.context = r : l.pendingContext = r, l = $a(t), l.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = Ua(e, l, t), n !== null && (tn(n, e, t), io(n, e, t));
  }
  function Ov(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Mf(e, t) {
    Ov(e, t), (e = e.alternate) && Ov(e, t);
  }
  function wv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ul(e, 67108864);
      t !== null && tn(t, e, 67108864), Mf(e, 67108864);
    }
  }
  function Rv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = fn();
      t = ru(t);
      var n = ul(e, t);
      n !== null && tn(n, e, t), Mf(e, t);
    }
  }
  var ki = !0;
  function fx(e, t, n, l) {
    var r = re.T;
    re.T = null;
    var u = le.p;
    try {
      le.p = 2, kf(e, t, n, l);
    } finally {
      le.p = u, re.T = r;
    }
  }
  function dx(e, t, n, l) {
    var r = re.T;
    re.T = null;
    var u = le.p;
    try {
      le.p = 8, kf(e, t, n, l);
    } finally {
      le.p = u, re.T = r;
    }
  }
  function kf(e, t, n, l) {
    if (ki) {
      var r = Df(l);
      if (r === null)
        cf(
          e,
          t,
          l,
          Ss,
          n
        ), zv(e, l);
      else if (gx(
        r,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (zv(e, l), t & 4 && -1 < mx.indexOf(e)) {
        for (; r !== null; ) {
          var u = Vl(r);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var h = na(u.pendingLanes);
                  if (h !== 0) {
                    var x = u;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; h; ) {
                      var N = 1 << 31 - Ve(h);
                      x.entanglements[1] |= N, h &= ~N;
                    }
                    Fn(u), (He & 6) === 0 && (os = Lt() + 500, Eo(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = ul(u, 2), x !== null && tn(x, u, 2), us(), Mf(u, 2);
            }
          if (u = Df(l), u === null && cf(
            e,
            t,
            l,
            Ss,
            n
          ), u === r) break;
          r = u;
        }
        r !== null && l.stopPropagation();
      } else
        cf(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function Df(e) {
    return e = gu(e), Of(e);
  }
  var Ss = null;
  function Of(e) {
    if (Ss = null, e = il(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ss = e, null;
  }
  function jv(e) {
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
        switch (lr()) {
          case qt:
            return 2;
          case Ll:
            return 8;
          case Hi:
          case Ad:
            return 32;
          case qi:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var wf = !1, Qa = null, Za = null, Fa = null, Do = /* @__PURE__ */ new Map(), Oo = /* @__PURE__ */ new Map(), Ja = [], mx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function zv(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Qa = null;
        break;
      case "dragenter":
      case "dragleave":
        Za = null;
        break;
      case "mouseover":
      case "mouseout":
        Fa = null;
        break;
      case "pointerover":
      case "pointerout":
        Do.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Oo.delete(t.pointerId);
    }
  }
  function wo(e, t, n, l, r, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [r]
    }, t !== null && (t = Vl(t), t !== null && wv(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, r !== null && t.indexOf(r) === -1 && t.push(r), e);
  }
  function gx(e, t, n, l, r) {
    switch (t) {
      case "focusin":
        return Qa = wo(
          Qa,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "dragenter":
        return Za = wo(
          Za,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "mouseover":
        return Fa = wo(
          Fa,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "pointerover":
        var u = r.pointerId;
        return Do.set(
          u,
          wo(
            Do.get(u) || null,
            e,
            t,
            n,
            l,
            r
          )
        ), !0;
      case "gotpointercapture":
        return u = r.pointerId, Oo.set(
          u,
          wo(
            Oo.get(u) || null,
            e,
            t,
            n,
            l,
            r
          )
        ), !0;
    }
    return !1;
  }
  function $v(e) {
    var t = il(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, Md(e.priority, function() {
              Rv(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Md(e.priority, function() {
              Rv(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Es(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Df(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        mu = l, n.target.dispatchEvent(l), mu = null;
      } else
        return t = Vl(n), t !== null && wv(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Uv(e, t, n) {
    Es(e) && n.delete(t);
  }
  function hx() {
    wf = !1, Qa !== null && Es(Qa) && (Qa = null), Za !== null && Es(Za) && (Za = null), Fa !== null && Es(Fa) && (Fa = null), Do.forEach(Uv), Oo.forEach(Uv);
  }
  function _s(e, t) {
    e.blockedOn === t && (e.blockedOn = null, wf || (wf = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      hx
    )));
  }
  var Cs = null;
  function Lv(e) {
    Cs !== e && (Cs = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        Cs === e && (Cs = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], r = e[t + 2];
          if (typeof l != "function") {
            if (Of(l || n) === null)
              continue;
            break;
          }
          var u = Vl(n);
          u !== null && (e.splice(t, 3), t -= 3, dc(
            u,
            {
              pending: !0,
              data: r,
              method: n.method,
              action: l
            },
            l,
            r
          ));
        }
      }
    ));
  }
  function Di(e) {
    function t(N) {
      return _s(N, e);
    }
    Qa !== null && _s(Qa, e), Za !== null && _s(Za, e), Fa !== null && _s(Fa, e), Do.forEach(t), Oo.forEach(t);
    for (var n = 0; n < Ja.length; n++) {
      var l = Ja[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Ja.length && (n = Ja[0], n.blockedOn === null); )
      $v(n), n.blockedOn === null && Ja.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var r = n[l], u = n[l + 1], h = r[Zt] || null;
        if (typeof u == "function")
          h || Lv(n);
        else if (h) {
          var x = null;
          if (u && u.hasAttribute("formAction")) {
            if (r = u, h = u[Zt] || null)
              x = h.formAction;
            else if (Of(r) !== null) continue;
          } else x = h.action;
          typeof x == "function" ? n[l + 1] = x : (n.splice(l, 3), l -= 3), Lv(n);
        }
      }
  }
  function Bv() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(h) {
            return r = h;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      r !== null && (r(), r = null), l || setTimeout(n, 20);
    }
    function n() {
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
      var l = !1, r = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), r !== null && (r(), r = null);
      };
    }
  }
  function Rf(e) {
    this._internalRoot = e;
  }
  As.prototype.render = Rf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var n = t.current, l = fn();
    Dv(n, l, e, t, null, null);
  }, As.prototype.unmount = Rf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Dv(e.current, 2, null, e, null, null), us(), t[Il] = null;
    }
  };
  function As(e) {
    this._internalRoot = e;
  }
  As.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Nd();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ja.length && t !== 0 && t < Ja[n].priority; n++) ;
      Ja.splice(n, 0, e), n === 0 && $v(e);
    }
  };
  var Hv = o.version;
  if (Hv !== "19.3.1")
    throw Error(
      s(
        527,
        Hv,
        "19.3.1"
      )
    );
  le.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = p(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var vx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: re,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ts = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ts.isDisabled && Ts.supportsFiber)
      try {
        oe = Ts.inject(
          vx
        ), xe = Ts;
      } catch {
      }
  }
  return Bo.createRoot = function(e, t) {
    if (!c(e)) throw Error(s(299));
    var n = !1, l = "", r = kg, u = Dg, h = Og;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (r = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError)), t = Mv(
      e,
      1,
      !1,
      null,
      null,
      n,
      l,
      null,
      r,
      u,
      h,
      Bv
    ), e[Il] = t.current, uf(e), new Rf(t);
  }, Bo.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(s(299));
    var l = !1, r = "", u = kg, h = Dg, x = Og, N = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (h = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError), n.formState !== void 0 && (N = n.formState)), t = Mv(
      e,
      1,
      !0,
      t,
      n ?? null,
      l,
      r,
      N,
      u,
      h,
      x,
      Bv
    ), t.context = kv(null), n = t.current, l = fn(), l = ru(l), r = $a(l), r.callback = null, Ua(n, r, l), n = l, t.current.lanes = n, Ta(t, n), Fn(t), e[Il] = t.current, uf(e), new As(t);
  }, Bo.version = "19.3.1", Bo;
}
var Ap;
function CC() {
  if (Ap) return Yf.exports;
  Ap = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (o) {
        console.error(o);
      }
  }
  return a(), Yf.exports = _C(), Yf.exports;
}
var AC = CC();
const TC = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}[data-mvu-theme=hd2d]{--mvu-bg: #050d08;--mvu-surface: #08150d;--mvu-surface-2: #0c1d13;--mvu-border: rgba(0, 255, 102, .32);--mvu-text: #f4fce8;--mvu-muted: #9ec4ac;--mvu-accent: #00ff66;--mvu-accent-text: #041208;--mvu-ok: #00ff66;--mvu-warn: #ffcc00;--mvu-err: #ff2e55;--mvu-gold: #ffcc00;--mvu-gold-hi: #ffe97d;--mvu-cyan: #38f2ff;--mvu-inset: #030805}[data-mvu-theme=cyber]{--mvu-bg: #050814;--mvu-surface: #0a1024;--mvu-surface-2: #0f1833;--mvu-border: rgba(56, 242, 255, .34);--mvu-text: #eef6ff;--mvu-muted: #94a3b8;--mvu-accent: #38f2ff;--mvu-accent-text: #050814;--mvu-ok: #38f2ff;--mvu-warn: #f472b6;--mvu-err: #fb7185;--mvu-gold: #f472b6;--mvu-gold-hi: #fbcfe8;--mvu-cyan: #60a5fa;--mvu-inset: #03050c}[data-mvu-theme=parchment]{--mvu-bg: #14100b;--mvu-surface: #1c160f;--mvu-surface-2: #241c13;--mvu-border: rgba(217, 119, 6, .38);--mvu-text: #f5efe6;--mvu-muted: #c2b29f;--mvu-accent: #d97706;--mvu-accent-text: #14100b;--mvu-ok: #d97706;--mvu-warn: #eab308;--mvu-err: #ef4444;--mvu-gold: #eab308;--mvu-gold-hi: #fef08a;--mvu-cyan: #38bdf8;--mvu-inset: #0d0a07}.mvu-touch-btn{min-width:44px;min-height:44px;padding:0 12px;touch-action:manipulation}.mvu-btn-compact{padding:0 10px;font-size:12px}.mvu-btn-warn{background:#f0b90b29;border-color:var(--mvu-warn);color:var(--mvu-gold-hi, #fde18c)}.mvu-btn:disabled{opacity:.48;cursor:not-allowed}.mvu-drawer-tabs{display:flex;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg)}.mvu-drawer-tab{flex:1 1 0;min-height:44px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--mvu-muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 4px;touch-action:manipulation}.mvu-drawer-tab-active{color:var(--mvu-text);border-bottom-color:var(--mvu-accent);background:var(--mvu-surface)}.mvu-dpanel-stack{display:flex;flex-direction:column;gap:10px}.mvu-dpanel{border:1px solid var(--mvu-border);border-radius:10px;background:var(--mvu-bg);overflow:hidden}.mvu-dpanel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--mvu-surface-2);border-bottom:1px solid var(--mvu-border)}.mvu-dpanel-titles{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-title{margin:0;font-size:13px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-subtitle{margin:0;font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-feedback{margin:8px 10px 0;padding:6px 8px;border-radius:6px;border:1px solid var(--mvu-err);font-size:12px}.mvu-dpanel-body{padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-dpanel-section{display:flex;flex-direction:column;gap:8px}.mvu-dpanel-sec-title{font-size:11px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-dpanel-stat{display:flex;flex-direction:column;gap:4px}.mvu-dpanel-row,.mvu-dpanel-kv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.mvu-dpanel-label{color:var(--mvu-muted);font-weight:600}.mvu-dpanel-value{color:var(--mvu-text);font-weight:700}.mvu-dpanel-track{height:7px;border-radius:4px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);overflow:hidden}.mvu-dpanel-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-dpanel-fill-primary{background:var(--mvu-accent)}.mvu-dpanel-fill-warn{background:var(--mvu-warn)}.mvu-dpanel-fill-danger{background:var(--mvu-err)}.mvu-dpanel-tags,.mvu-dpanel-list{display:flex;flex-direction:column;gap:6px}.mvu-dpanel-tag-row,.mvu-dpanel-actions{display:flex;flex-wrap:wrap;gap:6px}.mvu-dpanel-action-wrap{display:inline-flex;align-items:center;gap:4px}.mvu-dpanel-text{margin:0;font-size:12px;line-height:18px;color:var(--mvu-text)}.mvu-dpanel-list-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--mvu-surface);border:1px solid var(--mvu-border)}.mvu-dpanel-list-info{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-item-name{font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-item-detail{font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-divider{border:none;border-top:1px dashed var(--mvu-border);margin:2px 0}.mvu-switch-label{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:12px;font-weight:600;cursor:pointer}.mvu-realm-list{display:flex;flex-direction:column;gap:6px}.mvu-realm-btn{display:flex;align-items:center;justify-content:space-between;width:100%}.mvu-realm-create{display:flex;gap:6px;align-items:center}.mvu-text-input{flex:1 1 auto;min-width:0;min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:13px}.mvu-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mvu-theme-btn{display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;width:100%}.mvu-theme-swatch{width:12px;height:12px;border-radius:3px;border:2px solid transparent;flex-shrink:0}.mvu-stage-cviews{padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-cview-host{border:1px solid var(--mvu-border);border-radius:8px;background:var(--mvu-surface);overflow:hidden}.mvu-cview-error{padding:8px 10px;font-size:12px;color:var(--mvu-err);background:#f6465d1f}.mvu-staged-bar{padding:6px 10px;border-top:1px solid var(--mvu-warn);background:var(--mvu-surface-2);display:flex;flex-direction:column;gap:6px}.mvu-staged-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-staged-summary-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 4px;border:none;background:transparent;color:var(--mvu-text);display:flex;align-items:center;gap:6px;cursor:pointer;text-align:left;font-family:inherit;font-size:12px}.mvu-staged-summary-text{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-staged-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.mvu-staged-item{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mvu-text)}.mvu-staged-item-text{min-width:0;word-break:break-word}.mvu-rich-msg{display:flex;flex-direction:column;gap:8px}.mvu-tag-frame{padding:2px;border-radius:6px;background:linear-gradient(135deg,var(--mvu-accent) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,var(--mvu-inset, var(--mvu-bg)) 100%)}.mvu-tag-frame-war{background:linear-gradient(135deg,var(--mvu-err) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,#3a0812 100%)}.mvu-tag-shell{background:var(--mvu-bg);border-radius:4px;overflow:hidden}.mvu-tag-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:var(--mvu-surface);border-bottom:1px dashed var(--mvu-border)}.mvu-tag-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-tag-gem{width:6px;height:6px;background:var(--mvu-accent);transform:rotate(45deg);flex-shrink:0}.mvu-tag-frame-war .mvu-tag-gem{background:var(--mvu-err)}.mvu-tag-body{padding:8px 10px;display:flex;flex-direction:column;gap:6px}.mvu-tag-check-group{display:flex;flex-direction:column;gap:4px}.mvu-tag-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mvu-tag-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:4px;background:var(--mvu-inset, var(--mvu-surface-2));border:1px solid var(--mvu-border);font-size:11px;font-weight:700;color:var(--mvu-muted);white-space:nowrap}.mvu-tag-pill-accent{border-color:var(--mvu-accent);color:var(--mvu-accent)}.mvu-tag-pill-gold{border-color:var(--mvu-gold, var(--mvu-warn));color:var(--mvu-gold-hi, var(--mvu-warn))}.mvu-tag-pill-crimson{border-color:var(--mvu-err);color:#ff859d}.mvu-tag-pill-cyan{border-color:var(--mvu-cyan, #38f2ff);color:var(--mvu-cyan, #38f2ff)}.mvu-tag-row{padding:6px 8px;background:var(--mvu-surface-2);border-left:3px solid var(--mvu-accent);display:flex;flex-direction:column;gap:3px}.mvu-tag-row-foe{border-left-color:var(--mvu-err)}.mvu-tag-row-gold{border-left-color:var(--mvu-gold, var(--mvu-warn))}.mvu-tag-row-muted{border-left-color:var(--mvu-muted);opacity:.88}.mvu-tag-row-top{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-tag-sub{font-size:11px;line-height:16px;color:var(--mvu-muted);word-break:break-word}.mvu-tag-track{height:6px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow:hidden;margin-top:2px}.mvu-tag-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-tag-fill-mid{background:var(--mvu-warn)}.mvu-tag-fill-foe{background:var(--mvu-err)}.mvu-tag-folded{width:100%;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--mvu-surface);border:1px dashed var(--mvu-border);border-radius:6px;color:var(--mvu-muted);font-family:inherit;font-size:12px;cursor:pointer;touch-action:manipulation}.mvu-time-slate{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);font-size:12px;font-weight:700;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-time-atmo-dusk{border-color:#f59e0b}.mvu-time-atmo-night{border-color:var(--mvu-cyan, #38f2ff)}.mvu-time-sep{color:var(--mvu-muted)}.mvu-time-loc{color:var(--mvu-text)}.mvu-director-card{border:1px dashed var(--mvu-border);border-radius:6px;background:var(--mvu-bg);overflow:hidden}.mvu-director-toggle{width:100%;min-height:44px;padding:6px 10px;border:none;background:transparent;color:var(--mvu-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:inherit;font-size:12px;cursor:pointer;text-align:left;touch-action:manipulation}.mvu-director-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}.mvu-director-preview{color:var(--mvu-muted);opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-director-body{padding:8px 10px;border-top:1px dashed var(--mvu-border);display:flex;flex-direction:column;gap:4px}.mvu-director-line{margin:0;font-size:12px;line-height:18px;color:var(--mvu-muted)}", NC = 24;
function MC(a) {
  switch (a) {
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
function kC(a) {
  var K;
  const [o, i] = it.useState(a.initialExpanded ?? !1), [s, c] = it.useState(!1), [f, d] = it.useState(!1), [m, g] = it.useState(!1), [p, v] = it.useState(Ys(a.theme)), [y, b] = it.useState(""), [S, k] = it.useState(
    a.initialMessages ?? [
      {
        id: "m3-boot",
        role: "system",
        text: "MVU Core Studio Shadow DOM Shell ready."
      }
    ]
  ), _ = it.useMemo(() => w_(), []), U = it.useRef(null), J = a.theme ? Ys(a.theme) : p, C = (w) => {
    var X;
    v(w), (X = a.onThemeChange) == null || X.call(a, w);
  }, A = a.messages ?? S, V = Math.max(4, a.visibleWindowSize ?? NC), R = f ? 0 : Math.max(0, A.length - V), q = R > 0 ? A.slice(A.length - V) : A, M = (a.customViews ?? []).filter((w) => w.slot === "stage"), I = (a.customViews ?? []).filter((w) => w.slot === "drawer_tab"), W = a.syncStatus ?? "idle", ee = MC(W), ue = W === "sync_failed" || A.some((w) => w.role === "assistant" && w.status === "sync_failed"), ae = (K = [...A].reverse().find((w) => w.role === "assistant" && w.status === "sync_failed")) == null ? void 0 : K.turnUid;
  it.useEffect(() => {
    a.registerController({
      setExpanded: (w) => {
        var X;
        i(w), (X = a.onExpandChange) == null || X.call(a, w);
      },
      clearMarkdownCache: () => {
        _.clear();
      }
    });
  }, [a.registerController, a.onExpandChange, _]), it.useEffect(() => {
    if (!o) return;
    const w = window.visualViewport;
    if (!w) return;
    let X = 0;
    const ce = () => {
      X = 0;
      const me = U.current;
      me && (me.style.height = `${Math.round(w.height)}px`, me.style.top = `${Math.round(w.offsetTop)}px`);
    }, P = () => {
      X === 0 && (X = window.requestAnimationFrame(ce));
    };
    return ce(), w.addEventListener("resize", P), w.addEventListener("scroll", P), () => {
      w.removeEventListener("resize", P), w.removeEventListener("scroll", P), X !== 0 && window.cancelAnimationFrame(X);
    };
  }, [o]);
  const Q = (w) => {
    var X;
    i(w), w || c(!1), (X = a.onExpandChange) == null || X.call(a, w);
  }, ie = () => {
    var X;
    const w = y.trim();
    w && (a.messages || k((ce) => [
      ...ce,
      { id: `msg-${Date.now()}-${ce.length}`, role: "user", text: w }
    ]), b(""), (X = a.onSend) == null || X.call(a, w));
  }, fe = (w) => {
    A_({
      key: w.key,
      shiftKey: w.shiftKey,
      isComposing: w.nativeEvent.isComposing,
      keyCode: w.keyCode,
      isCoarsePointer: T_(),
      externalKeyboardEnterSend: m
    }) && (w.preventDefault(), ie());
  };
  if (!o) {
    const w = W === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : W === "stale" || W === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ E.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "data-mvu-theme": J,
        "aria-label": "Open MVU Core Studio",
        onClick: () => Q(!0),
        children: [
          /* @__PURE__ */ E.jsx("span", { className: w }),
          /* @__PURE__ */ E.jsx("span", { children: "MVU" })
        ]
      }
    );
  }
  return /* @__PURE__ */ E.jsxs(
    "div",
    {
      ref: U,
      className: "mvu-overlay",
      "data-mvu-overlay": "true",
      "data-mvu-theme": J,
      children: [
        /* @__PURE__ */ E.jsxs("header", { className: "mvu-header", children: [
          /* @__PURE__ */ E.jsxs("div", { className: "mvu-title-group", children: [
            /* @__PURE__ */ E.jsxs("div", { className: "mvu-title-row", children: [
              /* @__PURE__ */ E.jsx("h1", { className: "mvu-title", children: "MVU Core Studio" }),
              /* @__PURE__ */ E.jsx(
                "span",
                {
                  className: `mvu-pill mvu-pill-${ee.tone}`,
                  "data-mvu-sync-badge": W,
                  children: ee.label
                }
              )
            ] }),
            /* @__PURE__ */ E.jsx("p", { className: "mvu-subtitle", children: a.hostLabel })
          ] }),
          /* @__PURE__ */ E.jsxs("div", { className: "mvu-header-actions", children: [
            ue && a.onRetryFailed ? /* @__PURE__ */ E.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                "data-mvu-retry-badge": "true",
                onClick: () => {
                  var w;
                  return (w = a.onRetryFailed) == null ? void 0 : w.call(a, ae);
                },
                children: "重试"
              }
            ) : null,
            /* @__PURE__ */ E.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm",
                "data-mvu-drawer-open": "true",
                onClick: () => c(!0),
                children: "抽屉"
              }
            ),
            /* @__PURE__ */ E.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm",
                "data-mvu-collapse": "true",
                onClick: () => Q(!1),
                children: "返回酒馆"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ E.jsx(
          sC,
          {
            summary: a.stageSummary ?? "等待状态初始化…",
            ...a.stageCues ? { cues: a.stageCues } : {},
            ...a.budgetWarning !== void 0 ? { budgetWarning: a.budgetWarning } : {},
            ...a.walNotice !== void 0 ? { walNotice: a.walNotice } : {}
          }
        ),
        M.length > 0 && a.createCustomViewBridge ? /* @__PURE__ */ E.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: M.map((w) => /* @__PURE__ */ E.jsx(
          Dy,
          {
            renderer: w,
            bridge: a.createCustomViewBridge(w)
          },
          w.id
        )) }) : null,
        /* @__PURE__ */ E.jsxs("main", { className: "mvu-feed", "data-mvu-feed": "true", children: [
          R > 0 ? /* @__PURE__ */ E.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ E.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-btn mvu-btn-sm",
              "data-mvu-expand-history": "true",
              onClick: () => d(!0),
              children: [
                "展开更早 ",
                R,
                " 条剧情"
              ]
            }
          ) }) : f && A.length > V ? /* @__PURE__ */ E.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ E.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-btn mvu-btn-sm",
              "data-mvu-collapse-history": "true",
              onClick: () => d(!1),
              children: [
                "收起历史剧情（仅看最近 ",
                V,
                " 条）"
              ]
            }
          ) }) : null,
          q.map((w) => {
            const X = w.role === "user" ? "mvu-card mvu-card-user" : w.status === "sync_failed" ? "mvu-card mvu-card-failed" : "mvu-card";
            return /* @__PURE__ */ E.jsxs("article", { className: X, "data-mvu-msg-role": w.role, children: [
              /* @__PURE__ */ E.jsxs("div", { className: "mvu-card-meta", children: [
                /* @__PURE__ */ E.jsx("span", { children: w.role }),
                w.status && w.role === "assistant" ? /* @__PURE__ */ E.jsx("span", { children: w.status === "sync_failed" && a.onRetryFailed ? /* @__PURE__ */ E.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                    onClick: () => {
                      var ce;
                      return (ce = a.onRetryFailed) == null ? void 0 : ce.call(a, w.turnUid);
                    },
                    children: "同步失败 · 重试"
                  }
                ) : w.status }) : null
              ] }),
              /* @__PURE__ */ E.jsx(
                J_,
                {
                  text: w.text,
                  cache: _,
                  ...a.enableStructuredCards !== void 0 ? { enableStructuredCards: a.enableStructuredCards } : {},
                  ...a.onSaveCharacter ? { onSaveCharacter: a.onSaveCharacter } : {}
                }
              )
            ] }, w.id);
          })
        ] }),
        a.stagedDraft ? /* @__PURE__ */ E.jsx(
          rC,
          {
            stagedDraft: a.stagedDraft,
            ...a.onDiscardStagedDraft ? { onDiscard: a.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ E.jsxs("footer", { className: "mvu-composer", children: [
          a.onSwipe ? /* @__PURE__ */ E.jsx(
            "button",
            {
              type: "button",
              className: "mvu-btn",
              "data-mvu-swipe": "true",
              onClick: a.onSwipe,
              children: "重刷"
            }
          ) : null,
          /* @__PURE__ */ E.jsx(
            "textarea",
            {
              className: "mvu-textarea",
              "data-mvu-input": "true",
              rows: 2,
              value: y,
              placeholder: "输入行动指令…",
              onChange: (w) => b(w.target.value),
              onKeyDown: fe
            }
          ),
          /* @__PURE__ */ E.jsx(
            "button",
            {
              type: "button",
              className: "mvu-btn mvu-btn-primary",
              "data-mvu-send": "true",
              onClick: ie,
              children: "发送"
            }
          )
        ] }),
        /* @__PURE__ */ E.jsx(
          fC,
          {
            open: s,
            onClose: () => c(!1),
            ...a.pluginSummaries ? { pluginSummaries: a.pluginSummaries } : {},
            ...a.circuitStates ? { circuitStates: a.circuitStates } : {},
            ...a.onResetCircuit ? { onResetCircuit: a.onResetCircuit } : {},
            ...a.diagnostics ? { diagnostics: a.diagnostics } : {},
            ...a.onClearDiagnostics ? { onClearDiagnostics: a.onClearDiagnostics } : {},
            ...a.walNotice !== void 0 ? { walNotice: a.walNotice } : {},
            externalKeyboardEnterSend: m,
            onToggleExternalKeyboardEnterSend: g,
            ...a.declarativePanels ? { declarativePanels: a.declarativePanels } : {},
            ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {},
            ...a.modules ? { modules: a.modules } : {},
            ...a.onToggleModule ? { onToggleModule: a.onToggleModule } : {},
            ...a.realms ? { realms: a.realms } : {},
            ...a.activeRealmId !== void 0 ? { activeRealmId: a.activeRealmId } : {},
            ...a.onSwitchRealm ? { onSwitchRealm: a.onSwitchRealm } : {},
            ...a.onCreateRealm ? { onCreateRealm: a.onCreateRealm } : {},
            theme: J,
            onThemeChange: C,
            ...I.length > 0 ? { drawerCustomViews: I } : {},
            ...a.createCustomViewBridge ? { createCustomViewBridge: a.createCustomViewBridge } : {},
            ...a.subApiProfiles ? { subApiProfiles: a.subApiProfiles } : {},
            ...a.subApiProfileId !== void 0 ? { subApiProfileId: a.subApiProfileId } : {},
            ...a.onSelectSubApiProfile ? { onSelectSubApiProfile: a.onSelectSubApiProfile } : {},
            ...a.hd2dStageStatus ? { hd2dStageStatus: a.hd2dStageStatus } : {},
            ...a.studioPaintStatus ? { studioPaintStatus: a.studioPaintStatus } : {},
            ...a.visualNotice !== void 0 ? { visualNotice: a.visualNotice } : {},
            ...a.onLoadHd2dStage ? { onLoadHd2dStage: a.onLoadHd2dStage } : {},
            ...a.onLoadStudioPaint ? { onLoadStudioPaint: a.onLoadStudioPaint } : {}
          }
        )
      ]
    }
  );
}
function DC(a, o) {
  const i = document.createElement("div");
  i.id = "mvu-core-studio-shadow-host", i.setAttribute("data-mvu-shadow-host", "true"), a.appendChild(i);
  const s = i.attachShadow({ mode: "open" }), c = document.createElement("style");
  c.textContent = TC, s.appendChild(c);
  const f = document.createElement("div");
  f.setAttribute("data-mvu-root", "true"), s.appendChild(f);
  const d = (b) => {
    b.stopPropagation();
  };
  i.addEventListener("keydown", d, !1), i.addEventListener("keyup", d, !1), i.addEventListener("keypress", d, !1);
  let m = {
    setExpanded: () => {
    },
    clearMarkdownCache: () => {
    }
  }, g = { ...o };
  const p = AC.createRoot(f), v = () => {
    p.render(
      /* @__PURE__ */ E.jsx(
        kC,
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
    hostElement: i,
    shadowRoot: s,
    setExpanded(b) {
      y || m.setExpanded(b);
    },
    update(b) {
      y || (g = { ...g, ...b }, v());
    },
    dispose() {
      y || (y = !0, m.clearMarkdownCache(), i.removeEventListener("keydown", d, !1), i.removeEventListener("keyup", d, !1), i.removeEventListener("keypress", d, !1), p.unmount(), i.remove());
    }
  };
}
const OC = "neutral-card-stage-v1";
function wC(a) {
  const o = a.tags && a.tags.length > 0 ? `[${a.tags.join("/")}]` : `[${a.type}]`, i = a.actors.length > 0 ? a.actors.join(",") : "scene", s = Object.entries(a.deltas).map(([c, f]) => `${c}=${String(f)}`).join(" ");
  return `${o} ${i}${s ? ` (${s})` : ""}`;
}
function Oy(a = 12) {
  const o = Math.max(1, a);
  let i = null;
  const s = [];
  let c = 0;
  return {
    id: OC,
    name: "Neutral Card Stage (V1)",
    socketVersion: Sx,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !1,
      supportsAnimatedTransitions: !1
    },
    onFrame(f) {
      i = f;
    },
    onCues(f, d) {
      for (const m of f)
        c++, s.push({
          seq: c,
          worldId: d.worldId,
          cue: m,
          headline: wC(m)
        });
      s.length > o && s.splice(0, s.length - o);
    },
    reset() {
      i = null, s.length = 0;
    },
    dispose() {
      i = null, s.length = 0;
    },
    getLatestFrame: () => i,
    getCueLog: () => [...s]
  };
}
function RC(a = Oy()) {
  const o = /* @__PURE__ */ new Map();
  o.set(a.id, a);
  let i = a.id;
  const s = () => o.get(i) ?? a;
  return {
    register(c) {
      o.set(c.id, c);
    },
    setActive(c) {
      return o.has(c) ? (i = c, !0) : !1;
    },
    getActive: s,
    listIds() {
      return [...o.keys()];
    },
    dispatchFrame(c) {
      var f, d;
      try {
        (d = (f = s()).onFrame) == null || d.call(f, c);
      } catch {
      }
    },
    dispatchCues(c, f) {
      var d, m;
      if (c.length !== 0)
        try {
          (m = (d = s()).onCues) == null || m.call(d, c, f);
        } catch {
        }
    },
    resetActive() {
      var c, f;
      try {
        (f = (c = s()).reset) == null || f.call(c);
      } catch {
      }
    },
    disposeAll() {
      var c;
      for (const f of o.values())
        try {
          (c = f.dispose) == null || c.call(f);
        } catch {
        }
      o.clear();
    }
  };
}
const jC = {
  subApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1,
  theme: "default"
}, wy = /* @__PURE__ */ new WeakMap();
function Tp() {
  if (typeof globalThis.AbortController != "function")
    return id();
  const a = new globalThis.AbortController(), o = /* @__PURE__ */ new Map(), i = {
    get aborted() {
      return a.signal.aborted;
    },
    get reason() {
      return a.signal.reason;
    },
    addEventListener(s, c) {
      const f = () => c();
      o.set(c, f), a.signal.addEventListener("abort", f, { once: !0 });
    },
    removeEventListener(s, c) {
      const f = o.get(c);
      f && (a.signal.removeEventListener("abort", f), o.delete(c));
    }
  };
  return wy.set(i, a.signal), {
    signal: i,
    abort(s) {
      a.abort(s);
    }
  };
}
function zC(a) {
  return wy.get(a);
}
function Ut(a) {
  return typeof a != "object" || a === null || Array.isArray(a) ? null : Object.prototype.toString.call(a) === "[object Object]" ? a : null;
}
function Rl(a, o) {
  if (!a) return;
  const i = a[o];
  return typeof i == "string" && i.trim().length > 0 ? i.trim() : void 0;
}
function Ry(a) {
  const o = Ut(a.extensionSettings), i = Ut(o == null ? void 0 : o[Ps]);
  if (!i) return jC;
  const s = typeof i.subApiProfileId == "string" ? i.subApiProfileId.trim() : "", c = !!i.externalKeyboardEnterSend, f = Ys(typeof i.theme == "string" ? i.theme : void 0), d = Ut(i.expandedByCharacter), m = {};
  if (d)
    for (const [g, p] of Object.entries(d))
      typeof p == "boolean" && (m[g] = p);
  return {
    subApiProfileId: s,
    expandedByCharacter: m,
    externalKeyboardEnterSend: c,
    theme: f
  };
}
function $C(a, o) {
  const i = Ry(a), s = {
    subApiProfileId: o.subApiProfileId ?? i.subApiProfileId,
    expandedByCharacter: o.expandedByCharacter ?? i.expandedByCharacter,
    externalKeyboardEnterSend: o.externalKeyboardEnterSend ?? i.externalKeyboardEnterSend,
    theme: o.theme !== void 0 ? Ys(o.theme) : i.theme
  }, c = Ut(a.extensionSettings);
  return c && (c[Ps] = {
    subApiProfileId: s.subApiProfileId,
    expandedByCharacter: { ...s.expandedByCharacter },
    externalKeyboardEnterSend: s.externalKeyboardEnterSend,
    theme: s.theme
  }), typeof a.saveSettingsDebounced == "function" && a.saveSettingsDebounced(), s;
}
function Np(a) {
  const o = Ut(a.extensionSettings), i = Ut(o == null ? void 0 : o.connectionManager), s = i == null ? void 0 : i.profiles;
  if (!Array.isArray(s))
    return [];
  const c = /* @__PURE__ */ new Set(), f = [];
  for (const d of s) {
    const m = Ut(d), g = Rl(m, "id");
    if (!g || c.has(g)) continue;
    c.add(g);
    const p = Rl(m, "name") ?? g, v = Rl(m, "model");
    f.push({
      id: g,
      label: v ? `${p} (${v})` : p
    });
  }
  return f;
}
function Mp(a) {
  return typeof a.characterId == "number" || typeof a.characterId == "string" ? String(a.characterId) : "default";
}
function Qf(a, o, i) {
  let s = o;
  if (s === void 0 && Array.isArray(a.characters) && a.characterId !== void 0) {
    const d = typeof a.characterId == "number" ? a.characterId : Number.parseInt(a.characterId, 10);
    Number.isInteger(d) && d >= 0 && d < a.characters.length && (s = a.characters[d]);
  }
  const c = s !== void 0 ? y1(s) : null, f = i !== void 0 ? b1(i) : null;
  return x1({
    ...c && c.ok ? { card: c.data } : {},
    ...f && f.ok ? { worldbook: f.data } : {}
  });
}
function UC(a, o) {
  const i = Rl(a, "mvu_state_payload");
  return i ? o.decode(i) : null;
}
function LC(a, o, i) {
  const s = [], c = [], f = [], d = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < a.length; g++) {
    const p = a[g];
    if (!p) continue;
    const v = p.is_system ? "system" : p.is_user ? "user" : "assistant", y = typeof p.send_date == "string" ? p.send_date : "", b = typeof p.mes == "string" ? p.mes : "", S = Ut(p.extra);
    let k = Rl(S, "mvu_turn_uid");
    if (!k && Array.isArray(p.swipe_info))
      for (const ee of p.swipe_info) {
        const ue = Ut(ee == null ? void 0 : ee.extra), ae = Rl(ue, "mvu_turn_uid");
        if (ae) {
          k = ae;
          break;
        }
      }
    if (k || (k = Yo("turn", `${i}|${g}|${y}`)), v !== "assistant") {
      const ee = {
        turnUid: k,
        role: v,
        status: "idle",
        content: b,
        state: null,
        sendDate: y
      };
      s.push(ee), d.set(k, g), f.push({
        id: `${k}-${g}`,
        role: v,
        text: b,
        turnUid: k
      });
      continue;
    }
    const _ = Array.isArray(p.swipes) && p.swipes.length > 0 ? p.swipes : [b], U = typeof p.swipe_id == "number" && p.swipe_id >= 0 && p.swipe_id < _.length ? p.swipe_id : 0, J = /* @__PURE__ */ new Set(), C = [], A = [];
    for (let ee = 0; ee < _.length; ee++) {
      const ue = _[ee] ?? "", ae = Array.isArray(p.swipe_info) ? p.swipe_info[ee] : void 0, Q = Ut(ae == null ? void 0 : ae.extra) ?? (ee === U ? S : null), ie = typeof (ae == null ? void 0 : ae.send_date) == "string" && ae.send_date.length > 0 ? ae.send_date : y;
      let K = Rl(Q, "mvu_swipe_uid") ?? "", w = !1;
      (!K || J.has(K)) && (K && J.has(K) && (w = !0, m.push(g)), K = Yo(
        "swipe",
        `${k}|${ee}|${ie}|${ea(ue)}`
      )), J.add(K);
      let X = w ? null : UC(Q, o);
      const ce = ea(ue);
      let P = "idle";
      X ? X.meta.contentFingerprint !== ce ? P = "stale" : P = X.meta.status : w && (P = "syncing_state", X = null), C.push({
        swipeUid: K,
        mirroredTurnUid: k,
        sendDate: ie,
        content: ue,
        contentFingerprint: ce,
        status: P,
        state: X
      }), A.push({
        swipeIndex: ee,
        sendDate: ie,
        content: ue,
        existingEnvelope: X
      });
    }
    const V = C[U] ?? C[0], R = V ? V.content : b, q = V ? V.state : null, M = V ? V.status : "idle", I = V ? V.swipeUid : `${k}_s0`, W = {
      turnUid: k,
      role: "assistant",
      status: M,
      content: R,
      state: q,
      activeSwipeUid: I,
      sendDate: (V == null ? void 0 : V.sendDate) ?? y,
      swipes: C
    };
    s.push(W), d.set(k, g), c.push({
      messageIndex: g,
      role: "assistant",
      sendDate: (V == null ? void 0 : V.sendDate) ?? y,
      content: R,
      activeSwipeIndex: U,
      swipes: A,
      existingEnvelope: q
    }), f.push({
      id: `${k}-${I}`,
      role: "assistant",
      text: R,
      turnUid: k,
      status: M
    });
  }
  return {
    floors: s,
    hostSnapshots: c,
    shellMessages: f,
    floorIndexToMessageIndex: d,
    detectedShallowCopyIndices: m
  };
}
function kp(a, o, i) {
  var v;
  let s, c = 0;
  if (o.state) {
    const y = i.encode(o.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    s = y.payload, c = y.byteLength;
  }
  const f = o.activeSwipeUid ?? `${o.turnUid}_s0`, d = kx(o.turnUid, f, s);
  Ut(a.extra) || (a.extra = {});
  const m = Ut(a.extra);
  m && (m.mvu_turn_uid = d.mvu_turn_uid, m.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? m.mvu_state_payload = d.mvu_state_payload : delete m.mvu_state_payload);
  const g = Array.isArray(a.swipes) ? a.swipes.length : 0, p = typeof a.swipe_id == "number" && a.swipe_id >= 0 ? a.swipe_id : 0;
  if (g > 0 || Array.isArray(a.swipe_info)) {
    const y = Math.max(g, ((v = a.swipe_info) == null ? void 0 : v.length) ?? 0, p + 1);
    Array.isArray(a.swipe_info) || (a.swipe_info = []);
    for (let b = 0; b < y; b++) {
      a.swipe_info[b] || (a.swipe_info[b] = {});
      const S = a.swipe_info[b];
      if (!S) continue;
      Ut(S.extra) || (S.extra = {});
      const k = Ut(S.extra);
      k && (k.mvu_turn_uid = o.turnUid, b === p && (k.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? k.mvu_state_payload = d.mvu_state_payload : delete k.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: c };
}
function BC(a) {
  if (typeof a == "string") return a;
  const o = Ut(a);
  if (!o) return "";
  if (typeof o.content == "string") return o.content;
  if (typeof o.text == "string") return o.text;
  if (Array.isArray(o.choices) && o.choices.length > 0) {
    const i = Ut(o.choices[0]), s = Ut(i == null ? void 0 : i.message);
    if (typeof (s == null ? void 0 : s.content) == "string") return s.content;
    if (typeof (i == null ? void 0 : i.text) == "string") return i.text;
  }
  return "";
}
function HC(a) {
  return async (o) => {
    if (o.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const i = a.getFreshContext(), c = a.getSettings().subApiProfileId;
    if (c.length > 0 && i.ConnectionManagerRequestService && typeof i.ConnectionManagerRequestService.sendRequest == "function") {
      const d = zC(o.signal), m = {
        stream: !1,
        extractData: !0,
        includePreset: !1,
        ...d ? { signal: d } : {}
      }, g = await i.ConnectionManagerRequestService.sendRequest(
        c,
        [
          { role: "system", content: o.systemPrompt },
          { role: "user", content: o.userPrompt }
        ],
        512,
        m
      );
      return {
        rawText: BC(g),
        channel: "connection_manager"
      };
    }
    const f = i.generateQuietPrompt;
    if (typeof f == "function") {
      const d = await a.runWithQuietReentrancyGuard(
        () => f({
          quietPrompt: `${o.systemPrompt}

${o.userPrompt}`,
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
function qC(a) {
  return a === "swipe" || a === "regenerate" || a === "continue" || a === "impersonate" ? a : "normal";
}
function IC(a) {
  return a.eventTypes ?? a.event_types ?? {};
}
function VC() {
  return {
    now: () => Date.now(),
    setTimeout: (a, o) => globalThis.setTimeout(a, o),
    clearTimeout: (a) => {
      typeof a == "number" && globalThis.clearTimeout(a);
    }
  };
}
function $s(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 ? a : typeof a == "string" && /^\d+$/.test(a) ? Number.parseInt(a, 10) : null;
}
function GC(a, o) {
  var qi;
  const i = typeof a == "function" ? a : () => a, s = o && typeof o == "object" && "nodeType" in o ? { mountTarget: o } : o ?? {}, c = Ps, f = s.scheduler ?? VC(), d = Qs(), m = i();
  let g = Qf(m);
  const p = Rp({
    createAbortController: Tp
  }), v = l1({
    world: g,
    codec: d,
    tokenManager: p
  }), y = Yp(), b = yC(), S = RC(Oy()), k = iC(), _ = /* @__PURE__ */ new Map(), U = [];
  let J = 0, C = !1, A = [], V = /* @__PURE__ */ new Map(), R = [], q = [], M = !1, I = "idle", W = `WAL 就绪 (${b.getBackend()})`;
  const ee = async (Y) => {
    J++;
    try {
      return await Y();
    } finally {
      J--;
    }
  }, ue = () => Ry(i()), ae = (Y) => $C(i(), Y), Q = HC({
    getFreshContext: i,
    getSettings: ue,
    runWithQuietReentrancyGuard: ee
  }), ie = eS({
    scheduler: f,
    createAbortController: Tp,
    requestSubApi: Q,
    debounceMs: s.debounceMs ?? Ks,
    ...s.timeoutMs !== void 0 ? { timeoutMs: s.timeoutMs } : {},
    ...s.maxRetries !== void 0 ? { maxRetries: s.maxRetries } : {},
    diagnostics: y,
    validateToken: (Y) => p.validate(Y)
  }), fe = (Y) => {
    const te = i();
    typeof te.setExtensionPrompt == "function" && te.setExtensionPrompt(c, Y, 1, 0);
  }, K = (Y) => {
    if (v.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const te = v.formatSummaries(Y), oe = Object.values(te).filter((xe) => xe.length > 0);
    return oe.length > 0 ? oe.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, w = () => {
    const Y = Ho(A, "normal", A.length);
    return Y.ancestorState ? {
      envelope: Y.ancestorState,
      baseTurnUid: Y.ancestorState.meta.turnUid,
      baseSwipeUid: Y.ancestorState.meta.swipeUid
    } : {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  }, X = () => {
    const Y = Ho(A, "normal", A.length);
    return K(Y.ancestorState);
  }, ce = () => {
    const Y = Ho(A, "normal", A.length);
    return v.formatSummaries(Y.ancestorState);
  }, P = () => Object.values(v.getCircuitStates()), me = () => {
    const Y = v.getRealmManager();
    return v.listPluginIds().map((te) => {
      const oe = v.getPluginManifest(te);
      return {
        pluginId: te,
        displayName: (oe == null ? void 0 : oe.displayName) ?? te,
        ...(oe == null ? void 0 : oe.description) !== void 0 ? { description: oe.description } : {},
        scope: (oe == null ? void 0 : oe.scope) ?? "global",
        criticality: (oe == null ? void 0 : oe.criticality) ?? "critical",
        extractionMode: (oe == null ? void 0 : oe.extractionMode) ?? "subapi",
        toggleable: (oe == null ? void 0 : oe.toggleable) ?? !0,
        enabled: Y.isModuleEnabledFlag(te)
      };
    });
  }, ve = () => {
    const Y = w();
    return v.buildDeclarativePanels(Y.envelope);
  }, be = (Y, te, oe) => {
    const xe = w(), ze = v.dispatchAction({
      pluginId: Y,
      actionType: te,
      ...oe !== void 0 ? { params: oe } : {},
      baseEnvelope: xe.envelope,
      baseTurnUid: xe.baseTurnUid,
      baseSwipeUid: xe.baseSwipeUid,
      nowMs: f.now(),
      persistToStagedDraft: !0
    });
    return ze.ok && le(), ze;
  }, T = (Y) => oC({
    pluginId: Y.pluginId,
    slot: Y.slot,
    getSnapshot: () => {
      var oe;
      const te = v.getStagedDraftManager().getDraft();
      return te ? te.draftNamespaces : ((oe = w().envelope) == null ? void 0 : oe.namespaces) ?? {};
    },
    dispatchAction: (te, oe, xe) => {
      const ze = be(te, oe, xe);
      return ze.ok ? { ok: !0 } : { ok: !1, reason: ze.reason ?? ze.failureCode ?? "DISPATCH_FAILED" };
    }
  }), B = (Y = "normal", te) => {
    var Ke, Tt;
    const oe = wx(A, Y, A.length), xe = v.getStagedDraftManager().getDraft() !== null;
    if (oe.clearPrompt && !xe || v.getActivePluginIds().length === 0)
      return null;
    const ze = ((Ke = oe.ancestorState) == null ? void 0 : Ke.meta.turnUid) ?? "turn_0", Ve = ((Tt = oe.ancestorState) == null ? void 0 : Tt.meta.swipeUid) ?? "swipe_turn_0_0", tt = A.slice(-6).map((Cn) => ({
      role: Cn.role,
      content: Cn.content
    }));
    return v.assembleContext({
      baseEnvelope: oe.ancestorState,
      turnUid: ze,
      swipeUid: Ve,
      recentMessages: tt,
      ...te !== void 0 ? { queryText: te } : {},
      includeDicePool: !0
    });
  };
  let ne = null, se = "idle", O = "idle", ge = null, pe = null, re = null;
  const le = () => {
    var xe;
    const Y = X(), te = ue(), oe = Np(i());
    S.dispatchFrame({
      world: g,
      summary: Y,
      cues: q,
      budgetWarning: M,
      walNotice: W
    }), ne == null || ne.update({
      messages: [...R],
      stageSummary: Y,
      stageCues: q,
      budgetWarning: M,
      syncStatus: I,
      pluginSummaries: ce(),
      circuitStates: P(),
      diagnostics: y.list(),
      walNotice: W,
      theme: te.theme,
      subApiProfiles: oe,
      subApiProfileId: te.subApiProfileId,
      hd2dStageStatus: se,
      studioPaintStatus: O,
      visualNotice: ge,
      enableStructuredCards: !0,
      declarativePanels: ve(),
      customViews: k.listAll(),
      createCustomViewBridge: T,
      modules: me(),
      realms: v.getRealmManager().listRealms(),
      activeRealmId: ((xe = v.getActiveRealm()) == null ? void 0 : xe.realmId) ?? null,
      stagedDraft: v.getStagedDraftManager().getDraft()
    });
  }, Te = () => {
    R = A.map((Y, te) => ({
      id: `${Y.turnUid}-${Y.activeSwipeUid ?? te}`,
      role: Y.role,
      text: Y.content,
      turnUid: Y.turnUid,
      ...Y.role === "assistant" ? { status: Y.status } : {}
    }));
  }, et = () => {
    const Y = i(), te = Y.chatId ?? "default-chat", oe = Array.isArray(Y.chat) ? Y.chat : [], xe = LC(oe, d, te);
    return A = [...xe.floors], V = new Map(xe.floorIndexToMessageIndex), R = [...xe.shellMessages], { chatId: te, hostSnapshots: xe.hostSnapshots };
  }, yt = async () => {
    const Y = i();
    typeof Y.saveChat == "function" ? await Y.saveChat() : typeof Y.saveChatConditional == "function" && await Y.saveChatConditional();
  }, Je = (Y) => {
    v.registerPlugin(Y), _.set(Y.id, {
      id: Y.id,
      extractionSpec: Y.extractionSpec
    }), le();
  }, qe = (Y) => {
    const te = v.unregisterPlugin(Y);
    return _.delete(Y), te && le(), te;
  }, Ae = (Y) => {
    k.register(Y), le();
  };
  s.registerDefaultPlugin !== !1 && Je(sS()), s.registerV2DefaultPack === !0 && (Je(jS()), Je(iE()), Je(NE()), Je(ZE()), Je(m_()), Ae(C_()));
  const ct = async (Y, te = {}) => {
    if (C) return null;
    const oe = i(), ze = (Array.isArray(oe.chat) ? oe.chat : [])[Y];
    if (!ze || ze.is_user || ze.is_system)
      return null;
    const Ve = et(), tt = A.findIndex((It) => V.get(It.turnUid) === Y);
    if (tt < 0) return null;
    const Ke = A[tt];
    if (!Ke || Ke.role !== "assistant") return null;
    const Tt = Ke.activeSwipeUid ?? `${Ke.turnUid}_s0`, Cn = Ho(A, "regenerate", tt), Bl = K(Cn.ancestorState);
    A[tt] = Ns(Ke, Tt, "syncing_state", null), I = "syncing_state", Te(), le();
    const Ca = p.issueToken({
      floorTurnUid: Ke.turnUid,
      swipeUid: Tt
    }), na = new Set(v.getSubApiExtractablePluginIds()), Hl = [..._.values()].filter((It) => na.has(It.id)), Aa = {
      ancestorSummary: Bl,
      latestStory: Ke.content,
      plugins: Hl,
      token: Ca
    }, Hn = te.debounced ? await ie.scheduleDebounced(Aa) : await ie.executeNow(Aa);
    if (C || !p.validate(Ca).valid)
      return {
        turnUid: Ke.turnUid,
        swipeUid: Tt,
        status: "stale",
        summary: X(),
        cues: q,
        budgetWarning: M,
        subApiResult: Hn
      };
    if (!Hn.ok) {
      const It = Hn.floorStatusSuggestion, Na = A[tt];
      return Na && (A[tt] = Ns(Na, Tt, It, null)), I = It, Te(), le(), {
        turnUid: Ke.turnUid,
        swipeUid: Tt,
        status: It,
        summary: X(),
        cues: q,
        budgetWarning: M,
        subApiResult: Hn
      };
    }
    const An = v.commitTurn({
      turnUid: Ke.turnUid,
      swipeUid: Tt,
      content: Ke.content,
      updatedAtMs: f.now(),
      ancestorState: Cn.ancestorState,
      rawDeltas: Hn.deltas,
      token: Ca
    });
    if (An.status !== "committed" || !An.envelope) {
      const It = An.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", Na = A[tt];
      return Na && (A[tt] = Ns(Na, Tt, It, null)), I = It, Te(), le(), {
        turnUid: Ke.turnUid,
        swipeUid: Tt,
        status: It,
        summary: X(),
        cues: q,
        budgetWarning: M,
        subApiResult: Hn
      };
    }
    const ll = Ns(
      A[tt] ?? Ke,
      Tt,
      "committed",
      An.envelope
    );
    A[tt] = ll, q = An.stageCues, M = An.budgetWarning, I = "committed";
    const ql = i(), Ta = Array.isArray(ql.chat) ? ql.chat[Y] : void 0;
    Ta && kp(Ta, ll, d).ok && await yt();
    const ou = i1(
      Ve.chatId,
      ll.sendDate ?? new Date(f.now()).toISOString(),
      ll.content,
      An.envelope,
      f.now()
    );
    return await b.append(ou), W = `WAL 已写入 (${b.getBackend()})`, Te(), le(), {
      turnUid: Ke.turnUid,
      swipeUid: Tt,
      status: "committed",
      summary: X(),
      cues: An.stageCues,
      budgetWarning: An.budgetWarning,
      subApiResult: Hn
    };
  }, Qt = async (Y) => {
    const te = V.get(Y);
    return te === void 0 ? null : ct(te, { debounced: !1 });
  }, At = async (Y, te) => {
    const oe = await b.recoverForChat(Y, te);
    if (oe.recoveries.length > 0) {
      const xe = i(), ze = Array.isArray(xe.chat) ? xe.chat : [];
      let Ve = !1;
      for (const tt of oe.recoveries) {
        const Ke = ze[tt.messageIndex];
        if (!Ke) continue;
        const Tt = {
          turnUid: tt.entry.envelope.meta.turnUid,
          content: typeof Ke.mes == "string" ? Ke.mes : "",
          state: tt.entry.envelope,
          activeSwipeUid: tt.entry.envelope.meta.swipeUid,
          sendDate: tt.entry.sendDate
        };
        kp(Ke, Tt, d).ok && (Ve = !0);
      }
      Ve && (await yt(), et()), W = `WAL 已补写恢复 ${oe.recoveries.length} 条状态`, le();
    }
    return oe;
  }, _n = (...Y) => {
    const te = typeof Y[0] == "string" ? Y[0] : "normal", oe = !!Y[2], xe = qC(te), Ve = Ox({
      dryRun: oe,
      rawType: te,
      quietReentrancyDepth: J
    });
    if (U.push({
      timestampMs: Date.now(),
      rawType: te,
      dryRun: oe,
      quietReentrancyDepth: J,
      skippedByGuard: Ve,
      argTypes: Y.map((Ke) => Ke === null ? "null" : typeof Ke)
    }), Ve)
      return;
    const tt = B(xe);
    !tt || tt.combinedPrompt.trim().length === 0 ? fe("") : fe(tt.combinedPrompt), xe !== "impersonate" && (I = "streaming", le());
  }, $n = (...Y) => {
    const te = i(), oe = Array.isArray(te.chat) ? te.chat : [], xe = $s(Y[0]) ?? oe.length - 1;
    xe < 0 || xe >= oe.length || ct(xe, { debounced: !1 });
  }, mn = (...Y) => {
    const te = i(), oe = Array.isArray(te.chat) ? te.chat : [], xe = $s(Y[0]) ?? oe.length - 1;
    if (xe < 0 || xe >= oe.length) return;
    et();
    const ze = A.find((Ve) => V.get(Ve.turnUid) === xe);
    if (!(!ze || ze.role !== "assistant")) {
      if (ze.status === "committed" && ze.state) {
        I = "committed", Te(), le();
        return;
      }
      ct(xe, { debounced: !0 });
    }
  }, ta = (...Y) => {
    const te = $s(Y[0]);
    if (te !== null && te < A.length) {
      const oe = A[te];
      oe && (A = [...jx(A, oe.turnUid, f.now()).floors]);
    }
    et(), le();
  }, _e = (...Y) => {
    var ze;
    const te = $s(Y[0]), oe = i(), xe = Array.isArray(oe.chat) ? oe.chat : [];
    if (te !== null && te < A.length && xe[te]) {
      const Ve = A[te], tt = typeof ((ze = xe[te]) == null ? void 0 : ze.mes) == "string" ? xe[te].mes : "";
      if (Ve) {
        A = [...Rx(A, Ve.turnUid, tt, f.now()).floors], I = "stale", Te(), le();
        return;
      }
    }
    et(), le();
  }, Ie = (Y, te) => {
    const oe = Y.trim() || `动态副本-${v.getRealmManager().listRealms().length + 1}`, ze = {
      realmId: Yo(
        "realm",
        `${oe}|${f.now()}|${v.getRealmManager().listRealms().length}`
      ),
      name: oe,
      kind: "realm",
      createdAtMs: f.now(),
      ...te !== void 0 ? { rulesPrompt: te } : {}
    }, Ve = v.enterRealm(ze);
    return le(), Ve;
  }, ot = () => {
    fe(""), p.advanceChatEpoch("chat_changed"), ie.cancelPending(), v.getStagedDraftManager().discard(), v.exitRealm();
    const Y = i();
    g = Qf(Y), S.resetActive(), q = [], M = !1, I = "idle";
    const { chatId: te, hostSnapshots: oe } = et();
    W = `切聊已清空注入 (${b.getBackend()})`, le(), oe.length > 0 && At(te, oe);
  }, Ht = () => pe || (se = "loading", ge = "正在按需加载 HD-2D 像素剧场…", le(), pe = (async () => {
    try {
      const Y = await import("./src-nAuOBi4d.js"), te = Y.createHd2dStageRenderer(), oe = Y.createHd2dStageCustomView({
        controller: te
      });
      return S.register(te), S.setActive(te.id), se = "ready", ge = "HD-2D 像素剧场已按需就绪", Ae(oe), te.id;
    } catch (Y) {
      throw pe = null, se = "error", ge = `HD-2D 剧场加载失败：${Y instanceof Error ? Y.message : String(Y)}`, le(), Y;
    }
  })(), pe), Un = () => re || (O = "loading", ge = "正在按需加载 1D 像素工坊…", le(), re = (async () => {
    try {
      const te = (await import("./src-DH5cJrda.js")).createStudioPaintCustomView();
      return O = "ready", ge = "1D 像素工坊已就绪（请切至「视图」标签页打开）", Ae(te), te.id;
    } catch (Y) {
      throw re = null, O = "error", ge = `1D 像素工坊加载失败：${Y instanceof Error ? Y.message : String(Y)}`, le(), Y;
    }
  })(), re), Ln = ue(), iu = Mp(m), tr = Ln.expandedByCharacter[iu] ?? !1;
  s.mountTarget && (ne = DC(s.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V2)",
    initialExpanded: tr,
    messages: R,
    stageSummary: X(),
    stageCues: q,
    pluginSummaries: ce(),
    circuitStates: P(),
    diagnostics: y.list(),
    syncStatus: I,
    walNotice: W,
    theme: Ln.theme,
    onThemeChange: (Y) => {
      ae({ theme: Y }), le();
    },
    subApiProfiles: Np(m),
    subApiProfileId: Ln.subApiProfileId,
    onSelectSubApiProfile: (Y) => {
      ae({ subApiProfileId: Y.trim() }), le();
    },
    hd2dStageStatus: se,
    studioPaintStatus: O,
    visualNotice: ge,
    onLoadHd2dStage: () => {
      Ht();
    },
    onLoadStudioPaint: () => {
      Un();
    },
    enableStructuredCards: !0,
    declarativePanels: ve(),
    customViews: k.listAll(),
    createCustomViewBridge: T,
    modules: me(),
    realms: v.getRealmManager().listRealms(),
    activeRealmId: ((qi = v.getActiveRealm()) == null ? void 0 : qi.realmId) ?? null,
    stagedDraft: v.getStagedDraftManager().getDraft(),
    onSend: (Y) => {
      const te = i(), oe = typeof document < "u" ? document.getElementById("send_textarea") : null;
      oe instanceof HTMLTextAreaElement && (oe.value = Y, oe.dispatchEvent(new Event("input", { bubbles: !0 })));
      const xe = typeof document < "u" ? document.getElementById("send_but") : null;
      xe instanceof HTMLElement ? xe.click() : typeof te.generate == "function" && te.generate("normal");
    },
    onSwipe: () => {
      var te;
      const Y = i();
      typeof ((te = Y.swipe) == null ? void 0 : te.right) == "function" ? Y.swipe.right() : typeof Y.generate == "function" && Y.generate("swipe");
    },
    onRetryFailed: (Y) => {
      if (Y) {
        Qt(Y);
        return;
      }
      const te = [...A].reverse().find((oe) => oe.role === "assistant" && (oe.status === "sync_failed" || oe.status === "stale"));
      te && Qt(te.turnUid);
    },
    onResetCircuit: (Y) => {
      v.resetPluginCircuit(Y), le();
    },
    onClearDiagnostics: () => {
      y.clear(), le();
    },
    onDispatchAction: (Y, te, oe) => {
      be(Y, te, oe);
    },
    onToggleModule: (Y, te) => {
      v.setModuleEnabled(Y, te), le();
    },
    onSwitchRealm: (Y) => {
      const te = v.getRealmManager().listRealms().find((oe) => oe.realmId === Y);
      te ? v.enterRealm(te) : v.exitRealm(), le();
    },
    onCreateRealm: (Y) => {
      Ie(Y);
    },
    onDiscardStagedDraft: () => {
      v.getStagedDraftManager().discard(), le();
    },
    onExpandChange: (Y) => {
      const te = i(), oe = Mp(te), xe = ue();
      ae({
        expandedByCharacter: {
          ...xe.expandedByCharacter,
          [oe]: Y
        }
      });
    }
  }));
  const Bn = IC(m), $l = Bn.GENERATION_STARTED ?? "generation_started", Ul = Bn.MESSAGE_RECEIVED ?? "message_received", nr = Bn.MESSAGE_SWIPED ?? "message_swiped", ar = Bn.MESSAGE_DELETED ?? "message_deleted", Lt = Bn.MESSAGE_EDITED ?? "message_edited", lr = Bn.CHAT_CHANGED ?? "chat_id_changed", qt = m.eventSource;
  qt && (qt.on($l, _n), qt.on(Ul, $n), qt.on(nr, mn), qt.on(ar, ta), qt.on(Lt, _e), qt.on(lr, ot));
  const Ll = et();
  return le(), Ll.hostSnapshots.length > 0 && At(Ll.chatId, Ll.hostSnapshots), {
    promptKey: c,
    walStore: b,
    stageRendererRegistry: S,
    customViewRegistry: k,
    registerPlugin: Je,
    unregisterPlugin: qe,
    getRegisteredPluginIds: () => [..._.keys()],
    registerCustomView: Ae,
    registerStageRenderer: (Y) => S.register(Y),
    setActiveStageRenderer: (Y) => S.setActive(Y),
    mountLazyStagePack: async (Y) => {
      const te = await Y();
      return S.register(te.stageRenderer), S.setActive(te.stageRenderer.id), te.stageView ? Ae(te.stageView) : le(), te.stageRenderer.id;
    },
    mountLazyCustomView: async (Y) => {
      const te = await Y();
      return Ae(te), te.id;
    },
    loadHd2dStage: Ht,
    loadStudioPaint: Un,
    setModuleEnabled: (Y, te) => {
      const oe = v.setModuleEnabled(Y, te);
      return oe.ok && le(), oe;
    },
    getModuleToggleItems: me,
    enterRealm: (Y) => {
      const te = v.enterRealm(Y);
      return le(), te;
    },
    createDynamicRealm: Ie,
    exitRealm: () => {
      v.exitRealm(), le();
    },
    listRealms: () => v.getRealmManager().listRealms(),
    getActiveRealm: () => v.getActiveRealm(),
    dispatchAction: be,
    getStagedDraft: () => v.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const Y = v.getStagedDraftManager().discard();
      return Y && le(), Y;
    },
    buildDeclarativePanels: ve,
    assemblePromptContext: B,
    getFloors: () => [...A],
    getActiveSummary: X,
    getCircuitStates: P,
    getDiagnostics: () => y.list(),
    clearDiagnostics: () => {
      y.clear(), le();
    },
    getSettings: ue,
    updateSettings: ae,
    getWorldDomain: () => g,
    loadWorldDomain: (Y, te) => (g = Qf(i(), Y, te), le(), g),
    getRecordedGenerations: () => [...U],
    setPromptContext: fe,
    runWithQuietReentrancyGuard: ee,
    syncAssistantFloor: ct,
    retryFailedFloor: Qt,
    recoverChatWal: At,
    dispose: () => {
      if (!C) {
        if (C = !0, fe(""), p.dispose(), ie.dispose(), v.dispose(), qt) {
          const Y = (te, oe) => {
            typeof qt.removeListener == "function" ? qt.removeListener(te, oe) : typeof qt.off == "function" && qt.off(te, oe);
          };
          Y($l, _n), Y(Ul, $n), Y(nr, mn), Y(ar, ta), Y(Lt, _e), Y(lr, ot);
        }
        S.disposeAll(), b.dispose(), ne == null || ne.dispose();
      }
    }
  };
}
let Us = null;
function YC() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const a = window.SillyTavern;
  return !a || typeof a.getContext != "function" ? null : (Us && Us.dispose(), Us = GC(
    () => {
      var o, i;
      return ((i = (o = window.SillyTavern) == null ? void 0 : o.getContext) == null ? void 0 : i.call(o)) ?? {};
    },
    { mountTarget: document.body, registerV2DefaultPack: !0 }
  ), Us);
}
if (typeof window < "u" && typeof document < "u") {
  const a = () => {
    YC();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : a();
}
export {
  XC as C,
  jC as D,
  Sx as S,
  Tp as a,
  YC as b,
  GC as c,
  Qf as e,
  LC as h,
  Np as l,
  kp as p,
  Ry as r,
  $C as w
};

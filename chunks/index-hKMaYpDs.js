const Ro = "clock.tick";
const PC = 1;
function kv(a, i) {
  const o = i == null ? void 0 : i[a.id], s = (o == null ? void 0 : o.enabled) !== void 0 ? o.enabled : a.defaultEnabled, c = typeof (o == null ? void 0 : o.content) == "string", f = c ? o.content : a.content, d = (o == null ? void 0 : o.enabled) !== void 0 && o.enabled !== a.defaultEnabled || c && o.content !== a.content;
  return { section: a, enabled: s, content: f, isCustomized: d };
}
function od() {
  let a = !1, i;
  const o = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return a;
      },
      get reason() {
        return i;
      },
      addEventListener(c, f) {
        if (a) {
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
      if (a) return;
      a = !0, i = c;
      const f = [...o];
      o.clear();
      for (const d of f)
        d();
    }
  };
}
function el(a) {
  let i = 0;
  for (let o = 0; o < a.length; o++) {
    const s = a.charCodeAt(o);
    if (s <= 127)
      i += 1;
    else if (s <= 2047)
      i += 2;
    else if (s >= 55296 && s <= 56319) {
      const c = o + 1 < a.length ? a.charCodeAt(o + 1) : 0;
      c >= 56320 && c <= 57343 ? (i += 4, o++) : i += 3;
    } else s >= 56320 && s <= 57343, i += 3;
  }
  return i;
}
const vx = 8 * 1024, yx = 16 * 1024, Fs = "mvu_core_studio", bx = 3, Js = 600, rd = 3, Ff = 6, xx = 1;
function Dv(a, i = 2166136261) {
  let o = i >>> 0;
  for (let s = 0; s < a.length; s++)
    o ^= a.charCodeAt(s), o = Math.imul(o, 16777619);
  return o >>> 0;
}
function Vo(a, i = 2166136261) {
  return Dv(a, i).toString(16).padStart(8, "0");
}
function Sx(a) {
  return a.replace(/\r\n?/g, `
`).trim();
}
function yn(a) {
  const i = Sx(a), o = Vo(i, 2166136261), s = Vo(`${i.length}${i}`, 2654435769);
  return `${o}${s}`;
}
function Ex(a) {
  let i = a >>> 0;
  return () => {
    i = i + 1831565813 >>> 0;
    let o = Math.imul(i ^ i >>> 15, 1 | i);
    return o = o + Math.imul(o ^ o >>> 7, 61 | o) ^ o, ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function Go(a, i, o = 0) {
  const s = a.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", c = yn(`${s}:${o}:${i}`);
  return `${s}-${c}`;
}
function et(a) {
  if (typeof a != "object" || a === null || Array.isArray(a))
    return !1;
  const i = Object.getPrototypeOf(a);
  return i === Object.prototype || i === null;
}
function wt(a, i = 32) {
  const o = /* @__PURE__ */ new Set(), s = (c, f, d) => {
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
        for (let v = 0; v < c.length; v++) {
          const p = s(c[v], `${f}[${v}]`, d + 1);
          if (!p.ok)
            return o.delete(c), p;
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
      for (const v of g) {
        const p = s(c[v], `${f}.${v}`, d + 1);
        if (!p.ok)
          return o.delete(c), p;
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
  return s(a, "$", 0);
}
function _e(a) {
  const i = /* @__PURE__ */ new Set(), o = (s) => {
    if (!(typeof s != "object" || s === null) && !i.has(s)) {
      if (i.add(s), Array.isArray(s)) {
        for (const c of s)
          o(c);
        Object.freeze(s);
        return;
      }
      if (et(s)) {
        for (const c of Object.keys(s))
          o(s[c]);
        Object.freeze(s);
        return;
      }
      Object.freeze(s);
    }
  };
  return o(a), a;
}
function He(a, i = 32) {
  const o = wt(a, i);
  if (!o.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${o.path}: ${o.detail}`);
  const s = (c) => {
    if (c === null || typeof c != "object")
      return c;
    if (Array.isArray(c))
      return c.map((f) => s(f));
    if (et(c)) {
      const f = {};
      for (const d of Object.keys(c))
        f[d] = s(c[d]);
      return f;
    }
    return c;
  };
  return s(a);
}
const _x = "mvu-full-snapshot-v1";
function Cx(a) {
  return a === "idle" || a === "streaming" || a === "syncing_state" || a === "committed" || a === "sync_failed" || a === "stale";
}
function Ax(a) {
  if (!et(a))
    return null;
  const i = {};
  for (const o of Object.keys(a)) {
    if (o.length === 0)
      return null;
    const s = a[o];
    if (typeof s != "number" || !Number.isInteger(s) || s < 1)
      return null;
    i[o] = s;
  }
  return i;
}
function Tx(a) {
  if (!et(a))
    return null;
  const i = a.turn, o = a.elapsedHours, s = a.elapsedMinutes;
  return typeof i != "number" || !Number.isInteger(i) || i < 0 || typeof o != "number" || !Number.isFinite(o) || o < 0 || typeof s != "number" || !Number.isFinite(s) || s < 0 ? null : { turn: i, elapsedHours: o, elapsedMinutes: s };
}
function Nx(a) {
  if (!et(a))
    return null;
  const i = a.turnUid, o = a.swipeUid, s = a.contentFingerprint, c = a.status, f = a.updatedAtMs, d = Ax(a.schemaVersions);
  if (typeof i != "string" || i.length === 0 || typeof o != "string" || o.length === 0 || typeof s != "string" || s.length === 0 || !Cx(c) || typeof f != "number" || !Number.isFinite(f) || f < 0 || d === null)
    return null;
  let m;
  if (a.activeRealmId !== void 0) {
    if (typeof a.activeRealmId != "string" || a.activeRealmId.trim().length === 0)
      return null;
    m = a.activeRealmId;
  }
  let g;
  if (a.enabledModuleIds !== void 0) {
    if (!Array.isArray(a.enabledModuleIds) || !a.enabledModuleIds.every((p) => typeof p == "string" && p.trim().length > 0))
      return null;
    g = [...a.enabledModuleIds];
  }
  let v;
  if (a.logicalClock !== void 0) {
    const p = Tx(a.logicalClock);
    if (p === null)
      return null;
    v = p;
  }
  return {
    turnUid: i,
    swipeUid: o,
    contentFingerprint: s,
    status: c,
    updatedAtMs: f,
    schemaVersions: d,
    ...m !== void 0 ? { activeRealmId: m } : {},
    ...g !== void 0 ? { enabledModuleIds: g } : {},
    ...v !== void 0 ? { logicalClock: v } : {}
  };
}
function zf(a) {
  if (!et(a))
    return null;
  const i = Nx(a.meta);
  if (i === null)
    return null;
  const o = a.namespaces;
  if (!et(o) || !wt(o).ok)
    return null;
  const c = {};
  for (const f of Object.keys(o))
    c[f] = He(o[f]);
  return _e({
    meta: i,
    namespaces: c
  });
}
function Ws(a) {
  const i = vx, o = yx;
  if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o < i)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: _x,
    encode(s) {
      const c = wt(s);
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
      const f = zf(s);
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
    decode(s) {
      if (typeof s == "string") {
        if (s.trim().length === 0)
          return null;
        try {
          const c = JSON.parse(s);
          return zf(c);
        } catch {
          return null;
        }
      }
      return zf(s);
    }
  };
}
function Mx(a, i, o) {
  return o !== void 0 ? {
    mvu_turn_uid: a,
    mvu_swipe_uid: i,
    mvu_state_payload: o
  } : {
    mvu_turn_uid: a,
    mvu_swipe_uid: i
  };
}
function ws(a, i, o, s) {
  var g;
  const c = kx(a);
  let f = !1;
  const d = c.map((v) => v.swipeUid !== i ? v : (f = !0, {
    ...v,
    mirroredTurnUid: a.turnUid,
    status: o,
    state: s
  }));
  if (!f)
    throw new Error(`Swipe '${i}' does not exist on floor '${a.turnUid}'`);
  return (a.activeSwipeUid ?? ((g = d[0]) == null ? void 0 : g.swipeUid)) === i ? {
    ...a,
    status: o,
    state: s,
    swipes: d
  } : {
    ...a,
    swipes: d
  };
}
function kx(a) {
  var o, s;
  return a.swipes && a.swipes.length > 0 ? a.swipes : [
    {
      swipeUid: a.activeSwipeUid ?? ((o = a.state) == null ? void 0 : o.meta.swipeUid) ?? `${a.turnUid}-s0`,
      mirroredTurnUid: a.turnUid,
      sendDate: a.sendDate ?? "",
      content: a.content,
      contentFingerprint: ((s = a.state) == null ? void 0 : s.meta.contentFingerprint) ?? yn(a.content),
      status: a.status,
      state: a.state
    }
  ];
}
function Dx(a) {
  return a.dryRun || a.rawType === "quiet" || a.quietReentrancyDepth > 0;
}
function Bo(a, i, o) {
  var f;
  let s = a.length - 1;
  if (i === "swipe" || i === "regenerate" || i === "continue")
    if (typeof o == "number")
      s = Math.min(o - 1, a.length - 1);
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
    mode: i,
    ancestorFloor: c,
    ancestorState: c ? c.state : null,
    shouldWriteBack: i !== "impersonate"
  };
}
function Ox(a, i, o) {
  const s = Bo(a, i, o);
  let c = null;
  for (let d = a.length - 1; d >= 0; d--) {
    const m = a[d];
    if (m && m.role === "assistant") {
      c = m;
      break;
    }
  }
  const f = (i === "normal" || i === "impersonate") && c !== null && c.status === "sync_failed";
  return {
    mode: i,
    ancestorFloor: s.ancestorFloor,
    ancestorState: s.ancestorState,
    shouldWriteBack: s.shouldWriteBack,
    clearPrompt: s.ancestorFloor === null,
    hasPendingRetryHint: f
  };
}
function Ov(a, i) {
  var f;
  if (a.role !== "assistant" || a.status === "idle")
    return a;
  const o = a.state ? {
    meta: {
      ...a.state.meta,
      status: "stale",
      updatedAtMs: i
    },
    namespaces: a.state.namespaces
  } : null, s = a.activeSwipeUid, c = (f = a.swipes) == null ? void 0 : f.map((d) => {
    if (s !== void 0 && d.swipeUid !== s)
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
    ...a,
    status: "stale",
    state: o,
    ...c ? { swipes: c } : {}
  };
}
function wx(a, i, o, s) {
  const c = a.findIndex((p) => p.turnUid === i);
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
  const d = yn(f.content), m = yn(o);
  if (d === m)
    return {
      floors: [...a],
      staleTurnUids: [],
      changed: !1
    };
  const g = [];
  return {
    floors: a.map((p, y) => {
      var b;
      if (y < c)
        return p;
      if (y === c) {
        const S = (b = p.swipes) == null ? void 0 : b.map((M) => {
          if (p.activeSwipeUid !== void 0 && M.swipeUid !== p.activeSwipeUid)
            return M;
          const E = M.state ? {
            meta: {
              ...M.state.meta,
              contentFingerprint: m,
              status: p.role === "assistant" ? "stale" : M.state.meta.status,
              updatedAtMs: s
            },
            namespaces: M.state.namespaces
          } : null;
          return {
            ...M,
            content: o,
            contentFingerprint: m,
            status: p.role === "assistant" ? "stale" : M.status,
            state: E
          };
        });
        if (p.role === "assistant") {
          g.push(p.turnUid);
          const M = p.state ? {
            meta: {
              ...p.state.meta,
              contentFingerprint: m,
              status: "stale",
              updatedAtMs: s
            },
            namespaces: p.state.namespaces
          } : null;
          return {
            ...p,
            content: o,
            status: "stale",
            state: M,
            ...S ? { swipes: S } : {}
          };
        }
        return {
          ...p,
          content: o,
          ...S ? { swipes: S } : {}
        };
      }
      return p.role === "assistant" && p.status !== "idle" ? (g.push(p.turnUid), Ov(p, s)) : p;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function Rx(a, i, o) {
  const s = a.findIndex((d) => d.turnUid === i);
  if (s < 0)
    return {
      floors: [...a],
      staleTurnUids: [],
      changed: !1
    };
  const c = [], f = [];
  for (let d = 0; d < a.length; d++) {
    const m = a[d];
    !m || d === s || (d > s && m.role === "assistant" && m.status !== "idle" ? (c.push(m.turnUid), f.push(Ov(m, o))) : f.push(m));
  }
  return {
    floors: f,
    staleTurnUids: c,
    changed: !0
  };
}
function wv(a) {
  const i = (a == null ? void 0 : a.createAbortController) ?? od, o = (a == null ? void 0 : a.swipeDebounceMs) ?? Js;
  let s = 1, c = 0;
  const f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), m = (g) => {
    const v = [...d.values()];
    d.clear();
    for (const p of v)
      p.controller.abort(g);
  };
  return {
    getChatEpoch() {
      return s;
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
      const p = i(), y = {
        chatEpoch: s,
        generationToken: c,
        floorTurnUid: g.floorTurnUid,
        swipeUid: g.swipeUid,
        signal: p.signal
      };
      return d.set(c, { token: y, controller: p }), y;
    },
    validate(g) {
      if (g.chatEpoch !== s)
        return { valid: !1, reason: "CHAT_EPOCH_MISMATCH" };
      const v = f.get(g.floorTurnUid);
      return v === void 0 || g.generationToken !== v ? { valid: !1, reason: "GENERATION_SUPERSEDED" } : g.signal.aborted ? { valid: !1, reason: "SIGNAL_ABORTED" } : { valid: !0 };
    },
    invalidateFloor(g, v = "floor_invalidated") {
      f.delete(g);
      let p = 0;
      for (const [y, b] of d.entries())
        b.token.floorTurnUid === g && (d.delete(y), b.controller.abort(v), p++);
      return p;
    },
    advanceChatEpoch(g = "chat_changed") {
      return s += 1, c = 0, f.clear(), m(g), s;
    },
    completeToken(g) {
      const v = d.get(g.generationToken);
      v && v.token.chatEpoch === g.chatEpoch && d.delete(g.generationToken);
    },
    dispose() {
      f.clear(), m("disposed");
    }
  };
}
const sd = _e([
  { tagName: "think", minDepth: 0, mode: "strip" },
  { tagName: "director_notes", minDepth: 2, mode: "strip" },
  { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" },
  { tagName: "character", minDepth: 4, mode: "collapse", placeholder: "[角色卡已折叠]" },
  { tagName: "time", minDepth: 4, mode: "strip" }
]);
function jx(a) {
  return a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function zx(a, i) {
  const o = jx(i.tagName.trim());
  if (!o)
    return a;
  const s = new RegExp(`<${o}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${o}>`, "gi"), c = i.mode === "collapse" ? i.placeholder ?? "" : "";
  return a.replace(s, c);
}
function $x(a, i, o = sd) {
  if (!a)
    return "";
  let s = a;
  for (const c of o)
    i >= c.minDepth && (s = zx(s, c));
  return s.replace(/\n{3,}/g, `

`).trim();
}
function Ux(a, i = sd) {
  const o = a.length - 1;
  return a.map((s, c) => {
    const f = o - c, d = $x(s.content, f, i);
    return d === s.content ? s : {
      role: s.role,
      content: d
    };
  });
}
const Bp = [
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
function Rv(a, i, o = 0, s = "mvu-v2-rng") {
  const c = Number.isInteger(o) && o >= 0 ? o : 0, f = Dv(`${s}${a}${i}${c}`), d = Ex(f), m = () => d(), g = (y, b) => {
    const S = Math.ceil(Math.min(y, b)), M = Math.floor(Math.max(y, b));
    if (M <= S)
      return S;
    const E = M - S + 1;
    return S + Math.floor(d() * E);
  };
  return {
    nextFloat: m,
    nextInt: g,
    rollDice: (y, b) => {
      const S = Math.max(0, Math.min(64, Math.floor(y))), M = Math.max(2, Math.min(1e3, Math.floor(b))), E = [];
      for (let $ = 0; $ < S; $++)
        E.push(g(1, M));
      return E;
    },
    pick: (y) => {
      if (y.length === 0)
        throw new RangeError("Cannot pick from an empty array");
      const b = g(0, y.length - 1);
      return y[b];
    }
  };
}
function Lx(a) {
  const i = a.salt ?? "mvu-v2-dice-pool", o = Math.max(0, Math.min(20, Math.floor(a.d20Count ?? 6))), s = Math.max(0, Math.min(20, Math.floor(a.d100Count ?? 3))), c = Math.max(0, Math.min(12, Math.floor(a.damageCountPerDie ?? 4))), f = Math.max(0, Math.min(Bp.length, Math.floor(a.mbtiCount ?? 3))), d = Rv(a.turnUid, a.swipeUid, 0, i), m = d.rollDice(o, 20), g = d.rollDice(s, 100), v = {
    d4: d.rollDice(c, 4),
    d6: d.rollDice(c, 6),
    d8: d.rollDice(c, 8),
    d10: d.rollDice(c, 10),
    d12: d.rollDice(c, 12)
  }, p = [...Bp], y = [];
  for (let b = 0; b < f && p.length > 0; b++) {
    const S = d.nextInt(0, p.length - 1), M = p[S];
    M !== void 0 && (y.push(M), p.splice(S, 1));
  }
  return _e({
    seedKey: `${a.turnUid}:${a.swipeUid}`,
    d20: m,
    d100: g,
    damageDice: v,
    mbtiCandidates: y
  });
}
function Bx(a) {
  const i = ["[DETERMINISTIC_DICE_POOL]"];
  a.d20.length > 0 && i.push(`d20: [${a.d20.join(", ")}]`), a.d100.length > 0 && i.push(`d100: [${a.d100.join(", ")}]`);
  const o = [], s = ["d4", "d6", "d8", "d10", "d12"];
  for (const c of s) {
    const f = a.damageDice[c];
    f.length > 0 && o.push(`${c}=[${f.join(",")}]`);
  }
  return o.length > 0 && i.push(`damage: ${o.join(" ")}`), a.mbtiCandidates.length > 0 && i.push(`mbti: [${a.mbtiCandidates.join(", ")}]`), i.join(`
`);
}
const Hx = 4096;
function qx(a) {
  if (!a.enabled)
    return null;
  const i = a.content.trim();
  return i ? {
    id: `wb:${a.uid}`,
    keys: a.keys,
    alwaysOn: a.constant,
    priority: a.order,
    content: i
  } : null;
}
function Ix(a, i) {
  return a.scope === "global" ? !0 : a.scope === "hub" ? i === null : !(i === null || a.realmId !== void 0 && a.realmId !== i.realmId);
}
function Vx(a, i) {
  for (const o of i) {
    const s = o.trim().toLowerCase();
    if (s.length > 0 && a.includes(s))
      return !0;
  }
  return !1;
}
function Gx(a) {
  const i = a.activeRealm ?? null, o = a.includePluginGmPrompts !== !1, s = a.includeDynamicCodex !== !1, c = [], f = [];
  if (o) {
    const J = new Set(a.activeModulePrompts.map((X) => X.pluginId)), ie = /* @__PURE__ */ new Set(), ue = [];
    for (const X of a.promptPacks ?? [])
      for (const P of X.sections) {
        if (P.target !== "main_gm" || P.linkedPluginId && (ie.add(P.linkedPluginId), !J.has(P.linkedPluginId)))
          continue;
        const fe = kv(P, a.promptOverrides);
        if (!fe.enabled) continue;
        const Y = fe.content.trim();
        Y && ue.push({
          order: P.order,
          id: P.linkedPluginId ?? P.id,
          content: Y
        });
      }
    const Q = [
      ...ue.map((X) => ({ ...X, raw: !0 })),
      ...a.activeModulePrompts.filter((X) => !ie.has(X.pluginId) && X.gmPrompt.trim().length > 0).map((X) => ({
        order: X.order,
        id: X.pluginId,
        content: X.gmPrompt.trim(),
        raw: !1
      }))
    ].sort((X, P) => X.order !== P.order ? X.order - P.order : X.id < P.id ? -1 : X.id > P.id ? 1 : 0);
    for (const X of Q)
      f.push(X.id), c.push(X.raw ? X.content : `[MODULE:${X.id}]
${X.content}`);
  }
  i != null && i.rulesPrompt && i.rulesPrompt.trim().length > 0 && c.push(`[REALM:${i.realmId}]
${i.rulesPrompt.trim()}`);
  const d = c.join(`

`), m = el(d), g = a.recentMessages ?? [], v = Ux(
    g,
    a.denoiseRules ?? sd
  ), p = Math.max(1, Math.floor(a.codexScanWindow ?? 4)), b = v.slice(-p).map((J) => J.content);
  a.queryText && a.queryText.trim().length > 0 && b.push(a.queryText), i && b.push(i.name, i.realmId);
  const S = b.join(`
`).toLowerCase(), M = [];
  if (s)
    for (const J of a.dynamicCodexEntries ?? []) {
      if (!Ix(J, i))
        continue;
      const ie = J.content.trim();
      ie && M.push({
        id: J.id,
        keys: J.keys,
        alwaysOn: !!J.alwaysOn,
        priority: J.priority,
        content: ie
      });
    }
  for (const J of a.staticWorldbookEntries ?? []) {
    const ie = qx(J);
    ie !== null && M.push(ie);
  }
  M.sort((J, ie) => J.priority !== ie.priority ? ie.priority - J.priority : J.id < ie.id ? -1 : J.id > ie.id ? 1 : 0);
  const E = Math.max(0, Math.floor(a.maxCodexBytes ?? Hx)), $ = [], W = [];
  let C = 0;
  for (const J of M) {
    if (!(J.alwaysOn || Vx(S, J.keys)))
      continue;
    const ue = `[CODEX:${J.id}]
${J.content}`, Q = W.length > 0 ? 2 : 0, X = el(ue);
    C + Q + X > E || (W.push(ue), $.push(J.id), C += Q + X);
  }
  const _ = W.join(`

`), U = el(_), w = [];
  a.logicalClock && w.push(
    `[LOGICAL_CLOCK] Turn ${a.logicalClock.turn} | +${a.logicalClock.elapsedHours}h ${a.logicalClock.elapsedMinutes}m`
  );
  const q = Object.entries(a.activeSummaries ?? {}).filter(([, J]) => J.trim().length > 0).sort(([J], [ie]) => J < ie ? -1 : J > ie ? 1 : 0);
  if (q.length > 0) {
    const J = q.map(([ie, ue]) => `- ${ie}: ${ue.trim()}`);
    w.push(`[LIVE_STATE]
${J.join(`
`)}`);
  }
  const L = a.pendingFacts ?? [];
  if (L.length > 0) {
    const J = L.map(
      (ie) => `- (#${ie.seq} ${ie.pluginId}.${ie.actionType}) ${ie.summary}`
    );
    w.push(`[EXECUTED_ACTIONS]
${J.join(`
`)}`);
  }
  const k = a.dicePool ?? null;
  k !== null && w.push(Bx(k));
  const te = w.join(`

`), ee = el(te), ae = [d, _, te].filter((J) => J.length > 0).join(`

`);
  return _e({
    layerA: {
      text: d,
      byteLength: m,
      includedPluginIds: f
    },
    layerB: {
      text: _,
      byteLength: U,
      denoisedMessages: v,
      recalledCodexIds: $
    },
    layerC: {
      text: te,
      byteLength: ee,
      pendingFactCount: L.length,
      dicePool: k
    },
    combinedPrompt: ae,
    totalBytes: el(ae)
  });
}
function Yx(a) {
  const i = (a == null ? void 0 : a.scope) ?? "global", o = (a == null ? void 0 : a.criticality) ?? "critical", s = (a == null ? void 0 : a.extractionMode) ?? "subapi", c = (a == null ? void 0 : a.toggleable) ?? !0, f = (a == null ? void 0 : a.defaultEnabled) ?? !0, d = a == null ? void 0 : a.order, m = typeof d == "number" && Number.isFinite(d) ? Math.floor(d) : 100, g = a != null && a.customViewSlots ? [...a.customViewSlots] : [];
  return _e({
    scope: i,
    criticality: o,
    extractionMode: s,
    toggleable: c,
    defaultEnabled: f,
    order: m,
    ...(a == null ? void 0 : a.displayName) !== void 0 ? { displayName: a.displayName } : {},
    ...(a == null ? void 0 : a.description) !== void 0 ? { description: a.description } : {},
    customViewSlots: g
  });
}
function Xx(a) {
  if (!a.realmId || a.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const i = wt(a);
  if (!i.ok)
    throw new TypeError(`RealmStateSlot is not JSON-serializable at ${i.path}: ${i.detail}`);
  const o = He(a);
  return _e(o);
}
function Px() {
  const a = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  let s = null;
  const c = (d) => {
    var p, y;
    const m = a.get(d);
    if (!m || !(i.get(d) ?? m.defaultEnabled))
      return !1;
    const v = s !== null ? o.get(s) ?? null : null;
    return v !== null ? (p = v.disabledModuleIds) != null && p.includes(d) ? !1 : (y = v.enabledModuleIds) != null && y.includes(d) ? !0 : m.scope === "global" || m.scope === "realm" : m.scope === "global" || m.scope === "hub";
  }, f = (d) => {
    const m = [];
    for (const [g, v] of a.entries())
      d != null && d.has(g) || c(g) && m.push({ id: g, order: v.order });
    return m.sort((g, v) => g.order !== v.order ? g.order - v.order : g.id < v.id ? -1 : g.id > v.id ? 1 : 0), m.map((g) => g.id);
  };
  return {
    registerModule(d, m) {
      const g = Yx(m);
      return a.set(d, g), i.has(d) || i.set(d, g.defaultEnabled), g;
    },
    unregisterModule(d) {
      return i.delete(d), a.delete(d);
    },
    getManifest(d) {
      return a.get(d) ?? null;
    },
    setModuleEnabled(d, m) {
      const g = a.get(d);
      return g ? !m && !g.toggleable ? { ok: !1, reason: `Module '${d}' is non-toggleable and cannot be disabled` } : (i.set(d, m), { ok: !0 }) : { ok: !1, reason: `Module '${d}' is not registered` };
    },
    isModuleEnabledFlag(d) {
      const m = a.get(d);
      return m ? i.get(d) ?? m.defaultEnabled : !1;
    },
    isModuleActive: c,
    enterRealm(d) {
      const m = Xx(d);
      return o.set(m.realmId, m), s = m.kind === "hub" ? null : m.realmId, m;
    },
    exitRealm() {
      s = null;
    },
    getActiveRealm() {
      return s === null ? null : o.get(s) ?? null;
    },
    listRealms() {
      return [...o.values()];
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
      for (const v of m)
        d[v] = i.get(v) ?? ((g = a.get(v)) == null ? void 0 : g.defaultEnabled) ?? !0;
      return _e(d);
    },
    restoreToggles(d) {
      for (const [m, g] of Object.entries(d)) {
        const v = a.get(m);
        if (v) {
          if (!g && !v.toggleable) {
            i.set(m, !0);
            continue;
          }
          i.set(m, !!g);
        }
      }
    }
  };
}
const Hp = _e({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function Qx(a) {
  return et(a) ? typeof a.turn == "number" && Number.isInteger(a.turn) && a.turn >= 0 && typeof a.elapsedHours == "number" && Number.isFinite(a.elapsedHours) && a.elapsedHours >= 0 && typeof a.elapsedMinutes == "number" && Number.isFinite(a.elapsedMinutes) && a.elapsedMinutes >= 0 : !1;
}
function Kx(a) {
  return !(!et(a) || typeof a.factId != "string" || a.factId.length === 0 || typeof a.seq != "number" || !Number.isInteger(a.seq) || a.seq < 1 || typeof a.pluginId != "string" || a.pluginId.length === 0 || typeof a.actionType != "string" || a.actionType.length === 0 || typeof a.summary != "string" || typeof a.createdAtMs != "number" || !Number.isFinite(a.createdAtMs) || a.createdAtMs < 0 || a.tags !== void 0 && (!Array.isArray(a.tags) || !a.tags.every((i) => typeof i == "string")) || a.payload !== void 0 && !et(a.payload));
}
function Zx(a) {
  if (!et(a) || typeof a.baseTurnUid != "string" || typeof a.baseSwipeUid != "string" || typeof a.actionSeq != "number" || !Number.isInteger(a.actionSeq) || a.actionSeq < 0 || typeof a.updatedAtMs != "number" || !Number.isFinite(a.updatedAtMs) || a.updatedAtMs < 0 || a.activeRealmId !== null && typeof a.activeRealmId != "string" || !Qx(a.logicalClock) || !et(a.draftNamespaces) || !Array.isArray(a.pendingFacts) || !a.pendingFacts.every(Kx) || !wt(a).ok)
    return null;
  const o = He(a);
  return _e(o);
}
function Fx() {
  let a = null;
  const i = (o, s) => a !== null && a.baseTurnUid === o && a.baseSwipeUid === s;
  return {
    getDraft() {
      return a;
    },
    isCompatibleWith: i,
    commitDraftStep(o) {
      const s = wt(o.draftNamespaces);
      if (!s.ok)
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${s.path}: ${s.detail}`
        );
      const c = i(o.baseTurnUid, o.baseSwipeUid) ? a : null, f = ((c == null ? void 0 : c.actionSeq) ?? 0) + 1, d = [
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
        draftNamespaces: He(o.draftNamespaces),
        pendingFacts: He(d)
      });
      return a = m, m;
    },
    consumeIfCompatible(o, s) {
      if (!i(o, s))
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
    restore(o) {
      let s = o;
      if (typeof o == "string") {
        if (o.trim().length === 0)
          return a = null, null;
        try {
          s = JSON.parse(o);
        } catch {
          return null;
        }
      }
      const c = Zx(s);
      return c === null ? null : (a = c, c);
    }
  };
}
function Ml(a) {
  return a instanceof Error ? a.message || a.name : String(a);
}
function Jx(a, i) {
  const o = typeof i.turnsDelta == "number" && Number.isFinite(i.turnsDelta) ? Math.max(0, Math.floor(i.turnsDelta)) : 0, s = typeof i.hoursDelta == "number" && Number.isFinite(i.hoursDelta) ? Math.max(0, Math.floor(i.hoursDelta)) : 0, c = typeof i.minutesDelta == "number" && Number.isFinite(i.minutesDelta) ? Math.max(0, Math.floor(i.minutesDelta)) : 0, f = a.elapsedMinutes + c, d = Math.floor(f / 60), m = f % 60;
  return {
    turn: a.turn + o,
    elapsedHours: a.elapsedHours + s + d,
    elapsedMinutes: m
  };
}
function qp(a) {
  return a.turn > 0 || a.elapsedHours > 0 || a.elapsedMinutes > 0;
}
function Wx(a) {
  return et(a) ? !!(a.rejected === !0 && typeof a.reason == "string" || Object.prototype.hasOwnProperty.call(a, "nextState")) : !1;
}
function e1(a) {
  const i = wt(a);
  if (!i.ok)
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${i.path}: ${i.detail}`);
  const o = a.metadata !== void 0 ? He(a.metadata) : void 0, s = {
    worldId: a.worldId,
    characterId: a.characterId,
    loreEntries: [...a.loreEntries],
    ...o !== void 0 ? { metadata: o } : {}
  };
  return _e(s);
}
function t1(a) {
  return a === "neutral" || a === "positive" || a === "warning" || a === "critical";
}
function Rs(a) {
  if (!Array.isArray(a))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const i = [];
  for (let o = 0; o < a.length; o++) {
    const s = a[o];
    if (!et(s))
      return { ok: !1, message: `StageCue[${o}] must be a plain object` };
    if (typeof s.type != "string" || s.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${o}].type must be a non-empty string` };
    if (!Array.isArray(s.actors) || !s.actors.every((g) => typeof g == "string"))
      return { ok: !1, message: `StageCue[${o}].actors must be a string array` };
    if (!t1(s.tone))
      return { ok: !1, message: `StageCue[${o}].tone is invalid` };
    if (!et(s.deltas))
      return { ok: !1, message: `StageCue[${o}].deltas must be a plain object` };
    const c = {};
    for (const g of Object.keys(s.deltas)) {
      const v = s.deltas[g];
      if (typeof v == "number") {
        if (!Number.isFinite(v))
          return { ok: !1, message: `StageCue[${o}].deltas.${g} must be finite` };
        c[g] = v;
      } else if (typeof v == "string" || typeof v == "boolean")
        c[g] = v;
      else
        return {
          ok: !1,
          message: `StageCue[${o}].deltas.${g} must be finite number, string, or boolean`
        };
    }
    let f;
    if (s.tags !== void 0) {
      if (!Array.isArray(s.tags) || !s.tags.every((g) => typeof g == "string"))
        return { ok: !1, message: `StageCue[${o}].tags must be a string array` };
      f = [...s.tags];
    }
    let d;
    if (s.payload !== void 0) {
      if (!et(s.payload))
        return { ok: !1, message: `StageCue[${o}].payload must be a plain object` };
      const g = wt(s.payload);
      if (!g.ok)
        return {
          ok: !1,
          message: `StageCue[${o}].payload is not serializable at ${g.path}: ${g.detail}`
        };
      const v = He(s.payload);
      if (!et(v))
        return { ok: !1, message: `StageCue[${o}].payload failed clone validation` };
      d = v;
    }
    const m = {
      type: s.type,
      actors: [...s.actors],
      deltas: c,
      tone: s.tone,
      ...f !== void 0 ? { tags: f } : {},
      ...d !== void 0 ? { payload: d } : {}
    };
    i.push(_e(m));
  }
  return { ok: !0, cues: _e(i) };
}
function Ip(a, i, o, s, c, f, d, m) {
  if (!a || a.length === 0)
    return [];
  const g = [];
  for (let v = 0; v < a.length; v++) {
    const p = a[v];
    if (!p || typeof p.summary != "string")
      continue;
    let y;
    if (p.payload !== void 0 && wt(p.payload).ok) {
      const M = He(p.payload);
      et(M) && (y = M);
    }
    const b = {
      factId: Go(
        "fact",
        `${f}:${d}:${s}:${i}:${o}:${p.summary}`,
        m + v
      ),
      seq: s,
      pluginId: i,
      actionType: o,
      summary: p.summary,
      ...p.tags ? { tags: [...p.tags] } : {},
      ...y !== void 0 ? { payload: y } : {},
      createdAtMs: c
    };
    g.push(_e(b));
  }
  return g;
}
function n1(a, i) {
  return {
    id: a.id,
    version: a.version,
    schemaVersion: a.schemaVersion,
    manifest: i,
    ...a.gmPrompt !== void 0 ? { gmPrompt: a.gmPrompt } : {},
    resolveBaseState(o, s) {
      if (s !== void 0 && Object.prototype.hasOwnProperty.call(s, a.id))
        return { ok: !0, state: s[a.id] };
      if (!(o !== null && Object.prototype.hasOwnProperty.call(o.namespaces, a.id)))
        try {
          return { ok: !0, state: a.initialState() };
        } catch (m) {
          return { ok: !1, phase: "initialState", message: Ml(m) };
        }
      const f = o.namespaces[a.id], d = o.meta.schemaVersions[a.id];
      if (d !== a.schemaVersion)
        try {
          const m = typeof d == "number" ? d : 0;
          return { ok: !0, state: a.migrate(f, m) };
        } catch (m) {
          return { ok: !1, phase: "migrate", message: Ml(m) };
        }
      return { ok: !0, state: f };
    },
    validateDelta(o) {
      const s = a.extractionSpec.validate(o);
      return s.ok ? { ok: !0, value: s.value } : { ok: !1, message: s.reason };
    },
    reduce(o, s, c) {
      const f = o, d = s;
      return a.reduce(f, d, c);
    },
    ...a.reduceV2 ? {
      reduceV2(o, s, c) {
        const f = o, d = s;
        return a.reduceV2(f, d, c);
      }
    } : {},
    ...a.handleAction ? {
      handleAction(o, s, c, f) {
        const d = o;
        return a.handleAction(d, s, c, f);
      }
    } : {},
    ...a.handleEvent ? {
      handleEvent(o, s, c) {
        const f = o;
        return a.handleEvent(f, s, c);
      }
    } : {},
    ...a.buildCodexEntries ? {
      buildCodexEntries(o, s) {
        const c = o;
        return a.buildCodexEntries(c, s);
      }
    } : {},
    ...a.buildDeclarativePanel ? {
      buildDeclarativePanel(o, s) {
        const c = o;
        return a.buildDeclarativePanel(c, s);
      }
    } : {},
    formatSummary(o) {
      const s = o;
      return a.formatSummary(s);
    },
    ...a.postCommit ? { postCommit: a.postCommit } : {}
  };
}
function a1(a) {
  const i = e1(a.world), o = a.codec ?? Ws(), s = a.circuitBreakerThreshold ?? bx;
  if (!Number.isInteger(s) || s < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const c = a.tokenManager ?? wv(), f = a.realmManager ?? Px(), d = a.stagedDraftManager ?? Fx(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), v = () => {
    const C = /* @__PURE__ */ new Set();
    for (const [_, U] of g.entries())
      U.status === "circuit_open" && C.add(_);
    return C;
  }, p = () => {
    const C = {};
    for (const [_, U] of g.entries())
      C[_] = _e({
        pluginId: _,
        consecutiveFailures: U.consecutiveFailures,
        threshold: s,
        status: U.status,
        ...U.lastError !== void 0 ? { lastError: U.lastError } : {},
        ...U.trippedAtMs !== void 0 ? { trippedAtMs: U.trippedAtMs } : {}
      });
    return _e(C);
  }, y = (C, _, U) => {
    const w = g.get(C);
    w && (w.consecutiveFailures += 1, w.lastError = _, w.consecutiveFailures >= s ? (w.status = "circuit_open", w.trippedAtMs = U) : w.status = "degraded");
  }, b = (C) => {
    const _ = g.get(C);
    _ && (_.consecutiveFailures = 0, _.status = "healthy", delete _.lastError, delete _.trippedAtMs);
  }, S = (C, _) => ({
    world: i,
    activeRealm: f.getActiveRealm(),
    logicalClock: _e({ ..._ }),
    readNamespace(U) {
      if (Object.prototype.hasOwnProperty.call(C, U))
        return C[U];
    }
  }), M = (C, _, U, w, q) => ({
    ...S(C, _),
    turnUid: U,
    swipeUid: w,
    actionSeq: q,
    rng: Rv(U, w, q)
  }), E = (C, _, U, w, q, L, k, te) => {
    const ee = [...C];
    let se = U;
    const ae = [], J = [], ie = [];
    let ue = 0, Q = te;
    for (; ee.length > 0; ) {
      const X = ee.shift();
      if (!X)
        break;
      if (X.hop > 8)
        return {
          ok: !1,
          failureCode: "MAX_EVENT_HOPS_EXCEEDED",
          reason: `DomainEvent '${X.input.type}' exceeded max hop limit (8)`,
          logicalClock: se,
          emittedEvents: ae,
          emittedFacts: J,
          stageCues: ie
        };
      const P = wt(X.input.payload);
      if (!P.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${X.input.type}' payload not serializable at ${P.path}: ${P.detail}`,
          logicalClock: se,
          emittedEvents: ae,
          emittedFacts: J,
          stageCues: ie
        };
      const fe = He(X.input.payload);
      if (!et(fe))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${X.input.type}' payload must be a plain object`,
          logicalClock: se,
          emittedEvents: ae,
          emittedFacts: J,
          stageCues: ie
        };
      const Y = _e({
        eventId: Go(
          "evt",
          `${w}:${q}:${L}:${X.sourcePluginId}:${X.input.type}:${X.hop}`,
          ue++
        ),
        sourcePluginId: X.sourcePluginId,
        hop: X.hop,
        type: X.input.type,
        ...X.input.targetPluginId !== void 0 ? { targetPluginId: X.input.targetPluginId } : {},
        payload: fe
      });
      ae.push(Y), Y.type === Ro && (se = Jx(se, Y.payload));
      const de = [];
      if (Y.targetPluginId !== void 0) {
        const he = m.get(Y.targetPluginId), be = g.get(Y.targetPluginId);
        he && he.handleEvent && (be == null ? void 0 : be.status) !== "circuit_open" && f.isModuleActive(he.id) && de.push(he.id);
      } else {
        const he = [...m.keys()].sort();
        for (const be of he) {
          if (be === Y.sourcePluginId)
            continue;
          const T = m.get(be), H = g.get(be);
          T && T.handleEvent && (H == null ? void 0 : H.status) !== "circuit_open" && f.isModuleActive(be) && de.push(be);
        }
      }
      for (const he of de) {
        const be = m.get(he);
        if (!be || !be.handleEvent)
          continue;
        const T = Object.prototype.hasOwnProperty.call(_, he) ? _e(He(_[he])) : _e(He(be.resolveBaseState(null).ok ? be.resolveBaseState(null).state : {})), H = M(
          _,
          se,
          w,
          q,
          L
        );
        let ne;
        try {
          ne = be.handleEvent(T, Y, H);
        } catch (O) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${he}' threw in handleEvent('${Y.type}'): ${Ml(O)}`,
            logicalClock: se,
            emittedEvents: ae,
            emittedFacts: J,
            stageCues: ie
          };
        }
        if (ne.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: ne.reason,
            logicalClock: se,
            emittedEvents: ae,
            emittedFacts: J,
            stageCues: ie
          };
        const re = wt(ne.nextState);
        if (!re.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${he}' produced non-serializable state at ${re.path}: ${re.detail}`,
            logicalClock: se,
            emittedEvents: ae,
            emittedFacts: J,
            stageCues: ie
          };
        if (_[he] = _e(He(ne.nextState)), ne.cues && ne.cues.length > 0) {
          const O = Rs(ne.cues);
          if (!O.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${he}' emitted invalid StageCue: ${O.message}`,
              logicalClock: se,
              emittedEvents: ae,
              emittedFacts: J,
              stageCues: ie
            };
          ie.push(...O.cues);
        }
        if (ne.actionFacts && ne.actionFacts.length > 0) {
          const O = Ip(
            ne.actionFacts,
            he,
            `event:${Y.type}`,
            L,
            k,
            w,
            q,
            Q
          );
          Q += O.length, J.push(...O);
        }
        if (ne.events && ne.events.length > 0)
          for (const O of ne.events)
            ee.push({
              sourcePluginId: he,
              hop: Y.hop + 1,
              input: O
            });
      }
    }
    return {
      ok: !0,
      logicalClock: se,
      emittedEvents: ae,
      emittedFacts: J,
      stageCues: ie
    };
  }, $ = (C, _, U) => {
    const w = _ ?? (C == null ? void 0 : C.meta.turnUid) ?? "", q = U ?? (C == null ? void 0 : C.meta.swipeUid) ?? "", L = d.isCompatibleWith(w, q) ? d.getDraft() : null, k = {};
    if (C)
      for (const ee of Object.keys(C.namespaces))
        k[ee] = He(C.namespaces[ee]);
    if (L)
      for (const ee of Object.keys(L.draftNamespaces))
        k[ee] = He(L.draftNamespaces[ee]);
    for (const [ee, se] of m.entries())
      if (!Object.prototype.hasOwnProperty.call(k, ee)) {
        const ae = se.resolveBaseState(C);
        ae.ok && wt(ae.state).ok && (k[ee] = He(ae.state));
      }
    const te = L ? { ...L.logicalClock } : C != null && C.meta.logicalClock ? { ...C.meta.logicalClock } : { ...Hp };
    return { namespaces: k, logicalClock: te, compatibleDraft: L };
  }, W = (C) => {
    var he, be;
    const _ = $(
      C.baseEnvelope,
      C.baseTurnUid,
      C.baseSwipeUid
    ), U = _e(He(_.namespaces)), w = _e({ ..._.logicalClock }), q = (((he = _.compatibleDraft) == null ? void 0 : he.actionSeq) ?? 0) + 1, L = (T, H) => ({
      ok: !1,
      failureCode: T,
      reason: H,
      draftNamespaces: U,
      logicalClock: w,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: d.getDraft()
    }), k = C.params ?? {}, te = wt(k);
    if (!te.ok)
      return L(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${te.path}: ${te.detail}`
      );
    const ee = _e(He(k)), se = He(_.namespaces);
    let ae = { ..._.logicalClock };
    const J = [], ie = [], ue = [];
    if (C.pluginId === "kernel" && C.actionType === Ro)
      J.push({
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
        return L("PLUGIN_NOT_FOUND", `Plugin '${C.pluginId}' is not registered`);
      const H = g.get(C.pluginId);
      if ((H == null ? void 0 : H.status) === "circuit_open")
        return L("PLUGIN_CIRCUIT_OPEN", `Plugin '${C.pluginId}' circuit breaker is open`);
      if (!f.isModuleActive(C.pluginId))
        return L("PLUGIN_INACTIVE", `Plugin '${C.pluginId}' is currently inactive`);
      if (!T.handleAction)
        return L(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${C.pluginId}' does not implement handleAction`
        );
      const ne = _e(He(se[C.pluginId])), re = M(
        se,
        ae,
        C.baseTurnUid,
        C.baseSwipeUid,
        q
      );
      let O;
      try {
        O = T.handleAction(ne, C.actionType, ee, re);
      } catch (pe) {
        return L("PLUGIN_EXCEPTION", Ml(pe));
      }
      if (O.rejected === !0)
        return L("TRANSACTION_REJECTED", O.reason);
      const me = wt(O.nextState);
      if (!me.ok)
        return L(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${me.path}: ${me.detail}`
        );
      if (se[C.pluginId] = _e(He(O.nextState)), O.cues && O.cues.length > 0) {
        const pe = Rs(O.cues);
        if (!pe.ok)
          return L("NON_SERIALIZABLE_STATE", pe.message);
        ue.push(...pe.cues);
      }
      if (O.actionFacts && O.actionFacts.length > 0 && ie.push(
        ...Ip(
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
          J.push({
            sourcePluginId: C.pluginId,
            hop: 1,
            input: pe
          });
    }
    const Q = E(
      J,
      se,
      ae,
      C.baseTurnUid,
      C.baseSwipeUid,
      q,
      C.nowMs,
      ie.length
    );
    if (!Q.ok)
      return L(
        Q.failureCode ?? "TRANSACTION_REJECTED",
        Q.reason ?? "Event cascade rejected"
      );
    ae = Q.logicalClock;
    const X = _e([...ie, ...Q.emittedFacts]), P = _e([...ue, ...Q.stageCues]), fe = _e(
      He(se)
    ), Y = _e({ ...ae });
    let de = d.getDraft();
    return C.persistToStagedDraft !== !1 && (de = d.commitDraftStep({
      baseTurnUid: C.baseTurnUid,
      baseSwipeUid: C.baseSwipeUid,
      updatedAtMs: C.nowMs,
      activeRealmId: ((be = f.getActiveRealm()) == null ? void 0 : be.realmId) ?? null,
      logicalClock: Y,
      draftNamespaces: fe,
      appendedFacts: X
    })), {
      ok: !0,
      draftNamespaces: fe,
      logicalClock: Y,
      emittedEvents: _e(Q.emittedEvents),
      emittedFacts: X,
      stageCues: P,
      stagedDraft: de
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
      const _ = f.registerModule(C.id, C.manifest);
      m.set(C.id, n1(C, _)), g.set(C.id, {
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
    setModuleEnabled(C, _) {
      return f.setModuleEnabled(C, _);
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
      return f.getOrderedActiveModuleIds(v());
    },
    getSubApiExtractablePluginIds() {
      return f.getSubApiExtractableModuleIds(v());
    },
    getCircuitStates() {
      return p();
    },
    resetPluginCircuit(C) {
      const _ = g.get(C);
      return _ ? (_.consecutiveFailures = 0, _.status = "healthy", delete _.lastError, delete _.trippedAtMs, !0) : !1;
    },
    formatSummaries(C) {
      const _ = {};
      if (!C)
        return _;
      for (const [U, w] of m.entries()) {
        const q = g.get(U);
        if ((q == null ? void 0 : q.status) !== "circuit_open" && f.isModuleActive(U) && Object.prototype.hasOwnProperty.call(C.namespaces, U))
          try {
            _[U] = w.formatSummary(C.namespaces[U]);
          } catch {
          }
      }
      return _;
    },
    dispatchAction: W,
    tickClock(C) {
      const _ = {};
      return C.payload.turnsDelta !== void 0 && (_.turnsDelta = C.payload.turnsDelta), C.payload.hoursDelta !== void 0 && (_.hoursDelta = C.payload.hoursDelta), C.payload.minutesDelta !== void 0 && (_.minutesDelta = C.payload.minutesDelta), C.payload.reason !== void 0 && (_.reason = C.payload.reason), W({
        pluginId: "kernel",
        actionType: Ro,
        params: _,
        baseEnvelope: C.baseEnvelope,
        baseTurnUid: C.baseTurnUid,
        baseSwipeUid: C.baseSwipeUid,
        nowMs: C.nowMs,
        ...C.persistToStagedDraft !== void 0 ? { persistToStagedDraft: C.persistToStagedDraft } : {}
      });
    },
    assembleContext(C) {
      var ee, se, ae;
      const _ = $(
        C.baseEnvelope,
        ((ee = C.baseEnvelope) == null ? void 0 : ee.meta.turnUid) ?? "",
        ((se = C.baseEnvelope) == null ? void 0 : se.meta.swipeUid) ?? ""
      ), U = f.getOrderedActiveModuleIds(v()), w = S(_.namespaces, _.logicalClock), q = [], L = [], k = {};
      for (const J of U) {
        const ie = m.get(J);
        if (ie && (ie.gmPrompt && ie.gmPrompt.trim().length > 0 && q.push({
          pluginId: J,
          order: ie.manifest.order,
          gmPrompt: ie.gmPrompt
        }), Object.prototype.hasOwnProperty.call(_.namespaces, J))) {
          const ue = _e(He(_.namespaces[J]));
          try {
            const Q = ie.formatSummary(ue);
            Q.trim().length > 0 && (k[J] = Q);
          } catch {
          }
          if (ie.buildCodexEntries)
            try {
              const Q = ie.buildCodexEntries(ue, w);
              Array.isArray(Q) && L.push(...Q);
            } catch {
            }
        }
      }
      const te = C.includeDicePool ? Lx({
        turnUid: C.turnUid,
        swipeUid: C.swipeUid
      }) : null;
      return Gx({
        activeModulePrompts: q,
        activeRealm: f.getActiveRealm(),
        ...C.recentMessages ? { recentMessages: C.recentMessages } : {},
        ...C.queryText !== void 0 ? { queryText: C.queryText } : {},
        dynamicCodexEntries: L,
        ...C.staticWorldbookEntries ? { staticWorldbookEntries: C.staticWorldbookEntries } : {},
        activeSummaries: k,
        pendingFacts: ((ae = _.compatibleDraft) == null ? void 0 : ae.pendingFacts) ?? [],
        logicalClock: qp(_.logicalClock) ? _.logicalClock : null,
        dicePool: te,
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
      const _ = $(
        C,
        (C == null ? void 0 : C.meta.turnUid) ?? "",
        (C == null ? void 0 : C.meta.swipeUid) ?? ""
      ), U = f.getOrderedActiveModuleIds(v()), w = S(_.namespaces, _.logicalClock), q = [];
      for (const L of U) {
        const k = m.get(L);
        if (!(!k || !k.buildDeclarativePanel) && Object.prototype.hasOwnProperty.call(_.namespaces, L))
          try {
            const te = _e(He(_.namespaces[L])), ee = k.buildDeclarativePanel(te, w);
            if (ee !== null && wt(ee).ok) {
              const ae = _e(He(ee));
              q.push({
                spec: ae,
                order: ee.order ?? k.manifest.order
              });
            }
          } catch {
          }
      }
      return q.sort((L, k) => L.order !== k.order ? L.order - k.order : L.spec.pluginId < k.spec.pluginId ? -1 : L.spec.pluginId > k.spec.pluginId ? 1 : 0), _e(q.map((L) => L.spec));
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
            circuitStates: p()
          };
      }
      const _ = C.ancestorState ? _e({
        meta: {
          ...C.ancestorState.meta,
          schemaVersions: { ...C.ancestorState.meta.schemaVersions }
        },
        namespaces: He(C.ancestorState.namespaces)
      }) : null, U = (_ == null ? void 0 : _.meta.turnUid) ?? "", w = (_ == null ? void 0 : _.meta.swipeUid) ?? "", q = d.isCompatibleWith(U, w) ? d.getDraft() : null;
      let L = q ? { ...q.logicalClock } : _ != null && _.meta.logicalClock ? { ..._.meta.logicalClock } : { ...Hp };
      const k = [], te = [], ee = C.rawDeltas ?? {}, se = [], ae = {}, J = {}, ie = [...m.values()];
      for (const O of ie) {
        const me = g.get(O.id), pe = O.manifest.criticality === "optional";
        if ((me == null ? void 0 : me.status) === "circuit_open") {
          te.push(O.id), q && Object.prototype.hasOwnProperty.call(q.draftNamespaces, O.id) ? (ae[O.id] = He(q.draftNamespaces[O.id]), J[O.id] = O.schemaVersion) : _ && Object.prototype.hasOwnProperty.call(_.namespaces, O.id) && (ae[O.id] = He(_.namespaces[O.id]), J[O.id] = _.meta.schemaVersions[O.id] ?? O.schemaVersion);
          continue;
        }
        if (!f.isModuleActive(O.id)) {
          q && Object.prototype.hasOwnProperty.call(q.draftNamespaces, O.id) ? (ae[O.id] = He(q.draftNamespaces[O.id]), J[O.id] = O.schemaVersion) : _ && Object.prototype.hasOwnProperty.call(_.namespaces, O.id) && (ae[O.id] = He(_.namespaces[O.id]), J[O.id] = _.meta.schemaVersions[O.id] ?? O.schemaVersion);
          continue;
        }
        const oe = O.resolveBaseState(
          _,
          q == null ? void 0 : q.draftNamespaces
        );
        if (!oe.ok) {
          k.push({
            pluginId: O.id,
            phase: oe.phase,
            message: oe.message
          }), y(O.id, oe.message, C.updatedAtMs), _ && Object.prototype.hasOwnProperty.call(_.namespaces, O.id) && (ae[O.id] = He(_.namespaces[O.id]), J[O.id] = _.meta.schemaVersions[O.id] ?? O.schemaVersion);
          continue;
        }
        const ve = wt(oe.state);
        if (!ve.ok) {
          const Me = `Non-serializable base state at ${ve.path}: ${ve.detail}`;
          k.push({
            pluginId: O.id,
            phase: "serialize",
            message: Me
          }), y(O.id, Me, C.updatedAtMs);
          continue;
        }
        const Ae = _e(He(oe.state)), st = Object.prototype.hasOwnProperty.call(ee, O.id);
        if (O.manifest.extractionMode === "none" && !st) {
          ae[O.id] = Ae, J[O.id] = O.schemaVersion, se.push({
            entry: O,
            frozenBaseState: Ae,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const yt = st ? ee[O.id] : {};
        let it;
        try {
          const Me = O.validateDelta(yt);
          if (!Me.ok) {
            if (k.push({
              pluginId: O.id,
              phase: "validate",
              message: Me.message
            }), pe) {
              y(O.id, Me.message, C.updatedAtMs), ae[O.id] = Ae, J[O.id] = O.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: k,
              skippedCircuitOpenPlugins: te,
              circuitStates: p()
            };
          }
          it = Me.value;
        } catch (Me) {
          const Nt = Ml(Me);
          k.push({
            pluginId: O.id,
            phase: "validate",
            message: Nt
          }), y(O.id, Nt, C.updatedAtMs), ae[O.id] = Ae, J[O.id] = O.schemaVersion;
          continue;
        }
        const Xe = wt(it);
        if (!Xe.ok) {
          const Me = `Non-serializable validated delta at ${Xe.path}: ${Xe.detail}`;
          if (k.push({
            pluginId: O.id,
            phase: "validate",
            message: Me
          }), pe) {
            y(O.id, Me, C.updatedAtMs), ae[O.id] = Ae, J[O.id] = O.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: k,
            skippedCircuitOpenPlugins: te,
            circuitStates: p()
          };
        }
        se.push({
          entry: O,
          frozenBaseState: Ae,
          validatedDelta: _e(He(it)),
          skipReduce: !1
        });
      }
      const ue = /* @__PURE__ */ new Set(), Q = [], X = [], P = {};
      for (const O of se)
        P[O.entry.id] = O.frozenBaseState;
      for (const O of se) {
        if (O.skipReduce) {
          ue.add(O.entry.id);
          continue;
        }
        const me = O.entry.manifest.criticality === "optional";
        try {
          let pe;
          if (O.entry.reduceV2) {
            const ve = M(
              P,
              L,
              C.turnUid,
              C.swipeUid,
              0
            ), Ae = O.entry.reduceV2(
              O.frozenBaseState,
              O.validatedDelta,
              ve
            );
            if (Wx(Ae)) {
              if (Ae.rejected === !0) {
                if (k.push({
                  pluginId: O.entry.id,
                  phase: "reduce",
                  message: Ae.reason
                }), me) {
                  y(O.entry.id, Ae.reason, C.updatedAtMs), ae[O.entry.id] = O.frozenBaseState, J[O.entry.id] = O.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: !1,
                  stageCues: [],
                  pluginErrors: k,
                  skippedCircuitOpenPlugins: te,
                  circuitStates: p()
                };
              }
              if (pe = Ae.nextState, Ae.cues && Ae.cues.length > 0) {
                const st = Rs(Ae.cues);
                st.ok && X.push(...st.cues);
              }
              if (Ae.events && Ae.events.length > 0)
                for (const st of Ae.events)
                  Q.push({
                    sourcePluginId: O.entry.id,
                    hop: 1,
                    input: st
                  });
            } else
              pe = Ae;
          } else
            pe = O.entry.reduce(
              O.frozenBaseState,
              O.validatedDelta,
              i
            );
          const oe = wt(pe);
          if (!oe.ok) {
            const ve = `Non-serializable reduced state at ${oe.path}: ${oe.detail}`;
            k.push({
              pluginId: O.entry.id,
              phase: "serialize",
              message: ve
            }), y(O.entry.id, ve, C.updatedAtMs), ae[O.entry.id] = O.frozenBaseState, J[O.entry.id] = O.entry.schemaVersion;
            continue;
          }
          ae[O.entry.id] = _e(He(pe)), J[O.entry.id] = O.entry.schemaVersion, ue.add(O.entry.id);
        } catch (pe) {
          const oe = Ml(pe);
          k.push({
            pluginId: O.entry.id,
            phase: "reduce",
            message: oe
          }), y(O.entry.id, oe, C.updatedAtMs), ae[O.entry.id] = O.frozenBaseState, J[O.entry.id] = O.entry.schemaVersion;
        }
      }
      if (C.clockTick) {
        const O = {};
        C.clockTick.turnsDelta !== void 0 && (O.turnsDelta = C.clockTick.turnsDelta), C.clockTick.hoursDelta !== void 0 && (O.hoursDelta = C.clockTick.hoursDelta), C.clockTick.minutesDelta !== void 0 && (O.minutesDelta = C.clockTick.minutesDelta), C.clockTick.reason !== void 0 && (O.reason = C.clockTick.reason), Q.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: Ro,
            payload: O
          }
        });
      }
      if (Q.length > 0) {
        const O = E(
          Q,
          ae,
          L,
          C.turnUid,
          C.swipeUid,
          0,
          C.updatedAtMs,
          0
        );
        if (!O.ok)
          return k.push({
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
            pluginErrors: k,
            skippedCircuitOpenPlugins: te,
            circuitStates: p()
          };
        L = O.logicalClock, X.push(...O.stageCues);
      }
      const fe = Object.keys(ae).sort(), Y = {}, de = {};
      for (const O of fe) {
        Y[O] = ae[O];
        const me = J[O];
        me !== void 0 && (de[O] = me);
      }
      const he = f.getActiveRealm(), be = [...m.keys()].some(
        (O) => !f.isModuleActive(O)
      ), T = f.getOrderedActiveModuleIds(v()), H = qp(L) || (_ == null ? void 0 : _.meta.logicalClock) !== void 0, ne = _e({
        meta: {
          turnUid: C.turnUid,
          swipeUid: C.swipeUid,
          contentFingerprint: yn(C.content),
          status: "committed",
          updatedAtMs: C.updatedAtMs,
          schemaVersions: de,
          ...he !== null ? { activeRealmId: he.realmId } : {},
          ...be || he !== null ? { enabledModuleIds: T } : {},
          ...H ? { logicalClock: L } : {}
        },
        namespaces: Y
      }), re = o.encode(ne);
      if (!re.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: re,
          budgetWarning: re.warning,
          stageCues: [],
          pluginErrors: k,
          skippedCircuitOpenPlugins: te,
          circuitStates: p()
        };
      q !== null && d.consumeIfCompatible(U, w);
      for (const O of se) {
        const me = O.entry.id;
        if (ue.has(me)) {
          if (!O.entry.postCommit) {
            b(me);
            continue;
          }
          try {
            const pe = O.entry.postCommit(
              ne.namespaces,
              i
            ), oe = Rs(pe);
            if (!oe.ok) {
              k.push({
                pluginId: me,
                phase: "postCommit",
                message: oe.message
              }), y(me, oe.message, C.updatedAtMs);
              continue;
            }
            X.push(...oe.cues), b(me);
          } catch (pe) {
            const oe = Ml(pe);
            k.push({
              pluginId: me,
              phase: "postCommit",
              message: oe
            }), y(me, oe, C.updatedAtMs);
          }
        }
      }
      return C.token !== void 0 && c.completeToken(C.token), {
        status: "committed",
        envelope: ne,
        encodeResult: re,
        budgetWarning: re.warning,
        stageCues: _e(X),
        pluginErrors: k,
        skippedCircuitOpenPlugins: te,
        circuitStates: p()
      };
    },
    dispose() {
      d.discard(), c.dispose();
    }
  };
}
function l1(a, i, o, s, c) {
  return {
    chatId: a,
    sendDate: i,
    normalizedContentFingerprint: yn(o),
    envelope: s,
    savedAtMs: c
  };
}
function Jf(a, i, o = rd) {
  const s = Math.max(1, Math.floor(o)), c = a.filter((m) => m.chatId !== i.chatId), d = a.filter((m) => m.chatId === i.chatId).concat(i).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-s);
  return [...c, ...d];
}
function i1(a, i, o = Ff, s = rd) {
  const c = Jf(a, i, s), f = Math.max(1, Math.floor(o));
  return [...c].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-f);
}
function o1(a, i) {
  return a === null ? !0 : a.meta.updatedAtMs < i.meta.updatedAtMs;
}
function r1(a, i, o, s) {
  if (a.chatId !== i)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: a
    };
  const f = (s ?? Ws()).decode(a.envelope);
  if (f === null || f.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: a
    };
  let d = -1, m = -1, g = "active", v = null;
  for (const p of o) {
    if (p.role !== "assistant")
      continue;
    const y = p.swipes && p.activeSwipeIndex >= 0 && p.activeSwipeIndex < p.swipes.length ? p.swipes[p.activeSwipeIndex] : void 0, b = (y == null ? void 0 : y.sendDate) ?? p.sendDate, S = (y == null ? void 0 : y.content) ?? p.content, M = yn(S);
    if (b === a.sendDate && M === a.normalizedContentFingerprint) {
      d = p.messageIndex, m = p.activeSwipeIndex, g = "active", v = y ? y.existingEnvelope : p.existingEnvelope;
      break;
    }
    if (p.swipes && p.swipes.length > 0) {
      for (let E = 0; E < p.swipes.length; E++) {
        if (E === p.activeSwipeIndex)
          continue;
        const $ = p.swipes[E];
        if (!$)
          continue;
        const W = $.sendDate ?? p.sendDate, C = yn($.content);
        if (W === a.sendDate && C === a.normalizedContentFingerprint) {
          d = p.messageIndex, m = E, g = "swipe_scan", v = $.existingEnvelope;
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
  } : o1(v, f) ? {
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
function s1(a, i, o, s) {
  const c = Ws(), f = [], d = /* @__PURE__ */ new Map();
  for (const m of a) {
    const g = r1(m, i, o, c);
    if (g.action === "discard") {
      f.push(g);
      continue;
    }
    const v = `${g.messageIndex}:${g.matchedSwipeIndex}`, p = d.get(v);
    p ? g.entry.envelope.meta.updatedAtMs > p.entry.envelope.meta.updatedAtMs ? (f.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: p.entry
    }), d.set(v, g)) : f.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: g.entry
    }) : d.set(v, g);
  }
  return {
    recoveries: [...d.values()],
    discards: f
  };
}
const u1 = _e({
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
    lockedSwipeDebounceMs: Js
  }
}), c1 = _e({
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
}), f1 = _e({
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
}), d1 = _e({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), m1 = _e({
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
  promptStoreKey: Fs,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), g1 = _e({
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
  probeA: u1,
  probeB: c1,
  probeC: f1,
  probeD: d1,
  probeE: m1,
  probeF: g1
});
const Wf = 200, h1 = 2e3, p1 = 4e3;
function Ea(a, i, o = p1) {
  const s = a[i];
  if (typeof s != "string") return "";
  const c = s.trim();
  return c.length <= o ? c : c.slice(0, o);
}
function ed(a, i, o) {
  if (!Array.isArray(a)) return [];
  const s = [];
  for (const c of a) {
    if (s.length >= i) break;
    if (typeof c == "string") {
      const f = c.trim();
      f.length > 0 && s.push(f.length <= o ? f : f.slice(0, o));
    }
  }
  return s;
}
function jv(a) {
  if (typeof a == "string") {
    const i = a.trim();
    if (!i)
      return { ok: !1, reason: "Empty JSON input" };
    try {
      return { ok: !0, value: JSON.parse(i) };
    } catch (o) {
      return { ok: !1, reason: `JSON parse failed: ${o instanceof Error ? o.message : "Invalid JSON"}` };
    }
  }
  return typeof a == "object" && a !== null ? { ok: !0, value: a } : { ok: !1, reason: "Input must be a JSON string or object" };
}
function zv(a, i) {
  let o = [];
  if (Array.isArray(a))
    o = a;
  else if (et(a))
    o = Object.values(a);
  else
    return [];
  const s = [];
  for (let c = 0; c < o.length; c++) {
    if (s.length >= Wf) {
      i.push(`Worldbook entries capped at ${Wf}`);
      break;
    }
    const f = o[c];
    if (!et(f)) continue;
    const d = Ea(f, "content", h1);
    if (!d) continue;
    const m = Array.isArray(f.keys) ? ed(f.keys, 32, 64) : ed(f.key, 32, 64), g = Ea(f, "comment", 128) || Ea(f, "name", 128) || `entry_${c}`, v = f.uid ?? f.id, p = typeof v == "string" || typeof v == "number" ? String(v) : `wb_${Vo(`${g}:${d}`).slice(0, 8)}`, y = typeof f.enabled == "boolean" ? f.enabled : typeof f.disable == "boolean" ? !f.disable : !0, b = !!f.constant, S = f.order ?? f.insertion_order, M = typeof S == "number" && Number.isFinite(S) ? Math.floor(S) : c;
    s.push({
      uid: p,
      keys: m,
      comment: g,
      content: d,
      enabled: y,
      constant: b,
      order: M
    });
  }
  return s.sort((c, f) => c.order - f.order), s;
}
function v1(a) {
  const i = jv(a);
  if (!i.ok) return i;
  if (!et(i.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const o = i.value, s = [];
  let c = "legacy_v1", f = o;
  o.spec === "chara_card_v3" && et(o.data) ? (c = "chara_card_v3", f = o.data) : (o.spec === "chara_card_v2" && et(o.data) || et(o.data) && typeof o.data.name == "string") && (c = "chara_card_v2", f = o.data);
  const d = Ea(f, "name", 128);
  if (!d)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = Ea(f, "description"), g = Ea(f, "personality"), v = Ea(f, "scenario"), p = Ea(f, "first_mes"), y = ed(f.tags, 32, 48);
  let b = [];
  et(f.character_book) && (b = zv(f.character_book.entries, s));
  const S = `char_${Vo(`${c}:${d}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: _e({
      spec: c,
      characterId: S,
      name: d,
      description: m,
      personality: g,
      scenario: v,
      firstMessage: p,
      tags: y,
      embeddedLoreEntries: b
    }),
    warnings: s
  };
}
function y1(a) {
  const i = jv(a);
  if (!i.ok) return i;
  const o = [];
  let s = "Imported Worldbook", c = null;
  if (Array.isArray(i.value))
    c = i.value;
  else if (et(i.value)) {
    const g = Ea(i.value, "name", 128);
    g && (s = g), c = i.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const f = zv(c, o);
  if (f.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const d = f.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Vo(`${s}:${d}`)}`;
  return {
    ok: !0,
    data: _e({
      worldId: m,
      name: s,
      entries: f
    }),
    warnings: o
  };
}
function b1(a) {
  var g, v, p, y, b, S, M, E;
  const i = [], o = /* @__PURE__ */ new Set(), s = ($) => {
    if ($)
      for (const W of $)
        W.enabled && (o.has(W.uid) || (o.add(W.uid), i.push(W)));
  };
  s((g = a.worldbook) == null ? void 0 : g.entries), s((v = a.card) == null ? void 0 : v.embeddedLoreEntries), i.sort(($, W) => $.order - W.order);
  const c = i.slice(0, Wf).map(($) => `${$.keys.length > 0 ? `[${$.keys.join(", ")}] ` : ""}${$.comment}: ${$.content}`), f = a.worldIdOverride ?? ((p = a.worldbook) == null ? void 0 : p.worldId) ?? (a.card ? `world_from_${a.card.characterId}` : "world_default"), d = a.characterIdOverride ?? ((y = a.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((b = a.card) == null ? void 0 : b.spec) ?? "worldbook_only",
    characterName: ((S = a.card) == null ? void 0 : S.name) ?? "",
    worldbookName: ((M = a.worldbook) == null ? void 0 : M.name) ?? "",
    scenario: ((E = a.card) == null ? void 0 : E.scenario) ?? "",
    tags: a.card ? [...a.card.tags] : [],
    activeLoreCount: c.length
  };
  return _e({
    worldId: f,
    characterId: d,
    loreEntries: c,
    metadata: m
  });
}
const x1 = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function $v(a) {
  return x1;
}
let $f;
// @__NO_SIDE_EFFECTS__
function S1(a) {
  return $f == null ? void 0 : $f.get(a);
}
let Uf;
// @__NO_SIDE_EFFECTS__
function E1(a) {
  return Uf == null ? void 0 : Uf.get(a);
}
let Lf;
// @__NO_SIDE_EFFECTS__
function _1(a, i) {
  var o;
  return (o = Lf == null ? void 0 : Lf.get(a)) == null ? void 0 : o.get(i);
}
// @__NO_SIDE_EFFECTS__
function C1(a) {
  var o, s;
  const i = typeof a;
  return i === "string" ? `"${a}"` : i === "number" || i === "bigint" || i === "boolean" ? `${a}` : i === "object" || i === "function" ? (a && ((s = (o = Object.getPrototypeOf(a)) == null ? void 0 : o.constructor) == null ? void 0 : s.name)) ?? "null" : i;
}
function wi(a, i, o, s, c) {
  const f = c && "input" in c ? c.input : o.value, d = (c == null ? void 0 : c.expected) ?? a.expects ?? null, m = (c == null ? void 0 : c.received) ?? /* @__PURE__ */ C1(f), g = {
    kind: a.kind,
    type: a.type,
    input: f,
    expected: d,
    received: m,
    message: `Invalid ${i}: ${d ? `Expected ${d} but r` : "R"}eceived ${m}`,
    requirement: a.requirement,
    path: c == null ? void 0 : c.path,
    issues: c == null ? void 0 : c.issues,
    lang: s.lang,
    abortEarly: s.abortEarly,
    abortPipeEarly: s.abortPipeEarly
  }, v = a.kind === "schema", p = (c == null ? void 0 : c.message) ?? a.message ?? /* @__PURE__ */ _1(a.reference, g.lang) ?? (v ? /* @__PURE__ */ E1(g.lang) : null) ?? s.message ?? /* @__PURE__ */ S1(g.lang);
  p !== void 0 && (g.message = typeof p == "function" ? p(g) : p), v && (o.typed = !1), o.issues ? o.issues.push(g) : o.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function A1(a, i) {
  return Object.prototype.hasOwnProperty.call(a, i) && i !== "__proto__" && i !== "prototype" && i !== "constructor";
}
function Wo(a) {
  return a["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (i) => a["~run"]({ value: i }, /* @__PURE__ */ $v())
  }, a;
}
// @__NO_SIDE_EFFECTS__
function Uv(a, i) {
  return {
    kind: "validation",
    type: "max_length",
    reference: Uv,
    async: !1,
    expects: `<=${a}`,
    requirement: a,
    message: i,
    "~run"(o, s) {
      return o.typed && o.value.length > this.requirement && wi(this, "length", o, s, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Lv(a, i) {
  return {
    kind: "validation",
    type: "min_length",
    reference: Lv,
    async: !1,
    expects: `>=${a}`,
    requirement: a,
    message: i,
    "~run"(o, s) {
      return o.typed && o.value.length < this.requirement && wi(this, "length", o, s, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function T1(a, i, o) {
  return typeof a.fallback == "function" ? a.fallback(i, o) : a.fallback;
}
// @__NO_SIDE_EFFECTS__
function N1(a, i, o) {
  return typeof a.default == "function" ? a.default(i, o) : a.default;
}
// @__NO_SIDE_EFFECTS__
function Bv(a, i) {
  return Wo({
    kind: "schema",
    type: "object",
    reference: Bv,
    expects: "Object",
    async: !1,
    entries: a,
    message: i,
    "~run"(o, s) {
      var f;
      const c = o.value;
      if (c && typeof c == "object") {
        o.typed = !0, o.value = {};
        for (const d in this.entries) {
          const m = this.entries[d], g = d in c;
          if (g || (m.type === "exact_optional" || m.type === "optional" || m.type === "nullish") && m.default !== void 0) {
            const v = g ? c[d] : /* @__PURE__ */ N1(m), p = m["~run"]({ value: v }, s);
            if (p.issues) {
              const y = {
                type: "object",
                origin: "value",
                input: c,
                key: d,
                value: v
              };
              for (const b of p.issues)
                b.path ? b.path.unshift(y) : b.path = [y], (f = o.issues) == null || f.push(b);
              if (o.issues || (o.issues = p.issues), s.abortEarly) {
                o.typed = !1;
                break;
              }
            }
            p.typed || (o.typed = !1), o.value[d] = p.value;
          } else if (m.fallback !== void 0) o.value[d] = /* @__PURE__ */ T1(m);
          else if (m.type !== "exact_optional" && m.type !== "optional" && m.type !== "nullish" && (wi(this, "key", o, s, {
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
      } else wi(this, "type", o, s);
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Hv(a, i, o) {
  return Wo({
    kind: "schema",
    type: "record",
    reference: Hv,
    expects: "Object",
    async: !1,
    key: a,
    value: i,
    message: o,
    "~run"(s, c) {
      var d, m;
      const f = s.value;
      if (f && typeof f == "object") {
        s.typed = !0, s.value = {};
        for (const g in f) if (/* @__PURE__ */ A1(f, g)) {
          const v = f[g], p = this.key["~run"]({ value: g }, c);
          if (p.issues) {
            const b = {
              type: "object",
              origin: "key",
              input: f,
              key: g,
              value: v
            };
            for (const S of p.issues)
              S.path = [b], (d = s.issues) == null || d.push(S);
            if (s.issues || (s.issues = p.issues), c.abortEarly) {
              s.typed = !1;
              break;
            }
          }
          const y = this.value["~run"]({ value: v }, c);
          if (y.issues) {
            const b = {
              type: "object",
              origin: "value",
              input: f,
              key: g,
              value: v
            };
            for (const S of y.issues)
              S.path ? S.path.unshift(b) : S.path = [b], (m = s.issues) == null || m.push(S);
            if (s.issues || (s.issues = y.issues), c.abortEarly) {
              s.typed = !1;
              break;
            }
          }
          (!p.typed || !y.typed) && (s.typed = !1), p.typed && (s.value[p.value] = y.value);
        }
      } else wi(this, "type", s, c);
      return s;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function qv(a) {
  return Wo({
    kind: "schema",
    type: "string",
    reference: qv,
    expects: "string",
    async: !1,
    message: a,
    "~run"(i, o) {
      return typeof i.value == "string" ? i.typed = !0 : wi(this, "type", i, o), i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Iv() {
  return Wo({
    kind: "schema",
    type: "unknown",
    reference: Iv,
    expects: "unknown",
    async: !1,
    "~run"(a) {
      return a.typed = !0, a;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function M1(...a) {
  return Wo({
    ...a[0],
    pipe: a,
    "~run"(i, o) {
      for (const s of a) if (s.kind !== "metadata") {
        if (i.issues && (s.kind === "schema" || s.kind === "transformation")) {
          i.typed = !1;
          break;
        }
        (!i.issues || !o.abortEarly && !o.abortPipeEarly) && (i = s["~run"](i, o));
      }
      return i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function k1(a, i, o) {
  const s = a["~run"]({ value: i }, /* @__PURE__ */ $v());
  return {
    typed: s.typed,
    success: !s.issues,
    output: s.value,
    issues: s.issues
  };
}
const js = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;
function D1(a) {
  js.lastIndex = 0;
  let i = null, o = js.exec(a);
  for (; o !== null; )
    i = o[1] ?? "", o = js.exec(a);
  return js.lastIndex = 0, i === null ? { found: !1, block: "" } : { found: !0, block: i.trim() };
}
function Nl(a) {
  const i = a.trim();
  if (i.length < 2) return null;
  const o = i[0];
  return o !== "'" && o !== '"' || i[i.length - 1] !== o ? null : i.slice(1, -1);
}
function O1(a) {
  const i = [];
  let o = "", s = null, c = 0;
  for (let f = 0; f < a.length; f++) {
    const d = a[f] ?? "";
    if (s !== null) {
      o += d, d === "\\" && f + 1 < a.length ? (f++, o += a[f] ?? "") : d === s && (s = null);
      continue;
    }
    if (d === "'" || d === '"') {
      s = d, o += d;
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
function w1(a) {
  const i = [], o = /_\.(set|add|unset|dmg|heal|rest|lore)\s*\(/g;
  let s = 0;
  for (; s < a.length; ) {
    o.lastIndex = s;
    const c = o.exec(a);
    if (!c) break;
    const f = c[1] ?? "", d = o.lastIndex;
    let m = d, g = 1, v = null;
    for (; m < a.length && g > 0; ) {
      const p = a[m] ?? "";
      if (v !== null) {
        if (p === "\\" && m + 1 < a.length) {
          m += 2;
          continue;
        }
        p === v && (v = null);
      } else p === "'" || p === '"' ? v = p : p === "(" ? g++ : p === ")" && g--;
      m++;
    }
    if (g === 0)
      i.push({ method: f, argStr: a.slice(d, m - 1) }), s = m;
    else
      break;
  }
  return i;
}
function R1(a) {
  const { found: i, block: o } = D1(a);
  if (!i)
    return { found: !1, rawBlock: "", calls: [] };
  if (o.length === 0)
    return { found: !0, rawBlock: "", calls: [] };
  const s = [];
  for (const { method: c, argStr: f } of w1(o)) {
    const d = O1(f);
    if (c === "set" && d.length >= 2) {
      const m = Nl(d[0] ?? ""), g = (d[1] ?? "").trim();
      if (m)
        if (g === "{}")
          s.push({ method: "set", path: m, value: {} });
        else {
          const v = Nl(g);
          if (v !== null)
            s.push({ method: "set", path: m, value: v });
          else {
            const p = Number(g);
            Number.isFinite(p) && s.push({ method: "set", path: m, value: p });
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
  return { found: !0, rawBlock: o, calls: s };
}
function j1(a) {
  const i = R1(a);
  if (!i.found)
    return { found: !1, rawBlock: "", deltas: {} };
  const o = {}, s = {}, c = {}, f = {}, d = [], m = {}, g = {}, v = {}, p = {};
  for (const b of i.calls) {
    if (b.method === "dmg") {
      const M = typeof m.damage == "number" ? m.damage : 0;
      m.damage = M + b.amount, b.bypassShield && (m.bypassShield = !0);
      continue;
    }
    if (b.method === "heal") {
      const M = typeof m.heal == "number" ? m.heal : 0;
      m.heal = M + b.amount;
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
      S === "环境.时间" && typeof b.value == "string" ? s.time = b.value : S === "环境.地点" && typeof b.value == "string" ? (s.location = b.value, p.location = b.value) : S === "环境.当前目标" && typeof b.value == "string" ? s.currentGoal = b.value : S === "主角.金钱" && typeof b.value == "number" ? o.goldSet = Math.max(0, Math.floor(b.value)) : S === "主角.当前武器" && typeof b.value == "string" ? g.equipWeapon = b.value : S === "主角.当前防具" && typeof b.value == "string" ? g.equipArmor = b.value : S.startsWith("状态Buff.") && typeof b.value == "string" ? c[S.slice(7)] = b.value : S.startsWith("技能.") && typeof b.value == "string" ? f[S.slice(3)] = b.value : S === "战斗" && typeof b.value == "object" && (m.encounter = { clear: !0 });
    else if (b.method === "add") {
      if (S === "主角.金钱") {
        const M = typeof o.goldDelta == "number" ? o.goldDelta : 0;
        o.goldDelta = M + b.delta;
      } else if (S.startsWith("道具.")) {
        const M = S.slice(3);
        v[M] = (v[M] ?? 0) + b.delta;
      }
    } else b.method === "unset" && (S.startsWith("状态Buff.") ? c[S.slice(7)] = null : S.startsWith("技能.") && (f[S.slice(3)] = null));
  }
  Object.keys(s).length > 0 && (o.env = s), Object.keys(c).length > 0 && (o.buffsSet = c), Object.keys(f).length > 0 && (o.skillsSet = f), d.length > 0 && (o.loreAdd = d), Object.keys(v).length > 0 && (g.itemsDelta = v);
  const y = {};
  return Object.keys(o).length > 0 && (y["mvu-base"] = o), Object.keys(m).length > 0 && (y["d20-combat"] = m), Object.keys(g).length > 0 && (y["items-economy"] = g), Object.keys(p).length > 0 && (y.atlas = p), { found: !0, rawBlock: i.rawBlock, deltas: y };
}
function z1(a) {
  let i = a.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const o = /<\/think>/gi;
  let s = -1;
  for (let f = o.exec(i); f !== null; f = o.exec(i))
    s = f.index + f[0].length;
  s >= 0 && (i = i.slice(s));
  const c = i.search(/<think\b[^>]*>/i);
  return c >= 0 && (i = i.slice(0, c)), i.trim();
}
function $1(a) {
  var s;
  const i = [], o = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let c = o.exec(a); c !== null; c = o.exec(a)) {
    const f = (s = c[1]) == null ? void 0 : s.trim();
    f && f.length > 0 && i.push(f);
  }
  return i;
}
function U1(a) {
  const i = [];
  let o = !1, s = !1, c = 0, f = -1;
  for (let d = 0; d < a.length; d++) {
    const m = a.charAt(d);
    if (o) {
      s ? s = !1 : m === "\\" ? s = !0 : m === '"' && (o = !1);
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
    m === "}" && c > 0 && (c--, c === 0 && f >= 0 && (i.push(a.slice(f, d + 1)), f = -1));
  }
  return i;
}
const L1 = /* @__PURE__ */ Bv({
  deltas: /* @__PURE__ */ Hv(
    /* @__PURE__ */ M1(/* @__PURE__ */ qv(), /* @__PURE__ */ Lv(1), /* @__PURE__ */ Uv(64)),
    /* @__PURE__ */ Iv()
  )
});
function B1(a) {
  const i = /* @__PURE__ */ k1(L1, a);
  return i.success ? { ok: !0, data: i.output } : { ok: !1, reason: i.issues.map((s) => s.message).join("; ") || "Invalid sub-API envelope" };
}
function Vp(a, i) {
  var d;
  let o;
  try {
    o = JSON.parse(a);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const s = B1(o);
  if (!s.ok)
    return { ok: !1, code: "ENVELOPE_INVALID", reason: s.reason };
  const c = {}, f = [];
  for (const [m, g] of Object.entries(s.data.deltas)) {
    const v = i.get(m);
    if (!v)
      continue;
    const p = v.extractionSpec.validate(g);
    if (!p.ok) {
      if (((d = v.manifest) == null ? void 0 : d.criticality) === "optional") {
        f.push({
          pluginId: m,
          reason: `Optional plugin '${m}' delta invalid: ${p.reason}`
        });
        continue;
      }
      return {
        ok: !1,
        code: "PLUGIN_SCHEMA_INVALID",
        reason: `Plugin '${m}' delta invalid: ${p.reason}`
      };
    }
    c[m] = p.value;
  }
  return { ok: !0, deltas: c, optionalPluginErrors: f };
}
function H1(a, i) {
  var b;
  const o = z1(a);
  if (o.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: o,
      candidateCount: 0
    };
  const s = /* @__PURE__ */ new Map();
  for (const S of i)
    s.set(S.id, S);
  let c = 0;
  const f = (S, M) => {
    let E = null;
    for (let $ = S.length - 1; $ >= 0; $--) {
      const W = S[$];
      if (!W) continue;
      c++;
      const C = Vp(W, s);
      if (C.ok)
        return {
          hit: {
            ok: !0,
            stage: M,
            matchedSlice: W,
            deltas: C.deltas,
            candidateCount: c,
            optionalPluginErrors: C.optionalPluginErrors
          }
        };
      (!E || C.code === "PLUGIN_SCHEMA_INVALID") && (E = { code: C.code, reason: C.reason });
    }
    return { hit: null, error: E };
  }, d = $1(o), m = f(d, "fence");
  if (m.hit)
    return m.hit;
  const g = U1(o), v = f(g, "balanced_brace");
  if (v.hit)
    return v.hit;
  const p = j1(o);
  if (p.found) {
    c++;
    const S = JSON.stringify({ deltas: p.deltas }), M = Vp(S, s);
    return M.ok ? {
      ok: !0,
      stage: "update_variable_dsl",
      matchedSlice: p.rawBlock,
      deltas: M.deltas,
      candidateCount: c,
      optionalPluginErrors: M.optionalPluginErrors
    } : {
      ok: !1,
      code: M.code,
      reason: M.reason,
      strippedText: o,
      candidateCount: c
    };
  }
  if (c === 0)
    return {
      ok: !1,
      code: "NO_JSON_CANDIDATE",
      reason: "No fenced JSON block or balanced {...} object found in sub-API reply",
      strippedText: o,
      candidateCount: 0
    };
  const y = ((b = m.error) == null ? void 0 : b.code) === "PLUGIN_SCHEMA_INVALID" ? m.error : v.error ?? m.error;
  return {
    ok: !1,
    code: y ? y.code : "ENVELOPE_INVALID",
    reason: y ? y.reason : "All JSON candidates failed validation",
    strippedText: o,
    candidateCount: c
  };
}
const q1 = 2e3, I1 = 4e3;
function Vv(a) {
  var s, c;
  const i = [], o = [];
  for (const f of a) {
    const d = f.enabled !== !1 && ((s = f.manifest) == null ? void 0 : s.defaultEnabled) !== !1 ? !0 : f.enabled === !0, m = ((c = f.manifest) == null ? void 0 : c.extractionMode) === "none";
    if (!d || m) {
      o.push(f.id);
      continue;
    }
    i.push(f);
  }
  return i.sort((f, d) => {
    var v, p;
    const m = typeof ((v = f.manifest) == null ? void 0 : v.order) == "number" && Number.isFinite(f.manifest.order) ? Math.floor(f.manifest.order) : 100, g = typeof ((p = d.manifest) == null ? void 0 : p.order) == "number" && Number.isFinite(d.manifest.order) ? Math.floor(d.manifest.order) : 100;
    return m !== g ? m - g : f.id < d.id ? -1 : f.id > d.id ? 1 : 0;
  }), { extractable: i, skippedIds: o };
}
function Gp(a, i, o) {
  const s = a.trim();
  if (s.length <= i)
    return { value: s, truncated: !1 };
  const c = "...[truncated]...", f = Math.max(0, i - c.length);
  return f === 0 ? { value: s.slice(0, i), truncated: !0 } : o ? {
    value: `${c}${s.slice(s.length - f)}`,
    truncated: !0
  } : {
    value: `${s.slice(0, f)}${c}`,
    truncated: !0
  };
}
function zs(a, i) {
  if (!a || a.length === 0)
    return [];
  const o = [];
  for (const s of a)
    if (s.enabled && s.slot === i) {
      const c = s.content.trim();
      c.length > 0 && o.push(c);
    }
  return o;
}
function $s(a, i, o, s) {
  if (!a || a.length === 0)
    return { texts: [], hasCharter: !1 };
  const c = [];
  for (const f of a)
    for (const d of f.sections) {
      if (d.target !== "sub_api" || (d.slot ?? "slot1_head") !== s || d.linkedPluginId && !o.has(d.linkedPluginId))
        continue;
      const g = kv(d, i);
      if (!g.enabled) continue;
      const v = g.content.trim();
      v && c.push({
        order: d.order,
        id: d.id,
        content: v,
        isCharter: d.role === "charter"
      });
    }
  return c.sort((f, d) => f.order !== d.order ? f.order - d.order : f.id < d.id ? -1 : f.id > d.id ? 1 : 0), {
    texts: c.map((f) => f.content),
    hasCharter: c.some((f) => f.isCharter)
  };
}
function V1(a) {
  var se, ae, J, ie, ue, Q, X;
  const i = Math.max(128, a.maxAncestorSummaryChars ?? q1), o = Math.max(256, a.maxStoryChars ?? I1), s = Gp(a.ancestorSummary, i, !1), c = Gp(a.latestStory, o, !0), { extractable: f, skippedIds: d } = Vv(a.plugins), m = f.map((P) => P.id), g = new Set(m), v = f.map((P) => {
    var he;
    const fe = Object.entries(P.extractionSpec.collectionCaps).map(([be, T]) => `${be}<=${T}`).join(", "), Y = fe.length > 0 ? ` [caps: ${fe}]` : "", de = ((he = P.manifest) == null ? void 0 : he.criticality) === "optional" ? " (optional)" : "";
    return `- "${P.id}"${de}: ${P.extractionSpec.promptHint}${Y}`;
  }), p = $s(a.promptPacks, a.promptOverrides, g, "slot1_head"), y = $s(a.promptPacks, a.promptOverrides, g, "slot2_after_dsl"), b = $s(a.promptPacks, a.promptOverrides, g, "slot3_before_scene"), S = $s(a.promptPacks, a.promptOverrides, g, "slot4_tail"), M = [];
  M.push(...zs(a.customPrompts, "slot1_head"));
  const E = ((se = a.charterPrompt) == null ? void 0 : se.trim()) ?? "";
  E.length > 0 && M.push(E), M.push(...p.texts), E.length === 0 && !p.hasCharter ? M.push(
    [
      "You are a deterministic RPG state extractor.",
      'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
      "Do not include prose, explanations, or markdown outside the JSON object.",
      "Only emit finite numbers within declared bounds and respect collection caps.",
      "Active plugin extraction specs:",
      ...v
    ].join(`
`)
  ) : v.length > 0 && M.push(["Active plugin extraction specs:", ...v].join(`
`));
  const $ = ((ae = a.anomalyPatchPrompt) == null ? void 0 : ae.trim()) ?? "";
  $.length > 0 && M.push($), M.push(...y.texts);
  const W = ((J = a.extraNote) == null ? void 0 : J.trim()) ?? "";
  W.length > 0 && M.push(`<user_custom_compiler_note>
${W}
</user_custom_compiler_note>`), M.push(...zs(a.customPrompts, "slot2_after_dsl"));
  const C = M.join(`

`), _ = [];
  _.push(...b.texts), _.push(...zs(a.customPrompts, "slot3_before_scene"));
  const U = [
    "[ANCESTOR_STATE_SUMMARY]",
    s.value || "(initial state)"
  ], w = ((ie = a.userInput) == null ? void 0 : ie.trim()) ?? "";
  w.length > 0 && U.push("", "[USER_INPUT]", w), U.push("", "[LATEST_STORY_FLOOR]", c.value || "(empty story)"), _.push(U.join(`
`));
  const q = ((ue = a.overrideHint) == null ? void 0 : ue.trim()) ?? "";
  q.length > 0 && _.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${q}
</override_hint>`
  ), _.push(...S.texts);
  const L = ((Q = a.tailLockPrompt) == null ? void 0 : Q.trim()) ?? "";
  L.length > 0 && _.push(L), _.push(...zs(a.customPrompts, "slot4_tail"));
  const k = ((X = a.repairFeedback) == null ? void 0 : X.trim()) ?? "";
  k.length > 0 && _.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${k}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。
</syntax_repair_feedback>`
  );
  const te = _.join(`

`), ee = el(C) + el(te);
  return {
    systemPrompt: C,
    userPrompt: te,
    estimatedBytes: ee,
    activePluginIds: m,
    skippedPluginIds: d,
    storyTruncated: c.truncated,
    summaryTruncated: s.truncated,
    hasOverrideHint: q.length > 0,
    hasRepairFeedback: k.length > 0
  };
}
const G1 = 20, Y1 = 600;
function X1(a, i = Y1) {
  return a.length <= i ? a : `${a.slice(0, i)}...(truncated ${a.length - i} chars)`;
}
function Gv(a = G1) {
  const i = Math.max(1, a), o = [];
  let s = 0;
  return {
    record(c) {
      s++;
      const f = {
        ...c,
        id: `diag_${s}`,
        rawReplyPreview: X1(c.rawReplyPreview)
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
const P1 = 35e3, Q1 = 2, K1 = 300;
function Z1(a) {
  if (typeof a != "object" || a === null) return null;
  if ("status" in a) {
    const i = a.status;
    if (typeof i == "number" && Number.isFinite(i))
      return i;
  }
  return null;
}
function F1(a) {
  const i = a instanceof Error ? a.message : typeof a == "string" ? a : "Unknown sub-API error", o = i.toLowerCase(), s = Z1(a);
  return a instanceof Error && a.name === "AbortError" || o.includes("abort") ? { kind: "aborted", retryable: !1, message: i } : s === 429 || o.includes("429") || o.includes("rate limit") || o.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: i } : s !== null && s >= 500 && s <= 599 || o.includes("network") || o.includes("fetch") || o.includes("econnreset") || o.includes("econnrefused") || o.includes("socket") || o.includes("temporarily unavailable") || o.includes("502") || o.includes("503") || o.includes("504") ? { kind: "network", retryable: !0, message: i } : { kind: "unknown", retryable: !1, message: i };
}
function J1(a, i, o) {
  return o.aborted ? Promise.resolve(!1) : new Promise((s) => {
    let c = !1;
    const f = () => {
      c || (c = !0, a.clearTimeout(d), o.removeEventListener("abort", f), s(!1));
    }, d = a.setTimeout(() => {
      c || (c = !0, o.removeEventListener("abort", f), s(!0));
    }, i);
    o.addEventListener("abort", f);
  });
}
function W1(a) {
  const { scheduler: i } = a, o = a.createAbortController ?? od, s = a.timeoutMs ?? P1, c = a.debounceMs ?? Js, f = Math.max(0, a.maxRetries ?? Q1), d = Math.max(10, a.retryBaseDelayMs ?? K1), m = Math.max(0, Math.min(2, a.maxRepairAttempts ?? 0)), g = a.diagnostics ?? Gv(), v = a.validateToken;
  let p = !1, y = null, b = null, S = null;
  function M(_) {
    if (p)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!_)
      return { valid: !0 };
    if (_.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (v) {
      const U = v(_);
      if (!U.valid)
        return {
          valid: !1,
          kind: U.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${U.reason}`
        };
    }
    return { valid: !0 };
  }
  function E(_, U, w, q, L, k) {
    return g.record({
      timestampMs: i.now(),
      ..._.token ? { floorTurnUid: _.token.floorTurnUid, swipeUid: _.token.swipeUid } : {},
      ..._.provider ? { provider: _.provider } : {},
      failureKind: U,
      reason: w,
      rawReplyPreview: q,
      attempts: L,
      elapsedMs: k
    });
  }
  async function $(_, U, w, q) {
    const L = o();
    let k = !1;
    const te = () => {
      L.abort(q.reason ?? "Outer signal aborted");
    };
    q.aborted ? L.abort(q.reason ?? "Outer signal aborted") : q.addEventListener("abort", te);
    let ee = null;
    try {
      const se = new Promise((ie) => {
        ee = i.setTimeout(() => {
          k = !0, L.abort("SUBAPI_TIMEOUT"), ie({ timedOut: !0 });
        }, s);
      }), ae = _({
        systemPrompt: U,
        userPrompt: w,
        signal: L.signal
      }).then((ie) => ({ timedOut: !1, response: ie })), J = await Promise.race([ae, se]);
      return J.timedOut || k ? (ae.catch(() => {
      }), { timedOut: !0 }) : J;
    } finally {
      ee !== null && i.clearTimeout(ee), q.removeEventListener("abort", te);
    }
  }
  async function W(_, U) {
    var P, fe;
    const w = i.now(), { extractable: q } = Vv(_.plugins);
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
    const L = a.requestSubApi;
    if (!L) {
      const Y = "No requestSubApi transport configured", de = E(_, "unknown", Y, "", 0, i.now() - w);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: Y,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - w,
        diagnostic: de
      };
    }
    const k = M(_.token);
    if (!k.valid)
      return {
        ok: !1,
        failureKind: k.kind,
        reason: k.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - w
      };
    if (U != null && U.aborted)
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
    const te = o(), ee = () => te.abort("TOKEN_ABORTED"), se = () => te.abort("SUPERSEDED");
    (P = _.token) == null || P.signal.addEventListener("abort", ee), U == null || U.addEventListener("abort", se);
    const ae = Math.max(
      0,
      Math.min(2, _.maxRepairAttempts ?? m)
    ), J = (Y) => V1({
      ancestorSummary: _.ancestorSummary,
      latestStory: _.latestStory,
      plugins: q,
      ..._.provider ? { provider: _.provider } : {},
      ..._.maxAncestorSummaryChars !== void 0 ? { maxAncestorSummaryChars: _.maxAncestorSummaryChars } : {},
      ..._.maxStoryChars !== void 0 ? { maxStoryChars: _.maxStoryChars } : {},
      ..._.userInput !== void 0 ? { userInput: _.userInput } : {},
      ..._.overrideHint !== void 0 ? { overrideHint: _.overrideHint } : {},
      ..._.charterPrompt !== void 0 ? { charterPrompt: _.charterPrompt } : {},
      ..._.anomalyPatchPrompt !== void 0 ? { anomalyPatchPrompt: _.anomalyPatchPrompt } : {},
      ..._.extraNote !== void 0 ? { extraNote: _.extraNote } : {},
      ..._.tailLockPrompt !== void 0 ? { tailLockPrompt: _.tailLockPrompt } : {},
      ..._.promptPacks ? { promptPacks: _.promptPacks } : {},
      ..._.promptOverrides ? { promptOverrides: _.promptOverrides } : {},
      ..._.customPrompts ? { customPrompts: _.customPrompts } : {},
      ...Y !== void 0 ? { repairFeedback: Y } : {}
    });
    let ie = J(), ue = 0, Q = 0, X = 0;
    try {
      for (; ; ) {
        const Y = M(_.token);
        if (!Y.valid)
          return {
            ok: !1,
            failureKind: Y.kind,
            reason: Y.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ue,
            repairAttemptsUsed: X,
            elapsedMs: i.now() - w
          };
        if (U != null && U.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ue,
            repairAttemptsUsed: X,
            elapsedMs: i.now() - w
          };
        ue++;
        try {
          const de = await $(
            L,
            ie.systemPrompt,
            ie.userPrompt,
            te.signal
          );
          if (de.timedOut) {
            const H = i.now() - w, ne = `Sub-API request timed out after ${s}ms`, re = E(_, "timeout", ne, "", ue, H);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: ne,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: H,
              diagnostic: re
            };
          }
          const he = M(_.token);
          if (!he.valid)
            return {
              ok: !1,
              failureKind: he.kind,
              reason: he.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - w
            };
          if (U != null && U.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - w
            };
          const be = H1(de.response.rawText, q), T = i.now() - w;
          if (!be.ok) {
            if (X < ae) {
              X++, ie = J(be.reason);
              continue;
            }
            const H = E(
              _,
              "schema_invalid",
              be.reason,
              de.response.rawText,
              ue,
              T
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: be.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: T,
              diagnostic: H
            };
          }
          return {
            ok: !0,
            deltas: be.deltas,
            stage: be.stage,
            attempts: ue,
            repairAttemptsUsed: X,
            elapsedMs: T,
            channel: de.response.channel,
            optionalPluginErrors: be.optionalPluginErrors
          };
        } catch (de) {
          const he = M(_.token);
          if (!he.valid)
            return {
              ok: !1,
              failureKind: he.kind,
              reason: he.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - w
            };
          if (U != null && U.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - w
            };
          const be = F1(de);
          if (be.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: be.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - w
            };
          if (be.retryable && Q < f) {
            Q++;
            const re = d * Math.pow(2, Q - 1);
            if (!await J1(i, re, te.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: ue,
                repairAttemptsUsed: X,
                elapsedMs: i.now() - w
              };
            continue;
          }
          const H = i.now() - w, ne = E(
            _,
            be.kind,
            be.message,
            "",
            ue,
            H
          );
          return {
            ok: !1,
            failureKind: be.kind,
            reason: be.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: ue,
            repairAttemptsUsed: X,
            elapsedMs: H,
            diagnostic: ne
          };
        }
      }
    } finally {
      (fe = _.token) == null || fe.signal.removeEventListener("abort", ee), U == null || U.removeEventListener("abort", se);
    }
  }
  function C(_ = "Cancelled pending debounced sub-API request") {
    if (y !== null && (i.clearTimeout(y), y = null), b) {
      const U = b;
      b = null, U({
        ok: !1,
        failureKind: "token_invalidated",
        reason: _,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      });
    }
    S && (S.abort(_), S = null);
  }
  return {
    executeNow(_) {
      return W(_);
    },
    scheduleDebounced(_) {
      return C("Superseded by newer debounced swipe/request"), p ? Promise.resolve({
        ok: !1,
        failureKind: "aborted",
        reason: "Sub-API orchestrator disposed",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      }) : new Promise((U) => {
        b = U, y = i.setTimeout(() => {
          y = null, b = null;
          const w = o();
          S = w, W(_, w.signal).then((q) => {
            S === w && (S = null), U(q);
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
      p = !0, C("Sub-API orchestrator disposed"), g.clear();
    }
  };
}
const Vs = 40, td = 20, eS = 2;
function nl(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function vt(a, i, o) {
  return typeof a == "number" && Number.isFinite(a) && a >= i && a <= o;
}
function Ca(a, i, o) {
  return typeof a == "string" && a.length >= i && a.length <= o;
}
function nd(a) {
  return a <= -25 ? "hostile" : a >= 70 ? "bonded" : a >= 25 ? "friendly" : "neutral";
}
function Yp(a, i, o, s, c) {
  const f = s > c, d = a <= Math.floor(i * 0.2), m = o <= 0, g = [];
  return f && g.push("ENCUMBERED"), d && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: f, criticalHp: d, exhausted: m, derivedTags: g };
}
function tS(a) {
  if (!Array.isArray(a)) return [];
  const i = [];
  for (const o of a) {
    if (i.length >= Vs) break;
    if (!nl(o) || !Ca(o.id, 1, 64) || !Ca(o.name, 1, 64) || !vt(o.qty, 1, 9999))
      continue;
    const s = o.weight !== void 0 && vt(o.weight, 0, 500) ? o.weight : void 0;
    i.push({
      id: o.id,
      name: o.name,
      qty: Math.floor(o.qty),
      ...s !== void 0 ? { weight: s } : {}
    });
  }
  return i;
}
function nS(a) {
  if (!Array.isArray(a)) return [];
  const i = [];
  for (const o of a) {
    if (i.length >= td) break;
    if (!nl(o) || !Ca(o.actorId, 1, 64) || !Ca(o.name, 1, 64) || !vt(o.affinity, -100, 100))
      continue;
    const s = Math.round(o.affinity);
    i.push({
      actorId: o.actorId,
      name: o.name,
      affinity: s,
      tier: nd(s)
    });
  }
  return i;
}
function aS(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const i = [];
  for (const o of a) {
    if (!nl(o))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!Ca(o.id, 1, 64) || !Ca(o.name, 1, 64))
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
function lS(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const i = [];
  for (const o of a) {
    if (!nl(o))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!Ca(o.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!vt(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    i.push({ id: o.id, qty: Math.floor(o.qty) });
  }
  return { ok: !0, value: i };
}
function iS(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const i = [];
  for (const o of a) {
    if (!nl(o))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!Ca(o.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (o.name !== void 0 && !Ca(o.name, 1, 64))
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
function oS(a) {
  return nl(a) && typeof a.hp == "number" && typeof a.maxHp == "number" && typeof a.encumbered == "boolean" && typeof a.criticalHp == "boolean" && typeof a.exhausted == "boolean";
}
function rS() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: eS,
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
    migrate(a, i) {
      const o = this.initialState();
      if (!nl(a) || !vt(a.hp, 0, 9999) || !vt(a.maxHp, 1, 9999) || !vt(a.load, 0, 9999) || !vt(a.maxLoad, 1, 9999))
        return o;
      const s = Math.min(a.hp, a.maxHp), c = a.maxHp, f = vt(a.maxMp, 1, 9999) ? a.maxMp : o.maxMp, d = vt(a.mp, 0, f) ? a.mp : Math.min(o.mp, f), m = vt(a.maxStamina, 1, 9999) ? a.maxStamina : o.maxStamina, g = vt(a.stamina, 0, m) ? a.stamina : Math.min(o.stamina, m), v = vt(a.gold, 0, 9999999) ? Math.floor(a.gold) : o.gold, p = a.load, y = a.maxLoad, b = Yp(s, c, g, p, y);
      return {
        hp: s,
        maxHp: c,
        mp: d,
        maxMp: f,
        stamina: g,
        maxStamina: m,
        gold: v,
        load: p,
        maxLoad: y,
        ...b,
        inventory: tS(a.inventory),
        relationships: nS(a.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Vs,
        relationships: td
      },
      validate(a) {
        if (!nl(a))
          return { ok: !1, reason: "Delta must be an object" };
        const i = a.hpDelta, o = a.mpDelta, s = a.staminaDelta, c = a.goldDelta, f = a.loadDelta;
        if (i !== void 0 && !vt(i, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (o !== void 0 && !vt(o, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (s !== void 0 && !vt(s, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (c !== void 0 && !vt(c, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (f !== void 0 && !vt(f, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let d;
        if (a.inventoryAdd !== void 0) {
          const v = aS(a.inventoryAdd);
          if (!v.ok) return v;
          d = v.value;
        }
        let m;
        if (a.inventoryRemove !== void 0) {
          const v = lS(a.inventoryRemove);
          if (!v.ok) return v;
          m = v.value;
        }
        let g;
        if (a.relationshipDeltas !== void 0) {
          const v = iS(a.relationshipDeltas);
          if (!v.ok) return v;
          g = v.value;
        }
        return {
          ok: !0,
          value: {
            ...i !== void 0 ? { hpDelta: i } : {},
            ...o !== void 0 ? { mpDelta: o } : {},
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
    reduce(a, i, o) {
      const s = Math.max(0, Math.min(a.maxHp, a.hp + (i.hpDelta ?? 0))), c = Math.max(0, Math.min(a.maxMp, a.mp + (i.mpDelta ?? 0))), f = Math.max(
        0,
        Math.min(a.maxStamina, a.stamina + (i.staminaDelta ?? 0))
      ), d = Math.max(0, Math.floor(a.gold + (i.goldDelta ?? 0))), m = Math.max(0, a.load + (i.loadDelta ?? 0)), g = /* @__PURE__ */ new Map();
      for (const S of a.inventory)
        g.set(S.id, S);
      if (i.inventoryAdd)
        for (const S of i.inventoryAdd) {
          const M = g.get(S.id);
          M ? g.set(S.id, {
            ...M,
            name: S.name,
            qty: Math.min(9999, M.qty + S.qty),
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          }) : g.size < Vs && g.set(S.id, {
            id: S.id,
            name: S.name,
            qty: S.qty,
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          });
        }
      if (i.inventoryRemove)
        for (const S of i.inventoryRemove) {
          const M = g.get(S.id);
          if (!M) continue;
          const E = M.qty - S.qty;
          E <= 0 ? g.delete(S.id) : g.set(S.id, { ...M, qty: E });
        }
      const v = [...g.values()], p = /* @__PURE__ */ new Map();
      for (const S of a.relationships)
        p.set(S.actorId, S);
      if (i.relationshipDeltas)
        for (const S of i.relationshipDeltas) {
          const M = p.get(S.actorId);
          if (M) {
            const E = Math.max(-100, Math.min(100, Math.round(M.affinity + S.affinityDelta)));
            p.set(S.actorId, {
              actorId: M.actorId,
              name: S.name ?? M.name,
              affinity: E,
              tier: nd(E)
            });
          } else if (p.size < td) {
            const E = Math.max(-100, Math.min(100, Math.round(S.affinityDelta)));
            p.set(S.actorId, {
              actorId: S.actorId,
              name: S.name ?? S.actorId,
              affinity: E,
              tier: nd(E)
            });
          }
        }
      const y = [...p.values()], b = Yp(s, a.maxHp, f, m, a.maxLoad);
      return {
        ...a,
        hp: s,
        mp: c,
        stamina: f,
        gold: d,
        load: m,
        ...b,
        inventory: v,
        relationships: y
      };
    },
    formatSummary(a) {
      const i = a.derivedTags.map((f) => `[${f}]`).join(" "), o = i.length > 0 ? ` ${i}` : "", s = a.inventory.length > 0 ? ` | Bag ${a.inventory.length}/${Vs}` : "", c = a.relationships.length > 0 ? ` | Rel ${a.relationships.map((f) => `${f.name}:${f.affinity}(${f.tier})`).join(",")}` : "";
      return `HP ${a.hp}/${a.maxHp} | MP ${a.mp}/${a.maxMp} | STA ${a.stamina}/${a.maxStamina} | Gold ${a.gold} | Load ${a.load}/${a.maxLoad}${s}${c}${o}`;
    },
    postCommit(a, i) {
      const o = a["core-stats-ref"];
      if (!oS(o))
        return [];
      const s = [];
      return o.criticalHp && s.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { hp: o.hp, maxHp: o.maxHp },
        tone: "critical",
        tags: ["CRITICAL_HP"]
      }), o.encumbered && s.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { load: o.load, maxLoad: o.maxLoad },
        tone: "warning",
        tags: ["ENCUMBERED"]
      }), o.exhausted && s.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { stamina: o.stamina },
        tone: "warning",
        tags: ["EXHAUSTED"]
      }), s;
    }
  };
}
const Yo = "mvu-base", sS = "1.0.0", uS = 1, cS = {
  scope: "global",
  criticality: "critical",
  extractionMode: "subapi",
  toggleable: !1,
  defaultEnabled: !0,
  order: 10,
  displayName: "MVU Base Core",
  description: "Universal Masic v8.1.0 core ruleset: fixed/flat containers, 5-atom collapse, dual-track task clocks, baseline collapse loop, hard tail-tags, and NPC roster/lore."
};
function fS(a, i) {
  const o = [];
  for (const [s, c] of Object.entries(a.roles)) {
    const f = c.hpCurrent !== void 0 && c.hpMax !== void 0 ? ` | HP:${c.hpCurrent}/${c.hpMax}` : "", d = a.loreLog.filter((g) => g.name === s).slice(-3).map((g) => `[${g.time}] ${g.text}`).join("；"), m = [
      `角色 ${s}：${c.camp} | ${c.panel}${f} | 好感:${c.affinity} | 状态:${c.status}`,
      ...d ? [`近期履历：${d}`] : []
    ].join(`
`);
    o.push({
      id: `${Yo}:role:${s}`,
      pluginId: Yo,
      scope: "global",
      keys: [s],
      priority: 40,
      content: m,
      tags: ["role", c.camp]
    });
  }
  return o;
}
const dS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), mS = /* @__PURE__ */ new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]), Xp = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), Yv = /[（(]\s*护盾\s*[）)]/, gS = /[（(]\s*载具\s*[）)]/, Xv = /[（(]\s*战时\s*[）)]/, Pv = /[（(]\s*负面\s*[）)]/, hS = /[（(]\s*永久\s*[）)]/, pS = /[（(]\s*底线\s*[）)]/, vS = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, Qv = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, Kv = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, Zv = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function un(a) {
  return dS.has(a);
}
function ud(a) {
  return hS.test(a);
}
function Fv(a) {
  return Yv.test(a);
}
function Jv(a) {
  return gS.test(a);
}
function yS(a) {
  return !ud(a) && (Yv.test(a) || Xv.test(a));
}
function bS(a) {
  return !ud(a) && (Pv.test(a) || Xv.test(a));
}
function xS(a) {
  return Pv.test(a);
}
function Ys(a) {
  const i = a.replace(pS, "").trim();
  return i.length > 0 ? i : a.trim();
}
function ad(a) {
  return a.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function Wv(a) {
  const i = a.match(Qv);
  if (i && i[2] !== void 0)
    return { value: Number(i[2]), kind: "named" };
  const o = a.match(Kv);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "lead" };
  const s = a.match(Zv);
  return s && s[2] !== void 0 ? { value: Number(s[2]), kind: "unit" } : null;
}
function SS(a, i, o) {
  const s = Math.max(0, Math.floor(o)), c = i.kind === "named" ? Qv : i.kind === "lead" ? Kv : Zv;
  return a.replace(c, (f, d) => `${d}${String(s)}`);
}
function Xs(a) {
  const i = a.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: s, core: m, note: g };
}
function Ln(a, i, o = !1) {
  if (!i)
    return null;
  if (Object.prototype.hasOwnProperty.call(a, i))
    return i;
  const s = Xs(i);
  if (!s.core)
    return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = Xs(f);
    d.core === s.core && (s.quality && d.quality && s.quality !== d.quality || o && s.note && d.note && s.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function ey(a) {
  const i = a.trim();
  if (mS.has(i.toLowerCase()) || vS.test(i))
    return !0;
  if (Fv(i) || Jv(i)) {
    const o = Wv(i);
    if (!o || !Number.isFinite(o.value) || o.value <= 0)
      return !0;
  }
  return !1;
}
function ES(a, i) {
  const o = [
    { kind: "key_value", label: "时间", value: a.env.time },
    { kind: "key_value", label: "地点", value: a.env.location },
    { kind: "key_value", label: "当前目标", value: a.env.currentGoal },
    { kind: "key_value", label: "金钱", value: String(a.gold) }
  ];
  for (const d of Object.values(a.baselineMeters))
    o.push({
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
      widgets: o
    }
  ], c = Object.entries(a.buffs);
  c.length > 0 && s.push({
    id: "buffs",
    title: "状态 Buff",
    widgets: [
      {
        kind: "tag_list",
        tags: c.map(([d, m]) => `${xS(m) ? "⚠ " : ""}${d}: ${m}`)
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
    panelId: `${Yo}-panel`,
    pluginId: Yo,
    title: "基础档案与环境",
    subtitle: a.env.location,
    order: 10,
    badge: `💰${a.gold}`,
    sections: s
  };
}
const _S = [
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
`), CS = [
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
`), eu = 32, tu = 20, nu = 24, au = 32, lu = 8, iu = 20;
function Un(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Jt(a, i, o, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < i || c > o ? { ok: !1, reason: `${s} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function ba(a, i, o) {
  return typeof a != "string" ? { ok: !1, reason: `${o} must be a string` } : a.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: a };
}
function jo(a, i, o) {
  const s = Object.keys(a);
  if (s.length > i)
    return `${o} exceeds max entries (${i})`;
  for (const c of s)
    if (un(c) || c.trim().length === 0 || c.length > 80)
      return `${o} contains invalid or forbidden key '${c}'`;
  return null;
}
function AS(a) {
  if (!Un(a))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let i;
  if (a.env !== void 0) {
    if (!Un(a.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const b of ["time", "location", "currentGoal", "locationNote"])
      if (a.env[b] !== void 0) {
        const S = ba(a.env[b], 160, `env.${b}`);
        if (!S.ok) return S;
        y[b] = S.value;
      }
    i = y;
  }
  let o;
  if (a.protagonistName !== void 0) {
    const y = ba(a.protagonistName, 60, "protagonistName");
    if (!y.ok) return y;
    o = y.value;
  }
  let s;
  if (a.goldDelta !== void 0) {
    const y = Jt(a.goldDelta, -1e6, 1e6, "goldDelta");
    if (!y.ok) return y;
    s = y.value;
  }
  let c;
  if (a.goldSet !== void 0) {
    const y = Jt(a.goldSet, 0, 1e8, "goldSet");
    if (!y.ok) return y;
    c = y.value;
  }
  let f;
  if (a.baselineMeters !== void 0) {
    if (!Un(a.baselineMeters))
      return { ok: !1, reason: "baselineMeters must be a plain object" };
    const y = jo(a.baselineMeters, lu, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [b, S] of Object.entries(a.baselineMeters)) {
      if (!Un(S))
        return { ok: !1, reason: `baselineMeters.${b} must be an object` };
      const M = {};
      if (S.current !== void 0) {
        const E = Jt(S.current, 0, 1e4, `baselineMeters.${b}.current`);
        if (!E.ok) return E;
        M.current = E.value;
      }
      if (S.delta !== void 0) {
        const E = Jt(S.delta, -1e4, 1e4, `baselineMeters.${b}.delta`);
        if (!E.ok) return E;
        M.delta = E.value;
      }
      if (S.max !== void 0) {
        const E = Jt(S.max, 1, 1e4, `baselineMeters.${b}.max`);
        if (!E.ok) return E;
        M.max = E.value;
      }
      f[b] = M;
    }
  }
  let d;
  if (a.buffsSet !== void 0) {
    if (!Un(a.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = jo(a.buffsSet, eu, "buffsSet");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [b, S] of Object.entries(a.buffsSet))
      if (S === null)
        d[b] = null;
      else {
        const M = ba(S, 180, `buffsSet.${b}`);
        if (!M.ok) return M;
        d[b] = M.value;
      }
  }
  let m;
  if (a.tasksSet !== void 0) {
    if (!Un(a.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = jo(a.tasksSet, tu, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [b, S] of Object.entries(a.tasksSet)) {
      if (S === null) {
        m[b] = null;
        continue;
      }
      if (!Un(S))
        return { ok: !1, reason: `tasksSet.${b} must be an object or null` };
      const M = {};
      if (S.progress !== void 0) {
        const E = Jt(S.progress, 0, 100, `tasksSet.${b}.progress`);
        if (!E.ok) return E;
        M.progress = E.value;
      }
      if (S.progressDelta !== void 0) {
        const E = Jt(S.progressDelta, -100, 100, `tasksSet.${b}.progressDelta`);
        if (!E.ok) return E;
        M.progressDelta = E.value;
      }
      if (S.maxProgress !== void 0) {
        const E = Jt(S.maxProgress, 1, 100, `tasksSet.${b}.maxProgress`);
        if (!E.ok) return E;
        M.maxProgress = E.value;
      }
      if (S.risk !== void 0) {
        const E = Jt(S.risk, 0, 100, `tasksSet.${b}.risk`);
        if (!E.ok) return E;
        M.risk = E.value;
      }
      if (S.riskDelta !== void 0) {
        const E = Jt(S.riskDelta, -100, 100, `tasksSet.${b}.riskDelta`);
        if (!E.ok) return E;
        M.riskDelta = E.value;
      }
      if (S.maxRisk !== void 0) {
        const E = Jt(S.maxRisk, 1, 100, `tasksSet.${b}.maxRisk`);
        if (!E.ok) return E;
        M.maxRisk = E.value;
      }
      if (S.note !== void 0) {
        const E = ba(S.note, 160, `tasksSet.${b}.note`);
        if (!E.ok) return E;
        M.note = E.value;
      }
      m[b] = M;
    }
  }
  let g;
  if (a.rolesSet !== void 0) {
    if (!Un(a.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = jo(a.rolesSet, nu, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [b, S] of Object.entries(a.rolesSet)) {
      if (S === null) {
        g[b] = null;
        continue;
      }
      if (!Un(S))
        return { ok: !1, reason: `rolesSet.${b} must be an object or null` };
      const M = {};
      if (S.camp !== void 0) {
        if (S.camp !== "友方" && S.camp !== "敌方" && S.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${b}.camp must be 友方|敌方|中立` };
        M.camp = S.camp;
      }
      if (S.panel !== void 0) {
        const E = ba(S.panel, 80, `rolesSet.${b}.panel`);
        if (!E.ok) return E;
        M.panel = E.value;
      }
      if (S.hpCurrent !== void 0) {
        const E = Jt(S.hpCurrent, 0, 1e5, `rolesSet.${b}.hpCurrent`);
        if (!E.ok) return E;
        M.hpCurrent = E.value;
      }
      if (S.hpMax !== void 0) {
        const E = Jt(S.hpMax, 1, 1e5, `rolesSet.${b}.hpMax`);
        if (!E.ok) return E;
        M.hpMax = E.value;
      }
      if (S.affinity !== void 0) {
        const E = Jt(S.affinity, -100, 100, `rolesSet.${b}.affinity`);
        if (!E.ok) return E;
        M.affinity = E.value;
      }
      if (S.affinityDelta !== void 0) {
        const E = Jt(S.affinityDelta, -100, 100, `rolesSet.${b}.affinityDelta`);
        if (!E.ok) return E;
        M.affinityDelta = E.value;
      }
      if (S.status !== void 0) {
        const E = ba(S.status, 120, `rolesSet.${b}.status`);
        if (!E.ok) return E;
        M.status = E.value;
      }
      g[b] = M;
    }
  }
  let v;
  if (a.skillsSet !== void 0) {
    if (!Un(a.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = jo(a.skillsSet, au, "skillsSet");
    if (y) return { ok: !1, reason: y };
    v = {};
    for (const [b, S] of Object.entries(a.skillsSet))
      if (S === null)
        v[b] = null;
      else {
        const M = ba(S, 180, `skillsSet.${b}`);
        if (!M.ok) return M;
        v[b] = M.value;
      }
  }
  let p;
  if (a.loreAdd !== void 0) {
    if (!Array.isArray(a.loreAdd) || a.loreAdd.length > 8)
      return { ok: !1, reason: "loreAdd must be an array of at most 8 entries" };
    p = [];
    for (let y = 0; y < a.loreAdd.length; y++) {
      const b = a.loreAdd[y];
      if (!Un(b))
        return { ok: !1, reason: `loreAdd[${y}] must be an object` };
      const S = ba(b.name, 60, `loreAdd[${y}].name`);
      if (!S.ok || S.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const M = ba(b.text, 120, `loreAdd[${y}].text`);
      if (!M.ok || M.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].text must be a non-empty string` };
      p.push({ name: S.value.trim(), text: M.value.trim() });
    }
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { env: i } : {},
      ...o !== void 0 ? { protagonistName: o } : {},
      ...s !== void 0 ? { goldDelta: s } : {},
      ...c !== void 0 ? { goldSet: c } : {},
      ...f !== void 0 ? { baselineMeters: f } : {},
      ...d !== void 0 ? { buffsSet: d } : {},
      ...m !== void 0 ? { tasksSet: m } : {},
      ...g !== void 0 ? { rolesSet: g } : {},
      ...v !== void 0 ? { skillsSet: v } : {},
      ...p !== void 0 ? { loreAdd: p } : {}
    }
  };
}
const Pp = /倒地|濒死/, TS = /倒地|濒死|战后负伤/;
function ty() {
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
function sn(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Ve(a, i, o) {
  return Number.isFinite(a) ? Math.max(i, Math.min(o, Math.round(a))) : i;
}
function ta(a, i) {
  const o = Object.keys(a);
  if (o.length <= i)
    return a;
  const s = {};
  for (const c of o.slice(o.length - i)) {
    const f = a[c];
    f !== void 0 && (s[c] = f);
  }
  return s;
}
function NS(a) {
  const i = ty();
  if (!sn(a))
    return i;
  let o = i.env;
  sn(a.env) && (o = {
    time: typeof a.env.time == "string" && a.env.time.trim().length > 0 ? a.env.time.slice(0, 160) : i.env.time,
    location: typeof a.env.location == "string" && a.env.location.trim().length > 0 ? ad(a.env.location.slice(0, 160)) : i.env.location,
    currentGoal: typeof a.env.currentGoal == "string" ? a.env.currentGoal.slice(0, 160) : i.env.currentGoal,
    locationNote: typeof a.env.locationNote == "string" ? a.env.locationNote.slice(0, 160) : i.env.locationNote
  });
  const s = typeof a.protagonistName == "string" && a.protagonistName.trim().length > 0 ? a.protagonistName.trim().slice(0, 60) : i.protagonistName, c = typeof a.gold == "number" && Number.isFinite(a.gold) ? Ve(a.gold, 0, 1e8) : i.gold, f = {};
  if (sn(a.baselineMeters))
    for (const [b, S] of Object.entries(a.baselineMeters)) {
      if (un(b) || !sn(S)) continue;
      const M = typeof S.max == "number" && Number.isFinite(S.max) ? Ve(S.max, 1, 1e4) : 10, E = typeof S.current == "number" && Number.isFinite(S.current) ? Ve(S.current, 0, M) : M;
      f[b] = {
        key: b,
        displayName: typeof S.displayName == "string" && S.displayName.trim().length > 0 ? S.displayName.trim() : Ys(b),
        current: E,
        max: M
      };
    }
  const d = {};
  if (sn(a.buffs))
    for (const [b, S] of Object.entries(a.buffs))
      un(b) || typeof S != "string" || ey(S) || (d[b] = S.slice(0, 180));
  const m = {};
  if (sn(a.tasks))
    for (const [b, S] of Object.entries(a.tasks)) {
      if (un(b) || !sn(S)) continue;
      const M = typeof S.maxProgress == "number" ? Ve(S.maxProgress, 1, 100) : 3, E = typeof S.maxRisk == "number" ? Ve(S.maxRisk, 1, 100) : 3;
      m[b] = {
        progress: typeof S.progress == "number" ? Ve(S.progress, 0, M) : 0,
        maxProgress: M,
        risk: typeof S.risk == "number" ? Ve(S.risk, 0, E) : 0,
        maxRisk: E,
        note: typeof S.note == "string" ? S.note.slice(0, 160) : ""
      };
    }
  const g = {};
  if (sn(a.roles))
    for (const [b, S] of Object.entries(a.roles)) {
      if (un(b) || !sn(S)) continue;
      const M = S.camp === "友方" || S.camp === "敌方" || S.camp === "中立" ? S.camp : "中立", E = typeof S.hpMax == "number" && Number.isFinite(S.hpMax) ? Ve(S.hpMax, 1, 1e5) : void 0, $ = typeof S.hpCurrent == "number" && Number.isFinite(S.hpCurrent) ? Ve(S.hpCurrent, 0, E ?? 1e5) : void 0;
      g[b] = {
        camp: M,
        panel: typeof S.panel == "string" ? S.panel.slice(0, 80) : "平民",
        ...$ !== void 0 ? { hpCurrent: $ } : {},
        ...E !== void 0 ? { hpMax: E } : {},
        affinity: typeof S.affinity == "number" ? Ve(S.affinity, -100, 100) : 0,
        status: typeof S.status == "string" ? S.status.slice(0, 120) : "在场"
      };
    }
  const v = {};
  if (sn(a.skills))
    for (const [b, S] of Object.entries(a.skills))
      un(b) || typeof S != "string" || S.trim().length === 0 || (v[b] = S.slice(0, 180));
  const p = [];
  if (Array.isArray(a.loreLog))
    for (const b of a.loreLog.slice(-iu))
      sn(b) && typeof b.name == "string" && typeof b.text == "string" && p.push({
        name: b.name.slice(0, 60),
        text: b.text.slice(0, 120),
        time: typeof b.time == "string" ? b.time.slice(0, 60) : ""
      });
  const y = sn(a.config) && typeof a.config.autoBaselineCollapse == "boolean" ? a.config.autoBaselineCollapse : i.config.autoBaselineCollapse;
  return {
    env: o,
    protagonistName: s,
    gold: c,
    baselineMeters: ta(f, lu),
    buffs: ta(d, eu),
    tasks: ta(m, tu),
    roles: ta(g, nu),
    skills: ta(v, au),
    loreLog: p,
    config: { autoBaselineCollapse: y }
  };
}
function ny(a, i) {
  if (Object.prototype.hasOwnProperty.call(a, i))
    return i;
  const o = Ys(i), s = Object.keys(a).filter((c) => Ys(c) === o);
  return s.length === 1 && s[0] !== void 0 ? s[0] : i;
}
function ay(a, i, o, s) {
  if (!s)
    return { events: [], cues: [] };
  const c = [], f = [];
  for (const d of Object.values(i)) {
    const m = `${d.displayName}归零`;
    if (d.current <= 0) {
      const g = a[d.key], v = !g || g.current > 0;
      m in o || (o[m] = "核心底线崩溃·强制失控/退场(负面)"), v && (c.push({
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
function kl(a) {
  const i = {};
  for (const [o, s] of Object.entries(a))
    un(o) || ey(s) || (i[o] = s);
  return ta(i, eu);
}
function MS(a, i) {
  const o = a.trim();
  if (o === "主角") return !0;
  const s = Xs(o).core, c = Xs(i).core;
  return !!(c && (o === i || s === c));
}
function ly(a, i, o) {
  var M, E, $, W;
  const s = {
    time: ((M = i.env) == null ? void 0 : M.time) !== void 0 && !Xp.has(i.env.time.trim()) ? i.env.time.trim() : a.env.time,
    location: ((E = i.env) == null ? void 0 : E.location) !== void 0 && !Xp.has(i.env.location.trim()) ? ad(i.env.location) : ad(a.env.location),
    currentGoal: (($ = i.env) == null ? void 0 : $.currentGoal) !== void 0 ? i.env.currentGoal.trim() : a.env.currentGoal,
    locationNote: ((W = i.env) == null ? void 0 : W.locationNote) !== void 0 ? i.env.locationNote.trim() : a.env.locationNote
  }, c = i.protagonistName !== void 0 && i.protagonistName.trim().length > 0 ? i.protagonistName.trim() : a.protagonistName;
  let f = a.gold;
  i.goldSet !== void 0 ? f = Ve(i.goldSet, 0, 1e8) : i.goldDelta !== void 0 && (f = Ve(a.gold + i.goldDelta, 0, 1e8));
  const d = { ...a.baselineMeters };
  if (i.baselineMeters)
    for (const [C, _] of Object.entries(i.baselineMeters)) {
      if (un(C)) continue;
      const U = ny(d, C), w = d[U], q = _.max !== void 0 ? Ve(_.max, 1, 1e4) : (w == null ? void 0 : w.max) ?? 10;
      let L = (w == null ? void 0 : w.current) ?? q;
      _.current !== void 0 ? L = Ve(_.current, 0, q) : _.delta !== void 0 ? L = Ve(L + _.delta, 0, q) : L = Ve(L, 0, q), d[U] = {
        key: U,
        displayName: (w == null ? void 0 : w.displayName) ?? Ys(U),
        current: L,
        max: q
      };
    }
  const m = { ...a.buffs };
  if (i.buffsSet) {
    for (const [C, _] of Object.entries(i.buffsSet))
      if (!un(C))
        if (_ === null) {
          const U = Ln(m, C, !1);
          U && delete m[U];
        } else {
          const U = Ln(m, C, !0);
          m[U ?? C] = _;
        }
  }
  const g = ay(
    a.baselineMeters,
    d,
    m,
    a.config.autoBaselineCollapse
  ), v = { ...a.tasks };
  if (i.tasksSet)
    for (const [C, _] of Object.entries(i.tasksSet)) {
      if (un(C)) continue;
      if (_ === null) {
        const ee = Ln(v, C, !1);
        ee && delete v[ee];
        continue;
      }
      const U = Ln(v, C, !0) ?? C, w = v[U], q = _.maxProgress !== void 0 ? Ve(_.maxProgress, 1, 100) : (w == null ? void 0 : w.maxProgress) ?? 3, L = _.maxRisk !== void 0 ? Ve(_.maxRisk, 1, 100) : (w == null ? void 0 : w.maxRisk) ?? 3, k = _.progress !== void 0 ? Ve(_.progress, 0, q) : Ve(((w == null ? void 0 : w.progress) ?? 0) + (_.progressDelta ?? 0), 0, q), te = _.risk !== void 0 ? Ve(_.risk, 0, L) : Ve(((w == null ? void 0 : w.risk) ?? 0) + (_.riskDelta ?? 0), 0, L);
      v[U] = {
        progress: k,
        maxProgress: q,
        risk: te,
        maxRisk: L,
        note: _.note !== void 0 ? _.note : (w == null ? void 0 : w.note) ?? ""
      };
    }
  const p = { ...a.roles };
  if (i.rolesSet)
    for (const [C, _] of Object.entries(i.rolesSet)) {
      if (un(C) || MS(C, c)) continue;
      if (_ === null) {
        const te = Ln(p, C, !1);
        te && delete p[te];
        continue;
      }
      const U = Ln(p, C, !0) ?? C, w = p[U], q = _.hpMax !== void 0 ? Ve(_.hpMax, 1, 1e5) : w == null ? void 0 : w.hpMax, L = _.hpCurrent !== void 0 ? Ve(_.hpCurrent, 0, q ?? 1e5) : (w == null ? void 0 : w.hpCurrent) !== void 0 && q !== void 0 ? Ve(w.hpCurrent, 0, q) : w == null ? void 0 : w.hpCurrent, k = _.affinity !== void 0 ? Ve(_.affinity, -100, 100) : Ve(((w == null ? void 0 : w.affinity) ?? 0) + (_.affinityDelta ?? 0), -100, 100);
      p[U] = {
        camp: _.camp ?? (w == null ? void 0 : w.camp) ?? "中立",
        panel: _.panel ?? (w == null ? void 0 : w.panel) ?? "平民",
        ...L !== void 0 ? { hpCurrent: L } : {},
        ...q !== void 0 ? { hpMax: q } : {},
        affinity: k,
        status: _.status ?? (w == null ? void 0 : w.status) ?? "在场"
      };
    }
  const y = { ...a.skills };
  if (i.skillsSet) {
    for (const [C, _] of Object.entries(i.skillsSet))
      if (!un(C))
        if (_ === null || _.trim().length === 0) {
          const U = Ln(y, C, !1);
          U && delete y[U];
        } else {
          const U = Ln(y, C, !0);
          y[U ?? C] = _;
        }
  }
  const b = [...a.loreLog];
  if (i.loreAdd && i.loreAdd.length > 0)
    for (const C of i.loreAdd)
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
      baselineMeters: ta(d, lu),
      buffs: kl(m),
      tasks: ta(v, tu),
      roles: ta(p, nu),
      skills: ta(y, au),
      loreLog: b.slice(-iu),
      config: a.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function kS(a, i, o) {
  const s = ly(a, i);
  return s.rejected ? a : s.nextState;
}
function DS(a, i, o, s) {
  if (i === "adjust_gold") {
    const c = o.delta;
    if (typeof c != "number" || !Number.isFinite(c))
      return { rejected: !0, reason: "adjust_gold requires a finite numeric delta" };
    const f = Math.round(a.gold + c);
    if (f < 0)
      return { rejected: !0, reason: `Insufficient gold: have ${a.gold}, need ${Math.abs(Math.round(c))}` };
    const d = typeof o.reason == "string" ? o.reason.trim() : "", m = {
      summary: `Gold ${c >= 0 ? "+" : ""}${String(Math.round(c))} -> ${String(f)}${d ? ` (${d})` : ""}`,
      tags: ["gold"]
    };
    return {
      nextState: { ...a, gold: Ve(f, 0, 1e8) },
      actionFacts: [m]
    };
  }
  if (i === "advance_task_clock") {
    const c = typeof o.taskId == "string" ? o.taskId.trim() : "";
    if (!c || un(c))
      return { rejected: !0, reason: "advance_task_clock requires a valid taskId" };
    const f = a.tasks[c];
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
  if (i === "adjust_baseline") {
    const c = typeof o.key == "string" ? o.key.trim() : "", f = o.delta;
    if (!c || un(c) || typeof f != "number" || !Number.isFinite(f))
      return { rejected: !0, reason: "adjust_baseline requires valid key and finite delta" };
    const d = ny(a.baselineMeters, c), m = a.baselineMeters[d];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${c}` };
    const g = Ve(m.current + f, 0, m.max), v = {
      ...a.baselineMeters,
      [d]: { ...m, current: g }
    }, p = { ...a.buffs }, y = ay(
      a.baselineMeters,
      v,
      p,
      a.config.autoBaselineCollapse
    );
    return {
      nextState: {
        ...a,
        baselineMeters: v,
        buffs: kl(p)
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
    const d = [...a.loreLog, { name: c, text: f, time: a.env.time }].slice(-iu);
    return {
      nextState: { ...a, loreLog: d },
      actionFacts: [{ summary: `Lore(${c}): ${f}`, tags: ["lore"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported mvu-base action: ${i}` };
}
function OS(a, i, o) {
  if (i.type === "mvu.gold.delta") {
    const s = i.payload.delta;
    if (typeof s != "number" || !Number.isFinite(s))
      return { rejected: !0, reason: "mvu.gold.delta requires finite numeric delta" };
    const c = Math.round(a.gold + s);
    return c < 0 ? {
      rejected: !0,
      reason: `Insufficient gold for transaction: have ${a.gold}, delta ${Math.round(s)}`
    } : {
      nextState: { ...a, gold: Ve(c, 0, 1e8) }
    };
  }
  if (i.type === "mvu.buffs.absorb_damage") {
    const s = i.payload.amount;
    if (typeof s != "number" || !Number.isFinite(s) || s <= 0)
      return { nextState: a };
    let c = Math.round(s);
    const f = { ...a.buffs }, d = [], m = (v, p) => {
      for (const [y, b] of Object.entries(f)) {
        if (c <= 0) break;
        if (!v(b)) continue;
        const S = Wv(b);
        !S || !Number.isFinite(S.value) || S.value <= 0 || (S.value > c ? (f[y] = SS(b, S, S.value - c), c = 0) : (c -= S.value, delete f[y], p && d.push(y)));
      }
    };
    m(Fv, !1), c > 0 && m(Jv, !0);
    const g = d.length > 0 ? [
      {
        type: "mvu.vehicle.broken",
        payload: { brokenVehicles: d }
      }
    ] : [];
    return {
      nextState: { ...a, buffs: kl(f) },
      ...g.length > 0 ? { events: g } : {}
    };
  }
  if (i.type === "combat.closed") {
    const s = {};
    for (const [d, m] of Object.entries(a.buffs))
      yS(m) || (s[d] = m);
    const c = { ...a.roles }, f = i.payload.allies;
    if (sn(f))
      for (const [d, m] of Object.entries(f)) {
        if (!sn(m)) continue;
        const g = Ln(c, d, !1);
        if (!g) continue;
        const v = c[g];
        if (!v) continue;
        const p = typeof m.hp == "number" && Number.isFinite(m.hp) ? Math.max(0, Math.round(m.hp)) : void 0, y = typeof m.maxHp == "number" && Number.isFinite(m.maxHp) ? Math.max(1, Math.round(m.maxHp)) : v.hpMax;
        if (p === void 0) continue;
        let b = v.status;
        p <= 0 && !Pp.test(b) ? b = "倒地濒死" : p > 0 && Pp.test(b) && (b = "战后负伤"), c[g] = {
          ...v,
          hpCurrent: p,
          ...y !== void 0 ? { hpMax: y } : {},
          status: b
        };
      }
    return {
      nextState: {
        ...a,
        buffs: kl(s),
        roles: c
      }
    };
  }
  if (i.type === "combat.downed")
    return "重伤虚弱" in a.buffs ? { nextState: a } : {
      nextState: {
        ...a,
        buffs: kl({ ...a.buffs, 重伤虚弱: "全检定-3(负面)" })
      }
    };
  if (i.type === "combat.rest.long") {
    const s = {};
    for (const [f, d] of Object.entries(a.buffs))
      bS(d) || (s[f] = d);
    const c = { ...a.roles };
    for (const [f, d] of Object.entries(c)) {
      if (d.camp !== "友方" || d.hpMax === void 0) continue;
      const m = TS.test(d.status) ? "休整完毕" : d.status;
      c[f] = {
        ...d,
        hpCurrent: d.hpMax,
        status: m
      };
    }
    return {
      nextState: {
        ...a,
        buffs: kl(s),
        roles: c
      }
    };
  }
  if (i.type === "items.carrier.depleted") {
    const s = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!s)
      return { nextState: a };
    const c = { ...a.skills }, f = Ln(c, s, !1);
    f && delete c[f];
    const d = { ...a.buffs }, m = Ln(d, s, !1);
    return m && d[m] !== void 0 && ud(d[m]) && delete d[m], {
      nextState: {
        ...a,
        skills: c,
        buffs: kl(d)
      }
    };
  }
  return { nextState: a };
}
function wS(a) {
  const i = [
    `${a.env.time} | ${a.env.location}`,
    `目标:${a.env.currentGoal}`,
    `金钱:${a.gold}`
  ], o = Object.values(a.baselineMeters);
  o.length > 0 && i.push(
    `底线:${o.map((f) => `${f.displayName}${f.current}/${f.max}`).join(",")}`
  );
  const s = Object.keys(a.buffs);
  s.length > 0 && i.push(`Buff:${s.slice(0, 6).join(",")}`);
  const c = Object.entries(a.tasks);
  return c.length > 0 && i.push(
    `任务:${c.slice(0, 4).map(([f, d]) => `${f}(${d.progress}/${d.maxProgress}|险${d.risk}/${d.maxRisk})`).join(",")}`
  ), i.join(" | ");
}
function RS() {
  return {
    id: Yo,
    version: sS,
    schemaVersion: uS,
    manifest: cS,
    gmPrompt: _S,
    initialState: ty,
    migrate: (a) => NS(a),
    extractionSpec: {
      promptHint: CS,
      collectionCaps: {
        buffs: eu,
        tasks: tu,
        roles: nu,
        skills: au,
        baselineMeters: lu,
        loreLog: iu
      },
      validate: AS
    },
    reduce: kS,
    reduceV2: ly,
    handleAction: DS,
    handleEvent: OS,
    buildCodexEntries: fS,
    buildDeclarativePanel: ES,
    formatSummary: wS
  };
}
const Xo = "d20-combat", jS = "1.0.0", zS = 1, $S = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 20,
  displayName: "D20 Combat & Progression",
  description: "Masic v8.1.0 D20 combat, AC/DC derivation, shield/vehicle absorption, 20-level EXP progression, swarm collapse, and short/long rest mechanics."
};
function US(a, i) {
  if (!a.encounter.active)
    return [];
  const o = Object.values(a.encounter.enemies).map(
    (f) => `${f.name}: HP${f.hp}/${f.maxHp} | AC:${f.ac}/DC:${f.dc} | ${f.action} | ${f.status}`
  ), s = Object.values(a.encounter.allies).map(
    (f) => `${f.name}: HP${f.hp}/${f.maxHp} | AC:${f.ac}/DC:${f.dc} | ${f.action} | ${f.status}`
  ), c = [
    `当前战场 R${String(a.encounter.round).padStart(2, "0")} (${a.encounter.initiativeOwner === "player" ? "我方先攻" : a.encounter.initiativeOwner === "enemy" ? "敌方先攻" : "未定先攻"})`,
    ...s.length > 0 ? [`友方：${s.join("；")}`] : [],
    ...o.length > 0 ? [`敌方：${o.join("；")}`] : []
  ].join(`
`);
  return [
    {
      id: `${Xo}:active_encounter`,
      pluginId: Xo,
      scope: "global",
      keys: ["战斗", ...Object.keys(a.encounter.enemies)],
      alwaysOn: !0,
      priority: 90,
      content: c,
      tags: ["combat"]
    }
  ];
}
const cd = 2, fd = 12, iy = "无(徒手1d4钝击|力或敏)", Ps = "无(基础AC10+敏调)", LS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Mi(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function It(a, i, o, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < i || c > o ? { ok: !1, reason: `${s} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Io(a, i, o) {
  return typeof a != "string" ? { ok: !1, reason: `${o} must be a string` } : a.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: a };
}
function Qp(a, i, o) {
  if (!Mi(a))
    return { ok: !1, reason: `${o} must be a plain object` };
  const s = Object.keys(a);
  if (s.length > i)
    return { ok: !1, reason: `${o} exceeds cap (${i})` };
  const c = {};
  for (const f of s) {
    if (LS.has(f) || f.trim().length === 0 || f.length > 60)
      return { ok: !1, reason: `${o} has invalid key '${f}'` };
    const d = a[f];
    if (d === null) {
      c[f] = null;
      continue;
    }
    if (!Mi(d))
      return { ok: !1, reason: `${o}.${f} must be an object or null` };
    const m = {};
    if (d.hp !== void 0) {
      const g = It(d.hp, 0, 1e5, `${o}.${f}.hp`);
      if (!g.ok) return g;
      m.hp = g.value;
    }
    if (d.hpDelta !== void 0) {
      const g = It(d.hpDelta, -1e5, 1e5, `${o}.${f}.hpDelta`);
      if (!g.ok) return g;
      m.hpDelta = g.value;
    }
    if (d.maxHp !== void 0) {
      const g = It(d.maxHp, 1, 1e5, `${o}.${f}.maxHp`);
      if (!g.ok) return g;
      m.maxHp = g.value;
    }
    if (d.ac !== void 0) {
      const g = It(d.ac, 0, 60, `${o}.${f}.ac`);
      if (!g.ok) return g;
      m.ac = g.value;
    }
    if (d.dc !== void 0) {
      const g = It(d.dc, 0, 60, `${o}.${f}.dc`);
      if (!g.ok) return g;
      m.dc = g.value;
    }
    if (d.action !== void 0) {
      const g = Io(d.action, 140, `${o}.${f}.action`);
      if (!g.ok) return g;
      m.action = g.value;
    }
    if (d.status !== void 0) {
      const g = Io(d.status, 100, `${o}.${f}.status`);
      if (!g.ok) return g;
      m.status = g.value;
    }
    if (d.count !== void 0) {
      const g = It(d.count, 0, 999, `${o}.${f}.count`);
      if (!g.ok) return g;
      m.count = g.value;
    }
    if (d.maxCount !== void 0) {
      const g = It(d.maxCount, 1, 999, `${o}.${f}.maxCount`);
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
function BS(a) {
  if (!Mi(a))
    return { ok: !1, reason: "d20-combat delta must be a plain object" };
  let i;
  if (a.damage !== void 0) {
    const E = It(a.damage, 0, 1e5, "damage");
    if (!E.ok) return E;
    i = E.value;
  }
  let o;
  if (a.bypassShield !== void 0) {
    if (typeof a.bypassShield != "boolean")
      return { ok: !1, reason: "bypassShield must be a boolean" };
    o = a.bypassShield;
  }
  let s;
  if (a.heal !== void 0) {
    const E = It(a.heal, 0, 1e5, "heal");
    if (!E.ok) return E;
    s = E.value;
  }
  let c;
  if (a.hpDelta !== void 0) {
    const E = It(a.hpDelta, -1e5, 1e5, "hpDelta");
    if (!E.ok) return E;
    c = E.value;
  }
  let f;
  if (a.mpDelta !== void 0) {
    const E = It(a.mpDelta, -1e4, 1e4, "mpDelta");
    if (!E.ok) return E;
    f = E.value;
  }
  let d;
  if (a.mpSet !== void 0) {
    const E = It(a.mpSet, 0, 1e4, "mpSet");
    if (!E.ok) return E;
    d = E.value;
  }
  let m;
  if (a.expDelta !== void 0) {
    const E = It(a.expDelta, 0, 5e5, "expDelta");
    if (!E.ok) return E;
    m = E.value;
  }
  let g;
  if (a.pbSet !== void 0) {
    const E = It(a.pbSet, 0, 20, "pbSet");
    if (!E.ok) return E;
    g = E.value;
  }
  let v;
  if (a.roleTitle !== void 0) {
    const E = Io(a.roleTitle, 60, "roleTitle");
    if (!E.ok) return E;
    v = E.value;
  }
  let p;
  if (a.weapon !== void 0) {
    const E = Io(a.weapon, 120, "weapon");
    if (!E.ok) return E;
    p = E.value;
  }
  let y;
  if (a.armor !== void 0) {
    const E = Io(a.armor, 120, "armor");
    if (!E.ok) return E;
    y = E.value;
  }
  let b;
  if (a.attributes !== void 0) {
    if (!Mi(a.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const E = {};
    for (const $ of ["str", "dex", "con", "int", "wis", "cha"])
      if (a.attributes[$] !== void 0) {
        const W = It(a.attributes[$], 1, 30, `attributes.${$}`);
        if (!W.ok) return W;
        E[$] = W.value;
      }
    b = E;
  }
  let S;
  if (a.rest !== void 0) {
    if (!Mi(a.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (a.rest.mode !== "short" && a.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let E;
    if (a.rest.explicitRoll !== void 0) {
      const $ = It(a.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!$.ok) return $;
      E = $.value;
    }
    S = {
      mode: a.rest.mode,
      ...E !== void 0 ? { explicitRoll: E } : {}
    };
  }
  let M;
  if (a.encounter !== void 0) {
    if (!Mi(a.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const E = {};
    if (a.encounter.active !== void 0) {
      if (typeof a.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      E.active = a.encounter.active;
    }
    if (a.encounter.round !== void 0) {
      const $ = It(a.encounter.round, 0, 999, "encounter.round");
      if (!$.ok) return $;
      E.round = $.value;
    }
    if (a.encounter.initiativeOwner !== void 0) {
      const $ = a.encounter.initiativeOwner;
      if ($ !== "player" && $ !== "enemy" && $ !== "none")
        return { ok: !1, reason: "encounter.initiativeOwner must be player|enemy|none" };
      E.initiativeOwner = $;
    }
    if (a.encounter.alliesSet !== void 0) {
      const $ = Qp(a.encounter.alliesSet, cd, "encounter.alliesSet");
      if (!$.ok) return $;
      E.alliesSet = $.value;
    }
    if (a.encounter.enemiesSet !== void 0) {
      const $ = Qp(
        a.encounter.enemiesSet,
        fd,
        "encounter.enemiesSet"
      );
      if (!$.ok) return $;
      E.enemiesSet = $.value;
    }
    if (a.encounter.clear !== void 0) {
      if (typeof a.encounter.clear != "boolean")
        return { ok: !1, reason: "encounter.clear must be boolean" };
      E.clear = a.encounter.clear;
    }
    M = E;
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { damage: i } : {},
      ...o !== void 0 ? { bypassShield: o } : {},
      ...s !== void 0 ? { heal: s } : {},
      ...c !== void 0 ? { hpDelta: c } : {},
      ...f !== void 0 ? { mpDelta: f } : {},
      ...d !== void 0 ? { mpSet: d } : {},
      ...m !== void 0 ? { expDelta: m } : {},
      ...g !== void 0 ? { pbSet: g } : {},
      ...v !== void 0 ? { roleTitle: v } : {},
      ...p !== void 0 ? { weapon: p } : {},
      ...y !== void 0 ? { armor: y } : {},
      ...b !== void 0 ? { attributes: b } : {},
      ...S !== void 0 ? { rest: S } : {},
      ...M !== void 0 ? { encounter: M } : {}
    }
  };
}
const oy = [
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
function Wt(a) {
  return Math.floor((a - 10) / 2);
}
function ry(a, i, o) {
  return Math.max(0, 8 + Math.max(0, a) + Math.max(Wt(i), Wt(o)));
}
function HS(a, i = oy) {
  let o = i[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const s of i)
    a >= s.exp && (o = s);
  return o;
}
const Kp = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Bf(a, i, o = null, s = null) {
  const c = a.trim();
  if (!c)
    return null;
  const f = c.match(/(?:基础|固定)?\s*AC\s*(\d+)/i);
  if (!f || f[1] === void 0)
    return null;
  const d = Number(f[1]);
  if (!Number.isFinite(d))
    return null;
  const m = Wt(i.dex), g = c.match(
    /(?:敏调|敏捷调整值|敏捷|DEX)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), v = c.match(
    /(?:力调|体调|智调|感调|魅调|属性调|调整值|STR|CON|INT|WIS|CHA)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), p = g && g[1] !== void 0 ? Number(g[1]) : null, y = v && v[1] !== void 0 ? Number(v[1]) : null, b = /中甲|中护/.test(c), S = /重甲|重护/.test(c), M = p !== null ? p : S ? 0 : b ? 2 : Number.POSITIVE_INFINITY;
  let E = 0, $ = !1, W = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(c) && (!S || p !== null) && (E += Math.min(m, M), $ = !0);
  const C = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: Wt(i.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: Wt(i.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: Wt(i.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: Wt(i.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: Wt(i.cha) }
  ];
  for (const U of C)
    U.re.test(c) && (E += U.mod, W = !0);
  !$ && W && y !== null && (E = Math.min(E, y));
  let _ = 0;
  if (o) {
    const U = (w) => {
      if (!w || !s || s.length === 0) return !1;
      for (const q of s)
        if (q.length >= 2 && w.includes(q)) return !0;
      return !1;
    };
    for (const [w, q] of Object.entries(o)) {
      if (Kp.test(w) || !q.trim()) continue;
      const L = U(w);
      for (const k of q.split(/[|｜,，;；\n]+/)) {
        if (!k || Kp.test(k)) continue;
        const te = L || U(k);
        for (const ee of k.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const se = ee[1] === "-";
          if (se && te) continue;
          const ae = Number(ee[2]) || 0;
          _ += se ? -ae : ae;
        }
      }
    }
  }
  return Math.max(0, d + E + _);
}
function sy(a, i, o, s, c = Ps) {
  const f = Bf(a, i, o, s);
  return f !== null ? f : Bf(c, i, o, s) ?? Bf(Ps, i, o, s) ?? Math.max(0, 10 + Wt(i.dex));
}
const qS = /[（(]\s*护盾\s*[）)]/, IS = /[（(]\s*载具\s*[）)]/, VS = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, GS = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, YS = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function Zp(a) {
  const i = a.match(VS);
  if (i && i[2] !== void 0) return Number(i[2]);
  const o = a.match(GS);
  if (o && o[2] !== void 0) return Number(o[2]);
  const s = a.match(YS);
  return s && s[2] !== void 0 ? Number(s[2]) : 0;
}
function XS(a, i) {
  const o = Math.max(0, Math.round(a));
  if (o <= 0 || !i)
    return {
      absorbedByShield: 0,
      absorbedByVehicle: 0,
      overflowToHp: o
    };
  let s = o, c = 0, f = 0;
  for (const d of Object.values(i)) {
    if (s <= 0) break;
    if (!qS.test(d)) continue;
    const m = Zp(d);
    if (m <= 0) continue;
    const g = Math.min(m, s);
    c += g, s -= g;
  }
  for (const d of Object.values(i)) {
    if (s <= 0) break;
    if (!IS.test(d)) continue;
    const m = Zp(d);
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
function Fp(a, i) {
  if (!i || a.maxHp <= 0 || a.hp <= 0)
    return a;
  const o = a.hp <= a.maxHp * 0.5;
  return o && a.status.includes("围攻") ? { ...a, status: a.status.replace("围攻", "崩溃") } : !o && a.status.includes("崩溃") ? { ...a, status: a.status.replace("崩溃", "围攻") } : a;
}
function Ni(a, i) {
  const o = Wt(i);
  return `${a} ${i}(${o >= 0 ? "+" : ""}${o})`;
}
function PS(a, i) {
  const o = [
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
            Ni("力", a.attributes.str),
            Ni("敏", a.attributes.dex),
            Ni("体", a.attributes.con),
            Ni("智", a.attributes.int),
            Ni("感", a.attributes.wis),
            Ni("魅", a.attributes.cha)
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
    o.push({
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
    panelId: `${Xo}-panel`,
    pluginId: Xo,
    title: "D20 战斗与成长",
    subtitle: a.encounter.active ? `战中 R${a.encounter.round}` : "非战态",
    order: 20,
    badge: `LV.${a.level} AC${a.ac}`,
    sections: o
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
`), KS = [
  "仅抽取战斗与成长源变动（禁手写 AC/DC/升级/脱战清盘善后）：",
  "- damage / bypassShield（常规受击走护盾→载具→HP，穿盾真伤设 bypassShield: true）",
  "- heal / mpDelta / expDelta / pbSet / weapon / armor / attributes",
  "- rest: { mode: 'short'|'long', explicitRoll?: 1..6 }",
  "- encounter: { active?, round?, initiativeOwner?, alliesSet?, enemiesSet?, clear? }（敌方 0HP 自动剔除，全灭自动清盘）"
].join(`
`), qt = {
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
  defaultWeapon: iy,
  defaultArmor: Ps,
  defaultRoleTitle: "冒险者"
}, Oi = {
  active: !1,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};
function uy() {
  const a = {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10
  };
  return {
    roleTitle: qt.defaultRoleTitle,
    level: 1,
    pb: 2,
    exp: 0,
    hp: 12,
    maxHp: 12,
    mp: 10,
    maxMp: 10,
    ac: 10,
    dc: 10,
    weapon: iy,
    armor: Ps,
    attributes: a,
    encounter: Oi,
    config: qt
  };
}
function Dl(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function We(a, i, o) {
  return Number.isFinite(a) ? Math.max(i, Math.min(o, Math.round(a))) : i;
}
function ZS(a) {
  if (!a) return null;
  const i = a.readNamespace("mvu-base");
  if (!Dl(i) || !Dl(i.buffs)) return null;
  const o = {};
  for (const [s, c] of Object.entries(i.buffs))
    typeof c == "string" && (o[s] = c);
  return o;
}
function FS(a) {
  if (!a) return null;
  const i = a.readNamespace("mvu-base");
  return !Dl(i) || !Dl(i.roles) ? null : new Set(Object.keys(i.roles));
}
function JS(a) {
  const i = [];
  for (const o of Object.keys(a)) {
    const s = o.trim();
    s.length >= 2 && i.push(s);
  }
  return i;
}
function cy(a) {
  const i = {};
  for (const [o, s] of Object.entries(a))
    i[o] = { hp: s.hp, maxHp: s.maxHp };
  return i;
}
function Jp(a, i, o) {
  const s = o.maxHp !== void 0 ? We(o.maxHp, 1, 1e5) : (i == null ? void 0 : i.maxHp) ?? 10, c = o.hp !== void 0 ? o.hp : i !== void 0 ? i.hp + (o.hpDelta ?? 0) : s, f = We(c, 0, s), d = o.count !== void 0 ? We(o.count, 0, 999) : i == null ? void 0 : i.count, m = o.maxCount !== void 0 ? We(o.maxCount, 1, 999) : i == null ? void 0 : i.maxCount, g = o.isConstruct !== void 0 ? o.isConstruct : i == null ? void 0 : i.isConstruct;
  return {
    name: a,
    hp: f,
    maxHp: s,
    ac: o.ac !== void 0 ? We(o.ac, 0, 60) : (i == null ? void 0 : i.ac) ?? 10,
    dc: o.dc !== void 0 ? We(o.dc, 0, 60) : (i == null ? void 0 : i.dc) ?? 10,
    action: o.action ?? (i == null ? void 0 : i.action) ?? "普攻(1d6|钝击|vsAC)",
    status: o.status ?? (i == null ? void 0 : i.status) ?? "正常",
    ...d !== void 0 ? { count: d } : {},
    ...m !== void 0 ? { maxCount: m } : {},
    ...g !== void 0 ? { isConstruct: g } : {}
  };
}
function WS(a) {
  const i = uy();
  if (!Dl(a))
    return i;
  const o = Dl(a.attributes) ? a.attributes : {}, s = {
    str: typeof o.str == "number" ? We(o.str, 1, 30) : i.attributes.str,
    dex: typeof o.dex == "number" ? We(o.dex, 1, 30) : i.attributes.dex,
    con: typeof o.con == "number" ? We(o.con, 1, 30) : i.attributes.con,
    int: typeof o.int == "number" ? We(o.int, 1, 30) : i.attributes.int,
    wis: typeof o.wis == "number" ? We(o.wis, 1, 30) : i.attributes.wis,
    cha: typeof o.cha == "number" ? We(o.cha, 1, 30) : i.attributes.cha
  }, c = typeof a.maxHp == "number" ? We(a.maxHp, 1, 1e5) : i.maxHp, f = typeof a.hp == "number" ? We(a.hp, 0, c) : c, d = typeof a.maxMp == "number" ? We(a.maxMp, 0, 1e5) : i.maxMp, m = typeof a.mp == "number" ? We(a.mp, 0, d) : d, g = typeof a.level == "number" ? We(a.level, 1, 20) : i.level, v = typeof a.pb == "number" ? We(a.pb, 0, 20) : i.pb, p = typeof a.exp == "number" ? We(a.exp, 0, 1e7) : i.exp, y = typeof a.weapon == "string" && a.weapon.trim().length > 0 ? a.weapon.slice(0, 120) : i.weapon, b = typeof a.armor == "string" && a.armor.trim().length > 0 ? a.armor.slice(0, 120) : i.armor, S = typeof a.ac == "number" ? We(a.ac, 0, 60) : sy(b, s, null, null), M = typeof a.dc == "number" ? We(a.dc, 0, 60) : ry(v, s.wis, s.con), E = Dl(a.config) ? a.config : {}, $ = {
    autoCalcAC: typeof E.autoCalcAC == "boolean" ? E.autoCalcAC : qt.autoCalcAC,
    autoCalcDC: typeof E.autoCalcDC == "boolean" ? E.autoCalcDC : qt.autoCalcDC,
    autoCalcConHp: typeof E.autoCalcConHp == "boolean" ? E.autoCalcConHp : qt.autoCalcConHp,
    autoLevelUp: typeof E.autoLevelUp == "boolean" ? E.autoLevelUp : qt.autoLevelUp,
    autoCombatClose: typeof E.autoCombatClose == "boolean" ? E.autoCombatClose : qt.autoCombatClose,
    autoSwarmState: typeof E.autoSwarmState == "boolean" ? E.autoSwarmState : qt.autoSwarmState,
    autoSyncPB: typeof E.autoSyncPB == "boolean" ? E.autoSyncPB : qt.autoSyncPB,
    autoDefaultEquipFill: typeof E.autoDefaultEquipFill == "boolean" ? E.autoDefaultEquipFill : qt.autoDefaultEquipFill,
    autoEnemyZeroPrune: typeof E.autoEnemyZeroPrune == "boolean" ? E.autoEnemyZeroPrune : qt.autoEnemyZeroPrune,
    autoProtagonistZeroDown: typeof E.autoProtagonistZeroDown == "boolean" ? E.autoProtagonistZeroDown : qt.autoProtagonistZeroDown,
    autoRestFormula: typeof E.autoRestFormula == "boolean" ? E.autoRestFormula : qt.autoRestFormula,
    protagonistMinHP: typeof E.protagonistMinHP == "number" ? We(E.protagonistMinHP, 0, 100) : qt.protagonistMinHP,
    defaultWeapon: typeof E.defaultWeapon == "string" && E.defaultWeapon.trim().length > 0 ? E.defaultWeapon.slice(0, 120) : qt.defaultWeapon,
    defaultArmor: typeof E.defaultArmor == "string" && E.defaultArmor.trim().length > 0 ? E.defaultArmor.slice(0, 120) : qt.defaultArmor,
    defaultRoleTitle: typeof E.defaultRoleTitle == "string" && E.defaultRoleTitle.trim().length > 0 ? E.defaultRoleTitle.slice(0, 60) : qt.defaultRoleTitle
  };
  return {
    roleTitle: typeof a.roleTitle == "string" && a.roleTitle.trim().length > 0 ? a.roleTitle.slice(0, 60) : i.roleTitle,
    level: g,
    pb: v,
    exp: p,
    hp: f,
    maxHp: c,
    mp: m,
    maxMp: d,
    ac: S,
    dc: M,
    weapon: y,
    armor: b,
    attributes: s,
    encounter: Oi,
    config: $
  };
}
function Bn(a, i, o) {
  var ie, ue, Q, X, P, fe;
  const s = [], c = [], f = a.config, d = ZS(o), m = FS(o), g = {
    str: ((ie = i.attributes) == null ? void 0 : ie.str) ?? a.attributes.str,
    dex: ((ue = i.attributes) == null ? void 0 : ue.dex) ?? a.attributes.dex,
    con: ((Q = i.attributes) == null ? void 0 : Q.con) ?? a.attributes.con,
    int: ((X = i.attributes) == null ? void 0 : X.int) ?? a.attributes.int,
    wis: ((P = i.attributes) == null ? void 0 : P.wis) ?? a.attributes.wis,
    cha: ((fe = i.attributes) == null ? void 0 : fe.cha) ?? a.attributes.cha
  };
  let v = a.maxHp, p = a.hp, y = a.maxMp, b = a.mp, S = a.level, M = i.pbSet !== void 0 ? We(i.pbSet, 0, 20) : a.pb;
  const E = We(a.exp + (i.expDelta ?? 0), 0, 1e7), $ = i.roleTitle !== void 0 && i.roleTitle.trim().length > 0 ? i.roleTitle.trim() : a.roleTitle;
  if (f.autoCalcConHp) {
    const Y = Wt(g.con) - Wt(a.attributes.con);
    Y !== 0 && (v = Math.max(1, v + Y * S), Y > 0 ? p = Math.min(v, p + Y * S) : p = Math.min(v, p));
  }
  let W = i.weapon !== void 0 ? i.weapon.trim() : a.weapon, C = i.armor !== void 0 ? i.armor.trim() : a.armor;
  f.autoDefaultEquipFill && ((!W || W === "无") && (W = f.defaultWeapon), (!C || C === "无") && (C = f.defaultArmor));
  let _ = i.damage ?? 0, U = !!i.bypassShield;
  if (i.hpDelta !== void 0 && i.hpDelta < 0 && (_ += Math.abs(i.hpDelta)), _ > 0) {
    if (U)
      p = Math.max(0, p - _);
    else {
      const Y = XS(_, d);
      Y.absorbedByShield + Y.absorbedByVehicle > 0 && s.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: _ }
      }), p = Math.max(0, p - Y.overflowToHp);
    }
    c.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: p - a.hp },
      tone: p <= 0 ? "critical" : "warning"
    });
  }
  i.hpDelta !== void 0 && i.hpDelta > 0 && (p = Math.min(v, p + i.hpDelta)), i.heal !== void 0 && i.heal > 0 && (p = Math.min(v, p + i.heal)), i.mpSet !== void 0 ? b = We(i.mpSet, 0, y) : i.mpDelta !== void 0 && (b = We(b + i.mpDelta, 0, y));
  const w = a.encounter.active;
  let q = a.encounter, L = a.encounter.allies, k = !1;
  if (i.encounter)
    if (i.encounter.clear)
      q = Oi, w && (k = !0);
    else {
      const Y = { ...a.encounter.enemies };
      if (i.encounter.enemiesSet)
        for (const [T, H] of Object.entries(i.encounter.enemiesSet))
          H === null ? delete Y[T] : Y[T] = Jp(T, Y[T], H);
      const de = { ...a.encounter.allies };
      if (i.encounter.alliesSet)
        for (const [T, H] of Object.entries(i.encounter.alliesSet))
          H === null ? delete de[T] : (Object.keys(de).length < cd || T in de) && (de[T] = Jp(T, de[T], H));
      for (const [T, H] of Object.entries(Y)) {
        if (H.hp <= 0) {
          f.autoEnemyZeroPrune && delete Y[T];
          continue;
        }
        Y[T] = Fp(H, f.autoSwarmState);
      }
      for (const [T, H] of Object.entries(de)) {
        if (H.hp <= 0) {
          if (f.autoEnemyZeroPrune) {
            const ne = m !== null ? m.has(T) : !1, re = H.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${T} ${H.status}`);
            if (!ne && re && !/倒地|濒死/.test(H.status)) {
              delete de[T];
              continue;
            }
            /倒地|濒死/.test(H.status) || (de[T] = { ...H, status: "倒地濒死" });
          }
          continue;
        }
        de[T] = Fp(H, f.autoSwarmState);
      }
      L = de;
      const he = Object.keys(Y).length, be = i.encounter.active !== void 0 ? i.encounter.active : he > 0;
      if (f.autoCombatClose && he === 0 && (w || i.encounter.enemiesSet))
        q = Oi, k = !0;
      else {
        const T = {};
        for (const H of Object.keys(Y).slice(0, fd)) {
          const ne = Y[H];
          ne && (T[H] = ne);
        }
        q = {
          active: be,
          round: i.encounter.round ?? (w ? a.encounter.round : 1),
          initiativeOwner: i.encounter.initiativeOwner ?? a.encounter.initiativeOwner,
          allies: de,
          enemies: T
        };
      }
    }
  let te = !1;
  if (f.autoProtagonistZeroDown && p <= 0 && (te = !0, f.protagonistMinHP > 0 && v >= f.protagonistMinHP && (p = f.protagonistMinHP), (a.hp > 0 || q.active) && (f.autoCombatClose && q.active && (L = q.allies, q = Oi, k = !0), s.push({ type: "combat.downed", payload: { hp: p } }))), k && s.push({
    type: "combat.closed",
    payload: {
      allies: cy(L)
    }
  }), i.rest && f.autoRestFormula) {
    const Y = f.autoCalcConHp ? Wt(g.con) : 0;
    if (i.rest.mode === "long")
      p = v, b = y, s.push({ type: "combat.rest.long", payload: {} });
    else {
      const de = i.rest.explicitRoll ?? (o ? o.rng.rollDice(1, 6)[0] ?? 4 : 4), he = Math.max(1, de + Y), be = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      p = Math.min(v, p + he), b = Math.min(y, b + be);
    }
  }
  if (f.autoLevelUp) {
    const Y = HS(E, oy);
    if (Y.lvl > S) {
      const de = S, he = Y.lvl - de, be = f.autoCalcConHp ? Wt(g.con) : 0, T = Math.max(1, 5 + be) * he, H = 4 * he;
      S = Y.lvl, f.autoSyncPB && (M = Y.pb), v += T, y += H, te || (p = v, b = y);
      let ne = 0;
      for (let re = de + 1; re <= Y.lvl; re++)
        re % 2 === 0 && ne++;
      s.push({
        type: "combat.level_up",
        payload: {
          fromLvl: de,
          toLvl: Y.lvl,
          pb: M,
          gained: he,
          evenLevels: ne,
          hpGain: T,
          mpGain: H
        }
      }), c.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: he, maxHp: T, maxMp: H },
        tone: "positive"
      });
    }
  }
  const ee = JS(q.enemies), se = f.autoCalcAC ? sy(C, g, d, ee, f.defaultArmor) : a.ac, ae = f.autoCalcDC ? ry(M, g.wis, g.con) : a.dc;
  return f.protagonistMinHP > 0 && v >= f.protagonistMinHP && p < f.protagonistMinHP && (p = f.protagonistMinHP), {
    nextState: {
      roleTitle: $,
      level: S,
      pb: M,
      exp: E,
      hp: We(p, 0, v),
      maxHp: v,
      mp: We(b, 0, y),
      maxMp: y,
      ac: se,
      dc: ae,
      weapon: W,
      armor: C,
      attributes: g,
      encounter: q,
      config: f
    },
    ...s.length > 0 ? { events: s } : {},
    ...c.length > 0 ? { cues: c } : {}
  };
}
function eE(a, i, o) {
  const s = Bn(a, i);
  return s.rejected ? a : s.nextState;
}
function tE(a, i, o, s) {
  if (i === "apply_damage") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "apply_damage requires positive finite amount" };
    const f = o.bypassShield === !0, d = Bn(a, { damage: Math.round(c), bypassShield: f }, s);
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
    const f = Bn(a, { heal: Math.round(c) }, s);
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
    const c = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 6 ? Math.floor(o.explicitRoll) : s.rng.rollDice(1, 6)[0] ?? 4, f = Bn(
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
  if (i === "long_rest") {
    if (a.encounter.active)
      return { rejected: !0, reason: "Cannot take long rest while combat encounter is active" };
    const c = Bn(a, { rest: { mode: "long" } }, s);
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
    const f = Bn(a, { expDelta: Math.round(c) }, s);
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
    if (!a.encounter.active)
      return { rejected: !0, reason: "No active combat encounter for initiative roll" };
    const c = Object.values(a.encounter.enemies).map((p) => p.dc), f = c.length > 0 ? Math.max(...c) : 10, d = s.rng.rollDice(1, 20)[0] ?? 10, m = Wt(a.attributes.dex), g = d + m, v = g >= f ? "player" : "enemy";
    return {
      nextState: {
        ...a,
        encounter: {
          ...a.encounter,
          initiativeOwner: v
        }
      },
      actionFacts: [
        {
          summary: `先攻检定 d20(${d})+敏调(${m})=${g} vs DC${f} -> ${v === "player" ? "我方先攻" : "敌方先攻"}`,
          tags: ["combat", "initiative"]
        }
      ]
    };
  }
  if (i === "close_combat") {
    if (!a.encounter.active)
      return { rejected: !0, reason: "Combat is not active" };
    const c = Bn(a, { encounter: { clear: !0 } }, s);
    return c.rejected ? c : {
      ...c,
      actionFacts: [{ summary: "战斗已脱战收束", tags: ["combat"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported d20-combat action: ${i}` };
}
function nE(a, i, o) {
  if (i.type === "mvu.baseline.collapsed") {
    if (!a.encounter.active || !a.config.autoCombatClose)
      return { nextState: a };
    const s = cy(a.encounter.allies);
    return {
      nextState: {
        ...a,
        encounter: Oi
      },
      events: [
        {
          type: "combat.closed",
          payload: { allies: s, reason: "baseline_collapsed" }
        }
      ]
    };
  }
  if (i.type === "items.equip.changed") {
    const s = i.payload.slot, c = typeof i.payload.itemName == "string" ? i.payload.itemName : "";
    return s === "weapon" ? Bn(a, { weapon: c || "无" }, o) : s === "armor" ? Bn(a, { armor: c || "无" }, o) : { nextState: a };
  }
  if (i.type === "items.carrier.depleted") {
    const s = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!s || !a.config.autoDefaultEquipFill)
      return { nextState: a };
    const c = a.weapon.includes(s), f = a.armor.includes(s);
    return !c && !f ? { nextState: a } : Bn(
      a,
      {
        ...c ? { weapon: "无" } : {},
        ...f ? { armor: "无" } : {}
      },
      o
    );
  }
  return { nextState: a };
}
function aE(a) {
  const i = `LV.${a.level} ${a.roleTitle}(PB+${a.pb}) | HP:${a.hp}/${a.maxHp} | MP:${a.mp}/${a.maxMp} | AC:${a.ac} | DC:${a.dc} | EXP:${a.exp}`;
  if (!a.encounter.active)
    return i;
  const o = Object.values(a.encounter.enemies).map((s) => `${s.name}(${s.hp}/${s.maxHp})`).join(",");
  return `${i} | 战中R${a.encounter.round}[${o || "无敌"}]`;
}
function lE() {
  return {
    id: Xo,
    version: jS,
    schemaVersion: zS,
    manifest: $S,
    gmPrompt: QS,
    initialState: uy,
    migrate: (a) => WS(a),
    extractionSpec: {
      promptHint: KS,
      collectionCaps: {
        allies: cd,
        enemies: fd
      },
      validate: BS
    },
    reduce: eE,
    reduceV2: Bn,
    handleAction: tE,
    handleEvent: nE,
    buildCodexEntries: US,
    buildDeclarativePanel: PS,
    formatSummary: aE
  };
}
const Po = "items-economy", iE = "1.0.0", oE = 1, rE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description: "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting."
};
function sE(a, i) {
  const o = [];
  for (const [s, c] of Object.entries(a.artifactCodex)) {
    const f = c.orthogonalTags.length > 0 ? `[${c.orthogonalTags.join("/")}]` : "", d = `器物志「${s}」：${c.quality} | 充能:${c.charges}/${c.maxCharges} | ${c.actionCost}${f} ${c.effect}`;
    o.push({
      id: `${Po}:artifact:${s}`,
      pluginId: Po,
      scope: "global",
      keys: [s],
      priority: 60,
      content: d,
      tags: ["artifact", c.quality]
    });
  }
  return o;
}
function uE(a, i) {
  const o = Object.entries(a.inventory).map(([f, d]) => ({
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
      title: `背包 (${o.length})`,
      widgets: o.length > 0 ? [{ kind: "item_list", items: o }] : [{ kind: "text", content: "背包为空" }]
    }
  ];
  return s.length > 0 && c.push({
    id: "artifact_codex",
    title: `器物志 (${s.length})`,
    widgets: [{ kind: "item_list", items: s }]
  }), {
    panelId: `${Po}-panel`,
    pluginId: Po,
    title: "背包与器物志",
    subtitle: `${o.length} 件道具 / ${s.length} 件奇物`,
    order: 30,
    badge: `🎒${o.length}`,
    sections: c
  };
}
const cE = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>"
].join(`
`), fE = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）"
].join(`
`), dE = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3e3, maxPrice: 1e4, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15e3, maxPrice: 1e5, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 1e5, maxPermanentBonus: 2 }
};
function mE(a) {
  return !Number.isFinite(a) || a <= 0 ? 0 : Math.max(1, Math.floor(a * 0.5));
}
function Rl(a) {
  const i = a.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: s, core: m, note: g };
}
function Wp(a) {
  const i = Rl(a);
  return i.core.length > 0 && /详见/.test(i.note);
}
function Vt(a, i, o = !0) {
  if (!i) return null;
  if (Object.prototype.hasOwnProperty.call(a, i))
    return i;
  const s = Rl(i);
  if (!s.core) return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = Rl(f);
    d.core === s.core && (s.quality && d.quality && s.quality !== d.quality || o && s.note && d.note && s.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function gE(a, i, o, s) {
  const c = dE[a].dc, f = Math.max(1, Math.floor(s)), d = i + o;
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
const _a = 64, Qo = 24, fy = "无(徒手1d4钝击|力或敏)", dy = "无(基础AC10+敏调)", hE = "【精良】技能领悟卷轴(领悟或强化1技能)", pE = "【稀有】属性潜能结晶(任意属性+1)", vE = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), Hf = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function zo(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function $o(a, i, o, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < i || c > o ? { ok: !1, reason: `${s} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Us(a, i, o) {
  return typeof a != "string" ? { ok: !1, reason: `${o} must be a string` } : a.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: a };
}
function dd(a) {
  return typeof a == "string" && vE.has(a);
}
function yE(a) {
  if (!zo(a))
    return { ok: !1, reason: "items-economy delta must be a plain object" };
  let i;
  if (a.inventoryAdd !== void 0) {
    if (!zo(a.inventoryAdd))
      return { ok: !1, reason: "inventoryAdd must be a plain object" };
    const d = Object.keys(a.inventoryAdd);
    if (d.length > _a)
      return { ok: !1, reason: `inventoryAdd exceeds cap (${_a})` };
    i = {};
    for (const m of d) {
      if (Hf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventoryAdd has invalid key '${m}'` };
      const g = $o(a.inventoryAdd[m], -9999, 9999, `inventoryAdd.${m}`);
      if (!g.ok) return g;
      i[m] = g.value;
    }
  }
  let o;
  if (a.inventorySet !== void 0) {
    if (!zo(a.inventorySet))
      return { ok: !1, reason: "inventorySet must be a plain object" };
    const d = Object.keys(a.inventorySet);
    if (d.length > _a)
      return { ok: !1, reason: `inventorySet exceeds cap (${_a})` };
    o = {};
    for (const m of d) {
      if (Hf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventorySet has invalid key '${m}'` };
      const g = a.inventorySet[m];
      if (g === null)
        o[m] = null;
      else {
        const v = $o(g, 0, 99999, `inventorySet.${m}`);
        if (!v.ok) return v;
        o[m] = v.value;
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
      if (Hf.has(m) || m.trim().length === 0 || m.length > 80)
        return { ok: !1, reason: `artifactCodexSet has invalid key '${m}'` };
      const g = a.artifactCodexSet[m];
      if (g === null) {
        s[m] = null;
        continue;
      }
      if (!zo(g))
        return { ok: !1, reason: `artifactCodexSet.${m} must be an object or null` };
      const v = {};
      if (g.quality !== void 0) {
        if (!dd(g.quality))
          return { ok: !1, reason: `artifactCodexSet.${m}.quality is invalid` };
        v.quality = g.quality;
      }
      if (g.charges !== void 0) {
        const p = $o(g.charges, 0, 999, `artifactCodexSet.${m}.charges`);
        if (!p.ok) return p;
        v.charges = p.value;
      }
      if (g.chargesDelta !== void 0) {
        const p = $o(g.chargesDelta, -999, 999, `artifactCodexSet.${m}.chargesDelta`);
        if (!p.ok) return p;
        v.chargesDelta = p.value;
      }
      if (g.maxCharges !== void 0) {
        const p = $o(g.maxCharges, 0, 999, `artifactCodexSet.${m}.maxCharges`);
        if (!p.ok) return p;
        v.maxCharges = p.value;
      }
      if (g.actionCost !== void 0) {
        const p = Us(g.actionCost, 60, `artifactCodexSet.${m}.actionCost`);
        if (!p.ok) return p;
        v.actionCost = p.value;
      }
      if (g.orthogonalTags !== void 0) {
        if (!Array.isArray(g.orthogonalTags) || g.orthogonalTags.length > 6 || !g.orthogonalTags.every((p) => typeof p == "string" && p.length <= 20))
          return { ok: !1, reason: `artifactCodexSet.${m}.orthogonalTags is invalid` };
        v.orthogonalTags = [...g.orthogonalTags];
      }
      if (g.effect !== void 0) {
        const p = Us(g.effect, 200, `artifactCodexSet.${m}.effect`);
        if (!p.ok) return p;
        v.effect = p.value;
      }
      s[m] = v;
    }
  }
  let c;
  if (a.equippedWeapon !== void 0) {
    const d = Us(a.equippedWeapon, 120, "equippedWeapon");
    if (!d.ok) return d;
    c = d.value;
  }
  let f;
  if (a.equippedArmor !== void 0) {
    const d = Us(a.equippedArmor, 120, "equippedArmor");
    if (!d.ok) return d;
    f = d.value;
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { inventoryAdd: i } : {},
      ...o !== void 0 ? { inventorySet: o } : {},
      ...s !== void 0 ? { artifactCodexSet: s } : {},
      ...c !== void 0 ? { equippedWeapon: c } : {},
      ...f !== void 0 ? { equippedArmor: f } : {}
    }
  };
}
const bE = {
  defaultWeapon: fy,
  defaultArmor: dy,
  levelUpSkillItem: hE,
  levelUpStatItem: pE
};
function my() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: fy,
    equippedArmor: dy,
    fallbackWalletGold: 20,
    config: bE
  };
}
function Ho(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function na(a, i, o) {
  return Number.isFinite(a) ? Math.max(i, Math.min(o, Math.round(a))) : i;
}
function Ri(a, i) {
  const o = Object.keys(a);
  if (o.length <= i) return a;
  const s = {};
  for (const c of o.slice(o.length - i)) {
    const f = a[c];
    f !== void 0 && (s[c] = f);
  }
  return s;
}
function ev(a, i) {
  if (i) {
    const o = i.readNamespace("mvu-base");
    if (Ho(o) && typeof o.gold == "number" && Number.isFinite(o.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(o.gold)) };
  }
  return { hasMvuBase: !1, gold: a.fallbackWalletGold };
}
function xE(a) {
  const i = my();
  if (!Ho(a))
    return i;
  const o = {};
  if (Ho(a.inventory))
    for (const [m, g] of Object.entries(a.inventory))
      typeof g == "number" && Number.isFinite(g) && g > 0 && (o[m.slice(0, 100)] = na(g, 1, 99999));
  const s = {};
  if (Ho(a.artifactCodex))
    for (const [m, g] of Object.entries(a.artifactCodex)) {
      if (!Ho(g)) continue;
      const v = dd(g.quality) ? g.quality : "普通", p = typeof g.maxCharges == "number" ? na(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? na(g.charges, 0, p) : p;
      s[m.slice(0, 80)] = {
        name: typeof g.name == "string" && g.name.trim().length > 0 ? g.name.slice(0, 80) : m,
        quality: v,
        charges: y,
        maxCharges: p,
        actionCost: typeof g.actionCost == "string" ? g.actionCost.slice(0, 60) : "[附赠]",
        orthogonalTags: Array.isArray(g.orthogonalTags) ? g.orthogonalTags.filter((b) => typeof b == "string").slice(0, 6) : [],
        effect: typeof g.effect == "string" ? g.effect.slice(0, 200) : ""
      };
    }
  const c = typeof a.equippedWeapon == "string" && a.equippedWeapon.trim().length > 0 ? a.equippedWeapon.slice(0, 120) : i.equippedWeapon, f = typeof a.equippedArmor == "string" && a.equippedArmor.trim().length > 0 ? a.equippedArmor.slice(0, 120) : i.equippedArmor, d = typeof a.fallbackWalletGold == "number" && Number.isFinite(a.fallbackWalletGold) ? na(a.fallbackWalletGold, 0, 1e8) : i.fallbackWalletGold;
  return {
    inventory: Ri(o, _a),
    artifactCodex: Ri(s, Qo),
    equippedWeapon: c,
    equippedArmor: f,
    fallbackWalletGold: d,
    config: i.config
  };
}
function SE(a, i) {
  const o = /* @__PURE__ */ new Set();
  for (const [c, f] of Object.entries(i))
    f <= 0 || Wp(c) && o.add(Rl(c).core);
  const s = [];
  for (const [c, f] of Object.entries(a)) {
    if (f <= 0 || c in i && (i[c] ?? 0) > 0 || !Wp(c)) continue;
    const d = Rl(c).core;
    d && !o.has(d) && !s.includes(d) && s.push(d);
  }
  return s;
}
function ld(a, i, o, s, c, f) {
  const d = [], m = {};
  for (const [b, S] of Object.entries(i))
    Number.isFinite(S) && S > 0 && (m[b] = na(S, 1, 99999));
  const g = { ...o }, v = SE(a.inventory, m);
  for (const b of v) {
    const S = Vt(g, b, !1);
    S && !f.has(S) && delete g[S], d.push({
      type: "items.carrier.depleted",
      payload: { coreName: b }
    });
  }
  let p = s.trim(), y = c.trim();
  if ((!p || p === "无") && (p = a.config.defaultWeapon), (!y || y === "无") && (y = a.config.defaultArmor), !p.startsWith("无(")) {
    const b = Vt(m, p, !1);
    if (b)
      p = b;
    else if (Vt(a.inventory, p, !1)) {
      const S = Rl(p).core;
      p = a.config.defaultWeapon, S && !v.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  if (!y.startsWith("无(")) {
    const b = Vt(m, y, !1);
    if (b)
      y = b;
    else if (Vt(a.inventory, y, !1)) {
      const S = Rl(y).core;
      y = a.config.defaultArmor, S && !v.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  return p !== a.equippedWeapon && d.push({
    type: "items.equip.changed",
    payload: { slot: "weapon", itemName: p }
  }), y !== a.equippedArmor && d.push({
    type: "items.equip.changed",
    payload: { slot: "armor", itemName: y }
  }), {
    inventory: Ri(m, _a),
    artifactCodex: Ri(g, Qo),
    equippedWeapon: p,
    equippedArmor: y,
    events: d
  };
}
function md(a, i, o) {
  const s = { ...a.inventory };
  if (i.inventorySet)
    for (const [m, g] of Object.entries(i.inventorySet))
      if (g === null || g <= 0) {
        const v = Vt(s, m, !1);
        v && delete s[v];
      } else {
        const v = Vt(s, m, !0);
        s[v ?? m] = na(g, 1, 99999);
      }
  if (i.inventoryAdd)
    for (const [m, g] of Object.entries(i.inventoryAdd)) {
      if (g === 0) continue;
      const v = Vt(s, m, g > 0);
      if (g < 0 && !v)
        continue;
      const p = v ?? m, b = (s[p] ?? 0) + g;
      b <= 0 ? delete s[p] : s[p] = na(b, 1, 99999);
    }
  const c = { ...a.artifactCodex }, f = /* @__PURE__ */ new Set();
  if (i.artifactCodexSet)
    for (const [m, g] of Object.entries(i.artifactCodexSet)) {
      if (g === null) {
        const S = Vt(c, m, !1);
        S && delete c[S];
        continue;
      }
      const v = Vt(c, m, !0) ?? m, p = c[v], y = g.maxCharges !== void 0 ? na(g.maxCharges, 0, 999) : (p == null ? void 0 : p.maxCharges) ?? 1, b = g.charges !== void 0 ? na(g.charges, 0, y) : na(((p == null ? void 0 : p.charges) ?? y) + (g.chargesDelta ?? 0), 0, y);
      c[v] = {
        name: v,
        quality: g.quality ?? (p == null ? void 0 : p.quality) ?? "普通",
        charges: b,
        maxCharges: y,
        actionCost: g.actionCost ?? (p == null ? void 0 : p.actionCost) ?? "[附赠]",
        orthogonalTags: g.orthogonalTags ?? (p == null ? void 0 : p.orthogonalTags) ?? [],
        effect: g.effect ?? (p == null ? void 0 : p.effect) ?? ""
      }, f.add(v);
    }
  const d = ld(
    a,
    s,
    c,
    i.equippedWeapon ?? a.equippedWeapon,
    i.equippedArmor ?? a.equippedArmor,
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
function EE(a, i, o) {
  const s = md(a, i);
  return s.rejected ? a : s.nextState;
}
function _E(a, i, o, s) {
  if (i === "buy_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.unitPrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "buy_item requires valid itemName, positive unitPrice, and qty" };
    const m = Math.round(f) * d, g = ev(a, s);
    if (g.gold < m)
      return {
        rejected: !0,
        reason: `Insufficient gold to buy ${c}: need ${m}, have ${g.gold}`
      };
    const v = { ...a.inventory }, p = Vt(v, c, !0) ?? c;
    v[p] = (v[p] ?? 0) + d;
    const y = g.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: -m, reason: `购买 ${c}×${d}` } }] : [], b = {
      summary: `购入 ${c}×${d}，花费 ${m} 金币`,
      tags: ["economy", "buy"]
    };
    return {
      nextState: {
        ...a,
        inventory: Ri(v, _a),
        fallbackWalletGold: g.hasMvuBase ? a.fallbackWalletGold : g.gold - m
      },
      ...y.length > 0 ? { events: y } : {},
      actionFacts: [b]
    };
  }
  if (i === "sell_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.basePrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "sell_item requires valid itemName, positive basePrice, and qty" };
    const m = Vt(a.inventory, c, !1), g = m ? a.inventory[m] ?? 0 : 0;
    if (!m || g < d)
      return { rejected: !0, reason: `Cannot sell ${c}×${d}: only hold ${g}` };
    const v = mE(f) * d, p = { ...a.inventory };
    g - d <= 0 ? delete p[m] : p[m] = g - d;
    const y = ld(
      a,
      p,
      { ...a.artifactCodex },
      a.equippedWeapon,
      a.equippedArmor,
      /* @__PURE__ */ new Set()
    ), b = ev(a, s), S = [
      ...y.events,
      ...b.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: v, reason: `出售 ${m}×${d}` } }] : []
    ];
    return {
      nextState: {
        ...a,
        inventory: y.inventory,
        artifactCodex: y.artifactCodex,
        equippedWeapon: y.equippedWeapon,
        equippedArmor: y.equippedArmor,
        fallbackWalletGold: b.hasMvuBase ? a.fallbackWalletGold : b.gold + v
      },
      ...S.length > 0 ? { events: S } : {},
      actionFacts: [
        {
          summary: `半价出售 ${m}×${d}，回收 ${v} 金币`,
          tags: ["economy", "sell"]
        }
      ]
    };
  }
  if (i === "equip_item") {
    const c = o.slot, f = typeof o.itemName == "string" ? o.itemName.trim() : "";
    if (c !== "weapon" && c !== "armor" || !f)
      return { rejected: !0, reason: "equip_item requires slot ('weapon'|'armor') and itemName" };
    const d = Vt(a.inventory, f, !1);
    if (!d)
      return { rejected: !0, reason: `Cannot equip unowned item: ${f}` };
    const m = c === "weapon" ? d : a.equippedWeapon, g = c === "armor" ? d : a.equippedArmor;
    return {
      nextState: { ...a, equippedWeapon: m, equippedArmor: g },
      events: [{ type: "items.equip.changed", payload: { slot: c, itemName: d } }],
      actionFacts: [{ summary: `装备${c === "weapon" ? "武器" : "防具"}：${d}`, tags: ["equip"] }]
    };
  }
  if (i === "unequip_item") {
    const c = o.slot;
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
  if (i === "consume_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "consume_item requires valid itemName and positive qty" };
    const d = Vt(a.inventory, c, !1), m = d ? a.inventory[d] ?? 0 : 0;
    if (!d || m < f)
      return { rejected: !0, reason: `Insufficient quantity for ${c}: have ${m}, need ${f}` };
    const g = md(a, { inventoryAdd: { [d]: -f } });
    return g.rejected ? g : {
      ...g,
      actionFacts: [{ summary: `消耗道具 ${d}×${f}`, tags: ["consume"] }]
    };
  }
  if (i === "use_artifact_charge") {
    const c = typeof o.artifactName == "string" ? o.artifactName.trim() : "", f = typeof o.cost == "number" && Number.isFinite(o.cost) ? Math.floor(o.cost) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "use_artifact_charge requires artifactName and positive cost" };
    const d = Vt(a.artifactCodex, c, !1), m = d ? a.artifactCodex[d] : void 0;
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
  if (i === "craft_item") {
    const c = typeof o.materialKey == "string" ? o.materialKey.trim() : "", f = typeof o.materialQty == "number" && Number.isFinite(o.materialQty) ? Math.floor(o.materialQty) : 1, d = typeof o.outputItemName == "string" ? o.outputItemName.trim() : "", m = dd(o.quality) ? o.quality : "普通", g = typeof o.modifier == "number" && Number.isFinite(o.modifier) ? Math.round(o.modifier) : 0;
    if (!c || f <= 0 || !d)
      return { rejected: !0, reason: "craft_item requires materialKey, positive materialQty, and outputItemName" };
    const v = Vt(a.inventory, c, !1), p = v ? a.inventory[v] ?? 0 : 0;
    if (!v || p < f)
      return { rejected: !0, reason: `Insufficient material ${c}: have ${p}, need ${f}` };
    const y = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 20 ? Math.floor(o.explicitRoll) : s.rng.rollDice(1, 20)[0] ?? 10, b = gE(m, y, g, f), S = { ...a.inventory }, M = p - b.materialsConsumed;
    if (M <= 0 ? delete S[v] : S[v] = M, b.craftedQty > 0) {
      const $ = Vt(S, d, !0) ?? d;
      S[$] = (S[$] ?? 0) + b.craftedQty;
    }
    const E = ld(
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
        inventory: E.inventory,
        artifactCodex: E.artifactCodex,
        equippedWeapon: E.equippedWeapon,
        equippedArmor: E.equippedArmor
      },
      ...E.events.length > 0 ? { events: E.events } : {},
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
function CE(a, i, o) {
  if (i.type === "combat.level_up") {
    const s = typeof i.payload.gained == "number" && Number.isFinite(i.payload.gained) ? Math.max(0, Math.floor(i.payload.gained)) : 0, c = typeof i.payload.evenLevels == "number" && Number.isFinite(i.payload.evenLevels) ? Math.max(0, Math.floor(i.payload.evenLevels)) : 0;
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
        inventory: Ri(f, _a)
      }
    };
  }
  return { nextState: a };
}
function AE(a) {
  const i = Object.entries(a.inventory).slice(0, 6).map(([s, c]) => `${s}×${c}`).join(","), o = Object.entries(a.artifactCodex).slice(0, 4).map(([s, c]) => `${s}(${c.charges}/${c.maxCharges})`).join(",");
  return [
    `武器:${a.equippedWeapon}`,
    `防具:${a.equippedArmor}`,
    ...i ? [`道具:${i}`] : ["道具:空"],
    ...o ? [`器物志:${o}`] : []
  ].join(" | ");
}
function TE() {
  return {
    id: Po,
    version: iE,
    schemaVersion: oE,
    manifest: rE,
    gmPrompt: cE,
    initialState: my,
    migrate: (a) => xE(a),
    extractionSpec: {
      promptHint: fE,
      collectionCaps: {
        inventory: _a,
        artifactCodex: Qo
      },
      validate: yE
    },
    reduce: EE,
    reduceV2: md,
    handleAction: _E,
    handleEvent: CE,
    buildCodexEntries: sE,
    buildDeclarativePanel: uE,
    formatSummary: AE
  };
}
const ki = "atlas", NE = "1.0.0", ME = 1, kE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, gd = 64, hd = 128, pd = 48, jl = 6, vd = 32, gy = 8, tv = 1200, Ol = 240, DE = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], nv = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function yd(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Hn(a, i) {
  return typeof a == "string" && a.length <= i;
}
function OE(a) {
  return typeof a == "string" && DE.includes(a);
}
function bd(a) {
  return a === "normal" || a === "danger";
}
function wE(a) {
  if (!yd(a) || a.name !== void 0 && !Hn(a.name, Ol) || a.dossier !== void 0 && !Hn(a.dossier, tv) || a.rawCard !== void 0 && !Hn(a.rawCard, tv) || a.locked !== void 0 && typeof a.locked != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > Ol)
        return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > gy * 2)
        return !1;
      for (const i of a.keywords)
        if (!Hn(i, 64))
          return !1;
    } else
      return !1;
  return typeof a.name == "string" && a.name.trim().length > 0 || typeof a.rawCard == "string" && a.rawCard.trim().length > 0;
}
function RE(a) {
  return !(!yd(a) || !Hn(a.name, Ol) || a.name.trim().length === 0 || !Hn(a.text, Ol) || a.text.trim().length === 0 || a.time !== void 0 && !Hn(a.time, 64));
}
function jE(a) {
  if (!yd(a))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (a.location !== void 0 && !Hn(a.location, Ol))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (a.locationSummary !== void 0 && !Hn(a.locationSummary, Ol))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (a.time !== void 0 && !Hn(a.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (a.inCombat !== void 0 && typeof a.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (a.danger !== void 0 && !bd(a.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (a.connectedFrom !== void 0 && !Hn(a.connectedFrom, Ol))
    return { ok: !1, reason: "atlas.connectedFrom must be a bounded string." };
  let i;
  if (a.characters !== void 0) {
    if (!Array.isArray(a.characters) || a.characters.length > 16)
      return { ok: !1, reason: "atlas.characters must be an array of <= 16 items." };
    i = [];
    for (const s of a.characters) {
      if (!wE(s))
        return { ok: !1, reason: "atlas.characters contains an invalid character entry." };
      i.push(s);
    }
  }
  let o;
  if (a.loreEvents !== void 0) {
    if (!Array.isArray(a.loreEvents) || a.loreEvents.length > 16)
      return { ok: !1, reason: "atlas.loreEvents must be an array of <= 16 items." };
    o = [];
    for (const s of a.loreEvents) {
      if (!RE(s))
        return { ok: !1, reason: "atlas.loreEvents contains an invalid lore entry." };
      o.push(s);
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
      ...i !== void 0 ? { characters: i } : {},
      ...o !== void 0 ? { loreEvents: o } : {}
    }
  };
}
const zE = /* @__PURE__ */ new Set([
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
]), av = /* @__PURE__ */ new Set([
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
function hy(a) {
  let i = 2166136261;
  for (let o = 0; o < a.length; o++)
    i ^= a.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function tl(a) {
  const i = a.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.replace(/(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: i, quality: s, core: f || c.trim() };
}
function $E(a) {
  return a.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function py(a) {
  const i = a.trim();
  return /地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(i) ? "metro" : /城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(i) ? "castle" : /森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(i) ? "forest" : /港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(i) ? "port" : /遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(i) ? "ruin" : /雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(i) ? "mountain" : /据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(i) ? "town" : "landmark";
}
const Ls = [
  [1, 0],
  [0, -1],
  [-1, 0],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1]
];
function UE(a, i, o) {
  const s = a ? Math.round(a.x) : 0, c = a ? Math.round(a.y) : 0, f = new Set(
    Object.values(o).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`)
  );
  if (!a && !f.has("0,0"))
    return { x: 0, y: 0 };
  const d = i ? parseInt(hy(i), 36) % Ls.length : 0, m = d > 0 ? [...Ls.slice(d), ...Ls.slice(0, d)] : Ls;
  for (const [g, v] of m) {
    const p = s + g, y = c + v;
    if (!f.has(`${p},${y}`))
      return { x: p, y };
  }
  for (let g = 2; g <= 64; g++) {
    for (const [v, p] of m) {
      const y = s + v * g, b = c + p * g;
      if (!f.has(`${y},${b}`))
        return { x: y, y: b };
    }
    for (let v = -g + 1; v <= g - 1; v++) {
      if (v === 0) continue;
      const p = [
        [s + g, c + v],
        [s - g, c + v],
        [s + v, c - g],
        [s + v, c + g]
      ];
      for (const [y, b] of p)
        if (!f.has(`${y},${b}`))
          return { x: y, y: b };
    }
  }
  return { x: s + 65, y: c };
}
function LE(a) {
  const i = a.trim();
  if (!i) return [];
  const o = /* @__PURE__ */ new Set(), s = i.split(/[·•]+/).map((f) => f.trim()).filter(Boolean), c = s.length >= 2 ? s.slice(1).join("·") : i;
  (s.length >= 2 || i.length >= 2 && !av.has(i)) && o.add(i);
  for (const f of c.split(/[·•\-/\\|\s、，,：:]+/).map((d) => d.trim()).filter(Boolean))
    f.length >= 2 && !av.has(f) && o.add(f);
  return o.size === 0 && (i.length >= 3 || s.length >= 2) && o.add(i), [...o];
}
function ou(a, i) {
  const o = [], s = /* @__PURE__ */ new Set(), c = tl(i).core, f = (m, g = !1) => {
    const v = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    v && (!g && (v.length < 2 || zE.has(v)) || s.has(v) || (s.add(v), o.push(v)));
  };
  c.length >= 2 && f(c, !0);
  const d = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const m of d)
    f(m, !1);
  return o.length === 0 && c.length > 0 && f(c, !0), o.slice(0, gy);
}
function BE(a, i = "") {
  const o = a.split(/\r?\n/).map((d) => $E(d.trim())).filter(Boolean);
  let s = "", c = "";
  for (const d of o) {
    if (!s) {
      const g = d.match(/^目标[:：]\s*(.+)$/);
      if (g && g[1]) {
        const v = g[1].replace(/\*\*|__|`/g, "").trim(), p = v.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
        p ? s = p : s = [
          ...v.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)
        ].map((b) => (b[1] ?? "").trim()).filter(
          (b) => b.length > 0 && !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(b)
        )[0] ?? v.replace(/[\[【（(\]】）)]/g, "").trim();
        continue;
      }
    }
    const m = d.match(/^触发词[:：]\s*(.+)$/);
    m && m[1] && (c = m[1].replace(/\*\*|__|`/g, "").trim());
  }
  const f = tl(s || i).core || s || i || `角色_${hy(a)}`;
  return {
    name: f,
    keywords: ou(c, f),
    dossier: o.join(`
`)
  };
}
function ji(a, i, o = jl) {
  const s = a ? [...a] : [];
  for (const c of i ?? []) {
    const f = c.text.trim();
    if (!f) continue;
    const d = c.time.trim() || "近期";
    s.some((m) => m.time === d && m.text === f) || s.push({ time: d, text: f });
  }
  return s.length > o ? s.slice(-o) : s;
}
function Qs(a, i, o = !0) {
  const s = i.trim(), c = tl(s).core;
  if (!c) return null;
  if (Object.prototype.hasOwnProperty.call(a, s)) return s;
  const f = Object.keys(a), d = f.find((m) => tl(m).core === c);
  if (d) return d;
  if (o && c.length >= 2) {
    const m = f.filter((g) => {
      const v = tl(g).core;
      return v.length >= 2 && (v.includes(c) || c.includes(v));
    });
    if (m.length === 1 && m[0] !== void 0)
      return m[0];
  }
  return null;
}
function HE(a, i) {
  const o = [];
  for (const s of Object.values(a.nodes)) {
    const c = LE(s.name);
    if (c.length === 0)
      continue;
    const f = s.summary ? ` ${s.summary}` : " 已探索地标", d = s.danger === "danger" ? " [曾发生交锋]" : "";
    o.push({
      id: `${ki}:loc:${s.name}`,
      pluginId: ki,
      scope: "global",
      keys: c,
      priority: 50,
      content: `[LOC_DOSSIER // ${s.name}]${f}${d}`,
      tags: ["atlas", "location", s.biome, s.danger]
    });
  }
  for (const s of Object.values(a.roster)) {
    const c = ou(s.keywords, s.name);
    if (c.length === 0)
      continue;
    const f = s.chronicle.length > 0 ? `
【近期经历】
${s.chronicle.map((d) => `- [${d.time || "近期"}] ${d.text}`).join(`
`)}` : "";
    o.push({
      id: `${ki}:char:${s.name}`,
      pluginId: ki,
      scope: "global",
      keys: c,
      priority: 52,
      content: `[CHAR_DOSSIER // ${s.name}]
${s.dossier}${f}`,
      tags: ["atlas", "character"]
    });
  }
  return o;
}
function qE(a, i) {
  const o = Object.values(a.nodes), s = Object.values(a.roster), c = Object.keys(a.pendingLore).length, f = a.currentLocation ? a.nodes[a.currentLocation] : void 0, d = f ? nv[f.biome].label : "未记录", m = o.slice(0, 12).map((v) => ({
    id: v.name,
    label: `${v.name === a.currentLocation ? "★ " : ""}${v.name}`,
    detail: `${nv[v.biome].label}${v.danger === "danger" ? " · ⚠曾交锋" : ""}${v.summary ? ` · ${v.summary.slice(0, 32)}` : ""}`,
    action: {
      label: v.name === a.currentLocation ? "当前" : "前往",
      actionType: "travel_to",
      params: { location: v.name },
      disabled: v.name === a.currentLocation,
      tone: v.name === a.currentLocation ? "default" : "primary"
    }
  })), g = s.slice(0, 12).map((v) => ({
    id: v.name,
    label: `${v.locked ? "📌 " : ""}${v.name}`,
    detail: v.keywords.length > 0 ? `触发词: ${v.keywords.join(", ")} · 经历 ${v.chronicle.length} 条` : `经历 ${v.chronicle.length} 条`,
    action: {
      label: v.locked ? "取消保留" : "永久保留",
      actionType: "toggle_character_lock",
      params: { name: v.name },
      tone: v.locked ? "warning" : "default"
    }
  }));
  return {
    panelId: "atlas-summary",
    pluginId: ki,
    title: "🗺️ 地图与角色志",
    subtitle: a.currentLocation ? `当前位置：${a.currentLocation}（${d}）` : "尚未记录已探索地标",
    order: 40,
    badge: `${o.length} 地标 · ${s.length} 角色`,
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
            value: `${o.length} 节点 / ${a.edges.length} 路径`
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
const IE = [
  "【地图与角色志规范】",
  "- 地点命名采用「大区域·具体场所」（如「灰烬港·锈锚酒馆」），避免仅写泛词（如「大厅」「森林」）。",
  "- 重要人物首次正式登场或身份蜕变时，使用 <character> 块记录「目标」「触发词」与核心微雕设定。",
  "- 角色关键经历与阵营变化在剧情中自然呈现，由副通道沉淀入编年史。"
].join(`
`), VE = [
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
function xa(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function ru(a) {
  const i = a.trim();
  return i.length === 0 || i === "无" || i === "未知";
}
function vy(a, i, o) {
  return a.some(
    (s) => s.from === i && s.to === o || s.from === o && s.to === i
  );
}
function yy(a) {
  var o;
  const i = Object.values(a);
  return i.length === 0 ? "" : (i.sort((s, c) => c.visitCount !== s.visitCount ? c.visitCount - s.visitCount : s.name < c.name ? -1 : s.name > c.name ? 1 : 0), ((o = i[0]) == null ? void 0 : o.name) ?? "");
}
function xd(a, i, o) {
  var b, S;
  const s = i.trim();
  if (ru(s))
    return { state: a, locationChanged: !1 };
  const c = ((b = o.time) == null ? void 0 : b.trim()) || "未知", f = ((S = o.summary) == null ? void 0 : S.trim()) ?? "", d = o.inCombat === !0 || o.danger === "danger", m = { ...a.nodes };
  let g = [...a.edges];
  const v = o.connectedFrom && m[o.connectedFrom.trim()] ? o.connectedFrom.trim() : a.currentLocation && m[a.currentLocation] ? a.currentLocation : null, p = m[s];
  if (p)
    m[s] = {
      ...p,
      danger: d ? "danger" : o.danger ?? p.danger,
      summary: f.length > 0 ? f : p.summary,
      lastTime: c !== "未知" ? c : p.lastTime,
      visitCount: p.visitCount + 1
    };
  else {
    if (Object.keys(m).length >= gd)
      return { state: a, locationChanged: !1 };
    const M = v ? m[v] ?? null : null, E = UE(M, s, m);
    m[s] = {
      name: s,
      x: E.x,
      y: E.y,
      biome: py(s),
      danger: d ? "danger" : "normal",
      summary: f,
      firstTime: c,
      lastTime: c,
      visitCount: 1,
      locked: !1
    };
  }
  v && v !== s && m[v] && g.length < hd && !vy(g, v, s) && (g = [...g, { from: v, to: s }]);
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
function by(a, i) {
  const o = typeof i.rawCard == "string" && i.rawCard.trim().length > 0 ? BE(i.rawCard, i.name ?? "") : null, s = (i.name ?? (o == null ? void 0 : o.name) ?? "").trim();
  if (!s)
    return { state: a, charName: null };
  const c = tl(s).core || s, d = Qs(a.roster, s, !1) ?? c, m = a.roster[d];
  if (!m && Object.keys(a.roster).length >= pd)
    return { state: a, charName: null };
  const g = ou(
    i.keywords ?? (o == null ? void 0 : o.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    d
  ), v = (i.dossier ?? (o == null ? void 0 : o.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), p = typeof i.locked == "boolean" ? i.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...a.pendingLore
  };
  let b = [];
  const S = Object.keys(a.roster).filter(($) => $ !== d).map(($) => tl($).core);
  for (const $ of Object.keys(y)) {
    const W = $ === c || $ === d, C = !W && c.length >= 2 && $.length >= 2 && (c.includes($) || $.includes(c)) && !S.some(
      (_) => _.length > 0 && (_ === $ || _.includes($) || $.includes(_))
    );
    (W || C) && (b = ji(
      b,
      y[$],
      jl
    ), delete y[$]);
  }
  const M = ji(
    m == null ? void 0 : m.chronicle,
    b,
    jl
  ), E = {
    ...a.roster,
    [d]: {
      name: d,
      keywords: g,
      dossier: v,
      chronicle: M,
      locked: p
    }
  };
  return {
    state: {
      ...a,
      roster: E,
      pendingLore: y
    },
    charName: d
  };
}
function Sd(a, i) {
  var m;
  const o = i.text.trim(), s = tl(i.name).core;
  if (!s || !o)
    return a;
  const c = ((m = i.time) == null ? void 0 : m.trim()) || "近期", f = Qs(a.roster, i.name, !0);
  if (f) {
    const g = a.roster[f];
    if (!g) return a;
    const v = ji(
      g.chronicle,
      [{ time: c, text: o }],
      jl
    );
    return {
      ...a,
      roster: {
        ...a.roster,
        [f]: {
          ...g,
          chronicle: v
        }
      }
    };
  }
  const d = {
    ...a.pendingLore
  };
  return !Object.prototype.hasOwnProperty.call(d, s) && Object.keys(d).length >= vd ? a : (d[s] = ji(
    d[s],
    [{ time: c, text: o }],
    jl
  ), {
    ...a,
    pendingLore: d
  });
}
function xy() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function GE(a) {
  if (!xa(a))
    return xy();
  const i = {};
  if (xa(a.nodes))
    for (const [m, g] of Object.entries(a.nodes).slice(0, gd)) {
      if (!xa(g)) continue;
      const v = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!v) continue;
      const p = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      i[v] = {
        name: v,
        x: p,
        y,
        biome: OE(g.biome) ? g.biome : py(v),
        danger: bd(g.danger) ? g.danger : "normal",
        summary: typeof g.summary == "string" ? g.summary : "",
        firstTime: typeof g.firstTime == "string" ? g.firstTime : "未知",
        lastTime: typeof g.lastTime == "string" ? g.lastTime : "未知",
        visitCount: typeof g.visitCount == "number" && Number.isFinite(g.visitCount) && g.visitCount >= 1 ? Math.floor(g.visitCount) : 1,
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const o = [];
  if (Array.isArray(a.edges))
    for (const m of a.edges) {
      if (o.length >= hd) break;
      if (!xa(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", v = typeof m.to == "string" ? m.to.trim() : "";
      !g || !v || g === v || !i[g] || !i[v] || vy(o, g, v) || o.push({ from: g, to: v });
    }
  const s = {};
  if (xa(a.roster))
    for (const [m, g] of Object.entries(a.roster).slice(0, pd)) {
      if (!xa(g)) continue;
      const v = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!v) continue;
      const p = Array.isArray(g.keywords) ? g.keywords.filter((b) => typeof b == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(xa).map((b) => ({
        time: typeof b.time == "string" ? b.time : "近期",
        text: typeof b.text == "string" ? b.text : ""
      })).filter((b) => b.text.trim().length > 0) : [];
      s[v] = {
        name: v,
        keywords: ou(p, v),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: ji([], y, jl),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const c = {};
  if (xa(a.pendingLore))
    for (const [m, g] of Object.entries(a.pendingLore).slice(
      0,
      vd
    )) {
      if (!Array.isArray(g)) continue;
      const v = g.filter(xa).map((p) => ({
        time: typeof p.time == "string" ? p.time : "近期",
        text: typeof p.text == "string" ? p.text : ""
      })).filter((p) => p.text.trim().length > 0);
      v.length > 0 && (c[m] = ji([], v, jl));
    }
  const f = typeof a.currentLocation == "string" ? a.currentLocation.trim() : "";
  return {
    currentLocation: f && i[f] ? f : yy(i),
    nodes: i,
    edges: o,
    roster: s,
    pendingLore: c
  };
}
function Sy(a, i) {
  let o = a;
  if (typeof i.location == "string" && !ru(i.location))
    o = xd(o, i.location, {
      ...i.locationSummary !== void 0 ? { summary: i.locationSummary } : {},
      ...i.time !== void 0 ? { time: i.time } : {},
      ...i.inCombat !== void 0 ? { inCombat: i.inCombat } : {},
      ...i.danger !== void 0 ? { danger: i.danger } : {},
      ...i.connectedFrom !== void 0 ? { connectedFrom: i.connectedFrom } : {}
    }).state;
  else if ((i.inCombat === !0 || i.danger === "danger") && o.currentLocation && o.nodes[o.currentLocation]) {
    const s = o.nodes[o.currentLocation];
    s && s.danger !== "danger" && (o = {
      ...o,
      nodes: {
        ...o.nodes,
        [s.name]: { ...s, danger: "danger" }
      }
    });
  }
  if (i.characters)
    for (const s of i.characters)
      o = by(o, s).state;
  if (i.loreEvents)
    for (const s of i.loreEvents)
      o = Sd(o, s);
  return o;
}
function YE(a, i, o) {
  const s = Sy(a, i), c = [];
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
function XE(a, i, o, s) {
  switch (i) {
    case "travel_to":
    case "select_location": {
      const c = typeof o.location == "string" ? o.location.trim() : "";
      if (ru(c))
        return { rejected: !0, reason: "地点名称不能为空或无效。" };
      const f = typeof o.summary == "string" ? o.summary : void 0, d = typeof o.time == "string" ? o.time : void 0, m = bd(o.danger) ? o.danger : void 0, g = typeof o.connectedFrom == "string" ? o.connectedFrom : void 0, { state: v, locationChanged: p } = xd(a, c, {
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
      ], b = p ? [
        {
          type: "atlas.location.changed",
          payload: { from: a.currentLocation, to: c }
        }
      ] : [];
      return {
        nextState: v,
        actionFacts: y,
        ...b.length > 0 ? { events: b } : {}
      };
    }
    case "remove_location": {
      const c = typeof o.location == "string" ? o.location.trim() : "", f = a.nodes[c];
      if (!f)
        return { rejected: !0, reason: `地标「${c}」不存在。` };
      if (f.locked)
        return { rejected: !0, reason: `地标「${c}」已锁定，请先解锁再移除。` };
      const d = { ...a.nodes };
      delete d[c];
      const m = a.edges.filter(
        (v) => v.from !== c && v.to !== c
      ), g = a.currentLocation === c ? yy(d) : a.currentLocation;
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
      const c = typeof o.location == "string" ? o.location.trim() : "", f = a.nodes[c];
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
      const c = typeof o.rawCard == "string" ? o.rawCard : void 0, f = typeof o.name == "string" ? o.name : void 0, d = typeof o.dossier == "string" ? o.dossier : void 0, m = typeof o.locked == "boolean" ? o.locked : void 0, g = Array.isArray(o.keywords) ? o.keywords.filter((y) => typeof y == "string") : typeof o.keywords == "string" ? o.keywords : void 0, { state: v, charName: p } = by(a, {
        ...c !== void 0 ? { rawCard: c } : {},
        ...f !== void 0 ? { name: f } : {},
        ...d !== void 0 ? { dossier: d } : {},
        ...m !== void 0 ? { locked: m } : {},
        ...g !== void 0 ? { keywords: g } : {}
      });
      return p ? {
        nextState: v,
        actionFacts: [
          {
            summary: `收录角色「${p}」`,
            tags: ["atlas", "roster"],
            payload: { name: p }
          }
        ]
      } : { rejected: !0, reason: "角色建档缺少有效名称或超出角色志上限。" };
    }
    case "append_lore": {
      const c = typeof o.name == "string" ? o.name.trim() : "", f = typeof o.text == "string" ? o.text.trim() : "", d = typeof o.time == "string" ? o.time.trim() : void 0;
      return !c || !f ? { rejected: !0, reason: "追加角色经历需要有效的角色名与内容。" } : {
        nextState: Sd(a, {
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = Qs(a.roster, c, !1);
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = Qs(a.roster, c, !1);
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
      return { rejected: !0, reason: `未知的 atlas 动作类型: ${i}` };
  }
}
function PE(a, i, o) {
  if (i.type === "mvu.location.changed" || i.type === "atlas.record_location") {
    const s = typeof i.payload.location == "string" ? i.payload.location : typeof i.payload.to == "string" ? i.payload.to : "";
    if (ru(s))
      return { nextState: a };
    const c = typeof i.payload.summary == "string" ? i.payload.summary : void 0, f = typeof i.payload.time == "string" ? i.payload.time : void 0, d = i.payload.inCombat === !0, { state: m } = xd(a, s, {
      ...c !== void 0 ? { summary: c } : {},
      ...f !== void 0 ? { time: f } : {},
      ...d ? { inCombat: !0 } : {}
    });
    return { nextState: m };
  }
  if (i.type === "combat.started" || i.type === "combat.closed" || i.type === "damage_taken") {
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
  if (i.type === "mvu.lore.emitted" || i.type === "atlas.append_lore") {
    const s = typeof i.payload.name == "string" ? i.payload.name : "", c = typeof i.payload.text == "string" ? i.payload.text : "", f = typeof i.payload.time == "string" ? i.payload.time : void 0;
    return !s.trim() || !c.trim() ? { nextState: a } : {
      nextState: Sd(a, {
        name: s,
        text: c,
        ...f !== void 0 ? { time: f } : {}
      })
    };
  }
  return { nextState: a };
}
function QE(a) {
  const i = Object.keys(a.nodes).length, o = Object.keys(a.roster).length, s = a.currentLocation || "未记录", c = a.currentLocation ? a.nodes[a.currentLocation] : void 0, f = (c == null ? void 0 : c.danger) === "danger" ? "(交锋区)" : "";
  return `位置:${s}${f} | 已探:${i}点/${a.edges.length}路 | 角色志:${o}人`;
}
function KE() {
  return {
    id: ki,
    version: NE,
    schemaVersion: ME,
    manifest: kE,
    gmPrompt: IE,
    initialState: xy,
    migrate: (a) => GE(a),
    extractionSpec: {
      promptHint: VE,
      collectionCaps: {
        nodes: gd,
        edges: hd,
        roster: pd,
        pendingLore: vd
      },
      validate: jE
    },
    reduce: Sy,
    reduceV2: YE,
    handleAction: XE,
    handleEvent: PE,
    buildCodexEntries: HE,
    buildDeclarativePanel: qE,
    formatSummary: QE
  };
}
const Di = "memory-codex", ZE = "1.0.0", FE = 1, JE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description: "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。"
};
function WE(a, i) {
  return a.realmId ? i !== null && a.realmId === i : !0;
}
function e_(a, i) {
  var m;
  const o = ((m = i.activeRealm) == null ? void 0 : m.realmId) ?? null, s = a.records.filter(
    (g) => WE(g, o)
  );
  if (s.length === 0)
    return [];
  const c = [], f = s.slice(-a.recentWindow), d = new Set(f.map((g) => g.id));
  if (f.length > 0) {
    const g = f.map(
      (v) => `- [${v.time}] ${v.title}：${v.summary}`
    );
    c.push({
      id: `${Di}:recent-window`,
      pluginId: Di,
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
      id: `${Di}:rec:${g.id}`,
      pluginId: Di,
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
const zi = 80, Ey = 8, Ed = 4, Ko = 1, Zo = 10, _d = 80, Cd = 360;
function _y(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function er(a) {
  return a === 1 || a === 2 || a === 3;
}
function su(a) {
  return Number.isFinite(a) ? Math.max(
    Ko,
    Math.min(Zo, Math.floor(a))
  ) : Ed;
}
function id(a, i) {
  const o = [], s = /* @__PURE__ */ new Set(), c = (d) => {
    const m = d.trim();
    m.length < 2 || m.length > 48 || s.has(m) || (s.add(m), o.push(m));
  }, f = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const d of f)
    c(d);
  return o.length === 0 && c(i), o.slice(0, Ey);
}
function t_(a) {
  if (!_y(a) || typeof a.title != "string" || a.title.trim().length === 0 || a.title.length > _d || typeof a.summary != "string" || a.summary.trim().length === 0 || a.summary.length > Cd || a.id !== void 0 && (typeof a.id != "string" || a.id.trim().length === 0 || a.id.length > 64) || a.importance !== void 0 && !er(a.importance) || a.pinned !== void 0 && typeof a.pinned != "boolean" || a.time !== void 0 && (typeof a.time != "string" || a.time.length > 64) || a.realmScoped !== void 0 && typeof a.realmScoped != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > 240) return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > Ey * 2) return !1;
      for (const i of a.keywords)
        if (typeof i != "string" || i.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function n_(a) {
  if (!_y(a))
    return { ok: !1, reason: "memory-codex delta must be a plain object." };
  let i;
  if (a.entries !== void 0) {
    if (!Array.isArray(a.entries) || a.entries.length > 12)
      return { ok: !1, reason: "memory-codex.entries must be an array of <= 12 items." };
    i = [];
    for (const s of a.entries) {
      if (!t_(s))
        return { ok: !1, reason: "memory-codex.entries contains an invalid entry." };
      i.push(s);
    }
  }
  let o;
  if (a.recentWindow !== void 0) {
    if (typeof a.recentWindow != "number" || !Number.isFinite(a.recentWindow) || a.recentWindow < Ko || a.recentWindow > Zo)
      return {
        ok: !1,
        reason: `memory-codex.recentWindow must be between ${Ko} and ${Zo}.`
      };
    o = Math.floor(a.recentWindow);
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { entries: i } : {},
      ...o !== void 0 ? { recentWindow: o } : {}
    }
  };
}
function a_(a, i) {
  const o = a.records.filter((c) => c.pinned).length, s = [...a.records].reverse().slice(0, 12).map((c) => ({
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
    pluginId: Di,
    title: "🧠 剧情记忆库",
    subtitle: `已沉淀 ${a.records.length}/${zi} 条 · 置顶 ${o} 条`,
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
            max: zi,
            unit: "条"
          },
          {
            kind: "key_value",
            label: "最近常驻窗口 / 置顶数",
            value: `${a.recentWindow} 条 / ${o} 置顶`
          },
          {
            kind: "action_row",
            actions: [
              {
                label: "窗口 -1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.max(Ko, a.recentWindow - 1) },
                disabled: a.recentWindow <= Ko
              },
              {
                label: "窗口 +1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.min(Zo, a.recentWindow + 1) },
                disabled: a.recentWindow >= Zo,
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
const l_ = [
  "【剧情记忆与连续性规范】",
  "- 引用已召回的 [RECENT_MEMORY] 与 [MEMORY // ...] 关键事实，保持承诺、因果与伏笔前后一致。",
  "- 无需在正文输出记忆归档标签，关键事件摘要由副通道自动沉淀。"
].join(`
`), i_ = [
  "memory-codex 插件增量 JSON 字段：",
  "- entries?: Array<{ title: string; summary: string; keywords?: string[]; importance?: 1 | 2 | 3; pinned?: boolean; time?: string; realmScoped?: boolean }>",
  "- recentWindow?: number（最近常驻召回窗口 1..10）"
].join(`
`);
function lv(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Cy(a) {
  if (a.length <= zi)
    return a;
  const i = [...a];
  for (; i.length > zi; ) {
    let o = -1, s = 4;
    for (let c = 0; c < i.length; c++) {
      const f = i[c];
      if (!(!f || f.pinned) && f.importance < s && (s = f.importance, o = c, s === 1))
        break;
    }
    o < 0 && (o = 0), i.splice(o, 1);
  }
  return i;
}
function Fo(a, i, o, s) {
  var M, E;
  const c = i.title.trim().slice(0, _d), f = i.summary.trim().slice(0, Cd);
  if (!c || !f)
    return { state: a, record: null };
  const d = ((M = i.time) == null ? void 0 : M.trim()) || `T${o}`, m = er(i.importance) ? i.importance : 2, g = i.pinned === !0, v = id(i.keywords, c), p = i.realmScoped === !0 && s ? s : void 0, y = a.records.findIndex(
    ($) => i.id !== void 0 && $.id === i.id || $.title === c && $.summary === f
  );
  if (y >= 0) {
    const $ = a.records[y];
    if (!$) return { state: a, record: null };
    const W = {
      ...$,
      time: d,
      keywords: i.keywords !== void 0 ? id(i.keywords, c) : $.keywords,
      importance: i.importance !== void 0 ? i.importance : $.importance,
      pinned: i.pinned !== void 0 ? i.pinned : $.pinned
    }, C = [...a.records];
    return C[y] = W, {
      state: { ...a, records: C },
      record: W
    };
  }
  const S = {
    id: ((E = i.id) == null ? void 0 : E.trim()) || `mem_${a.nextSeq}`,
    turn: o,
    time: d,
    title: c,
    summary: f,
    keywords: v,
    importance: m,
    pinned: g,
    ...p !== void 0 ? { realmId: p } : {}
  };
  return {
    state: {
      ...a,
      nextSeq: a.nextSeq + 1,
      records: Cy([...a.records, S])
    },
    record: S
  };
}
function Ay() {
  return {
    records: [],
    recentWindow: Ed,
    nextSeq: 1
  };
}
function o_(a) {
  if (!lv(a))
    return Ay();
  const i = [];
  if (Array.isArray(a.records)) {
    let c = 1;
    for (const f of a.records) {
      if (!lv(f)) continue;
      const d = typeof f.title == "string" ? f.title.trim().slice(0, _d) : "", m = typeof f.summary == "string" ? f.summary.trim().slice(0, Cd) : "";
      if (!d || !m) continue;
      const g = typeof f.id == "string" && f.id.trim().length > 0 ? f.id.trim() : `mem_${c++}`, v = typeof f.turn == "number" && Number.isFinite(f.turn) && f.turn >= 0 ? Math.floor(f.turn) : 0, p = Array.isArray(f.keywords) ? f.keywords.filter((b) => typeof b == "string") : void 0, y = typeof f.realmId == "string" && f.realmId.trim().length > 0 ? f.realmId.trim() : void 0;
      i.push({
        id: g,
        turn: v,
        time: typeof f.time == "string" ? f.time : `T${v}`,
        title: d,
        summary: m,
        keywords: id(p, d),
        importance: er(f.importance) ? f.importance : 2,
        pinned: f.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const o = typeof a.recentWindow == "number" ? su(a.recentWindow) : Ed, s = typeof a.nextSeq == "number" && Number.isFinite(a.nextSeq) && a.nextSeq > i.length ? Math.floor(a.nextSeq) : i.length + 1;
  return {
    records: Cy(i),
    recentWindow: o,
    nextSeq: s
  };
}
function r_(a, i) {
  let o = a;
  if (typeof i.recentWindow == "number" && (o = {
    ...o,
    recentWindow: su(i.recentWindow)
  }), i.entries)
    for (const s of i.entries)
      o = Fo(o, s, o.nextSeq, null).state;
  return o;
}
function s_(a, i, o) {
  var c;
  let s = a;
  if (typeof i.recentWindow == "number" && (s = {
    ...s,
    recentWindow: su(i.recentWindow)
  }), i.entries) {
    const f = ((c = o.activeRealm) == null ? void 0 : c.realmId) ?? null;
    for (const d of i.entries)
      s = Fo(
        s,
        d,
        o.logicalClock.turn,
        f
      ).state;
  }
  return { nextState: s };
}
function u_(a, i, o, s) {
  var c;
  switch (i) {
    case "add_memory": {
      const f = typeof o.title == "string" ? o.title.trim() : "", d = typeof o.summary == "string" ? o.summary.trim() : "";
      if (!f || !d)
        return { rejected: !0, reason: "新增记忆需要有效的标题与摘要。" };
      const m = Array.isArray(o.keywords) ? o.keywords.filter((M) => typeof M == "string") : typeof o.keywords == "string" ? o.keywords : void 0, g = er(o.importance) ? o.importance : 2, v = o.pinned === !0, p = typeof o.time == "string" ? o.time : void 0, y = o.realmScoped === !0, { state: b, record: S } = Fo(
        a,
        {
          title: f,
          summary: d,
          importance: g,
          pinned: v,
          realmScoped: y,
          ...m !== void 0 ? { keywords: m } : {},
          ...p !== void 0 ? { time: p } : {}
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
      const f = typeof o.id == "string" ? o.id.trim() : "", d = a.records.findIndex((p) => p.id === f);
      if (d < 0)
        return { rejected: !0, reason: `未找到记忆条目: ${f}` };
      const m = a.records[d];
      if (!m)
        return { rejected: !0, reason: `未找到记忆条目: ${f}` };
      const g = !m.pinned, v = [...a.records];
      return v[d] = { ...m, pinned: g }, {
        nextState: { ...a, records: v },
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
      const f = typeof o.id == "string" ? o.id.trim() : "", d = a.records.find((m) => m.id === f);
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
      const f = o.recentWindow;
      if (typeof f != "number" || !Number.isFinite(f))
        return { rejected: !0, reason: "最近窗口大小必须为有限数字。" };
      const d = su(f);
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
      return { rejected: !0, reason: `未知的 memory-codex 动作类型: ${i}` };
  }
}
function c_(a, i, o) {
  var s, c;
  if (i.type === "memory.record") {
    const f = typeof i.payload.title == "string" ? i.payload.title.trim() : "", d = typeof i.payload.summary == "string" ? i.payload.summary.trim() : "";
    if (!f || !d)
      return { nextState: a };
    const m = Array.isArray(i.payload.keywords) ? i.payload.keywords.filter((b) => typeof b == "string") : typeof i.payload.keywords == "string" ? i.payload.keywords : void 0, g = er(i.payload.importance) ? i.payload.importance : 2, v = i.payload.pinned === !0, p = i.payload.realmScoped === !0, { state: y } = Fo(
      a,
      {
        title: f,
        summary: d,
        importance: g,
        pinned: v,
        realmScoped: p,
        ...m !== void 0 ? { keywords: m } : {}
      },
      o.logicalClock.turn,
      ((s = o.activeRealm) == null ? void 0 : s.realmId) ?? null
    );
    return { nextState: y };
  }
  if (i.type === "mvu.baseline.collapsed") {
    const f = typeof i.payload.displayName == "string" ? i.payload.displayName : typeof i.payload.key == "string" ? i.payload.key : "底线", { state: d } = Fo(
      a,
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
  return { nextState: a };
}
function f_(a) {
  const i = a.records.filter((c) => c.pinned).length, o = a.records[a.records.length - 1], s = o ? ` | 最新:${o.title}` : "";
  return `记忆:${a.records.length}/${zi}(置顶${i}|窗口${a.recentWindow})${s}`;
}
function d_() {
  return {
    id: Di,
    version: ZE,
    schemaVersion: FE,
    manifest: JE,
    gmPrompt: l_,
    initialState: Ay,
    migrate: (a) => o_(a),
    extractionSpec: {
      promptHint: i_,
      collectionCaps: {
        records: zi
      },
      validate: n_
    },
    reduce: r_,
    reduceV2: s_,
    handleAction: u_,
    handleEvent: c_,
    buildCodexEntries: e_,
    buildDeclarativePanel: a_,
    formatSummary: f_
  };
}
const Ty = 145, Ny = 86, m_ = 0.45, g_ = 2.4, h_ = 30, Ks = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function Sa(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function p_(a) {
  if (!Sa(a))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const i = {};
  if (Sa(a.nodes))
    for (const [d, m] of Object.entries(a.nodes)) {
      if (!Sa(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const v = typeof m.x == "number" && Number.isFinite(m.x) ? m.x : 0, p = typeof m.y == "number" && Number.isFinite(m.y) ? m.y : 0;
      i[g] = {
        name: g,
        x: v,
        y: p,
        biome: typeof m.biome == "string" ? m.biome : "landmark",
        danger: m.danger === "danger" ? "danger" : "normal",
        summary: typeof m.summary == "string" ? m.summary : "",
        firstTime: typeof m.firstTime == "string" ? m.firstTime : "未知",
        lastTime: typeof m.lastTime == "string" ? m.lastTime : "未知",
        locked: m.locked === !0
      };
    }
  const o = [];
  if (Array.isArray(a.edges))
    for (const d of a.edges) {
      if (!Sa(d)) continue;
      const m = typeof d.from == "string" ? d.from : "", g = typeof d.to == "string" ? d.to : "";
      m && g && i[m] && i[g] && o.push({ from: m, to: g });
    }
  const s = {};
  if (Sa(a.roster))
    for (const [d, m] of Object.entries(a.roster)) {
      if (!Sa(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const v = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], p = Array.isArray(m.chronicle) ? m.chronicle.filter(Sa).map((y) => ({
        time: typeof y.time == "string" ? y.time : "近期",
        text: typeof y.text == "string" ? y.text : ""
      })).filter((y) => y.text.trim().length > 0) : [];
      s[g] = {
        name: g,
        keywords: v,
        dossier: typeof m.dossier == "string" ? m.dossier : "",
        chronicle: p,
        locked: m.locked === !0
      };
    }
  const c = Sa(a.pendingLore) ? Object.keys(a.pendingLore).filter((d) => {
    const m = a.pendingLore && Sa(a.pendingLore) ? a.pendingLore[d] : null;
    return Array.isArray(m) && m.length > 0;
  }) : [];
  return {
    currentLocation: typeof a.currentLocation == "string" ? a.currentLocation.trim() : "",
    nodes: i,
    edges: o,
    roster: s,
    pendingLoreKeys: c
  };
}
function v_(a, i = 10) {
  const o = a.trim();
  if (o.length <= i) return o;
  const s = o.split(/[·•]+/).map((c) => c.trim()).filter(Boolean);
  if (s.length >= 2) {
    let c = s[s.length - 1] ?? o;
    for (let f = s.length - 2; f >= 1; f--) {
      const d = s[f];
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
function y_(a) {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const s of a) {
    const c = v_(s.name, 10);
    i.set(s.name, c), o.set(c, (o.get(c) ?? 0) + 1);
  }
  for (const s of a) {
    const c = i.get(s.name) ?? s.name;
    if ((o.get(c) ?? 0) <= 1) continue;
    const f = s.name.trim().split(/[·•]+/).map((m) => m.trim()).filter(Boolean), d = f[0];
    if (f.length >= 2 && d) {
      const g = `${d.slice(0, 2)}·${c}`;
      i.set(
        s.name,
        g.length > 10 ? `${g.slice(0, 9)}…` : g
      );
    }
  }
  return i;
}
function Bs(a) {
  return Number.isFinite(a) ? Math.min(
    g_,
    Math.max(m_, Number(a.toFixed(2)))
  ) : 1;
}
function Gs(a, i, o, s, c) {
  const f = s / 2, d = c / 2;
  return [
    f + (a * Ty - o.camX) * o.zoom,
    d + (i * Ny - o.camY) * o.zoom
  ];
}
function b_(a, i, o, s, c, f, d = h_) {
  let m = null, g = d;
  for (const v of o) {
    const [p, y] = Gs(
      v.x,
      v.y,
      s,
      c,
      f
    ), b = Math.hypot(a - p, i - y);
    b < g && (g = b, m = v);
  }
  return m;
}
const x_ = "view-atlas-canvas", S_ = "atlas";
function E_(a) {
  const i = a.ownerDocument.defaultView;
  if (!i || typeof i.getComputedStyle != "function")
    return {
      bg: "#050d08",
      gold: "#ffcc00",
      goldHi: "#ffe97d",
      cyan: "#38f2ff",
      crimson: "#ff2e55",
      txt: "#f4fce8"
    };
  const o = i.getComputedStyle(a), s = (c, f) => (o.getPropertyValue(c) || "").trim() || f;
  return {
    bg: s("--mvu-bg", "#050d08"),
    gold: s("--mvu-gold", "#ffcc00"),
    goldHi: s("--mvu-gold-hi", "#ffe97d"),
    cyan: s("--mvu-cyan", "#38f2ff"),
    crimson: s("--mvu-crimson", "#ff2e55"),
    txt: s("--mvu-txt", "#f4fce8")
  };
}
function iv(a) {
  if (!a) return 0;
  let i = 0;
  const o = a.querySelectorAll("canvas");
  for (const s of o)
    s.width = 0, s.height = 0, i += 1;
  return i;
}
function ov(a, i, o, s) {
  if (!a.isConnected) return;
  const c = a.getContext("2d", { alpha: !1 });
  if (!c) return;
  const f = a.getBoundingClientRect(), d = Math.max(120, Math.round(f.width || 300)), m = Math.max(120, Math.round(f.height || 240)), g = i.ownerDocument.defaultView, v = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), p = Math.round(d * v), y = Math.round(m * v);
  (a.width !== p || a.height !== y) && (a.width = p, a.height = y);
  const b = E_(i);
  c.setTransform(v, 0, 0, v, 0, 0), c.fillStyle = b.bg, c.fillRect(0, 0, d, m), c.save(), c.globalAlpha = 0.45, c.strokeStyle = b.gold, c.lineWidth = 1.5, c.beginPath();
  for (const E of o.edges) {
    const $ = o.nodes[E.from], W = o.nodes[E.to];
    if (!$ || !W) continue;
    const [C, _] = Gs($.x, $.y, s, d, m), [U, w] = Gs(W.x, W.y, s, d, m);
    c.moveTo(C, _), c.lineTo(U, w);
  }
  c.stroke(), c.restore();
  const S = Object.values(o.nodes), M = y_(S);
  c.textAlign = "center";
  for (const E of S) {
    const [$, W] = Gs(E.x, E.y, s, d, m);
    if ($ < -90 || $ > d + 90 || W < -40 || W > m + 40) continue;
    const C = E.name === o.currentLocation, _ = E.name === s.selectedLoc, U = Ks[E.biome] ?? Ks.landmark;
    U && (_ && (c.strokeStyle = b.cyan, c.lineWidth = 1.5, c.beginPath(), c.arc($, W, 12.5, 0, Math.PI * 2), c.stroke()), c.fillStyle = C ? b.gold : E.danger === "danger" ? "#2c0b12" : U.fill, c.strokeStyle = C ? b.goldHi : E.danger === "danger" ? b.crimson : U.stroke, c.lineWidth = C ? 2.2 : 1.6, c.beginPath(), c.arc($, W, 9, 0, Math.PI * 2), c.fill(), c.stroke(), c.font = "800 9px monospace", c.fillStyle = C ? b.bg : E.danger === "danger" ? "#ff859d" : U.stroke, c.fillText(U.sym, $, W + 3), c.font = "700 11px monospace", c.fillStyle = C ? b.gold : _ ? b.cyan : b.txt, c.fillText(M.get(E.name) ?? E.name, $, W + 22));
  }
}
function __(a = {}) {
  const i = a.id ?? x_, o = a.pluginId ?? S_, s = a.slot ?? "drawer_tab", c = a.title ?? "🗺️ 地图与角色志";
  let f = null;
  return {
    id: i,
    pluginId: o,
    slot: s,
    title: c,
    socketVersion: 1,
    mount(d, m) {
      if (!(d instanceof HTMLElement))
        throw new Error("AtlasCanvasView requires an HTMLElement mount container.");
      f && (f(), f = null);
      const g = d.ownerDocument, v = g.defaultView, p = {
        camX: 0,
        camY: 0,
        zoom: 1,
        selectedLoc: "",
        hasUserPanned: !1
      };
      let y = "map", b = null, S = null, M = null, E = "", $ = "";
      const W = /* @__PURE__ */ new Set();
      let C = !1;
      const _ = (P, fe) => {
        if (!v) return;
        const Y = v.setTimeout(() => {
          W.delete(Y), C || P();
        }, fe);
        W.add(Y);
      }, U = () => {
        b !== null && v && typeof v.cancelAnimationFrame == "function" && v.cancelAnimationFrame(b), b = null;
      }, w = () => p_(m.getPluginState()), q = (P) => {
        const fe = P.currentLocation ? P.nodes[P.currentLocation] : void 0;
        fe ? (p.camX = fe.x * Ty, p.camY = fe.y * Ny, p.selectedLoc = fe.name) : (p.camX = 0, p.camY = 0, p.selectedLoc = ""), p.zoom = 1, p.hasUserPanned = !1;
      }, L = g.createElement("div");
      L.setAttribute("data-mvu-atlas-view", "true"), L.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const k = g.createElement("div");
      k.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const te = g.createElement("button");
      te.type = "button", te.setAttribute("data-atlas-tab", "map");
      const ee = g.createElement("button");
      ee.type = "button", ee.setAttribute("data-atlas-tab", "roster");
      const se = g.createElement("div");
      se.style.cssText = "display:flex;flex-direction:column;gap:8px;", k.append(te, ee), L.append(k, se), d.replaceChildren(L);
      const ae = (P, fe) => {
        P.style.cssText = fe ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, J = () => {
        if (C || y !== "map" || !S) return;
        const P = S;
        if (v && typeof v.requestAnimationFrame == "function") {
          if (b !== null) return;
          b = v.requestAnimationFrame(() => {
            b = null, !C && y === "map" && S === P && ov(P, L, w(), p);
          });
        } else
          ov(P, L, w(), p);
      }, ie = (P, fe = "default") => {
        const Y = g.createElement("button");
        Y.type = "button", Y.textContent = P;
        const de = fe === "danger" ? "var(--mvu-crimson,#ff2e55)" : fe === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", he = fe === "danger" ? "#ff9eb0" : fe === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return Y.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${he};border:1px solid ${de};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, Y;
      }, ue = () => {
        if (C) return;
        const P = w();
        if (te.textContent = `🗺️ 探索地图(${Object.keys(P.nodes).length})`, ee.textContent = `♟ 角色志(${Object.keys(P.roster).length})`, ae(te, y === "map"), ae(ee, y === "roster"), U(), M && (M.disconnect(), M = null), iv(se), S = null, se.replaceChildren(), y === "map") {
          !p.hasUserPanned && P.currentLocation && P.nodes[P.currentLocation] && q(P), (!p.selectedLoc || !P.nodes[p.selectedLoc]) && (p.selectedLoc = P.currentLocation || Object.keys(P.nodes)[0] || "");
          const fe = g.createElement("div");
          fe.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const Y = g.createElement("span");
          Y.setAttribute("data-atlas-zoom", "true"), Y.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const de = () => {
            Y.textContent = `${Math.round(p.zoom * 100)}%`;
          };
          de();
          const he = ie("＋ 放大");
          he.addEventListener("click", () => {
            p.zoom = Bs(p.zoom * 1.2), de(), J();
          });
          const be = ie("－ 缩小");
          be.addEventListener("click", () => {
            p.zoom = Bs(p.zoom / 1.2), de(), J();
          });
          const T = ie("⌖ 回到当前", "cyan");
          T.addEventListener("click", () => {
            q(w()), de(), ve(), J();
          }), fe.append(he, Y, be, T);
          const H = g.createElement("canvas");
          H.setAttribute("data-atlas-canvas", "true"), H.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", S = H;
          const ne = g.createElement("div");
          ne.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", ne.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const re = g.createElement("div");
          re.setAttribute("data-atlas-detail", "true"), re.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const O = g.createElement("div");
          O.style.cssText = "white-space:pre-wrap;";
          const me = g.createElement("div");
          me.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const pe = ie("📌 锁定", "cyan"), oe = ie("✕ 移除此地标", "danger");
          me.append(pe, oe), re.append(O, me);
          const ve = () => {
            const Ee = w(), qe = p.selectedLoc ? Ee.nodes[p.selectedLoc] : void 0;
            if (!qe) {
              E = "", O.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", me.style.display = "none";
              return;
            }
            E && E !== qe.name && (E = "");
            const ot = Ks[qe.biome] ?? Ks.landmark, Xt = [
              qe.name === Ee.currentLocation ? "当前所在" : "",
              (ot == null ? void 0 : ot.label) ?? "地标",
              qe.danger === "danger" ? "⚠曾发生交锋" : "",
              qe.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), In = qe.summary ? `
地点笔记：${qe.summary}` : `
地点笔记：（暂无记录）`;
            O.textContent = `◈ ${qe.name} [${Xt}]
记录时间：${qe.lastTime || qe.firstTime || "未知"}${In}`, pe.textContent = qe.locked ? "🔓 解锁地标" : "📌 锁定地标", oe.textContent = E === qe.name ? "⚠ 再点确认移除" : "✕ 移除此地标", oe.disabled = qe.locked, me.style.display = "flex";
          };
          pe.addEventListener("click", () => {
            p.selectedLoc && (m.dispatchAction("toggle_location_lock", {
              location: p.selectedLoc
            }), ve());
          }), oe.addEventListener("click", () => {
            const Ee = p.selectedLoc;
            if (Ee) {
              if (E !== Ee) {
                E = Ee, oe.textContent = "⚠ 再点确认移除", _(() => {
                  E === Ee && (E = "", ve());
                }, 3e3);
                return;
              }
              E = "", m.dispatchAction("remove_location", { location: Ee }), ue();
            }
          });
          const Ae = /* @__PURE__ */ new Map();
          let st = !1, yt = !1, it = !1, Xe = null, Me = 0, Nt = 0, Te = 0, bt = 0, Yt = 0, qn = 1;
          const Rt = () => {
            const Ee = [...Ae.values()];
            if (Ee.length < 2) return 0;
            const qe = Ee[0], ot = Ee[1];
            return !qe || !ot ? 0 : Math.hypot(qe.x - ot.x, qe.y - ot.y);
          };
          H.addEventListener("pointerdown", (Ee) => {
            if (Ae.set(Ee.pointerId, { x: Ee.clientX, y: Ee.clientY }), typeof H.setPointerCapture == "function")
              try {
                H.setPointerCapture(Ee.pointerId);
              } catch {
              }
            Ae.size === 1 ? (st = !0, yt = !1, it = !1, Xe = Ee.pointerId, Me = Te = Ee.clientX, Nt = bt = Ee.clientY) : Ae.size === 2 && (st = !1, yt = !0, it = !0, Xe = null, Yt = Math.max(10, Rt()), qn = p.zoom);
          }), H.addEventListener("pointermove", (Ee) => {
            if (Ae.has(Ee.pointerId)) {
              if (Ae.set(Ee.pointerId, { x: Ee.clientX, y: Ee.clientY }), Ae.size >= 2) {
                const qe = Rt();
                Yt > 0 && qe > 0 && (p.zoom = Bs(
                  qn * (qe / Yt)
                ), de(), J());
                return;
              }
              !st || Ee.pointerId !== Xe || (!yt && (Math.abs(Ee.clientX - Me) > 6 || Math.abs(Ee.clientY - Nt) > 6) && (yt = !0), yt && (p.hasUserPanned = !0, p.camX -= (Ee.clientX - Te) / p.zoom, p.camY -= (Ee.clientY - bt) / p.zoom, Te = Ee.clientX, bt = Ee.clientY, J()));
            }
          });
          const Aa = (Ee) => {
            if (Ae.delete(Ee.pointerId), typeof H.releasePointerCapture == "function")
              try {
                H.releasePointerCapture(Ee.pointerId);
              } catch {
              }
            if (Ae.size === 1) {
              const ot = Ae.entries().next().value;
              ot && (st = !0, yt = !0, Xe = ot[0], Te = ot[1].x, bt = ot[1].y);
              return;
            }
            const qe = !it && st && !yt && Ee.type === "pointerup" && Ee.pointerId === Xe;
            if (st = !1, Xe = null, Ae.size === 0 && (it = !1), qe) {
              const ot = H.getBoundingClientRect(), Xt = Ee.clientX - ot.left, In = Ee.clientY - ot.top, aa = b_(
                Xt,
                In,
                Object.values(w().nodes),
                p,
                ot.width || 300,
                ot.height || 240
              );
              aa && (p.selectedLoc = aa.name, ve(), J());
            }
          };
          H.addEventListener("pointerup", Aa), H.addEventListener("pointercancel", Aa), H.addEventListener(
            "wheel",
            (Ee) => {
              Ee.preventDefault(), p.zoom = Bs(
                p.zoom * (Ee.deltaY < 0 ? 1.1 : 0.9)
              ), de(), J();
            },
            { passive: !1 }
          ), v && typeof v.ResizeObserver == "function" && (M = new v.ResizeObserver(() => {
            J();
          }), M.observe(H)), se.append(fe, H, ne, re), ve(), J();
        } else {
          const fe = Object.values(P.roster);
          if (fe.length === 0) {
            const Y = g.createElement("div");
            Y.style.cssText = "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;", Y.textContent = "暂无已收录角色（重要人物登场并建档后将显示在此）。", se.appendChild(Y);
          } else
            for (const Y of fe) {
              const de = g.createElement("div");
              de.setAttribute("data-atlas-char", Y.name), de.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${Y.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;
              const he = g.createElement("div");
              he.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const be = g.createElement("strong");
              be.style.color = "var(--mvu-gold-hi,#ffe97d)", be.textContent = `【${Y.name}】触发词: ${Y.keywords.join(", ")}${Y.locked ? " · 📌永久保留" : ""}`;
              const T = g.createElement("div");
              T.style.cssText = "display:flex;gap:5px;";
              const H = ie(
                Y.locked ? "🔓 取消保留" : "📌 永久保留",
                "cyan"
              );
              H.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: Y.name
                }), ue();
              });
              const ne = ie("✕ 移除", "danger");
              ne.disabled = Y.locked, ne.addEventListener("click", () => {
                if ($ !== Y.name) {
                  $ = Y.name, ne.textContent = "⚠ 确认移除?", _(() => {
                    $ === Y.name && ($ = "", ue());
                  }, 3e3);
                  return;
                }
                $ = "", m.dispatchAction("remove_character", { name: Y.name }), ue();
              }), T.append(H, ne), he.append(be, T);
              const re = g.createElement("div");
              if (re.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", re.textContent = Y.dossier || "（暂无微雕档案）", de.append(he, re), Y.chronicle.length > 0) {
                const O = g.createElement("div");
                O.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", O.textContent = `【近期经历】
${Y.chronicle.map((me) => `- [${me.time || "近期"}] ${me.text}`).join(`
`)}`, de.appendChild(O);
              }
              se.appendChild(de);
            }
          if (P.pendingLoreKeys.length > 0) {
            const Y = g.createElement("div");
            Y.setAttribute("data-atlas-pending-lore", "true"), Y.style.cssText = "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;", Y.textContent = `⏳ 暂存的角色经历（${P.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`, se.appendChild(Y);
          }
        }
      };
      te.addEventListener("click", () => {
        y !== "map" && (y = "map", ue());
      }), ee.addEventListener("click", () => {
        y !== "roster" && (y = "roster", ue());
      });
      const Q = m.subscribe(() => {
        C || ue();
      });
      ue();
      const X = () => {
        if (!C) {
          if (C = !0, U(), v)
            for (const P of W)
              v.clearTimeout(P);
          W.clear(), M && (M.disconnect(), M = null), Q(), iv(d), S = null, d.replaceChildren(), f === X && (f = null);
        }
      };
      return f = X, X;
    },
    unmount() {
      f && (f(), f = null);
    }
  };
}
var qf = { exports: {} }, Uo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rv;
function C_() {
  if (rv) return Uo;
  rv = 1;
  var a = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function o(s, c, f) {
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
  return Uo.Fragment = i, Uo.jsx = o, Uo.jsxs = o, Uo;
}
var sv;
function A_() {
  return sv || (sv = 1, qf.exports = C_()), qf.exports;
}
var A = A_(), If = { exports: {} }, Ne = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var uv;
function T_() {
  if (uv) return Ne;
  uv = 1;
  var a = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), S = Symbol.iterator;
  function M(T) {
    return T === null || typeof T != "object" ? null : (T = S && T[S] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var E = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, $ = Object.assign, W = {};
  function C(T, H, ne) {
    this.props = T, this.context = H, this.refs = W, this.updater = ne || E;
  }
  C.prototype.isReactComponent = {}, C.prototype.setState = function(T, H) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, H, "setState");
  }, C.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function _() {
  }
  _.prototype = C.prototype;
  function U(T, H, ne) {
    this.props = T, this.context = H, this.refs = W, this.updater = ne || E;
  }
  var w = U.prototype = new _();
  w.constructor = U, $(w, C.prototype), w.isPureReactComponent = !0;
  var q = Array.isArray;
  function L() {
  }
  var k = { H: null, A: null, T: null, S: null }, te = Object.prototype.hasOwnProperty;
  function ee(T, H, ne) {
    var re = ne.ref;
    return {
      $$typeof: a,
      type: T,
      key: H,
      ref: re !== void 0 ? re : null,
      props: ne
    };
  }
  function se(T, H) {
    return ee(T.type, H, T.props);
  }
  function ae(T) {
    return typeof T == "object" && T !== null && T.$$typeof === a;
  }
  function J(T) {
    var H = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ne) {
      return H[ne];
    });
  }
  var ie = /\/+/g;
  function ue(T, H) {
    return typeof T == "object" && T !== null && T.key != null ? J("" + T.key) : H.toString(36);
  }
  function Q(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(L, L) : (T.status = "pending", T.then(
          function(H) {
            T.status === "pending" && (T.status = "fulfilled", T.value = H);
          },
          function(H) {
            T.status === "pending" && (T.status = "rejected", T.reason = H);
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
  function X(T, H, ne, re, O) {
    var me = typeof T;
    (me === "undefined" || me === "boolean") && (T = null);
    var pe = !1;
    if (T === null) pe = !0;
    else
      switch (me) {
        case "bigint":
        case "string":
        case "number":
          pe = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case a:
            case i:
              pe = !0;
              break;
            case p:
              return pe = T._init, X(
                pe(T._payload),
                H,
                ne,
                re,
                O
              );
          }
      }
    if (pe)
      return O = O(T), pe = re === "" ? "." + ue(T, 0) : re, q(O) ? (ne = "", pe != null && (ne = pe.replace(ie, "$&/") + "/"), X(O, H, ne, "", function(Ae) {
        return Ae;
      })) : O != null && (ae(O) && (O = se(
        O,
        ne + (O.key == null || T && T.key === O.key ? "" : ("" + O.key).replace(
          ie,
          "$&/"
        ) + "/") + pe
      )), H.push(O)), 1;
    pe = 0;
    var oe = re === "" ? "." : re + ":";
    if (q(T))
      for (var ve = 0; ve < T.length; ve++)
        re = T[ve], me = oe + ue(re, ve), pe += X(
          re,
          H,
          ne,
          me,
          O
        );
    else if (ve = M(T), typeof ve == "function")
      for (T = ve.call(T), ve = 0; !(re = T.next()).done; )
        re = re.value, me = oe + ue(re, ve++), pe += X(
          re,
          H,
          ne,
          me,
          O
        );
    else if (me === "object") {
      if (typeof T.then == "function")
        return X(
          Q(T),
          H,
          ne,
          re,
          O
        );
      throw H = String(T), Error(
        "Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return pe;
  }
  function P(T, H, ne) {
    if (T == null) return T;
    var re = [], O = 0;
    return X(T, re, "", "", function(me) {
      return H.call(ne, me, O++);
    }), re;
  }
  function fe(T) {
    if (T._status === -1) {
      var H = T._result, ne = H();
      ne.then(
        function(re) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = re, ne.status === void 0 && (ne.status = "fulfilled", ne.value = re));
        },
        function(re) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = re, ne.status === void 0 && (ne.status = "rejected", ne.reason = re));
        }
      ), T._status === -1 && (T._status = 0, T._result = ne);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var Y = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var H = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(H)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function de(T) {
    var H = k.T, ne = {};
    ne.types = H !== null ? H.types : null, k.T = ne;
    try {
      var re = T(), O = k.S;
      O !== null && O(ne, re), typeof re == "object" && re !== null && typeof re.then == "function" && re.then(L, Y);
    } catch (me) {
      Y(me);
    } finally {
      H !== null && ne.types !== null && (H.types = ne.types), k.T = H;
    }
  }
  function he(T) {
    var H = k.T;
    if (H !== null) {
      var ne = H.types;
      ne === null ? H.types = [T] : ne.indexOf(T) === -1 && ne.push(T);
    } else de(he.bind(null, T));
  }
  var be = {
    map: P,
    forEach: function(T, H, ne) {
      P(
        T,
        function() {
          H.apply(this, arguments);
        },
        ne
      );
    },
    count: function(T) {
      var H = 0;
      return P(T, function() {
        H++;
      }), H;
    },
    toArray: function(T) {
      return P(T, function(H) {
        return H;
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
  return Ne.Activity = y, Ne.Children = be, Ne.Component = C, Ne.Fragment = o, Ne.Profiler = c, Ne.PureComponent = U, Ne.StrictMode = s, Ne.Suspense = g, Ne.ViewTransition = b, Ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k, Ne.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return k.H.useMemoCache(T);
    }
  }, Ne.addTransitionType = he, Ne.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, Ne.cacheSignal = function() {
    return null;
  }, Ne.cloneElement = function(T, H, ne) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var re = $({}, T.props), O = T.key;
    if (H != null)
      for (me in H.key !== void 0 && (O = "" + H.key), H)
        !te.call(H, me) || me === "key" || me === "__self" || me === "__source" || me === "ref" && H.ref === void 0 || (re[me] = H[me]);
    var me = arguments.length - 2;
    if (me === 1) re.children = ne;
    else if (1 < me) {
      for (var pe = Array(me), oe = 0; oe < me; oe++)
        pe[oe] = arguments[oe + 2];
      re.children = pe;
    }
    return ee(T.type, O, re);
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
  }, Ne.createElement = function(T, H, ne) {
    var re, O = {}, me = null;
    if (H != null)
      for (re in H.key !== void 0 && (me = "" + H.key), H)
        te.call(H, re) && re !== "key" && re !== "__self" && re !== "__source" && (O[re] = H[re]);
    var pe = arguments.length - 2;
    if (pe === 1) O.children = ne;
    else if (1 < pe) {
      for (var oe = Array(pe), ve = 0; ve < pe; ve++)
        oe[ve] = arguments[ve + 2];
      O.children = oe;
    }
    if (T && T.defaultProps)
      for (re in pe = T.defaultProps, pe)
        O[re] === void 0 && (O[re] = pe[re]);
    return ee(T, me, O);
  }, Ne.createRef = function() {
    return { current: null };
  }, Ne.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Ne.isValidElement = ae, Ne.lazy = function(T) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: T },
      _init: fe
    };
  }, Ne.memo = function(T, H) {
    return {
      $$typeof: v,
      type: T,
      compare: H === void 0 ? null : H
    };
  }, Ne.startTransition = de, Ne.unstable_useCacheRefresh = function() {
    return k.H.useCacheRefresh();
  }, Ne.use = function(T) {
    return k.H.use(T);
  }, Ne.useActionState = function(T, H, ne) {
    return k.H.useActionState(T, H, ne);
  }, Ne.useCallback = function(T, H) {
    return k.H.useCallback(T, H);
  }, Ne.useContext = function(T) {
    return k.H.useContext(T);
  }, Ne.useDebugValue = function() {
  }, Ne.useDeferredValue = function(T, H) {
    return k.H.useDeferredValue(T, H);
  }, Ne.useEffect = function(T, H) {
    return k.H.useEffect(T, H);
  }, Ne.useEffectEvent = function(T) {
    return k.H.useEffectEvent(T);
  }, Ne.useId = function() {
    return k.H.useId();
  }, Ne.useImperativeHandle = function(T, H, ne) {
    return k.H.useImperativeHandle(T, H, ne);
  }, Ne.useInsertionEffect = function(T, H) {
    return k.H.useInsertionEffect(T, H);
  }, Ne.useLayoutEffect = function(T, H) {
    return k.H.useLayoutEffect(T, H);
  }, Ne.useMemo = function(T, H) {
    return k.H.useMemo(T, H);
  }, Ne.useOptimistic = function(T, H) {
    return k.H.useOptimistic(T, H);
  }, Ne.useReducer = function(T, H, ne) {
    return k.H.useReducer(T, H, ne);
  }, Ne.useRef = function(T) {
    return k.H.useRef(T);
  }, Ne.useState = function(T) {
    return k.H.useState(T);
  }, Ne.useSyncExternalStore = function(T, H, ne) {
    return k.H.useSyncExternalStore(
      T,
      H,
      ne
    );
  }, Ne.useTransition = function() {
    return k.H.useTransition();
  }, Ne.version = "19.3.1", Ne;
}
var cv;
function Ad() {
  return cv || (cv = 1, If.exports = T_()), If.exports;
}
var ct = Ad();
const Hs = {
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
}, N_ = [
  Hs.default,
  Hs.hd2d,
  Hs.cyber,
  Hs.parchment
];
function Jo(a) {
  return a === "hd2d" || a === "cyber" || a === "parchment" || a === "default" ? a : "default";
}
const M_ = /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/, fv = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/, dv = /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i, k_ = /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;
function Zs(a) {
  return a.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function At(a) {
  return a.trim().replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2").trim();
}
function D_(a) {
  return a.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
}
function qo(a) {
  const i = [];
  let o = "", s = 0;
  for (let f = 0; f < a.length; f++) {
    const d = a.charAt(f);
    if (d === "(" || d === "（" || d === "[" || d === "【")
      s++, o += d;
    else if (d === ")" || d === "）" || d === "]" || d === "】")
      s = Math.max(0, s - 1), o += d;
    else if ((d === "|" || d === "｜") && s === 0) {
      const m = Zs(o.trim());
      m && i.push(m), o = "";
    } else
      o += d;
  }
  const c = Zs(o.trim());
  return c && i.push(c), i;
}
function mv(a, i = "") {
  const o = `${a} ${i}`;
  return /大成功|暴击|CRIT|自然20|d20\(20\)/i.test(o) ? "crit" : /大失败|FUMBLE|自然1|d20\(1\)/i.test(o) ? "fumble" : /失败|未通过|闪避|未命中|未破防|格挡|MISS|FAIL/i.test(o) ? "miss" : "hit";
}
function O_(a) {
  const i = a.trim();
  if (!i) return "day";
  const o = i.match(/(\d{1,2})\s*[:：]\s*\d{2}/), s = o ? Number(o[1]) : -1;
  return /夜|凌晨|午夜|深夜|子时|亥时|丑时/.test(i) || s >= 20 || s >= 0 && s < 5 ? "night" : /黄昏|傍晚|夕阳|日落|暮|酉时/.test(i) || s >= 17 && s < 20 ? "dusk" : "day";
}
function w_(a) {
  const i = a.replace(/\r\n?/g, `
`).split(`
`).map((w) => Zs(w.trim())).filter(Boolean);
  let o = !1, s = !1, c = "", f = "", d = "", m = "", g = "", v = "", p = "", y = "";
  const b = [], S = [], M = [], E = [], $ = [], W = () => M.length > 0 ? M[M.length - 1] ?? null : null, C = (w = !1) => {
    const q = W();
    if (!q || w) {
      const L = { topic: "", formula: "", result: "", effect: "" };
      return M.push(L), L;
    }
    return q;
  };
  for (const w of i)
    if (/^类型[:：]/.test(w)) {
      let q = !1, L = !1, k = "";
      for (const te of qo(w)) {
        let ee;
        if (ee = te.match(/^类型[:：]\s*(.+)$/)) {
          const se = At(ee[1] ?? "");
          /结算/.test(se) ? (s = !0, L = !0) : /检定|探索|事件|非战/.test(se) && (o = !0, q = !0);
        } else (ee = te.match(/^回合[:：]\s*(.+)$/)) ? c = At(ee[1] ?? "") : (ee = te.match(/^先攻[:：]\s*(.+)$/)) ? f = At(ee[1] ?? "") : (ee = te.match(/^项目[:：]\s*(.+)$/)) && (k = At(ee[1] ?? ""), d || (d = k));
      }
      if (q || k && !L && !s) {
        const te = W(), ee = C(
          !!(te && (te.formula || te.result || te.effect || te.topic))
        );
        k && (ee.topic = k);
      }
    } else if (/^项目[:：]/.test(w)) {
      const q = At(w.replace(/^项目[:：]\s*/, ""));
      if (d || (d = q), !s) {
        o = !0;
        const L = W(), k = C(
          !!(L && (L.formula || L.result || L.effect || L.topic))
        );
        k.topic = q;
      }
    } else if (/^变动[:：]/.test(w)) {
      const q = At(w.replace(/^变动[:：]\s*/, ""));
      q && E.push(q), !o && b.length === 0 && !c && (s = !0);
    } else if (/^规则[:：]/.test(w)) {
      const q = At(w.replace(/^规则[:：]\s*/, ""));
      q && $.push(q);
    } else if (/^基线[:：]/.test(w)) {
      const q = At(w.replace(/^基线[:：]\s*/, ""));
      q && (m = m ? `${m}；${q}` : q);
    } else if (/^结算[:：]/.test(w)) {
      const q = At(w.replace(/^结算[:：]\s*/, ""));
      q && (g = g ? `${g} | ${q}` : q);
    } else if (M_.test(w)) {
      const q = /^敌方/.test(w), L = /^(?:友方|队友)/.test(w);
      let k = "", te = "", ee = "", se = "";
      for (const ae of qo(w)) {
        let J;
        (J = ae.match(
          /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/
        )) ? k = At(J[1] ?? "") : (J = ae.match(/^检定[:：]\s*(.+)$/)) ? te = At(J[1] ?? "") : (J = ae.match(/^结果[:：]\s*(.+)$/)) ? ee = At(J[1] ?? "") : (J = ae.match(/^伤害[:：]\s*(.+)$/)) && (se = At(J[1] ?? ""));
      }
      (k || te || ee || se) && b.push({
        side: q ? "foe" : "ally",
        isCompanion: L,
        move: k,
        roll: te,
        result: ee,
        dmg: se,
        outcome: mv(ee, te)
      });
    } else if (fv.test(w)) {
      const q = /^敌方/.test(w) ? "foe" : "ally", L = w.replace(fv, "").trim(), k = qo(L), te = (ae) => {
        const J = ae.replace(/\*\*|__|`/g, "").trim();
        return !J || dv.test(J) ? !1 : /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(J) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(J);
      }, ee = [];
      for (const ae of k)
        ee.length > 0 && !te(ae) ? ee[ee.length - 1] = `${ee[ee.length - 1]} | ${ae}` : ee.push(ae);
      const se = ee.length > 1 && ee.every(te) ? ee : [L];
      for (const ae of se) {
        const J = ae.replace(/\*\*|__|`/g, "").trim(), ie = J.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i), ue = J.match(/\[([^\]]+)\]/), Q = J.replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "").replace(/\[[^\]]+\]/g, "").split(/[|｜]+/).map((Y) => Y.replace(/\s+/g, " ").trim()).filter(Boolean), X = Q.join(" · ") || (q === "foe" ? "敌方" : "主角"), fe = (Q.find((Y) => !dv.test(Y)) ?? Q[0] ?? "").replace(k_, "").replace(/\s+/g, " ").trim() || (q === "foe" ? "敌方" : "主角");
        S.push({
          side: q,
          name: X,
          actorName: fe,
          hp: ie ? Number(ie[1]) : null,
          maxHp: ie ? Number(ie[2]) : null,
          tag: ue != null && ue[1] ? ue[1].trim() : ""
        });
      }
    } else if (/^公式[:：]/.test(w)) {
      o = !0;
      const q = W(), L = C(!!(q && (q.formula || q.result)));
      for (const k of qo(w)) {
        let te;
        (te = k.match(/^公式[:：]\s*(.+)$/)) ? (L.formula = At(te[1] ?? ""), v = L.formula) : (te = k.match(/^结果[:：]\s*(.+)$/)) ? (L.result = At(te[1] ?? ""), p = L.result) : (te = k.match(/^项目[:：]\s*(.+)$/)) && (L.topic = At(te[1] ?? ""), d || (d = L.topic));
      }
    } else if (/^效果[:：]/.test(w)) {
      const q = At(w.replace(/^效果[:：]\s*/, ""));
      if (y = q, o || W()) {
        const L = C(!1);
        L.effect = L.effect ? `${L.effect}；${q}` : q;
      }
    }
  const _ = M.filter((w) => w.formula || w.result || w.effect).map((w) => ({
    topic: w.topic,
    formula: w.formula,
    result: w.result,
    effect: w.effect,
    outcome: mv(w.result, w.formula)
  }));
  return {
    mode: s && !o && b.length === 0 ? "settlement" : o && b.length === 0 ? "check" : "combat",
    isCheck: o,
    isSettlement: s,
    round: c,
    init: f,
    topic: d,
    actions: b,
    statuses: S,
    checks: _,
    changes: E,
    rules: $,
    baseline: m,
    settlement: g,
    formula: v,
    result: p,
    effect: y,
    rawLines: i
  };
}
function R_(a) {
  const i = a.replace(/\r\n?/g, `
`).split(`
`).map((v) => Zs(v.trim())).filter(Boolean);
  let o = "未知角色", s = "未知角色", c = "中立", f = "", d = "", m = [];
  const g = [];
  for (const v of i) {
    let p;
    if (p = v.match(/^目标[:：]\s*(.+)$/)) {
      o = (p[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const y = [...o.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)].map((M) => (M[1] ?? "").trim()).filter(Boolean), b = D_(o);
      b ? s = b : s = y.filter(
        (E) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(E)
      )[0] ?? (o.replace(/[\[【（(\]】）)]/g, "").trim() || o);
      const S = y.find((M) => /友方|敌方|敌对|中立|首领|反派|BOSS/i.test(M)) ?? (y.length > 0 ? y[y.length - 1] ?? "" : "");
      S && (c = S);
    } else (p = v.match(/^职业[:：]\s*(.+)$/)) ? f = At(p[1] ?? "") : (p = v.match(/^面板[:：]\s*(.+)$/)) ? d = At(p[1] ?? "") : (p = v.match(/^触发词[:：]\s*(.+)$/)) ? m = (p[1] ?? "").replace(/\*\*|__|`/g, "").split(/[,，、/|;；]+/).map((y) => y.trim()).filter(Boolean) : (p = v.match(/^([^:：]{2,8})[:：]\s*(.+)$/)) ? g.push({
      key: (p[1] ?? "").trim(),
      value: At(p[2] ?? "")
    }) : g.push({ key: "档案", value: v });
  }
  return {
    target: o,
    coreName: s,
    camp: c,
    isEnemy: /敌方|敌对|首领|反派|BOSS/i.test(c),
    role: f,
    panel: d,
    keywords: m,
    details: g
  };
}
function j_(a) {
  const i = a.replace(/\r?\n/g, " ").replace(/^\s*⏱\s*/, "").trim(), o = qo(i), s = o[0] ?? i, c = o[1] ?? "", f = o.slice(2);
  return {
    raw: i,
    time: s,
    location: c,
    extras: f,
    atmosphere: O_(s || i)
  };
}
function z_(a) {
  const i = a.replace(/\r\n?/g, `
`).split(`
`).map((c) => c.trim()).filter(Boolean), o = i[0] ?? "", s = o.length > 42 ? `${o.slice(0, 42)}…` : o;
  return {
    raw: a.trim(),
    lines: i,
    summary: s
  };
}
function $_(a) {
  const i = [], o = /(?:^|\n)```[^\n]*\n[\s\S]*?(?:\n```(?=\s*(?:\n|$))|$)/g;
  let s;
  for (; (s = o.exec(a)) !== null; )
    i.push({ start: s.index, end: s.index + s[0].length });
  return i;
}
function U_(a, i) {
  for (const o of i)
    if (a >= o.start && a < o.end) return !0;
  return !1;
}
function L_(a, i, o) {
  const s = a.slice(i);
  if (o === "time") {
    const f = s.search(/\r?\n/);
    return f === -1 ? a.length : i + f;
  }
  const c = s.search(/\r?\n\s*\r?\n|\r?\n<\/?[a-zA-Z][\w-]*\b/);
  return c === -1 ? a.length : i + c;
}
const Vf = /<(fight|character|time|director_notes)(?:\s[^>]*)?>/gi;
function B_(a) {
  const i = a.replace(/\r\n?/g, `
`);
  if (!i) return [];
  const o = $_(i), s = [];
  let c = 0;
  Vf.lastIndex = 0;
  let f;
  for (; (f = Vf.exec(i)) !== null; ) {
    const m = f.index;
    if (m < c || U_(m, o))
      continue;
    const g = (f[1] ?? "").toLowerCase();
    if (g !== "fight" && g !== "character" && g !== "time" && g !== "director_notes")
      continue;
    const v = g, p = m + f[0].length, y = new RegExp(`</${v}\\s*>`, "gi"), b = new RegExp(`<${v}(?:\\s[^>]*)?>`, "gi");
    y.lastIndex = p, b.lastIndex = p;
    const S = y.exec(i), M = b.exec(i);
    let E, $, W = !1;
    if (S && (!M || S.index < M.index))
      E = i.slice(p, S.index).trim(), $ = S.index + S[0].length;
    else {
      const _ = L_(i, p, v);
      E = i.slice(p, _).trim(), $ = _, W = !0;
    }
    const C = i.slice(c, m);
    C.trim().length > 0 && s.push({ kind: "markdown", text: C }), v === "fight" ? s.push({
      kind: "fight",
      raw: E,
      parsed: w_(E),
      unclosed: W
    }) : v === "character" ? s.push({
      kind: "character",
      raw: E,
      parsed: R_(E),
      unclosed: W
    }) : v === "time" ? s.push({
      kind: "time",
      raw: E,
      parsed: j_(E),
      unclosed: W
    }) : s.push({
      kind: "director_notes",
      raw: E,
      parsed: z_(E),
      unclosed: W
    }), c = $, Vf.lastIndex = c;
  }
  const d = i.slice(c);
  return d.trim().length > 0 && s.push({ kind: "markdown", text: d }), s;
}
function H_(a, i) {
  return !Number.isFinite(a) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(a / i * 100)));
}
function gv(a) {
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
function q_(a) {
  switch (a) {
    case "night":
      return "🌙";
    case "dusk":
      return "🌇";
    case "day":
      return "☀";
  }
}
function I_(a) {
  const [i, o] = ct.useState(!a.defaultFolded), s = a.data, c = s.mode === "settlement" ? `结算 · ${s.topic || "重要变动"}` : s.mode === "check" ? `检定 · ${s.topic || "技能判定"}` : `战斗 · ${s.round || "交锋"}`;
  if (!i)
    return /* @__PURE__ */ A.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-tag-folded",
        "data-mvu-card": "fight",
        "data-mvu-fight-mode": s.mode,
        onClick: () => o(!0),
        children: [
          /* @__PURE__ */ A.jsxs("span", { children: [
            "▸ ",
            s.mode === "settlement" ? "✦" : "⚔",
            " ",
            c,
            "（点击展开）"
          ] }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: "展开" })
        ]
      }
    );
  const f = s.mode === "settlement" ? "SETTLEMENT" : s.init ? s.init : s.mode === "check" ? "CHECK" : "COMBAT", d = s.mode === "settlement" || s.init ? "mvu-tag-pill mvu-tag-pill-gold" : s.mode === "check" ? "mvu-tag-pill mvu-tag-pill-accent" : "mvu-tag-pill mvu-tag-pill-crimson", m = s.mode === "settlement" ? s.changes.length > 0 || s.rules.length > 0 || !!s.effect || !!s.settlement : s.mode === "check" ? s.checks.length > 0 || s.rules.length > 0 || !!s.formula || !!s.result || !!s.effect : s.actions.length > 0 || s.statuses.length > 0 || !!s.effect || !!s.settlement || !!s.baseline, g = s.checks.length > 0 ? s.checks : s.formula || s.result || s.effect ? [{ topic: s.topic, formula: s.formula, result: s.result, effect: s.effect, outcome: "hit" }] : [];
  return /* @__PURE__ */ A.jsx(
    "div",
    {
      className: `mvu-tag-frame${s.mode === "combat" ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "fight",
      "data-mvu-fight-mode": s.mode,
      children: /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ A.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ A.jsx("span", { children: c })
          ] }),
          /* @__PURE__ */ A.jsx("span", { className: d, children: f })
        ] }),
        /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-body", children: [
          s.mode === "settlement" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            s.changes.map((v, p) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 变动" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v })
            ] }, `ch-${p}`)),
            s.rules.map((v, p) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v })
            ] }, `rl-${p}`)),
            s.effect ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: s.effect }) }) : null,
            s.settlement ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: s.settlement })
            ] }) : null
          ] }) : s.mode === "check" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            g.map((v, p) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-check-group", children: [
              v.formula || v.result ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row-top", children: [
                  /* @__PURE__ */ A.jsx("span", { children: v.topic || (g.length > 1 ? `检定 #${p + 1}` : s.topic || "检定算式") }),
                  /* @__PURE__ */ A.jsx("span", { className: gv(v.outcome), children: v.result || "结算" })
                ] }),
                v.formula ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v.formula }) : null
              ] }) : null,
              v.effect ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v.effect }) }) : null
            ] }, `ck-${p}`)),
            s.rules.map((v, p) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v })
            ] }, `crl-${p}`))
          ] }) : /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            s.actions.map((v, p) => /* @__PURE__ */ A.jsxs(
              "div",
              {
                className: `mvu-tag-row${v.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                children: [
                  /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row-top", children: [
                    /* @__PURE__ */ A.jsxs("span", { children: [
                      v.side === "foe" ? "▪ 敌: " : v.isCompanion ? "▸ 友: " : "▸ 我: ",
                      v.move || "行动"
                    ] }),
                    v.result || v.dmg ? /* @__PURE__ */ A.jsx(
                      "span",
                      {
                        className: v.side === "foe" ? "mvu-tag-pill mvu-tag-pill-crimson" : gv(v.outcome),
                        children: `${v.result}${v.dmg ? ` ${v.dmg}` : ""}`.trim()
                      }
                    ) : null
                  ] }),
                  v.roll ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v.roll }) : null
                ]
              },
              `act-${p}`
            )),
            s.statuses.map((v, p) => {
              const y = v.hp !== null && v.maxHp !== null ? H_(v.hp, v.maxHp) : 100, b = v.side === "foe" || y <= 30 ? "mvu-tag-fill mvu-tag-fill-foe" : y <= 60 ? "mvu-tag-fill mvu-tag-fill-mid" : "mvu-tag-fill", S = `${v.hp !== null && v.maxHp !== null ? `HP ${v.hp}/${v.maxHp}` : ""}${v.tag ? ` [${v.tag}]` : ""}`.trim() || "状态";
              return /* @__PURE__ */ A.jsxs(
                "div",
                {
                  className: `mvu-tag-row${v.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                  children: [
                    /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row-top", children: [
                      /* @__PURE__ */ A.jsx("span", { children: v.name }),
                      /* @__PURE__ */ A.jsx(
                        "span",
                        {
                          className: `mvu-tag-pill ${v.side === "foe" ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                          children: S
                        }
                      )
                    ] }),
                    v.hp !== null && v.maxHp !== null ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-track", children: /* @__PURE__ */ A.jsx("div", { className: b, style: { width: `${y}%` } }) }) : null
                  ]
                },
                `st-${p}`
              );
            }),
            s.effect ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: s.effect }) }) : null,
            s.settlement ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: s.settlement })
            ] }) : null,
            s.baseline ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-muted", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 基线" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: s.baseline })
            ] }) : null
          ] }),
          !m && s.rawLines.length > 0 ? s.rawLines.map((v, p) => /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v }) }, `raw-${p}`)) : null
        ] })
      ] })
    }
  );
}
function V_(a) {
  const i = a.data;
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
            a.onSaveCharacter ? /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                "data-mvu-char-save": "true",
                onClick: () => {
                  var o;
                  return (o = a.onSaveCharacter) == null ? void 0 : o.call(a, a.raw, i);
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
          i.keywords.length > 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-pills", children: i.keywords.map((o, s) => /* @__PURE__ */ A.jsxs("span", { className: "mvu-tag-pill", children: [
            "#",
            o
          ] }, `kw-${s}`)) }) : null,
          i.details.map((o, s) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
            /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsxs("span", { children: [
              "▸ ",
              o.key
            ] }) }),
            /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: o.value })
          ] }, `det-${s}`))
        ] })
      ] })
    }
  );
}
function G_(a) {
  const i = a.data;
  return /* @__PURE__ */ A.jsxs(
    "div",
    {
      className: `mvu-time-slate mvu-time-atmo-${i.atmosphere}`,
      "data-mvu-card": "time",
      "data-mvu-atmo": i.atmosphere,
      children: [
        /* @__PURE__ */ A.jsx("span", { className: "mvu-time-icon", "aria-hidden": "true", children: q_(i.atmosphere) }),
        /* @__PURE__ */ A.jsx("span", { className: "mvu-time-main", children: i.time || i.raw }),
        i.location ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
          /* @__PURE__ */ A.jsx("span", { className: "mvu-time-sep", children: "|" }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-time-loc", children: i.location })
        ] }) : null,
        i.extras.map((o, s) => /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-pill", children: o }, `ex-${s}`))
      ]
    }
  );
}
function Y_(a) {
  const [i, o] = ct.useState(!!a.defaultExpanded), s = a.data;
  return /* @__PURE__ */ A.jsxs("div", { className: "mvu-director-card", "data-mvu-card": "director_notes", children: [
    /* @__PURE__ */ A.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-director-toggle",
        "data-mvu-director-toggle": "true",
        "aria-expanded": i,
        onClick: () => o((c) => !c),
        children: [
          /* @__PURE__ */ A.jsxs("span", { className: "mvu-director-title", children: [
            /* @__PURE__ */ A.jsx("span", { children: "🎬 导演手记" }),
            !i && s.summary ? /* @__PURE__ */ A.jsx("span", { className: "mvu-director-preview", children: s.summary }) : null
          ] }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-pill", children: i ? "收起 ▴" : "展开 ▾" })
        ]
      }
    ),
    i ? /* @__PURE__ */ A.jsx("div", { className: "mvu-director-body", "data-mvu-director-body": "true", children: s.lines.length === 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: "（空手记）" }) : s.lines.map((c, f) => /* @__PURE__ */ A.jsx("p", { className: "mvu-director-line", children: c }, `dn-${f}`)) }) : null
  ] });
}
function X_(a, i) {
  return !Number.isFinite(a) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(a / i * 100)));
}
function P_(a) {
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
function Q_(a, i) {
  return a === "danger" ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : a === "warning" ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : a === "primary" ? "mvu-dpanel-fill mvu-dpanel-fill-primary" : i <= 25 ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : i <= 55 ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : "mvu-dpanel-fill";
}
function hv(a) {
  const i = a.pendingConfirmKey === a.actionKey, o = P_(a.action.tone), s = a.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", c = () => {
    if (!a.action.disabled) {
      if (a.action.confirmText && !i) {
        a.onRequestConfirm(a.actionKey);
        return;
      }
      a.onRequestConfirm(null), a.onExecute(a.action);
    }
  };
  return /* @__PURE__ */ A.jsxs("span", { className: "mvu-dpanel-action-wrap", children: [
    /* @__PURE__ */ A.jsx(
      "button",
      {
        type: "button",
        className: `${s}${o ? ` ${o}` : ""}`,
        disabled: !!a.action.disabled,
        "data-mvu-panel-action": `${a.pluginId}:${a.action.actionType}`,
        onClick: c,
        children: i ? `确认：${a.action.confirmText}` : a.action.label
      }
    ),
    i ? /* @__PURE__ */ A.jsx(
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
function K_(a) {
  const [i, o] = ct.useState(null), [s, c] = ct.useState(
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
  }, d = (m, g, v) => {
    const p = `${g}-w-${v}`;
    switch (m.kind) {
      case "stat_bar": {
        const y = X_(m.value, m.max), b = m.unit ? ` ${m.unit}` : "";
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
              className: Q_(m.tone, y),
              style: { width: `${y}%` }
            }
          ) })
        ] }, p);
      }
      case "key_value":
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-kv", "data-mvu-widget": "key_value", children: [
          /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-value", children: m.value })
        ] }, p);
      case "tag_list":
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-tags", "data-mvu-widget": "tag_list", children: [
          m.label ? /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-label", children: m.label }) : null,
          /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-tag-row", children: m.tags.length === 0 ? /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-meta", children: "（无）" }) : m.tags.map((y, b) => /* @__PURE__ */ A.jsx("span", { className: "mvu-chip", children: y }, `${p}-t-${b}`)) })
        ] }, p);
      case "text":
        return /* @__PURE__ */ A.jsx("p", { className: "mvu-dpanel-text", "data-mvu-widget": "text", children: m.content }, p);
      case "action_row":
        return /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-actions", "data-mvu-widget": "action_row", children: m.actions.map((y, b) => /* @__PURE__ */ A.jsx(
          hv,
          {
            pluginId: a.spec.pluginId,
            action: y,
            actionKey: `${p}-a-${b}`,
            pendingConfirmKey: i,
            onRequestConfirm: o,
            onExecute: f
          },
          `${p}-a-${b}`
        )) }, p);
      case "item_list":
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-list", "data-mvu-widget": "item_list", children: [
          m.title ? /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-label", children: m.title }) : null,
          m.items.length === 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-meta", children: "（暂无条目）" }) : m.items.map((y) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-list-item", children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-list-info", children: [
              /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-item-name", children: y.label }),
              y.detail ? /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-item-detail", children: y.detail }) : null
            ] }),
            y.action ? /* @__PURE__ */ A.jsx(
              hv,
              {
                pluginId: a.spec.pluginId,
                action: y.action,
                actionKey: `${p}-item-${y.id}`,
                pendingConfirmKey: i,
                onRequestConfirm: o,
                onExecute: f,
                compact: !0
              }
            ) : null
          ] }, y.id))
        ] }, p);
      case "divider":
        return /* @__PURE__ */ A.jsx("hr", { className: "mvu-dpanel-divider", "data-mvu-widget": "divider" }, p);
    }
  };
  return /* @__PURE__ */ A.jsxs(
    "section",
    {
      className: "mvu-dpanel",
      "data-mvu-panel": a.spec.panelId,
      "data-mvu-panel-plugin": a.spec.pluginId,
      children: [
        /* @__PURE__ */ A.jsxs("header", { className: "mvu-dpanel-head", children: [
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-titles", children: [
            /* @__PURE__ */ A.jsx("h4", { className: "mvu-dpanel-title", children: a.spec.title }),
            a.spec.subtitle ? /* @__PURE__ */ A.jsx("p", { className: "mvu-dpanel-subtitle", children: a.spec.subtitle }) : null
          ] }),
          a.spec.badge ? /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-info", children: a.spec.badge }) : null
        ] }),
        s ? /* @__PURE__ */ A.jsx(
          "div",
          {
            className: `mvu-dpanel-feedback ${s.ok ? "mvu-pill-positive" : "mvu-pill-critical"}`,
            "data-mvu-panel-feedback": "true",
            children: s.text
          }
        ) : null,
        /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-body", children: a.spec.sections.map((m) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-section", "data-mvu-panel-section": m.id, children: [
          m.title ? /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-sec-title", children: m.title }) : null,
          m.widgets.map((g, v) => d(g, m.id, v))
        ] }, m.id)) })
      ]
    }
  );
}
function Z_(a) {
  return [...a].sort(
    (i, o) => (i.order ?? 100) - (o.order ?? 100) || i.panelId.localeCompare(o.panelId)
  );
}
function F_(a) {
  const i = Z_(a.panels);
  return i.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: a.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-stack", children: i.map((o) => /* @__PURE__ */ A.jsx(
    K_,
    {
      spec: o,
      ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {}
    },
    `${o.pluginId}:${o.panelId}`
  )) });
}
function J_(a = []) {
  const i = /* @__PURE__ */ new Map();
  for (const o of a)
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
      return [...i.values()].filter((s) => s.slot === o);
    },
    listAll() {
      return [...i.values()];
    },
    clear() {
      i.clear();
    }
  };
}
function W_(a) {
  return {
    pluginId: a.pluginId,
    slot: a.slot,
    getSnapshot: () => a.getSnapshot(),
    getPluginState: () => a.getSnapshot()[a.pluginId],
    dispatchAction(i, o) {
      return a.dispatchAction ? a.dispatchAction(a.pluginId, i, o) : { ok: !1, reason: "CustomViewHost has no dispatchAction handler wired." };
    },
    subscribe(i) {
      return a.subscribe ? a.subscribe(i) : () => {
      };
    }
  };
}
function My(a) {
  const i = ct.useRef(null), [o, s] = ct.useState(null);
  return ct.useEffect(() => {
    const c = i.current;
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
  }, [a.renderer, a.bridge]), /* @__PURE__ */ A.jsxs(
    "div",
    {
      className: `mvu-cview-host mvu-cview-slot-${a.renderer.slot}${a.className ? ` ${a.className}` : ""}`,
      "data-mvu-custom-view": a.renderer.id,
      "data-mvu-custom-view-slot": a.renderer.slot,
      "data-mvu-custom-view-plugin": a.renderer.pluginId,
      children: [
        o ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-cview-error", "data-mvu-custom-view-error": "true", children: [
          "视图「",
          a.renderer.title,
          "」异常：",
          o
        ] }) : null,
        /* @__PURE__ */ A.jsx("div", { ref: i, className: "mvu-cview-mount" })
      ]
    }
  );
}
function eC(a) {
  var f;
  const [i, o] = ct.useState(!1), s = a.stagedDraft;
  if (!s || s.pendingFacts.length === 0)
    return null;
  const c = s.pendingFacts.length;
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
                /* @__PURE__ */ A.jsx("span", { className: "mvu-staged-summary-text", children: ((f = s.pendingFacts[c - 1]) == null ? void 0 : f.summary) ?? "待随下回合提交的确定性操作" }),
                /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-meta", children: i ? "收起 ▴" : "详情 ▾" })
              ]
            }
          ),
          a.onDiscard ? /* @__PURE__ */ A.jsx(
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
        i ? /* @__PURE__ */ A.jsx("ul", { className: "mvu-staged-list", "data-mvu-staged-list": "true", children: s.pendingFacts.map((d) => /* @__PURE__ */ A.jsxs("li", { className: "mvu-staged-item", children: [
          /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: d.pluginId }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-staged-item-text", children: d.summary })
        ] }, d.factId)) }) : null
      ]
    }
  );
}
function tC(a) {
  const i = a.cues ?? [], o = a.summary.split("|").map((s) => s.trim()).filter((s) => s.length > 0);
  return /* @__PURE__ */ A.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ A.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ A.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      a.budgetWarning ? /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      a.walNotice ? /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: a.walNotice }) : null
    ] }),
    /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-chips", children: o.length > 0 ? o.map((s, c) => /* @__PURE__ */ A.jsx("span", { className: "mvu-chip", children: s }, `chip-${c}`)) : /* @__PURE__ */ A.jsx("span", { className: "mvu-chip", children: a.summary || "等待状态同步…" }) }),
    i.length > 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: i.slice(0, 4).map((s, c) => /* @__PURE__ */ A.jsx("span", { className: `mvu-pill mvu-pill-${s.tone}`, children: s.tags && s.tags.length > 0 ? s.tags.join("/") : s.type }, `cue-${c}`)) }) : null
  ] });
}
function nC(a) {
  switch (a) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}
function aC(a) {
  switch (a) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function lC(a) {
  var U, w, q, L;
  const i = (((U = a.declarativePanels) == null ? void 0 : U.length) ?? 0) > 0, o = (((w = a.modules) == null ? void 0 : w.length) ?? 0) > 0 || (((q = a.realms) == null ? void 0 : q.length) ?? 0) > 0, s = (a.drawerCustomViews ?? []).filter((k) => k.slot === "drawer_tab"), c = s.length > 0, f = a.initialTab ?? (i ? "panels" : o ? "modules" : "diagnostics"), [d, m] = ct.useState(f), [g, v] = ct.useState(((L = s[0]) == null ? void 0 : L.id) ?? null), [p, y] = ct.useState("");
  if (!a.open) return null;
  const b = Object.entries(a.pluginSummaries ?? {}), S = a.circuitStates ?? [], M = a.diagnostics ?? [], E = a.modules ?? [], $ = a.realms ?? [], W = s.find((k) => k.id === g) ?? s[0] ?? null, C = () => {
    const k = p.trim();
    !k || !a.onCreateRealm || (a.onCreateRealm(k), y(""));
  }, _ = /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
    a.inline ? null : /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-header", children: [
      /* @__PURE__ */ A.jsx("h2", { className: "mvu-drawer-title", children: "控制台与抽屉" }),
      /* @__PURE__ */ A.jsx(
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
    /* @__PURE__ */ A.jsxs("nav", { className: "mvu-drawer-tabs", role: "tablist", "aria-label": "控制台功能页签", children: [
      /* @__PURE__ */ A.jsx(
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
      /* @__PURE__ */ A.jsx(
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
      c ? /* @__PURE__ */ A.jsx(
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
      /* @__PURE__ */ A.jsx(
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
    /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-body", children: [
      d === "panels" ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "panels", children: [
        /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "声明式操作面板（0-Token 确定性操作）" }),
        /* @__PURE__ */ A.jsx(
          F_,
          {
            panels: a.declarativePanels ?? [],
            ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {}
          }
        ),
        a.worldbookStatus ? /* @__PURE__ */ A.jsxs("p", { className: "mvu-drawer-item-body", "data-mvu-worldbook-status": "true", children: [
          "世界书联动：",
          a.worldbookStatus
        ] }) : null,
        a.stateSnapshot ? /* @__PURE__ */ A.jsxs("details", { className: "mvu-drawer-item", "data-mvu-state-inspector": "true", children: [
          /* @__PURE__ */ A.jsxs("summary", { className: "mvu-drawer-item-title", children: [
            "实时状态变量树 / JSON 检视器（",
            Object.keys(a.stateSnapshot).length,
            " 个命名空间）"
          ] }),
          /* @__PURE__ */ A.jsx("pre", { className: "mvu-drawer-item-text", children: JSON.stringify(a.stateSnapshot, null, 2) })
        ] }) : null
      ] }) : null,
      d === "modules" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "modules", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "模块热开关（关闭即 0 Token）" }),
          E.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : E.map((k) => /* @__PURE__ */ A.jsxs(
            "div",
            {
              className: "mvu-drawer-item",
              "data-mvu-module-item": k.pluginId,
              children: [
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-titles", children: [
                    /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-item-title", children: k.displayName || k.pluginId }),
                    /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-meta", children: k.pluginId })
                  ] }),
                  /* @__PURE__ */ A.jsxs("label", { className: "mvu-switch-label", children: [
                    /* @__PURE__ */ A.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: k.enabled,
                        disabled: !k.toggleable || !a.onToggleModule,
                        "data-mvu-module-toggle": k.pluginId,
                        onChange: (te) => {
                          var ee;
                          return (ee = a.onToggleModule) == null ? void 0 : ee.call(a, k.pluginId, te.target.checked);
                        }
                      }
                    ),
                    /* @__PURE__ */ A.jsxs("span", { children: [
                      k.enabled ? "已开启" : "已休眠",
                      k.toggleable ? "" : " · 锁定"
                    ] })
                  ] })
                ] }),
                k.description ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: k.description }) : null,
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-stage-chips", children: [
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: nC(k.scope) }),
                  /* @__PURE__ */ A.jsx(
                    "span",
                    {
                      className: `mvu-pill ${k.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                      children: k.criticality === "critical" ? "核心" : "可选"
                    }
                  ),
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-positive", children: aC(k.extractionMode) })
                ] })
              ]
            },
            k.pluginId
          ))
        ] }),
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
          $.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-realm-list", children: $.map((k) => {
            const te = k.realmId === a.activeRealmId;
            return /* @__PURE__ */ A.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-realm-btn${te ? " mvu-btn-primary" : ""}`,
                "data-mvu-realm-select": k.realmId,
                onClick: () => {
                  var ee;
                  return (ee = a.onSwitchRealm) == null ? void 0 : ee.call(a, k.realmId);
                },
                children: [
                  /* @__PURE__ */ A.jsx("span", { children: k.name }),
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill", children: k.kind === "hub" ? "主世界" : "副本" })
                ]
              },
              k.realmId
            );
          }) }),
          a.onCreateRealm ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-realm-create", children: [
            /* @__PURE__ */ A.jsx(
              "input",
              {
                type: "text",
                className: "mvu-text-input",
                "data-mvu-realm-input": "true",
                value: p,
                placeholder: "新建动态副本名称…",
                onChange: (k) => y(k.target.value)
              }
            ),
            /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-realm-create": "true",
                disabled: !p.trim(),
                onClick: C,
                children: "创建"
              }
            )
          ] }) : null
        ] }),
        a.onThemeChange ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
          /* @__PURE__ */ A.jsx("div", { className: "mvu-theme-grid", children: N_.map((k) => {
            const te = (a.theme ?? "default") === k.id;
            return /* @__PURE__ */ A.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-theme-btn${te ? " mvu-btn-primary" : ""}`,
                "data-mvu-theme-pick": k.id,
                onClick: () => {
                  var ee;
                  return (ee = a.onThemeChange) == null ? void 0 : ee.call(a, k.id);
                },
                children: [
                  /* @__PURE__ */ A.jsx(
                    "span",
                    {
                      className: "mvu-theme-swatch",
                      style: { background: k.palette.accent, borderColor: k.palette.gold }
                    }
                  ),
                  /* @__PURE__ */ A.jsx("span", { children: k.name })
                ]
              },
              k.id
            );
          }) })
        ] }) : null,
        a.onLoadHd2dStage || a.onLoadStudioPaint ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "visual-packs", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "视觉拓展包（按需加载）" }),
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-theme-grid", children: [
            a.onLoadHd2dStage ? /* @__PURE__ */ A.jsx(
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
            a.onLoadStudioPaint ? /* @__PURE__ */ A.jsx(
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
          a.visualNotice ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-body", "data-mvu-visual-notice": "true", children: a.visualNotice }) : null
        ] }) : null,
        a.onSelectSubApiProfile ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-profile", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 连接配置（Connection Profile）" }),
          /* @__PURE__ */ A.jsxs(
            "select",
            {
              className: "mvu-text-input",
              "data-mvu-subapi-profile-select": "true",
              "aria-label": "选择副 API 连接配置",
              value: a.subApiProfileId ?? "",
              onChange: (k) => {
                var te;
                return (te = a.onSelectSubApiProfile) == null ? void 0 : te.call(a, k.target.value);
              },
              children: [
                /* @__PURE__ */ A.jsx("option", { value: "", children: "自动降级（酒馆默认静默通道）" }),
                (a.subApiProfiles ?? []).map((k) => /* @__PURE__ */ A.jsx("option", { value: k.id, children: k.label }, k.id))
              ]
            }
          ),
          /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-body", children: "推荐选择独立的 ConnectionManager Profile 以避免主对话上下文污染。" })
        ] }) : null
      ] }) : null,
      d === "views" && c ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "views", children: [
        /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-chips", children: s.map((k) => /* @__PURE__ */ A.jsx(
          "button",
          {
            type: "button",
            className: `mvu-btn mvu-touch-btn mvu-btn-compact${(W == null ? void 0 : W.id) === k.id ? " mvu-btn-primary" : ""}`,
            "data-mvu-cview-pick": k.id,
            onClick: () => v(k.id),
            children: k.title
          },
          k.id
        )) }),
        W && a.createCustomViewBridge ? /* @__PURE__ */ A.jsx(
          My,
          {
            renderer: W,
            bridge: a.createCustomViewBridge(W)
          }
        ) : /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
      ] }) : null,
      d === "diagnostics" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
          b.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : b.map(([k, te]) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-title", children: k }),
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: te })
          ] }, k))
        ] }),
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
          S.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : S.map((k) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": k.pluginId, children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-item-title", children: k.pluginId }),
              /* @__PURE__ */ A.jsxs(
                "span",
                {
                  className: `mvu-pill ${k.status === "circuit_open" ? "mvu-pill-critical" : k.status === "degraded" ? "mvu-pill-warning" : "mvu-pill-positive"}`,
                  children: [
                    k.status,
                    " (",
                    k.consecutiveFailures,
                    "/",
                    k.threshold,
                    ")"
                  ]
                }
              )
            ] }),
            k.lastError ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: k.lastError }) : null,
            k.status === "circuit_open" && a.onResetCircuit ? /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                onClick: () => {
                  var te;
                  return (te = a.onResetCircuit) == null ? void 0 : te.call(a, k.pluginId);
                },
                children: "恢复插件"
              }
            ) : null
          ] }, k.pluginId))
        ] }),
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
            /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
            M.length > 0 && a.onClearDiagnostics ? /* @__PURE__ */ A.jsx(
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
          M.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : M.slice().reverse().map((k) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-critical", children: k.failureKind }),
              /* @__PURE__ */ A.jsxs("span", { className: "mvu-drawer-meta", children: [
                "尝试 ",
                k.attempts,
                " 次 · ",
                k.elapsedMs,
                "ms"
              ] })
            ] }),
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: k.reason }),
            k.rawReplyPreview ? /* @__PURE__ */ A.jsx("pre", { className: "mvu-diag-pre", children: k.rawReplyPreview }) : null
          ] }, k.id))
        ] }),
        a.walNotice ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
          /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-text", children: a.walNotice })
        ] }) : null,
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
          /* @__PURE__ */ A.jsxs("label", { className: "mvu-toggle-row", children: [
            /* @__PURE__ */ A.jsx(
              "input",
              {
                type: "checkbox",
                checked: a.externalKeyboardEnterSend,
                onChange: (k) => a.onToggleExternalKeyboardEnterSend(k.target.checked)
              }
            ),
            /* @__PURE__ */ A.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
          ] })
        ] })
      ] }) : null
    ] })
  ] });
  return a.inline ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer mvu-drawer-inline", "data-mvu-drawer": "true", "aria-label": "MVU 集合控制台", children: _ }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: a.onClose, children: /* @__PURE__ */ A.jsx(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (k) => k.stopPropagation(),
      children: _
    }
  ) });
}
const iC = "mvu_core_studio_wal", al = "chat_entries", oC = "mvu_core_studio_wal_v1";
function rC(a) {
  return Array.isArray(a);
}
function Gf(a) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const i = globalThis.localStorage.getItem(a);
    if (!i) return [];
    const o = JSON.parse(i);
    return rC(o) ? o : [];
  } catch {
    return [];
  }
}
function pv(a, i) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(a, JSON.stringify(i)), !0);
  } catch {
    return !1;
  }
}
function sC(a) {
  return new Promise((i, o) => {
    if (typeof globalThis.indexedDB > "u") {
      o(new Error("IndexedDB unavailable"));
      return;
    }
    const s = globalThis.indexedDB.open(a, 1);
    s.onupgradeneeded = () => {
      const c = s.result;
      c.objectStoreNames.contains(al) || c.createObjectStore(al, { keyPath: "chatId" });
    }, s.onsuccess = () => i(s.result), s.onerror = () => o(s.error ?? new Error("IndexedDB open failed"));
  });
}
function vv(a, i) {
  return new Promise((o, s) => {
    const d = a.transaction(al, "readonly").objectStore(al).get(i);
    d.onsuccess = () => {
      const m = d.result;
      o(m && Array.isArray(m.entries) ? m.entries : []);
    }, d.onerror = () => s(d.error ?? new Error("IndexedDB get failed"));
  });
}
function uC(a, i) {
  return new Promise((o, s) => {
    const d = a.transaction(al, "readwrite").objectStore(al).put(i);
    d.onsuccess = () => o(), d.onerror = () => s(d.error ?? new Error("IndexedDB put failed"));
  });
}
function cC(a, i) {
  return new Promise((o, s) => {
    const d = a.transaction(al, "readwrite").objectStore(al).delete(i);
    d.onsuccess = () => o(), d.onerror = () => s(d.error ?? new Error("IndexedDB delete failed"));
  });
}
function fC(a = {}) {
  const i = a.dbName ?? iC, o = a.localStorageKey ?? oC, s = a.maxPerChat ?? rd, c = Math.min(
    Ff,
    a.globalLruCap ?? Ff
  );
  let f = !a.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function v() {
    if (f !== "indexeddb") return null;
    d || (d = sC(i).then((E) => (m = E, E)));
    try {
      return await d;
    } catch {
      return f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, null;
    }
  }
  async function p(E) {
    const $ = await v();
    if ($)
      try {
        const C = await vv($, E.chatId), _ = Jf(C, E, s);
        await uC($, { chatId: E.chatId, entries: _ });
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const C = Gf(o), _ = i1(C, E, c);
      if (pv(o, _)) return;
      f = "memory";
    }
    const W = g.get(E.chatId) ?? [];
    g.set(E.chatId, Jf(W, E, s));
  }
  async function y(E) {
    const $ = await v();
    if ($)
      try {
        return await vv($, E);
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return f === "localstorage" ? Gf(o).filter((W) => W.chatId === E) : g.get(E) ?? [];
  }
  async function b(E) {
    const $ = await v();
    if ($)
      try {
        await cC($, E);
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const W = Gf(o).filter((C) => C.chatId !== E);
      pv(o, W);
      return;
    }
    g.delete(E);
  }
  async function S(E, $) {
    const W = await y(E), C = s1(W, E, $);
    return W.length > 0 && C.discards.length === W.length && await b(E), C;
  }
  function M() {
    m && (m.close(), m = null), d = null, g.clear();
  }
  return {
    getBackend: () => f,
    append: p,
    listForChat: y,
    clearChat: b,
    recoverForChat: S,
    dispose: M
  };
}
var Yf = { exports: {} }, Lo = {}, Xf = { exports: {} }, Pf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yv;
function dC() {
  return yv || (yv = 1, (function(a) {
    function i(Q, X) {
      var P = Q.length;
      Q.push(X);
      e: for (; 0 < P; ) {
        var fe = P - 1 >>> 1, Y = Q[fe];
        if (0 < c(Y, X))
          Q[fe] = X, Q[P] = Y, P = fe;
        else break e;
      }
    }
    function o(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function s(Q) {
      if (Q.length === 0) return null;
      var X = Q[0], P = Q.pop();
      if (P !== X) {
        Q[0] = P;
        e: for (var fe = 0, Y = Q.length, de = Y >>> 1; fe < de; ) {
          var he = 2 * (fe + 1) - 1, be = Q[he], T = he + 1, H = Q[T];
          if (0 > c(be, P))
            T < Y && 0 > c(H, be) ? (Q[fe] = H, Q[T] = P, fe = T) : (Q[fe] = be, Q[he] = P, fe = he);
          else if (T < Y && 0 > c(H, P))
            Q[fe] = H, Q[T] = P, fe = T;
          else break e;
        }
      }
      return X;
    }
    function c(Q, X) {
      var P = Q.sortIndex - X.sortIndex;
      return P !== 0 ? P : Q.id - X.id;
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
    var g = [], v = [], p = 1, y = null, b = 3, S = !1, M = !1, E = !1, $ = !1, W = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, _ = typeof setImmediate < "u" ? setImmediate : null;
    function U(Q) {
      for (var X = o(v); X !== null; ) {
        if (X.callback === null) s(v);
        else if (X.startTime <= Q)
          s(v), X.sortIndex = X.expirationTime, i(g, X);
        else break;
        X = o(v);
      }
    }
    function w(Q) {
      if (E = !1, U(Q), !M)
        if (o(g) !== null)
          M = !0, q || (q = !0, ae());
        else {
          var X = o(v);
          X !== null && ue(w, X.startTime - Q);
        }
    }
    var q = !1, L = -1, k = 5, te = -1;
    function ee() {
      return $ ? !0 : !(a.unstable_now() - te < k);
    }
    function se() {
      if ($ = !1, q) {
        var Q = a.unstable_now();
        te = Q;
        var X = !0;
        try {
          e: {
            M = !1, E && (E = !1, C(L), L = -1), S = !0;
            var P = b;
            try {
              t: {
                for (U(Q), y = o(g); y !== null && !(y.expirationTime > Q && ee()); ) {
                  var fe = y.callback;
                  if (typeof fe == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var Y = fe(
                      y.expirationTime <= Q
                    );
                    if (Q = a.unstable_now(), typeof Y == "function") {
                      y.callback = Y, U(Q), X = !0;
                      break t;
                    }
                    y === o(g) && s(g), U(Q);
                  } else s(g);
                  y = o(g);
                }
                if (y !== null) X = !0;
                else {
                  var de = o(v);
                  de !== null && ue(
                    w,
                    de.startTime - Q
                  ), X = !1;
                }
              }
              break e;
            } finally {
              y = null, b = P, S = !1;
            }
            X = void 0;
          }
        } finally {
          X ? ae() : q = !1;
        }
      }
    }
    var ae;
    if (typeof _ == "function")
      ae = function() {
        _(se);
      };
    else if (typeof MessageChannel < "u") {
      var J = new MessageChannel(), ie = J.port2;
      J.port1.onmessage = se, ae = function() {
        ie.postMessage(null);
      };
    } else
      ae = function() {
        W(se, 0);
      };
    function ue(Q, X) {
      L = W(function() {
        Q(a.unstable_now());
      }, X);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, a.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : k = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, a.unstable_next = function(Q) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = b;
      }
      var P = b;
      b = X;
      try {
        return Q();
      } finally {
        b = P;
      }
    }, a.unstable_requestPaint = function() {
      $ = !0;
    }, a.unstable_runWithPriority = function(Q, X) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Q = 3;
      }
      var P = b;
      b = Q;
      try {
        return X();
      } finally {
        b = P;
      }
    }, a.unstable_scheduleCallback = function(Q, X, P) {
      var fe = a.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? fe + P : fe) : P = fe, Q) {
        case 1:
          var Y = -1;
          break;
        case 2:
          Y = 250;
          break;
        case 5:
          Y = 1073741823;
          break;
        case 4:
          Y = 1e4;
          break;
        default:
          Y = 5e3;
      }
      return Y = P + Y, Q = {
        id: p++,
        callback: X,
        priorityLevel: Q,
        startTime: P,
        expirationTime: Y,
        sortIndex: -1
      }, P > fe ? (Q.sortIndex = P, i(v, Q), o(g) === null && Q === o(v) && (E ? (C(L), L = -1) : E = !0, ue(w, P - fe))) : (Q.sortIndex = Y, i(g, Q), M || S || (M = !0, q || (q = !0, ae()))), Q;
    }, a.unstable_shouldYield = ee, a.unstable_wrapCallback = function(Q) {
      var X = b;
      return function() {
        var P = b;
        b = X;
        try {
          return Q.apply(this, arguments);
        } finally {
          b = P;
        }
      };
    };
  })(Pf)), Pf;
}
var bv;
function mC() {
  return bv || (bv = 1, Xf.exports = dC()), Xf.exports;
}
var Qf = { exports: {} }, Ht = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xv;
function gC() {
  if (xv) return Ht;
  xv = 1;
  var a = Ad();
  function i(p) {
    var y = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        y += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + p + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var s = {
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
  function m(p, y, b) {
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: S == null ? null : S === d ? d : "" + S,
      children: p,
      containerInfo: y,
      implementation: b
    };
  }
  var g = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(p, y) {
    if (p === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return Ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, Ht.browser = function(p) {
    return { $$typeof: f, _reason: p };
  }, Ht.createPortal = function(p, y) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return m(p, y, null, b);
  }, Ht.flushSync = function(p) {
    var y = g.T, b = s.p;
    try {
      if (g.T = null, s.p = 2, p) return p();
    } finally {
      g.T = y, s.p = b, s.d.f();
    }
  }, Ht.preconnect = function(p, y) {
    typeof p == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, s.d.C(p, y));
  }, Ht.prefetchDNS = function(p) {
    typeof p == "string" && s.d.D(p);
  }, Ht.preinit = function(p, y) {
    if (typeof p == "string" && y && typeof y.as == "string") {
      var b = y.as, S = v(b, y.crossOrigin), M = typeof y.integrity == "string" ? y.integrity : void 0, E = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      b === "style" ? s.d.S(
        p,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: S,
          integrity: M,
          fetchPriority: E
        }
      ) : b === "script" && s.d.X(p, {
        crossOrigin: S,
        integrity: M,
        fetchPriority: E,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Ht.preinitModule = function(p, y) {
    if (typeof p == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var b = v(
            y.as,
            y.crossOrigin
          );
          s.d.M(p, {
            crossOrigin: b,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && s.d.M(p);
  }, Ht.preload = function(p, y) {
    if (typeof p == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var b = y.as, S = v(b, y.crossOrigin);
      s.d.L(p, b, {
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
  }, Ht.preloadModule = function(p, y) {
    if (typeof p == "string")
      if (y) {
        var b = v(y.as, y.crossOrigin);
        s.d.m(p, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: b,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else s.d.m(p);
  }, Ht.requestFormReset = function(p) {
    s.d.r(p);
  }, Ht.unstable_batchedUpdates = function(p, y) {
    return p(y);
  }, Ht.useFormState = function(p, y, b) {
    return g.H.useFormState(p, y, b);
  }, Ht.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Ht.version = "19.3.1", Ht;
}
var Sv;
function hC() {
  if (Sv) return Qf.exports;
  Sv = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), Qf.exports = gC(), Qf.exports;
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
var Ev;
function pC() {
  if (Ev) return Lo;
  Ev = 1;
  var a = mC(), i = Ad(), o = hC();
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
  function v(e) {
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
  function p(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = p(e), t !== null) return t;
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
  function M(e) {
    var t = [null, null], n = b(e);
    return n === null || E(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function E(e, t, n, l) {
    for (; n !== null; ) {
      if (n === t) l.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (l.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && E(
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
  function $(e) {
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
  var W = null, C = null;
  function _(e, t, n) {
    return e === n ? !0 : e === t ? (W = e, !0) : !1;
  }
  function U(e, t, n) {
    return e === n ? (C = e, !1) : e === t ? (C !== null && (W = e), !0) : !1;
  }
  function w(e) {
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
  var L = Object.assign, k = Symbol.for("react.element"), te = Symbol.for("react.transitional.element"), ee = Symbol.for("react.portal"), se = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), J = Symbol.for("react.profiler"), ie = Symbol.for("react.consumer"), ue = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), X = Symbol.for("react.suspense"), P = Symbol.for("react.suspense_list"), fe = Symbol.for("react.memo"), Y = Symbol.for("react.lazy"), de = Symbol.for("react.activity"), he = Symbol.for("react.legacy_hidden"), be = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), H = Symbol.for("react.recoverable"), ne = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = ne && e[ne] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var O = Symbol.for("react.client.reference");
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === O ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case se:
        return "Fragment";
      case J:
        return "Profiler";
      case ae:
        return "StrictMode";
      case X:
        return "Suspense";
      case P:
        return "SuspenseList";
      case de:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ee:
          return "Portal";
        case ue:
          return e.displayName || "Context";
        case ie:
          return (e._context.displayName || "Context") + ".Consumer";
        case Q:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case fe:
          return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
        case Y:
          t = e._payload, e = e._init;
          try {
            return me(e(t));
          } catch {
          }
      }
    return null;
  }
  var pe = Array.isArray, oe = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, st = [], yt = -1;
  function it(e) {
    return { current: e };
  }
  function Xe(e) {
    0 > yt || (e.current = st[yt], st[yt] = null, yt--);
  }
  function Me(e, t) {
    yt++, st[yt] = e.current, e.current = t;
  }
  var Nt = it(null), Te = it(null), bt = it(null), Yt = it(null);
  function qn(e, t) {
    switch (Me(bt, t), Me(Te, e), Me(Nt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Qh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Qh(t), e = Kh(t, e);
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
    Xe(Nt), Me(Nt, e);
  }
  function Rt() {
    Xe(Nt), Xe(Te), Xe(bt);
  }
  function Aa(e) {
    var t = e.memoizedState;
    t !== null && (Ci._currentValue = t.memoizedState, Me(Yt, e)), t = Nt.current;
    var n = Kh(t, e.type);
    t !== n && (Me(Te, e), Me(Nt, n));
  }
  function Ee(e) {
    Te.current === e && (Xe(Nt), Xe(Te)), Yt.current === e && (Xe(Yt), Ci._currentValue = Ae);
  }
  var qe, ot;
  function Xt(e) {
    if (qe === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        qe = t && t[1] || "", ot = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + qe + e + ot;
  }
  var In = !1;
  function aa(e, t) {
    if (!e || In) return "";
    In = !0;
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
                } catch (ce) {
                  var R = ce;
                }
                Reflect.construct(e, [], F);
              } else {
                try {
                  F.call();
                } catch (ce) {
                  R = ce;
                }
                F = !1;
                try {
                  var I = Object.getOwnPropertyDescriptor(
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
                  F && (I !== void 0 ? Object.defineProperty(e.prototype, "props", I) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ce) {
                R = ce;
              }
              (F = e()) && typeof F.catch == "function" && F.catch(function() {
              });
            }
          } catch (ce) {
            if (ce && R && typeof ce.stack == "string")
              return [ce.stack, R.stack];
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
`), z = x.split(`
`);
        for (r = l = 0; l < N.length && !N[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; r < z.length && !z[r].includes(
          "DetermineComponentFrameRoot"
        ); )
          r++;
        if (l === N.length || r === z.length)
          for (l = N.length - 1, r = z.length - 1; 1 <= l && 0 <= r && N[l] !== z[r]; )
            r--;
        for (; 1 <= l && 0 <= r; l--, r--)
          if (N[l] !== z[r]) {
            if (l !== 1 || r !== 1)
              do
                if (l--, r--, 0 > r || N[l] !== z[r]) {
                  var G = `
` + N[l].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= l && 0 <= r);
            break;
          }
      }
    } finally {
      In = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Xt(n) : "";
  }
  function tr(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Xt(e.type);
      case 16:
        return Xt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Xt("Suspense Fallback") : Xt("Suspense");
      case 19:
        return Xt("SuspenseList");
      case 0:
      case 15:
        return aa(e.type, !1);
      case 11:
        return aa(e.type.render, !1);
      case 1:
        return aa(e.type, !0);
      case 31:
        return Xt("Activity");
      case 30:
        return Xt("ViewTransition");
      default:
        return "";
    }
  }
  function $i(e) {
    try {
      var t = "", n = null;
      do
        t += tr(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var zl = Object.prototype.hasOwnProperty, $l = a.unstable_scheduleCallback, Ul = a.unstable_cancelCallback, nr = a.unstable_shouldYield, ar = a.unstable_requestPaint, jt = a.unstable_now, uu = a.unstable_getCurrentPriorityLevel, lr = a.unstable_ImmediatePriority, la = a.unstable_UserBlockingPriority, ll = a.unstable_NormalPriority, ir = a.unstable_LowPriority, Ui = a.unstable_IdlePriority, or = a.log, rr = a.unstable_setDisableYieldValue, Ta = null, nt = null;
  function bn(e) {
    if (typeof or == "function" && rr(e), nt && typeof nt.setStrictMode == "function")
      try {
        nt.setStrictMode(Ta, e);
      } catch {
      }
  }
  var en = Math.clz32 ? Math.clz32 : V, Td = Math.log, sr = Math.LN2;
  function V(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Td(e) / sr | 0) | 0;
  }
  var Z = 256, le = 262144, Se = 4194304;
  function Oe(e) {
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
  function Ge(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var r = 0, u = e.suspendedLanes, h = e.pingedLanes;
    e = e.warmLanes;
    var x = l & 134217727;
    return x !== 0 ? (l = x & ~u, l !== 0 ? r = Oe(l) : (h &= x, h !== 0 ? r = Oe(h) : n || (n = x & ~e, n !== 0 && (r = Oe(n))))) : (x = l & ~u, x !== 0 ? r = Oe(x) : h !== 0 ? r = Oe(h) : n || (n = l & ~e, n !== 0 && (r = Oe(n)))), r === 0 ? 0 : t !== 0 && t !== r && (t & u) === 0 && (u = r & -r, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : r;
  }
  function Re(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Be(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var l = 31 - en(n), r = 1 << l;
        t |= e[l], n &= ~r;
      }
    return t;
  }
  function mt(e, t) {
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
  function kn() {
    var e = Se;
    return Se <<= 1, (Se & 62914560) === 0 && (Se = 4194304), e;
  }
  function gt(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ht(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Li(e, t, n, l, r, u) {
    var h = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var x = e.entanglements, N = e.expirationTimes, z = e.hiddenUpdates;
    for (n = h & ~n; 0 < n; ) {
      var G = 31 - en(n), F = 1 << G;
      x[G] = 0, N[G] = -1;
      var R = z[G];
      if (R !== null)
        for (z[G] = null, G = 0; G < R.length; G++) {
          var I = R[G];
          I !== null && (I.lane &= -536870913);
        }
      n &= ~F;
    }
    l !== 0 && ur(e, l, 0), u !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(h & ~t));
  }
  function ur(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - en(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function Bi(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - en(n), r = 1 << l;
      r & t | e[l] & t && (e[l] |= t), n &= ~r;
    }
  }
  function Vn(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : tn(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function tn(e) {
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
  function Na(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Hi() {
    var e = ve.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : wp(e.type));
  }
  function qi(e, t) {
    var n = ve.p;
    try {
      return ve.p = e, t();
    } finally {
      ve.p = n;
    }
  }
  var Dn = Math.random().toString(36).slice(2), Pe = "__reactFiber$" + Dn, xt = "__reactProps$" + Dn, Ll = "__reactContainer$" + Dn, Nd = "__reactEvents$" + Dn, Ry = "__reactListeners$" + Dn, jy = "__reactHandles$" + Dn, Md = "__reactResources$" + Dn, Ii = "__reactMarker$" + Dn, cr = "__reactLoad$" + Dn;
  function fr(e) {
    delete e[Pe], delete e[xt], delete e[Ry], delete e[jy];
  }
  function il(e) {
    var t;
    if (t = e[Pe]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Ll] || n[Pe]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = dp(e); e !== null; ) {
            if (n = e[Pe]) return n;
            e = dp(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Bl(e) {
    if (e = e[Pe] || e[Ll]) {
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
  function Hl(e) {
    var t = e[Md];
    return t || (t = e[Md] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Mt(e) {
    e[Ii] = !0;
  }
  function kd(e) {
    e[cr] = void 0;
  }
  var Dd = /* @__PURE__ */ new Set(), Od = {};
  function ol(e, t) {
    ql(e, t), ql(e + "Capture", t);
  }
  function ql(e, t) {
    for (Od[e] = t, e = 0; e < t.length; e++)
      Dd.add(t[e]);
  }
  var zy = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), wd = {}, Rd = {};
  function $y(e) {
    return zl.call(Rd, e) ? !0 : zl.call(wd, e) ? !1 : zy.test(e) ? Rd[e] = !0 : (wd[e] = !0, !1);
  }
  var Ie = !1;
  function jd() {
    var e = Ie;
    return Ie = !1, e;
  }
  function dr(e, t, n) {
    if ($y(t))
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
  function mr(e, t, n) {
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
  function ia(e, t, n, l) {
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
  function cn(e) {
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
  function zd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Uy(e, t, n) {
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
  function cu(e) {
    if (!e._valueTracker) {
      var t = zd(e) ? "checked" : "value";
      e._valueTracker = Uy(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function $d(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = zd(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Ly = /[\n"\\]/g;
  function xn(e) {
    return e.replace(
      Ly,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function fu(e, t, n, l, r, u, h, x) {
    e.name = "", h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"), t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + cn(t)) : e.value !== "" + cn(t) && (e.value = "" + cn(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"), t != null ? h === "number" && e.value == t ? du(e, cn(e.value)) : du(e, cn(t)) : n != null ? du(e, cn(n)) : l != null && e.removeAttribute("value"), r == null && u != null && (e.defaultChecked = !!u), r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + cn(x) : e.removeAttribute("name");
  }
  function Ud(e, t, n, l, r, u, h, x) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        cu(e);
        return;
      }
      n = n != null ? "" + cn(n) : "", t = t != null ? "" + cn(t) : n, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? r, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = x ? e.checked : !!l, e.defaultChecked = !!l, h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h), cu(e);
  }
  function du(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Il(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var r = 0; r < n.length; r++)
        t["$" + n[r]] = !0;
      for (n = 0; n < e.length; n++)
        r = t.hasOwnProperty("$" + e[n].value), e[n].selected !== r && (e[n].selected = r), r && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + cn(n), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === n) {
          e[r].selected = !0, l && (e[r].defaultSelected = !0);
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ld(e, t, n) {
    if (t != null && (t = "" + cn(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + cn(n) : "";
  }
  function Bd(e, t, n, l) {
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
    n = cn(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), cu(e);
  }
  function Vl(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var By = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Hd(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || By.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function qd(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", Ie = !0);
      for (var r in t)
        l = t[r], t.hasOwnProperty(r) && n[r] !== l && (Hd(e, r, l), Ie = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Hd(e, u, t[u]);
  }
  function mu(e) {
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
  var Hy = /* @__PURE__ */ new Map([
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
  ]), qy = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function gr(e) {
    return qy.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Gn() {
  }
  var gu = null;
  function hu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Gl = null, Yl = null;
  function Id(e) {
    var t = Bl(e);
    if (t && (e = t.stateNode)) {
      var n = e[xt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (fu(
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
              'input[name="' + xn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var r = l[xt] || null;
                if (!r) throw Error(s(90));
                fu(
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
              l = n[t], l.form === e.form && $d(l);
          }
          break e;
        case "textarea":
          Ld(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Il(e, !!n.multiple, t, !1);
      }
    }
  }
  var pu = !1;
  function Vd(e, t, n) {
    if (pu) return e(t, n);
    pu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (pu = !1, (Gl !== null || Yl !== null) && (gs(), Gl && (t = Gl, e = Yl, Yl = Gl = null, Id(t), e)))
        for (t = 0; t < e.length; t++) Id(e[t]);
    }
  }
  function Gi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = n[xt] || null;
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
  var oa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), vu = !1;
  if (oa)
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
  var Ma = null, yu = null, hr = null;
  function Gd() {
    if (hr) return hr;
    var e, t = yu, n = t.length, l, r = "value" in Ma ? Ma.value : Ma.textContent, u = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++) ;
    var h = n - e;
    for (l = 1; l <= h && t[n - l] === r[u - l]; l++) ;
    return hr = r.slice(e, 1 < l ? 1 - l : void 0);
  }
  function pr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function vr() {
    return !0;
  }
  function Yd() {
    return !1;
  }
  function Qt(e) {
    function t(n, l, r, u, h) {
      this._reactName = n, this._targetInst = r, this.type = l, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(u) : u[x]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? vr : Yd, this.isPropagationStopped = Yd, this;
    }
    return L(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = vr);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = vr);
      },
      persist: function() {
      },
      isPersistent: vr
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
  }, yr = Qt(ka), Xi = L({}, ka, { view: 0, detail: 0 }), Iy = Qt(Xi), bu, xu, Pi, br = L({}, Xi, {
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
    getModifierState: Eu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Pi && (Pi && e.type === "mousemove" ? (bu = e.screenX - Pi.screenX, xu = e.screenY - Pi.screenY) : xu = bu = 0, Pi = e), bu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : xu;
    }
  }), Xd = Qt(br), Vy = L({}, br, { dataTransfer: 0 }), Gy = Qt(Vy), Yy = L({}, Xi, { relatedTarget: 0 }), Su = Qt(Yy), Xy = L({}, ka, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Py = Qt(Xy), Qy = L({}, ka, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Ky = Qt(Qy), Zy = L({}, ka, { data: 0 }), Pd = Qt(Zy), Fy = {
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
  }, Jy = {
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
  }, Wy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function e0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Wy[e]) ? !!t[e] : !1;
  }
  function Eu() {
    return e0;
  }
  var t0 = L({}, Xi, {
    key: function(e) {
      if (e.key) {
        var t = Fy[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = pr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Jy[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Eu,
    charCode: function(e) {
      return e.type === "keypress" ? pr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? pr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), n0 = Qt(t0), a0 = L({}, br, {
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
  }), Qd = Qt(a0), l0 = L({}, ka, { submitter: 0 }), i0 = Qt(l0), o0 = L({}, Xi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Eu
  }), r0 = Qt(o0), s0 = L({}, ka, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), u0 = Qt(s0), c0 = L({}, br, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), f0 = Qt(c0), d0 = L({}, ka, {
    newState: 0,
    oldState: 0,
    source: 0
  }), m0 = Qt(d0), g0 = [9, 13, 27, 32], _u = oa && "CompositionEvent" in window, Qi = null;
  oa && "documentMode" in document && (Qi = document.documentMode);
  var h0 = oa && "TextEvent" in window && !Qi, Kd = oa && (!_u || Qi && 8 < Qi && 11 >= Qi), Zd = " ", Fd = !1;
  function Jd(e, t) {
    switch (e) {
      case "keyup":
        return g0.indexOf(t.keyCode) !== -1;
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
  function Wd(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Xl = !1;
  function p0(e, t) {
    switch (e) {
      case "compositionend":
        return Wd(t);
      case "keypress":
        return t.which !== 32 ? null : (Fd = !0, Zd);
      case "textInput":
        return e = t.data, e === Zd && Fd ? null : e;
      default:
        return null;
    }
  }
  function v0(e, t) {
    if (Xl)
      return e === "compositionend" || !_u && Jd(e, t) ? (e = Gd(), hr = yu = Ma = null, Xl = !1, e) : null;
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
        return Kd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var y0 = {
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
  function em(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!y0[e.type] : t === "textarea";
  }
  function tm(e, t, n, l) {
    Gl ? Yl ? Yl.push(l) : Yl = [l] : Gl = l, t = xs(t, "onChange"), 0 < t.length && (n = new yr(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var Ki = null, Zi = null;
  function b0(e) {
    Ih(e, 0);
  }
  function xr(e) {
    var t = Vi(e);
    if ($d(t)) return e;
  }
  function nm(e, t) {
    if (e === "change") return t;
  }
  var am = !1;
  if (oa) {
    var Cu;
    if (oa) {
      var Au = "oninput" in document;
      if (!Au) {
        var lm = document.createElement("div");
        lm.setAttribute("oninput", "return;"), Au = typeof lm.oninput == "function";
      }
      Cu = Au;
    } else Cu = !1;
    am = Cu && (!document.documentMode || 9 < document.documentMode);
  }
  function im() {
    Ki && (Ki.detachEvent("onpropertychange", om), Zi = Ki = null);
  }
  function om(e) {
    if (e.propertyName === "value" && xr(Zi)) {
      var t = [];
      tm(
        t,
        Zi,
        e,
        hu(e)
      ), Vd(b0, t);
    }
  }
  function x0(e, t, n) {
    e === "focusin" ? (im(), Ki = t, Zi = n, Ki.attachEvent("onpropertychange", om)) : e === "focusout" && im();
  }
  function S0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return xr(Zi);
  }
  function E0(e, t) {
    if (e === "click") return xr(t);
  }
  function _0(e, t) {
    if (e === "input" || e === "change")
      return xr(t);
  }
  function C0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var fn = typeof Object.is == "function" ? Object.is : C0;
  function Fi(e, t) {
    if (fn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var r = n[l];
      if (!zl.call(t, r) || !fn(e[r], t[r]))
        return !1;
    }
    return !0;
  }
  function Tu(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function rm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function sm(e, t) {
    var n = rm(e);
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
      n = rm(n);
    }
  }
  function um(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? um(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function cm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Tu(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Tu(e.document);
    }
    return t;
  }
  function Nu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var A0 = oa && "documentMode" in document && 11 >= document.documentMode, Pl = null, Mu = null, Ji = null, ku = !1;
  function fm(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ku || Pl == null || Pl !== Tu(l) || (l = Pl, "selectionStart" in l && Nu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Ji && Fi(Ji, l) || (Ji = l, l = xs(Mu, "onSelect"), 0 < l.length && (t = new yr(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: l }), t.target = Pl)));
  }
  function rl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ql = {
    animationend: rl("Animation", "AnimationEnd"),
    animationiteration: rl("Animation", "AnimationIteration"),
    animationstart: rl("Animation", "AnimationStart"),
    transitionrun: rl("Transition", "TransitionRun"),
    transitionstart: rl("Transition", "TransitionStart"),
    transitioncancel: rl("Transition", "TransitionCancel"),
    transitionend: rl("Transition", "TransitionEnd")
  }, Du = {}, dm = {};
  oa && (dm = document.createElement("div").style, "AnimationEvent" in window || (delete Ql.animationend.animation, delete Ql.animationiteration.animation, delete Ql.animationstart.animation), "TransitionEvent" in window || delete Ql.transitionend.transition);
  function sl(e) {
    if (Du[e]) return Du[e];
    if (!Ql[e]) return e;
    var t = Ql[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in dm)
        return Du[e] = t[n];
    return e;
  }
  var mm = sl("animationend"), gm = sl("animationiteration"), hm = sl("animationstart"), T0 = sl("transitionrun"), N0 = sl("transitionstart"), M0 = sl("transitioncancel"), pm = sl("transitionend"), vm = /* @__PURE__ */ new Map(), Ou = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ou.push("scrollEnd");
  function On(e, t) {
    vm.set(e, t), ol(t, [e]);
  }
  var k0 = 0;
  function ra(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = zn.identifierPrefix;
    var n = k0++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function ym(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = gi;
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
  function sa(e, t) {
    return e = ym(e), t = ym(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Sr = typeof reportError == "function" ? reportError : function(e) {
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
  }, Sn = [], Kl = 0, wu = 0;
  function Er() {
    for (var e = Kl, t = wu = Kl = 0; t < e; ) {
      var n = Sn[t];
      Sn[t++] = null;
      var l = Sn[t];
      Sn[t++] = null;
      var r = Sn[t];
      Sn[t++] = null;
      var u = Sn[t];
      if (Sn[t++] = null, l !== null && r !== null) {
        var h = l.pending;
        h === null ? r.next = r : (r.next = h.next, h.next = r), l.pending = r;
      }
      u !== 0 && bm(n, r, u);
    }
  }
  function _r(e, t, n, l) {
    Sn[Kl++] = e, Sn[Kl++] = t, Sn[Kl++] = n, Sn[Kl++] = l, wu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Ru(e, t, n, l) {
    return _r(e, t, n, l), Cr(e);
  }
  function ul(e, t) {
    return _r(e, null, null, t), Cr(e);
  }
  function bm(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var r = !1, u = e.return; u !== null; )
      u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (r = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, r && t !== null && (r = 31 - en(n), e = u.hiddenUpdates, l = e[r], l === null ? e[r] = [t] : l.push(t), t.lane = n | 536870912), u) : null;
  }
  function Cr(e) {
    if (50 < So)
      throw So = 0, ms = null, Error(s(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Zl = {};
  function D0(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function nn(e, t, n, l) {
    return new D0(e, t, n, l);
  }
  function ju(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ua(e, t) {
    var n = e.alternate;
    return n === null ? (n = nn(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function xm(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Ar(e, t, n, l, r, u) {
    var h = 0;
    if (l = e, typeof l == "function") ju(l) && (h = 1);
    else if (typeof l == "string")
      h = lx(
        e,
        n,
        Nt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case de:
          return e = nn(31, n, t, r), e.elementType = de, e.lanes = u, e;
        case se:
          return cl(n.children, r, u, t);
        case ae:
          h = 8, r |= 24;
          break;
        case J:
          return e = nn(12, n, t, r | 2), e.elementType = J, e.lanes = u, e;
        case X:
          return e = nn(13, n, t, r), e.elementType = X, e.lanes = u, e;
        case P:
          return e = nn(19, n, t, r), e.elementType = P, e.lanes = u, e;
        case he:
        case T:
          return e = r | 32, e = nn(30, n, t, e), e.elementType = T, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case ue:
                h = 10;
                break e;
              case ie:
                h = 9;
                break e;
              case Q:
                h = 11;
                break e;
              case fe:
                h = 14;
                break e;
              case Y:
                h = 16, l = null;
                break e;
            }
          h = 29, n = Error(
            s(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = nn(h, n, t, r), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function cl(e, t, n, l) {
    return e = nn(7, e, l, t), e.lanes = n, e;
  }
  function zu(e, t, n) {
    return e = nn(6, e, null, t), e.lanes = n, e;
  }
  function Sm(e) {
    var t = nn(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function $u(e, t, n) {
    return t = nn(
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
  var Em = /* @__PURE__ */ new WeakMap();
  function En(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Em.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: $i(t)
      }, Em.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: $i(t)
    };
  }
  var Fl = [], Jl = 0, Tr = null, Wi = 0, _n = [], Cn = 0, Da = null, Yn = 1, Xn = "";
  function ca(e, t) {
    Fl[Jl++] = Wi, Fl[Jl++] = Tr, Tr = e, Wi = t;
  }
  function _m(e, t, n) {
    _n[Cn++] = Yn, _n[Cn++] = Xn, _n[Cn++] = Da, Da = e;
    var l = Yn;
    e = Xn;
    var r = 32 - en(l) - 1;
    l &= ~(1 << r), n += 1;
    var u = 32 - en(t) + r;
    if (30 < u) {
      var h = r - r % 5;
      u = (l & (1 << h) - 1).toString(32), l >>= h, r -= h, Yn = 1 << 32 - en(t) + r | n << r | l, Xn = u + e;
    } else
      Yn = 1 << u | n << r | l, Xn = e;
  }
  function Nr(e) {
    e.return !== null && (ca(e, 1), _m(e, 1, 0));
  }
  function Uu(e) {
    for (; e === Tr; )
      Tr = Fl[--Jl], Fl[Jl] = null, Wi = Fl[--Jl], Fl[Jl] = null;
    for (; e === Da; )
      Da = _n[--Cn], _n[Cn] = null, Xn = _n[--Cn], _n[Cn] = null, Yn = _n[--Cn], _n[Cn] = null;
  }
  function Cm(e, t) {
    _n[Cn++] = Yn, _n[Cn++] = Xn, _n[Cn++] = Da, Yn = t.id, Xn = t.overflow, Da = e;
  }
  var kt = null, at = null, we = !1, Oa = null, An = !1, Lu = Error(s(519));
  function wa(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw eo(En(t, e)), Lu;
  }
  function Am(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[Pe] = e, t[xt] = l, n) {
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
        for (n = 0; n < _o.length; n++)
          ze(_o[n], t);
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
        ze("invalid", t), Ud(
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
        ze("invalid", t), Bd(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || Xh(t.textContent, n) ? (l.popover != null && (ze("beforetoggle", t), ze("toggle", t)), l.onScroll != null && ze("scroll", t), l.onScrollEnd != null && ze("scrollend", t), l.onClick != null && (t.onclick = Gn), t = !0) : t = !1, t || wa(e, !0);
  }
  function Mr(e) {
    for (kt = e.return; kt; )
      switch (kt.tag) {
        case 5:
        case 31:
        case 13:
          An = !1;
          return;
        case 27:
        case 3:
          An = !0;
          return;
        default:
          kt = kt.return;
      }
  }
  function Wl(e) {
    if (e !== kt) return !1;
    if (!we) return Mr(e), we = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || hf(e.type, e.memoizedProps)), n = !n), n && at && wa(e), Mr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      at = fp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      at = fp(e);
    } else
      t === 27 ? (t = at, Qa(e.type) ? (e = Cf, Cf = null, at = e) : at = t) : at = kt ? Nn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function fl() {
    at = kt = null, we = !1;
  }
  function Bu() {
    var e = Oa;
    return e !== null && (on === null ? on = e : on.push.apply(
      on,
      e
    ), Oa = null), e;
  }
  function eo(e) {
    Oa === null ? Oa = [e] : Oa.push(e);
  }
  var Hu = it(null), dl = null, fa = null;
  function Ra(e, t, n) {
    Me(Hu, t._currentValue), t._currentValue = n;
  }
  function da(e) {
    e._currentValue = Hu.current, Xe(Hu);
  }
  function kr(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function qu(e, t, n, l) {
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
              u.lanes |= n, x = u.alternate, x !== null && (x.lanes |= n), kr(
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
        h.lanes |= n, u = h.alternate, u !== null && (u.lanes |= n), kr(h, n, e), h = null;
      } else
        r.tag === 13 && r.memoizedState !== null && r.memoizedState.dehydrated === null ? (r.lanes |= n, h = r.alternate, h !== null && (h.lanes |= n), kr(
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
          fn(r.pendingProps.value, h.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (r === Yt.current) {
        if (h = r.alternate, h === null) throw Error(s(387));
        h.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push(Ci) : e = [Ci]);
      }
      r = r.return;
    }
    return e !== null && qu(
      t,
      e,
      n,
      l
    ), t.flags |= 262144, e !== null;
  }
  function Dr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!fn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function gl(e) {
    dl = e, fa = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function zt(e) {
    return Tm(dl, e);
  }
  function Or(e, t) {
    return dl === null && gl(e), Tm(e, t);
  }
  function Tm(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, fa === null) {
      if (e === null) throw Error(s(308));
      fa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else fa = fa.next = t;
    return n;
  }
  var O0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, w0 = a.unstable_scheduleCallback, R0 = a.unstable_NormalPriority, St = {
    $$typeof: ue,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Iu() {
    return {
      controller: new O0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function to(e) {
    e.refCount--, e.refCount === 0 && w0(R0, function() {
      e.controller.abort();
    });
  }
  function Nm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        n.indexOf(l) === -1 && n.push(l);
      }
    }
  }
  var no = null;
  function j0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var ao = null, Vu = 0, hl = 0, ei = null;
  function z0(e, t) {
    if (ao === null) {
      var n = ao = [];
      Vu = 0, hl = of(), ei = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return Vu++, t.then(Mm, Mm), t;
  }
  function Mm() {
    if (--Vu === 0 && (no = null, ao !== null)) {
      ei !== null && (ei.status = "fulfilled");
      var e = ao;
      ao = null, hl = 0, ei = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function $0(e, t) {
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
  var km = oe.S;
  oe.S = function(e, t) {
    if (Sh = jt(), typeof t == "object" && t !== null && typeof t.then == "function" && z0(e, t), no !== null)
      for (var n = yi; n !== null; )
        Nm(n, no), n = n.next;
    if (n = e.types, n !== null) {
      for (var l = yi; l !== null; )
        Nm(l, n), l = l.next;
      if (hl !== 0) {
        l = no, l === null && (l = no = []);
        for (var r = 0; r < n.length; r++) {
          var u = n[r];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    km !== null && km(e, t);
  };
  var pl = it(null);
  function Gu() {
    var e = pl.current;
    return e !== null ? e : tt.pooledCache;
  }
  function wr(e, t) {
    t === null ? Me(pl, pl.current) : Me(pl, t.pool);
  }
  function Dm() {
    var e = Gu();
    return e === null ? null : { parent: St._currentValue, pool: e };
  }
  var ti = Error(s(460)), Yu = Error(s(474)), Rr = Error(s(542)), jr = { then: function() {
  } };
  function Om(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function wm(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Gn, Gn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, jm(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Gn, Gn);
        else {
          if (e = tt, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, jm(e), e;
        }
        throw yl = t, ti;
    }
  }
  function vl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (yl = n, ti) : n;
    }
  }
  var yl = null;
  function Rm() {
    if (yl === null) throw Error(s(459));
    var e = yl;
    return yl = null, e;
  }
  function jm(e) {
    if (e === ti || e === Rr)
      throw Error(s(483));
  }
  var ni = null, lo = 0;
  function zr(e) {
    var t = lo;
    return lo += 1, ni === null && (ni = []), wm(ni, e, t);
  }
  function ja(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function $r(e, t) {
    throw t.$$typeof === k ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(
      s(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function zm(e) {
    function t(j, D) {
      if (e) {
        var B = j.deletions;
        B === null ? (j.deletions = [D], j.flags |= 16) : B.push(D);
      }
    }
    function n(j, D) {
      if (!e) return null;
      for (; D !== null; )
        t(j, D), D = D.sibling;
      return null;
    }
    function l(j) {
      for (var D = /* @__PURE__ */ new Map(); j !== null; )
        j.key === null ? D.set(j.index, j) : D.set(j.key, j), j = j.sibling;
      return D;
    }
    function r(j, D) {
      return j = ua(j, D), j.index = 0, j.sibling = null, j;
    }
    function u(j, D, B) {
      return j.index = B, e ? (B = j.alternate, B !== null ? (B = B.index, B < D ? (j.flags |= 2, D) : B) : (j.flags |= 134217730, D)) : (j.flags |= 1048576, D);
    }
    function h(j) {
      return e && j.alternate === null && (j.flags |= 134217730), j;
    }
    function x(j, D, B, K) {
      return D === null || D.tag !== 6 ? (D = zu(B, j.mode, K), D.return = j, D) : (D = r(D, B), D.return = j, D);
    }
    function N(j, D, B, K) {
      var ge = B.type;
      return ge === se ? (j = G(
        j,
        D,
        B.props.children,
        K,
        B.key
      ), ja(j, B), j) : D !== null && (D.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === Y && vl(ge) === D.type) ? (D = r(D, B.props), ja(D, B), D.return = j, D) : (D = Ar(
        B.type,
        B.key,
        B.props,
        null,
        j.mode,
        K
      ), ja(D, B), D.return = j, D);
    }
    function z(j, D, B, K) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== B.containerInfo || D.stateNode.implementation !== B.implementation ? (D = $u(B, j.mode, K), D.return = j, D) : (D = r(D, B.children || []), D.return = j, D);
    }
    function G(j, D, B, K, ge) {
      return D === null || D.tag !== 7 ? (D = cl(
        B,
        j.mode,
        K,
        ge
      ), D.return = j, D) : (D = r(D, B), D.return = j, D);
    }
    function F(j, D, B) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = zu(
          "" + D,
          j.mode,
          B
        ), D.return = j, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case te:
            return B = Ar(
              D.type,
              D.key,
              D.props,
              null,
              j.mode,
              B
            ), ja(B, D), B.return = j, B;
          case ee:
            return D = $u(
              D,
              j.mode,
              B
            ), D.return = j, D;
          case Y:
            return D = vl(D), F(j, D, B);
        }
        if (pe(D) || re(D))
          return D = cl(
            D,
            j.mode,
            B,
            null
          ), D.return = j, D;
        if (typeof D.then == "function")
          return F(j, zr(D), B);
        if (D.$$typeof === ue)
          return F(
            j,
            Or(j, D),
            B
          );
        $r(j, D);
      }
      return null;
    }
    function R(j, D, B, K) {
      var ge = D !== null ? D.key : null;
      if (typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint")
        return ge !== null ? null : x(j, D, "" + B, K);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case te:
            return B.key === ge ? N(j, D, B, K) : null;
          case ee:
            return B.key === ge ? z(j, D, B, K) : null;
          case Y:
            return B = vl(B), R(j, D, B, K);
        }
        if (pe(B) || re(B))
          return ge !== null ? null : G(j, D, B, K, null);
        if (typeof B.then == "function")
          return R(
            j,
            D,
            zr(B),
            K
          );
        if (B.$$typeof === ue)
          return R(
            j,
            D,
            Or(j, B),
            K
          );
        $r(j, B);
      }
      return null;
    }
    function I(j, D, B, K, ge) {
      if (typeof K == "string" && K !== "" || typeof K == "number" || typeof K == "bigint")
        return j = j.get(B) || null, x(D, j, "" + K, ge);
      if (typeof K == "object" && K !== null) {
        switch (K.$$typeof) {
          case te:
            return j = j.get(
              K.key === null ? B : K.key
            ) || null, N(D, j, K, ge);
          case ee:
            return j = j.get(
              K.key === null ? B : K.key
            ) || null, z(D, j, K, ge);
          case Y:
            return K = vl(K), I(
              j,
              D,
              B,
              K,
              ge
            );
        }
        if (pe(K) || re(K))
          return j = j.get(B) || null, G(D, j, K, ge, null);
        if (typeof K.then == "function")
          return I(
            j,
            D,
            B,
            zr(K),
            ge
          );
        if (K.$$typeof === ue)
          return I(
            j,
            D,
            B,
            Or(D, K),
            ge
          );
        $r(D, K);
      }
      return null;
    }
    function ce(j, D, B, K) {
      for (var ge = null, Ue = null, xe = D, Ce = D = 0, Ct = null; xe !== null && Ce < B.length; Ce++) {
        xe.index > Ce ? (Ct = xe, xe = null) : Ct = xe.sibling;
        var Le = R(
          j,
          xe,
          B[Ce],
          K
        );
        if (Le === null) {
          xe === null && (xe = Ct);
          break;
        }
        e && xe && Le.alternate === null && t(j, xe), D = u(Le, D, Ce), Ue === null ? ge = Le : Ue.sibling = Le, Ue = Le, xe = Ct;
      }
      if (Ce === B.length)
        return n(j, xe), we && ca(j, Ce), ge;
      if (xe === null) {
        for (; Ce < B.length; Ce++)
          xe = F(j, B[Ce], K), xe !== null && (D = u(
            xe,
            D,
            Ce
          ), Ue === null ? ge = xe : Ue.sibling = xe, Ue = xe);
        return we && ca(j, Ce), ge;
      }
      for (xe = l(xe); Ce < B.length; Ce++)
        Ct = I(
          xe,
          j,
          Ce,
          B[Ce],
          K
        ), Ct !== null && (e && (Le = Ct.alternate, Le !== null && xe.delete(Le.key === null ? Ce : Le.key)), D = u(
          Ct,
          D,
          Ce
        ), Ue === null ? ge = Ct : Ue.sibling = Ct, Ue = Ct);
      return e && xe.forEach(function(Wa) {
        return t(j, Wa);
      }), we && ca(j, Ce), ge;
    }
    function ye(j, D, B, K) {
      if (B == null) throw Error(s(151));
      for (var ge = null, Ue = null, xe = D, Ce = D = 0, Ct = null, Le = B.next(); xe !== null && !Le.done; Ce++, Le = B.next()) {
        xe.index > Ce ? (Ct = xe, xe = null) : Ct = xe.sibling;
        var Wa = R(j, xe, Le.value, K);
        if (Wa === null) {
          xe === null && (xe = Ct);
          break;
        }
        e && xe && Wa.alternate === null && t(j, xe), D = u(Wa, D, Ce), Ue === null ? ge = Wa : Ue.sibling = Wa, Ue = Wa, xe = Ct;
      }
      if (Le.done)
        return n(j, xe), we && ca(j, Ce), ge;
      if (xe === null) {
        for (; !Le.done; Ce++, Le = B.next())
          Le = F(j, Le.value, K), Le !== null && (D = u(Le, D, Ce), Ue === null ? ge = Le : Ue.sibling = Le, Ue = Le);
        return we && ca(j, Ce), ge;
      }
      for (xe = l(xe); !Le.done; Ce++, Le = B.next())
        Le = I(xe, j, Ce, Le.value, K), Le !== null && (e && (Ct = Le.alternate, Ct !== null && xe.delete(
          Ct.key === null ? Ce : Ct.key
        )), D = u(Le, D, Ce), Ue === null ? ge = Le : Ue.sibling = Le, Ue = Le);
      return e && xe.forEach(function(px) {
        return t(j, px);
      }), we && ca(j, Ce), ge;
    }
    function De(j, D, B, K) {
      if (typeof B == "object" && B !== null && B.type === se && B.key === null && B.props.ref === void 0 && (B = B.props.children), typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case te:
            e: {
              for (var ge = B.key; D !== null; ) {
                if (D.key === ge) {
                  if (ge = B.type, ge === se) {
                    if (D.tag === 7) {
                      n(
                        j,
                        D.sibling
                      ), K = r(
                        D,
                        B.props.children
                      ), ja(K, B), K.return = j, j = K;
                      break e;
                    }
                  } else if (D.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === Y && vl(ge) === D.type) {
                    n(
                      j,
                      D.sibling
                    ), K = r(D, B.props), ja(K, B), K.return = j, j = K;
                    break e;
                  }
                  n(j, D);
                  break;
                } else t(j, D);
                D = D.sibling;
              }
              B.type === se ? (K = cl(
                B.props.children,
                j.mode,
                K,
                B.key
              ), ja(K, B), K.return = j, j = K) : (K = Ar(
                B.type,
                B.key,
                B.props,
                null,
                j.mode,
                K
              ), ja(K, B), K.return = j, j = K);
            }
            return h(j);
          case ee:
            e: {
              for (ge = B.key; D !== null; ) {
                if (D.key === ge)
                  if (D.tag === 4 && D.stateNode.containerInfo === B.containerInfo && D.stateNode.implementation === B.implementation) {
                    n(
                      j,
                      D.sibling
                    ), K = r(D, B.children || []), K.return = j, j = K;
                    break e;
                  } else {
                    n(j, D);
                    break;
                  }
                else t(j, D);
                D = D.sibling;
              }
              K = $u(B, j.mode, K), K.return = j, j = K;
            }
            return h(j);
          case Y:
            return B = vl(B), De(
              j,
              D,
              B,
              K
            );
        }
        if (pe(B))
          return ce(
            j,
            D,
            B,
            K
          );
        if (re(B)) {
          if (ge = re(B), typeof ge != "function") throw Error(s(150));
          return B = ge.call(B), ye(
            j,
            D,
            B,
            K
          );
        }
        if (typeof B.then == "function")
          return De(
            j,
            D,
            zr(B),
            K
          );
        if (B.$$typeof === ue)
          return De(
            j,
            D,
            Or(j, B),
            K
          );
        $r(j, B);
      }
      return typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint" ? (B = "" + B, D !== null && D.tag === 6 ? (n(j, D.sibling), K = r(D, B), K.return = j, j = K) : (n(j, D), K = zu(B, j.mode, K), K.return = j, j = K), h(j)) : n(j, D);
    }
    return function(j, D, B, K) {
      try {
        lo = 0;
        var ge = De(
          j,
          D,
          B,
          K
        );
        return ni = null, ge;
      } catch (xe) {
        if (xe === ti || xe === Rr) throw xe;
        var Ue = nn(29, xe, null, j.mode);
        return Ue.lanes = K, Ue.return = j, Ue;
      } finally {
      }
    };
  }
  var bl = zm(!0), $m = zm(!1), za = !1;
  function Xu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Pu(e, t) {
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
    if (l = l.shared, (Ye & 2) !== 0) {
      var r = l.pending;
      return r === null ? t.next = t : (t.next = r.next, r.next = t), l.pending = t, t = Cr(e), bm(e, null, n), t;
    }
    return _r(e, l, t, n), Cr(e);
  }
  function io(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Bi(e, n);
    }
  }
  function Qu(e, t) {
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
      var e = ei;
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
      var N = x, z = N.next;
      N.next = null, h === null ? u = z : h.next = z, h = N;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, x = G.lastBaseUpdate, x !== h && (x === null ? G.firstBaseUpdate = z : x.next = z, G.lastBaseUpdate = N));
    }
    if (u !== null) {
      var F = r.baseState;
      h = 0, G = z = N = null, x = u;
      do {
        var R = x.lane & -536870913, I = R !== x.lane;
        if (I ? ($e & R) === R : (l & R) === R) {
          R !== 0 && R === hl && (Ku = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var ce = e, ye = x;
            R = t;
            var De = n;
            switch (ye.tag) {
              case 1:
                if (ce = ye.payload, typeof ce == "function") {
                  F = ce.call(De, F, R);
                  break e;
                }
                F = ce;
                break e;
              case 3:
                ce.flags = ce.flags & -65537 | 128;
              case 0:
                if (ce = ye.payload, R = typeof ce == "function" ? ce.call(De, F, R) : ce, R == null) break e;
                F = L({}, F, R);
                break e;
              case 2:
                za = !0;
            }
          }
          R = x.callback, R !== null && (e.flags |= 64, I && (e.flags |= 8192), I = r.callbacks, I === null ? r.callbacks = [R] : I.push(R));
        } else
          I = {
            lane: R,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, G === null ? (z = G = I, N = F) : G = G.next = I, h |= R;
        if (x = x.next, x === null) {
          if (x = r.shared.pending, x === null)
            break;
          I = x, x = I.next, I.next = null, r.lastBaseUpdate = I, r.shared.pending = null;
        }
      } while (!0);
      G === null && (N = F), r.baseState = N, r.firstBaseUpdate = z, r.lastBaseUpdate = G, u === null && (r.shared.lanes = 0), Ga |= h, e.lanes = h, e.memoizedState = F;
    }
  }
  function Um(e, t) {
    if (typeof e != "function")
      throw Error(s(191, e));
    e.call(t);
  }
  function Lm(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Um(n[e], t);
  }
  var La = it(null), Ur = it(0);
  function Bm(e, t) {
    e = va, Me(Ur, e), Me(La, t), va = e | t.baseLanes;
  }
  function Zu() {
    Me(Ur, va), Me(La, La.current);
  }
  function Fu() {
    va = Ur.current, Xe(La), Xe(Ur);
  }
  var $t = it(null), Pt = null;
  function Ba(e) {
    var t = e.alternate;
    Me(Ut, Ut.current & 1), Me($t, e), Pt === null && (t === null || La.current !== null || t.memoizedState !== null) && (Pt = e);
  }
  function Ju(e) {
    Me(Ut, Ut.current), Me($t, e), Pt === null && (Pt = e);
  }
  function Hm(e) {
    e.tag === 22 ? (Me(Ut, Ut.current), Me($t, e), Pt === null && (Pt = e)) : Ha();
  }
  function Ha() {
    Me(Ut, Ut.current), Me($t, $t.current);
  }
  function dn(e) {
    Xe($t), Pt === e && (Pt = null), Xe(Ut);
  }
  var Ut = it(0);
  function so(e, t) {
    Me($t, $t.current), Me(Ut, t);
  }
  function Wu(e) {
    Xe(Ut), Xe($t), Pt === e && (Pt = null);
  }
  function Lr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Ef(n) || _f(n)))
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
  var ma = 0, ke = null, Je = null, Et = null, Br = !1, ai = !1, xl = !1, Hr = 0, uo = 0, li = null, U0 = 0;
  function ft() {
    throw Error(s(321));
  }
  function ec(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!fn(e[n], t[n])) return !1;
    return !0;
  }
  function tc(e, t, n, l, r, u) {
    return ma = u, ke = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, oe.H = e === null || e.memoizedState === null ? _g : Cg, xl = !1, u = n(l, r), xl = !1, ai && (u = Im(
      t,
      n,
      l,
      r
    )), qm(e), u;
  }
  function qm(e) {
    oe.H = Pr;
    var t = Je !== null && Je.next !== null;
    if (ma = 0, Et = Je = ke = null, Br = !1, uo = 0, li = null, t) throw Error(s(300));
    e === null || _t || (e = e.dependencies, e !== null && Dr(e) && (_t = !0));
  }
  function Im(e, t, n, l) {
    ke = e;
    var r = 0;
    do {
      if (ai && (li = null), uo = 0, ai = !1, 25 <= r) throw Error(s(301));
      if (r += 1, Et = Je = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      oe.H = Y0, u = t(n, l);
    } while (ai);
    return u;
  }
  function L0() {
    var e = oe.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? co(t) : t, e = e.useState()[0], (Je !== null ? Je.memoizedState : null) !== e && (ke.flags |= 1024), t;
  }
  function nc() {
    var e = Hr !== 0;
    return Hr = 0, e;
  }
  function ac(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function lc(e) {
    if (Br) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Br = !1;
    }
    ma = 0, Et = Je = ke = null, ai = !1, uo = Hr = 0, li = null;
  }
  function Kt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Et === null ? ke.memoizedState = Et = e : Et = Et.next = e, Et;
  }
  function pt() {
    if (Je === null) {
      var e = ke.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Je.next;
    var t = Et === null ? ke.memoizedState : Et.next;
    if (t !== null)
      Et = t, Je = e;
    else {
      if (e === null)
        throw ke.alternate === null ? Error(s(467)) : Error(s(310));
      Je = e, e = {
        memoizedState: Je.memoizedState,
        baseState: Je.baseState,
        baseQueue: Je.baseQueue,
        queue: Je.queue,
        next: null
      }, Et === null ? ke.memoizedState = Et = e : Et = Et.next = e;
    }
    return Et;
  }
  function qr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function co(e) {
    var t = uo;
    return uo += 1, li === null && (li = []), e = wm(li, e, t), t = ke, (Et === null ? t.memoizedState : Et.next) === null && (t = t.alternate, oe.H = t === null || t.memoizedState === null ? _g : Cg), e;
  }
  function Ir(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return co(e);
      if (e.$$typeof === H) return;
      if (e.$$typeof === ue) return zt(e);
    }
    throw Error(s(438, String(e)));
  }
  function ic(e) {
    var t = null, n = ke.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var l = ke.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(r) {
          return r.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = qr(), ke.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = be;
    return t.index++, n;
  }
  function ga(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Vr(e) {
    var t = pt();
    return oc(t, Je, e);
  }
  function oc(e, t, n) {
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
      var x = h = null, N = null, z = t, G = !1;
      do {
        var F = z.lane & -536870913;
        if (F !== z.lane ? ($e & F) === F : (ma & F) === F) {
          var R = z.revertLane;
          if (R === 0)
            N !== null && (N = N.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), F === hl && (G = !0);
          else if ((ma & R) === R) {
            z = z.next, R === hl && (G = !0);
            continue;
          } else
            F = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, N === null ? (x = N = F, h = u) : N = N.next = F, ke.lanes |= R, Ga |= R;
          F = z.action, xl && n(u, F), u = z.hasEagerState ? z.eagerState : n(u, F);
        } else
          R = {
            lane: F,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, N === null ? (x = N = R, h = u) : N = N.next = R, ke.lanes |= F, Ga |= F;
        z = z.next;
      } while (z !== null && z !== t);
      if (N === null ? h = u : N.next = x, !fn(u, e.memoizedState) && (_t = !0, G && (n = ei, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = h, e.baseQueue = N, l.lastRenderedState = u;
    }
    return r === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function rc(e) {
    var t = pt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, r = n.pending, u = t.memoizedState;
    if (r !== null) {
      n.pending = null;
      var h = r = r.next;
      do
        u = e(u, h.action), h = h.next;
      while (h !== r);
      fn(u, t.memoizedState) || (_t = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function Vm(e, t, n) {
    var l = ke, r = pt(), u = we;
    if (u) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = t();
    var h = !fn(
      (Je || r).memoizedState,
      n
    );
    if (h && (r.memoizedState = n, _t = !0), r = r.queue, cc(Xm.bind(null, l, r, e), [
      e
    ]), e = r.getSnapshot !== t || h || Et !== null && (Et.memoizedState.tag & 1) !== 0, ii(
      e ? 9 : 8,
      { destroy: void 0 },
      Ym.bind(null, l, r, n, t),
      null
    ), e) {
      if (l.flags |= 2048, tt === null) throw Error(s(349));
      u || (ma & 127) !== 0 || Gm(l, t, n);
    }
    return n;
  }
  function Gm(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ke.updateQueue, t === null ? (t = qr(), ke.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Ym(e, t, n, l) {
    t.value = n, t.getSnapshot = l, Pm(t) && Qm(e);
  }
  function Xm(e, t, n) {
    return n(function() {
      Pm(t) && Qm(e);
    });
  }
  function Pm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !fn(e, n);
    } catch {
      return !0;
    }
  }
  function Qm(e) {
    var t = ul(e, 2);
    t !== null && rn(t, e, 2);
  }
  function sc(e) {
    var t = Kt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), xl) {
        bn(!0);
        try {
          n();
        } finally {
          bn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ga,
      lastRenderedState: e
    }, t;
  }
  function Km(e, t, n, l) {
    return e.baseState = n, oc(
      e,
      Je,
      typeof l == "function" ? l : ga
    );
  }
  function B0(e, t, n, l, r) {
    if (Xr(e)) throw Error(s(485));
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
      oe.T !== null ? n(!0) : u.isTransition = !1, l(u), n = t.pending, n === null ? (u.next = t.pending = u, Zm(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function Zm(e, t) {
    var n = t.action, l = t.payload, r = e.state;
    if (t.isTransition) {
      var u = oe.T, h = {};
      h.types = u !== null ? u.types : null, oe.T = h;
      try {
        var x = n(r, l), N = oe.S;
        N !== null && N(h, x), Fm(e, t, x);
      } catch (z) {
        uc(e, t, z);
      } finally {
        u !== null && h.types !== null && (u.types = h.types), oe.T = u;
      }
    } else
      try {
        u = n(r, l), Fm(e, t, u);
      } catch (z) {
        uc(e, t, z);
      }
  }
  function Fm(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        Jm(e, t, l);
      },
      function(l) {
        return uc(e, t, l);
      }
    ) : Jm(e, t, n);
  }
  function Jm(e, t, n) {
    t.status = "fulfilled", t.value = n, Wm(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Zm(e, n)));
  }
  function uc(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, Wm(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function Wm(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function eg(e, t) {
    return t;
  }
  function tg(e, t) {
    if (we) {
      var n = tt.formState;
      if (n !== null) {
        e: {
          var l = ke;
          if (we) {
            if (at) {
              t: {
                for (var r = at, u = An; r.nodeType !== 8; ) {
                  if (!u) {
                    r = null;
                    break t;
                  }
                  if (r = Nn(
                    r.nextSibling
                  ), r === null) {
                    r = null;
                    break t;
                  }
                }
                u = r.data, r = u === "F!" || u === "F" ? r : null;
              }
              if (r) {
                at = Nn(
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
    return n = Kt(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: eg,
      lastRenderedState: t
    }, n.queue = l, n = xg.bind(
      null,
      ke,
      l
    ), l.dispatch = n, l = sc(!1), u = hc.bind(
      null,
      ke,
      !1,
      l.queue
    ), l = Kt(), r = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = r, n = B0.bind(
      null,
      ke,
      r,
      u,
      n
    ), r.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function ng(e) {
    var t = pt();
    return ag(t, Je, e);
  }
  function ag(e, t, n) {
    if (t = oc(
      e,
      t,
      eg
    )[0], e = Vr(ga)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = co(t);
      } catch (h) {
        throw h === ti ? Rr : h;
      }
    else l = t;
    t = pt();
    var r = t.queue, u = r.dispatch;
    return n !== t.memoizedState && (ke.flags |= 2048, ii(
      9,
      { destroy: void 0 },
      H0.bind(null, r, n),
      null
    )), [l, u, e];
  }
  function H0(e, t) {
    e.action = t;
  }
  function lg(e) {
    var t = pt(), n = Je;
    if (n !== null)
      return ag(t, n, e);
    pt(), t = t.memoizedState, n = pt();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function ii(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = ke.updateQueue, t === null && (t = qr(), ke.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function ig() {
    return pt().memoizedState;
  }
  function Gr(e, t, n, l) {
    var r = Kt();
    ke.flags |= e, r.memoizedState = ii(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function Yr(e, t, n, l) {
    var r = pt();
    l = l === void 0 ? null : l;
    var u = r.memoizedState.inst;
    Je !== null && l !== null && ec(l, Je.memoizedState.deps) ? r.memoizedState = ii(t, u, n, l) : (ke.flags |= e, r.memoizedState = ii(
      1 | t,
      u,
      n,
      l
    ));
  }
  function og(e, t) {
    Gr(8390656, 8, e, t);
  }
  function cc(e, t) {
    Yr(2048, 8, e, t);
  }
  function q0(e) {
    ke.flags |= 4;
    var t = ke.updateQueue;
    if (t === null)
      t = qr(), ke.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function rg(e) {
    var t = pt().memoizedState;
    return q0({ ref: t, nextImpl: e }), function() {
      if ((Ye & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function sg(e, t) {
    return Yr(4, 2, e, t);
  }
  function ug(e, t) {
    return Yr(4, 4, e, t);
  }
  function cg(e, t) {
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
  function fg(e, t, n) {
    n = n != null ? n.concat([e]) : null, Yr(4, 4, cg.bind(null, t, e), n);
  }
  function fc() {
  }
  function dg(e, t) {
    var n = pt();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && ec(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function mg(e, t) {
    var n = pt();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && ec(t, l[1]))
      return l[0];
    if (l = e(), xl) {
      bn(!0);
      try {
        e();
      } finally {
        bn(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function dc(e, t, n) {
    return n === void 0 || (ma & 1073741824) !== 0 && ($e & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = _h(), ke.lanes |= e, Ga |= e, n);
  }
  function gg(e, t, n, l) {
    return fn(n, t) ? n : La.current !== null ? (e = dc(e, n, l), fn(e, t) || (_t = !0), e) : (ma & 106) === 0 || (ma & 1073741824) !== 0 && ($e & 261930) === 0 ? (_t = !0, e.memoizedState = n) : (e = _h(), ke.lanes |= e, Ga |= e, t);
  }
  function hg(e, t, n, l, r) {
    var u = ve.p;
    ve.p = u !== 0 && 8 > u ? u : 8;
    var h = oe.T, x = {};
    x.types = h !== null ? h.types : null, oe.T = x, hc(e, !1, t, n);
    try {
      var N = r(), z = oe.S;
      if (z !== null && z(x, N), N !== null && typeof N == "object" && typeof N.then == "function") {
        var G = $0(
          N,
          l
        );
        fo(
          e,
          t,
          G,
          pn(e)
        );
      } else
        fo(
          e,
          t,
          l,
          pn(e)
        );
    } catch (F) {
      fo(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: F },
        pn()
      );
    } finally {
      ve.p = u, h !== null && x.types !== null && (h.types = x.types), oe.T = h;
    }
  }
  function I0() {
  }
  function mc(e, t, n, l) {
    if (e.tag !== 5) throw Error(s(476));
    var r = pg(e).queue;
    hg(
      e,
      r,
      t,
      Ae,
      n === null ? I0 : function() {
        return vg(e), n(l);
      }
    );
  }
  function pg(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Ae,
      baseState: Ae,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ga,
        lastRenderedState: Ae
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
        lastRenderedReducer: ga,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function vg(e) {
    var t = pg(e);
    t.next === null && (t = e.alternate.memoizedState), fo(
      e,
      t.next.queue,
      {},
      pn()
    );
  }
  function gc() {
    return zt(Ci);
  }
  function yg() {
    return pt().memoizedState;
  }
  function bg() {
    return pt().memoizedState;
  }
  function V0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = pn();
          e = $a(n);
          var l = Ua(t, e, n);
          l !== null && (rn(l, t, n), io(l, t, n)), t = { cache: Iu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function G0(e, t, n) {
    var l = pn();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Xr(e) ? Sg(t, n) : (n = Ru(e, t, n, l), n !== null && (rn(n, e, l), Eg(n, t, l)));
  }
  function xg(e, t, n) {
    var l = pn();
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
    if (Xr(e)) Sg(t, r);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var h = t.lastRenderedState, x = u(h, n);
          if (r.hasEagerState = !0, r.eagerState = x, fn(x, h))
            return _r(e, t, r, 0), tt === null && Er(), !1;
        } catch {
        } finally {
        }
      if (n = Ru(e, t, r, l), n !== null)
        return rn(n, e, l), Eg(n, t, l), !0;
    }
    return !1;
  }
  function hc(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: of(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Xr(e)) {
      if (t) throw Error(s(479));
    } else
      t = Ru(
        e,
        n,
        l,
        2
      ), t !== null && rn(t, e, 2);
  }
  function Xr(e) {
    var t = e.alternate;
    return e === ke || t !== null && t === ke;
  }
  function Sg(e, t) {
    ai = Br = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Eg(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Bi(e, n);
    }
  }
  var Pr = {
    readContext: zt,
    use: Ir,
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
  }, _g = {
    readContext: zt,
    use: Ir,
    useCallback: function(e, t) {
      return Kt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: zt,
    useEffect: og,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Gr(
        4194308,
        4,
        cg.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Gr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Gr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Kt();
      t = t === void 0 ? null : t;
      var l = e();
      if (xl) {
        bn(!0);
        try {
          e();
        } finally {
          bn(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = Kt();
      if (n !== void 0) {
        var r = n(t);
        if (xl) {
          bn(!0);
          try {
            n(t);
          } finally {
            bn(!1);
          }
        }
      } else r = t;
      return l.memoizedState = l.baseState = r, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: r
      }, l.queue = e, e = e.dispatch = G0.bind(
        null,
        ke,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Kt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = sc(e);
      var t = e.queue, n = xg.bind(null, ke, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: fc,
    useDeferredValue: function(e, t) {
      var n = Kt();
      return dc(n, e, t);
    },
    useTransition: function() {
      var e = sc(!1);
      return e = hg.bind(
        null,
        ke,
        e.queue,
        !0,
        !1
      ), Kt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = ke, r = Kt();
      if (we) {
        if (n === void 0)
          throw Error(s(407));
        n = n();
      } else {
        if (n = t(), tt === null)
          throw Error(s(349));
        ($e & 127) !== 0 || Gm(l, t, n);
      }
      r.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return r.queue = u, og(Xm.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, ii(
        9,
        { destroy: void 0 },
        Ym.bind(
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
      var e = Kt(), t = tt.identifierPrefix;
      if (we) {
        var n = Xn, l = Yn;
        n = (l & ~(1 << 32 - en(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Hr++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = U0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: gc,
    useFormState: tg,
    useActionState: tg,
    useOptimistic: function(e) {
      var t = Kt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = hc.bind(
        null,
        ke,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: ic,
    useCacheRefresh: function() {
      return Kt().memoizedState = V0.bind(
        null,
        ke
      );
    },
    useEffectEvent: function(e) {
      var t = Kt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Ye & 2) !== 0)
          throw Error(s(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Cg = {
    readContext: zt,
    use: Ir,
    useCallback: dg,
    useContext: zt,
    useEffect: cc,
    useImperativeHandle: fg,
    useInsertionEffect: sg,
    useLayoutEffect: ug,
    useMemo: mg,
    useReducer: Vr,
    useRef: ig,
    useState: function() {
      return Vr(ga);
    },
    useDebugValue: fc,
    useDeferredValue: function(e, t) {
      var n = pt();
      return gg(
        n,
        Je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Vr(ga)[0], t = pt().memoizedState;
      return [
        typeof e == "boolean" ? e : co(e),
        t
      ];
    },
    useSyncExternalStore: Vm,
    useId: yg,
    useHostTransitionStatus: gc,
    useFormState: ng,
    useActionState: ng,
    useOptimistic: function(e, t) {
      var n = pt();
      return Km(n, Je, e, t);
    },
    useMemoCache: ic,
    useCacheRefresh: bg,
    useEffectEvent: rg
  }, Y0 = {
    readContext: zt,
    use: Ir,
    useCallback: dg,
    useContext: zt,
    useEffect: cc,
    useImperativeHandle: fg,
    useInsertionEffect: sg,
    useLayoutEffect: ug,
    useMemo: mg,
    useReducer: rc,
    useRef: ig,
    useState: function() {
      return rc(ga);
    },
    useDebugValue: fc,
    useDeferredValue: function(e, t) {
      var n = pt();
      return Je === null ? dc(n, e, t) : gg(
        n,
        Je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = rc(ga)[0], t = pt().memoizedState;
      return [
        typeof e == "boolean" ? e : co(e),
        t
      ];
    },
    useSyncExternalStore: Vm,
    useId: yg,
    useHostTransitionStatus: gc,
    useFormState: lg,
    useActionState: lg,
    useOptimistic: function(e, t) {
      var n = pt();
      return Je !== null ? Km(n, Je, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: ic,
    useCacheRefresh: bg,
    useEffectEvent: rg
  };
  function pc(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : L({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var vc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = pn(), r = $a(l);
      r.payload = t, n != null && (r.callback = n), t = Ua(e, r, l), t !== null && (rn(t, e, l), io(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = pn(), r = $a(l);
      r.tag = 1, r.payload = t, n != null && (r.callback = n), t = Ua(e, r, l), t !== null && (rn(t, e, l), io(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = pn(), l = $a(n);
      l.tag = 2, t != null && (l.callback = t), t = Ua(e, l, n), t !== null && (rn(t, e, n), io(t, e, n));
    }
  };
  function Ag(e, t, n, l, r, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, h) : t.prototype && t.prototype.isPureReactComponent ? !Fi(n, l) || !Fi(r, u) : !0;
  }
  function Tg(e, t, n, l) {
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
      n === t && (n = L({}, n));
      for (var r in e)
        n[r] === void 0 && (n[r] = e[r]);
    }
    return n;
  }
  function Ng(e) {
    Sr(e);
  }
  function Mg(e) {
    console.error(e);
  }
  function kg(e) {
    Sr(e);
  }
  function Qr(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Dg(e, t, n) {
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
  function yc(e, t, n) {
    return n = $a(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Qr(e, t);
    }, n;
  }
  function Og(e) {
    return e = $a(e), e.tag = 3, e;
  }
  function wg(e, t, n, l) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var u = l.value;
      e.payload = function() {
        return r(u);
      }, e.callback = function() {
        Dg(t, n, l);
      };
    }
    var h = n.stateNode;
    h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
      Dg(t, n, l), typeof r != "function" && (Ya === null ? Ya = /* @__PURE__ */ new Set([this]) : Ya.add(this));
      var x = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function X0(e, t, n, l, r) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && ml(
        t,
        n,
        r,
        !0
      ), n = $t.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Pt === null ? hs() : n.alternate === null && dt === 0 && (dt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = r, l === jr ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), nf(e, l, r)), !1;
          case 22:
            return n.flags |= 65536, l === jr ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), nf(e, l, r)), !1;
        }
        throw Error(s(435, n.tag));
      }
      return nf(e, l, r), hs(), !1;
    }
    if (we)
      return t = $t.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = r, l !== Lu && (e = Error(s(422), { cause: l }), eo(En(e, n)))) : (l !== Lu && (t = Error(s(423), {
        cause: l
      }), eo(
        En(t, n)
      )), e = e.current.alternate, e.flags |= 65536, r &= -r, e.lanes |= r, l = En(l, n), r = yc(
        e.stateNode,
        l,
        r
      ), Qu(e, r), dt !== 4 && (dt = 2)), !1;
    var u = Error(s(520), { cause: l });
    if (u = En(u, n), xo === null ? xo = [u] : xo.push(u), dt !== 4 && (dt = 2), t === null) return !0;
    l = En(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = r & -r, n.lanes |= e, e = yc(n.stateNode, l, e), Qu(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ya === null || !Ya.has(u))))
            return n.flags |= 65536, r &= -r, n.lanes |= r, r = Og(r), wg(
              r,
              e,
              n,
              l
            ), Qu(n, r), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var bc = Error(s(461)), _t = !1;
  function Tt(e, t, n, l) {
    t.child = e === null ? $m(t, null, n, l) : bl(
      t,
      e.child,
      n,
      l
    );
  }
  function Rg(e, t, n, l, r) {
    n = n.render;
    var u = t.ref;
    if ("ref" in l) {
      var h = {};
      for (var x in l)
        x !== "ref" && (h[x] = l[x]);
    } else h = l;
    return gl(t), l = tc(
      e,
      t,
      n,
      h,
      u,
      r
    ), x = nc(), e !== null && !_t ? (ac(e, t, r), ha(e, t, r)) : (we && x && Nr(t), t.flags |= 1, Tt(e, t, l, r), t.child);
  }
  function jg(e, t, n, l, r) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !ju(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, zg(
        e,
        t,
        u,
        l,
        r
      )) : (e = Ar(
        n.type,
        null,
        l,
        t,
        t.mode,
        r
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Nc(e, r)) {
      var h = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Fi, n(h, l) && e.ref === t.ref)
        return ha(e, t, r);
    }
    return t.flags |= 1, e = ua(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function zg(e, t, n, l, r) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Fi(u, l) && e.ref === t.ref)
        if (_t = !1, t.pendingProps = l = u, Nc(e, r))
          (e.flags & 131072) !== 0 && (_t = !0);
        else
          return t.lanes = e.lanes, ha(e, t, r);
    }
    return xc(
      e,
      t,
      n,
      l,
      r
    );
  }
  function $g(e, t, n, l) {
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
        return Ug(
          e,
          t,
          u,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && wr(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? Bm(t, u) : Zu(), Hm(t);
      else
        return l = t.lanes = 536870912, Ug(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          l
        );
    } else
      u !== null ? (wr(t, u.cachePool), Bm(t, u), Ha(), t.memoizedState = null) : (e !== null && wr(t, null), Zu(), Ha());
    return Tt(e, t, r, n), t.child;
  }
  function mo(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ug(e, t, n, l, r) {
    var u = Gu();
    return u = u === null ? null : { parent: St._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && wr(t, null), Zu(), Hm(t), e !== null && ml(e, t, l, !0), t.childLanes = r, null;
  }
  function Kr(e, t) {
    return t = Zr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Lg(e, t, n) {
    return bl(t, e.child, null, n), e = Kr(t, t.pendingProps), e.flags |= 2, dn(t), t.memoizedState = null, e;
  }
  function P0(e, t, n) {
    var l = t.pendingProps, r = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (we) {
        if (l.mode === "hidden")
          return e = Kr(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, mo(null, e);
        if (Ju(t), (e = at) ? (e = cp(
          e,
          An
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: Yn, overflow: Xn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Sm(e), n.return = t, t.child = n, kt = t, at = null)) : e = null, e === null) throw wa(t);
        return t.lanes = 536870912, null;
      }
      return Kr(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var h = u.dehydrated;
      if (Ju(t), r)
        if (t.flags & 256)
          t.flags &= -257, t = Lg(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (_t || ml(e, t, n, !1), r = (n & e.childLanes) !== 0, _t || r) {
        if (La.current === null) {
          if (l = tt, l !== null && (h = Vn(l, n), h !== 0 && h !== u.retryLane))
            throw u.retryLane = h, ul(e, h), rn(l, e, h), bc;
          hs();
        }
        t = Lg(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, at = Nn(h.nextSibling), kt = t, we = !0, Oa = null, An = !1, e !== null && Cm(t, e), t = Kr(t, l), t.flags |= 134221824;
      return t;
    }
    return e = ua(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function oi(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(s(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function xc(e, t, n, l, r) {
    return gl(t), n = tc(
      e,
      t,
      n,
      l,
      void 0,
      r
    ), l = nc(), e !== null && !_t ? (ac(e, t, r), ha(e, t, r)) : (we && l && Nr(t), t.flags |= 1, Tt(e, t, n, r), t.child);
  }
  function Bg(e, t, n, l, r, u) {
    return gl(t), t.updateQueue = null, n = Im(
      t,
      l,
      n,
      r
    ), qm(e), l = nc(), e !== null && !_t ? (ac(e, t, u), ha(e, t, u)) : (we && l && Nr(t), t.flags |= 1, Tt(e, t, n, u), t.child);
  }
  function Hg(e, t, n, l, r) {
    if (gl(t), t.stateNode === null) {
      var u = Zl, h = n.contextType;
      typeof h == "object" && h !== null && (u = zt(h)), u = new n(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = vc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, Xu(t), h = n.contextType, u.context = typeof h == "object" && h !== null ? zt(h) : Zl, u.state = t.memoizedState, h = n.getDerivedStateFromProps, typeof h == "function" && (pc(
        t,
        n,
        h,
        l
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (h = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), h !== u.state && vc.enqueueReplaceState(u, u.state, null), ro(t, l, u, r), oo(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var x = t.memoizedProps, N = Sl(n, x);
      u.props = N;
      var z = u.context, G = n.contextType;
      h = Zl, typeof G == "object" && G !== null && (h = zt(G));
      var F = n.getDerivedStateFromProps;
      G = typeof F == "function" || typeof u.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, G || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (x || z !== h) && Tg(
        t,
        u,
        l,
        h
      ), za = !1;
      var R = t.memoizedState;
      u.state = R, ro(t, l, u, r), oo(), z = t.memoizedState, x || R !== z || za ? (typeof F == "function" && (pc(
        t,
        n,
        F,
        l
      ), z = t.memoizedState), (N = za || Ag(
        t,
        n,
        N,
        l,
        R,
        z,
        h
      )) ? (G || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = z), u.props = l, u.state = z, u.context = h, l = N) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, Pu(e, t), h = t.memoizedProps, G = Sl(n, h), u.props = G, F = t.pendingProps, R = u.context, z = n.contextType, N = Zl, typeof z == "object" && z !== null && (N = zt(z)), x = n.getDerivedStateFromProps, (z = typeof x == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== F || R !== N) && Tg(
        t,
        u,
        l,
        N
      ), za = !1, R = t.memoizedState, u.state = R, ro(t, l, u, r), oo();
      var I = t.memoizedState;
      h !== F || R !== I || za || e !== null && e.dependencies !== null && Dr(e.dependencies) ? (typeof x == "function" && (pc(
        t,
        n,
        x,
        l
      ), I = t.memoizedState), (G = za || Ag(
        t,
        n,
        G,
        l,
        R,
        I,
        N
      ) || e !== null && e.dependencies !== null && Dr(e.dependencies)) ? (z || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, I, N), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        I,
        N
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = I), u.props = l, u.state = I, u.context = N, l = G) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, oi(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = bl(
      t,
      e.child,
      null,
      r
    ), t.child = bl(
      t,
      null,
      n,
      r
    )) : Tt(e, t, n, r), t.memoizedState = u.state, e = t.child) : e = ha(
      e,
      t,
      r
    ), e;
  }
  function qg(e, t, n, l) {
    return fl(), t.flags |= 256, Tt(e, t, n, l), t.child;
  }
  var Sc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ec(e) {
    return { baseLanes: e, cachePool: Dm() };
  }
  function _c(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= hn), e;
  }
  function Ig(e, t, n) {
    var l = t.pendingProps, r = !1, u = (t.flags & 128) !== 0, h;
    if ((h = u) || (h = e !== null && e.memoizedState === null ? !1 : (Ut.current & 2) !== 0), h && (r = !0, t.flags &= -129), h = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (we) {
        if (r ? Ba(t) : Ha(), (e = at) ? (e = cp(
          e,
          An
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: Yn, overflow: Xn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Sm(e), n.return = t, t.child = n, kt = t, at = null)) : e = null, e === null) throw wa(t);
        return _f(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, r ? (Ha(), r = t.mode, u = Zr(
        { mode: "hidden", children: u },
        r
      ), l = cl(
        l,
        r,
        n,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = Ec(n), l.childLanes = _c(
        e,
        h,
        n
      ), t.memoizedState = Sc, mo(null, l)) : (Ba(t), Cc(t, u));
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
    return r ? (Ha(), r = l.fallback, u = t.mode, x = e.child, N = x.sibling, l = ua(x, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = x.subtreeFlags & 1206910976, N !== null ? r = ua(N, r) : (r = cl(
      r,
      u,
      n,
      null
    ), r.flags |= 2), r.return = t, l.return = t, l.sibling = r, t.child = l, mo(null, l), l = t.child, r = e.child.memoizedState, r === null ? r = Ec(n) : (u = r.cachePool, u !== null ? (x = St._currentValue, u = u.parent !== x ? { parent: x, pool: x } : u) : u = Dm(), r = {
      baseLanes: r.baseLanes | n,
      cachePool: u
    }), l.memoizedState = r, l.childLanes = _c(
      e,
      h,
      n
    ), t.memoizedState = Sc, mo(e.child, l)) : (Ba(t), n = e.child, e = n.sibling, n = ua(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (h = t.deletions, h === null ? (t.deletions = [e], t.flags |= 16) : h.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function Cc(e, t) {
    return t = Zr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Zr(e, t) {
    return e = nn(22, e, null, t), e.lanes = 0, e;
  }
  function Fr(e, t, n) {
    return bl(t, e.child, null, n), e = Cc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Q0(e, t, n, l, r, u, h, x) {
    if (n)
      return t.flags & 256 ? (Ba(t), t.flags &= -257, Fr(
        e,
        t,
        x
      )) : t.memoizedState !== null ? (Ha(), t.child = e.child, t.flags |= 128, null) : (Ha(), u = r.fallback, h = t.mode, r = Zr(
        { mode: "visible", children: r.children },
        h
      ), u = cl(
        u,
        h,
        x,
        null
      ), u.flags |= 2, r.return = t, u.return = t, r.sibling = u, t.child = r, bl(t, e.child, null, x), r = t.child, r.memoizedState = Ec(x), r.childLanes = _c(
        e,
        l,
        x
      ), t.memoizedState = Sc, mo(null, r));
    if (Ba(t), _f(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var N = l.dgst;
      return l = N, l !== "" && (r = Error(s(419)), r.stack = "", r.digest = l, eo({ value: r, source: null, stack: null })), Fr(
        e,
        t,
        x
      );
    }
    if (_t || ml(e, t, x, !1), l = (x & e.childLanes) !== 0, _t || l) {
      if (La.current !== null)
        return Fr(
          e,
          t,
          x
        );
      if (l = tt, l !== null && (r = Vn(
        l,
        x
      ), r !== 0 && r !== h.retryLane))
        throw h.retryLane = r, ul(e, r), rn(l, e, r), bc;
      return Ef(u) || hs(), Fr(
        e,
        t,
        x
      );
    }
    return Ef(u) ? (t.flags |= 192, t.child = e.child, null) : (e = h.treeContext, at = Nn(u.nextSibling), kt = t, we = !0, Oa = null, An = !1, e !== null && Cm(t, e), t = Cc(
      t,
      r.children
    ), t.flags |= 134221824, t);
  }
  function Vg(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), kr(e.return, t, n);
  }
  function Gg(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Lr(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Jr(e, t, n, l, r, u) {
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
  function Ac(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Tc(e, t, n) {
    var l = t.pendingProps, r = l.revealOrder, u = l.tail;
    l = l.children;
    var h = Ut.current;
    if (t.flags & 128)
      return so(t, h), null;
    var x = (h & 2) !== 0;
    if (x ? (h = h & 1 | 2, t.flags |= 128) : h &= 1, so(t, h), r === "backwards" && e !== null ? (Ac(e), Tt(e, t, l, n), Ac(e)) : Tt(e, t, l, n), l = we ? Wi : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Vg(e, n, t);
        else if (e.tag === 19)
          Vg(e, n, t);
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
        n = Gg(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null, Ac(t)), Jr(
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
          if (e = r.alternate, e !== null && Lr(e) === null) {
            t.child = r;
            break;
          }
          e = r.sibling, r.sibling = n, n = r, r = e;
        }
        Jr(
          t,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "together":
        Jr(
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
        n = Gg(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null), Jr(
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
  function Yg(e, t, n) {
    var l = t.pendingProps;
    return Ra(t, t.type, l.value), Tt(e, t, l.children, n), t.child;
  }
  function ha(e, t, n) {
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
      for (e = t.child, n = ua(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = ua(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Nc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Dr(e)));
  }
  function K0(e, t, n) {
    switch (t.tag) {
      case 3:
        qn(t, t.stateNode.containerInfo), Ra(t, St, e.memoizedState.cache), fl();
        break;
      case 27:
      case 5:
        Aa(t);
        break;
      case 4:
        qn(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Ju(t), null;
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
          return l || (n & r) !== 0 ? Ig(e, t, n) : (Ba(t), e = ha(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        Ba(t);
        break;
      case 19:
        if (t.flags & 128)
          return Tc(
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
            return Tc(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (r = t.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), so(t, Ut.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, $g(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        Ra(t, St, e.memoizedState.cache);
    }
    return ha(e, t, n);
  }
  function Xg(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        _t = !0;
      else {
        if (!Nc(e, n) && (t.flags & 128) === 0)
          return _t = !1, K0(
            e,
            t,
            n
          );
        _t = (e.flags & 131072) !== 0;
      }
    else
      _t = !1, we && (t.flags & 1048576) !== 0 && _m(t, Wi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = vl(t.elementType), t.type = e, typeof e == "function")
            ju(e) ? (l = Sl(e, l), t.tag = 1, t = Hg(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = xc(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var r = e.$$typeof;
              if (r === Q) {
                t.tag = 11, t = Rg(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (r === fe) {
                t.tag = 14, t = jg(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (r === ue) {
                t.tag = 10, t.type = e, t = Yg(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = me(e) || e, Error(s(306, t, ""));
          }
        }
        return t;
      case 0:
        return xc(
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
        ), Hg(
          e,
          t,
          l,
          r,
          n
        );
      case 3:
        e: {
          if (qn(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(s(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          r = u.element, Pu(e, t), ro(t, l, null, n);
          var h = t.memoizedState;
          if (l = h.cache, Ra(t, St, l), l !== u.cache && qu(
            t,
            [St],
            n,
            !0
          ), oo(), l = h.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: h.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = qg(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== r) {
              r = En(
                Error(s(424)),
                t
              ), eo(r), t = qg(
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
              for (at = Nn(e.firstChild), kt = t, we = !0, Oa = null, An = !0, n = $m(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (fl(), l === r) {
              t = ha(
                e,
                t,
                n
              );
              break e;
            }
            Tt(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return oi(e, t), e === null ? (n = vp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : we || (t.stateNode = Zh(
          t.type,
          t.pendingProps,
          bt.current,
          t
        )) : t.memoizedState = vp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Aa(t), e === null && we && (l = t.stateNode = mp(
          t.type,
          t.pendingProps,
          bt.current
        ), kt = t, An = !0, r = at, Qa(t.type) ? (Cf = r, at = Nn(l.firstChild)) : at = r), Tt(
          e,
          t,
          t.pendingProps.children,
          n
        ), oi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && we && ((r = l = at) && (l = Vb(
          l,
          t.type,
          t.pendingProps,
          An
        ), l !== null ? (t.stateNode = l, kt = t, at = Nn(l.firstChild), An = !1, r = !0) : r = !1), r || wa(t)), Aa(t), r = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, l = u.children, hf(r, u) ? l = null : h !== null && hf(r, h) && (t.flags |= 32), t.memoizedState !== null && (r = tc(
          e,
          t,
          L0,
          null,
          null,
          n
        ), Ci._currentValue = r), oi(e, t), Tt(e, t, l, n), t.child;
      case 6:
        return e === null && we && ((e = n = at) && (n = Gb(
          n,
          t.pendingProps,
          An
        ), n !== null ? (t.stateNode = n, kt = t, at = null, e = !0) : e = !1), e || wa(t)), null;
      case 13:
        return Ig(e, t, n);
      case 4:
        return qn(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = bl(
          t,
          null,
          l,
          n
        ) : Tt(e, t, l, n), t.child;
      case 11:
        return Rg(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return l = t.pendingProps, oi(e, t), Tt(e, t, l, n), t.child;
      case 8:
        return Tt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Tt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Yg(e, t, n);
      case 9:
        return r = t.type._context, l = t.pendingProps.children, gl(t), r = zt(r), l = l(r), t.flags |= 1, Tt(e, t, l, n), t.child;
      case 14:
        return jg(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return zg(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Tc(e, t, n);
      case 31:
        return P0(e, t, n);
      case 22:
        return $g(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return gl(t), l = zt(St), e === null ? (r = Gu(), r === null && (r = tt, u = Iu(), r.pooledCache = u, u.refCount++, u !== null && (r.pooledCacheLanes |= n), r = u), t.memoizedState = { parent: l, cache: r }, Xu(t), Ra(t, St, r)) : ((e.lanes & n) !== 0 && (Pu(e, t), ro(t, null, null, n), oo()), r = e.memoizedState, u = t.memoizedState, r.parent !== l ? (r = { parent: l, cache: l }, t.memoizedState = r, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r), Ra(t, St, l)) : (l = u.cache, Ra(t, St, l), l !== r.cache && qu(
          t,
          [St],
          n,
          !0
        ))), Tt(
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : we && Nr(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : oi(e, t), Tt(e, t, l.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function pa(e) {
    e.flags |= 4;
  }
  function Mc(e, t, n, l, r) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? Sp(t, l) : Sp(t, l) && (l.src !== n.src || l.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (r & 335544128) === r)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Nh()) e.flags |= 8192;
        else
          throw yl = jr, Yu;
    } else e.flags &= -16777217;
  }
  function Pg(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Ep(t))
      if (Nh()) e.flags |= 8192;
      else
        throw yl = jr, Yu;
  }
  function Wr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? kn() : 536870912, e.lanes |= t, fi |= t);
  }
  function go(e, t) {
    if (!we)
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
  function lt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, l = 0;
    if (t)
      for (var r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags & 1206910976, l |= r.flags & 1206910976, r.return = e, r = r.sibling;
    else
      for (r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags, l |= r.flags, r.return = e, r = r.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function Z0(e, t, n) {
    var l = t.pendingProps;
    switch (Uu(t), t.tag) {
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
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), da(St), Rt(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Wl(t) ? pa(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Bu())), lt(t), null;
      case 26:
        var r = t.type, u = t.memoizedState;
        return e === null ? (pa(t), u !== null ? (lt(t), Pg(t, u)) : (lt(t), Mc(
          t,
          r,
          null,
          l,
          n
        ))) : u ? u !== e.memoizedState ? (pa(t), lt(t), Pg(t, u)) : (lt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && pa(t), lt(t), Mc(
          t,
          r,
          e,
          l,
          n
        )), null;
      case 27:
        if (Ee(t), n = bt.current, r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && pa(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return lt(t), t.subtreeFlags &= -33554433, null;
          }
          e = Nt.current, Wl(t) ? Am(t) : (e = mp(r, l, n), t.stateNode = e, pa(t));
        }
        return lt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ee(t), r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && pa(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return lt(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Nt.current, Wl(t))
            Am(t);
          else {
            var h = Ao(
              bt.current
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
            u[Pe] = t, u[xt] = l;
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
            e: switch (Bt(u, r, l), r) {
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
            l && pa(t);
          }
        }
        return lt(t), t.subtreeFlags &= -33554433, Mc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && pa(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(s(166));
          if (e = bt.current, Wl(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, r = kt, r !== null)
              switch (r.tag) {
                case 27:
                case 5:
                  l = r.memoizedProps;
              }
            e[Pe] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || Xh(e.nodeValue, n)), e || wa(t, !0);
          } else
            e = Ao(e).createTextNode(
              l
            ), e[Pe] = t, t.stateNode = e;
        }
        return lt(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Wl(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[Pe] = t;
            } else
              fl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            lt(t), e = !1;
          } else
            n = Bu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (dn(t), t) : (dn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return lt(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (r = Wl(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!r) throw Error(s(318));
              if (r = t.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(s(317));
              r[Pe] = t;
            } else
              fl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            lt(t), r = !1;
          } else
            r = Bu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), r = !0;
          if (!r)
            return t.flags & 256 ? (dn(t), t) : (dn(t), null);
        }
        return dn(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, r = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (r = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== r && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Wr(t, t.updateQueue), lt(t), null);
      case 4:
        return Rt(), e === null && cf(t.stateNode.containerInfo), t.flags |= 67108864, lt(t), null;
      case 10:
        return da(t.type), lt(t), null;
      case 19:
        if (Wu(t), l = t.memoizedState, l === null) return lt(t), null;
        if (r = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (r) go(l, !1);
          else {
            if (dt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Lr(e), u !== null) {
                  for (t.flags |= 128, go(l, !1), e = u.updateQueue, t.updateQueue = e, Wr(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    xm(n, e), n = n.sibling;
                  return so(
                    t,
                    Ut.current & 1 | 2
                  ), we && ca(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && jt() > fs && (t.flags |= 128, r = !0, go(l, !1), t.lanes = 4194304);
          }
        else {
          if (!r)
            if (e = Lr(u), e !== null) {
              if (t.flags |= 128, r = !0, e = e.updateQueue, t.updateQueue = e, Wr(t, e), go(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !we)
                return lt(t), null;
            } else
              2 * jt() - l.renderingStartTime > fs && n !== 536870912 && (t.flags |= 128, r = !0, go(l, !1), t.lanes = 4194304);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = jt(), e.sibling = null, u = Ut.current, u = r ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !n || we ? so(t, u) : (n = u, Me($t, t), Me(Ut, n), Pt === null && (Pt = t)), we && ca(t, l.treeForkCount), e;
        }
        return lt(t), null;
      case 22:
      case 23:
        return dn(t), Fu(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (lt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : lt(t), n = t.updateQueue, n !== null && Wr(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && Xe(pl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), da(St), lt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, lt(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function F0(e, t) {
    switch (Uu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return da(St), Rt(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ee(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (dn(t), t.alternate === null)
            throw Error(s(340));
          fl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (dn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          fl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Wu(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Rt(), null;
      case 10:
        return da(t.type), null;
      case 22:
      case 23:
        return dn(t), Fu(), e !== null && Xe(pl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return da(St), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Qg(e, t) {
    switch (Uu(t), t.tag) {
      case 3:
        da(St), Rt();
        break;
      case 26:
      case 27:
      case 5:
        Ee(t);
        break;
      case 4:
        Rt();
        break;
      case 31:
        t.memoizedState !== null && dn(t);
        break;
      case 13:
        dn(t);
        break;
      case 19:
        Wu(t);
        break;
      case 10:
        da(t.type);
        break;
      case 22:
      case 23:
        dn(t), Fu(), e !== null && Xe(pl);
        break;
      case 24:
        da(St);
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
      Ze(t, t.return, x);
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
              var N = n, z = x;
              try {
                z();
              } catch (G) {
                Ze(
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
      Ze(t, t.return, G);
    }
  }
  function Kg(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Lm(t, n);
      } catch (l) {
        Ze(e, e.return, l);
      }
    }
  }
  function Zg(e, t, n) {
    n.props = Sl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      Ze(e, t, l);
    }
  }
  function Pn(e, t) {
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
            var r = e.stateNode, u = ra(e.memoizedProps, r);
            (r.ref === null || r.ref.name !== u) && (r.ref = ap(u)), l = r.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var h = new vn(e);
              y(
                e.child,
                !1,
                qb,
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
      Ze(e, t, x);
    }
  }
  function Lt(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (r) {
          Ze(e, t, r);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Ze(e, t, r);
        }
      else n.current = null;
  }
  function es(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        up(
          e.stateNode,
          t[n]
        );
  }
  function Fg(e) {
    for (var t = e.return; t !== null && (Dc(t) && up(e.stateNode, t.stateNode), !kc(t)); )
      t = t.return;
  }
  function po(e) {
    for (var t = e.return; t !== null && (Dc(t) && Ib(e.stateNode, t.stateNode), !kc(t)); )
      t = t.return;
  }
  function kc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Dc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Oc(e) {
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
      Ze(e, e.return, r);
    }
  }
  function wc(e, t, n) {
    try {
      var l = e.stateNode;
      _b(l, e.type, n, t), l[xt] = t;
    } catch (r) {
      Ze(e, e.return, r);
    }
  }
  function Jg(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Qa(e.type) || e.tag === 4;
  }
  function Rc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Jg(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Qa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function jc(e, t, n, l) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(r, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(r), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Gn)), es(e, l), Ie = !0;
    else if (r !== 4 && (r === 27 && (es(e, l), l = null, Qa(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (jc(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        jc(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function ts(e, t, n, l) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? n.insertBefore(r, t) : n.appendChild(r), es(e, l), Ie = !0;
    else if (r !== 4 && (r === 27 && (es(e, l), l = null, Qa(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (ts(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        ts(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function Wg(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, r = t.attributes; r.length; )
        t.removeAttributeNode(r[0]);
      Bt(t, l, n), t[Pe] = e, t[xt] = n;
    } catch (u) {
      Ze(e, e.return, u);
    }
  }
  var ns = !1, mn = null;
  function eh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ns = !0);
  }
  var Qn = null;
  function th() {
    var e = Qn;
    return Qn = null, e;
  }
  var an = 0;
  function ri(e, t, n, l, r) {
    return an = 0, nh(
      e.child,
      t,
      n,
      l,
      r
    );
  }
  function nh(e, t, n, l, r) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var h = e.stateNode;
        if (l !== null) {
          var x = yf(h);
          l.push(x), x.view && (u = !0);
        } else
          u || yf(h).view && (u = !0);
        ns = !0, tp(
          h,
          an === 0 ? t : t + "_" + an,
          n
        ), an++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && r || nh(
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
  function Kn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? np(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Kn(
        e.child,
        t
      )), e = e.sibling;
  }
  function as(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (as(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(s(544));
          var n = t.name;
          t = sa(t.default, t.share), t !== "none" && (ri(
            e,
            n,
            t,
            null,
            !1
          ) || Kn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function zc(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, l = e.memoizedProps, r = ra(l, n), u = sa(
        l.default,
        n.paired ? l.share : l.enter
      );
      u !== "none" ? ri(e, r, u, null, !1) ? (as(e), n.paired || t || hi(e, l.onEnter)) : Kn(e.child, !1) : as(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        zc(e, t), e = e.sibling;
    else as(e);
  }
  function $c(e) {
    if (mn !== null && mn.size !== 0) {
      var t = mn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, l = n.name;
              if (l != null && l !== "auto") {
                var r = t.get(l);
                if (r !== void 0) {
                  var u = sa(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (ri(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, r.paired = u, u.paired = r, hi(e, n.onShare)) : Kn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            $c(e);
          }
          e = e.sibling;
        }
    }
  }
  function Uc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = ra(t, e.stateNode), l = mn !== null ? mn.get(n) : void 0, r = sa(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      r !== "none" && (ri(e, n, r, null, !1) ? l !== void 0 ? (r = e.stateNode, l.paired = r, r.paired = l, mn.delete(n), hi(e, t.onShare)) : hi(e, t.onExit) : Kn(e.child, !1)), mn !== null && $c(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Uc(e), e = e.sibling;
    else
      mn !== null && $c(e);
  }
  function ah(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = ra(t, e.stateNode);
        t = sa(t.default, t.update), e.flags &= -5, t !== "none" && ri(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && ah(e);
      e = e.sibling;
    }
  }
  function Lc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Kn(e.child, !1));
          }
          Lc(e);
        }
        e = e.sibling;
      }
  }
  function ls(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Kn(e.child, !1), Lc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ls(e), e = e.sibling;
    else Lc(e);
  }
  function lh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Kn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && lh(e), e = e.sibling;
  }
  function Bc(e, t, n, l, r, u, h) {
    for (var x = !1; t !== null; ) {
      if (t.tag === 5) {
        var N = t.stateNode;
        if (u !== null && an < u.length) {
          var z = u[an], G = yf(N);
          (z.view || G.view) && (x = !0);
          var F;
          if (F = (e.flags & 4) === 0)
            if (G.clip) F = !0;
            else {
              F = z.rect;
              var R = G.rect;
              F = F.y !== R.y || F.x !== R.x || F.height !== R.height || F.width !== R.width;
            }
          F && (e.flags |= 4), G.abs ? G = !z.abs : (z = z.rect, G = G.rect, G = z.height !== G.height || z.width !== G.width), G && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && tp(
          N,
          an === 0 ? n : n + "_" + an,
          r
        ), x && (e.flags & 4) !== 0 || (Qn === null && (Qn = []), Qn.push(
          N,
          an === 0 ? l : l + "_" + an,
          t.memoizedProps
        )), an++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && h ? e.flags |= t.flags & 32 : Bc(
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
  function ih(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, l = e.stateNode, r = ra(n, l), u = sa(n.default, n.update), h;
        h = e.memoizedState, e.memoizedState = null, l = e;
        var x = e.child;
        an = 0, r = Bc(
          l,
          x,
          r,
          r,
          u,
          h,
          !1
        ), (e.flags & 4) !== 0 && r && hi(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && ih(e);
      e = e.sibling;
    }
  }
  var Dt = !1, Qe = !1, Zn = !1, Hc = !1, oh = typeof WeakSet == "function" ? WeakSet : Set, Ot = null, Fn = !1, vo = !1, is = !1, qc = !1;
  function J0(e, t, n) {
    if (e = e.containerInfo, mf = Ai, e = cm(e), Nu(e)) {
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
            var x = 0, N = -1, z = -1, G = 0, F = 0, R = e, I = null;
            t: for (; ; ) {
              for (var ce; R !== l || u !== 0 && R.nodeType !== 3 || (N = x + u), R !== h || r !== 0 && R.nodeType !== 3 || (z = x + r), R.nodeType === 3 && (x += R.nodeValue.length), (ce = R.firstChild) !== null; )
                I = R, R = ce;
              for (; ; ) {
                if (R === e) break t;
                if (I === l && ++G === u && (N = x), I === h && ++F === r && (z = x), (ce = R.nextSibling) !== null) break;
                R = I, I = R.parentNode;
              }
              R = ce;
            }
            l = N === -1 || z === -1 ? null : { start: N, end: z };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (gf = { focusedElem: e, selectionRange: l }, Ai = !1, n = (n & 335544064) === n, Ot = t, t = n ? 9270 : 1024; Ot !== null; ) {
      if (e = Ot, n && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          n && Uc(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && eh(e), os(n);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && n && Uc(l), os(n);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            n && eh(e), os(n);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, Ot = l) : (n && ah(e), os(n));
      }
    }
    mn = null;
  }
  function os(e) {
    for (; Ot !== null; ) {
      var t = Ot, n = e, l = t.alternate, r = t.flags;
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
              Ze(t, t.return, x);
            }
          }
          break;
        case 3:
          if ((r & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, n = l.nodeType, n === 9)
              Sf(l);
            else if (n === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Sf(l);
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
          n && l !== null && (n = ra(
            l.memoizedProps,
            l.stateNode
          ), r = t.memoizedProps, r = sa(r.default, r.update), r !== "none" && ri(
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
        l.return = t.return, Ot = l;
        break;
      }
      Ot = t.return;
    }
  }
  function rh(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Jn(e, n), l & 4 && ho(5, n);
        break;
      case 1:
        if (Jn(e, n), l & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (h) {
              Ze(n, n.return, h);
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
              Ze(
                n,
                n.return,
                h
              );
            }
          }
        l & 64 && Kg(n), l & 512 && Pn(n, n.return);
        break;
      case 3:
        if (Jn(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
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
            Lm(e, t);
          } catch (h) {
            Ze(n, n.return, h);
          }
        }
        break;
      case 27:
        t === null && l & 4 && Wg(n);
      case 26:
      case 5:
        Jn(e, n), t === null && l & 4 && Oc(n), l & 512 && Pn(n, n.return);
        break;
      case 12:
        Jn(e, n);
        break;
      case 31:
        Jn(e, n), l & 4 && fh(e, n);
        break;
      case 13:
        Jn(e, n), l & 4 && dh(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = cb.bind(
          null,
          n
        ), Yb(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || Dt, !l) {
          var u = t !== null && t.memoizedState !== null || Qe;
          t = Dt, r = Qe, Dt = l, (Qe = u) && !r ? (l = 2, (n.subtreeFlags & 8772) !== 0 && (l |= 1), jn(
            e,
            n,
            l
          )) : Jn(e, n), Dt = t, Qe = r;
        }
        break;
      case 30:
        Jn(e, n), l & 512 && Pn(n, n.return);
        break;
      case 7:
        l & 512 && Pn(n, n.return);
      default:
        Jn(e, n);
    }
  }
  function Ic(e, t) {
    for (e = e.child; e !== null; )
      sh(e, t), e = e.sibling;
  }
  function sh(e, t) {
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
          Ze(e, e.return, N);
        }
        Vc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ie = !0;
        } catch (N) {
          Ze(e, e.return, N);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          t ? ep(x, !0) : ep(e.stateNode, !1);
        } catch (N) {
          Ze(e, e.return, N);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ic(e, t);
        break;
      default:
        Ic(e, t);
    }
  }
  function Vc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, l = t;
          switch (n.tag) {
            case 4:
              sh(n, l);
              break e;
            case 22:
              n.memoizedState === null && Vc(n, l);
              break e;
            default:
              Vc(n, l);
          }
        }
        e = e.sibling;
      }
  }
  function uh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, uh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && fr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var rt = null, ln = !1;
  function wn(e, t, n) {
    for (n = n.child; n !== null; )
      ch(e, t, n), n = n.sibling;
  }
  function ch(e, t, n) {
    if (nt && typeof nt.onCommitFiberUnmount == "function")
      try {
        nt.onCommitFiberUnmount(Ta, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Qe || Lt(n, t), wn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Qe && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Qe || Lt(n, t), po(n);
        var l = rt, r = ln;
        Qa(n.type) && (rt = n.stateNode, ln = !1), wn(
          e,
          t,
          n
        ), gp(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), rt = l, ln = r;
        break;
      case 5:
        Qe || Lt(n, t), po(n);
      case 6:
        if (n.tag === 6 && po(n), l = rt, r = ln, rt = null, wn(
          e,
          t,
          n
        ), rt = l, ln = r, rt !== null)
          if (ln)
            try {
              (rt.nodeType === 9 ? rt.body : rt.nodeName === "HTML" ? rt.ownerDocument.body : rt).removeChild(n.stateNode), Ie = !0;
            } catch (u) {
              Ze(
                n,
                t,
                u
              );
            }
          else
            try {
              rt.removeChild(n.stateNode), Ie = !0;
            } catch (u) {
              Ze(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        rt !== null && (ln ? (e = rt, Wh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Ti(e)) : Wh(rt, n.stateNode));
        break;
      case 4:
        l = rt, r = ln, rt = n.stateNode.containerInfo, ln = !0, wn(
          e,
          t,
          n
        ), rt = l, ln = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qa(2, n, t), Qe || qa(4, n, t), wn(
          e,
          t,
          n
        );
        break;
      case 1:
        Qe || (Lt(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && Zg(
          n,
          t,
          l
        )), wn(
          e,
          t,
          n
        );
        break;
      case 21:
        wn(
          e,
          t,
          n
        );
        break;
      case 22:
        Qe = (l = Qe) || n.memoizedState !== null, wn(
          e,
          t,
          n
        ), Qe = l;
        break;
      case 30:
        Lt(n, t), wn(
          e,
          t,
          n
        );
        break;
      case 7:
        Qe || Lt(n, t), wn(
          e,
          t,
          n
        );
        break;
      default:
        wn(
          e,
          t,
          n
        );
    }
  }
  function fh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ti(e);
      } catch (n) {
        Ze(t, t.return, n);
      }
    }
  }
  function dh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ti(e);
      } catch (n) {
        Ze(t, t.return, n);
      }
  }
  function W0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new oh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new oh()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function rs(e, t) {
    var n = W0(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var r = fb.bind(null, e, l);
        l.then(r, r);
      }
    });
  }
  function Zt(e, t, n) {
    var l = t.deletions;
    if (l !== null)
      for (var r = 0; r < l.length; r++) {
        var u = l[r], h = e, x = t, N = x;
        e: for (; N !== null; ) {
          switch (N.tag) {
            case 27:
              if (Qa(N.type)) {
                rt = N.stateNode, ln = !1;
                break e;
              }
              break;
            case 5:
              rt = N.stateNode, ln = !1;
              break e;
            case 3:
            case 4:
              rt = N.stateNode.containerInfo, ln = !0;
              break e;
          }
          N = N.return;
        }
        if (rt === null) throw Error(s(160));
        ch(h, x, u), rt = null, ln = !1, h = u.alternate, h !== null && (h.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        mh(t, e, n), t = t.sibling;
  }
  var Rn = null;
  function mh(e, t, n) {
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
        Zt(t, e, n), Ft(e), r & 4 && (qa(3, e, e.return), ho(3, e), qa(5, e, e.return));
        break;
      case 1:
        Zt(t, e, n), Ft(e), r & 512 && (Qe || l === null || Lt(l, l.return)), r & 64 && Dt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = Rn, Zt(t, e, n), Ft(e), r & 512 && (Qe || l === null || Lt(l, l.return)), r & 4)
          if (r = l !== null ? l.memoizedState : null, n = e.memoizedState, l === null)
            if (n === null)
              if (e.stateNode === null)
                if (Dt)
                  e.stateNode = Zh(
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
                        l = r.getElementsByTagName("title")[0], (!l || l[Ii] || l[Pe] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = r.createElement(t), r.head.insertBefore(
                          l,
                          r.querySelector("head > title")
                        )), Bt(l, t, n), l[Pe] = e, Mt(l), t = l;
                        break e;
                      case "link":
                        if (u = xp(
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
                        l = r.createElement(t), Bt(l, t, n), r.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = xp(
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
                        l = r.createElement(t), Bt(l, t, n), r.head.appendChild(l);
                        break;
                      default:
                        throw Error(s(468, t));
                    }
                    l[Pe] = e, Mt(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                Dt || Mf(u, e.type, e.stateNode);
            else
              e.stateNode = bp(
                u,
                n,
                e.memoizedProps
              );
          else
            r !== n ? (r === null ? (t = l.stateNode, t === null || Qe || t.parentNode.removeChild(t)) : r.count--, n === null ? Dt || Mf(u, e.type, e.stateNode) : bp(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && wc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Zt(t, e, n), Ft(e), r & 512 && (Qe || l === null || Lt(l, l.return)), l !== null && r & 4 && wc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = Zn, Zn = !1, Zt(t, e, n), Zn = u, Ft(e), r & 512 && (Qe || l === null || Lt(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Vl(t, ""), Ie = !0;
          } catch (G) {
            Ze(e, e.return, G);
          }
        }
        r & 4 && e.stateNode != null && (t = e.memoizedProps, wc(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), r & 1024 && (Hc = !0);
        break;
      case 6:
        if (Zt(t, e, n), Ft(e), r & 4) {
          if (e.stateNode === null)
            throw Error(s(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ie = !0;
          } catch (G) {
            Ze(e, e.return, G);
          }
        }
        break;
      case 3:
        if (Ie = !1, Es = null, u = Rn, Rn = To(t.containerInfo), Zt(t, e, n), Rn = u, Ft(e), r & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Ti(t.containerInfo);
          } catch (G) {
            Ze(e, e.return, G);
          }
        Hc && (Hc = !1, gh(e)), Ie = !1;
        break;
      case 4:
        r = Zn, Zn = Dt, l = jd(), u = Rn, Rn = To(
          e.stateNode.containerInfo
        ), Zt(t, e, n), Ft(e), Rn = u, Ie && vo && (is = !0), Ie = l, Zn = r;
        break;
      case 12:
        Zt(t, e, n), Ft(e);
        break;
      case 31:
        Zt(t, e, n), Ft(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, rs(e, t)));
        break;
      case 13:
        Zt(t, e, n), Ft(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (cs = jt()), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, rs(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, h = l !== null && l.memoizedState !== null;
        var x = Dt, N = Qe, z = Zn;
        Dt = x || u, Zn = z || u, Qe = N || h, Zt(t, e, n), Qe = N, Zn = z, Dt = x, Ft(e), r & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || h || Dt || Qe || (t = h || Qe, n = Dt, l = Qe, Dt = u || Dt, Qe = t, Ia(e, 2), Dt = n, Qe = l), !u && Zn || Ic(e, u)), r & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, rs(e, n))));
        break;
      case 19:
        Zt(t, e, n), Ft(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, rs(e, t)));
        break;
      case 30:
        r & 512 && (Qe || l === null || Lt(l, l.return)), r = jd(), u = vo, h = (n & 335544064) === n, x = e.memoizedProps, vo = h && sa(
          x.default,
          x.update
        ) !== "none", Zt(t, e, n), Ft(e), h && l !== null && Ie && (e.flags |= 4), vo = u, Ie = r;
        break;
      case 21:
        break;
      case 7:
        r & 512 && (Qe || l === null || Lt(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Zt(t, e, n), Ft(e);
    }
  }
  function Ft(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, l = e.return; l !== null; ) {
          if (Jg(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var r = e.return; r !== null; ) {
          if (Dc(r)) {
            var u = r.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (kc(r)) break;
          r = r.return;
        }
        var h = l;
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var x = n.stateNode, N = Rc(e);
            ts(
              e,
              N,
              x,
              h
            );
            break;
          case 5:
            var z = n.stateNode;
            n.flags & 32 && (Vl(z, ""), n.flags &= -33);
            var G = Rc(e);
            ts(
              e,
              G,
              z,
              h
            );
            break;
          case 3:
          case 4:
            var F = n.stateNode.containerInfo, R = Rc(e);
            jc(
              e,
              R,
              F,
              h
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (I) {
        Ze(e, e.return, I);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function gh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        gh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ai = !0, t.reset(), Ai = !1), e = e.sibling;
      }
  }
  function si(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        hh(t, e), t = t.sibling;
    else ih(t);
  }
  function hh(e, t) {
    var n = e.alternate;
    if (n === null) zc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (qc = Fn = !1, th(), si(t, e), !Fn && !is) {
            if (e = Qn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                n = e[l];
                var r = e[l + 1];
                np(n, e[l + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), qc = !0;
          }
          Qn = null;
          break;
        case 5:
          si(t, e);
          break;
        case 4:
          l = Fn, Fn = !1, si(t, e), Fn && (is = !0), Fn = l;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? zc(e, !1) : si(t, e));
          break;
        case 30:
          l = Fn, r = th(), Fn = !1, si(t, e), Fn && (e.flags |= 4);
          var u = e.memoizedProps, h = e.stateNode;
          t = ra(u, h), h = ra(n.memoizedProps, h);
          var x = sa(u.default, u.update);
          x === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, an = 0, t = Bc(
            e,
            n,
            t,
            h,
            x,
            u,
            !0
          ), an !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (hi(
            e,
            e.memoizedProps.onUpdate
          ), Qn = r) : r !== null && (r.push.apply(r, Qn), Qn = r), Fn = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          si(t, e);
      }
  }
  function Jn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        rh(e, t.alternate, t), t = t.sibling;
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
          Lt(n, n.return);
          var r = n.stateNode;
          typeof r.componentWillUnmount == "function" && Zg(
            n,
            n.return,
            r
          ), Ia(
            n,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && gp(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Lt(n, n.return), n.tag !== 5 && n.tag !== 27 || po(n), Ia(
            n,
            l
          );
          break;
        case 6:
          po(n);
          break;
        case 26:
          Lt(n, n.return), r = n.stateNode, n.memoizedState !== null || r === null || Qe || r.parentNode.removeChild(r), Ia(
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
          Lt(n, n.return), Ia(
            n,
            l
          );
          break;
        case 7:
          Lt(n, n.return);
        default:
          Ia(
            n,
            l
          );
      }
      e = e.sibling;
    }
  }
  function jn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var l = t.alternate, r = e, u = t, h = u.flags, x = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          jn(
            r,
            u,
            n
          ), ho(4, u);
          break;
        case 1:
          if (jn(
            r,
            u,
            n
          ), l = u, r = l.stateNode, typeof r.componentDidMount == "function")
            try {
              r.componentDidMount();
            } catch (G) {
              Ze(l, l.return, G);
            }
          if (l = u, r = l.updateQueue, r !== null) {
            var N = l.stateNode;
            try {
              var z = r.shared.hiddenCallbacks;
              if (z !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < z.length; r++)
                  Um(z[r], N);
            } catch (G) {
              Ze(l, l.return, G);
            }
          }
          x && h & 64 && Kg(u), Pn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && Wg(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Fg(u), jn(
            r,
            u,
            n
          ), x && l === null && h & 4 && Oc(u), Pn(u, u.return);
          break;
        case 6:
          Fg(u);
          break;
        case 26:
          N = u.stateNode, u.memoizedState !== null || N === null || Dt || Mf(
            To(N.ownerDocument),
            u.type,
            N
          ), jn(
            r,
            u,
            n
          ), x && l === null && h & 4 && Oc(u), Pn(u, u.return);
          break;
        case 12:
          jn(
            r,
            u,
            n
          );
          break;
        case 31:
          jn(
            r,
            u,
            n
          ), x && h & 4 && fh(r, u);
          break;
        case 13:
          jn(
            r,
            u,
            n
          ), x && h & 4 && dh(r, u);
          break;
        case 22:
          u.memoizedState === null && jn(
            r,
            u,
            n
          ), Pn(u, u.return);
          break;
        case 30:
          jn(
            r,
            u,
            n
          ), Pn(u, u.return);
          break;
        case 7:
          Pn(u, u.return);
        default:
          jn(
            r,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Gc(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && to(n));
  }
  function Yc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && to(e));
  }
  function Tn(e, t, n, l) {
    var r = (n & 335544064) === n;
    if (t.subtreeFlags & (r ? 10262 : 10256))
      for (t = t.child; t !== null; )
        ph(
          e,
          t,
          n,
          l
        ), t = t.sibling;
    else r && lh(t);
  }
  function ph(e, t, n, l) {
    var r = (n & 335544064) === n;
    r && t.alternate === null && t.return !== null && t.return.alternate !== null && ls(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Tn(
          e,
          t,
          n,
          l
        ), u & 2048 && ho(9, t);
        break;
      case 1:
        Tn(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        Tn(
          e,
          t,
          n,
          l
        ), r && qc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && to(u)));
        break;
      case 12:
        if (u & 2048) {
          Tn(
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
          } catch (z) {
            Ze(t, t.return, z);
          }
        } else
          Tn(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        Tn(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        Tn(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        h = t.stateNode, x = t.alternate, t.memoizedState !== null ? (r && x !== null && x.memoizedState === null && ls(x), h._visibility & 2 ? Tn(
          e,
          t,
          n,
          l
        ) : yo(
          e,
          t
        )) : (r && x !== null && x.memoizedState !== null && ls(t), h._visibility & 2 ? Tn(
          e,
          t,
          n,
          l
        ) : (h._visibility |= 2, ui(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Gc(x, t);
        break;
      case 24:
        Tn(
          e,
          t,
          n,
          l
        ), u & 2048 && Yc(t.alternate, t);
        break;
      case 30:
        r && (u = t.alternate, u !== null && (Kn(u.child, !0), Kn(t.child, !0))), Tn(
          e,
          t,
          n,
          l
        );
        break;
      default:
        Tn(
          e,
          t,
          n,
          l
        );
    }
  }
  function ui(e, t, n, l, r) {
    for (r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, h = t, x = n, N = l, z = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          ui(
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
          h.memoizedState !== null ? G._visibility & 2 ? ui(
            u,
            h,
            x,
            N,
            r
          ) : yo(
            u,
            h
          ) : (G._visibility |= 2, ui(
            u,
            h,
            x,
            N,
            r
          )), r && z & 2048 && Gc(
            h.alternate,
            h
          );
          break;
        case 24:
          ui(
            u,
            h,
            x,
            N,
            r
          ), r && z & 2048 && Yc(h.alternate, h);
          break;
        default:
          ui(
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
            yo(n, l), r & 2048 && Gc(
              l.alternate,
              l
            );
            break;
          case 24:
            yo(n, l), r & 2048 && Yc(l.alternate, l);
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
        vh(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function vh(e, t, n) {
    switch (e.tag) {
      case 26:
        _l(
          e,
          t,
          n
        ), e.flags & El && (e.memoizedState !== null ? ix(
          n,
          Rn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Cp(n, e)));
        break;
      case 5:
        _l(
          e,
          t,
          n
        ), e.flags & El && (e = e.stateNode, (t & 335544128) === t && Cp(n, e));
        break;
      case 3:
      case 4:
        var l = Rn;
        Rn = To(e.stateNode.containerInfo), _l(
          e,
          t,
          n
        ), Rn = l;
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
          r.paired = null, mn === null && (mn = /* @__PURE__ */ new Map()), mn.set(l, r);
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
  function yh(e) {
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
          Ot = l, xh(
            l,
            e
          );
        }
      yh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        bh(e), e = e.sibling;
  }
  function bh(e) {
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
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ss(e)) : bo(e);
        break;
      default:
        bo(e);
    }
  }
  function ss(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          Ot = l, xh(
            l,
            e
          );
        }
      yh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          qa(8, t, t.return), ss(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ss(t));
          break;
        default:
          ss(t);
      }
      e = e.sibling;
    }
  }
  function xh(e, t) {
    for (; Ot !== null; ) {
      var n = Ot;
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
      if (l = n.child, l !== null) l.return = n, Ot = l;
      else
        e: for (n = e; Ot !== null; ) {
          l = Ot;
          var r = l.sibling, u = l.return;
          if (uh(l), l === n) {
            Ot = null;
            break e;
          }
          if (r !== null) {
            r.return = u, Ot = r;
            break e;
          }
          Ot = u;
        }
    }
  }
  var eb = {
    getCacheForType: function(e) {
      var t = zt(St), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return zt(St).controller.signal;
    }
  }, tb = typeof WeakMap == "function" ? WeakMap : Map, Ye = 0, tt = null, je = null, $e = 0, Ke = 0, gn = null, Va = !1, ci = !1, Xc = !1, va = 0, dt = 0, Ga = 0, Cl = 0, us = 0, hn = 0, fi = 0, xo = null, on = null, Pc = !1, cs = 0, Sh = 0, fs = 1 / 0, ds = null, Ya = null, ut = 0, zn = null, Al = null, Wn = 0, Qc = 0, Kc = null, Eh = null, di = null, mi = null, gi = null, So = 0, ms = null;
  function pn() {
    return (Ye & 2) !== 0 && $e !== 0 ? $e & -$e : oe.T !== null ? of() : Hi();
  }
  function _h() {
    if (hn === 0)
      if (($e & 536870912) === 0 || we) {
        var e = le;
        le <<= 1, (le & 3932160) === 0 && (le = 262144), hn = e;
      } else hn = 536870912;
    return e = $t.current, e !== null && (e.flags |= 32), hn;
  }
  function hi(e, t) {
    if (t != null) {
      var n = e.stateNode, l = n.ref;
      l === null && (l = n.ref = ap(
        ra(e.memoizedProps, n)
      )), mi === null && (mi = []), mi.push(t.bind(null, l));
    }
  }
  function rn(e, t, n) {
    (e === tt && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null) && (pi(e, 0), Xa(
      e,
      $e,
      hn,
      !1
    )), ht(e, n), ((Ye & 2) === 0 || e !== tt) && (e === tt && ((Ye & 2) === 0 && (Cl |= n), dt === 4 && Xa(
      e,
      $e,
      hn,
      !1
    )), ea(e));
  }
  function Ch(e, t, n) {
    if ((Ye & 6) !== 0) throw Error(s(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Re(e, t), r = l ? lb(e, t) : Fc(e, t, !0), u = l;
    do {
      if (r === 0) {
        ci && !l && Xa(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !nb(n)) {
          r = Fc(e, t, !1), u = !1;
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
              if (N && (pi(x, h).flags |= 256), h = Fc(
                x,
                h,
                !1
              ), h !== 2 && h !== 6) {
                if (Xc && !N) {
                  x.errorRecoveryDisabledLanes |= u, Cl |= u, r = 4;
                  break e;
                }
                u = on, on = r, u !== null && (on === null ? on = u : on.push.apply(
                  on,
                  u
                ));
              }
              r = h;
            }
            if (u = !1, r !== 2) continue;
          }
        }
        if (r === 1) {
          pi(e, 0), Xa(e, t, 0, !0);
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
                hn,
                !Va
              );
              break e;
            case 2:
              on = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (r = cs + 300 - jt(), 10 < r)) {
            if (Xa(
              l,
              t,
              hn,
              !Va
            ), Ge(l, 0, !0) !== 0) break e;
            Wn = t, l.timeoutHandle = vf(
              Ah.bind(
                null,
                l,
                n,
                on,
                ds,
                Pc,
                t,
                hn,
                Cl,
                fi,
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
          Ah(
            l,
            n,
            on,
            ds,
            Pc,
            t,
            hn,
            Cl,
            fi,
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
    ea(e);
  }
  function Ah(e, t, n, l, r, u, h, x, N, z, G, F, R, I) {
    e.timeoutHandle = -1;
    var ce = t.subtreeFlags, ye = (u & 335544064) === u;
    if (F = null, (ye || ce & 8192 || (ce & 16785408) === 16785408) && (F = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Gn
    }, mn = null, vh(
      t,
      u,
      F
    ), ye && (ce = F, ye = e.containerInfo, ye = (ye.nodeType === 9 ? ye : ye.ownerDocument).__reactViewTransition, ye != null && (ce.count++, ce.waitingForViewTransition = !0, ce = ko.bind(ce), ye.finished.then(ce, ce))), ce = (u & 62914560) === u ? cs - jt() : (u & 4194048) === u ? Sh - jt() : 0, ce = ox(
      F,
      ce
    ), ce !== null)) {
      Wn = u, e.cancelPendingCommit = ce(
        Rh.bind(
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
          z,
          G,
          F,
          null,
          R,
          I
        )
      ), Xa(e, u, h, !z);
      return;
    }
    Rh(
      e,
      t,
      u,
      n,
      l,
      r,
      h,
      x,
      N,
      z,
      G,
      F
    );
  }
  function nb(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var r = n[l], u = r.getSnapshot;
          r = r.value;
          try {
            if (!fn(u(), r)) return !1;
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
    t = Be(e, t), t &= ~us, t &= ~Cl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var r = t; 0 < r; ) {
      var u = 31 - en(r), h = 1 << u;
      l[u] = -1, r &= ~h;
    }
    n !== 0 && ur(e, n, t);
  }
  function gs() {
    return (Ye & 6) === 0 ? (Eo(0), !1) : !0;
  }
  function Zc() {
    if (je !== null) {
      if (Ke === 0)
        var e = je.return;
      else
        e = je, fa = dl = null, lc(e), ni = null, lo = 0, e = je;
      for (; e !== null; )
        Qg(e.alternate, e), e = e.return;
      je = null;
    }
  }
  function pi(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, Tb(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Wn = 0, Zc(), tt = e, je = n = ua(e.current, null), $e = t, Ke = 0, gn = null, Va = !1, ci = Re(e, t), Xc = !1, fi = hn = us = Cl = Ga = dt = 0, on = xo = null, Pc = !1, va = Be(e, t), Er(), n;
  }
  function Th(e, t) {
    ke = null, oe.H = Pr, t === ti || t === Rr ? (t = Rm(), Ke = 3) : t === Yu ? (t = Rm(), Ke = 4) : Ke = t === bc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, gn = t, je === null && (dt = 1, Qr(
      e,
      En(t, e.current)
    ));
  }
  function Nh() {
    var e = $t.current;
    return e === null ? !0 : ($e & 4194048) === $e ? Pt === null : ($e & 62914560) === $e || ($e & 536870912) !== 0 ? e === Pt : !1;
  }
  function Mh() {
    var e = oe.H;
    return oe.H = Pr, e === null ? Pr : e;
  }
  function kh() {
    var e = oe.A;
    return oe.A = eb, e;
  }
  function hs() {
    dt = 4, Va || ($e & 4194048) !== $e && $t.current !== null || (ci = !0), (Ga & 134217727) === 0 && (Cl & 134217727) === 0 || tt === null || Xa(
      tt,
      $e,
      hn,
      !1
    );
  }
  function Fc(e, t, n) {
    var l = Ye;
    Ye |= 2;
    var r = Mh(), u = kh();
    (tt !== e || $e !== t) && (ds = null, pi(e, t)), t = !1;
    var h = dt;
    e: do
      try {
        if (Ke !== 0 && je !== null) {
          var x = je, N = gn;
          switch (Ke) {
            case 8:
              Zc(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              $t.current === null && (t = !0);
              var z = Ke;
              if (Ke = 0, gn = null, vi(e, x, N, z), n && ci) {
                h = 0;
                break e;
              }
              break;
            default:
              z = Ke, Ke = 0, gn = null, vi(e, x, N, z);
          }
        }
        ab(), h = dt;
        break;
      } catch (G) {
        Th(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, fa = dl = null, Ye = l, oe.H = r, oe.A = u, je === null && (tt = null, $e = 0, Er()), h;
  }
  function ab() {
    for (; je !== null; ) Dh(je);
  }
  function lb(e, t) {
    var n = Ye;
    Ye |= 2;
    var l = Mh(), r = kh();
    tt !== e || $e !== t ? (ds = null, fs = jt() + 500, pi(e, t)) : ci = Re(
      e,
      t
    );
    e: do
      try {
        if (Ke !== 0 && je !== null) {
          t = je;
          var u = gn;
          t: switch (Ke) {
            case 1:
              Ke = 0, gn = null, vi(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Om(u)) {
                Ke = 0, gn = null, Oh(t);
                break;
              }
              t = function() {
                Ke !== 2 && Ke !== 9 || tt !== e || (Ke = 7), ea(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ke = 7;
              break e;
            case 4:
              Ke = 5;
              break e;
            case 7:
              Om(u) ? (Ke = 0, gn = null, Oh(t)) : (Ke = 0, gn = null, vi(e, t, u, 7));
              break;
            case 5:
              var h = null;
              switch (je.tag) {
                case 26:
                  h = je.memoizedState;
                case 5:
                case 27:
                  var x = je;
                  if (h ? Ep(h) : x.stateNode.complete) {
                    Ke = 0, gn = null;
                    var N = x.sibling;
                    if (N !== null) je = N;
                    else {
                      var z = x.return;
                      z !== null ? (je = z, ps(z)) : je = null;
                    }
                    break t;
                  }
              }
              Ke = 0, gn = null, vi(e, t, u, 5);
              break;
            case 6:
              Ke = 0, gn = null, vi(e, t, u, 6);
              break;
            case 8:
              Zc(), dt = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        ib();
        break;
      } catch (G) {
        Th(e, G);
      }
    while (!0);
    return fa = dl = null, oe.H = l, oe.A = r, Ye = n, je !== null ? 0 : (tt = null, $e = 0, Er(), dt);
  }
  function ib() {
    for (; je !== null && !nr(); )
      Dh(je);
  }
  function Dh(e) {
    var t = Xg(e.alternate, e, va);
    e.memoizedProps = e.pendingProps, t === null ? ps(e) : je = t;
  }
  function Oh(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Bg(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          $e
        );
        break;
      case 11:
        t = Bg(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          $e
        );
        break;
      case 5:
        lc(t);
        var l = t;
        l === kt && (we ? (Mr(l), l.tag === 5 && l.stateNode != null && (at = l.stateNode)) : (Mr(l), we = !0));
      default:
        Qg(n, t), t = je = xm(t, va), t = Xg(n, t, va);
    }
    e.memoizedProps = e.pendingProps, t === null ? ps(e) : je = t;
  }
  function vi(e, t, n, l) {
    fa = dl = null, lc(t), ni = null, lo = 0;
    var r = t.return;
    try {
      if (X0(
        e,
        r,
        t,
        n,
        $e
      )) {
        dt = 1, Qr(
          e,
          En(n, e.current)
        ), je = null;
        return;
      }
    } catch (u) {
      if (r !== null) throw je = r, u;
      dt = 1, Qr(
        e,
        En(n, e.current)
      ), je = null;
      return;
    }
    t.flags & 32768 ? (we || l === 1 ? e = !0 : ci || ($e & 536870912) !== 0 ? e = !1 : (Va = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = $t.current, l !== null && l.tag === 13 && (l.flags |= 16384))), wh(t, e)) : ps(t);
  }
  function ps(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        wh(
          t,
          Va
        );
        return;
      }
      e = t.return;
      var n = Z0(
        t.alternate,
        t,
        va
      );
      if (n !== null) {
        je = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        je = t;
        return;
      }
      je = t = e;
    } while (t !== null);
    dt === 0 && (dt = 5);
  }
  function wh(e, t) {
    do {
      var n = F0(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, je = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        je = e;
        return;
      }
      je = e = n;
    } while (e !== null);
    dt = 6, je = null;
  }
  function Rh(e, t, n, l, r, u, h, x, N, z, G, F) {
    e.cancelPendingCommit = null;
    do
      vs();
    while (ut !== 0);
    if ((Ye & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      e === tt && (je = tt = null, $e = 0), Al = t, zn = e, Wn = n, Kc = r, Eh = l, ob(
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
  function ob(e, t, n, l, r, u, h) {
    var x = t.lanes | t.childLanes;
    if (Qc = x, x |= wu, Li(
      e,
      n,
      x,
      l,
      r,
      u
    ), mi = null, (n & 335544064) === n ? (gi = j0(e), l = 10262) : (gi = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, db(ll, function() {
      return tf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ns = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = oe.T, oe.T = null, r = ve.p, ve.p = 2, u = Ye, Ye |= 4;
      try {
        J0(e, t, n);
      } finally {
        Ye = u, ve.p = r, oe.T = l;
      }
    }
    ut = 1, ns ? di = wb(
      h,
      e.containerInfo,
      gi,
      Jc,
      Wc,
      sb,
      ef,
      tf,
      rb
    ) : (Jc(), Wc(), ef());
  }
  function rb(e) {
    if (ut !== 0) {
      var t = zn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function sb() {
    ut === 3 && (ut = 0, hh(Al, zn), ut = 4);
  }
  function Jc() {
    if (ut === 1) {
      ut = 0;
      var e = zn, t = Al, n = Wn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = oe.T, oe.T = null;
        var r = ve.p;
        ve.p = 2;
        var u = Ye;
        Ye |= 4;
        try {
          vo = is = !1, mh(t, e, n), n = gf;
          var h = cm(e.containerInfo), x = n.focusedElem, N = n.selectionRange;
          if (h !== x && x && x.ownerDocument && um(
            x.ownerDocument.documentElement,
            x
          )) {
            if (N !== null && Nu(x)) {
              var z = N.start, G = N.end;
              if (G === void 0 && (G = z), "selectionStart" in x)
                x.selectionStart = z, x.selectionEnd = Math.min(
                  G,
                  x.value.length
                );
              else {
                var F = x.ownerDocument || document, R = F && F.defaultView || window;
                if (R.getSelection) {
                  var I = R.getSelection(), ce = x.textContent.length, ye = Math.min(N.start, ce), De = N.end === void 0 ? ye : Math.min(N.end, ce);
                  !I.extend && ye > De && (h = De, De = ye, ye = h);
                  var j = sm(
                    x,
                    ye
                  ), D = sm(
                    x,
                    De
                  );
                  if (j && D && (I.rangeCount !== 1 || I.anchorNode !== j.node || I.anchorOffset !== j.offset || I.focusNode !== D.node || I.focusOffset !== D.offset)) {
                    var B = F.createRange();
                    B.setStart(j.node, j.offset), I.removeAllRanges(), ye > De ? (I.addRange(B), I.extend(D.node, D.offset)) : (B.setEnd(D.node, D.offset), I.addRange(B));
                  }
                }
              }
            }
            for (F = [], I = x; I = I.parentNode; )
              I.nodeType === 1 && F.push({
                element: I,
                left: I.scrollLeft,
                top: I.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < F.length; x++) {
              var K = F[x];
              K.element.scrollLeft = K.left, K.element.scrollTop = K.top;
            }
          }
          Ai = !!mf, gf = mf = null;
        } finally {
          Ye = u, ve.p = r, oe.T = l;
        }
      }
      e.current = t, ut = 2;
    }
  }
  function Wc() {
    if (ut === 2) {
      ut = 0;
      var e = zn, t = Al, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = oe.T, oe.T = null;
        var l = ve.p;
        ve.p = 2;
        var r = Ye;
        Ye |= 4;
        try {
          rh(e, t.alternate, t);
        } finally {
          Ye = r, ve.p = l, oe.T = n;
        }
      }
      ut = 3;
    }
  }
  function ef() {
    if (ut === 4 || ut === 3) {
      ut = 0;
      var e = di;
      di = null, ar();
      var t = zn, n = Al, l = Wn, r = Eh, u = (l & 335544064) === l ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? ut = 5 : (ut = 0, Al = zn = null, jh(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Ya = null), Na(l), n = n.stateNode, nt && typeof nt.onCommitFiberRoot == "function")
        try {
          nt.onCommitFiberRoot(
            Ta,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        n = oe.T, u = ve.p, ve.p = 2, oe.T = null;
        try {
          for (var h = t.onRecoverableError, x = 0; x < r.length; x++) {
            var N = r[x];
            h(N.value, {
              componentStack: N.stack
            });
          }
        } finally {
          oe.T = n, ve.p = u;
        }
      }
      if (r = mi, h = gi, gi = null, r !== null && (mi = null, h === null && (h = []), e !== null))
        for (N = 0; N < r.length; N++)
          n = (0, r[N])(
            h
          ), n !== void 0 && e.finished.finally(n);
      (Wn & 3) !== 0 && vs(), ea(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === ms ? So++ : (So = 0, ms = t) : (So = 0, ms = null), Eo(0);
    }
  }
  function jh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, to(t)));
  }
  function vs() {
    return di !== null && (di.skipTransition(), di = null), Jc(), Wc(), ef(), tf();
  }
  function tf() {
    if (ut !== 5) return !1;
    var e = zn, t = Qc;
    Qc = 0;
    var n = Na(Wn), l = oe.T, r = ve.p;
    try {
      ve.p = 32 > n ? 32 : n, oe.T = null, n = Kc, Kc = null;
      var u = zn, h = Wn;
      if (ut = 0, Al = zn = null, Wn = 0, (Ye & 6) !== 0) throw Error(s(331));
      var x = Ye;
      if (Ye |= 4, bh(u.current), ph(
        u,
        u.current,
        h,
        n
      ), Ye = x, Eo(0, !1), nt && typeof nt.onPostCommitFiberRoot == "function")
        try {
          nt.onPostCommitFiberRoot(Ta, u);
        } catch {
        }
      return !0;
    } finally {
      ve.p = r, oe.T = l, jh(e, t);
    }
  }
  function zh(e, t, n) {
    t = En(n, t), t = yc(e.stateNode, t, 2), e = Ua(e, t, 2), e !== null && (ht(e, 2), ea(e));
  }
  function Ze(e, t, n) {
    if (e.tag === 3)
      zh(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          zh(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ya === null || !Ya.has(l))) {
            e = En(n, e), n = Og(2), l = Ua(t, n, 2), l !== null && (wg(
              n,
              l,
              t,
              e
            ), ht(l, 2), ea(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function nf(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new tb();
      var r = /* @__PURE__ */ new Set();
      l.set(t, r);
    } else
      r = l.get(t), r === void 0 && (r = /* @__PURE__ */ new Set(), l.set(t, r));
    r.has(n) || (Xc = !0, r.add(n), e = ub.bind(null, e, t, n), t.then(e, e));
  }
  function ub(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, tt === e && ($e & n) === n && ((dt === 4 || dt === 3 && ($e & 62914560) === $e && 300 > jt() - cs) && (Ye & 2) === 0 ? pi(e, 0) : us |= n, fi === $e && (fi = 0)), ea(e);
  }
  function $h(e, t) {
    t === 0 && (t = kn()), e = ul(e, t), e !== null && (ht(e, t), ea(e));
  }
  function cb(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), $h(e, n);
  }
  function fb(e, t) {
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
    l !== null && l.delete(t), $h(e, n);
  }
  function db(e, t) {
    return $l(e, t);
  }
  var yi = null, bi = null, af = !1, ys = !1, lf = !1, Pa = 0;
  function ea(e) {
    e !== bi && e.next === null && (bi === null ? yi = bi = e : bi = bi.next = e), ys = !0, af || (af = !0, gb());
  }
  function Eo(e, t) {
    if (!lf && ys) {
      lf = !0;
      do
        for (var n = !1, l = yi; l !== null; ) {
          if (e !== 0) {
            var r = l.pendingLanes;
            if (r === 0) var u = 0;
            else {
              var h = l.suspendedLanes, x = l.pingedLanes;
              u = (1 << 31 - en(42 | e) + 1) - 1, u &= r & ~(h & ~x), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, Hh(l, u));
          } else
            u = $e, u = Ge(
              l,
              l === tt ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Re(l, u) || (n = !0, Hh(l, u));
          l = l.next;
        }
      while (n);
      lf = !1;
    }
  }
  function mb() {
    Uh();
  }
  function Uh() {
    ys = af = !1;
    var e = 0;
    Pa !== 0 && Ab() && (e = Pa);
    for (var t = jt(), n = null, l = yi; l !== null; ) {
      var r = l.next, u = Lh(l, t);
      u === 0 ? (l.next = null, n === null ? yi = r : n.next = r, r === null && (bi = n)) : (n = l, (e !== 0 || (u & 3) !== 0) && (ys = !0)), l = r;
    }
    ut !== 0 && ut !== 5 || Eo(e), Pa !== 0 && (Pa = 0);
  }
  function Lh(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, r = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var h = 31 - en(u), x = 1 << h, N = r[h];
      N === -1 ? ((x & n) === 0 || (x & l) !== 0) && (r[h] = mt(x, t)) : N <= t && (e.expiredLanes |= x), u &= ~x;
    }
    if (t = tt, n = $e, n = Ge(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Ul(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Re(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && Ul(l), Na(n)) {
        case 2:
        case 8:
          n = la;
          break;
        case 32:
          n = ll;
          break;
        case 268435456:
          n = Ui;
          break;
        default:
          n = ll;
      }
      return l = Bh.bind(null, e), n = $l(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && Ul(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Bh(e, t) {
    if (ut !== 0 && ut !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (vs() && e.callbackNode !== n)
      return null;
    var l = $e;
    return l = Ge(
      e,
      e === tt ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Ch(e, l, t), Lh(e, jt()), e.callbackNode != null && e.callbackNode === n ? Bh.bind(null, e) : null);
  }
  function Hh(e, t) {
    if (vs()) return null;
    Ch(e, t, !0);
  }
  function gb() {
    Nb(function() {
      (Ye & 6) !== 0 ? $l(
        lr,
        mb
      ) : Uh();
    });
  }
  function of() {
    if (Pa === 0) {
      var e = hl;
      e === 0 && (e = Z, Z <<= 1, (Z & 261888) === 0 && (Z = 256)), Pa = e;
    }
    return Pa;
  }
  function qh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : gr(e);
  }
  function hb(e, t, n, l, r) {
    if (t === "submit" && n && n.stateNode === r) {
      var u = qh(
        (r[xt] || null).action
      ), h = l.submitter;
      h && (t = (t = h[xt] || null) ? qh(t.formAction) : h.getAttribute("formAction"), t !== null && (u = t, h = null));
      var x = new yr(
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
                  mc(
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
                typeof u == "function" && (x.preventDefault(), N = new FormData(r, h), mc(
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
  for (var rf = 0; rf < Ou.length; rf++) {
    var sf = Ou[rf], pb = sf.toLowerCase(), vb = sf[0].toUpperCase() + sf.slice(1);
    On(
      pb,
      "on" + vb
    );
  }
  On(mm, "onAnimationEnd"), On(gm, "onAnimationIteration"), On(hm, "onAnimationStart"), On("dblclick", "onDoubleClick"), On("focusin", "onFocus"), On("focusout", "onBlur"), On(T0, "onTransitionRun"), On(N0, "onTransitionStart"), On(M0, "onTransitionCancel"), On(pm, "onTransitionEnd"), ql("onMouseEnter", ["mouseout", "mouseover"]), ql("onMouseLeave", ["mouseout", "mouseover"]), ql("onPointerEnter", ["pointerout", "pointerover"]), ql("onPointerLeave", ["pointerout", "pointerover"]), ol(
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
  ), yb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_o)
  );
  function Ih(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], r = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var h = l.length - 1; 0 <= h; h--) {
            var x = l[h], N = x.instance, z = x.currentTarget;
            if (x = x.listener, N !== u && r.isPropagationStopped())
              break e;
            u = x, r.currentTarget = z;
            try {
              u(r);
            } catch (G) {
              Sr(G);
            }
            r.currentTarget = null, u = N;
          }
        else
          for (h = 0; h < l.length; h++) {
            if (x = l[h], N = x.instance, z = x.currentTarget, x = x.listener, N !== u && r.isPropagationStopped())
              break e;
            u = x, r.currentTarget = z;
            try {
              u(r);
            } catch (G) {
              Sr(G);
            }
            r.currentTarget = null, u = N;
          }
      }
    }
  }
  function ze(e, t) {
    var n = t[Nd];
    n === void 0 && (n = t[Nd] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Vh(t, e, 2, !1), n.add(l));
  }
  function uf(e, t, n) {
    var l = 0;
    t && (l |= 4), Vh(
      n,
      e,
      l,
      t
    );
  }
  var bs = "_reactListening" + Math.random().toString(36).slice(2);
  function cf(e) {
    if (!e[bs]) {
      e[bs] = !0, Dd.forEach(function(n) {
        n !== "selectionchange" && (yb.has(n) || uf(n, !1, e), uf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[bs] || (t[bs] = !0, uf("selectionchange", !1, t));
    }
  }
  function Vh(e, t, n, l) {
    switch (wp(t)) {
      case 2:
        var r = cx;
        break;
      case 8:
        r = fx;
        break;
      default:
        r = Df;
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
  function ff(e, t, n, l, r) {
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
    Vd(function() {
      var z = u, G = hu(n), F = [];
      e: {
        var R = vm.get(e);
        if (R !== void 0) {
          var I = yr, ce = e;
          switch (e) {
            case "keypress":
              if (pr(n) === 0) break e;
            case "keydown":
            case "keyup":
              I = n0;
              break;
            case "focusin":
              ce = "focus", I = Su;
              break;
            case "focusout":
              ce = "blur", I = Su;
              break;
            case "beforeblur":
            case "afterblur":
              I = Su;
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
              I = Xd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              I = Gy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              I = r0;
              break;
            case mm:
            case gm:
            case hm:
              I = Py;
              break;
            case pm:
              I = u0;
              break;
            case "scroll":
            case "scrollend":
              I = Iy;
              break;
            case "wheel":
              I = f0;
              break;
            case "copy":
            case "cut":
            case "paste":
              I = Ky;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              I = Qd;
              break;
            case "submit":
              I = i0;
              break;
            case "toggle":
            case "beforetoggle":
              I = m0;
          }
          var ye = (t & 4) !== 0, De = !ye && (e === "scroll" || e === "scrollend"), j = ye ? R !== null ? R + "Capture" : null : R;
          ye = [];
          for (var D = z, B; D !== null; ) {
            var K = D;
            if (B = K.stateNode, K = K.tag, K !== 5 && K !== 26 && K !== 27 || B === null || j === null || (K = Gi(D, j), K != null && ye.push(
              Co(D, K, B)
            )), De) break;
            D = D.return;
          }
          0 < ye.length && (R = new I(
            R,
            ce,
            null,
            n,
            G
          ), F.push({ event: R, listeners: ye }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", I && n !== gu && (ce = n.relatedTarget || n.fromElement) && (il(ce) || ce[Ll]))
            break e;
          (R || I) && (ce = G.window === G ? G : (I = G.ownerDocument) ? I.defaultView || I.parentWindow : window, R ? (I = n.relatedTarget || n.toElement, R = z, I = I ? il(I) : null, I !== null && (De = f(I), ye = I.tag, I !== De || ye !== 5 && ye !== 27 && ye !== 6) && (I = null)) : (R = null, I = z), R !== I && (ye = Xd, K = "onMouseLeave", j = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (ye = Qd, K = "onPointerLeave", j = "onPointerEnter", D = "pointer"), De = R == null ? ce : Vi(R), B = I == null ? ce : Vi(I), ce = new ye(
            K,
            D + "leave",
            R,
            n,
            G
          ), ce.target = De, ce.relatedTarget = B, K = null, il(G) === z && (ye = new ye(
            j,
            D + "enter",
            I,
            n,
            G
          ), ye.target = B, ye.relatedTarget = De, K = ye), De = K, ye = R && I ? q(
            R,
            I,
            bb
          ) : null, R !== null && Gh(
            F,
            ce,
            R,
            ye,
            !1
          ), I !== null && De !== null && Gh(
            F,
            De,
            I,
            ye,
            !0
          )));
        }
        e: {
          if (R = z ? Vi(z) : window, I = R.nodeName && R.nodeName.toLowerCase(), I === "select" || I === "input" && R.type === "file")
            var ge = nm;
          else if (em(R))
            if (am)
              ge = _0;
            else {
              ge = S0;
              var Ue = x0;
            }
          else
            I = R.nodeName, !I || I.toLowerCase() !== "input" || R.type !== "checkbox" && R.type !== "radio" ? z && mu(z.elementType) && (ge = nm) : ge = E0;
          if (ge && (ge = ge(e, z))) {
            tm(
              F,
              ge,
              n,
              G
            );
            break e;
          }
          Ue && Ue(e, R, z);
        }
        switch (Ue = z ? Vi(z) : window, e) {
          case "focusin":
            (em(Ue) || Ue.contentEditable === "true") && (Pl = Ue, Mu = z, Ji = null);
            break;
          case "focusout":
            Ji = Mu = Pl = null;
            break;
          case "mousedown":
            ku = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ku = !1, fm(F, n, G);
            break;
          case "selectionchange":
            if (A0) break;
          case "keydown":
          case "keyup":
            fm(F, n, G);
        }
        var xe;
        if (_u)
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
          Xl ? Jd(e, n) && (Ce = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (Kd && n.locale !== "ko" && (Xl || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && Xl && (xe = Gd()) : (Ma = G, yu = "value" in Ma ? Ma.value : Ma.textContent, Xl = !0)), Ue = xs(z, Ce), 0 < Ue.length && (Ce = new Pd(
          Ce,
          e,
          null,
          n,
          G
        ), F.push({ event: Ce, listeners: Ue }), xe ? Ce.data = xe : (xe = Wd(n), xe !== null && (Ce.data = xe)))), (xe = h0 ? p0(e, n) : v0(e, n)) && (Ce = xs(z, "onBeforeInput"), 0 < Ce.length && (Ue = new Pd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          G
        ), F.push({
          event: Ue,
          listeners: Ce
        }), Ue.data = xe)), hb(
          F,
          e,
          z,
          n,
          G
        );
      }
      Ih(F, t);
    });
  }
  function Co(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function xs(e, t) {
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
  function bb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Gh(e, t, n, l, r) {
    for (var u = t._reactName, h = []; n !== null && n !== l; ) {
      var x = n, N = x.alternate, z = x.stateNode;
      if (x = x.tag, N !== null && N === l) break;
      x !== 5 && x !== 26 && x !== 27 || z === null || (N = z, r ? (z = Gi(n, u), z != null && h.unshift(
        Co(n, z, N)
      )) : r || (z = Gi(n, u), z != null && h.push(
        Co(n, z, N)
      ))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var xb = /\r\n?/g, Sb = /\u0000|\uFFFD/g;
  function Yh(e) {
    return (typeof e == "string" ? e : "" + e).replace(xb, `
`).replace(Sb, "");
  }
  function Xh(e, t) {
    return t = Yh(t), Yh(e) === t;
  }
  function Fe(e, t, n, l, r, u) {
    switch (n) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Vl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Vl(e, "" + l);
        else return;
        break;
      case "className":
        mr(e, "class", l);
        break;
      case "tabIndex":
        mr(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        mr(e, n, l);
        break;
      case "style":
        qd(e, l, u);
        return;
      case "data":
        if (t !== "object") {
          mr(e, "data", l);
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
        l = gr(l), e.setAttribute(n, l);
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
          typeof u == "function" && (n === "formAction" ? (t !== "input" && Fe(e, t, "name", r.name, r, null), Fe(
            e,
            t,
            "formEncType",
            r.formEncType,
            r,
            null
          ), Fe(
            e,
            t,
            "formMethod",
            r.formMethod,
            r,
            null
          ), Fe(
            e,
            t,
            "formTarget",
            r.formTarget,
            r,
            null
          )) : (Fe(e, t, "encType", r.encType, r, null), Fe(e, t, "method", r.method, r, null), Fe(e, t, "target", r.target, r, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = gr(l), e.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (e.onclick = Gn);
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
        n = gr(l), e.setAttributeNS(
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
        ze("beforetoggle", e), ze("toggle", e), dr(e, "popover", l);
        break;
      case "xlinkActuate":
        ia(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        ia(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        ia(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        ia(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        ia(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        ia(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        ia(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        ia(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        ia(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        dr(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Hy.get(n) || n, dr(e, n, l);
        else return;
    }
    Ie = !0;
  }
  function df(e, t, n, l, r, u) {
    switch (n) {
      case "style":
        qd(e, l, u);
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
        if (typeof l == "string") Vl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Vl(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && ze("scroll", e);
        return;
      case "onScrollEnd":
        l != null && ze("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Gn);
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
        if (!Od.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (r = n.endsWith("Capture"), u = n.slice(2, r ? n.length - 7 : void 0), t = e[xt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, r), typeof l == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, l, r);
              break e;
            }
            Ie = !0, n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : dr(e, n, l);
          }
        return;
    }
    Ie = !0;
  }
  function Bt(e, t, n) {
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
                  Fe(e, t, u, h, n, null);
              }
          }
        r && Fe(e, t, "srcSet", n.srcSet, n, null), l && Fe(e, t, "src", n.src, n, null);
        return;
      case "input":
        ze("invalid", e);
        var x = u = h = r = null, N = null, z = null;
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
                  z = G;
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
                  Fe(e, t, l, G, n, null);
              }
          }
        Ud(
          e,
          u,
          x,
          N,
          z,
          h,
          r,
          !1
        );
        return;
      case "select":
        ze("invalid", e), l = h = u = null;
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
                Fe(e, t, r, x, n, null);
            }
        t = u, n = h, e.multiple = !!l, t != null ? Il(e, !!l, t, !1) : n != null && Il(e, !!l, n, !0);
        return;
      case "textarea":
        ze("invalid", e), u = r = l = null;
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
                Fe(e, t, h, x, n, null);
            }
        Bd(e, l, r, u);
        return;
      case "option":
        for (N in n)
          if (n.hasOwnProperty(N) && (l = n[N], l != null))
            switch (N) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Fe(e, t, N, l, n, null);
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
        for (l = 0; l < _o.length; l++)
          ze(_o[l], e);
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
        for (z in n)
          if (n.hasOwnProperty(z) && (l = n[z], l != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                Fe(e, t, z, l, n, null);
            }
        return;
      default:
        if (mu(t)) {
          for (G in n)
            n.hasOwnProperty(G) && (l = n[G], l !== void 0 && df(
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
      n.hasOwnProperty(x) && (l = n[x], l != null && Fe(e, t, x, l, n, null));
  }
  var Eb = {};
  function _b(e, t, n, l) {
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
        var r = null, u = null, h = null, x = null, N = null, z = null, G = null;
        for (I in n) {
          var F = n[I];
          if (n.hasOwnProperty(I) && F != null)
            switch (I) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                N = F;
              default:
                l.hasOwnProperty(I) || Fe(e, t, I, null, l, F);
            }
        }
        for (var R in l) {
          var I = l[R];
          if (F = n[R], l.hasOwnProperty(R) && (I != null || F != null))
            switch (R) {
              case "type":
                I !== F && (Ie = !0), u = I;
                break;
              case "name":
                I !== F && (Ie = !0), r = I;
                break;
              case "checked":
                I !== F && (Ie = !0), z = I;
                break;
              case "defaultChecked":
                I !== F && (Ie = !0), G = I;
                break;
              case "value":
                I !== F && (Ie = !0), h = I;
                break;
              case "defaultValue":
                I !== F && (Ie = !0), x = I;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (I != null)
                  throw Error(s(137, t));
                break;
              default:
                I !== F && Fe(
                  e,
                  t,
                  R,
                  I,
                  l,
                  F
                );
            }
        }
        fu(
          e,
          h,
          x,
          N,
          z,
          G,
          u,
          r
        );
        return;
      case "select":
        I = h = x = R = null;
        for (u in n)
          if (N = n[u], n.hasOwnProperty(u) && N != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                I = N;
              default:
                l.hasOwnProperty(u) || Fe(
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
                u !== N && (Ie = !0), R = u;
                break;
              case "defaultValue":
                u !== N && (Ie = !0), x = u;
                break;
              case "multiple":
                u !== N && (Ie = !0), h = u;
              default:
                u !== N && Fe(
                  e,
                  t,
                  r,
                  u,
                  l,
                  N
                );
            }
        t = x, n = h, l = I, R != null ? Il(e, !!n, R, !1) : !!l != !!n && (t != null ? Il(e, !!n, t, !0) : Il(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        I = R = null;
        for (x in n)
          if (r = n[x], n.hasOwnProperty(x) && r != null && !l.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Fe(e, t, x, null, l, r);
            }
        for (h in l)
          if (r = l[h], u = n[h], l.hasOwnProperty(h) && (r != null || u != null))
            switch (h) {
              case "value":
                r !== u && (Ie = !0), R = r;
                break;
              case "defaultValue":
                r !== u && (Ie = !0), I = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(s(91));
                break;
              default:
                r !== u && Fe(e, t, h, r, l, u);
            }
        Ld(e, R, I);
        return;
      case "option":
        for (var ce in n)
          if (R = n[ce], n.hasOwnProperty(ce) && R != null && !l.hasOwnProperty(ce))
            switch (ce) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Fe(
                  e,
                  t,
                  ce,
                  null,
                  l,
                  R
                );
            }
        for (N in l)
          if (R = l[N], I = n[N], l.hasOwnProperty(N) && R !== I && (R != null || I != null))
            switch (N) {
              case "selected":
                R !== I && (Ie = !0), e.selected = R && typeof R != "function" && typeof R != "symbol";
                break;
              default:
                Fe(
                  e,
                  t,
                  N,
                  R,
                  l,
                  I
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
          R = n[ye], n.hasOwnProperty(ye) && R != null && !l.hasOwnProperty(ye) && Fe(e, t, ye, null, l, R);
        for (z in l)
          if (R = l[z], I = n[z], l.hasOwnProperty(z) && R !== I && (R != null || I != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(s(137, t));
                break;
              default:
                Fe(
                  e,
                  t,
                  z,
                  R,
                  l,
                  I
                );
            }
        return;
      default:
        if (mu(t)) {
          for (var De in n)
            R = n[De], n.hasOwnProperty(De) && R !== void 0 && !l.hasOwnProperty(De) && df(
              e,
              t,
              De,
              void 0,
              l,
              R
            );
          for (G in l)
            R = l[G], I = n[G], !l.hasOwnProperty(G) || R === I || R === void 0 && I === void 0 || df(
              e,
              t,
              G,
              R,
              l,
              I
            );
          return;
        }
    }
    for (var j in n)
      R = n[j], n.hasOwnProperty(j) && R != null && !l.hasOwnProperty(j) && Fe(e, t, j, null, l, R);
    for (F in l)
      R = l[F], I = n[F], !l.hasOwnProperty(F) || R === I || R == null && I == null || Fe(e, t, F, R, l, I);
  }
  function Ph(e) {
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
  function Cb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var r = n[l], u = r.transferSize, h = r.initiatorType, x = r.duration;
        if (u && x && Ph(h)) {
          for (h = 0, x = r.responseEnd, l += 1; l < n.length; l++) {
            var N = n[l], z = N.startTime;
            if (z > x) break;
            var G = N.transferSize, F = N.initiatorType;
            G && Ph(F) && (N = N.responseEnd, h += G * (N < x ? 1 : (x - z) / (N - z)));
          }
          if (--l, t += 8 * (u + h) / (r.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var mf = null, gf = null;
  function Ao(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Qh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Kh(e, t) {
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
  function Zh(e, t, n, l) {
    return n = Ao(
      n
    ).createElement(e), n[Pe] = l, n[xt] = t, Bt(n, e, t), Mt(n), n;
  }
  function hf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var pf = null;
  function Ab() {
    var e = window.event;
    return e && e.type === "popstate" ? e === pf ? !1 : (pf = e, !0) : (pf = null, !1);
  }
  var vf = typeof setTimeout == "function" ? setTimeout : void 0, Tb = typeof clearTimeout == "function" ? clearTimeout : void 0, Fh = typeof Promise == "function" ? Promise : void 0, Jh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : vf, Nb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Fh < "u" ? function(e) {
    return Fh.resolve(null).then(e).catch(Mb);
  } : vf;
  function Mb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Qa(e) {
    return e === "head";
  }
  function Wh(e, t) {
    var n = t, l = 0;
    do {
      var r = n.nextSibling;
      if (e.removeChild(n), r && r.nodeType === 8)
        if (n = r.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(r), Ti(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          Af(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, Af(n);
          for (var u = n.firstChild; u; ) {
            var h = u.nextSibling, x = u.nodeName;
            u[Ii] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = h;
          }
        } else
          n === "body" && Af(e.ownerDocument.body);
      n = r;
    } while (n);
    Ti(t);
  }
  function ep(e, t) {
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
  function tp(e, t, n) {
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
  function np(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function kb(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function yf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return kb(t, n, e);
  }
  function Db(e) {
    return e.documentElement.clientHeight;
  }
  function Ob(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function wb(e, t, n, l, r, u, h, x, N) {
    var z = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var G = z.startViewTransition({
        update: function() {
          var R = z.defaultView, I = R.navigation && R.navigation.transition, ce = z.fonts.status;
          l();
          var ye = [];
          if (ce === "loaded" && (Db(z), z.fonts.status === "loading" && ye.push(z.fonts.ready)), ce = ye.length, e !== null)
            for (var De = e.suspenseyImages, j = 0, D = 0; D < De.length; D++) {
              var B = De[D];
              if (!B.complete) {
                var K = B.getBoundingClientRect();
                if (0 < K.bottom && 0 < K.right && K.top < R.innerHeight && K.left < R.innerWidth) {
                  if (j += _p(B), j > _s) {
                    ye.length = ce;
                    break;
                  }
                  B = new Promise(
                    Ob.bind(B)
                  ), ye.push(B);
                }
              }
            }
          if (0 < ye.length)
            return R = Promise.race([
              Promise.all(ye),
              new Promise(function(ge) {
                return setTimeout(ge, 500);
              })
            ]).then(r, r), (I ? Promise.allSettled([I.finished, R]) : R).then(u, u);
          if (r(), I)
            return I.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      z.__reactViewTransition = G;
      var F = [];
      return G.ready.then(
        function() {
          for (var R = z.documentElement.getAnimations({
            subtree: !0
          }), I = 0; I < R.length; I++) {
            var ce = R[I], ye = ce.effect, De = ye.pseudoElement;
            if (De != null && De.startsWith("::view-transition")) {
              F.push(ce), ce = ye.getKeyframes();
              for (var j = De = void 0, D = !0, B = 0; B < ce.length; B++) {
                var K = ce[B], ge = K.width;
                if (De === void 0) De = ge;
                else if (De !== ge) {
                  D = !1;
                  break;
                }
                if (ge = K.height, j === void 0) j = ge;
                else if (j !== ge) {
                  D = !1;
                  break;
                }
                delete K.width, delete K.height, K.transform === "none" && delete K.transform;
              }
              D && De !== void 0 && j !== void 0 && (ye.setKeyframes(ce), D = getComputedStyle(
                ye.target,
                ye.pseudoElement
              ), D.width !== De || D.height !== j) && (D = ce[0], D.width = De, D.height = j, D = ce[ce.length - 1], D.width = De, D.height = j, ye.setKeyframes(ce));
            }
          }
          h();
        },
        function(R) {
          z.__reactViewTransition === G && (z.__reactViewTransition = null);
          try {
            if (typeof R == "object" && R !== null)
              switch (R.name) {
                case "InvalidStateError":
                  (R.message === "View transition was skipped because document visibility state is hidden." || R.message === "Skipping view transition because document visibility state has become hidden." || R.message === "Skipping view transition because viewport size changed." || R.message === "Transition was aborted because of invalid state") && (R = null);
              }
            R !== null && N(R);
          } finally {
            l(), r(), h();
          }
        }
      ), G.finished.finally(function() {
        for (var R = 0; R < F.length; R++)
          F[R].cancel();
        z.__reactViewTransition === G && (z.__reactViewTransition = null), x();
      }), G;
    } catch {
      return l(), r(), h(), null;
    }
  }
  function Tl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Tl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : L({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Tl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), l = [], r = 0; r < n.length; r++) {
      var u = n[r].effect;
      u !== null && u.target === e && u.pseudoElement === t && l.push(n[r]);
    }
    return l;
  }, Tl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function ap(e) {
    return {
      name: e,
      group: new Tl("group", e),
      imagePair: new Tl("image-pair", e),
      old: new Tl("old", e),
      new: new Tl("new", e)
    };
  }
  function vn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  vn.prototype.addEventListener = function(e, t, n) {
    var l = null, r = null;
    if (!(n != null && typeof n != "boolean" && (l = n.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (ip(u, e, t, n) === -1) {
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
        ), l.addEventListener("abort", r, { once: !0 }), r = l.removeEventListener.bind(l, "abort", r)), l = xi(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: x,
          cleanup: r
        }), y(
          this._fragmentFiber.child,
          !1,
          Rb,
          e,
          x,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Rb(e, t, n, l) {
    return $(e).addEventListener(
      t,
      n,
      l
    ), !1;
  }
  vn.prototype.removeEventListener = function(e, t, n) {
    var l = this._eventListeners;
    if (l !== null && (t = ip(
      l,
      e,
      t,
      n
    ), t !== -1)) {
      var r = l[t];
      n = r.attachedListener;
      var u = r.cleanup;
      r = xi(r.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        jb,
        e,
        n,
        r
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function jb(e, t, n, l) {
    return $(e).removeEventListener(
      t,
      n,
      l
    ), !1;
  }
  function xi(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function lp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function ip(e, t, n, l) {
    if (e.length === 0) return -1;
    l = lp(l);
    for (var r = 0; r < e.length; r++) {
      var u = e[r];
      if (u.type === t && u.listener === n && lp(u.optionsOrUseCapture) === l)
        return r;
    }
    return -1;
  }
  vn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = $(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var r = 0; r < n.length; r++) {
          var u = n[r];
          l.addEventListener(
            u.type,
            u.attachedListener,
            xi(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), n)
        for (r = 0; r < n.length; r++)
          u = n[r], l.removeEventListener(
            u.type,
            u.attachedListener,
            xi(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, vn.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      op,
      e,
      void 0,
      void 0
    );
  };
  function op(e, t) {
    return e.tag === 6 ? !1 : (e = $(e), Xb(e, t));
  }
  vn.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      bf,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !op(t[n], e); n--) ;
  };
  function bf(e, t) {
    return t.push(e), !1;
  }
  vn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = $(e), e = Ao(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      zb,
      e,
      void 0,
      void 0
    ));
  };
  function zb(e, t) {
    return e.tag === 6 ? !1 : (e = $(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  vn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      $b,
      e,
      void 0,
      void 0
    );
  };
  function $b(e, t) {
    return e.tag === 6 || (e = $(e), t.observe(e)), !1;
  }
  vn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        Ub,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < $n.length; n++) {
        var l = $n[n];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : $n[t++] = l;
      }
      $n.length = t;
    }
  };
  function Ub(e, t) {
    return e.tag === 6 || (e = $(e), t.unobserve(e)), !1;
  }
  var $n = [], xf = !1;
  function Lb(e, t, n) {
    $n.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), xf || (xf = !0, Pb(function() {
      xf = !1;
      var l = $n;
      $n = [];
      for (var r = 0; r < l.length; r++) {
        var u = l[r];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  vn.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      Bb,
      e,
      void 0,
      void 0
    ), e;
  };
  function Bb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = $(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  vn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : $(t).getRootNode(e);
  }, vn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    y(
      this._fragmentFiber.child,
      !1,
      bf,
      n,
      void 0,
      void 0
    );
    var l = $(t);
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
      return n === e ? r = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = M(t)[1], n === null ? r = Node.DOCUMENT_POSITION_PRECEDING : (e = $(n).compareDocumentPosition(
        e
      ), r = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), r |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = $(n[0]), r = $(n[n.length - 1]);
    var u = S(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var h = t.compareDocumentPosition(e), x = r.compareDocumentPosition(e), N = h & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = l && u && h & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && r === e || N || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && r === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : h, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Hb(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Hb(e, t, n, l, r) {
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
      w
    ), t === null ? t = !1 : (y(
      t,
      !0,
      _,
      u,
      n
    ), u = W, W = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = q(
      l,
      u,
      w
    ), t === null ? t = !1 : (y(
      t,
      !0,
      U,
      u,
      l
    ), u = W, C = W = null, t = u !== null)), t) : !1;
  }
  function rp(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  vn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(s(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      bf,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var l = M(
        this._fragmentFiber
      );
      if (l = n ? l[1] || l[0] || b(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = $(l), rp(e, n);
        return;
      }
      if (l = $(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          n = "host" in l ? l.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = n ? t.length - 1 : 0; l !== (n ? -1 : t.length); ) {
      var r = t[l];
      r.tag === 6 ? (r = $(r), rp(r, n)) : $(r).scrollIntoView(e), l += n ? -1 : 1;
    }
  };
  function qb(e, t) {
    return e = $(e), sp(e, t), !1;
  }
  function sp(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function up(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = n[l];
        e.addEventListener(
          r.type,
          r.attachedListener,
          xi(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var h = 0, x = 0; x < $n.length; x++) {
        var N = $n[x];
        (N.fragmentInstance !== t || N.observer !== u || N.instance !== e) && ($n[h++] = N);
      }
      $n.length = h, u.observe(e);
    }), sp(e, t));
  }
  function Ib(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = n[l];
        e.removeEventListener(
          r.type,
          r.attachedListener,
          xi(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? Lb(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Sf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Sf(n), fr(n);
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
  function Vb(e, t, n, l) {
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
      if (e = Nn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Gb(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Nn(e.nextSibling), e === null)) return null;
    return e;
  }
  function cp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Nn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ef(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function _f(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Yb(e, t) {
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
  function Nn(e) {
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
  var Cf = null;
  function fp(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Nn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function dp(e) {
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
  function Xb(e, t) {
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
  function Pb(e) {
    Jh(function() {
      Jh(function(t) {
        return e(t);
      });
    });
  }
  function mp(e, t, n) {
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
  function gp(e, t, n) {
    for (var l in n) {
      var r = n[l];
      n.hasOwnProperty(l) && r != null && Fe(e, t, l, null, Eb, r);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Gn && (e.onclick = null), fr(e);
  }
  function Af(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    fr(e);
  }
  var Mn = /* @__PURE__ */ new Map(), hp = /* @__PURE__ */ new Set();
  function To(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var ya = ve.d;
  ve.d = {
    f: Qb,
    r: Kb,
    D: Zb,
    C: Fb,
    L: Jb,
    m: Wb,
    X: tx,
    S: ex,
    M: nx
  };
  function Qb() {
    var e = ya.f(), t = gs();
    return e || t;
  }
  function Kb(e) {
    var t = Bl(e);
    t !== null && t.tag === 5 && t.type === "form" ? vg(t) : ya.r(e);
  }
  var Si = typeof document > "u" ? null : document;
  function pp(e, t, n) {
    var l = Si;
    if (l && typeof t == "string" && t) {
      var r = xn(t);
      r = 'link[rel="' + e + '"][href="' + r + '"]', typeof n == "string" && (r += '[crossorigin="' + n + '"]'), hp.has(r) || (hp.add(r), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(r) === null && (t = l.createElement("link"), Bt(t, "link", e), Mt(t), l.head.appendChild(t)));
    }
  }
  function Zb(e) {
    ya.D(e), pp("dns-prefetch", e, null);
  }
  function Fb(e, t) {
    ya.C(e, t), pp("preconnect", e, t);
  }
  function Jb(e, t, n) {
    ya.L(e, t, n);
    var l = Si;
    if (l && e && t) {
      var r = 'link[rel="preload"][as="' + xn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (r += '[imagesrcset="' + xn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (r += '[imagesizes="' + xn(
        n.imageSizes
      ) + '"]')) : r += '[href="' + xn(e) + '"]';
      var u = r;
      switch (t) {
        case "style":
          u = Ei(e);
          break;
        case "script":
          u = _i(e);
      }
      if (!(Mn.has(u) || (e = L(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Mn.set(u, e), l.querySelector(r) !== null || t === "style" && l.querySelector(No(u)) || t === "script" && l.querySelector(Mo(u))))) {
        var h = l.createElement("link");
        Bt(h, "link", e), t === "style" && (h[cr] = !0, h.onload = h.onerror = function() {
          kd(h);
        }), Mt(h), l.head.appendChild(h);
      }
    }
  }
  function Wb(e, t) {
    ya.m(e, t);
    var n = Si;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", r = 'link[rel="modulepreload"][as="' + xn(l) + '"][href="' + xn(e) + '"]', u = r;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = _i(e);
      }
      if (!Mn.has(u) && (e = L({ rel: "modulepreload", href: e }, t), Mn.set(u, e), n.querySelector(r) === null)) {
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
        l = n.createElement("link"), Bt(l, "link", e), Mt(l), n.head.appendChild(l);
      }
    }
  }
  function ex(e, t, n) {
    ya.S(e, t, n);
    var l = Si;
    if (l && e) {
      var r = Hl(l).hoistableStyles, u = Ei(e);
      t = t || "default";
      var h = r.get(u);
      if (!h) {
        var x = { loading: 0, preload: null };
        if (h = l.querySelector(
          No(u)
        ))
          x.loading = 5;
        else {
          e = L(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Mn.get(u)) && Tf(e, n);
          var N = h = l.createElement("link");
          Mt(N), Bt(N, "link", e), N._p = new Promise(function(z, G) {
            N.onload = z, N.onerror = G;
          }), N.addEventListener("load", function() {
            x.loading |= 1;
          }), N.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, Ss(h, t, l);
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
  function tx(e, t) {
    ya.X(e, t);
    var n = Si;
    if (n && e) {
      var l = Hl(n).hoistableScripts, r = _i(e), u = l.get(r);
      u || (u = n.querySelector(Mo(r)), u || (e = L({ src: e, async: !0 }, t), (t = Mn.get(r)) && Nf(e, t), u = n.createElement("script"), Mt(u), Bt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(r, u));
    }
  }
  function nx(e, t) {
    ya.M(e, t);
    var n = Si;
    if (n && e) {
      var l = Hl(n).hoistableScripts, r = _i(e), u = l.get(r);
      u || (u = n.querySelector(Mo(r)), u || (e = L({ src: e, async: !0, type: "module" }, t), (t = Mn.get(r)) && Nf(e, t), u = n.createElement("script"), Mt(u), Bt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(r, u));
    }
  }
  function vp(e, t, n, l) {
    var r = (r = bt.current) ? To(r) : null;
    if (!r) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Ei(n.href), t = Hl(
          r
        ).hoistableStyles, l = t.get(n), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Ei(n.href);
          var u = Hl(
            r
          ).hoistableStyles, h = u.get(e);
          if (h || (r = r.ownerDocument || r, h = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, h), (u = r.querySelector(
            No(e)
          )) ? u._p || (h.instance = u, h.state.loading = 5) : (u = Mn.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Mn.set(e, u)), ax(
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
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = _i(n), t = Hl(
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
  function Ei(e) {
    return 'href="' + xn(e) + '"';
  }
  function No(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function yp(e) {
    return L({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function ax(e, t, n, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[cr] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[cr] = !0, t.onload = t.onerror = kd.bind(null, t), Bt(t, "link", n), Mt(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function _i(e) {
    return '[src="' + xn(e) + '"]';
  }
  function Mo(e) {
    return "script[async]" + e;
  }
  function bp(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + xn(n.href) + '"]'
          );
          if (l)
            return t.instance = l, Mt(l), l;
          var r = L({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), Mt(l), Bt(l, "style", r), Ss(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          r = Ei(n.href);
          var u = e.querySelector(
            No(r)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, Mt(u), u;
          l = yp(n), (r = Mn.get(r)) && Tf(l, r), u = (e.ownerDocument || e).createElement("link"), Mt(u);
          var h = u;
          return h._p = new Promise(function(x, N) {
            h.onload = x, h.onerror = N;
          }), Bt(u, "link", l), t.state.loading |= 4, Ss(u, n.precedence, e), t.instance = u;
        case "script":
          return u = _i(n.src), (r = e.querySelector(
            Mo(u)
          )) ? (t.instance = r, Mt(r), r) : (l = n, (r = Mn.get(u)) && (l = L({}, n), Nf(l, r)), e = e.ownerDocument || e, r = e.createElement("script"), Mt(r), Bt(r, "link", l), e.head.appendChild(r), t.instance = r);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Ss(l, n.precedence, e));
    return t.instance;
  }
  function Ss(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), r = l.length ? l[l.length - 1] : null, u = r, h = 0; h < l.length; h++) {
      var x = l[h];
      if (x.dataset.precedence === t) u = x;
      else if (u !== r) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Tf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Nf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Es = null;
  function xp(e, t, n) {
    if (Es === null) {
      var l = /* @__PURE__ */ new Map(), r = Es = /* @__PURE__ */ new Map();
      r.set(n, l);
    } else
      r = Es, l = r.get(n), l || (l = /* @__PURE__ */ new Map(), r.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), r = 0; r < n.length; r++) {
      var u = n[r];
      if (!(u[Ii] || u[Pe] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var h = u.getAttribute(t) || "";
        h = e + h;
        var x = l.get(h);
        x ? x.push(u) : l.set(h, [u]);
      }
    }
    return l;
  }
  function Mf(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function lx(e, t, n) {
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
  function Sp(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Ep(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function _p(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Cp(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += _p(t), e.suspenseyImages.push(t)), e = rx.bind(e), t.decode().then(e, e));
  }
  function ix(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var r = Ei(l.href), u = t.querySelector(
          No(r)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = ko.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, Mt(u);
          return;
        }
        u = t.ownerDocument || t, l = yp(l), (r = Mn.get(r)) && Tf(l, r), u = u.createElement("link"), Mt(u);
        var h = u;
        h._p = new Promise(function(x, N) {
          h.onload = x, h.onerror = N;
        }), Bt(u, "link", l), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = ko.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var _s = 0;
  function ox(e, t) {
    return e.stylesheets && e.count === 0 && As(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && As(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && _s === 0 && (_s = 62500 * Cb());
      var r = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && As(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > _s ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(r);
      };
    } : null;
  }
  function Ap(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) As(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function ko() {
    this.count--, Ap(this);
  }
  function rx() {
    this.imgCount--, Ap(this);
  }
  var Cs = null;
  function As(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Cs = /* @__PURE__ */ new Map(), t.forEach(sx, e), Cs = null, ko.call(e));
  }
  function sx(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Cs.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Cs.set(e, n);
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
  var Ci = {
    $$typeof: ue,
    Provider: null,
    Consumer: null,
    _currentValue: Ae,
    _currentValue2: Ae,
    _threadCount: 0
  };
  function ux(e, t, n, l, r, u, h, x, N) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = gt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = gt(0), this.hiddenUpdates = gt(null), this.identifierPrefix = l, this.onUncaughtError = r, this.onCaughtError = u, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = N, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Tp(e, t, n, l, r, u, h, x, N, z, G, F) {
    return e = new ux(
      e,
      t,
      n,
      h,
      N,
      z,
      G,
      F,
      x
    ), t = 1, u === !0 && (t |= 24), u = nn(3, null, null, t), e.current = u, u.stateNode = e, t = Iu(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, Xu(u), e;
  }
  function Np(e) {
    return e ? (e = Zl, e) : Zl;
  }
  function Mp(e, t, n, l, r, u) {
    r = Np(r), l.context === null ? l.context = r : l.pendingContext = r, l = $a(t), l.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = Ua(e, l, t), n !== null && (rn(n, e, t), io(n, e, t));
  }
  function kp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function kf(e, t) {
    kp(e, t), (e = e.alternate) && kp(e, t);
  }
  function Dp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ul(e, 67108864);
      t !== null && rn(t, e, 67108864), kf(e, 67108864);
    }
  }
  function Op(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = pn();
      t = tn(t);
      var n = ul(e, t);
      n !== null && rn(n, e, t), kf(e, t);
    }
  }
  var Ai = !0;
  function cx(e, t, n, l) {
    var r = oe.T;
    oe.T = null;
    var u = ve.p;
    try {
      ve.p = 2, Df(e, t, n, l);
    } finally {
      ve.p = u, oe.T = r;
    }
  }
  function fx(e, t, n, l) {
    var r = oe.T;
    oe.T = null;
    var u = ve.p;
    try {
      ve.p = 8, Df(e, t, n, l);
    } finally {
      ve.p = u, oe.T = r;
    }
  }
  function Df(e, t, n, l) {
    if (Ai) {
      var r = Of(l);
      if (r === null)
        ff(
          e,
          t,
          l,
          Ts,
          n
        ), Rp(e, l);
      else if (mx(
        r,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (Rp(e, l), t & 4 && -1 < dx.indexOf(e)) {
        for (; r !== null; ) {
          var u = Bl(r);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var h = Oe(u.pendingLanes);
                  if (h !== 0) {
                    var x = u;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; h; ) {
                      var N = 1 << 31 - en(h);
                      x.entanglements[1] |= N, h &= ~N;
                    }
                    ea(u), (Ye & 6) === 0 && (fs = jt() + 500, Eo(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = ul(u, 2), x !== null && rn(x, u, 2), gs(), kf(u, 2);
            }
          if (u = Of(l), u === null && ff(
            e,
            t,
            l,
            Ts,
            n
          ), u === r) break;
          r = u;
        }
        r !== null && l.stopPropagation();
      } else
        ff(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function Of(e) {
    return e = hu(e), wf(e);
  }
  var Ts = null;
  function wf(e) {
    if (Ts = null, e = il(e), e !== null) {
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
    return Ts = e, null;
  }
  function wp(e) {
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
        switch (uu()) {
          case lr:
            return 2;
          case la:
            return 8;
          case ll:
          case ir:
            return 32;
          case Ui:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Rf = !1, Ka = null, Za = null, Fa = null, Do = /* @__PURE__ */ new Map(), Oo = /* @__PURE__ */ new Map(), Ja = [], dx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Rp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ka = null;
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
    }, t !== null && (t = Bl(t), t !== null && Dp(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, r !== null && t.indexOf(r) === -1 && t.push(r), e);
  }
  function mx(e, t, n, l, r) {
    switch (t) {
      case "focusin":
        return Ka = wo(
          Ka,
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
  function jp(e) {
    var t = il(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, qi(e.priority, function() {
              Op(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, qi(e.priority, function() {
              Op(n);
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
  function Ns(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Of(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        gu = l, n.target.dispatchEvent(l), gu = null;
      } else
        return t = Bl(n), t !== null && Dp(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function zp(e, t, n) {
    Ns(e) && n.delete(t);
  }
  function gx() {
    Rf = !1, Ka !== null && Ns(Ka) && (Ka = null), Za !== null && Ns(Za) && (Za = null), Fa !== null && Ns(Fa) && (Fa = null), Do.forEach(zp), Oo.forEach(zp);
  }
  function Ms(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Rf || (Rf = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      gx
    )));
  }
  var ks = null;
  function $p(e) {
    ks !== e && (ks = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        ks === e && (ks = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], r = e[t + 2];
          if (typeof l != "function") {
            if (wf(l || n) === null)
              continue;
            break;
          }
          var u = Bl(n);
          u !== null && (e.splice(t, 3), t -= 3, mc(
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
  function Ti(e) {
    function t(N) {
      return Ms(N, e);
    }
    Ka !== null && Ms(Ka, e), Za !== null && Ms(Za, e), Fa !== null && Ms(Fa, e), Do.forEach(t), Oo.forEach(t);
    for (var n = 0; n < Ja.length; n++) {
      var l = Ja[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Ja.length && (n = Ja[0], n.blockedOn === null); )
      jp(n), n.blockedOn === null && Ja.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var r = n[l], u = n[l + 1], h = r[xt] || null;
        if (typeof u == "function")
          h || $p(n);
        else if (h) {
          var x = null;
          if (u && u.hasAttribute("formAction")) {
            if (r = u, h = u[xt] || null)
              x = h.formAction;
            else if (wf(r) !== null) continue;
          } else x = h.action;
          typeof x == "function" ? n[l + 1] = x : (n.splice(l, 3), l -= 3), $p(n);
        }
      }
  }
  function Up() {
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
  function jf(e) {
    this._internalRoot = e;
  }
  Ds.prototype.render = jf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var n = t.current, l = pn();
    Mp(n, l, e, t, null, null);
  }, Ds.prototype.unmount = jf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Mp(e.current, 2, null, e, null, null), gs(), t[Ll] = null;
    }
  };
  function Ds(e) {
    this._internalRoot = e;
  }
  Ds.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Hi();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ja.length && t !== 0 && t < Ja[n].priority; n++) ;
      Ja.splice(n, 0, e), n === 0 && jp(e);
    }
  };
  var Lp = i.version;
  if (Lp !== "19.3.1")
    throw Error(
      s(
        527,
        Lp,
        "19.3.1"
      )
    );
  ve.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = v(t), e = e !== null ? p(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var hx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: oe,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Os = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Os.isDisabled && Os.supportsFiber)
      try {
        Ta = Os.inject(
          hx
        ), nt = Os;
      } catch {
      }
  }
  return Lo.createRoot = function(e, t) {
    if (!c(e)) throw Error(s(299));
    var n = !1, l = "", r = Ng, u = Mg, h = kg;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (r = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError)), t = Tp(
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
      Up
    ), e[Ll] = t.current, cf(e), new jf(t);
  }, Lo.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(s(299));
    var l = !1, r = "", u = Ng, h = Mg, x = kg, N = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (h = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError), n.formState !== void 0 && (N = n.formState)), t = Tp(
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
      Up
    ), t.context = Np(null), n = t.current, l = pn(), l = tn(l), r = $a(l), r.callback = null, Ua(n, r, l), n = l, t.current.lanes = n, ht(t, n), ea(t), e[Ll] = t.current, cf(e), new Ds(t);
  }, Lo.version = "19.3.1", Lo;
}
var _v;
function vC() {
  if (_v) return Yf.exports;
  _v = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), Yf.exports = pC(), Yf.exports;
}
var ky = vC();
const yC = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}[data-mvu-theme=hd2d]{--mvu-bg: #050d08;--mvu-surface: #08150d;--mvu-surface-2: #0c1d13;--mvu-border: rgba(0, 255, 102, .32);--mvu-text: #f4fce8;--mvu-muted: #9ec4ac;--mvu-accent: #00ff66;--mvu-accent-text: #041208;--mvu-ok: #00ff66;--mvu-warn: #ffcc00;--mvu-err: #ff2e55;--mvu-gold: #ffcc00;--mvu-gold-hi: #ffe97d;--mvu-cyan: #38f2ff;--mvu-inset: #030805}[data-mvu-theme=cyber]{--mvu-bg: #050814;--mvu-surface: #0a1024;--mvu-surface-2: #0f1833;--mvu-border: rgba(56, 242, 255, .34);--mvu-text: #eef6ff;--mvu-muted: #94a3b8;--mvu-accent: #38f2ff;--mvu-accent-text: #050814;--mvu-ok: #38f2ff;--mvu-warn: #f472b6;--mvu-err: #fb7185;--mvu-gold: #f472b6;--mvu-gold-hi: #fbcfe8;--mvu-cyan: #60a5fa;--mvu-inset: #03050c}[data-mvu-theme=parchment]{--mvu-bg: #14100b;--mvu-surface: #1c160f;--mvu-surface-2: #241c13;--mvu-border: rgba(217, 119, 6, .38);--mvu-text: #f5efe6;--mvu-muted: #c2b29f;--mvu-accent: #d97706;--mvu-accent-text: #14100b;--mvu-ok: #d97706;--mvu-warn: #eab308;--mvu-err: #ef4444;--mvu-gold: #eab308;--mvu-gold-hi: #fef08a;--mvu-cyan: #38bdf8;--mvu-inset: #0d0a07}.mvu-touch-btn{min-width:44px;min-height:44px;padding:0 12px;touch-action:manipulation}.mvu-btn-compact{padding:0 10px;font-size:12px}.mvu-btn-warn{background:#f0b90b29;border-color:var(--mvu-warn);color:var(--mvu-gold-hi, #fde18c)}.mvu-btn:disabled{opacity:.48;cursor:not-allowed}.mvu-drawer-tabs{display:flex;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg)}.mvu-drawer-tab{flex:1 1 0;min-height:44px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--mvu-muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 4px;touch-action:manipulation}.mvu-drawer-tab-active{color:var(--mvu-text);border-bottom-color:var(--mvu-accent);background:var(--mvu-surface)}.mvu-dpanel-stack{display:flex;flex-direction:column;gap:10px}.mvu-dpanel{border:1px solid var(--mvu-border);border-radius:10px;background:var(--mvu-bg);overflow:hidden}.mvu-dpanel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--mvu-surface-2);border-bottom:1px solid var(--mvu-border)}.mvu-dpanel-titles{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-title{margin:0;font-size:13px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-subtitle{margin:0;font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-feedback{margin:8px 10px 0;padding:6px 8px;border-radius:6px;border:1px solid var(--mvu-err);font-size:12px}.mvu-dpanel-body{padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-dpanel-section{display:flex;flex-direction:column;gap:8px}.mvu-dpanel-sec-title{font-size:11px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-dpanel-stat{display:flex;flex-direction:column;gap:4px}.mvu-dpanel-row,.mvu-dpanel-kv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.mvu-dpanel-label{color:var(--mvu-muted);font-weight:600}.mvu-dpanel-value{color:var(--mvu-text);font-weight:700}.mvu-dpanel-track{height:7px;border-radius:4px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);overflow:hidden}.mvu-dpanel-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-dpanel-fill-primary{background:var(--mvu-accent)}.mvu-dpanel-fill-warn{background:var(--mvu-warn)}.mvu-dpanel-fill-danger{background:var(--mvu-err)}.mvu-dpanel-tags,.mvu-dpanel-list{display:flex;flex-direction:column;gap:6px}.mvu-dpanel-tag-row,.mvu-dpanel-actions{display:flex;flex-wrap:wrap;gap:6px}.mvu-dpanel-action-wrap{display:inline-flex;align-items:center;gap:4px}.mvu-dpanel-text{margin:0;font-size:12px;line-height:18px;color:var(--mvu-text)}.mvu-dpanel-list-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--mvu-surface);border:1px solid var(--mvu-border)}.mvu-dpanel-list-info{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-item-name{font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-item-detail{font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-divider{border:none;border-top:1px dashed var(--mvu-border);margin:2px 0}.mvu-switch-label{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:12px;font-weight:600;cursor:pointer}.mvu-realm-list{display:flex;flex-direction:column;gap:6px}.mvu-realm-btn{display:flex;align-items:center;justify-content:space-between;width:100%}.mvu-realm-create{display:flex;gap:6px;align-items:center}.mvu-text-input{flex:1 1 auto;min-width:0;min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:13px}.mvu-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mvu-theme-btn{display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;width:100%}.mvu-theme-swatch{width:12px;height:12px;border-radius:3px;border:2px solid transparent;flex-shrink:0}.mvu-stage-cviews{padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-cview-host{border:1px solid var(--mvu-border);border-radius:8px;background:var(--mvu-surface);overflow:hidden}.mvu-cview-error{padding:8px 10px;font-size:12px;color:var(--mvu-err);background:#f6465d1f}.mvu-staged-bar{padding:6px 10px;border-top:1px solid var(--mvu-warn);background:var(--mvu-surface-2);display:flex;flex-direction:column;gap:6px}.mvu-staged-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-staged-summary-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 4px;border:none;background:transparent;color:var(--mvu-text);display:flex;align-items:center;gap:6px;cursor:pointer;text-align:left;font-family:inherit;font-size:12px}.mvu-staged-summary-text{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-staged-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.mvu-staged-item{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mvu-text)}.mvu-staged-item-text{min-width:0;word-break:break-word}.mvu-rich-msg{display:flex;flex-direction:column;gap:8px}.mvu-tag-frame{padding:2px;border-radius:6px;background:linear-gradient(135deg,var(--mvu-accent) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,var(--mvu-inset, var(--mvu-bg)) 100%)}.mvu-tag-frame-war{background:linear-gradient(135deg,var(--mvu-err) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,#3a0812 100%)}.mvu-tag-shell{background:var(--mvu-bg);border-radius:4px;overflow:hidden}.mvu-tag-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:var(--mvu-surface);border-bottom:1px dashed var(--mvu-border)}.mvu-tag-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-tag-gem{width:6px;height:6px;background:var(--mvu-accent);transform:rotate(45deg);flex-shrink:0}.mvu-tag-frame-war .mvu-tag-gem{background:var(--mvu-err)}.mvu-tag-body{padding:8px 10px;display:flex;flex-direction:column;gap:6px}.mvu-tag-check-group{display:flex;flex-direction:column;gap:4px}.mvu-tag-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mvu-tag-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:4px;background:var(--mvu-inset, var(--mvu-surface-2));border:1px solid var(--mvu-border);font-size:11px;font-weight:700;color:var(--mvu-muted);white-space:nowrap}.mvu-tag-pill-accent{border-color:var(--mvu-accent);color:var(--mvu-accent)}.mvu-tag-pill-gold{border-color:var(--mvu-gold, var(--mvu-warn));color:var(--mvu-gold-hi, var(--mvu-warn))}.mvu-tag-pill-crimson{border-color:var(--mvu-err);color:#ff859d}.mvu-tag-pill-cyan{border-color:var(--mvu-cyan, #38f2ff);color:var(--mvu-cyan, #38f2ff)}.mvu-tag-row{padding:6px 8px;background:var(--mvu-surface-2);border-left:3px solid var(--mvu-accent);display:flex;flex-direction:column;gap:3px}.mvu-tag-row-foe{border-left-color:var(--mvu-err)}.mvu-tag-row-gold{border-left-color:var(--mvu-gold, var(--mvu-warn))}.mvu-tag-row-muted{border-left-color:var(--mvu-muted);opacity:.88}.mvu-tag-row-top{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-tag-sub{font-size:11px;line-height:16px;color:var(--mvu-muted);word-break:break-word}.mvu-tag-track{height:6px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow:hidden;margin-top:2px}.mvu-tag-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-tag-fill-mid{background:var(--mvu-warn)}.mvu-tag-fill-foe{background:var(--mvu-err)}.mvu-tag-folded{width:100%;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--mvu-surface);border:1px dashed var(--mvu-border);border-radius:6px;color:var(--mvu-muted);font-family:inherit;font-size:12px;cursor:pointer;touch-action:manipulation}.mvu-time-slate{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);font-size:12px;font-weight:700;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-time-atmo-dusk{border-color:#f59e0b}.mvu-time-atmo-night{border-color:var(--mvu-cyan, #38f2ff)}.mvu-time-sep{color:var(--mvu-muted)}.mvu-time-loc{color:var(--mvu-text)}.mvu-director-card{border:1px dashed var(--mvu-border);border-radius:6px;background:var(--mvu-bg);overflow:hidden}.mvu-director-toggle{width:100%;min-height:44px;padding:6px 10px;border:none;background:transparent;color:var(--mvu-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:inherit;font-size:12px;cursor:pointer;text-align:left;touch-action:manipulation}.mvu-director-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}.mvu-director-preview{color:var(--mvu-muted);opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-director-body{padding:8px 10px;border-top:1px dashed var(--mvu-border);display:flex;flex-direction:column;gap:4px}.mvu-director-line{margin:0;font-size:12px;line-height:18px;color:var(--mvu-muted)}.mvu-console-body{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-inline{width:100%;max-width:100%;height:100%;border-left:none;box-shadow:none}";
function bC(a) {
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
function xC(a) {
  var C;
  const [i, o] = ct.useState(a.initialExpanded ?? !1), [s, c] = ct.useState(!1), [f, d] = ct.useState(Jo(a.theme)), m = ct.useRef(null), g = a.theme ? Jo(a.theme) : f, v = (_) => {
    var U;
    d(_), (U = a.onThemeChange) == null || U.call(a, _);
  }, p = a.messages ?? a.initialMessages ?? [], y = (a.customViews ?? []).filter((_) => _.slot === "stage"), b = (a.customViews ?? []).filter((_) => _.slot === "drawer_tab"), S = a.syncStatus ?? "idle", M = bC(S), E = S === "sync_failed" || p.some((_) => _.role === "assistant" && _.status === "sync_failed"), $ = (C = [...p].reverse().find((_) => _.role === "assistant" && _.status === "sync_failed")) == null ? void 0 : C.turnUid;
  ct.useEffect(() => {
    a.registerController({
      setExpanded: (_) => {
        var U;
        o(_), (U = a.onExpandChange) == null || U.call(a, _);
      },
      clearMarkdownCache: () => {
      }
    });
  }, [a.registerController, a.onExpandChange]), ct.useEffect(() => {
    if (!i) return;
    const _ = window.visualViewport;
    if (!_) return;
    let U = 0;
    const w = () => {
      U = 0;
      const L = m.current;
      L && (L.style.height = `${Math.round(_.height)}px`, L.style.top = `${Math.round(_.offsetTop)}px`);
    }, q = () => {
      U === 0 && (U = window.requestAnimationFrame(w));
    };
    return w(), _.addEventListener("resize", q), _.addEventListener("scroll", q), () => {
      _.removeEventListener("resize", q), _.removeEventListener("scroll", q), U !== 0 && window.cancelAnimationFrame(U);
    };
  }, [i]);
  const W = (_) => {
    var U;
    o(_), (U = a.onExpandChange) == null || U.call(a, _);
  };
  if (!i) {
    const _ = S === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : S === "stale" || S === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ A.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "data-mvu-theme": g,
        "aria-label": "Open MVU Core Studio",
        onClick: () => W(!0),
        children: [
          /* @__PURE__ */ A.jsx("span", { className: _ }),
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
                  className: `mvu-pill mvu-pill-${M.tone}`,
                  "data-mvu-sync-badge": S,
                  children: M.label
                }
              )
            ] }),
            /* @__PURE__ */ A.jsx("p", { className: "mvu-subtitle", children: a.hostLabel })
          ] }),
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-header-actions", children: [
            E && a.onRetryFailed ? /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                "data-mvu-retry-badge": "true",
                onClick: () => {
                  var _;
                  return (_ = a.onRetryFailed) == null ? void 0 : _.call(a, $);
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
                onClick: () => W(!1),
                children: "收起控制台"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ A.jsx(
          tC,
          {
            summary: a.stageSummary ?? "等待状态初始化…",
            ...a.stageCues ? { cues: a.stageCues } : {},
            ...a.budgetWarning !== void 0 ? { budgetWarning: a.budgetWarning } : {},
            ...a.walNotice !== void 0 ? { walNotice: a.walNotice } : {}
          }
        ),
        y.length > 0 && a.createCustomViewBridge ? /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: y.map((_) => /* @__PURE__ */ A.jsx(
          My,
          {
            renderer: _,
            bridge: a.createCustomViewBridge(_)
          },
          _.id
        )) }) : null,
        a.stagedDraft ? /* @__PURE__ */ A.jsx(
          eC,
          {
            stagedDraft: a.stagedDraft,
            ...a.onDiscardStagedDraft ? { onDiscard: a.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ A.jsx("div", { className: "mvu-console-body", "data-mvu-console-body": "true", children: /* @__PURE__ */ A.jsx(
          lC,
          {
            open: !0,
            inline: !0,
            onClose: () => W(!1),
            ...a.pluginSummaries ? { pluginSummaries: a.pluginSummaries } : {},
            ...a.circuitStates ? { circuitStates: a.circuitStates } : {},
            ...a.onResetCircuit ? { onResetCircuit: a.onResetCircuit } : {},
            ...a.diagnostics ? { diagnostics: a.diagnostics } : {},
            ...a.onClearDiagnostics ? { onClearDiagnostics: a.onClearDiagnostics } : {},
            ...a.walNotice !== void 0 ? { walNotice: a.walNotice } : {},
            externalKeyboardEnterSend: s,
            onToggleExternalKeyboardEnterSend: c,
            ...a.declarativePanels ? { declarativePanels: a.declarativePanels } : {},
            ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {},
            ...a.modules ? { modules: a.modules } : {},
            ...a.onToggleModule ? { onToggleModule: a.onToggleModule } : {},
            ...a.realms ? { realms: a.realms } : {},
            ...a.activeRealmId !== void 0 ? { activeRealmId: a.activeRealmId } : {},
            ...a.onSwitchRealm ? { onSwitchRealm: a.onSwitchRealm } : {},
            ...a.onCreateRealm ? { onCreateRealm: a.onCreateRealm } : {},
            theme: g,
            onThemeChange: v,
            ...b.length > 0 ? { drawerCustomViews: b } : {},
            ...a.createCustomViewBridge ? { createCustomViewBridge: a.createCustomViewBridge } : {},
            ...a.subApiProfiles ? { subApiProfiles: a.subApiProfiles } : {},
            ...a.subApiProfileId !== void 0 ? { subApiProfileId: a.subApiProfileId } : {},
            ...a.onSelectSubApiProfile ? { onSelectSubApiProfile: a.onSelectSubApiProfile } : {},
            ...a.hd2dStageStatus ? { hd2dStageStatus: a.hd2dStageStatus } : {},
            ...a.studioPaintStatus ? { studioPaintStatus: a.studioPaintStatus } : {},
            ...a.visualNotice !== void 0 ? { visualNotice: a.visualNotice } : {},
            ...a.onLoadHd2dStage ? { onLoadHd2dStage: a.onLoadHd2dStage } : {},
            ...a.onLoadStudioPaint ? { onLoadStudioPaint: a.onLoadStudioPaint } : {},
            ...a.stateSnapshot !== void 0 ? { stateSnapshot: a.stateSnapshot } : {},
            ...a.worldbookStatus !== void 0 ? { worldbookStatus: a.worldbookStatus } : {}
          }
        ) })
      ]
    }
  );
}
function SC(a, i) {
  const o = document.createElement("div");
  o.id = "mvu-core-studio-shadow-host", o.setAttribute("data-mvu-shadow-host", "true"), a.appendChild(o);
  const s = o.attachShadow({ mode: "open" }), c = document.createElement("style");
  c.textContent = yC, s.appendChild(c);
  const f = document.createElement("div");
  f.setAttribute("data-mvu-root", "true"), s.appendChild(f);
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
  const v = ky.createRoot(f), p = () => {
    v.render(
      /* @__PURE__ */ A.jsx(
        xC,
        {
          ...g,
          registerController: (b) => {
            m = b;
          }
        }
      )
    );
  };
  p();
  let y = !1;
  return {
    hostElement: o,
    shadowRoot: s,
    setExpanded(b) {
      y || m.setExpanded(b);
    },
    update(b) {
      y || (g = { ...g, ...b }, p());
    },
    dispose() {
      y || (y = !0, m.clearMarkdownCache(), o.removeEventListener("keydown", d, !1), o.removeEventListener("keyup", d, !1), o.removeEventListener("keypress", d, !1), v.unmount(), o.remove());
    }
  };
}
const EC = "neutral-card-stage-v1";
function _C(a) {
  const i = a.tags && a.tags.length > 0 ? `[${a.tags.join("/")}]` : `[${a.type}]`, o = a.actors.length > 0 ? a.actors.join(",") : "scene", s = Object.entries(a.deltas).map(([c, f]) => `${c}=${String(f)}`).join(" ");
  return `${i} ${o}${s ? ` (${s})` : ""}`;
}
function Dy(a = 12) {
  const i = Math.max(1, a);
  let o = null;
  const s = [];
  let c = 0;
  return {
    id: EC,
    name: "Neutral Card Stage (V1)",
    socketVersion: xx,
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
        c++, s.push({
          seq: c,
          worldId: d.worldId,
          cue: m,
          headline: _C(m)
        });
      s.length > i && s.splice(0, s.length - i);
    },
    reset() {
      o = null, s.length = 0;
    },
    dispose() {
      o = null, s.length = 0;
    },
    getLatestFrame: () => o,
    getCueLog: () => [...s]
  };
}
function CC(a = Dy()) {
  const i = /* @__PURE__ */ new Map();
  i.set(a.id, a);
  let o = a.id;
  const s = () => i.get(o) ?? a;
  return {
    register(c) {
      i.set(c.id, c);
    },
    setActive(c) {
      return i.has(c) ? (o = c, !0) : !1;
    },
    getActive: s,
    listIds() {
      return [...i.keys()];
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
      for (const f of i.values())
        try {
          (c = f.dispose) == null || c.call(f);
        } catch {
        }
      i.clear();
    }
  };
}
const AC = {
  subApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1,
  theme: "default"
}, Oy = /* @__PURE__ */ new WeakMap();
function Cv() {
  if (typeof globalThis.AbortController != "function")
    return od();
  const a = new globalThis.AbortController(), i = /* @__PURE__ */ new Map(), o = {
    get aborted() {
      return a.signal.aborted;
    },
    get reason() {
      return a.signal.reason;
    },
    addEventListener(s, c) {
      const f = () => c();
      i.set(c, f), a.signal.addEventListener("abort", f, { once: !0 });
    },
    removeEventListener(s, c) {
      const f = i.get(c);
      f && (a.signal.removeEventListener("abort", f), i.delete(c));
    }
  };
  return Oy.set(o, a.signal), {
    signal: o,
    abort(s) {
      a.abort(s);
    }
  };
}
function TC(a) {
  return Oy.get(a);
}
function Gt(a) {
  return typeof a != "object" || a === null || Array.isArray(a) ? null : Object.prototype.toString.call(a) === "[object Object]" ? a : null;
}
function wl(a, i) {
  if (!a) return;
  const o = a[i];
  return typeof o == "string" && o.trim().length > 0 ? o.trim() : void 0;
}
function wy(a) {
  const i = Gt(a.extensionSettings), o = Gt(i == null ? void 0 : i[Fs]);
  if (!o) return AC;
  const s = typeof o.subApiProfileId == "string" ? o.subApiProfileId.trim() : "", c = !!o.externalKeyboardEnterSend, f = Jo(typeof o.theme == "string" ? o.theme : void 0), d = Gt(o.expandedByCharacter), m = {};
  if (d)
    for (const [g, v] of Object.entries(d))
      typeof v == "boolean" && (m[g] = v);
  return {
    subApiProfileId: s,
    expandedByCharacter: m,
    externalKeyboardEnterSend: c,
    theme: f
  };
}
function NC(a, i) {
  const o = wy(a), s = {
    subApiProfileId: i.subApiProfileId ?? o.subApiProfileId,
    expandedByCharacter: i.expandedByCharacter ?? o.expandedByCharacter,
    externalKeyboardEnterSend: i.externalKeyboardEnterSend ?? o.externalKeyboardEnterSend,
    theme: i.theme !== void 0 ? Jo(i.theme) : o.theme
  }, c = Gt(a.extensionSettings);
  return c && (c[Fs] = {
    subApiProfileId: s.subApiProfileId,
    expandedByCharacter: { ...s.expandedByCharacter },
    externalKeyboardEnterSend: s.externalKeyboardEnterSend,
    theme: s.theme
  }), typeof a.saveSettingsDebounced == "function" && a.saveSettingsDebounced(), s;
}
function Av(a) {
  const i = Gt(a.extensionSettings), o = Gt(i == null ? void 0 : i.connectionManager), s = o == null ? void 0 : o.profiles;
  if (!Array.isArray(s))
    return [];
  const c = /* @__PURE__ */ new Set(), f = [];
  for (const d of s) {
    const m = Gt(d), g = wl(m, "id");
    if (!g || c.has(g)) continue;
    c.add(g);
    const v = wl(m, "name") ?? g, p = wl(m, "model");
    f.push({
      id: g,
      label: p ? `${v} (${p})` : v
    });
  }
  return f;
}
function Kf(a) {
  return typeof a.characterId == "number" || typeof a.characterId == "string" ? String(a.characterId) : "default";
}
function Zf(a, i, o) {
  let s = i;
  if (s === void 0 && Array.isArray(a.characters) && a.characterId !== void 0) {
    const d = typeof a.characterId == "number" ? a.characterId : Number.parseInt(a.characterId, 10);
    Number.isInteger(d) && d >= 0 && d < a.characters.length && (s = a.characters[d]);
  }
  const c = s !== void 0 ? v1(s) : null, f = o !== void 0 ? y1(o) : null;
  return b1({
    ...c && c.ok ? { card: c.data } : {},
    ...f && f.ok ? { worldbook: f.data } : {}
  });
}
function MC(a, i) {
  const o = wl(a, "mvu_state_payload");
  return o ? i.decode(o) : null;
}
function kC(a, i, o) {
  const s = [], c = [], f = [], d = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < a.length; g++) {
    const v = a[g];
    if (!v) continue;
    const p = v.is_system ? "system" : v.is_user ? "user" : "assistant", y = typeof v.send_date == "string" ? v.send_date : "", b = typeof v.mes == "string" ? v.mes : "", S = Gt(v.extra);
    let M = wl(S, "mvu_turn_uid");
    if (!M && Array.isArray(v.swipe_info))
      for (const ee of v.swipe_info) {
        const se = Gt(ee == null ? void 0 : ee.extra), ae = wl(se, "mvu_turn_uid");
        if (ae) {
          M = ae;
          break;
        }
      }
    if (M || (M = Go("turn", `${o}|${g}|${y}`)), p !== "assistant") {
      const ee = {
        turnUid: M,
        role: p,
        status: "idle",
        content: b,
        state: null,
        sendDate: y
      };
      s.push(ee), d.set(M, g), f.push({
        id: `${M}-${g}`,
        role: p,
        text: b,
        turnUid: M
      });
      continue;
    }
    const E = Array.isArray(v.swipes) && v.swipes.length > 0 ? v.swipes : [b], $ = typeof v.swipe_id == "number" && v.swipe_id >= 0 && v.swipe_id < E.length ? v.swipe_id : 0, W = /* @__PURE__ */ new Set(), C = [], _ = [];
    for (let ee = 0; ee < E.length; ee++) {
      const se = E[ee] ?? "", ae = Array.isArray(v.swipe_info) ? v.swipe_info[ee] : void 0, J = Gt(ae == null ? void 0 : ae.extra) ?? (ee === $ ? S : null), ie = typeof (ae == null ? void 0 : ae.send_date) == "string" && ae.send_date.length > 0 ? ae.send_date : y;
      let Q = wl(J, "mvu_swipe_uid") ?? "", X = !1;
      (!Q || W.has(Q)) && (Q && W.has(Q) && (X = !0, m.push(g)), Q = Go(
        "swipe",
        `${M}|${ee}|${ie}|${yn(se)}`
      )), W.add(Q);
      let P = X ? null : MC(J, i);
      const fe = yn(se);
      let Y = "idle";
      P ? P.meta.contentFingerprint !== fe ? Y = "stale" : Y = P.meta.status : X && (Y = "syncing_state", P = null), C.push({
        swipeUid: Q,
        mirroredTurnUid: M,
        sendDate: ie,
        content: se,
        contentFingerprint: fe,
        status: Y,
        state: P
      }), _.push({
        swipeIndex: ee,
        sendDate: ie,
        content: se,
        existingEnvelope: P
      });
    }
    const U = C[$] ?? C[0], w = U ? U.content : b, q = U ? U.state : null, L = U ? U.status : "idle", k = U ? U.swipeUid : `${M}_s0`, te = {
      turnUid: M,
      role: "assistant",
      status: L,
      content: w,
      state: q,
      activeSwipeUid: k,
      sendDate: (U == null ? void 0 : U.sendDate) ?? y,
      swipes: C
    };
    s.push(te), d.set(M, g), c.push({
      messageIndex: g,
      role: "assistant",
      sendDate: (U == null ? void 0 : U.sendDate) ?? y,
      content: w,
      activeSwipeIndex: $,
      swipes: _,
      existingEnvelope: q
    }), f.push({
      id: `${M}-${k}`,
      role: "assistant",
      text: w,
      turnUid: M,
      status: L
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
function Tv(a, i, o) {
  var p;
  let s, c = 0;
  if (i.state) {
    const y = o.encode(i.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    s = y.payload, c = y.byteLength;
  }
  const f = i.activeSwipeUid ?? `${i.turnUid}_s0`, d = Mx(i.turnUid, f, s);
  Gt(a.extra) || (a.extra = {});
  const m = Gt(a.extra);
  m && (m.mvu_turn_uid = d.mvu_turn_uid, m.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? m.mvu_state_payload = d.mvu_state_payload : delete m.mvu_state_payload);
  const g = Array.isArray(a.swipes) ? a.swipes.length : 0, v = typeof a.swipe_id == "number" && a.swipe_id >= 0 ? a.swipe_id : 0;
  if (g > 0 || Array.isArray(a.swipe_info)) {
    const y = Math.max(g, ((p = a.swipe_info) == null ? void 0 : p.length) ?? 0, v + 1);
    Array.isArray(a.swipe_info) || (a.swipe_info = []);
    for (let b = 0; b < y; b++) {
      a.swipe_info[b] || (a.swipe_info[b] = {});
      const S = a.swipe_info[b];
      if (!S) continue;
      Gt(S.extra) || (S.extra = {});
      const M = Gt(S.extra);
      M && (M.mvu_turn_uid = i.turnUid, b === v && (M.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? M.mvu_state_payload = d.mvu_state_payload : delete M.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: c };
}
function DC(a) {
  if (typeof a == "string") return a;
  const i = Gt(a);
  if (!i) return "";
  if (typeof i.content == "string") return i.content;
  if (typeof i.text == "string") return i.text;
  if (Array.isArray(i.choices) && i.choices.length > 0) {
    const o = Gt(i.choices[0]), s = Gt(o == null ? void 0 : o.message);
    if (typeof (s == null ? void 0 : s.content) == "string") return s.content;
    if (typeof (o == null ? void 0 : o.text) == "string") return o.text;
  }
  return "";
}
function OC(a) {
  return async (i) => {
    if (i.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const o = a.getFreshContext(), c = a.getSettings().subApiProfileId;
    if (c.length > 0 && o.ConnectionManagerRequestService && typeof o.ConnectionManagerRequestService.sendRequest == "function") {
      const d = TC(i.signal), m = {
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
        rawText: DC(g),
        channel: "connection_manager"
      };
    }
    const f = o.generateQuietPrompt;
    if (typeof f == "function") {
      const d = await a.runWithQuietReentrancyGuard(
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
const wC = `
:host { display: block; margin-top: 8px; font-family: system-ui, -apple-system, sans-serif; }
.mvu-floor-cards { display: flex; flex-direction: column; gap: 8px; }
.mvu-fight-card, .mvu-char-card, .mvu-time-card, .mvu-director-card {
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
function RC(a) {
  return B_(a).filter((i) => i.kind !== "markdown");
}
function jC(a) {
  return ct.createElement(
    "div",
    { className: "mvu-floor-cards", "data-mvu-theme": a.theme },
    a.segments.map((i, o) => i.kind === "fight" ? ct.createElement(I_, { key: `f-${o}`, data: i.parsed }) : i.kind === "character" ? ct.createElement(V_, { key: `c-${o}`, data: i.parsed, raw: i.raw }) : i.kind === "time" ? ct.createElement(G_, { key: `t-${o}`, data: i.parsed }) : i.kind === "director_notes" ? ct.createElement(Y_, { key: `d-${o}`, data: i.parsed }) : null)
  );
}
function zC(a = () => typeof document < "u" ? document.getElementById("chat") : null) {
  const i = /* @__PURE__ */ new Map(), o = (f) => {
    const d = i.get(f);
    d && (d.root.unmount(), d.hostEl.remove(), i.delete(f));
  };
  return { syncFloors: (f, d = "default") => {
    const m = a();
    if (!m) return 0;
    const g = /* @__PURE__ */ new Set();
    let v = 0;
    const p = Jo(d);
    for (const y of f) {
      const b = RC(y.content);
      if (b.length === 0) {
        o(y.messageIndex);
        continue;
      }
      const S = m.querySelector(`.mes[mesid="${y.messageIndex}"]`);
      if (!S)
        continue;
      g.add(y.messageIndex);
      const M = `${p}:${yn(y.content)}`, E = i.get(y.messageIndex);
      if (E && E.fingerprint === M && E.hostEl.isConnected) {
        v++;
        continue;
      }
      E && o(y.messageIndex);
      const $ = document.createElement("div");
      $.setAttribute("data-mvu-floor-card-host", String(y.messageIndex));
      const W = $.attachShadow({ mode: "open" }), C = document.createElement("style");
      C.textContent = wC, W.appendChild(C);
      const _ = document.createElement("div");
      W.appendChild(_);
      const U = S.querySelector(".mes_text");
      U && U.parentNode ? U.parentNode.insertBefore($, U.nextSibling) : S.appendChild($);
      const w = ky.createRoot(_);
      w.render(ct.createElement(jC, { segments: b, theme: p })), i.set(y.messageIndex, { hostEl: $, root: w, fingerprint: M }), v++;
    }
    for (const y of [...i.keys()])
      g.has(y) || o(y);
    return v;
  }, dispose: () => {
    for (const f of [...i.keys()])
      o(f);
  } };
}
function $C(a, i) {
  const o = (a || "Char").trim().replace(/[^\p{L}\p{N}_-]+/gu, "_").slice(0, 24) || "Char", s = yn(i || "default-chat").slice(0, 8);
  return `MVU_${o}_${s}`;
}
function UC() {
  if (typeof globalThis > "u") return null;
  const a = globalThis, i = typeof a.getWorldbook == "function" ? a.getWorldbook : void 0, o = typeof a.createWorldbook == "function" ? a.createWorldbook : void 0, s = typeof a.replaceWorldbook == "function" ? a.replaceWorldbook : void 0, c = typeof a.updateWorldbookWith == "function" ? a.updateWorldbookWith : void 0, f = typeof a.getChatWorldbookName == "function" ? a.getChatWorldbookName : void 0, d = typeof a.rebindChatWorldbook == "function" ? a.rebindChatWorldbook : void 0;
  return !i && !c && !s ? null : {
    ...i ? { getWorldbook: i } : {},
    ...o ? { createWorldbook: o } : {},
    ...s ? { replaceWorldbook: s } : {},
    ...c ? { updateWorldbookWith: c } : {},
    ...f ? { getChatWorldbookName: f } : {},
    ...d ? { rebindChatWorldbook: d } : {}
  };
}
function LC(a, i) {
  var s;
  const o = [];
  for (const c of a) {
    const f = c.name.trim();
    if (!f) continue;
    const d = `[LOC_DOSSIER // ${f}]`, m = `${d}
${((s = c.summary) == null ? void 0 : s.trim()) || "已探索地标"}${c.danger === "danger" ? " [曾发生交锋]" : ""}`;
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
      ...(c.keywords ?? []).map((v) => v.trim()).filter((v) => v.length > 0 && v !== f)
    ], g = c.chronicle && c.chronicle.length > 0 ? `
【近期经历】
${c.chronicle.map((v) => `- [${v.time || "近期"}] ${v.text}`).join(`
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
function Nv(a) {
  return (a.name ?? a.comment ?? "").trim();
}
function Mv(a, i) {
  const o = [...a];
  for (const s of i) {
    const c = Nv(s), f = o.findIndex((d) => Nv(d) === c);
    f >= 0 ? o[f] = { ...o[f], ...s } : o.push(s);
  }
  return o;
}
async function BC(a) {
  var d, m;
  const { api: i } = a, o = $C(a.characterName, a.chatId), s = LC(a.locations, a.characters);
  if (s.length === 0)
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
      i.updateWorldbookWith(o, (g) => Mv(g, s))
    ), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: s.length };
  if (i.getWorldbook && i.replaceWorldbook) {
    let g = [];
    try {
      g = await Promise.resolve(i.getWorldbook(o));
    } catch {
      g = [];
    }
    const v = Mv(g, s);
    return await Promise.resolve(i.replaceWorldbook(o, v)), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: s.length };
  }
  return {
    ok: !1,
    bookName: o,
    forkedFrom: c,
    upsertedCount: 0,
    reason: "No SillyTavern worldbook write API available"
  };
}
const HC = /\[InitVar\]([\s\S]*?)(?:\[\/InitVar\]|$)/i;
function qC(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function QC(a) {
  if (!a) return null;
  const i = HC.exec(a);
  if (!i || !i[1]) return null;
  const o = i[1].trim(), s = o.indexOf("{"), c = o.lastIndexOf("}");
  if (s < 0 || c <= s) return null;
  try {
    const f = JSON.parse(o.slice(s, c + 1));
    if (qC(f))
      return f;
  } catch {
    return null;
  }
  return null;
}
function IC(a) {
  return a === "swipe" || a === "regenerate" || a === "continue" || a === "impersonate" ? a : "normal";
}
function VC(a) {
  return a.eventTypes ?? a.event_types ?? {};
}
function GC() {
  return {
    now: () => Date.now(),
    setTimeout: (a, i) => globalThis.setTimeout(a, i),
    clearTimeout: (a) => {
      typeof a == "number" && globalThis.clearTimeout(a);
    }
  };
}
function qs(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 ? a : typeof a == "string" && /^\d+$/.test(a) ? Number.parseInt(a, 10) : null;
}
function YC(a, i) {
  var sr;
  const o = typeof a == "function" ? a : () => a, s = i && typeof i == "object" && "nodeType" in i ? { mountTarget: i } : i ?? {}, c = Fs, f = s.scheduler ?? GC(), d = Ws(), m = o();
  let g = Zf(m);
  const v = wv({
    createAbortController: Cv
  }), p = a1({
    world: g,
    codec: d,
    tokenManager: v
  }), y = Gv(), b = fC(), S = CC(Dy()), M = J_(), E = /* @__PURE__ */ new Map(), $ = [];
  let W = 0, C = !1, _ = [], U = /* @__PURE__ */ new Map(), w = [], q = [], L = !1, k = "idle", te = `WAL 就绪 (${b.getBackend()})`;
  const ee = async (V) => {
    W++;
    try {
      return await V();
    } finally {
      W--;
    }
  }, se = () => wy(o()), ae = (V) => NC(o(), V), J = OC({
    getFreshContext: o,
    getSettings: se,
    runWithQuietReentrancyGuard: ee
  }), ie = W1({
    scheduler: f,
    createAbortController: Cv,
    requestSubApi: J,
    debounceMs: s.debounceMs ?? Js,
    ...s.timeoutMs !== void 0 ? { timeoutMs: s.timeoutMs } : {},
    ...s.maxRetries !== void 0 ? { maxRetries: s.maxRetries } : {},
    diagnostics: y,
    validateToken: (V) => v.validate(V)
  }), ue = (V) => {
    const Z = o();
    typeof Z.setExtensionPrompt == "function" && Z.setExtensionPrompt(c, V, 1, 0);
  }, Q = (V) => {
    if (p.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const Z = p.formatSummaries(V), le = Object.values(Z).filter((Se) => Se.length > 0);
    return le.length > 0 ? le.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, X = () => {
    const V = Bo(_, "normal", _.length);
    return V.ancestorState ? {
      envelope: V.ancestorState,
      baseTurnUid: V.ancestorState.meta.turnUid,
      baseSwipeUid: V.ancestorState.meta.swipeUid
    } : {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  }, P = () => {
    const V = Bo(_, "normal", _.length);
    return Q(V.ancestorState);
  }, fe = () => {
    const V = Bo(_, "normal", _.length);
    return p.formatSummaries(V.ancestorState);
  }, Y = () => Object.values(p.getCircuitStates()), de = () => {
    const V = p.getRealmManager();
    return p.listPluginIds().map((Z) => {
      const le = p.getPluginManifest(Z);
      return {
        pluginId: Z,
        displayName: (le == null ? void 0 : le.displayName) ?? Z,
        ...(le == null ? void 0 : le.description) !== void 0 ? { description: le.description } : {},
        scope: (le == null ? void 0 : le.scope) ?? "global",
        criticality: (le == null ? void 0 : le.criticality) ?? "critical",
        extractionMode: (le == null ? void 0 : le.extractionMode) ?? "subapi",
        toggleable: (le == null ? void 0 : le.toggleable) ?? !0,
        enabled: V.isModuleEnabledFlag(Z)
      };
    });
  }, he = () => {
    const V = X();
    return p.buildDeclarativePanels(V.envelope);
  }, be = (V, Z, le) => {
    const Se = X(), Oe = p.dispatchAction({
      pluginId: V,
      actionType: Z,
      ...le !== void 0 ? { params: le } : {},
      baseEnvelope: Se.envelope,
      baseTurnUid: Se.baseTurnUid,
      baseSwipeUid: Se.baseSwipeUid,
      nowMs: f.now(),
      persistToStagedDraft: !0
    });
    return Oe.ok && Te(), Oe;
  }, T = (V) => W_({
    pluginId: V.pluginId,
    slot: V.slot,
    getSnapshot: () => {
      var le;
      const Z = p.getStagedDraftManager().getDraft();
      return Z ? Z.draftNamespaces : ((le = X().envelope) == null ? void 0 : le.namespaces) ?? {};
    },
    dispatchAction: (Z, le, Se) => {
      const Oe = be(Z, le, Se);
      return Oe.ok ? { ok: !0 } : { ok: !1, reason: Oe.reason ?? Oe.failureCode ?? "DISPATCH_FAILED" };
    }
  }), H = (V = "normal", Z) => {
    var Be, mt;
    const le = Ox(_, V, _.length), Se = p.getStagedDraftManager().getDraft() !== null;
    if (le.clearPrompt && !Se || p.getActivePluginIds().length === 0)
      return null;
    const Oe = ((Be = le.ancestorState) == null ? void 0 : Be.meta.turnUid) ?? "turn_0", Ge = ((mt = le.ancestorState) == null ? void 0 : mt.meta.swipeUid) ?? "swipe_turn_0_0", Re = _.slice(-6).map((kn) => ({
      role: kn.role,
      content: kn.content
    }));
    return p.assembleContext({
      baseEnvelope: le.ancestorState,
      turnUid: Oe,
      swipeUid: Ge,
      recentMessages: Re,
      ...Z !== void 0 ? { queryText: Z } : {},
      includeDicePool: !0
    });
  };
  let ne = null;
  const re = zC();
  let O = "idle", me = "idle", pe = null, oe = null, ve = null, Ae = null, st = "", yt = null, it;
  const Xe = () => {
    var Z;
    const V = p.getStagedDraftManager().getDraft();
    return V ? V.draftNamespaces : ((Z = X().envelope) == null ? void 0 : Z.namespaces) ?? null;
  }, Me = (V, Z) => {
    const le = UC();
    if (!le) return;
    const Se = Z.namespaces.atlas;
    if (typeof Se != "object" || Se === null || Array.isArray(Se)) return;
    const Oe = Se, Ge = Oe.nodes, Re = Oe.roster, Be = [];
    if (typeof Ge == "object" && Ge !== null && !Array.isArray(Ge)) {
      for (const gt of Object.values(Ge))
        if (typeof gt == "object" && gt !== null && typeof gt.name == "string") {
          const ht = gt;
          Be.push({
            name: String(ht.name),
            ...typeof ht.summary == "string" ? { summary: ht.summary } : {},
            ...typeof ht.danger == "string" ? { danger: ht.danger } : {}
          });
        }
    }
    const mt = [];
    if (typeof Re == "object" && Re !== null && !Array.isArray(Re)) {
      for (const gt of Object.values(Re))
        if (typeof gt == "object" && gt !== null && typeof gt.name == "string") {
          const ht = gt;
          mt.push({
            name: String(ht.name),
            dossier: typeof ht.dossier == "string" ? ht.dossier : "",
            ...Array.isArray(ht.keywords) ? { keywords: ht.keywords.filter((Li) => typeof Li == "string") } : {}
          });
        }
    }
    if (Be.length === 0 && mt.length === 0) return;
    const kn = g.characterId || Kf(o());
    BC({
      api: le,
      characterName: kn,
      chatId: V,
      locations: Be,
      characters: mt
    }).then((gt) => {
      gt.ok && (yt = `已同步 ${gt.bookName}（+${gt.upsertedCount} 条绿灯条目${gt.forkedFrom ? ` · 分叉自 ${gt.forkedFrom}` : ""}）`, ne == null || ne.update({ worldbookStatus: yt }));
    });
  }, Nt = () => {
    if (!Ae) return;
    const V = [..._].reverse().find((le) => le.role === "assistant" && le.content.trim().length > 0);
    if (!V) return;
    const Z = `${V.turnUid}:${V.activeSwipeUid ?? ""}:${yn(V.content)}`;
    Z !== st && (st = Z, Ae(V.content));
  }, Te = () => {
    var Oe;
    const V = P(), Z = se(), le = Av(o());
    S.dispatchFrame({
      world: g,
      summary: V,
      cues: q,
      budgetWarning: L,
      walNotice: te
    }), Nt();
    const Se = [];
    for (const Ge of _) {
      if (Ge.role !== "assistant") continue;
      const Re = U.get(Ge.turnUid);
      Re !== void 0 && Se.push({ messageIndex: Re, content: Ge.content });
    }
    re.syncFloors(Se, Z.theme), ne == null || ne.update({
      messages: [...w],
      stageSummary: V,
      stageCues: q,
      budgetWarning: L,
      syncStatus: k,
      pluginSummaries: fe(),
      circuitStates: Y(),
      diagnostics: y.list(),
      walNotice: te,
      stateSnapshot: Xe(),
      worldbookStatus: yt,
      theme: Z.theme,
      subApiProfiles: le,
      subApiProfileId: Z.subApiProfileId,
      hd2dStageStatus: O,
      studioPaintStatus: me,
      visualNotice: pe,
      enableStructuredCards: !0,
      declarativePanels: he(),
      customViews: M.listAll(),
      createCustomViewBridge: T,
      modules: de(),
      realms: p.getRealmManager().listRealms(),
      activeRealmId: ((Oe = p.getActiveRealm()) == null ? void 0 : Oe.realmId) ?? null,
      stagedDraft: p.getStagedDraftManager().getDraft()
    });
  }, bt = () => {
    w = _.map((V, Z) => ({
      id: `${V.turnUid}-${V.activeSwipeUid ?? Z}`,
      role: V.role,
      text: V.content,
      turnUid: V.turnUid,
      ...V.role === "assistant" ? { status: V.status } : {}
    }));
  }, Yt = () => {
    const V = o(), Z = V.chatId ?? "default-chat", le = Array.isArray(V.chat) ? V.chat : [], Se = kC(le, d, Z);
    return _ = [...Se.floors], U = new Map(Se.floorIndexToMessageIndex), w = [...Se.shellMessages], { chatId: Z, hostSnapshots: Se.hostSnapshots };
  }, qn = async () => {
    const V = o();
    typeof V.saveChat == "function" ? await V.saveChat() : typeof V.saveChatConditional == "function" && await V.saveChatConditional();
  }, Rt = (V) => {
    p.registerPlugin(V), E.set(V.id, {
      id: V.id,
      extractionSpec: V.extractionSpec
    }), Te();
  }, Aa = (V) => {
    const Z = p.unregisterPlugin(V);
    return E.delete(V), Z && Te(), Z;
  }, Ee = (V) => {
    M.register(V), Te();
  };
  s.registerDefaultPlugin !== !1 && Rt(rS()), s.registerV2DefaultPack === !0 && (Rt(RS()), Rt(lE()), Rt(TE()), Rt(KE()), Rt(d_()), Ee(__()));
  const qe = async (V, Z = {}) => {
    if (C) return null;
    const le = o(), Oe = (Array.isArray(le.chat) ? le.chat : [])[V];
    if (!Oe || Oe.is_user || Oe.is_system)
      return null;
    const Ge = Yt(), Re = _.findIndex((Pe) => U.get(Pe.turnUid) === V);
    if (Re < 0) return null;
    const Be = _[Re];
    if (!Be || Be.role !== "assistant") return null;
    const mt = Be.activeSwipeUid ?? `${Be.turnUid}_s0`, kn = Bo(_, "regenerate", Re), gt = Q(kn.ancestorState);
    _[Re] = ws(Be, mt, "syncing_state", null), k = "syncing_state", bt(), Te();
    const ht = v.issueToken({
      floorTurnUid: Be.turnUid,
      swipeUid: mt
    }), Li = new Set(p.getSubApiExtractablePluginIds()), ur = [...E.values()].filter((Pe) => Li.has(Pe.id)), Bi = {
      ancestorSummary: gt,
      latestStory: Be.content,
      plugins: ur,
      token: ht
    }, Vn = Z.debounced ? await ie.scheduleDebounced(Bi) : await ie.executeNow(Bi);
    if (C || !v.validate(ht).valid)
      return {
        turnUid: Be.turnUid,
        swipeUid: mt,
        status: "stale",
        summary: P(),
        cues: q,
        budgetWarning: L,
        subApiResult: Vn
      };
    if (!Vn.ok) {
      const Pe = Vn.floorStatusSuggestion, xt = _[Re];
      return xt && (_[Re] = ws(xt, mt, Pe, null)), k = Pe, bt(), Te(), {
        turnUid: Be.turnUid,
        swipeUid: mt,
        status: Pe,
        summary: P(),
        cues: q,
        budgetWarning: L,
        subApiResult: Vn
      };
    }
    const tn = p.commitTurn({
      turnUid: Be.turnUid,
      swipeUid: mt,
      content: Be.content,
      updatedAtMs: f.now(),
      ancestorState: kn.ancestorState,
      rawDeltas: Vn.deltas,
      token: ht
    });
    if (tn.status !== "committed" || !tn.envelope) {
      const Pe = tn.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", xt = _[Re];
      return xt && (_[Re] = ws(xt, mt, Pe, null)), k = Pe, bt(), Te(), {
        turnUid: Be.turnUid,
        swipeUid: mt,
        status: Pe,
        summary: P(),
        cues: q,
        budgetWarning: L,
        subApiResult: Vn
      };
    }
    const Na = ws(
      _[Re] ?? Be,
      mt,
      "committed",
      tn.envelope
    );
    _[Re] = Na, q = tn.stageCues, L = tn.budgetWarning, k = "committed";
    const Hi = o(), qi = Array.isArray(Hi.chat) ? Hi.chat[V] : void 0;
    qi && Tv(qi, Na, d).ok && await qn();
    const Dn = l1(
      Ge.chatId,
      Na.sendDate ?? new Date(f.now()).toISOString(),
      Na.content,
      tn.envelope,
      f.now()
    );
    return await b.append(Dn), te = `WAL 已写入 (${b.getBackend()})`, Me(Ge.chatId, tn.envelope), bt(), Te(), {
      turnUid: Be.turnUid,
      swipeUid: mt,
      status: "committed",
      summary: P(),
      cues: tn.stageCues,
      budgetWarning: tn.budgetWarning,
      subApiResult: Vn
    };
  }, ot = async (V) => {
    const Z = U.get(V);
    return Z === void 0 ? null : qe(Z, { debounced: !1 });
  }, Xt = async (V, Z) => {
    const le = await b.recoverForChat(V, Z);
    if (le.recoveries.length > 0) {
      const Se = o(), Oe = Array.isArray(Se.chat) ? Se.chat : [];
      let Ge = !1;
      for (const Re of le.recoveries) {
        const Be = Oe[Re.messageIndex];
        if (!Be) continue;
        const mt = {
          turnUid: Re.entry.envelope.meta.turnUid,
          content: typeof Be.mes == "string" ? Be.mes : "",
          state: Re.entry.envelope,
          activeSwipeUid: Re.entry.envelope.meta.swipeUid,
          sendDate: Re.entry.sendDate
        };
        Tv(Be, mt, d).ok && (Ge = !0);
      }
      Ge && (await qn(), Yt()), te = `WAL 已补写恢复 ${le.recoveries.length} 条状态`, Te();
    }
    return le;
  }, In = (...V) => {
    const Z = typeof V[0] == "string" ? V[0] : "normal", le = !!V[2], Se = IC(Z), Ge = Dx({
      dryRun: le,
      rawType: Z,
      quietReentrancyDepth: W
    });
    if ($.push({
      timestampMs: Date.now(),
      rawType: Z,
      dryRun: le,
      quietReentrancyDepth: W,
      skippedByGuard: Ge,
      argTypes: V.map((Be) => Be === null ? "null" : typeof Be)
    }), Ge)
      return;
    const Re = H(Se);
    !Re || Re.combinedPrompt.trim().length === 0 ? ue("") : ue(Re.combinedPrompt), Se !== "impersonate" && (k = "streaming", Te());
  }, aa = (...V) => {
    const Z = o(), le = Array.isArray(Z.chat) ? Z.chat : [], Se = qs(V[0]) ?? le.length - 1;
    Se < 0 || Se >= le.length || qe(Se, { debounced: !1 });
  }, tr = (...V) => {
    const Z = o(), le = Array.isArray(Z.chat) ? Z.chat : [], Se = qs(V[0]) ?? le.length - 1;
    if (Se < 0 || Se >= le.length) return;
    Yt();
    const Oe = _.find((Ge) => U.get(Ge.turnUid) === Se);
    if (!(!Oe || Oe.role !== "assistant")) {
      if (Oe.status === "committed" && Oe.state) {
        k = "committed", bt(), Te();
        return;
      }
      qe(Se, { debounced: !0 });
    }
  }, $i = (...V) => {
    const Z = qs(V[0]);
    if (Z !== null && Z < _.length) {
      const le = _[Z];
      le && (_ = [...Rx(_, le.turnUid, f.now()).floors]);
    }
    Yt(), Te();
  }, zl = (...V) => {
    var Oe;
    const Z = qs(V[0]), le = o(), Se = Array.isArray(le.chat) ? le.chat : [];
    if (Z !== null && Z < _.length && Se[Z]) {
      const Ge = _[Z], Re = typeof ((Oe = Se[Z]) == null ? void 0 : Oe.mes) == "string" ? Se[Z].mes : "";
      if (Ge) {
        _ = [...wx(_, Ge.turnUid, Re, f.now()).floors], k = "stale", bt(), Te();
        return;
      }
    }
    Yt(), Te();
  }, $l = (V, Z) => {
    const le = V.trim() || `动态副本-${p.getRealmManager().listRealms().length + 1}`, Oe = {
      realmId: Go(
        "realm",
        `${le}|${f.now()}|${p.getRealmManager().listRealms().length}`
      ),
      name: le,
      kind: "realm",
      createdAtMs: f.now(),
      ...Z !== void 0 ? { rulesPrompt: Z } : {}
    }, Ge = p.enterRealm(Oe);
    return Te(), Ge;
  }, Ul = () => {
    ue(""), v.advanceChatEpoch("chat_changed"), ie.cancelPending(), p.getStagedDraftManager().discard(), p.exitRealm();
    const V = o();
    g = Zf(V), S.resetActive(), q = [], L = !1, k = "idle";
    const { chatId: Z, hostSnapshots: le } = Yt();
    te = `切聊已清空注入 (${b.getBackend()})`, Te(), le.length > 0 && Xt(Z, le);
  }, nr = () => oe || (O = "loading", pe = "正在按需加载 HD-2D 像素剧场…", Te(), oe = (async () => {
    try {
      const V = await import("./src-BqDxjuK2.js"), Z = V.createHd2dStageRenderer(
        it ? { worldAdapters: it } : {}
      );
      it = Z.suite.worldAdapters, Ae = (Se) => Z.enqueueFromText(Se), st = "";
      const le = V.createHd2dStageCustomView({
        controller: Z
      });
      return S.register(Z), S.setActive(Z.id), O = "ready", pe = "HD-2D 像素剧场已按需就绪", Ee(le), Z.id;
    } catch (V) {
      throw oe = null, O = "error", pe = `HD-2D 剧场加载失败：${V instanceof Error ? V.message : String(V)}`, Te(), V;
    }
  })(), oe), ar = () => ve || (me = "loading", pe = "正在按需加载 1D 像素工坊…", Te(), ve = (async () => {
    try {
      const Z = (await import("./src-OqQVOLUl.js")).createStudioPaintCustomView(
        it ? { worldAdapters: it } : {}
      );
      return me = "ready", pe = "1D 像素工坊已就绪（请切至「视图」标签页打开）", Ee(Z), Z.id;
    } catch (V) {
      throw ve = null, me = "error", pe = `1D 像素工坊加载失败：${V instanceof Error ? V.message : String(V)}`, Te(), V;
    }
  })(), ve), jt = se(), uu = Kf(m), lr = jt.expandedByCharacter[uu] ?? !1;
  s.mountTarget && (ne = SC(s.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V2)",
    initialExpanded: lr,
    messages: w,
    stageSummary: P(),
    stageCues: q,
    pluginSummaries: fe(),
    circuitStates: Y(),
    diagnostics: y.list(),
    syncStatus: k,
    walNotice: te,
    theme: jt.theme,
    onThemeChange: (V) => {
      ae({ theme: V }), Te();
    },
    subApiProfiles: Av(m),
    subApiProfileId: jt.subApiProfileId,
    onSelectSubApiProfile: (V) => {
      ae({ subApiProfileId: V.trim() }), Te();
    },
    hd2dStageStatus: O,
    studioPaintStatus: me,
    visualNotice: pe,
    onLoadHd2dStage: () => {
      nr();
    },
    onLoadStudioPaint: () => {
      ar();
    },
    enableStructuredCards: !0,
    declarativePanels: he(),
    customViews: M.listAll(),
    createCustomViewBridge: T,
    modules: de(),
    realms: p.getRealmManager().listRealms(),
    activeRealmId: ((sr = p.getActiveRealm()) == null ? void 0 : sr.realmId) ?? null,
    stagedDraft: p.getStagedDraftManager().getDraft(),
    onSend: (V) => {
      const Z = o(), le = typeof document < "u" ? document.getElementById("send_textarea") : null;
      le instanceof HTMLTextAreaElement && (le.value = V, le.dispatchEvent(new Event("input", { bubbles: !0 })));
      const Se = typeof document < "u" ? document.getElementById("send_but") : null;
      Se instanceof HTMLElement ? Se.click() : typeof Z.generate == "function" && Z.generate("normal");
    },
    onSwipe: () => {
      var Z;
      const V = o();
      typeof ((Z = V.swipe) == null ? void 0 : Z.right) == "function" ? V.swipe.right() : typeof V.generate == "function" && V.generate("swipe");
    },
    onRetryFailed: (V) => {
      if (V) {
        ot(V);
        return;
      }
      const Z = [..._].reverse().find((le) => le.role === "assistant" && (le.status === "sync_failed" || le.status === "stale"));
      Z && ot(Z.turnUid);
    },
    onResetCircuit: (V) => {
      p.resetPluginCircuit(V), Te();
    },
    onClearDiagnostics: () => {
      y.clear(), Te();
    },
    onDispatchAction: (V, Z, le) => {
      be(V, Z, le);
    },
    onToggleModule: (V, Z) => {
      p.setModuleEnabled(V, Z), Te();
    },
    onSwitchRealm: (V) => {
      const Z = p.getRealmManager().listRealms().find((le) => le.realmId === V);
      Z ? p.enterRealm(Z) : p.exitRealm(), Te();
    },
    onCreateRealm: (V) => {
      $l(V);
    },
    onDiscardStagedDraft: () => {
      p.getStagedDraftManager().discard(), Te();
    },
    onExpandChange: (V) => {
      const Z = o(), le = Kf(Z), Se = se();
      ae({
        expandedByCharacter: {
          ...Se.expandedByCharacter,
          [le]: V
        }
      });
    }
  }));
  const la = VC(m), ll = la.GENERATION_STARTED ?? "generation_started", ir = la.MESSAGE_RECEIVED ?? "message_received", Ui = la.MESSAGE_SWIPED ?? "message_swiped", or = la.MESSAGE_DELETED ?? "message_deleted", rr = la.MESSAGE_EDITED ?? "message_edited", Ta = la.CHAT_CHANGED ?? "chat_id_changed", nt = m.eventSource;
  nt && (nt.on(ll, In), nt.on(ir, aa), nt.on(Ui, tr), nt.on(or, $i), nt.on(rr, zl), nt.on(Ta, Ul));
  const bn = Yt();
  return Te(), bn.hostSnapshots.length > 0 && Xt(bn.chatId, bn.hostSnapshots), {
    promptKey: c,
    walStore: b,
    stageRendererRegistry: S,
    customViewRegistry: M,
    registerPlugin: Rt,
    unregisterPlugin: Aa,
    getRegisteredPluginIds: () => [...E.keys()],
    registerCustomView: Ee,
    registerStageRenderer: (V) => S.register(V),
    setActiveStageRenderer: (V) => S.setActive(V),
    mountLazyStagePack: async (V) => {
      const Z = await V();
      return S.register(Z.stageRenderer), S.setActive(Z.stageRenderer.id), Z.stageView ? Ee(Z.stageView) : Te(), Z.stageRenderer.id;
    },
    mountLazyCustomView: async (V) => {
      const Z = await V();
      return Ee(Z), Z.id;
    },
    loadHd2dStage: nr,
    loadStudioPaint: ar,
    setModuleEnabled: (V, Z) => {
      const le = p.setModuleEnabled(V, Z);
      return le.ok && Te(), le;
    },
    getModuleToggleItems: de,
    enterRealm: (V) => {
      const Z = p.enterRealm(V);
      return Te(), Z;
    },
    createDynamicRealm: $l,
    exitRealm: () => {
      p.exitRealm(), Te();
    },
    listRealms: () => p.getRealmManager().listRealms(),
    getActiveRealm: () => p.getActiveRealm(),
    dispatchAction: be,
    getStagedDraft: () => p.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const V = p.getStagedDraftManager().discard();
      return V && Te(), V;
    },
    buildDeclarativePanels: he,
    assemblePromptContext: H,
    getFloors: () => [..._],
    getActiveSummary: P,
    getCircuitStates: Y,
    getDiagnostics: () => y.list(),
    clearDiagnostics: () => {
      y.clear(), Te();
    },
    getSettings: se,
    updateSettings: ae,
    getWorldDomain: () => g,
    loadWorldDomain: (V, Z) => (g = Zf(o(), V, Z), Te(), g),
    getRecordedGenerations: () => [...$],
    setPromptContext: ue,
    runWithQuietReentrancyGuard: ee,
    syncAssistantFloor: qe,
    retryFailedFloor: ot,
    recoverChatWal: Xt,
    dispose: () => {
      if (!C) {
        if (C = !0, ue(""), v.dispose(), ie.dispose(), p.dispose(), nt) {
          const V = (Z, le) => {
            typeof nt.removeListener == "function" ? nt.removeListener(Z, le) : typeof nt.off == "function" && nt.off(Z, le);
          };
          V(ll, In), V(ir, aa), V(Ui, tr), V(or, $i), V(rr, zl), V(Ta, Ul);
        }
        S.disposeAll(), Ae = null, st = "", re.dispose(), b.dispose(), ne == null || ne.dispose();
      }
    }
  };
}
let Is = null;
function XC() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const a = window.SillyTavern;
  return !a || typeof a.getContext != "function" ? null : (Is && Is.dispose(), Is = YC(
    () => {
      var i, o;
      return ((o = (i = window.SillyTavern) == null ? void 0 : i.getContext) == null ? void 0 : o.call(i)) ?? {};
    },
    { mountTarget: document.body, registerV2DefaultPack: !0 }
  ), Is);
}
if (typeof window < "u" && typeof document < "u") {
  const a = () => {
    XC();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : a();
}
export {
  PC as C,
  AC as D,
  xx as S,
  $C as a,
  XC as b,
  YC as c,
  Cv as d,
  zC as e,
  Zf as f,
  Tv as g,
  kC as h,
  UC as i,
  Av as l,
  QC as p,
  wy as r,
  BC as s,
  NC as w
};

const Oo = "clock.tick";
const sC = 1;
function bp(a, r) {
  const o = r == null ? void 0 : r[a.id], s = (o == null ? void 0 : o.enabled) !== void 0 ? o.enabled : a.defaultEnabled, c = typeof (o == null ? void 0 : o.content) == "string", f = c ? o.content : a.content, d = (o == null ? void 0 : o.enabled) !== void 0 && o.enabled !== a.defaultEnabled || c && o.content !== a.content;
  return { section: a, enabled: s, content: f, isCustomized: d };
}
function Jf() {
  let a = !1, r;
  const o = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return a;
      },
      get reason() {
        return r;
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
      a = !0, r = c;
      const f = [...o];
      o.clear();
      for (const d of f)
        d();
    }
  };
}
function Wa(a) {
  let r = 0;
  for (let o = 0; o < a.length; o++) {
    const s = a.charCodeAt(o);
    if (s <= 127)
      r += 1;
    else if (s <= 2047)
      r += 2;
    else if (s >= 55296 && s <= 56319) {
      const c = o + 1 < a.length ? a.charCodeAt(o + 1) : 0;
      c >= 56320 && c <= 57343 ? (r += 4, o++) : r += 3;
    } else s >= 56320 && s <= 57343, r += 3;
  }
  return r;
}
const ox = 8 * 1024, rx = 16 * 1024, Iu = "mvu_core_studio", ux = 3, Vu = 600, Wf = 3, Vf = 6, sx = 1;
function xp(a, r = 2166136261) {
  let o = r >>> 0;
  for (let s = 0; s < a.length; s++)
    o ^= a.charCodeAt(s), o = Math.imul(o, 16777619);
  return o >>> 0;
}
function Bo(a, r = 2166136261) {
  return xp(a, r).toString(16).padStart(8, "0");
}
function cx(a) {
  return a.replace(/\r\n?/g, `
`).trim();
}
function Wn(a) {
  const r = cx(a), o = Bo(r, 2166136261), s = Bo(`${r.length}${r}`, 2654435769);
  return `${o}${s}`;
}
function fx(a) {
  let r = a >>> 0;
  return () => {
    r = r + 1831565813 >>> 0;
    let o = Math.imul(r ^ r >>> 15, 1 | r);
    return o = o + Math.imul(o ^ o >>> 7, 61 | o) ^ o, ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function qo(a, r, o = 0) {
  const s = a.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", c = Wn(`${s}:${o}:${r}`);
  return `${s}-${c}`;
}
function Fe(a) {
  if (typeof a != "object" || a === null || Array.isArray(a))
    return !1;
  const r = Object.getPrototypeOf(a);
  return r === Object.prototype || r === null;
}
function Et(a, r = 32) {
  const o = /* @__PURE__ */ new Set(), s = (c, f, d) => {
    if (d > r)
      return {
        ok: !1,
        reason: "MAX_DEPTH_EXCEEDED",
        path: f,
        detail: `Nesting depth exceeded limit (${r})`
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
          const h = s(c[p], `${f}[${p}]`, d + 1);
          if (!h.ok)
            return o.delete(c), h;
        }
        return o.delete(c), { ok: !0 };
      }
      if (!Fe(c))
        return {
          ok: !1,
          reason: "UNSUPPORTED_OBJECT",
          path: f,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      o.add(c);
      const g = Object.keys(c);
      for (const p of g) {
        const h = s(c[p], `${f}.${p}`, d + 1);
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
  return s(a, "$", 0);
}
function Ee(a) {
  const r = /* @__PURE__ */ new Set(), o = (s) => {
    if (!(typeof s != "object" || s === null) && !r.has(s)) {
      if (r.add(s), Array.isArray(s)) {
        for (const c of s)
          o(c);
        Object.freeze(s);
        return;
      }
      if (Fe(s)) {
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
function Le(a, r = 32) {
  const o = Et(a, r);
  if (!o.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${o.path}: ${o.detail}`);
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
const dx = "mvu-full-snapshot-v1";
function mx(a) {
  return a === "idle" || a === "streaming" || a === "syncing_state" || a === "committed" || a === "sync_failed" || a === "stale";
}
function gx(a) {
  if (!Fe(a))
    return null;
  const r = {};
  for (const o of Object.keys(a)) {
    if (o.length === 0)
      return null;
    const s = a[o];
    if (typeof s != "number" || !Number.isInteger(s) || s < 1)
      return null;
    r[o] = s;
  }
  return r;
}
function vx(a) {
  if (!Fe(a))
    return null;
  const r = a.turn, o = a.elapsedHours, s = a.elapsedMinutes;
  return typeof r != "number" || !Number.isInteger(r) || r < 0 || typeof o != "number" || !Number.isFinite(o) || o < 0 || typeof s != "number" || !Number.isFinite(s) || s < 0 ? null : { turn: r, elapsedHours: o, elapsedMinutes: s };
}
function hx(a) {
  if (!Fe(a))
    return null;
  const r = a.turnUid, o = a.swipeUid, s = a.contentFingerprint, c = a.status, f = a.updatedAtMs, d = gx(a.schemaVersions);
  if (typeof r != "string" || r.length === 0 || typeof o != "string" || o.length === 0 || typeof s != "string" || s.length === 0 || !mx(c) || typeof f != "number" || !Number.isFinite(f) || f < 0 || d === null)
    return null;
  let m;
  if (a.activeRealmId !== void 0) {
    if (typeof a.activeRealmId != "string" || a.activeRealmId.trim().length === 0)
      return null;
    m = a.activeRealmId;
  }
  let g;
  if (a.enabledModuleIds !== void 0) {
    if (!Array.isArray(a.enabledModuleIds) || !a.enabledModuleIds.every((h) => typeof h == "string" && h.trim().length > 0))
      return null;
    g = [...a.enabledModuleIds];
  }
  let p;
  if (a.logicalClock !== void 0) {
    const h = vx(a.logicalClock);
    if (h === null)
      return null;
    p = h;
  }
  return {
    turnUid: r,
    swipeUid: o,
    contentFingerprint: s,
    status: c,
    updatedAtMs: f,
    schemaVersions: d,
    ...m !== void 0 ? { activeRealmId: m } : {},
    ...g !== void 0 ? { enabledModuleIds: g } : {},
    ...p !== void 0 ? { logicalClock: p } : {}
  };
}
function Df(a) {
  if (!Fe(a))
    return null;
  const r = hx(a.meta);
  if (r === null)
    return null;
  const o = a.namespaces;
  if (!Fe(o) || !Et(o).ok)
    return null;
  const c = {};
  for (const f of Object.keys(o))
    c[f] = Le(o[f]);
  return Ee({
    meta: r,
    namespaces: c
  });
}
function Gu(a) {
  const r = ox, o = rx;
  if (!Number.isFinite(r) || r <= 0 || !Number.isFinite(o) || o < r)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: dx,
    encode(s) {
      const c = Et(s);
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
      const f = Df(s);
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
      const d = JSON.stringify(f), m = Wa(d);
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
        warning: m > r,
        exceededHardLimit: !1
      };
    },
    decode(s) {
      if (typeof s == "string") {
        if (s.trim().length === 0)
          return null;
        try {
          const c = JSON.parse(s);
          return Df(c);
        } catch {
          return null;
        }
      }
      return Df(s);
    }
  };
}
function px(a, r, o) {
  return o !== void 0 ? {
    mvu_turn_uid: a,
    mvu_swipe_uid: r,
    mvu_state_payload: o
  } : {
    mvu_turn_uid: a,
    mvu_swipe_uid: r
  };
}
function _u(a, r, o, s) {
  var g;
  const c = yx(a);
  let f = !1;
  const d = c.map((p) => p.swipeUid !== r ? p : (f = !0, {
    ...p,
    mirroredTurnUid: a.turnUid,
    status: o,
    state: s
  }));
  if (!f)
    throw new Error(`Swipe '${r}' does not exist on floor '${a.turnUid}'`);
  return (a.activeSwipeUid ?? ((g = d[0]) == null ? void 0 : g.swipeUid)) === r ? {
    ...a,
    status: o,
    state: s,
    swipes: d
  } : {
    ...a,
    swipes: d
  };
}
function yx(a) {
  var o, s;
  return a.swipes && a.swipes.length > 0 ? a.swipes : [
    {
      swipeUid: a.activeSwipeUid ?? ((o = a.state) == null ? void 0 : o.meta.swipeUid) ?? `${a.turnUid}-s0`,
      mirroredTurnUid: a.turnUid,
      sendDate: a.sendDate ?? "",
      content: a.content,
      contentFingerprint: ((s = a.state) == null ? void 0 : s.meta.contentFingerprint) ?? Wn(a.content),
      status: a.status,
      state: a.state
    }
  ];
}
function bx(a) {
  return a.dryRun || a.rawType === "quiet" || a.quietReentrancyDepth > 0;
}
function Lo(a, r, o) {
  var f;
  let s = a.length - 1;
  if (r === "swipe" || r === "regenerate" || r === "continue")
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
    mode: r,
    ancestorFloor: c,
    ancestorState: c ? c.state : null,
    shouldWriteBack: r !== "impersonate"
  };
}
function xx(a, r, o) {
  const s = Lo(a, r, o);
  let c = null;
  for (let d = a.length - 1; d >= 0; d--) {
    const m = a[d];
    if (m && m.role === "assistant") {
      c = m;
      break;
    }
  }
  const f = (r === "normal" || r === "impersonate") && c !== null && c.status === "sync_failed";
  return {
    mode: r,
    ancestorFloor: s.ancestorFloor,
    ancestorState: s.ancestorState,
    shouldWriteBack: s.shouldWriteBack,
    clearPrompt: s.ancestorFloor === null,
    hasPendingRetryHint: f
  };
}
function Sp(a, r) {
  var f;
  if (a.role !== "assistant" || a.status === "idle")
    return a;
  const o = a.state ? {
    meta: {
      ...a.state.meta,
      status: "stale",
      updatedAtMs: r
    },
    namespaces: a.state.namespaces
  } : null, s = a.activeSwipeUid, c = (f = a.swipes) == null ? void 0 : f.map((d) => {
    if (s !== void 0 && d.swipeUid !== s)
      return d;
    const m = d.state ? {
      meta: {
        ...d.state.meta,
        status: "stale",
        updatedAtMs: r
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
function Sx(a, r, o, s) {
  const c = a.findIndex((h) => h.turnUid === r);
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
  const d = Wn(f.content), m = Wn(o);
  if (d === m)
    return {
      floors: [...a],
      staleTurnUids: [],
      changed: !1
    };
  const g = [];
  return {
    floors: a.map((h, y) => {
      var b;
      if (y < c)
        return h;
      if (y === c) {
        const S = (b = h.swipes) == null ? void 0 : b.map((M) => {
          if (h.activeSwipeUid !== void 0 && M.swipeUid !== h.activeSwipeUid)
            return M;
          const _ = M.state ? {
            meta: {
              ...M.state.meta,
              contentFingerprint: m,
              status: h.role === "assistant" ? "stale" : M.state.meta.status,
              updatedAtMs: s
            },
            namespaces: M.state.namespaces
          } : null;
          return {
            ...M,
            content: o,
            contentFingerprint: m,
            status: h.role === "assistant" ? "stale" : M.status,
            state: _
          };
        });
        if (h.role === "assistant") {
          g.push(h.turnUid);
          const M = h.state ? {
            meta: {
              ...h.state.meta,
              contentFingerprint: m,
              status: "stale",
              updatedAtMs: s
            },
            namespaces: h.state.namespaces
          } : null;
          return {
            ...h,
            content: o,
            status: "stale",
            state: M,
            ...S ? { swipes: S } : {}
          };
        }
        return {
          ...h,
          content: o,
          ...S ? { swipes: S } : {}
        };
      }
      return h.role === "assistant" && h.status !== "idle" ? (g.push(h.turnUid), Sp(h, s)) : h;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function Ex(a, r, o) {
  const s = a.findIndex((d) => d.turnUid === r);
  if (s < 0)
    return {
      floors: [...a],
      staleTurnUids: [],
      changed: !1
    };
  const c = [], f = [];
  for (let d = 0; d < a.length; d++) {
    const m = a[d];
    !m || d === s || (d > s && m.role === "assistant" && m.status !== "idle" ? (c.push(m.turnUid), f.push(Sp(m, o))) : f.push(m));
  }
  return {
    floors: f,
    staleTurnUids: c,
    changed: !0
  };
}
function Ep(a) {
  const r = (a == null ? void 0 : a.createAbortController) ?? Jf, o = (a == null ? void 0 : a.swipeDebounceMs) ?? Vu;
  let s = 1, c = 0;
  const f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), m = (g) => {
    const p = [...d.values()];
    d.clear();
    for (const h of p)
      h.controller.abort(g);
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
      const h = r(), y = {
        chatEpoch: s,
        generationToken: c,
        floorTurnUid: g.floorTurnUid,
        swipeUid: g.swipeUid,
        signal: h.signal
      };
      return d.set(c, { token: y, controller: h }), y;
    },
    validate(g) {
      if (g.chatEpoch !== s)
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
const ed = Ee([
  { tagName: "think", minDepth: 0, mode: "strip" },
  { tagName: "director_notes", minDepth: 2, mode: "strip" },
  { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" },
  { tagName: "character", minDepth: 4, mode: "collapse", placeholder: "[角色卡已折叠]" },
  { tagName: "time", minDepth: 4, mode: "strip" }
]);
function _x(a) {
  return a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Cx(a, r) {
  const o = _x(r.tagName.trim());
  if (!o)
    return a;
  const s = new RegExp(`<${o}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${o}>`, "gi"), c = r.mode === "collapse" ? r.placeholder ?? "" : "";
  return a.replace(s, c);
}
function Ax(a, r, o = ed) {
  if (!a)
    return "";
  let s = a;
  for (const c of o)
    r >= c.minDepth && (s = Cx(s, c));
  return s.replace(/\n{3,}/g, `

`).trim();
}
function Tx(a, r = ed) {
  const o = a.length - 1;
  return a.map((s, c) => {
    const f = o - c, d = Ax(s.content, f, r);
    return d === s.content ? s : {
      role: s.role,
      content: d
    };
  });
}
const jh = [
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
function _p(a, r, o = 0, s = "mvu-v2-rng") {
  const c = Number.isInteger(o) && o >= 0 ? o : 0, f = xp(`${s}${a}${r}${c}`), d = fx(f), m = () => d(), g = (y, b) => {
    const S = Math.ceil(Math.min(y, b)), M = Math.floor(Math.max(y, b));
    if (M <= S)
      return S;
    const _ = M - S + 1;
    return S + Math.floor(d() * _);
  };
  return {
    nextFloat: m,
    nextInt: g,
    rollDice: (y, b) => {
      const S = Math.max(0, Math.min(64, Math.floor(y))), M = Math.max(2, Math.min(1e3, Math.floor(b))), _ = [];
      for (let z = 0; z < S; z++)
        _.push(g(1, M));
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
function Mx(a) {
  const r = a.salt ?? "mvu-v2-dice-pool", o = Math.max(0, Math.min(20, Math.floor(a.d20Count ?? 6))), s = Math.max(0, Math.min(20, Math.floor(a.d100Count ?? 3))), c = Math.max(0, Math.min(12, Math.floor(a.damageCountPerDie ?? 4))), f = Math.max(0, Math.min(jh.length, Math.floor(a.mbtiCount ?? 3))), d = _p(a.turnUid, a.swipeUid, 0, r), m = d.rollDice(o, 20), g = d.rollDice(s, 100), p = {
    d4: d.rollDice(c, 4),
    d6: d.rollDice(c, 6),
    d8: d.rollDice(c, 8),
    d10: d.rollDice(c, 10),
    d12: d.rollDice(c, 12)
  }, h = [...jh], y = [];
  for (let b = 0; b < f && h.length > 0; b++) {
    const S = d.nextInt(0, h.length - 1), M = h[S];
    M !== void 0 && (y.push(M), h.splice(S, 1));
  }
  return Ee({
    seedKey: `${a.turnUid}:${a.swipeUid}`,
    d20: m,
    d100: g,
    damageDice: p,
    mbtiCandidates: y
  });
}
function Nx(a) {
  const r = ["[DETERMINISTIC_DICE_POOL]"];
  a.d20.length > 0 && r.push(`d20: [${a.d20.join(", ")}]`), a.d100.length > 0 && r.push(`d100: [${a.d100.join(", ")}]`);
  const o = [], s = ["d4", "d6", "d8", "d10", "d12"];
  for (const c of s) {
    const f = a.damageDice[c];
    f.length > 0 && o.push(`${c}=[${f.join(",")}]`);
  }
  return o.length > 0 && r.push(`damage: ${o.join(" ")}`), a.mbtiCandidates.length > 0 && r.push(`mbti: [${a.mbtiCandidates.join(", ")}]`), r.join(`
`);
}
const Dx = 4096;
function kx(a) {
  if (!a.enabled)
    return null;
  const r = a.content.trim();
  return r ? {
    id: `wb:${a.uid}`,
    keys: a.keys,
    alwaysOn: a.constant,
    priority: a.order,
    content: r
  } : null;
}
function Ox(a, r) {
  return a.scope === "global" ? !0 : a.scope === "hub" ? r === null : !(r === null || a.realmId !== void 0 && a.realmId !== r.realmId);
}
function wx(a, r) {
  for (const o of r) {
    const s = o.trim().toLowerCase();
    if (s.length > 0 && a.includes(s))
      return !0;
  }
  return !1;
}
function Rx(a) {
  const r = a.activeRealm ?? null, o = a.includePluginGmPrompts !== !1, s = a.includeDynamicCodex !== !1, c = [], f = [];
  if (o) {
    const ee = new Set(a.activeModulePrompts.map((Y) => Y.pluginId)), re = /* @__PURE__ */ new Set(), fe = [];
    for (const Y of a.promptPacks ?? [])
      for (const X of Y.sections) {
        if (X.target !== "main_gm" || X.linkedPluginId && (re.add(X.linkedPluginId), !ee.has(X.linkedPluginId)))
          continue;
        const de = bp(X, a.promptOverrides);
        if (!de.enabled) continue;
        const G = de.content.trim();
        G && fe.push({
          order: X.order,
          id: X.linkedPluginId ?? X.id,
          content: G
        });
      }
    const Z = [
      ...fe.map((Y) => ({ ...Y, raw: !0 })),
      ...a.activeModulePrompts.filter((Y) => !re.has(Y.pluginId) && Y.gmPrompt.trim().length > 0).map((Y) => ({
        order: Y.order,
        id: Y.pluginId,
        content: Y.gmPrompt.trim(),
        raw: !1
      }))
    ].sort((Y, X) => Y.order !== X.order ? Y.order - X.order : Y.id < X.id ? -1 : Y.id > X.id ? 1 : 0);
    for (const Y of Z)
      f.push(Y.id), c.push(Y.raw ? Y.content : `[MODULE:${Y.id}]
${Y.content}`);
  }
  r != null && r.rulesPrompt && r.rulesPrompt.trim().length > 0 && c.push(`[REALM:${r.realmId}]
${r.rulesPrompt.trim()}`);
  const d = c.join(`

`), m = Wa(d), g = a.recentMessages ?? [], p = Tx(
    g,
    a.denoiseRules ?? ed
  ), h = Math.max(1, Math.floor(a.codexScanWindow ?? 4)), b = p.slice(-h).map((ee) => ee.content);
  a.queryText && a.queryText.trim().length > 0 && b.push(a.queryText), r && b.push(r.name, r.realmId);
  const S = b.join(`
`).toLowerCase(), M = [];
  if (s)
    for (const ee of a.dynamicCodexEntries ?? []) {
      if (!Ox(ee, r))
        continue;
      const re = ee.content.trim();
      re && M.push({
        id: ee.id,
        keys: ee.keys,
        alwaysOn: !!ee.alwaysOn,
        priority: ee.priority,
        content: re
      });
    }
  for (const ee of a.staticWorldbookEntries ?? []) {
    const re = kx(ee);
    re !== null && M.push(re);
  }
  M.sort((ee, re) => ee.priority !== re.priority ? re.priority - ee.priority : ee.id < re.id ? -1 : ee.id > re.id ? 1 : 0);
  const _ = Math.max(0, Math.floor(a.maxCodexBytes ?? Dx)), z = [], J = [];
  let C = 0;
  for (const ee of M) {
    if (!(ee.alwaysOn || wx(S, ee.keys)))
      continue;
    const fe = `[CODEX:${ee.id}]
${ee.content}`, Z = J.length > 0 ? 2 : 0, Y = Wa(fe);
    C + Z + Y > _ || (J.push(fe), z.push(ee.id), C += Z + Y);
  }
  const E = J.join(`

`), $ = Wa(E), B = [];
  a.logicalClock && B.push(
    `[LOGICAL_CLOCK] Turn ${a.logicalClock.turn} | +${a.logicalClock.elapsedHours}h ${a.logicalClock.elapsedMinutes}m`
  );
  const Q = Object.entries(a.activeSummaries ?? {}).filter(([, ee]) => ee.trim().length > 0).sort(([ee], [re]) => ee < re ? -1 : ee > re ? 1 : 0);
  if (Q.length > 0) {
    const ee = Q.map(([re, fe]) => `- ${re}: ${fe.trim()}`);
    B.push(`[LIVE_STATE]
${ee.join(`
`)}`);
  }
  const V = a.pendingFacts ?? [];
  if (V.length > 0) {
    const ee = V.map(
      (re) => `- (#${re.seq} ${re.pluginId}.${re.actionType}) ${re.summary}`
    );
    B.push(`[EXECUTED_ACTIONS]
${ee.join(`
`)}`);
  }
  const D = a.dicePool ?? null;
  D !== null && B.push(Nx(D));
  const ue = B.join(`

`), ie = Wa(ue), oe = [d, E, ue].filter((ee) => ee.length > 0).join(`

`);
  return Ee({
    layerA: {
      text: d,
      byteLength: m,
      includedPluginIds: f
    },
    layerB: {
      text: E,
      byteLength: $,
      denoisedMessages: p,
      recalledCodexIds: z
    },
    layerC: {
      text: ue,
      byteLength: ie,
      pendingFactCount: V.length,
      dicePool: D
    },
    combinedPrompt: oe,
    totalBytes: Wa(oe)
  });
}
function jx(a) {
  const r = (a == null ? void 0 : a.scope) ?? "global", o = (a == null ? void 0 : a.criticality) ?? "critical", s = (a == null ? void 0 : a.extractionMode) ?? "subapi", c = (a == null ? void 0 : a.toggleable) ?? !0, f = (a == null ? void 0 : a.defaultEnabled) ?? !0, d = a == null ? void 0 : a.order, m = typeof d == "number" && Number.isFinite(d) ? Math.floor(d) : 100, g = a != null && a.customViewSlots ? [...a.customViewSlots] : [];
  return Ee({
    scope: r,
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
function zx(a) {
  if (!a.realmId || a.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const r = Et(a);
  if (!r.ok)
    throw new TypeError(`RealmStateSlot is not JSON-serializable at ${r.path}: ${r.detail}`);
  const o = Le(a);
  return Ee(o);
}
function Ux() {
  const a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  let s = null;
  const c = (d) => {
    var h, y;
    const m = a.get(d);
    if (!m || !(r.get(d) ?? m.defaultEnabled))
      return !1;
    const p = s !== null ? o.get(s) ?? null : null;
    return p !== null ? (h = p.disabledModuleIds) != null && h.includes(d) ? !1 : (y = p.enabledModuleIds) != null && y.includes(d) ? !0 : m.scope === "global" || m.scope === "realm" : m.scope === "global" || m.scope === "hub";
  }, f = (d) => {
    const m = [];
    for (const [g, p] of a.entries())
      d != null && d.has(g) || c(g) && m.push({ id: g, order: p.order });
    return m.sort((g, p) => g.order !== p.order ? g.order - p.order : g.id < p.id ? -1 : g.id > p.id ? 1 : 0), m.map((g) => g.id);
  };
  return {
    registerModule(d, m) {
      const g = jx(m);
      return a.set(d, g), r.has(d) || r.set(d, g.defaultEnabled), g;
    },
    unregisterModule(d) {
      return r.delete(d), a.delete(d);
    },
    getManifest(d) {
      return a.get(d) ?? null;
    },
    setModuleEnabled(d, m) {
      const g = a.get(d);
      return g ? !m && !g.toggleable ? { ok: !1, reason: `Module '${d}' is non-toggleable and cannot be disabled` } : (r.set(d, m), { ok: !0 }) : { ok: !1, reason: `Module '${d}' is not registered` };
    },
    isModuleEnabledFlag(d) {
      const m = a.get(d);
      return m ? r.get(d) ?? m.defaultEnabled : !1;
    },
    isModuleActive: c,
    enterRealm(d) {
      const m = zx(d);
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
      for (const p of m)
        d[p] = r.get(p) ?? ((g = a.get(p)) == null ? void 0 : g.defaultEnabled) ?? !0;
      return Ee(d);
    },
    restoreToggles(d) {
      for (const [m, g] of Object.entries(d)) {
        const p = a.get(m);
        if (p) {
          if (!g && !p.toggleable) {
            r.set(m, !0);
            continue;
          }
          r.set(m, !!g);
        }
      }
    }
  };
}
const zh = Ee({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function Lx(a) {
  return Fe(a) ? typeof a.turn == "number" && Number.isInteger(a.turn) && a.turn >= 0 && typeof a.elapsedHours == "number" && Number.isFinite(a.elapsedHours) && a.elapsedHours >= 0 && typeof a.elapsedMinutes == "number" && Number.isFinite(a.elapsedMinutes) && a.elapsedMinutes >= 0 : !1;
}
function $x(a) {
  return !(!Fe(a) || typeof a.factId != "string" || a.factId.length === 0 || typeof a.seq != "number" || !Number.isInteger(a.seq) || a.seq < 1 || typeof a.pluginId != "string" || a.pluginId.length === 0 || typeof a.actionType != "string" || a.actionType.length === 0 || typeof a.summary != "string" || typeof a.createdAtMs != "number" || !Number.isFinite(a.createdAtMs) || a.createdAtMs < 0 || a.tags !== void 0 && (!Array.isArray(a.tags) || !a.tags.every((r) => typeof r == "string")) || a.payload !== void 0 && !Fe(a.payload));
}
function Hx(a) {
  if (!Fe(a) || typeof a.baseTurnUid != "string" || typeof a.baseSwipeUid != "string" || typeof a.actionSeq != "number" || !Number.isInteger(a.actionSeq) || a.actionSeq < 0 || typeof a.updatedAtMs != "number" || !Number.isFinite(a.updatedAtMs) || a.updatedAtMs < 0 || a.activeRealmId !== null && typeof a.activeRealmId != "string" || !Lx(a.logicalClock) || !Fe(a.draftNamespaces) || !Array.isArray(a.pendingFacts) || !a.pendingFacts.every($x) || !Et(a).ok)
    return null;
  const o = Le(a);
  return Ee(o);
}
function Bx() {
  let a = null;
  const r = (o, s) => a !== null && a.baseTurnUid === o && a.baseSwipeUid === s;
  return {
    getDraft() {
      return a;
    },
    isCompatibleWith: r,
    commitDraftStep(o) {
      const s = Et(o.draftNamespaces);
      if (!s.ok)
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${s.path}: ${s.detail}`
        );
      const c = r(o.baseTurnUid, o.baseSwipeUid) ? a : null, f = ((c == null ? void 0 : c.actionSeq) ?? 0) + 1, d = [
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
        draftNamespaces: Le(o.draftNamespaces),
        pendingFacts: Le(d)
      });
      return a = m, m;
    },
    consumeIfCompatible(o, s) {
      if (!r(o, s))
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
      const c = Hx(s);
      return c === null ? null : (a = c, c);
    }
  };
}
function Ml(a) {
  return a instanceof Error ? a.message || a.name : String(a);
}
function qx(a, r) {
  const o = typeof r.turnsDelta == "number" && Number.isFinite(r.turnsDelta) ? Math.max(0, Math.floor(r.turnsDelta)) : 0, s = typeof r.hoursDelta == "number" && Number.isFinite(r.hoursDelta) ? Math.max(0, Math.floor(r.hoursDelta)) : 0, c = typeof r.minutesDelta == "number" && Number.isFinite(r.minutesDelta) ? Math.max(0, Math.floor(r.minutesDelta)) : 0, f = a.elapsedMinutes + c, d = Math.floor(f / 60), m = f % 60;
  return {
    turn: a.turn + o,
    elapsedHours: a.elapsedHours + s + d,
    elapsedMinutes: m
  };
}
function Uh(a) {
  return a.turn > 0 || a.elapsedHours > 0 || a.elapsedMinutes > 0;
}
function Ix(a) {
  return Fe(a) ? !!(a.rejected === !0 && typeof a.reason == "string" || Object.prototype.hasOwnProperty.call(a, "nextState")) : !1;
}
function Vx(a) {
  const r = Et(a);
  if (!r.ok)
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${r.path}: ${r.detail}`);
  const o = a.metadata !== void 0 ? Le(a.metadata) : void 0, s = {
    worldId: a.worldId,
    characterId: a.characterId,
    loreEntries: [...a.loreEntries],
    ...o !== void 0 ? { metadata: o } : {}
  };
  return Ee(s);
}
function Gx(a) {
  return a === "neutral" || a === "positive" || a === "warning" || a === "critical";
}
function Cu(a) {
  if (!Array.isArray(a))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const r = [];
  for (let o = 0; o < a.length; o++) {
    const s = a[o];
    if (!Fe(s))
      return { ok: !1, message: `StageCue[${o}] must be a plain object` };
    if (typeof s.type != "string" || s.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${o}].type must be a non-empty string` };
    if (!Array.isArray(s.actors) || !s.actors.every((g) => typeof g == "string"))
      return { ok: !1, message: `StageCue[${o}].actors must be a string array` };
    if (!Gx(s.tone))
      return { ok: !1, message: `StageCue[${o}].tone is invalid` };
    if (!Fe(s.deltas))
      return { ok: !1, message: `StageCue[${o}].deltas must be a plain object` };
    const c = {};
    for (const g of Object.keys(s.deltas)) {
      const p = s.deltas[g];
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
    if (s.tags !== void 0) {
      if (!Array.isArray(s.tags) || !s.tags.every((g) => typeof g == "string"))
        return { ok: !1, message: `StageCue[${o}].tags must be a string array` };
      f = [...s.tags];
    }
    let d;
    if (s.payload !== void 0) {
      if (!Fe(s.payload))
        return { ok: !1, message: `StageCue[${o}].payload must be a plain object` };
      const g = Et(s.payload);
      if (!g.ok)
        return {
          ok: !1,
          message: `StageCue[${o}].payload is not serializable at ${g.path}: ${g.detail}`
        };
      const p = Le(s.payload);
      if (!Fe(p))
        return { ok: !1, message: `StageCue[${o}].payload failed clone validation` };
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
    r.push(Ee(m));
  }
  return { ok: !0, cues: Ee(r) };
}
function Lh(a, r, o, s, c, f, d, m) {
  if (!a || a.length === 0)
    return [];
  const g = [];
  for (let p = 0; p < a.length; p++) {
    const h = a[p];
    if (!h || typeof h.summary != "string")
      continue;
    let y;
    if (h.payload !== void 0 && Et(h.payload).ok) {
      const M = Le(h.payload);
      Fe(M) && (y = M);
    }
    const b = {
      factId: qo(
        "fact",
        `${f}:${d}:${s}:${r}:${o}:${h.summary}`,
        m + p
      ),
      seq: s,
      pluginId: r,
      actionType: o,
      summary: h.summary,
      ...h.tags ? { tags: [...h.tags] } : {},
      ...y !== void 0 ? { payload: y } : {},
      createdAtMs: c
    };
    g.push(Ee(b));
  }
  return g;
}
function Yx(a, r) {
  return {
    id: a.id,
    version: a.version,
    schemaVersion: a.schemaVersion,
    manifest: r,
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
function Xx(a) {
  const r = Vx(a.world), o = a.codec ?? Gu(), s = a.circuitBreakerThreshold ?? ux;
  if (!Number.isInteger(s) || s < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const c = a.tokenManager ?? Ep(), f = a.realmManager ?? Ux(), d = a.stagedDraftManager ?? Bx(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), p = () => {
    const C = /* @__PURE__ */ new Set();
    for (const [E, $] of g.entries())
      $.status === "circuit_open" && C.add(E);
    return C;
  }, h = () => {
    const C = {};
    for (const [E, $] of g.entries())
      C[E] = Ee({
        pluginId: E,
        consecutiveFailures: $.consecutiveFailures,
        threshold: s,
        status: $.status,
        ...$.lastError !== void 0 ? { lastError: $.lastError } : {},
        ...$.trippedAtMs !== void 0 ? { trippedAtMs: $.trippedAtMs } : {}
      });
    return Ee(C);
  }, y = (C, E, $) => {
    const B = g.get(C);
    B && (B.consecutiveFailures += 1, B.lastError = E, B.consecutiveFailures >= s ? (B.status = "circuit_open", B.trippedAtMs = $) : B.status = "degraded");
  }, b = (C) => {
    const E = g.get(C);
    E && (E.consecutiveFailures = 0, E.status = "healthy", delete E.lastError, delete E.trippedAtMs);
  }, S = (C, E) => ({
    world: r,
    activeRealm: f.getActiveRealm(),
    logicalClock: Ee({ ...E }),
    readNamespace($) {
      if (Object.prototype.hasOwnProperty.call(C, $))
        return C[$];
    }
  }), M = (C, E, $, B, Q) => ({
    ...S(C, E),
    turnUid: $,
    swipeUid: B,
    actionSeq: Q,
    rng: _p($, B, Q)
  }), _ = (C, E, $, B, Q, V, D, ue) => {
    const ie = [...C];
    let ce = $;
    const oe = [], ee = [], re = [];
    let fe = 0, Z = ue;
    for (; ie.length > 0; ) {
      const Y = ie.shift();
      if (!Y)
        break;
      if (Y.hop > 8)
        return {
          ok: !1,
          failureCode: "MAX_EVENT_HOPS_EXCEEDED",
          reason: `DomainEvent '${Y.input.type}' exceeded max hop limit (8)`,
          logicalClock: ce,
          emittedEvents: oe,
          emittedFacts: ee,
          stageCues: re
        };
      const X = Et(Y.input.payload);
      if (!X.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${Y.input.type}' payload not serializable at ${X.path}: ${X.detail}`,
          logicalClock: ce,
          emittedEvents: oe,
          emittedFacts: ee,
          stageCues: re
        };
      const de = Le(Y.input.payload);
      if (!Fe(de))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${Y.input.type}' payload must be a plain object`,
          logicalClock: ce,
          emittedEvents: oe,
          emittedFacts: ee,
          stageCues: re
        };
      const G = Ee({
        eventId: qo(
          "evt",
          `${B}:${Q}:${V}:${Y.sourcePluginId}:${Y.input.type}:${Y.hop}`,
          fe++
        ),
        sourcePluginId: Y.sourcePluginId,
        hop: Y.hop,
        type: Y.input.type,
        ...Y.input.targetPluginId !== void 0 ? { targetPluginId: Y.input.targetPluginId } : {},
        payload: de
      });
      oe.push(G), G.type === Oo && (ce = qx(ce, G.payload));
      const ge = [];
      if (G.targetPluginId !== void 0) {
        const he = m.get(G.targetPluginId), be = g.get(G.targetPluginId);
        he && he.handleEvent && (be == null ? void 0 : be.status) !== "circuit_open" && f.isModuleActive(he.id) && ge.push(he.id);
      } else {
        const he = [...m.keys()].sort();
        for (const be of he) {
          if (be === G.sourcePluginId)
            continue;
          const A = m.get(be), L = g.get(be);
          A && A.handleEvent && (L == null ? void 0 : L.status) !== "circuit_open" && f.isModuleActive(be) && ge.push(be);
        }
      }
      for (const he of ge) {
        const be = m.get(he);
        if (!be || !be.handleEvent)
          continue;
        const A = Object.prototype.hasOwnProperty.call(E, he) ? Ee(Le(E[he])) : Ee(Le(be.resolveBaseState(null).ok ? be.resolveBaseState(null).state : {})), L = M(
          E,
          ce,
          B,
          Q,
          V
        );
        let W;
        try {
          W = be.handleEvent(A, G, L);
        } catch (k) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${he}' threw in handleEvent('${G.type}'): ${Ml(k)}`,
            logicalClock: ce,
            emittedEvents: oe,
            emittedFacts: ee,
            stageCues: re
          };
        }
        if (W.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: W.reason,
            logicalClock: ce,
            emittedEvents: oe,
            emittedFacts: ee,
            stageCues: re
          };
        const le = Et(W.nextState);
        if (!le.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${he}' produced non-serializable state at ${le.path}: ${le.detail}`,
            logicalClock: ce,
            emittedEvents: oe,
            emittedFacts: ee,
            stageCues: re
          };
        if (E[he] = Ee(Le(W.nextState)), W.cues && W.cues.length > 0) {
          const k = Cu(W.cues);
          if (!k.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${he}' emitted invalid StageCue: ${k.message}`,
              logicalClock: ce,
              emittedEvents: oe,
              emittedFacts: ee,
              stageCues: re
            };
          re.push(...k.cues);
        }
        if (W.actionFacts && W.actionFacts.length > 0) {
          const k = Lh(
            W.actionFacts,
            he,
            `event:${G.type}`,
            V,
            D,
            B,
            Q,
            Z
          );
          Z += k.length, ee.push(...k);
        }
        if (W.events && W.events.length > 0)
          for (const k of W.events)
            ie.push({
              sourcePluginId: he,
              hop: G.hop + 1,
              input: k
            });
      }
    }
    return {
      ok: !0,
      logicalClock: ce,
      emittedEvents: oe,
      emittedFacts: ee,
      stageCues: re
    };
  }, z = (C, E, $) => {
    const B = E ?? (C == null ? void 0 : C.meta.turnUid) ?? "", Q = $ ?? (C == null ? void 0 : C.meta.swipeUid) ?? "", V = d.isCompatibleWith(B, Q) ? d.getDraft() : null, D = {};
    if (C)
      for (const ie of Object.keys(C.namespaces))
        D[ie] = Le(C.namespaces[ie]);
    if (V)
      for (const ie of Object.keys(V.draftNamespaces))
        D[ie] = Le(V.draftNamespaces[ie]);
    for (const [ie, ce] of m.entries())
      if (!Object.prototype.hasOwnProperty.call(D, ie)) {
        const oe = ce.resolveBaseState(C);
        oe.ok && Et(oe.state).ok && (D[ie] = Le(oe.state));
      }
    const ue = V ? { ...V.logicalClock } : C != null && C.meta.logicalClock ? { ...C.meta.logicalClock } : { ...zh };
    return { namespaces: D, logicalClock: ue, compatibleDraft: V };
  }, J = (C) => {
    var he, be;
    const E = z(
      C.baseEnvelope,
      C.baseTurnUid,
      C.baseSwipeUid
    ), $ = Ee(Le(E.namespaces)), B = Ee({ ...E.logicalClock }), Q = (((he = E.compatibleDraft) == null ? void 0 : he.actionSeq) ?? 0) + 1, V = (A, L) => ({
      ok: !1,
      failureCode: A,
      reason: L,
      draftNamespaces: $,
      logicalClock: B,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: d.getDraft()
    }), D = C.params ?? {}, ue = Et(D);
    if (!ue.ok)
      return V(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${ue.path}: ${ue.detail}`
      );
    const ie = Ee(Le(D)), ce = Le(E.namespaces);
    let oe = { ...E.logicalClock };
    const ee = [], re = [], fe = [];
    if (C.pluginId === "kernel" && C.actionType === Oo)
      ee.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: Oo,
          payload: ie
        }
      });
    else {
      const A = m.get(C.pluginId);
      if (!A)
        return V("PLUGIN_NOT_FOUND", `Plugin '${C.pluginId}' is not registered`);
      const L = g.get(C.pluginId);
      if ((L == null ? void 0 : L.status) === "circuit_open")
        return V("PLUGIN_CIRCUIT_OPEN", `Plugin '${C.pluginId}' circuit breaker is open`);
      if (!f.isModuleActive(C.pluginId))
        return V("PLUGIN_INACTIVE", `Plugin '${C.pluginId}' is currently inactive`);
      if (!A.handleAction)
        return V(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${C.pluginId}' does not implement handleAction`
        );
      const W = Ee(Le(ce[C.pluginId])), le = M(
        ce,
        oe,
        C.baseTurnUid,
        C.baseSwipeUid,
        Q
      );
      let k;
      try {
        k = A.handleAction(W, C.actionType, ie, le);
      } catch (pe) {
        return V("PLUGIN_EXCEPTION", Ml(pe));
      }
      if (k.rejected === !0)
        return V("TRANSACTION_REJECTED", k.reason);
      const me = Et(k.nextState);
      if (!me.ok)
        return V(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${me.path}: ${me.detail}`
        );
      if (ce[C.pluginId] = Ee(Le(k.nextState)), k.cues && k.cues.length > 0) {
        const pe = Cu(k.cues);
        if (!pe.ok)
          return V("NON_SERIALIZABLE_STATE", pe.message);
        fe.push(...pe.cues);
      }
      if (k.actionFacts && k.actionFacts.length > 0 && re.push(
        ...Lh(
          k.actionFacts,
          C.pluginId,
          C.actionType,
          Q,
          C.nowMs,
          C.baseTurnUid,
          C.baseSwipeUid,
          0
        )
      ), k.events && k.events.length > 0)
        for (const pe of k.events)
          ee.push({
            sourcePluginId: C.pluginId,
            hop: 1,
            input: pe
          });
    }
    const Z = _(
      ee,
      ce,
      oe,
      C.baseTurnUid,
      C.baseSwipeUid,
      Q,
      C.nowMs,
      re.length
    );
    if (!Z.ok)
      return V(
        Z.failureCode ?? "TRANSACTION_REJECTED",
        Z.reason ?? "Event cascade rejected"
      );
    oe = Z.logicalClock;
    const Y = Ee([...re, ...Z.emittedFacts]), X = Ee([...fe, ...Z.stageCues]), de = Ee(
      Le(ce)
    ), G = Ee({ ...oe });
    let ge = d.getDraft();
    return C.persistToStagedDraft !== !1 && (ge = d.commitDraftStep({
      baseTurnUid: C.baseTurnUid,
      baseSwipeUid: C.baseSwipeUid,
      updatedAtMs: C.nowMs,
      activeRealmId: ((be = f.getActiveRealm()) == null ? void 0 : be.realmId) ?? null,
      logicalClock: G,
      draftNamespaces: de,
      appendedFacts: Y
    })), {
      ok: !0,
      draftNamespaces: de,
      logicalClock: G,
      emittedEvents: Ee(Z.emittedEvents),
      emittedFacts: Y,
      stageCues: X,
      stagedDraft: ge
    };
  };
  return {
    getWorldDomain() {
      return r;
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
      m.set(C.id, Yx(C, E)), g.set(C.id, {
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
      return f.getOrderedActiveModuleIds(p());
    },
    getSubApiExtractablePluginIds() {
      return f.getSubApiExtractableModuleIds(p());
    },
    getCircuitStates() {
      return h();
    },
    resetPluginCircuit(C) {
      const E = g.get(C);
      return E ? (E.consecutiveFailures = 0, E.status = "healthy", delete E.lastError, delete E.trippedAtMs, !0) : !1;
    },
    formatSummaries(C) {
      const E = {};
      if (!C)
        return E;
      for (const [$, B] of m.entries()) {
        const Q = g.get($);
        if ((Q == null ? void 0 : Q.status) !== "circuit_open" && f.isModuleActive($) && Object.prototype.hasOwnProperty.call(C.namespaces, $))
          try {
            E[$] = B.formatSummary(C.namespaces[$]);
          } catch {
          }
      }
      return E;
    },
    dispatchAction: J,
    tickClock(C) {
      const E = {};
      return C.payload.turnsDelta !== void 0 && (E.turnsDelta = C.payload.turnsDelta), C.payload.hoursDelta !== void 0 && (E.hoursDelta = C.payload.hoursDelta), C.payload.minutesDelta !== void 0 && (E.minutesDelta = C.payload.minutesDelta), C.payload.reason !== void 0 && (E.reason = C.payload.reason), J({
        pluginId: "kernel",
        actionType: Oo,
        params: E,
        baseEnvelope: C.baseEnvelope,
        baseTurnUid: C.baseTurnUid,
        baseSwipeUid: C.baseSwipeUid,
        nowMs: C.nowMs,
        ...C.persistToStagedDraft !== void 0 ? { persistToStagedDraft: C.persistToStagedDraft } : {}
      });
    },
    assembleContext(C) {
      var ie, ce, oe;
      const E = z(
        C.baseEnvelope,
        ((ie = C.baseEnvelope) == null ? void 0 : ie.meta.turnUid) ?? "",
        ((ce = C.baseEnvelope) == null ? void 0 : ce.meta.swipeUid) ?? ""
      ), $ = f.getOrderedActiveModuleIds(p()), B = S(E.namespaces, E.logicalClock), Q = [], V = [], D = {};
      for (const ee of $) {
        const re = m.get(ee);
        if (re && (re.gmPrompt && re.gmPrompt.trim().length > 0 && Q.push({
          pluginId: ee,
          order: re.manifest.order,
          gmPrompt: re.gmPrompt
        }), Object.prototype.hasOwnProperty.call(E.namespaces, ee))) {
          const fe = Ee(Le(E.namespaces[ee]));
          try {
            const Z = re.formatSummary(fe);
            Z.trim().length > 0 && (D[ee] = Z);
          } catch {
          }
          if (re.buildCodexEntries)
            try {
              const Z = re.buildCodexEntries(fe, B);
              Array.isArray(Z) && V.push(...Z);
            } catch {
            }
        }
      }
      const ue = C.includeDicePool ? Mx({
        turnUid: C.turnUid,
        swipeUid: C.swipeUid
      }) : null;
      return Rx({
        activeModulePrompts: Q,
        activeRealm: f.getActiveRealm(),
        ...C.recentMessages ? { recentMessages: C.recentMessages } : {},
        ...C.queryText !== void 0 ? { queryText: C.queryText } : {},
        dynamicCodexEntries: V,
        ...C.staticWorldbookEntries ? { staticWorldbookEntries: C.staticWorldbookEntries } : {},
        activeSummaries: D,
        pendingFacts: ((oe = E.compatibleDraft) == null ? void 0 : oe.pendingFacts) ?? [],
        logicalClock: Uh(E.logicalClock) ? E.logicalClock : null,
        dicePool: ue,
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
      const E = z(
        C,
        (C == null ? void 0 : C.meta.turnUid) ?? "",
        (C == null ? void 0 : C.meta.swipeUid) ?? ""
      ), $ = f.getOrderedActiveModuleIds(p()), B = S(E.namespaces, E.logicalClock), Q = [];
      for (const V of $) {
        const D = m.get(V);
        if (!(!D || !D.buildDeclarativePanel) && Object.prototype.hasOwnProperty.call(E.namespaces, V))
          try {
            const ue = Ee(Le(E.namespaces[V])), ie = D.buildDeclarativePanel(ue, B);
            if (ie !== null && Et(ie).ok) {
              const oe = Ee(Le(ie));
              Q.push({
                spec: oe,
                order: ie.order ?? D.manifest.order
              });
            }
          } catch {
          }
      }
      return Q.sort((V, D) => V.order !== D.order ? V.order - D.order : V.spec.pluginId < D.spec.pluginId ? -1 : V.spec.pluginId > D.spec.pluginId ? 1 : 0), Ee(Q.map((V) => V.spec));
    },
    commitTurn(C) {
      if (C.token !== void 0) {
        const k = c.validate(C.token);
        if (!k.valid)
          return {
            status: "sync_failed",
            failureReason: "TOKEN_INVALIDATED",
            tokenInvalidationReason: k.reason,
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: [],
            skippedCircuitOpenPlugins: [],
            circuitStates: h()
          };
      }
      const E = C.ancestorState ? Ee({
        meta: {
          ...C.ancestorState.meta,
          schemaVersions: { ...C.ancestorState.meta.schemaVersions }
        },
        namespaces: Le(C.ancestorState.namespaces)
      }) : null, $ = (E == null ? void 0 : E.meta.turnUid) ?? "", B = (E == null ? void 0 : E.meta.swipeUid) ?? "", Q = d.isCompatibleWith($, B) ? d.getDraft() : null;
      let V = Q ? { ...Q.logicalClock } : E != null && E.meta.logicalClock ? { ...E.meta.logicalClock } : { ...zh };
      const D = [], ue = [], ie = C.rawDeltas ?? {}, ce = [], oe = {}, ee = {}, re = [...m.values()];
      for (const k of re) {
        const me = g.get(k.id), pe = k.manifest.criticality === "optional";
        if ((me == null ? void 0 : me.status) === "circuit_open") {
          ue.push(k.id), Q && Object.prototype.hasOwnProperty.call(Q.draftNamespaces, k.id) ? (oe[k.id] = Le(Q.draftNamespaces[k.id]), ee[k.id] = k.schemaVersion) : E && Object.prototype.hasOwnProperty.call(E.namespaces, k.id) && (oe[k.id] = Le(E.namespaces[k.id]), ee[k.id] = E.meta.schemaVersions[k.id] ?? k.schemaVersion);
          continue;
        }
        if (!f.isModuleActive(k.id)) {
          Q && Object.prototype.hasOwnProperty.call(Q.draftNamespaces, k.id) ? (oe[k.id] = Le(Q.draftNamespaces[k.id]), ee[k.id] = k.schemaVersion) : E && Object.prototype.hasOwnProperty.call(E.namespaces, k.id) && (oe[k.id] = Le(E.namespaces[k.id]), ee[k.id] = E.meta.schemaVersions[k.id] ?? k.schemaVersion);
          continue;
        }
        const ae = k.resolveBaseState(
          E,
          Q == null ? void 0 : Q.draftNamespaces
        );
        if (!ae.ok) {
          D.push({
            pluginId: k.id,
            phase: ae.phase,
            message: ae.message
          }), y(k.id, ae.message, C.updatedAtMs), E && Object.prototype.hasOwnProperty.call(E.namespaces, k.id) && (oe[k.id] = Le(E.namespaces[k.id]), ee[k.id] = E.meta.schemaVersions[k.id] ?? k.schemaVersion);
          continue;
        }
        const te = Et(ae.state);
        if (!te.ok) {
          const Ae = `Non-serializable base state at ${te.path}: ${te.detail}`;
          D.push({
            pluginId: k.id,
            phase: "serialize",
            message: Ae
          }), y(k.id, Ae, C.updatedAtMs);
          continue;
        }
        const Te = Ee(Le(ae.state)), et = Object.prototype.hasOwnProperty.call(ie, k.id);
        if (k.manifest.extractionMode === "none" && !et) {
          oe[k.id] = Te, ee[k.id] = k.schemaVersion, ce.push({
            entry: k,
            frozenBaseState: Te,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const ht = et ? ie[k.id] : {};
        let Je;
        try {
          const Ae = k.validateDelta(ht);
          if (!Ae.ok) {
            if (D.push({
              pluginId: k.id,
              phase: "validate",
              message: Ae.message
            }), pe) {
              y(k.id, Ae.message, C.updatedAtMs), oe[k.id] = Te, ee[k.id] = k.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: D,
              skippedCircuitOpenPlugins: ue,
              circuitStates: h()
            };
          }
          Je = Ae.value;
        } catch (Ae) {
          const st = Ml(Ae);
          D.push({
            pluginId: k.id,
            phase: "validate",
            message: st
          }), y(k.id, st, C.updatedAtMs), oe[k.id] = Te, ee[k.id] = k.schemaVersion;
          continue;
        }
        const qe = Et(Je);
        if (!qe.ok) {
          const Ae = `Non-serializable validated delta at ${qe.path}: ${qe.detail}`;
          if (D.push({
            pluginId: k.id,
            phase: "validate",
            message: Ae
          }), pe) {
            y(k.id, Ae, C.updatedAtMs), oe[k.id] = Te, ee[k.id] = k.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: D,
            skippedCircuitOpenPlugins: ue,
            circuitStates: h()
          };
        }
        ce.push({
          entry: k,
          frozenBaseState: Te,
          validatedDelta: Ee(Le(Je)),
          skipReduce: !1
        });
      }
      const fe = /* @__PURE__ */ new Set(), Z = [], Y = [], X = {};
      for (const k of ce)
        X[k.entry.id] = k.frozenBaseState;
      for (const k of ce) {
        if (k.skipReduce) {
          fe.add(k.entry.id);
          continue;
        }
        const me = k.entry.manifest.criticality === "optional";
        try {
          let pe;
          if (k.entry.reduceV2) {
            const te = M(
              X,
              V,
              C.turnUid,
              C.swipeUid,
              0
            ), Te = k.entry.reduceV2(
              k.frozenBaseState,
              k.validatedDelta,
              te
            );
            if (Ix(Te)) {
              if (Te.rejected === !0) {
                if (D.push({
                  pluginId: k.entry.id,
                  phase: "reduce",
                  message: Te.reason
                }), me) {
                  y(k.entry.id, Te.reason, C.updatedAtMs), oe[k.entry.id] = k.frozenBaseState, ee[k.entry.id] = k.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: !1,
                  stageCues: [],
                  pluginErrors: D,
                  skippedCircuitOpenPlugins: ue,
                  circuitStates: h()
                };
              }
              if (pe = Te.nextState, Te.cues && Te.cues.length > 0) {
                const et = Cu(Te.cues);
                et.ok && Y.push(...et.cues);
              }
              if (Te.events && Te.events.length > 0)
                for (const et of Te.events)
                  Z.push({
                    sourcePluginId: k.entry.id,
                    hop: 1,
                    input: et
                  });
            } else
              pe = Te;
          } else
            pe = k.entry.reduce(
              k.frozenBaseState,
              k.validatedDelta,
              r
            );
          const ae = Et(pe);
          if (!ae.ok) {
            const te = `Non-serializable reduced state at ${ae.path}: ${ae.detail}`;
            D.push({
              pluginId: k.entry.id,
              phase: "serialize",
              message: te
            }), y(k.entry.id, te, C.updatedAtMs), oe[k.entry.id] = k.frozenBaseState, ee[k.entry.id] = k.entry.schemaVersion;
            continue;
          }
          oe[k.entry.id] = Ee(Le(pe)), ee[k.entry.id] = k.entry.schemaVersion, fe.add(k.entry.id);
        } catch (pe) {
          const ae = Ml(pe);
          D.push({
            pluginId: k.entry.id,
            phase: "reduce",
            message: ae
          }), y(k.entry.id, ae, C.updatedAtMs), oe[k.entry.id] = k.frozenBaseState, ee[k.entry.id] = k.entry.schemaVersion;
        }
      }
      if (C.clockTick) {
        const k = {};
        C.clockTick.turnsDelta !== void 0 && (k.turnsDelta = C.clockTick.turnsDelta), C.clockTick.hoursDelta !== void 0 && (k.hoursDelta = C.clockTick.hoursDelta), C.clockTick.minutesDelta !== void 0 && (k.minutesDelta = C.clockTick.minutesDelta), C.clockTick.reason !== void 0 && (k.reason = C.clockTick.reason), Z.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: Oo,
            payload: k
          }
        });
      }
      if (Z.length > 0) {
        const k = _(
          Z,
          oe,
          V,
          C.turnUid,
          C.swipeUid,
          0,
          C.updatedAtMs,
          0
        );
        if (!k.ok)
          return D.push({
            pluginId: "kernel",
            phase: "handleEvent",
            message: k.reason ?? "DomainEvent cascade failed"
          }), {
            status: "sync_failed",
            failureReason: k.failureCode === "MAX_EVENT_HOPS_EXCEEDED" ? "MAX_EVENT_HOPS_EXCEEDED" : "TRANSACTION_REJECTED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: D,
            skippedCircuitOpenPlugins: ue,
            circuitStates: h()
          };
        V = k.logicalClock, Y.push(...k.stageCues);
      }
      const de = Object.keys(oe).sort(), G = {}, ge = {};
      for (const k of de) {
        G[k] = oe[k];
        const me = ee[k];
        me !== void 0 && (ge[k] = me);
      }
      const he = f.getActiveRealm(), be = [...m.keys()].some(
        (k) => !f.isModuleActive(k)
      ), A = f.getOrderedActiveModuleIds(p()), L = Uh(V) || (E == null ? void 0 : E.meta.logicalClock) !== void 0, W = Ee({
        meta: {
          turnUid: C.turnUid,
          swipeUid: C.swipeUid,
          contentFingerprint: Wn(C.content),
          status: "committed",
          updatedAtMs: C.updatedAtMs,
          schemaVersions: ge,
          ...he !== null ? { activeRealmId: he.realmId } : {},
          ...be || he !== null ? { enabledModuleIds: A } : {},
          ...L ? { logicalClock: V } : {}
        },
        namespaces: G
      }), le = o.encode(W);
      if (!le.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: le,
          budgetWarning: le.warning,
          stageCues: [],
          pluginErrors: D,
          skippedCircuitOpenPlugins: ue,
          circuitStates: h()
        };
      Q !== null && d.consumeIfCompatible($, B);
      for (const k of ce) {
        const me = k.entry.id;
        if (fe.has(me)) {
          if (!k.entry.postCommit) {
            b(me);
            continue;
          }
          try {
            const pe = k.entry.postCommit(
              W.namespaces,
              r
            ), ae = Cu(pe);
            if (!ae.ok) {
              D.push({
                pluginId: me,
                phase: "postCommit",
                message: ae.message
              }), y(me, ae.message, C.updatedAtMs);
              continue;
            }
            Y.push(...ae.cues), b(me);
          } catch (pe) {
            const ae = Ml(pe);
            D.push({
              pluginId: me,
              phase: "postCommit",
              message: ae
            }), y(me, ae, C.updatedAtMs);
          }
        }
      }
      return C.token !== void 0 && c.completeToken(C.token), {
        status: "committed",
        envelope: W,
        encodeResult: le,
        budgetWarning: le.warning,
        stageCues: Ee(Y),
        pluginErrors: D,
        skippedCircuitOpenPlugins: ue,
        circuitStates: h()
      };
    },
    dispose() {
      d.discard(), c.dispose();
    }
  };
}
function Qx(a, r, o, s, c) {
  return {
    chatId: a,
    sendDate: r,
    normalizedContentFingerprint: Wn(o),
    envelope: s,
    savedAtMs: c
  };
}
function Gf(a, r, o = Wf) {
  const s = Math.max(1, Math.floor(o)), c = a.filter((m) => m.chatId !== r.chatId), d = a.filter((m) => m.chatId === r.chatId).concat(r).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-s);
  return [...c, ...d];
}
function Kx(a, r, o = Vf, s = Wf) {
  const c = Gf(a, r, s), f = Math.max(1, Math.floor(o));
  return [...c].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-f);
}
function Px(a, r) {
  return a === null ? !0 : a.meta.updatedAtMs < r.meta.updatedAtMs;
}
function Zx(a, r, o, s) {
  if (a.chatId !== r)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: a
    };
  const f = (s ?? Gu()).decode(a.envelope);
  if (f === null || f.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: a
    };
  let d = -1, m = -1, g = "active", p = null;
  for (const h of o) {
    if (h.role !== "assistant")
      continue;
    const y = h.swipes && h.activeSwipeIndex >= 0 && h.activeSwipeIndex < h.swipes.length ? h.swipes[h.activeSwipeIndex] : void 0, b = (y == null ? void 0 : y.sendDate) ?? h.sendDate, S = (y == null ? void 0 : y.content) ?? h.content, M = Wn(S);
    if (b === a.sendDate && M === a.normalizedContentFingerprint) {
      d = h.messageIndex, m = h.activeSwipeIndex, g = "active", p = y ? y.existingEnvelope : h.existingEnvelope;
      break;
    }
    if (h.swipes && h.swipes.length > 0) {
      for (let _ = 0; _ < h.swipes.length; _++) {
        if (_ === h.activeSwipeIndex)
          continue;
        const z = h.swipes[_];
        if (!z)
          continue;
        const J = z.sendDate ?? h.sendDate, C = Wn(z.content);
        if (J === a.sendDate && C === a.normalizedContentFingerprint) {
          d = h.messageIndex, m = _, g = "swipe_scan", p = z.existingEnvelope;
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
  } : Px(p, f) ? {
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
function Fx(a, r, o, s) {
  const c = Gu(), f = [], d = /* @__PURE__ */ new Map();
  for (const m of a) {
    const g = Zx(m, r, o, c);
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
const Jx = Ee({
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
    lockedSwipeDebounceMs: Vu
  }
}), Wx = Ee({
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
}), e1 = Ee({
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
}), t1 = Ee({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), n1 = Ee({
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
  promptStoreKey: Iu,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), a1 = Ee({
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
  probeA: Jx,
  probeB: Wx,
  probeC: e1,
  probeD: t1,
  probeE: n1,
  probeF: a1
});
const Yf = 200, l1 = 2e3, i1 = 4e3;
function xa(a, r, o = i1) {
  const s = a[r];
  if (typeof s != "string") return "";
  const c = s.trim();
  return c.length <= o ? c : c.slice(0, o);
}
function Xf(a, r, o) {
  if (!Array.isArray(a)) return [];
  const s = [];
  for (const c of a) {
    if (s.length >= r) break;
    if (typeof c == "string") {
      const f = c.trim();
      f.length > 0 && s.push(f.length <= o ? f : f.slice(0, o));
    }
  }
  return s;
}
function Cp(a) {
  if (typeof a == "string") {
    const r = a.trim();
    if (!r)
      return { ok: !1, reason: "Empty JSON input" };
    try {
      return { ok: !0, value: JSON.parse(r) };
    } catch (o) {
      return { ok: !1, reason: `JSON parse failed: ${o instanceof Error ? o.message : "Invalid JSON"}` };
    }
  }
  return typeof a == "object" && a !== null ? { ok: !0, value: a } : { ok: !1, reason: "Input must be a JSON string or object" };
}
function Ap(a, r) {
  let o = [];
  if (Array.isArray(a))
    o = a;
  else if (Fe(a))
    o = Object.values(a);
  else
    return [];
  const s = [];
  for (let c = 0; c < o.length; c++) {
    if (s.length >= Yf) {
      r.push(`Worldbook entries capped at ${Yf}`);
      break;
    }
    const f = o[c];
    if (!Fe(f)) continue;
    const d = xa(f, "content", l1);
    if (!d) continue;
    const m = Array.isArray(f.keys) ? Xf(f.keys, 32, 64) : Xf(f.key, 32, 64), g = xa(f, "comment", 128) || xa(f, "name", 128) || `entry_${c}`, p = f.uid ?? f.id, h = typeof p == "string" || typeof p == "number" ? String(p) : `wb_${Bo(`${g}:${d}`).slice(0, 8)}`, y = typeof f.enabled == "boolean" ? f.enabled : typeof f.disable == "boolean" ? !f.disable : !0, b = !!f.constant, S = f.order ?? f.insertion_order, M = typeof S == "number" && Number.isFinite(S) ? Math.floor(S) : c;
    s.push({
      uid: h,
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
function o1(a) {
  const r = Cp(a);
  if (!r.ok) return r;
  if (!Fe(r.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const o = r.value, s = [];
  let c = "legacy_v1", f = o;
  o.spec === "chara_card_v3" && Fe(o.data) ? (c = "chara_card_v3", f = o.data) : (o.spec === "chara_card_v2" && Fe(o.data) || Fe(o.data) && typeof o.data.name == "string") && (c = "chara_card_v2", f = o.data);
  const d = xa(f, "name", 128);
  if (!d)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = xa(f, "description"), g = xa(f, "personality"), p = xa(f, "scenario"), h = xa(f, "first_mes"), y = Xf(f.tags, 32, 48);
  let b = [];
  Fe(f.character_book) && (b = Ap(f.character_book.entries, s));
  const S = `char_${Bo(`${c}:${d}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: Ee({
      spec: c,
      characterId: S,
      name: d,
      description: m,
      personality: g,
      scenario: p,
      firstMessage: h,
      tags: y,
      embeddedLoreEntries: b
    }),
    warnings: s
  };
}
function r1(a) {
  const r = Cp(a);
  if (!r.ok) return r;
  const o = [];
  let s = "Imported Worldbook", c = null;
  if (Array.isArray(r.value))
    c = r.value;
  else if (Fe(r.value)) {
    const g = xa(r.value, "name", 128);
    g && (s = g), c = r.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const f = Ap(c, o);
  if (f.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const d = f.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Bo(`${s}:${d}`)}`;
  return {
    ok: !0,
    data: Ee({
      worldId: m,
      name: s,
      entries: f
    }),
    warnings: o
  };
}
function u1(a) {
  var g, p, h, y, b, S, M, _;
  const r = [], o = /* @__PURE__ */ new Set(), s = (z) => {
    if (z)
      for (const J of z)
        J.enabled && (o.has(J.uid) || (o.add(J.uid), r.push(J)));
  };
  s((g = a.worldbook) == null ? void 0 : g.entries), s((p = a.card) == null ? void 0 : p.embeddedLoreEntries), r.sort((z, J) => z.order - J.order);
  const c = r.slice(0, Yf).map((z) => `${z.keys.length > 0 ? `[${z.keys.join(", ")}] ` : ""}${z.comment}: ${z.content}`), f = a.worldIdOverride ?? ((h = a.worldbook) == null ? void 0 : h.worldId) ?? (a.card ? `world_from_${a.card.characterId}` : "world_default"), d = a.characterIdOverride ?? ((y = a.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((b = a.card) == null ? void 0 : b.spec) ?? "worldbook_only",
    characterName: ((S = a.card) == null ? void 0 : S.name) ?? "",
    worldbookName: ((M = a.worldbook) == null ? void 0 : M.name) ?? "",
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
const s1 = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function Tp(a) {
  return s1;
}
let kf;
// @__NO_SIDE_EFFECTS__
function c1(a) {
  return kf == null ? void 0 : kf.get(a);
}
let Of;
// @__NO_SIDE_EFFECTS__
function f1(a) {
  return Of == null ? void 0 : Of.get(a);
}
let wf;
// @__NO_SIDE_EFFECTS__
function d1(a, r) {
  var o;
  return (o = wf == null ? void 0 : wf.get(a)) == null ? void 0 : o.get(r);
}
// @__NO_SIDE_EFFECTS__
function m1(a) {
  var o, s;
  const r = typeof a;
  return r === "string" ? `"${a}"` : r === "number" || r === "bigint" || r === "boolean" ? `${a}` : r === "object" || r === "function" ? (a && ((s = (o = Object.getPrototypeOf(a)) == null ? void 0 : o.constructor) == null ? void 0 : s.name)) ?? "null" : r;
}
function ji(a, r, o, s, c) {
  const f = c && "input" in c ? c.input : o.value, d = (c == null ? void 0 : c.expected) ?? a.expects ?? null, m = (c == null ? void 0 : c.received) ?? /* @__PURE__ */ m1(f), g = {
    kind: a.kind,
    type: a.type,
    input: f,
    expected: d,
    received: m,
    message: `Invalid ${r}: ${d ? `Expected ${d} but r` : "R"}eceived ${m}`,
    requirement: a.requirement,
    path: c == null ? void 0 : c.path,
    issues: c == null ? void 0 : c.issues,
    lang: s.lang,
    abortEarly: s.abortEarly,
    abortPipeEarly: s.abortPipeEarly
  }, p = a.kind === "schema", h = (c == null ? void 0 : c.message) ?? a.message ?? /* @__PURE__ */ d1(a.reference, g.lang) ?? (p ? /* @__PURE__ */ f1(g.lang) : null) ?? s.message ?? /* @__PURE__ */ c1(g.lang);
  h !== void 0 && (g.message = typeof h == "function" ? h(g) : h), p && (o.typed = !1), o.issues ? o.issues.push(g) : o.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function g1(a, r) {
  return Object.prototype.hasOwnProperty.call(a, r) && r !== "__proto__" && r !== "prototype" && r !== "constructor";
}
function Po(a) {
  return a["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (r) => a["~run"]({ value: r }, /* @__PURE__ */ Tp())
  }, a;
}
// @__NO_SIDE_EFFECTS__
function Mp(a, r) {
  return {
    kind: "validation",
    type: "max_length",
    reference: Mp,
    async: !1,
    expects: `<=${a}`,
    requirement: a,
    message: r,
    "~run"(o, s) {
      return o.typed && o.value.length > this.requirement && ji(this, "length", o, s, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Np(a, r) {
  return {
    kind: "validation",
    type: "min_length",
    reference: Np,
    async: !1,
    expects: `>=${a}`,
    requirement: a,
    message: r,
    "~run"(o, s) {
      return o.typed && o.value.length < this.requirement && ji(this, "length", o, s, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function v1(a, r, o) {
  return typeof a.fallback == "function" ? a.fallback(r, o) : a.fallback;
}
// @__NO_SIDE_EFFECTS__
function h1(a, r, o) {
  return typeof a.default == "function" ? a.default(r, o) : a.default;
}
// @__NO_SIDE_EFFECTS__
function Dp(a, r) {
  return Po({
    kind: "schema",
    type: "object",
    reference: Dp,
    expects: "Object",
    async: !1,
    entries: a,
    message: r,
    "~run"(o, s) {
      var f;
      const c = o.value;
      if (c && typeof c == "object") {
        o.typed = !0, o.value = {};
        for (const d in this.entries) {
          const m = this.entries[d], g = d in c;
          if (g || (m.type === "exact_optional" || m.type === "optional" || m.type === "nullish") && m.default !== void 0) {
            const p = g ? c[d] : /* @__PURE__ */ h1(m), h = m["~run"]({ value: p }, s);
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
              if (o.issues || (o.issues = h.issues), s.abortEarly) {
                o.typed = !1;
                break;
              }
            }
            h.typed || (o.typed = !1), o.value[d] = h.value;
          } else if (m.fallback !== void 0) o.value[d] = /* @__PURE__ */ v1(m);
          else if (m.type !== "exact_optional" && m.type !== "optional" && m.type !== "nullish" && (ji(this, "key", o, s, {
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
      } else ji(this, "type", o, s);
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function kp(a, r, o) {
  return Po({
    kind: "schema",
    type: "record",
    reference: kp,
    expects: "Object",
    async: !1,
    key: a,
    value: r,
    message: o,
    "~run"(s, c) {
      var d, m;
      const f = s.value;
      if (f && typeof f == "object") {
        s.typed = !0, s.value = {};
        for (const g in f) if (/* @__PURE__ */ g1(f, g)) {
          const p = f[g], h = this.key["~run"]({ value: g }, c);
          if (h.issues) {
            const b = {
              type: "object",
              origin: "key",
              input: f,
              key: g,
              value: p
            };
            for (const S of h.issues)
              S.path = [b], (d = s.issues) == null || d.push(S);
            if (s.issues || (s.issues = h.issues), c.abortEarly) {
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
          (!h.typed || !y.typed) && (s.typed = !1), h.typed && (s.value[h.value] = y.value);
        }
      } else ji(this, "type", s, c);
      return s;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Op(a) {
  return Po({
    kind: "schema",
    type: "string",
    reference: Op,
    expects: "string",
    async: !1,
    message: a,
    "~run"(r, o) {
      return typeof r.value == "string" ? r.typed = !0 : ji(this, "type", r, o), r;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function wp() {
  return Po({
    kind: "schema",
    type: "unknown",
    reference: wp,
    expects: "unknown",
    async: !1,
    "~run"(a) {
      return a.typed = !0, a;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function p1(...a) {
  return Po({
    ...a[0],
    pipe: a,
    "~run"(r, o) {
      for (const s of a) if (s.kind !== "metadata") {
        if (r.issues && (s.kind === "schema" || s.kind === "transformation")) {
          r.typed = !1;
          break;
        }
        (!r.issues || !o.abortEarly && !o.abortPipeEarly) && (r = s["~run"](r, o));
      }
      return r;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function y1(a, r, o) {
  const s = a["~run"]({ value: r }, /* @__PURE__ */ Tp());
  return {
    typed: s.typed,
    success: !s.issues,
    output: s.value,
    issues: s.issues
  };
}
const Au = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;
function b1(a) {
  Au.lastIndex = 0;
  let r = null, o = Au.exec(a);
  for (; o !== null; )
    r = o[1] ?? "", o = Au.exec(a);
  return Au.lastIndex = 0, r === null ? { found: !1, block: "" } : { found: !0, block: r.trim() };
}
function Tl(a) {
  const r = a.trim();
  if (r.length < 2) return null;
  const o = r[0];
  return o !== "'" && o !== '"' || r[r.length - 1] !== o ? null : r.slice(1, -1);
}
function x1(a) {
  const r = [];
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
      r.push(o.trim()), o = "";
      continue;
    }
    o += d;
  }
  return o.trim().length > 0 && r.push(o.trim()), r;
}
function S1(a) {
  const r = [], o = /_\.(set|add|unset|dmg|heal|rest|lore)\s*\(/g;
  let s = 0;
  for (; s < a.length; ) {
    o.lastIndex = s;
    const c = o.exec(a);
    if (!c) break;
    const f = c[1] ?? "", d = o.lastIndex;
    let m = d, g = 1, p = null;
    for (; m < a.length && g > 0; ) {
      const h = a[m] ?? "";
      if (p !== null) {
        if (h === "\\" && m + 1 < a.length) {
          m += 2;
          continue;
        }
        h === p && (p = null);
      } else h === "'" || h === '"' ? p = h : h === "(" ? g++ : h === ")" && g--;
      m++;
    }
    if (g === 0)
      r.push({ method: f, argStr: a.slice(d, m - 1) }), s = m;
    else
      break;
  }
  return r;
}
function E1(a) {
  const { found: r, block: o } = b1(a);
  if (!r)
    return { found: !1, rawBlock: "", calls: [] };
  if (o.length === 0)
    return { found: !0, rawBlock: "", calls: [] };
  const s = [];
  for (const { method: c, argStr: f } of S1(o)) {
    const d = x1(f);
    if (c === "set" && d.length >= 2) {
      const m = Tl(d[0] ?? ""), g = (d[1] ?? "").trim();
      if (m)
        if (g === "{}")
          s.push({ method: "set", path: m, value: {} });
        else {
          const p = Tl(g);
          if (p !== null)
            s.push({ method: "set", path: m, value: p });
          else {
            const h = Number(g);
            Number.isFinite(h) && s.push({ method: "set", path: m, value: h });
          }
        }
    } else if (c === "add" && d.length >= 2) {
      const m = Tl(d[0] ?? ""), g = Number(d[1] ?? "");
      m && Number.isFinite(g) && s.push({ method: "add", path: m, delta: g });
    } else if (c === "unset" && d.length >= 1) {
      const m = Tl(d[0] ?? "");
      m && s.push({ method: "unset", path: m });
    } else if (c === "dmg" && d.length >= 1) {
      const m = Number(d[0] ?? ""), g = (d[1] ?? "").trim() === "true";
      Number.isFinite(m) && m >= 0 && s.push({ method: "dmg", amount: m, bypassShield: g });
    } else if (c === "heal" && d.length >= 1) {
      const m = Number(d[0] ?? "");
      Number.isFinite(m) && m >= 0 && s.push({ method: "heal", amount: m });
    } else if (c === "rest" && d.length >= 1) {
      const m = Tl(d[0] ?? "");
      if (m === "short" || m === "long") {
        const g = d[1] !== void 0 ? Number(d[1]) : Number.NaN;
        s.push({
          method: "rest",
          mode: m,
          ...Number.isFinite(g) ? { roll: g } : {}
        });
      }
    } else if (c === "lore" && d.length >= 2) {
      const m = Tl(d[0] ?? ""), g = Tl(d[1] ?? "");
      m && g && s.push({ method: "lore", name: m, text: g });
    }
  }
  return { found: !0, rawBlock: o, calls: s };
}
function _1(a) {
  const r = E1(a);
  if (!r.found)
    return { found: !1, rawBlock: "", deltas: {} };
  const o = {}, s = {}, c = {}, f = {}, d = [], m = {}, g = {}, p = {}, h = {};
  for (const b of r.calls) {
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
      S === "环境.时间" && typeof b.value == "string" ? s.time = b.value : S === "环境.地点" && typeof b.value == "string" ? (s.location = b.value, h.location = b.value) : S === "环境.当前目标" && typeof b.value == "string" ? s.currentGoal = b.value : S === "主角.金钱" && typeof b.value == "number" ? o.goldSet = Math.max(0, Math.floor(b.value)) : S === "主角.当前武器" && typeof b.value == "string" ? g.equipWeapon = b.value : S === "主角.当前防具" && typeof b.value == "string" ? g.equipArmor = b.value : S.startsWith("状态Buff.") && typeof b.value == "string" ? c[S.slice(7)] = b.value : S.startsWith("技能.") && typeof b.value == "string" ? f[S.slice(3)] = b.value : S === "战斗" && typeof b.value == "object" && (m.encounter = { clear: !0 });
    else if (b.method === "add") {
      if (S === "主角.金钱") {
        const M = typeof o.goldDelta == "number" ? o.goldDelta : 0;
        o.goldDelta = M + b.delta;
      } else if (S.startsWith("道具.")) {
        const M = S.slice(3);
        p[M] = (p[M] ?? 0) + b.delta;
      }
    } else b.method === "unset" && (S.startsWith("状态Buff.") ? c[S.slice(7)] = null : S.startsWith("技能.") && (f[S.slice(3)] = null));
  }
  Object.keys(s).length > 0 && (o.env = s), Object.keys(c).length > 0 && (o.buffsSet = c), Object.keys(f).length > 0 && (o.skillsSet = f), d.length > 0 && (o.loreAdd = d), Object.keys(p).length > 0 && (g.itemsDelta = p);
  const y = {};
  return Object.keys(o).length > 0 && (y["mvu-base"] = o), Object.keys(m).length > 0 && (y["d20-combat"] = m), Object.keys(g).length > 0 && (y["items-economy"] = g), Object.keys(h).length > 0 && (y.atlas = h), { found: !0, rawBlock: r.rawBlock, deltas: y };
}
function C1(a) {
  let r = a.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const o = /<\/think>/gi;
  let s = -1;
  for (let f = o.exec(r); f !== null; f = o.exec(r))
    s = f.index + f[0].length;
  s >= 0 && (r = r.slice(s));
  const c = r.search(/<think\b[^>]*>/i);
  return c >= 0 && (r = r.slice(0, c)), r.trim();
}
function A1(a) {
  var s;
  const r = [], o = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let c = o.exec(a); c !== null; c = o.exec(a)) {
    const f = (s = c[1]) == null ? void 0 : s.trim();
    f && f.length > 0 && r.push(f);
  }
  return r;
}
function T1(a) {
  const r = [];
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
    m === "}" && c > 0 && (c--, c === 0 && f >= 0 && (r.push(a.slice(f, d + 1)), f = -1));
  }
  return r;
}
const M1 = /* @__PURE__ */ Dp({
  deltas: /* @__PURE__ */ kp(
    /* @__PURE__ */ p1(/* @__PURE__ */ Op(), /* @__PURE__ */ Np(1), /* @__PURE__ */ Mp(64)),
    /* @__PURE__ */ wp()
  )
});
function N1(a) {
  const r = /* @__PURE__ */ y1(M1, a);
  return r.success ? { ok: !0, data: r.output } : { ok: !1, reason: r.issues.map((s) => s.message).join("; ") || "Invalid sub-API envelope" };
}
function $h(a, r) {
  var d;
  let o;
  try {
    o = JSON.parse(a);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const s = N1(o);
  if (!s.ok)
    return { ok: !1, code: "ENVELOPE_INVALID", reason: s.reason };
  const c = {}, f = [];
  for (const [m, g] of Object.entries(s.data.deltas)) {
    const p = r.get(m);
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
function D1(a, r) {
  var b;
  const o = C1(a);
  if (o.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: o,
      candidateCount: 0
    };
  const s = /* @__PURE__ */ new Map();
  for (const S of r)
    s.set(S.id, S);
  let c = 0;
  const f = (S, M) => {
    let _ = null;
    for (let z = S.length - 1; z >= 0; z--) {
      const J = S[z];
      if (!J) continue;
      c++;
      const C = $h(J, s);
      if (C.ok)
        return {
          hit: {
            ok: !0,
            stage: M,
            matchedSlice: J,
            deltas: C.deltas,
            candidateCount: c,
            optionalPluginErrors: C.optionalPluginErrors
          }
        };
      (!_ || C.code === "PLUGIN_SCHEMA_INVALID") && (_ = { code: C.code, reason: C.reason });
    }
    return { hit: null, error: _ };
  }, d = A1(o), m = f(d, "fence");
  if (m.hit)
    return m.hit;
  const g = T1(o), p = f(g, "balanced_brace");
  if (p.hit)
    return p.hit;
  const h = _1(o);
  if (h.found) {
    c++;
    const S = JSON.stringify({ deltas: h.deltas }), M = $h(S, s);
    return M.ok ? {
      ok: !0,
      stage: "update_variable_dsl",
      matchedSlice: h.rawBlock,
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
  const y = ((b = m.error) == null ? void 0 : b.code) === "PLUGIN_SCHEMA_INVALID" ? m.error : p.error ?? m.error;
  return {
    ok: !1,
    code: y ? y.code : "ENVELOPE_INVALID",
    reason: y ? y.reason : "All JSON candidates failed validation",
    strippedText: o,
    candidateCount: c
  };
}
const k1 = 2e3, O1 = 4e3;
function Rp(a) {
  var s, c;
  const r = [], o = [];
  for (const f of a) {
    const d = f.enabled !== !1 && ((s = f.manifest) == null ? void 0 : s.defaultEnabled) !== !1 ? !0 : f.enabled === !0, m = ((c = f.manifest) == null ? void 0 : c.extractionMode) === "none";
    if (!d || m) {
      o.push(f.id);
      continue;
    }
    r.push(f);
  }
  return r.sort((f, d) => {
    var p, h;
    const m = typeof ((p = f.manifest) == null ? void 0 : p.order) == "number" && Number.isFinite(f.manifest.order) ? Math.floor(f.manifest.order) : 100, g = typeof ((h = d.manifest) == null ? void 0 : h.order) == "number" && Number.isFinite(d.manifest.order) ? Math.floor(d.manifest.order) : 100;
    return m !== g ? m - g : f.id < d.id ? -1 : f.id > d.id ? 1 : 0;
  }), { extractable: r, skippedIds: o };
}
function Hh(a, r, o) {
  const s = a.trim();
  if (s.length <= r)
    return { value: s, truncated: !1 };
  const c = "...[truncated]...", f = Math.max(0, r - c.length);
  return f === 0 ? { value: s.slice(0, r), truncated: !0 } : o ? {
    value: `${c}${s.slice(s.length - f)}`,
    truncated: !0
  } : {
    value: `${s.slice(0, f)}${c}`,
    truncated: !0
  };
}
function Tu(a, r) {
  if (!a || a.length === 0)
    return [];
  const o = [];
  for (const s of a)
    if (s.enabled && s.slot === r) {
      const c = s.content.trim();
      c.length > 0 && o.push(c);
    }
  return o;
}
function Mu(a, r, o, s) {
  if (!a || a.length === 0)
    return { texts: [], hasCharter: !1 };
  const c = [];
  for (const f of a)
    for (const d of f.sections) {
      if (d.target !== "sub_api" || (d.slot ?? "slot1_head") !== s || d.linkedPluginId && !o.has(d.linkedPluginId))
        continue;
      const g = bp(d, r);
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
function w1(a) {
  var ce, oe, ee, re, fe, Z, Y;
  const r = Math.max(128, a.maxAncestorSummaryChars ?? k1), o = Math.max(256, a.maxStoryChars ?? O1), s = Hh(a.ancestorSummary, r, !1), c = Hh(a.latestStory, o, !0), { extractable: f, skippedIds: d } = Rp(a.plugins), m = f.map((X) => X.id), g = new Set(m), p = f.map((X) => {
    var he;
    const de = Object.entries(X.extractionSpec.collectionCaps).map(([be, A]) => `${be}<=${A}`).join(", "), G = de.length > 0 ? ` [caps: ${de}]` : "", ge = ((he = X.manifest) == null ? void 0 : he.criticality) === "optional" ? " (optional)" : "";
    return `- "${X.id}"${ge}: ${X.extractionSpec.promptHint}${G}`;
  }), h = Mu(a.promptPacks, a.promptOverrides, g, "slot1_head"), y = Mu(a.promptPacks, a.promptOverrides, g, "slot2_after_dsl"), b = Mu(a.promptPacks, a.promptOverrides, g, "slot3_before_scene"), S = Mu(a.promptPacks, a.promptOverrides, g, "slot4_tail"), M = [];
  M.push(...Tu(a.customPrompts, "slot1_head"));
  const _ = ((ce = a.charterPrompt) == null ? void 0 : ce.trim()) ?? "";
  _.length > 0 && M.push(_), M.push(...h.texts), _.length === 0 && !h.hasCharter ? M.push(
    [
      "You are a deterministic RPG state extractor.",
      'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
      "Do not include prose, explanations, or markdown outside the JSON object.",
      "Only emit finite numbers within declared bounds and respect collection caps.",
      "Active plugin extraction specs:",
      ...p
    ].join(`
`)
  ) : p.length > 0 && M.push(["Active plugin extraction specs:", ...p].join(`
`));
  const z = ((oe = a.anomalyPatchPrompt) == null ? void 0 : oe.trim()) ?? "";
  z.length > 0 && M.push(z), M.push(...y.texts);
  const J = ((ee = a.extraNote) == null ? void 0 : ee.trim()) ?? "";
  J.length > 0 && M.push(`<user_custom_compiler_note>
${J}
</user_custom_compiler_note>`), M.push(...Tu(a.customPrompts, "slot2_after_dsl"));
  const C = M.join(`

`), E = [];
  E.push(...b.texts), E.push(...Tu(a.customPrompts, "slot3_before_scene"));
  const $ = [
    "[ANCESTOR_STATE_SUMMARY]",
    s.value || "(initial state)"
  ], B = ((re = a.userInput) == null ? void 0 : re.trim()) ?? "";
  B.length > 0 && $.push("", "[USER_INPUT]", B), $.push("", "[LATEST_STORY_FLOOR]", c.value || "(empty story)"), E.push($.join(`
`));
  const Q = ((fe = a.overrideHint) == null ? void 0 : fe.trim()) ?? "";
  Q.length > 0 && E.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${Q}
</override_hint>`
  ), E.push(...S.texts);
  const V = ((Z = a.tailLockPrompt) == null ? void 0 : Z.trim()) ?? "";
  V.length > 0 && E.push(V), E.push(...Tu(a.customPrompts, "slot4_tail"));
  const D = ((Y = a.repairFeedback) == null ? void 0 : Y.trim()) ?? "";
  D.length > 0 && E.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${D}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。
</syntax_repair_feedback>`
  );
  const ue = E.join(`

`), ie = Wa(C) + Wa(ue);
  return {
    systemPrompt: C,
    userPrompt: ue,
    estimatedBytes: ie,
    activePluginIds: m,
    skippedPluginIds: d,
    storyTruncated: c.truncated,
    summaryTruncated: s.truncated,
    hasOverrideHint: Q.length > 0,
    hasRepairFeedback: D.length > 0
  };
}
const R1 = 20, j1 = 600;
function z1(a, r = j1) {
  return a.length <= r ? a : `${a.slice(0, r)}...(truncated ${a.length - r} chars)`;
}
function jp(a = R1) {
  const r = Math.max(1, a), o = [];
  let s = 0;
  return {
    record(c) {
      s++;
      const f = {
        ...c,
        id: `diag_${s}`,
        rawReplyPreview: z1(c.rawReplyPreview)
      };
      return o.push(f), o.length > r && o.splice(0, o.length - r), f;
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
const U1 = 35e3, L1 = 2, $1 = 300;
function H1(a) {
  if (typeof a != "object" || a === null) return null;
  if ("status" in a) {
    const r = a.status;
    if (typeof r == "number" && Number.isFinite(r))
      return r;
  }
  return null;
}
function B1(a) {
  const r = a instanceof Error ? a.message : typeof a == "string" ? a : "Unknown sub-API error", o = r.toLowerCase(), s = H1(a);
  return a instanceof Error && a.name === "AbortError" || o.includes("abort") ? { kind: "aborted", retryable: !1, message: r } : s === 429 || o.includes("429") || o.includes("rate limit") || o.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: r } : s !== null && s >= 500 && s <= 599 || o.includes("network") || o.includes("fetch") || o.includes("econnreset") || o.includes("econnrefused") || o.includes("socket") || o.includes("temporarily unavailable") || o.includes("502") || o.includes("503") || o.includes("504") ? { kind: "network", retryable: !0, message: r } : { kind: "unknown", retryable: !1, message: r };
}
function q1(a, r, o) {
  return o.aborted ? Promise.resolve(!1) : new Promise((s) => {
    let c = !1;
    const f = () => {
      c || (c = !0, a.clearTimeout(d), o.removeEventListener("abort", f), s(!1));
    }, d = a.setTimeout(() => {
      c || (c = !0, o.removeEventListener("abort", f), s(!0));
    }, r);
    o.addEventListener("abort", f);
  });
}
function I1(a) {
  const { scheduler: r } = a, o = a.createAbortController ?? Jf, s = a.timeoutMs ?? U1, c = a.debounceMs ?? Vu, f = Math.max(0, a.maxRetries ?? L1), d = Math.max(10, a.retryBaseDelayMs ?? $1), m = Math.max(0, Math.min(2, a.maxRepairAttempts ?? 0)), g = a.diagnostics ?? jp(), p = a.validateToken;
  let h = !1, y = null, b = null, S = null;
  function M(E) {
    if (h)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!E)
      return { valid: !0 };
    if (E.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (p) {
      const $ = p(E);
      if (!$.valid)
        return {
          valid: !1,
          kind: $.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${$.reason}`
        };
    }
    return { valid: !0 };
  }
  function _(E, $, B, Q, V, D) {
    return g.record({
      timestampMs: r.now(),
      ...E.token ? { floorTurnUid: E.token.floorTurnUid, swipeUid: E.token.swipeUid } : {},
      ...E.provider ? { provider: E.provider } : {},
      failureKind: $,
      reason: B,
      rawReplyPreview: Q,
      attempts: V,
      elapsedMs: D
    });
  }
  async function z(E, $, B, Q) {
    const V = o();
    let D = !1;
    const ue = () => {
      V.abort(Q.reason ?? "Outer signal aborted");
    };
    Q.aborted ? V.abort(Q.reason ?? "Outer signal aborted") : Q.addEventListener("abort", ue);
    let ie = null;
    try {
      const ce = new Promise((re) => {
        ie = r.setTimeout(() => {
          D = !0, V.abort("SUBAPI_TIMEOUT"), re({ timedOut: !0 });
        }, s);
      }), oe = E({
        systemPrompt: $,
        userPrompt: B,
        signal: V.signal
      }).then((re) => ({ timedOut: !1, response: re })), ee = await Promise.race([oe, ce]);
      return ee.timedOut || D ? (oe.catch(() => {
      }), { timedOut: !0 }) : ee;
    } finally {
      ie !== null && r.clearTimeout(ie), Q.removeEventListener("abort", ue);
    }
  }
  async function J(E, $) {
    var X, de;
    const B = r.now(), { extractable: Q } = Rp(E.plugins);
    if (Q.length === 0)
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
    const V = a.requestSubApi;
    if (!V) {
      const G = "No requestSubApi transport configured", ge = _(E, "unknown", G, "", 0, r.now() - B);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: G,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: r.now() - B,
        diagnostic: ge
      };
    }
    const D = M(E.token);
    if (!D.valid)
      return {
        ok: !1,
        failureKind: D.kind,
        reason: D.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: r.now() - B
      };
    if ($ != null && $.aborted)
      return {
        ok: !1,
        failureKind: "token_invalidated",
        reason: "Superseded by newer request",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: r.now() - B
      };
    const ue = o(), ie = () => ue.abort("TOKEN_ABORTED"), ce = () => ue.abort("SUPERSEDED");
    (X = E.token) == null || X.signal.addEventListener("abort", ie), $ == null || $.addEventListener("abort", ce);
    const oe = Math.max(
      0,
      Math.min(2, E.maxRepairAttempts ?? m)
    ), ee = (G) => w1({
      ancestorSummary: E.ancestorSummary,
      latestStory: E.latestStory,
      plugins: Q,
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
      ...G !== void 0 ? { repairFeedback: G } : {}
    });
    let re = ee(), fe = 0, Z = 0, Y = 0;
    try {
      for (; ; ) {
        const G = M(E.token);
        if (!G.valid)
          return {
            ok: !1,
            failureKind: G.kind,
            reason: G.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: fe,
            repairAttemptsUsed: Y,
            elapsedMs: r.now() - B
          };
        if ($ != null && $.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: fe,
            repairAttemptsUsed: Y,
            elapsedMs: r.now() - B
          };
        fe++;
        try {
          const ge = await z(
            V,
            re.systemPrompt,
            re.userPrompt,
            ue.signal
          );
          if (ge.timedOut) {
            const L = r.now() - B, W = `Sub-API request timed out after ${s}ms`, le = _(E, "timeout", W, "", fe, L);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: W,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: fe,
              repairAttemptsUsed: Y,
              elapsedMs: L,
              diagnostic: le
            };
          }
          const he = M(E.token);
          if (!he.valid)
            return {
              ok: !1,
              failureKind: he.kind,
              reason: he.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: Y,
              elapsedMs: r.now() - B
            };
          if ($ != null && $.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: Y,
              elapsedMs: r.now() - B
            };
          const be = D1(ge.response.rawText, Q), A = r.now() - B;
          if (!be.ok) {
            if (Y < oe) {
              Y++, re = ee(be.reason);
              continue;
            }
            const L = _(
              E,
              "schema_invalid",
              be.reason,
              ge.response.rawText,
              fe,
              A
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: be.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: fe,
              repairAttemptsUsed: Y,
              elapsedMs: A,
              diagnostic: L
            };
          }
          return {
            ok: !0,
            deltas: be.deltas,
            stage: be.stage,
            attempts: fe,
            repairAttemptsUsed: Y,
            elapsedMs: A,
            channel: ge.response.channel,
            optionalPluginErrors: be.optionalPluginErrors
          };
        } catch (ge) {
          const he = M(E.token);
          if (!he.valid)
            return {
              ok: !1,
              failureKind: he.kind,
              reason: he.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: Y,
              elapsedMs: r.now() - B
            };
          if ($ != null && $.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: Y,
              elapsedMs: r.now() - B
            };
          const be = B1(ge);
          if (be.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: be.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: fe,
              repairAttemptsUsed: Y,
              elapsedMs: r.now() - B
            };
          if (be.retryable && Z < f) {
            Z++;
            const le = d * Math.pow(2, Z - 1);
            if (!await q1(r, le, ue.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: fe,
                repairAttemptsUsed: Y,
                elapsedMs: r.now() - B
              };
            continue;
          }
          const L = r.now() - B, W = _(
            E,
            be.kind,
            be.message,
            "",
            fe,
            L
          );
          return {
            ok: !1,
            failureKind: be.kind,
            reason: be.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: fe,
            repairAttemptsUsed: Y,
            elapsedMs: L,
            diagnostic: W
          };
        }
      }
    } finally {
      (de = E.token) == null || de.signal.removeEventListener("abort", ie), $ == null || $.removeEventListener("abort", ce);
    }
  }
  function C(E = "Cancelled pending debounced sub-API request") {
    if (y !== null && (r.clearTimeout(y), y = null), b) {
      const $ = b;
      b = null, $({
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
      return J(E);
    },
    scheduleDebounced(E) {
      return C("Superseded by newer debounced swipe/request"), h ? Promise.resolve({
        ok: !1,
        failureKind: "aborted",
        reason: "Sub-API orchestrator disposed",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      }) : new Promise(($) => {
        b = $, y = r.setTimeout(() => {
          y = null, b = null;
          const B = o();
          S = B, J(E, B.signal).then((Q) => {
            S === B && (S = null), $(Q);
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
      h = !0, C("Sub-API orchestrator disposed"), g.clear();
    }
  };
}
const ju = 40, Qf = 20, V1 = 2;
function tl(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function ft(a, r, o) {
  return typeof a == "number" && Number.isFinite(a) && a >= r && a <= o;
}
function Ea(a, r, o) {
  return typeof a == "string" && a.length >= r && a.length <= o;
}
function Kf(a) {
  return a <= -25 ? "hostile" : a >= 70 ? "bonded" : a >= 25 ? "friendly" : "neutral";
}
function Bh(a, r, o, s, c) {
  const f = s > c, d = a <= Math.floor(r * 0.2), m = o <= 0, g = [];
  return f && g.push("ENCUMBERED"), d && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: f, criticalHp: d, exhausted: m, derivedTags: g };
}
function G1(a) {
  if (!Array.isArray(a)) return [];
  const r = [];
  for (const o of a) {
    if (r.length >= ju) break;
    if (!tl(o) || !Ea(o.id, 1, 64) || !Ea(o.name, 1, 64) || !ft(o.qty, 1, 9999))
      continue;
    const s = o.weight !== void 0 && ft(o.weight, 0, 500) ? o.weight : void 0;
    r.push({
      id: o.id,
      name: o.name,
      qty: Math.floor(o.qty),
      ...s !== void 0 ? { weight: s } : {}
    });
  }
  return r;
}
function Y1(a) {
  if (!Array.isArray(a)) return [];
  const r = [];
  for (const o of a) {
    if (r.length >= Qf) break;
    if (!tl(o) || !Ea(o.actorId, 1, 64) || !Ea(o.name, 1, 64) || !ft(o.affinity, -100, 100))
      continue;
    const s = Math.round(o.affinity);
    r.push({
      actorId: o.actorId,
      name: o.name,
      affinity: s,
      tier: Kf(s)
    });
  }
  return r;
}
function X1(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const r = [];
  for (const o of a) {
    if (!tl(o))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!Ea(o.id, 1, 64) || !Ea(o.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!ft(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (o.weight !== void 0 && !ft(o.weight, 0, 500))
      return { ok: !1, reason: "inventoryAdd weight out of bounds (0..500)" };
    r.push({
      id: o.id,
      name: o.name,
      qty: Math.floor(o.qty),
      ...o.weight !== void 0 ? { weight: o.weight } : {}
    });
  }
  return { ok: !0, value: r };
}
function Q1(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const r = [];
  for (const o of a) {
    if (!tl(o))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!Ea(o.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!ft(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    r.push({ id: o.id, qty: Math.floor(o.qty) });
  }
  return { ok: !0, value: r };
}
function K1(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const r = [];
  for (const o of a) {
    if (!tl(o))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!Ea(o.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (o.name !== void 0 && !Ea(o.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!ft(o.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    r.push({
      actorId: o.actorId,
      ...o.name !== void 0 ? { name: o.name } : {},
      affinityDelta: o.affinityDelta
    });
  }
  return { ok: !0, value: r };
}
function P1(a) {
  return tl(a) && typeof a.hp == "number" && typeof a.maxHp == "number" && typeof a.encumbered == "boolean" && typeof a.criticalHp == "boolean" && typeof a.exhausted == "boolean";
}
function Z1() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: V1,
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
    migrate(a, r) {
      const o = this.initialState();
      if (!tl(a) || !ft(a.hp, 0, 9999) || !ft(a.maxHp, 1, 9999) || !ft(a.load, 0, 9999) || !ft(a.maxLoad, 1, 9999))
        return o;
      const s = Math.min(a.hp, a.maxHp), c = a.maxHp, f = ft(a.maxMp, 1, 9999) ? a.maxMp : o.maxMp, d = ft(a.mp, 0, f) ? a.mp : Math.min(o.mp, f), m = ft(a.maxStamina, 1, 9999) ? a.maxStamina : o.maxStamina, g = ft(a.stamina, 0, m) ? a.stamina : Math.min(o.stamina, m), p = ft(a.gold, 0, 9999999) ? Math.floor(a.gold) : o.gold, h = a.load, y = a.maxLoad, b = Bh(s, c, g, h, y);
      return {
        hp: s,
        maxHp: c,
        mp: d,
        maxMp: f,
        stamina: g,
        maxStamina: m,
        gold: p,
        load: h,
        maxLoad: y,
        ...b,
        inventory: G1(a.inventory),
        relationships: Y1(a.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: ju,
        relationships: Qf
      },
      validate(a) {
        if (!tl(a))
          return { ok: !1, reason: "Delta must be an object" };
        const r = a.hpDelta, o = a.mpDelta, s = a.staminaDelta, c = a.goldDelta, f = a.loadDelta;
        if (r !== void 0 && !ft(r, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (o !== void 0 && !ft(o, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (s !== void 0 && !ft(s, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (c !== void 0 && !ft(c, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (f !== void 0 && !ft(f, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let d;
        if (a.inventoryAdd !== void 0) {
          const p = X1(a.inventoryAdd);
          if (!p.ok) return p;
          d = p.value;
        }
        let m;
        if (a.inventoryRemove !== void 0) {
          const p = Q1(a.inventoryRemove);
          if (!p.ok) return p;
          m = p.value;
        }
        let g;
        if (a.relationshipDeltas !== void 0) {
          const p = K1(a.relationshipDeltas);
          if (!p.ok) return p;
          g = p.value;
        }
        return {
          ok: !0,
          value: {
            ...r !== void 0 ? { hpDelta: r } : {},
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
    reduce(a, r, o) {
      const s = Math.max(0, Math.min(a.maxHp, a.hp + (r.hpDelta ?? 0))), c = Math.max(0, Math.min(a.maxMp, a.mp + (r.mpDelta ?? 0))), f = Math.max(
        0,
        Math.min(a.maxStamina, a.stamina + (r.staminaDelta ?? 0))
      ), d = Math.max(0, Math.floor(a.gold + (r.goldDelta ?? 0))), m = Math.max(0, a.load + (r.loadDelta ?? 0)), g = /* @__PURE__ */ new Map();
      for (const S of a.inventory)
        g.set(S.id, S);
      if (r.inventoryAdd)
        for (const S of r.inventoryAdd) {
          const M = g.get(S.id);
          M ? g.set(S.id, {
            ...M,
            name: S.name,
            qty: Math.min(9999, M.qty + S.qty),
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          }) : g.size < ju && g.set(S.id, {
            id: S.id,
            name: S.name,
            qty: S.qty,
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          });
        }
      if (r.inventoryRemove)
        for (const S of r.inventoryRemove) {
          const M = g.get(S.id);
          if (!M) continue;
          const _ = M.qty - S.qty;
          _ <= 0 ? g.delete(S.id) : g.set(S.id, { ...M, qty: _ });
        }
      const p = [...g.values()], h = /* @__PURE__ */ new Map();
      for (const S of a.relationships)
        h.set(S.actorId, S);
      if (r.relationshipDeltas)
        for (const S of r.relationshipDeltas) {
          const M = h.get(S.actorId);
          if (M) {
            const _ = Math.max(-100, Math.min(100, Math.round(M.affinity + S.affinityDelta)));
            h.set(S.actorId, {
              actorId: M.actorId,
              name: S.name ?? M.name,
              affinity: _,
              tier: Kf(_)
            });
          } else if (h.size < Qf) {
            const _ = Math.max(-100, Math.min(100, Math.round(S.affinityDelta)));
            h.set(S.actorId, {
              actorId: S.actorId,
              name: S.name ?? S.actorId,
              affinity: _,
              tier: Kf(_)
            });
          }
        }
      const y = [...h.values()], b = Bh(s, a.maxHp, f, m, a.maxLoad);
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
      const r = a.derivedTags.map((f) => `[${f}]`).join(" "), o = r.length > 0 ? ` ${r}` : "", s = a.inventory.length > 0 ? ` | Bag ${a.inventory.length}/${ju}` : "", c = a.relationships.length > 0 ? ` | Rel ${a.relationships.map((f) => `${f.name}:${f.affinity}(${f.tier})`).join(",")}` : "";
      return `HP ${a.hp}/${a.maxHp} | MP ${a.mp}/${a.maxMp} | STA ${a.stamina}/${a.maxStamina} | Gold ${a.gold} | Load ${a.load}/${a.maxLoad}${s}${c}${o}`;
    },
    postCommit(a, r) {
      const o = a["core-stats-ref"];
      if (!P1(o))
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
const Io = "mvu-base", F1 = "1.0.0", J1 = 1, W1 = {
  scope: "global",
  criticality: "critical",
  extractionMode: "subapi",
  toggleable: !1,
  defaultEnabled: !0,
  order: 10,
  displayName: "MVU Base Core",
  description: "Universal Masic v8.1.0 core ruleset: fixed/flat containers, 5-atom collapse, dual-track task clocks, baseline collapse loop, hard tail-tags, and NPC roster/lore."
};
function eS(a, r) {
  const o = [];
  for (const [s, c] of Object.entries(a.roles)) {
    const f = c.hpCurrent !== void 0 && c.hpMax !== void 0 ? ` | HP:${c.hpCurrent}/${c.hpMax}` : "", d = a.loreLog.filter((g) => g.name === s).slice(-3).map((g) => `[${g.time}] ${g.text}`).join("；"), m = [
      `角色 ${s}：${c.camp} | ${c.panel}${f} | 好感:${c.affinity} | 状态:${c.status}`,
      ...d ? [`近期履历：${d}`] : []
    ].join(`
`);
    o.push({
      id: `${Io}:role:${s}`,
      pluginId: Io,
      scope: "global",
      keys: [s],
      priority: 40,
      content: m,
      tags: ["role", c.camp]
    });
  }
  return o;
}
const tS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), nS = /* @__PURE__ */ new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]), qh = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), zp = /[（(]\s*护盾\s*[）)]/, aS = /[（(]\s*载具\s*[）)]/, Up = /[（(]\s*战时\s*[）)]/, Lp = /[（(]\s*负面\s*[）)]/, lS = /[（(]\s*永久\s*[）)]/, iS = /[（(]\s*底线\s*[）)]/, oS = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, $p = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, Hp = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, Bp = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function nn(a) {
  return tS.has(a);
}
function td(a) {
  return lS.test(a);
}
function qp(a) {
  return zp.test(a);
}
function Ip(a) {
  return aS.test(a);
}
function rS(a) {
  return !td(a) && (zp.test(a) || Up.test(a));
}
function uS(a) {
  return !td(a) && (Lp.test(a) || Up.test(a));
}
function sS(a) {
  return Lp.test(a);
}
function Uu(a) {
  const r = a.replace(iS, "").trim();
  return r.length > 0 ? r : a.trim();
}
function Pf(a) {
  return a.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function Vp(a) {
  const r = a.match($p);
  if (r && r[2] !== void 0)
    return { value: Number(r[2]), kind: "named" };
  const o = a.match(Hp);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "lead" };
  const s = a.match(Bp);
  return s && s[2] !== void 0 ? { value: Number(s[2]), kind: "unit" } : null;
}
function cS(a, r, o) {
  const s = Math.max(0, Math.floor(o)), c = r.kind === "named" ? $p : r.kind === "lead" ? Hp : Bp;
  return a.replace(c, (f, d) => `${d}${String(s)}`);
}
function Lu(a) {
  const r = a.trim(), o = r.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? r.slice(o[0].length) : r, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: r, quality: s, core: m, note: g };
}
function wn(a, r, o = !1) {
  if (!r)
    return null;
  if (Object.prototype.hasOwnProperty.call(a, r))
    return r;
  const s = Lu(r);
  if (!s.core)
    return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = Lu(f);
    d.core === s.core && (s.quality && d.quality && s.quality !== d.quality || o && s.note && d.note && s.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function Gp(a) {
  const r = a.trim();
  if (nS.has(r.toLowerCase()) || oS.test(r))
    return !0;
  if (qp(r) || Ip(r)) {
    const o = Vp(r);
    if (!o || !Number.isFinite(o.value) || o.value <= 0)
      return !0;
  }
  return !1;
}
function fS(a, r) {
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
        tags: c.map(([d, m]) => `${sS(m) ? "⚠ " : ""}${d}: ${m}`)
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
    panelId: `${Io}-panel`,
    pluginId: Io,
    title: "基础档案与环境",
    subtitle: a.env.location,
    order: 10,
    badge: `💰${a.gold}`,
    sections: s
  };
}
const dS = [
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
`), mS = [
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
`), Yu = 32, Xu = 20, Qu = 24, Ku = 32, Pu = 8, Zu = 20;
function On(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Yt(a, r, o, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < r || c > o ? { ok: !1, reason: `${s} out of range [${r}, ${o}]` } : { ok: !0, value: c };
}
function pa(a, r, o) {
  return typeof a != "string" ? { ok: !1, reason: `${o} must be a string` } : a.length > r ? { ok: !1, reason: `${o} exceeds max length ${r}` } : { ok: !0, value: a };
}
function wo(a, r, o) {
  const s = Object.keys(a);
  if (s.length > r)
    return `${o} exceeds max entries (${r})`;
  for (const c of s)
    if (nn(c) || c.trim().length === 0 || c.length > 80)
      return `${o} contains invalid or forbidden key '${c}'`;
  return null;
}
function gS(a) {
  if (!On(a))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let r;
  if (a.env !== void 0) {
    if (!On(a.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const b of ["time", "location", "currentGoal", "locationNote"])
      if (a.env[b] !== void 0) {
        const S = pa(a.env[b], 160, `env.${b}`);
        if (!S.ok) return S;
        y[b] = S.value;
      }
    r = y;
  }
  let o;
  if (a.protagonistName !== void 0) {
    const y = pa(a.protagonistName, 60, "protagonistName");
    if (!y.ok) return y;
    o = y.value;
  }
  let s;
  if (a.goldDelta !== void 0) {
    const y = Yt(a.goldDelta, -1e6, 1e6, "goldDelta");
    if (!y.ok) return y;
    s = y.value;
  }
  let c;
  if (a.goldSet !== void 0) {
    const y = Yt(a.goldSet, 0, 1e8, "goldSet");
    if (!y.ok) return y;
    c = y.value;
  }
  let f;
  if (a.baselineMeters !== void 0) {
    if (!On(a.baselineMeters))
      return { ok: !1, reason: "baselineMeters must be a plain object" };
    const y = wo(a.baselineMeters, Pu, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [b, S] of Object.entries(a.baselineMeters)) {
      if (!On(S))
        return { ok: !1, reason: `baselineMeters.${b} must be an object` };
      const M = {};
      if (S.current !== void 0) {
        const _ = Yt(S.current, 0, 1e4, `baselineMeters.${b}.current`);
        if (!_.ok) return _;
        M.current = _.value;
      }
      if (S.delta !== void 0) {
        const _ = Yt(S.delta, -1e4, 1e4, `baselineMeters.${b}.delta`);
        if (!_.ok) return _;
        M.delta = _.value;
      }
      if (S.max !== void 0) {
        const _ = Yt(S.max, 1, 1e4, `baselineMeters.${b}.max`);
        if (!_.ok) return _;
        M.max = _.value;
      }
      f[b] = M;
    }
  }
  let d;
  if (a.buffsSet !== void 0) {
    if (!On(a.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = wo(a.buffsSet, Yu, "buffsSet");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [b, S] of Object.entries(a.buffsSet))
      if (S === null)
        d[b] = null;
      else {
        const M = pa(S, 180, `buffsSet.${b}`);
        if (!M.ok) return M;
        d[b] = M.value;
      }
  }
  let m;
  if (a.tasksSet !== void 0) {
    if (!On(a.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = wo(a.tasksSet, Xu, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [b, S] of Object.entries(a.tasksSet)) {
      if (S === null) {
        m[b] = null;
        continue;
      }
      if (!On(S))
        return { ok: !1, reason: `tasksSet.${b} must be an object or null` };
      const M = {};
      if (S.progress !== void 0) {
        const _ = Yt(S.progress, 0, 100, `tasksSet.${b}.progress`);
        if (!_.ok) return _;
        M.progress = _.value;
      }
      if (S.progressDelta !== void 0) {
        const _ = Yt(S.progressDelta, -100, 100, `tasksSet.${b}.progressDelta`);
        if (!_.ok) return _;
        M.progressDelta = _.value;
      }
      if (S.maxProgress !== void 0) {
        const _ = Yt(S.maxProgress, 1, 100, `tasksSet.${b}.maxProgress`);
        if (!_.ok) return _;
        M.maxProgress = _.value;
      }
      if (S.risk !== void 0) {
        const _ = Yt(S.risk, 0, 100, `tasksSet.${b}.risk`);
        if (!_.ok) return _;
        M.risk = _.value;
      }
      if (S.riskDelta !== void 0) {
        const _ = Yt(S.riskDelta, -100, 100, `tasksSet.${b}.riskDelta`);
        if (!_.ok) return _;
        M.riskDelta = _.value;
      }
      if (S.maxRisk !== void 0) {
        const _ = Yt(S.maxRisk, 1, 100, `tasksSet.${b}.maxRisk`);
        if (!_.ok) return _;
        M.maxRisk = _.value;
      }
      if (S.note !== void 0) {
        const _ = pa(S.note, 160, `tasksSet.${b}.note`);
        if (!_.ok) return _;
        M.note = _.value;
      }
      m[b] = M;
    }
  }
  let g;
  if (a.rolesSet !== void 0) {
    if (!On(a.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = wo(a.rolesSet, Qu, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [b, S] of Object.entries(a.rolesSet)) {
      if (S === null) {
        g[b] = null;
        continue;
      }
      if (!On(S))
        return { ok: !1, reason: `rolesSet.${b} must be an object or null` };
      const M = {};
      if (S.camp !== void 0) {
        if (S.camp !== "友方" && S.camp !== "敌方" && S.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${b}.camp must be 友方|敌方|中立` };
        M.camp = S.camp;
      }
      if (S.panel !== void 0) {
        const _ = pa(S.panel, 80, `rolesSet.${b}.panel`);
        if (!_.ok) return _;
        M.panel = _.value;
      }
      if (S.hpCurrent !== void 0) {
        const _ = Yt(S.hpCurrent, 0, 1e5, `rolesSet.${b}.hpCurrent`);
        if (!_.ok) return _;
        M.hpCurrent = _.value;
      }
      if (S.hpMax !== void 0) {
        const _ = Yt(S.hpMax, 1, 1e5, `rolesSet.${b}.hpMax`);
        if (!_.ok) return _;
        M.hpMax = _.value;
      }
      if (S.affinity !== void 0) {
        const _ = Yt(S.affinity, -100, 100, `rolesSet.${b}.affinity`);
        if (!_.ok) return _;
        M.affinity = _.value;
      }
      if (S.affinityDelta !== void 0) {
        const _ = Yt(S.affinityDelta, -100, 100, `rolesSet.${b}.affinityDelta`);
        if (!_.ok) return _;
        M.affinityDelta = _.value;
      }
      if (S.status !== void 0) {
        const _ = pa(S.status, 120, `rolesSet.${b}.status`);
        if (!_.ok) return _;
        M.status = _.value;
      }
      g[b] = M;
    }
  }
  let p;
  if (a.skillsSet !== void 0) {
    if (!On(a.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = wo(a.skillsSet, Ku, "skillsSet");
    if (y) return { ok: !1, reason: y };
    p = {};
    for (const [b, S] of Object.entries(a.skillsSet))
      if (S === null)
        p[b] = null;
      else {
        const M = pa(S, 180, `skillsSet.${b}`);
        if (!M.ok) return M;
        p[b] = M.value;
      }
  }
  let h;
  if (a.loreAdd !== void 0) {
    if (!Array.isArray(a.loreAdd) || a.loreAdd.length > 8)
      return { ok: !1, reason: "loreAdd must be an array of at most 8 entries" };
    h = [];
    for (let y = 0; y < a.loreAdd.length; y++) {
      const b = a.loreAdd[y];
      if (!On(b))
        return { ok: !1, reason: `loreAdd[${y}] must be an object` };
      const S = pa(b.name, 60, `loreAdd[${y}].name`);
      if (!S.ok || S.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const M = pa(b.text, 120, `loreAdd[${y}].text`);
      if (!M.ok || M.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].text must be a non-empty string` };
      h.push({ name: S.value.trim(), text: M.value.trim() });
    }
  }
  return {
    ok: !0,
    value: {
      ...r !== void 0 ? { env: r } : {},
      ...o !== void 0 ? { protagonistName: o } : {},
      ...s !== void 0 ? { goldDelta: s } : {},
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
const Ih = /倒地|濒死/, vS = /倒地|濒死|战后负伤/;
function Yp() {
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
function tn(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function He(a, r, o) {
  return Number.isFinite(a) ? Math.max(r, Math.min(o, Math.round(a))) : r;
}
function Fn(a, r) {
  const o = Object.keys(a);
  if (o.length <= r)
    return a;
  const s = {};
  for (const c of o.slice(o.length - r)) {
    const f = a[c];
    f !== void 0 && (s[c] = f);
  }
  return s;
}
function hS(a) {
  const r = Yp();
  if (!tn(a))
    return r;
  let o = r.env;
  tn(a.env) && (o = {
    time: typeof a.env.time == "string" && a.env.time.trim().length > 0 ? a.env.time.slice(0, 160) : r.env.time,
    location: typeof a.env.location == "string" && a.env.location.trim().length > 0 ? Pf(a.env.location.slice(0, 160)) : r.env.location,
    currentGoal: typeof a.env.currentGoal == "string" ? a.env.currentGoal.slice(0, 160) : r.env.currentGoal,
    locationNote: typeof a.env.locationNote == "string" ? a.env.locationNote.slice(0, 160) : r.env.locationNote
  });
  const s = typeof a.protagonistName == "string" && a.protagonistName.trim().length > 0 ? a.protagonistName.trim().slice(0, 60) : r.protagonistName, c = typeof a.gold == "number" && Number.isFinite(a.gold) ? He(a.gold, 0, 1e8) : r.gold, f = {};
  if (tn(a.baselineMeters))
    for (const [b, S] of Object.entries(a.baselineMeters)) {
      if (nn(b) || !tn(S)) continue;
      const M = typeof S.max == "number" && Number.isFinite(S.max) ? He(S.max, 1, 1e4) : 10, _ = typeof S.current == "number" && Number.isFinite(S.current) ? He(S.current, 0, M) : M;
      f[b] = {
        key: b,
        displayName: typeof S.displayName == "string" && S.displayName.trim().length > 0 ? S.displayName.trim() : Uu(b),
        current: _,
        max: M
      };
    }
  const d = {};
  if (tn(a.buffs))
    for (const [b, S] of Object.entries(a.buffs))
      nn(b) || typeof S != "string" || Gp(S) || (d[b] = S.slice(0, 180));
  const m = {};
  if (tn(a.tasks))
    for (const [b, S] of Object.entries(a.tasks)) {
      if (nn(b) || !tn(S)) continue;
      const M = typeof S.maxProgress == "number" ? He(S.maxProgress, 1, 100) : 3, _ = typeof S.maxRisk == "number" ? He(S.maxRisk, 1, 100) : 3;
      m[b] = {
        progress: typeof S.progress == "number" ? He(S.progress, 0, M) : 0,
        maxProgress: M,
        risk: typeof S.risk == "number" ? He(S.risk, 0, _) : 0,
        maxRisk: _,
        note: typeof S.note == "string" ? S.note.slice(0, 160) : ""
      };
    }
  const g = {};
  if (tn(a.roles))
    for (const [b, S] of Object.entries(a.roles)) {
      if (nn(b) || !tn(S)) continue;
      const M = S.camp === "友方" || S.camp === "敌方" || S.camp === "中立" ? S.camp : "中立", _ = typeof S.hpMax == "number" && Number.isFinite(S.hpMax) ? He(S.hpMax, 1, 1e5) : void 0, z = typeof S.hpCurrent == "number" && Number.isFinite(S.hpCurrent) ? He(S.hpCurrent, 0, _ ?? 1e5) : void 0;
      g[b] = {
        camp: M,
        panel: typeof S.panel == "string" ? S.panel.slice(0, 80) : "平民",
        ...z !== void 0 ? { hpCurrent: z } : {},
        ..._ !== void 0 ? { hpMax: _ } : {},
        affinity: typeof S.affinity == "number" ? He(S.affinity, -100, 100) : 0,
        status: typeof S.status == "string" ? S.status.slice(0, 120) : "在场"
      };
    }
  const p = {};
  if (tn(a.skills))
    for (const [b, S] of Object.entries(a.skills))
      nn(b) || typeof S != "string" || S.trim().length === 0 || (p[b] = S.slice(0, 180));
  const h = [];
  if (Array.isArray(a.loreLog))
    for (const b of a.loreLog.slice(-Zu))
      tn(b) && typeof b.name == "string" && typeof b.text == "string" && h.push({
        name: b.name.slice(0, 60),
        text: b.text.slice(0, 120),
        time: typeof b.time == "string" ? b.time.slice(0, 60) : ""
      });
  const y = tn(a.config) && typeof a.config.autoBaselineCollapse == "boolean" ? a.config.autoBaselineCollapse : r.config.autoBaselineCollapse;
  return {
    env: o,
    protagonistName: s,
    gold: c,
    baselineMeters: Fn(f, Pu),
    buffs: Fn(d, Yu),
    tasks: Fn(m, Xu),
    roles: Fn(g, Qu),
    skills: Fn(p, Ku),
    loreLog: h,
    config: { autoBaselineCollapse: y }
  };
}
function Xp(a, r) {
  if (Object.prototype.hasOwnProperty.call(a, r))
    return r;
  const o = Uu(r), s = Object.keys(a).filter((c) => Uu(c) === o);
  return s.length === 1 && s[0] !== void 0 ? s[0] : r;
}
function Qp(a, r, o, s) {
  if (!s)
    return { events: [], cues: [] };
  const c = [], f = [];
  for (const d of Object.values(r)) {
    const m = `${d.displayName}归零`;
    if (d.current <= 0) {
      const g = a[d.key], p = !g || g.current > 0;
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
function Nl(a) {
  const r = {};
  for (const [o, s] of Object.entries(a))
    nn(o) || Gp(s) || (r[o] = s);
  return Fn(r, Yu);
}
function pS(a, r) {
  const o = a.trim();
  if (o === "主角") return !0;
  const s = Lu(o).core, c = Lu(r).core;
  return !!(c && (o === r || s === c));
}
function Kp(a, r, o) {
  var M, _, z, J;
  const s = {
    time: ((M = r.env) == null ? void 0 : M.time) !== void 0 && !qh.has(r.env.time.trim()) ? r.env.time.trim() : a.env.time,
    location: ((_ = r.env) == null ? void 0 : _.location) !== void 0 && !qh.has(r.env.location.trim()) ? Pf(r.env.location) : Pf(a.env.location),
    currentGoal: ((z = r.env) == null ? void 0 : z.currentGoal) !== void 0 ? r.env.currentGoal.trim() : a.env.currentGoal,
    locationNote: ((J = r.env) == null ? void 0 : J.locationNote) !== void 0 ? r.env.locationNote.trim() : a.env.locationNote
  }, c = r.protagonistName !== void 0 && r.protagonistName.trim().length > 0 ? r.protagonistName.trim() : a.protagonistName;
  let f = a.gold;
  r.goldSet !== void 0 ? f = He(r.goldSet, 0, 1e8) : r.goldDelta !== void 0 && (f = He(a.gold + r.goldDelta, 0, 1e8));
  const d = { ...a.baselineMeters };
  if (r.baselineMeters)
    for (const [C, E] of Object.entries(r.baselineMeters)) {
      if (nn(C)) continue;
      const $ = Xp(d, C), B = d[$], Q = E.max !== void 0 ? He(E.max, 1, 1e4) : (B == null ? void 0 : B.max) ?? 10;
      let V = (B == null ? void 0 : B.current) ?? Q;
      E.current !== void 0 ? V = He(E.current, 0, Q) : E.delta !== void 0 ? V = He(V + E.delta, 0, Q) : V = He(V, 0, Q), d[$] = {
        key: $,
        displayName: (B == null ? void 0 : B.displayName) ?? Uu($),
        current: V,
        max: Q
      };
    }
  const m = { ...a.buffs };
  if (r.buffsSet) {
    for (const [C, E] of Object.entries(r.buffsSet))
      if (!nn(C))
        if (E === null) {
          const $ = wn(m, C, !1);
          $ && delete m[$];
        } else {
          const $ = wn(m, C, !0);
          m[$ ?? C] = E;
        }
  }
  const g = Qp(
    a.baselineMeters,
    d,
    m,
    a.config.autoBaselineCollapse
  ), p = { ...a.tasks };
  if (r.tasksSet)
    for (const [C, E] of Object.entries(r.tasksSet)) {
      if (nn(C)) continue;
      if (E === null) {
        const ie = wn(p, C, !1);
        ie && delete p[ie];
        continue;
      }
      const $ = wn(p, C, !0) ?? C, B = p[$], Q = E.maxProgress !== void 0 ? He(E.maxProgress, 1, 100) : (B == null ? void 0 : B.maxProgress) ?? 3, V = E.maxRisk !== void 0 ? He(E.maxRisk, 1, 100) : (B == null ? void 0 : B.maxRisk) ?? 3, D = E.progress !== void 0 ? He(E.progress, 0, Q) : He(((B == null ? void 0 : B.progress) ?? 0) + (E.progressDelta ?? 0), 0, Q), ue = E.risk !== void 0 ? He(E.risk, 0, V) : He(((B == null ? void 0 : B.risk) ?? 0) + (E.riskDelta ?? 0), 0, V);
      p[$] = {
        progress: D,
        maxProgress: Q,
        risk: ue,
        maxRisk: V,
        note: E.note !== void 0 ? E.note : (B == null ? void 0 : B.note) ?? ""
      };
    }
  const h = { ...a.roles };
  if (r.rolesSet)
    for (const [C, E] of Object.entries(r.rolesSet)) {
      if (nn(C) || pS(C, c)) continue;
      if (E === null) {
        const ue = wn(h, C, !1);
        ue && delete h[ue];
        continue;
      }
      const $ = wn(h, C, !0) ?? C, B = h[$], Q = E.hpMax !== void 0 ? He(E.hpMax, 1, 1e5) : B == null ? void 0 : B.hpMax, V = E.hpCurrent !== void 0 ? He(E.hpCurrent, 0, Q ?? 1e5) : (B == null ? void 0 : B.hpCurrent) !== void 0 && Q !== void 0 ? He(B.hpCurrent, 0, Q) : B == null ? void 0 : B.hpCurrent, D = E.affinity !== void 0 ? He(E.affinity, -100, 100) : He(((B == null ? void 0 : B.affinity) ?? 0) + (E.affinityDelta ?? 0), -100, 100);
      h[$] = {
        camp: E.camp ?? (B == null ? void 0 : B.camp) ?? "中立",
        panel: E.panel ?? (B == null ? void 0 : B.panel) ?? "平民",
        ...V !== void 0 ? { hpCurrent: V } : {},
        ...Q !== void 0 ? { hpMax: Q } : {},
        affinity: D,
        status: E.status ?? (B == null ? void 0 : B.status) ?? "在场"
      };
    }
  const y = { ...a.skills };
  if (r.skillsSet) {
    for (const [C, E] of Object.entries(r.skillsSet))
      if (!nn(C))
        if (E === null || E.trim().length === 0) {
          const $ = wn(y, C, !1);
          $ && delete y[$];
        } else {
          const $ = wn(y, C, !0);
          y[$ ?? C] = E;
        }
  }
  const b = [...a.loreLog];
  if (r.loreAdd && r.loreAdd.length > 0)
    for (const C of r.loreAdd)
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
      baselineMeters: Fn(d, Pu),
      buffs: Nl(m),
      tasks: Fn(p, Xu),
      roles: Fn(h, Qu),
      skills: Fn(y, Ku),
      loreLog: b.slice(-Zu),
      config: a.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function yS(a, r, o) {
  const s = Kp(a, r);
  return s.rejected ? a : s.nextState;
}
function bS(a, r, o, s) {
  if (r === "adjust_gold") {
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
      nextState: { ...a, gold: He(f, 0, 1e8) },
      actionFacts: [m]
    };
  }
  if (r === "advance_task_clock") {
    const c = typeof o.taskId == "string" ? o.taskId.trim() : "";
    if (!c || nn(c))
      return { rejected: !0, reason: "advance_task_clock requires a valid taskId" };
    const f = a.tasks[c];
    if (!f)
      return { rejected: !0, reason: `Task clock not found: ${c}` };
    const d = typeof o.progressDelta == "number" && Number.isFinite(o.progressDelta) ? Math.round(o.progressDelta) : 0, m = typeof o.riskDelta == "number" && Number.isFinite(o.riskDelta) ? Math.round(o.riskDelta) : 0, g = {
      ...f,
      progress: He(f.progress + d, 0, f.maxProgress),
      risk: He(f.risk + m, 0, f.maxRisk),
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
  if (r === "adjust_baseline") {
    const c = typeof o.key == "string" ? o.key.trim() : "", f = o.delta;
    if (!c || nn(c) || typeof f != "number" || !Number.isFinite(f))
      return { rejected: !0, reason: "adjust_baseline requires valid key and finite delta" };
    const d = Xp(a.baselineMeters, c), m = a.baselineMeters[d];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${c}` };
    const g = He(m.current + f, 0, m.max), p = {
      ...a.baselineMeters,
      [d]: { ...m, current: g }
    }, h = { ...a.buffs }, y = Qp(
      a.baselineMeters,
      p,
      h,
      a.config.autoBaselineCollapse
    );
    return {
      nextState: {
        ...a,
        baselineMeters: p,
        buffs: Nl(h)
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
  if (r === "add_lore") {
    const c = typeof o.name == "string" ? o.name.trim().slice(0, 60) : "", f = typeof o.text == "string" ? o.text.trim().slice(0, 120) : "";
    if (!c || !f)
      return { rejected: !0, reason: "add_lore requires non-empty name and text" };
    const d = [...a.loreLog, { name: c, text: f, time: a.env.time }].slice(-Zu);
    return {
      nextState: { ...a, loreLog: d },
      actionFacts: [{ summary: `Lore(${c}): ${f}`, tags: ["lore"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported mvu-base action: ${r}` };
}
function xS(a, r, o) {
  if (r.type === "mvu.gold.delta") {
    const s = r.payload.delta;
    if (typeof s != "number" || !Number.isFinite(s))
      return { rejected: !0, reason: "mvu.gold.delta requires finite numeric delta" };
    const c = Math.round(a.gold + s);
    return c < 0 ? {
      rejected: !0,
      reason: `Insufficient gold for transaction: have ${a.gold}, delta ${Math.round(s)}`
    } : {
      nextState: { ...a, gold: He(c, 0, 1e8) }
    };
  }
  if (r.type === "mvu.buffs.absorb_damage") {
    const s = r.payload.amount;
    if (typeof s != "number" || !Number.isFinite(s) || s <= 0)
      return { nextState: a };
    let c = Math.round(s);
    const f = { ...a.buffs }, d = [], m = (p, h) => {
      for (const [y, b] of Object.entries(f)) {
        if (c <= 0) break;
        if (!p(b)) continue;
        const S = Vp(b);
        !S || !Number.isFinite(S.value) || S.value <= 0 || (S.value > c ? (f[y] = cS(b, S, S.value - c), c = 0) : (c -= S.value, delete f[y], h && d.push(y)));
      }
    };
    m(qp, !1), c > 0 && m(Ip, !0);
    const g = d.length > 0 ? [
      {
        type: "mvu.vehicle.broken",
        payload: { brokenVehicles: d }
      }
    ] : [];
    return {
      nextState: { ...a, buffs: Nl(f) },
      ...g.length > 0 ? { events: g } : {}
    };
  }
  if (r.type === "combat.closed") {
    const s = {};
    for (const [d, m] of Object.entries(a.buffs))
      rS(m) || (s[d] = m);
    const c = { ...a.roles }, f = r.payload.allies;
    if (tn(f))
      for (const [d, m] of Object.entries(f)) {
        if (!tn(m)) continue;
        const g = wn(c, d, !1);
        if (!g) continue;
        const p = c[g];
        if (!p) continue;
        const h = typeof m.hp == "number" && Number.isFinite(m.hp) ? Math.max(0, Math.round(m.hp)) : void 0, y = typeof m.maxHp == "number" && Number.isFinite(m.maxHp) ? Math.max(1, Math.round(m.maxHp)) : p.hpMax;
        if (h === void 0) continue;
        let b = p.status;
        h <= 0 && !Ih.test(b) ? b = "倒地濒死" : h > 0 && Ih.test(b) && (b = "战后负伤"), c[g] = {
          ...p,
          hpCurrent: h,
          ...y !== void 0 ? { hpMax: y } : {},
          status: b
        };
      }
    return {
      nextState: {
        ...a,
        buffs: Nl(s),
        roles: c
      }
    };
  }
  if (r.type === "combat.downed")
    return "重伤虚弱" in a.buffs ? { nextState: a } : {
      nextState: {
        ...a,
        buffs: Nl({ ...a.buffs, 重伤虚弱: "全检定-3(负面)" })
      }
    };
  if (r.type === "combat.rest.long") {
    const s = {};
    for (const [f, d] of Object.entries(a.buffs))
      uS(d) || (s[f] = d);
    const c = { ...a.roles };
    for (const [f, d] of Object.entries(c)) {
      if (d.camp !== "友方" || d.hpMax === void 0) continue;
      const m = vS.test(d.status) ? "休整完毕" : d.status;
      c[f] = {
        ...d,
        hpCurrent: d.hpMax,
        status: m
      };
    }
    return {
      nextState: {
        ...a,
        buffs: Nl(s),
        roles: c
      }
    };
  }
  if (r.type === "items.carrier.depleted") {
    const s = typeof r.payload.coreName == "string" ? r.payload.coreName.trim() : "";
    if (!s)
      return { nextState: a };
    const c = { ...a.skills }, f = wn(c, s, !1);
    f && delete c[f];
    const d = { ...a.buffs }, m = wn(d, s, !1);
    return m && d[m] !== void 0 && td(d[m]) && delete d[m], {
      nextState: {
        ...a,
        skills: c,
        buffs: Nl(d)
      }
    };
  }
  return { nextState: a };
}
function SS(a) {
  const r = [
    `${a.env.time} | ${a.env.location}`,
    `目标:${a.env.currentGoal}`,
    `金钱:${a.gold}`
  ], o = Object.values(a.baselineMeters);
  o.length > 0 && r.push(
    `底线:${o.map((f) => `${f.displayName}${f.current}/${f.max}`).join(",")}`
  );
  const s = Object.keys(a.buffs);
  s.length > 0 && r.push(`Buff:${s.slice(0, 6).join(",")}`);
  const c = Object.entries(a.tasks);
  return c.length > 0 && r.push(
    `任务:${c.slice(0, 4).map(([f, d]) => `${f}(${d.progress}/${d.maxProgress}|险${d.risk}/${d.maxRisk})`).join(",")}`
  ), r.join(" | ");
}
function ES() {
  return {
    id: Io,
    version: F1,
    schemaVersion: J1,
    manifest: W1,
    gmPrompt: dS,
    initialState: Yp,
    migrate: (a) => hS(a),
    extractionSpec: {
      promptHint: mS,
      collectionCaps: {
        buffs: Yu,
        tasks: Xu,
        roles: Qu,
        skills: Ku,
        baselineMeters: Pu,
        loreLog: Zu
      },
      validate: gS
    },
    reduce: yS,
    reduceV2: Kp,
    handleAction: bS,
    handleEvent: xS,
    buildCodexEntries: eS,
    buildDeclarativePanel: fS,
    formatSummary: SS
  };
}
const Vo = "d20-combat", _S = "1.0.0", CS = 1, AS = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 20,
  displayName: "D20 Combat & Progression",
  description: "Masic v8.1.0 D20 combat, AC/DC derivation, shield/vehicle absorption, 20-level EXP progression, swarm collapse, and short/long rest mechanics."
};
function TS(a, r) {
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
      id: `${Vo}:active_encounter`,
      pluginId: Vo,
      scope: "global",
      keys: ["战斗", ...Object.keys(a.encounter.enemies)],
      alwaysOn: !0,
      priority: 90,
      content: c,
      tags: ["combat"]
    }
  ];
}
const nd = 2, ad = 12, Pp = "无(徒手1d4钝击|力或敏)", $u = "无(基础AC10+敏调)", MS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function ki(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Rt(a, r, o, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < r || c > o ? { ok: !1, reason: `${s} out of range [${r}, ${o}]` } : { ok: !0, value: c };
}
function Ho(a, r, o) {
  return typeof a != "string" ? { ok: !1, reason: `${o} must be a string` } : a.length > r ? { ok: !1, reason: `${o} exceeds max length ${r}` } : { ok: !0, value: a };
}
function Vh(a, r, o) {
  if (!ki(a))
    return { ok: !1, reason: `${o} must be a plain object` };
  const s = Object.keys(a);
  if (s.length > r)
    return { ok: !1, reason: `${o} exceeds cap (${r})` };
  const c = {};
  for (const f of s) {
    if (MS.has(f) || f.trim().length === 0 || f.length > 60)
      return { ok: !1, reason: `${o} has invalid key '${f}'` };
    const d = a[f];
    if (d === null) {
      c[f] = null;
      continue;
    }
    if (!ki(d))
      return { ok: !1, reason: `${o}.${f} must be an object or null` };
    const m = {};
    if (d.hp !== void 0) {
      const g = Rt(d.hp, 0, 1e5, `${o}.${f}.hp`);
      if (!g.ok) return g;
      m.hp = g.value;
    }
    if (d.hpDelta !== void 0) {
      const g = Rt(d.hpDelta, -1e5, 1e5, `${o}.${f}.hpDelta`);
      if (!g.ok) return g;
      m.hpDelta = g.value;
    }
    if (d.maxHp !== void 0) {
      const g = Rt(d.maxHp, 1, 1e5, `${o}.${f}.maxHp`);
      if (!g.ok) return g;
      m.maxHp = g.value;
    }
    if (d.ac !== void 0) {
      const g = Rt(d.ac, 0, 60, `${o}.${f}.ac`);
      if (!g.ok) return g;
      m.ac = g.value;
    }
    if (d.dc !== void 0) {
      const g = Rt(d.dc, 0, 60, `${o}.${f}.dc`);
      if (!g.ok) return g;
      m.dc = g.value;
    }
    if (d.action !== void 0) {
      const g = Ho(d.action, 140, `${o}.${f}.action`);
      if (!g.ok) return g;
      m.action = g.value;
    }
    if (d.status !== void 0) {
      const g = Ho(d.status, 100, `${o}.${f}.status`);
      if (!g.ok) return g;
      m.status = g.value;
    }
    if (d.count !== void 0) {
      const g = Rt(d.count, 0, 999, `${o}.${f}.count`);
      if (!g.ok) return g;
      m.count = g.value;
    }
    if (d.maxCount !== void 0) {
      const g = Rt(d.maxCount, 1, 999, `${o}.${f}.maxCount`);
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
function NS(a) {
  if (!ki(a))
    return { ok: !1, reason: "d20-combat delta must be a plain object" };
  let r;
  if (a.damage !== void 0) {
    const _ = Rt(a.damage, 0, 1e5, "damage");
    if (!_.ok) return _;
    r = _.value;
  }
  let o;
  if (a.bypassShield !== void 0) {
    if (typeof a.bypassShield != "boolean")
      return { ok: !1, reason: "bypassShield must be a boolean" };
    o = a.bypassShield;
  }
  let s;
  if (a.heal !== void 0) {
    const _ = Rt(a.heal, 0, 1e5, "heal");
    if (!_.ok) return _;
    s = _.value;
  }
  let c;
  if (a.hpDelta !== void 0) {
    const _ = Rt(a.hpDelta, -1e5, 1e5, "hpDelta");
    if (!_.ok) return _;
    c = _.value;
  }
  let f;
  if (a.mpDelta !== void 0) {
    const _ = Rt(a.mpDelta, -1e4, 1e4, "mpDelta");
    if (!_.ok) return _;
    f = _.value;
  }
  let d;
  if (a.mpSet !== void 0) {
    const _ = Rt(a.mpSet, 0, 1e4, "mpSet");
    if (!_.ok) return _;
    d = _.value;
  }
  let m;
  if (a.expDelta !== void 0) {
    const _ = Rt(a.expDelta, 0, 5e5, "expDelta");
    if (!_.ok) return _;
    m = _.value;
  }
  let g;
  if (a.pbSet !== void 0) {
    const _ = Rt(a.pbSet, 0, 20, "pbSet");
    if (!_.ok) return _;
    g = _.value;
  }
  let p;
  if (a.roleTitle !== void 0) {
    const _ = Ho(a.roleTitle, 60, "roleTitle");
    if (!_.ok) return _;
    p = _.value;
  }
  let h;
  if (a.weapon !== void 0) {
    const _ = Ho(a.weapon, 120, "weapon");
    if (!_.ok) return _;
    h = _.value;
  }
  let y;
  if (a.armor !== void 0) {
    const _ = Ho(a.armor, 120, "armor");
    if (!_.ok) return _;
    y = _.value;
  }
  let b;
  if (a.attributes !== void 0) {
    if (!ki(a.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const _ = {};
    for (const z of ["str", "dex", "con", "int", "wis", "cha"])
      if (a.attributes[z] !== void 0) {
        const J = Rt(a.attributes[z], 1, 30, `attributes.${z}`);
        if (!J.ok) return J;
        _[z] = J.value;
      }
    b = _;
  }
  let S;
  if (a.rest !== void 0) {
    if (!ki(a.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (a.rest.mode !== "short" && a.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let _;
    if (a.rest.explicitRoll !== void 0) {
      const z = Rt(a.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!z.ok) return z;
      _ = z.value;
    }
    S = {
      mode: a.rest.mode,
      ..._ !== void 0 ? { explicitRoll: _ } : {}
    };
  }
  let M;
  if (a.encounter !== void 0) {
    if (!ki(a.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const _ = {};
    if (a.encounter.active !== void 0) {
      if (typeof a.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      _.active = a.encounter.active;
    }
    if (a.encounter.round !== void 0) {
      const z = Rt(a.encounter.round, 0, 999, "encounter.round");
      if (!z.ok) return z;
      _.round = z.value;
    }
    if (a.encounter.initiativeOwner !== void 0) {
      const z = a.encounter.initiativeOwner;
      if (z !== "player" && z !== "enemy" && z !== "none")
        return { ok: !1, reason: "encounter.initiativeOwner must be player|enemy|none" };
      _.initiativeOwner = z;
    }
    if (a.encounter.alliesSet !== void 0) {
      const z = Vh(a.encounter.alliesSet, nd, "encounter.alliesSet");
      if (!z.ok) return z;
      _.alliesSet = z.value;
    }
    if (a.encounter.enemiesSet !== void 0) {
      const z = Vh(
        a.encounter.enemiesSet,
        ad,
        "encounter.enemiesSet"
      );
      if (!z.ok) return z;
      _.enemiesSet = z.value;
    }
    if (a.encounter.clear !== void 0) {
      if (typeof a.encounter.clear != "boolean")
        return { ok: !1, reason: "encounter.clear must be boolean" };
      _.clear = a.encounter.clear;
    }
    M = _;
  }
  return {
    ok: !0,
    value: {
      ...r !== void 0 ? { damage: r } : {},
      ...o !== void 0 ? { bypassShield: o } : {},
      ...s !== void 0 ? { heal: s } : {},
      ...c !== void 0 ? { hpDelta: c } : {},
      ...f !== void 0 ? { mpDelta: f } : {},
      ...d !== void 0 ? { mpSet: d } : {},
      ...m !== void 0 ? { expDelta: m } : {},
      ...g !== void 0 ? { pbSet: g } : {},
      ...p !== void 0 ? { roleTitle: p } : {},
      ...h !== void 0 ? { weapon: h } : {},
      ...y !== void 0 ? { armor: y } : {},
      ...b !== void 0 ? { attributes: b } : {},
      ...S !== void 0 ? { rest: S } : {},
      ...M !== void 0 ? { encounter: M } : {}
    }
  };
}
const Zp = [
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
function Xt(a) {
  return Math.floor((a - 10) / 2);
}
function Fp(a, r, o) {
  return Math.max(0, 8 + Math.max(0, a) + Math.max(Xt(r), Xt(o)));
}
function DS(a, r = Zp) {
  let o = r[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const s of r)
    a >= s.exp && (o = s);
  return o;
}
const Gh = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Rf(a, r, o = null, s = null) {
  const c = a.trim();
  if (!c)
    return null;
  const f = c.match(/(?:基础|固定)?\s*AC\s*(\d+)/i);
  if (!f || f[1] === void 0)
    return null;
  const d = Number(f[1]);
  if (!Number.isFinite(d))
    return null;
  const m = Xt(r.dex), g = c.match(
    /(?:敏调|敏捷调整值|敏捷|DEX)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), p = c.match(
    /(?:力调|体调|智调|感调|魅调|属性调|调整值|STR|CON|INT|WIS|CHA)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), h = g && g[1] !== void 0 ? Number(g[1]) : null, y = p && p[1] !== void 0 ? Number(p[1]) : null, b = /中甲|中护/.test(c), S = /重甲|重护/.test(c), M = h !== null ? h : S ? 0 : b ? 2 : Number.POSITIVE_INFINITY;
  let _ = 0, z = !1, J = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(c) && (!S || h !== null) && (_ += Math.min(m, M), z = !0);
  const C = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: Xt(r.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: Xt(r.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: Xt(r.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: Xt(r.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: Xt(r.cha) }
  ];
  for (const $ of C)
    $.re.test(c) && (_ += $.mod, J = !0);
  !z && J && y !== null && (_ = Math.min(_, y));
  let E = 0;
  if (o) {
    const $ = (B) => {
      if (!B || !s || s.length === 0) return !1;
      for (const Q of s)
        if (Q.length >= 2 && B.includes(Q)) return !0;
      return !1;
    };
    for (const [B, Q] of Object.entries(o)) {
      if (Gh.test(B) || !Q.trim()) continue;
      const V = $(B);
      for (const D of Q.split(/[|｜,，;；\n]+/)) {
        if (!D || Gh.test(D)) continue;
        const ue = V || $(D);
        for (const ie of D.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const ce = ie[1] === "-";
          if (ce && ue) continue;
          const oe = Number(ie[2]) || 0;
          E += ce ? -oe : oe;
        }
      }
    }
  }
  return Math.max(0, d + _ + E);
}
function Jp(a, r, o, s, c = $u) {
  const f = Rf(a, r, o, s);
  return f !== null ? f : Rf(c, r, o, s) ?? Rf($u, r, o, s) ?? Math.max(0, 10 + Xt(r.dex));
}
const kS = /[（(]\s*护盾\s*[）)]/, OS = /[（(]\s*载具\s*[）)]/, wS = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, RS = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, jS = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function Yh(a) {
  const r = a.match(wS);
  if (r && r[2] !== void 0) return Number(r[2]);
  const o = a.match(RS);
  if (o && o[2] !== void 0) return Number(o[2]);
  const s = a.match(jS);
  return s && s[2] !== void 0 ? Number(s[2]) : 0;
}
function zS(a, r) {
  const o = Math.max(0, Math.round(a));
  if (o <= 0 || !r)
    return {
      absorbedByShield: 0,
      absorbedByVehicle: 0,
      overflowToHp: o
    };
  let s = o, c = 0, f = 0;
  for (const d of Object.values(r)) {
    if (s <= 0) break;
    if (!kS.test(d)) continue;
    const m = Yh(d);
    if (m <= 0) continue;
    const g = Math.min(m, s);
    c += g, s -= g;
  }
  for (const d of Object.values(r)) {
    if (s <= 0) break;
    if (!OS.test(d)) continue;
    const m = Yh(d);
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
function Xh(a, r) {
  if (!r || a.maxHp <= 0 || a.hp <= 0)
    return a;
  const o = a.hp <= a.maxHp * 0.5;
  return o && a.status.includes("围攻") ? { ...a, status: a.status.replace("围攻", "崩溃") } : !o && a.status.includes("崩溃") ? { ...a, status: a.status.replace("崩溃", "围攻") } : a;
}
function Di(a, r) {
  const o = Xt(r);
  return `${a} ${r}(${o >= 0 ? "+" : ""}${o})`;
}
function US(a, r) {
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
            Di("力", a.attributes.str),
            Di("敏", a.attributes.dex),
            Di("体", a.attributes.con),
            Di("智", a.attributes.int),
            Di("感", a.attributes.wis),
            Di("魅", a.attributes.cha)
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
    panelId: `${Vo}-panel`,
    pluginId: Vo,
    title: "D20 战斗与成长",
    subtitle: a.encounter.active ? `战中 R${a.encounter.round}` : "非战态",
    order: 20,
    badge: `LV.${a.level} AC${a.ac}`,
    sections: o
  };
}
const LS = [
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
`), $S = [
  "仅抽取战斗与成长源变动（禁手写 AC/DC/升级/脱战清盘善后）：",
  "- damage / bypassShield（常规受击走护盾→载具→HP，穿盾真伤设 bypassShield: true）",
  "- heal / mpDelta / expDelta / pbSet / weapon / armor / attributes",
  "- rest: { mode: 'short'|'long', explicitRoll?: 1..6 }",
  "- encounter: { active?, round?, initiativeOwner?, alliesSet?, enemiesSet?, clear? }（敌方 0HP 自动剔除，全灭自动清盘）"
].join(`
`), wt = {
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
  defaultWeapon: Pp,
  defaultArmor: $u,
  defaultRoleTitle: "冒险者"
}, Ri = {
  active: !1,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};
function Wp() {
  const a = {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10
  };
  return {
    roleTitle: wt.defaultRoleTitle,
    level: 1,
    pb: 2,
    exp: 0,
    hp: 12,
    maxHp: 12,
    mp: 10,
    maxMp: 10,
    ac: 10,
    dc: 10,
    weapon: Pp,
    armor: $u,
    attributes: a,
    encounter: Ri,
    config: wt
  };
}
function Dl(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Ze(a, r, o) {
  return Number.isFinite(a) ? Math.max(r, Math.min(o, Math.round(a))) : r;
}
function HS(a) {
  if (!a) return null;
  const r = a.readNamespace("mvu-base");
  if (!Dl(r) || !Dl(r.buffs)) return null;
  const o = {};
  for (const [s, c] of Object.entries(r.buffs))
    typeof c == "string" && (o[s] = c);
  return o;
}
function BS(a) {
  if (!a) return null;
  const r = a.readNamespace("mvu-base");
  return !Dl(r) || !Dl(r.roles) ? null : new Set(Object.keys(r.roles));
}
function qS(a) {
  const r = [];
  for (const o of Object.keys(a)) {
    const s = o.trim();
    s.length >= 2 && r.push(s);
  }
  return r;
}
function ey(a) {
  const r = {};
  for (const [o, s] of Object.entries(a))
    r[o] = { hp: s.hp, maxHp: s.maxHp };
  return r;
}
function Qh(a, r, o) {
  const s = o.maxHp !== void 0 ? Ze(o.maxHp, 1, 1e5) : (r == null ? void 0 : r.maxHp) ?? 10, c = o.hp !== void 0 ? o.hp : r !== void 0 ? r.hp + (o.hpDelta ?? 0) : s, f = Ze(c, 0, s), d = o.count !== void 0 ? Ze(o.count, 0, 999) : r == null ? void 0 : r.count, m = o.maxCount !== void 0 ? Ze(o.maxCount, 1, 999) : r == null ? void 0 : r.maxCount, g = o.isConstruct !== void 0 ? o.isConstruct : r == null ? void 0 : r.isConstruct;
  return {
    name: a,
    hp: f,
    maxHp: s,
    ac: o.ac !== void 0 ? Ze(o.ac, 0, 60) : (r == null ? void 0 : r.ac) ?? 10,
    dc: o.dc !== void 0 ? Ze(o.dc, 0, 60) : (r == null ? void 0 : r.dc) ?? 10,
    action: o.action ?? (r == null ? void 0 : r.action) ?? "普攻(1d6|钝击|vsAC)",
    status: o.status ?? (r == null ? void 0 : r.status) ?? "正常",
    ...d !== void 0 ? { count: d } : {},
    ...m !== void 0 ? { maxCount: m } : {},
    ...g !== void 0 ? { isConstruct: g } : {}
  };
}
function IS(a) {
  const r = Wp();
  if (!Dl(a))
    return r;
  const o = Dl(a.attributes) ? a.attributes : {}, s = {
    str: typeof o.str == "number" ? Ze(o.str, 1, 30) : r.attributes.str,
    dex: typeof o.dex == "number" ? Ze(o.dex, 1, 30) : r.attributes.dex,
    con: typeof o.con == "number" ? Ze(o.con, 1, 30) : r.attributes.con,
    int: typeof o.int == "number" ? Ze(o.int, 1, 30) : r.attributes.int,
    wis: typeof o.wis == "number" ? Ze(o.wis, 1, 30) : r.attributes.wis,
    cha: typeof o.cha == "number" ? Ze(o.cha, 1, 30) : r.attributes.cha
  }, c = typeof a.maxHp == "number" ? Ze(a.maxHp, 1, 1e5) : r.maxHp, f = typeof a.hp == "number" ? Ze(a.hp, 0, c) : c, d = typeof a.maxMp == "number" ? Ze(a.maxMp, 0, 1e5) : r.maxMp, m = typeof a.mp == "number" ? Ze(a.mp, 0, d) : d, g = typeof a.level == "number" ? Ze(a.level, 1, 20) : r.level, p = typeof a.pb == "number" ? Ze(a.pb, 0, 20) : r.pb, h = typeof a.exp == "number" ? Ze(a.exp, 0, 1e7) : r.exp, y = typeof a.weapon == "string" && a.weapon.trim().length > 0 ? a.weapon.slice(0, 120) : r.weapon, b = typeof a.armor == "string" && a.armor.trim().length > 0 ? a.armor.slice(0, 120) : r.armor, S = typeof a.ac == "number" ? Ze(a.ac, 0, 60) : Jp(b, s, null, null), M = typeof a.dc == "number" ? Ze(a.dc, 0, 60) : Fp(p, s.wis, s.con), _ = Dl(a.config) ? a.config : {}, z = {
    autoCalcAC: typeof _.autoCalcAC == "boolean" ? _.autoCalcAC : wt.autoCalcAC,
    autoCalcDC: typeof _.autoCalcDC == "boolean" ? _.autoCalcDC : wt.autoCalcDC,
    autoCalcConHp: typeof _.autoCalcConHp == "boolean" ? _.autoCalcConHp : wt.autoCalcConHp,
    autoLevelUp: typeof _.autoLevelUp == "boolean" ? _.autoLevelUp : wt.autoLevelUp,
    autoCombatClose: typeof _.autoCombatClose == "boolean" ? _.autoCombatClose : wt.autoCombatClose,
    autoSwarmState: typeof _.autoSwarmState == "boolean" ? _.autoSwarmState : wt.autoSwarmState,
    autoSyncPB: typeof _.autoSyncPB == "boolean" ? _.autoSyncPB : wt.autoSyncPB,
    autoDefaultEquipFill: typeof _.autoDefaultEquipFill == "boolean" ? _.autoDefaultEquipFill : wt.autoDefaultEquipFill,
    autoEnemyZeroPrune: typeof _.autoEnemyZeroPrune == "boolean" ? _.autoEnemyZeroPrune : wt.autoEnemyZeroPrune,
    autoProtagonistZeroDown: typeof _.autoProtagonistZeroDown == "boolean" ? _.autoProtagonistZeroDown : wt.autoProtagonistZeroDown,
    autoRestFormula: typeof _.autoRestFormula == "boolean" ? _.autoRestFormula : wt.autoRestFormula,
    protagonistMinHP: typeof _.protagonistMinHP == "number" ? Ze(_.protagonistMinHP, 0, 100) : wt.protagonistMinHP,
    defaultWeapon: typeof _.defaultWeapon == "string" && _.defaultWeapon.trim().length > 0 ? _.defaultWeapon.slice(0, 120) : wt.defaultWeapon,
    defaultArmor: typeof _.defaultArmor == "string" && _.defaultArmor.trim().length > 0 ? _.defaultArmor.slice(0, 120) : wt.defaultArmor,
    defaultRoleTitle: typeof _.defaultRoleTitle == "string" && _.defaultRoleTitle.trim().length > 0 ? _.defaultRoleTitle.slice(0, 60) : wt.defaultRoleTitle
  };
  return {
    roleTitle: typeof a.roleTitle == "string" && a.roleTitle.trim().length > 0 ? a.roleTitle.slice(0, 60) : r.roleTitle,
    level: g,
    pb: p,
    exp: h,
    hp: f,
    maxHp: c,
    mp: m,
    maxMp: d,
    ac: S,
    dc: M,
    weapon: y,
    armor: b,
    attributes: s,
    encounter: Ri,
    config: z
  };
}
function Rn(a, r, o) {
  var re, fe, Z, Y, X, de;
  const s = [], c = [], f = a.config, d = HS(o), m = BS(o), g = {
    str: ((re = r.attributes) == null ? void 0 : re.str) ?? a.attributes.str,
    dex: ((fe = r.attributes) == null ? void 0 : fe.dex) ?? a.attributes.dex,
    con: ((Z = r.attributes) == null ? void 0 : Z.con) ?? a.attributes.con,
    int: ((Y = r.attributes) == null ? void 0 : Y.int) ?? a.attributes.int,
    wis: ((X = r.attributes) == null ? void 0 : X.wis) ?? a.attributes.wis,
    cha: ((de = r.attributes) == null ? void 0 : de.cha) ?? a.attributes.cha
  };
  let p = a.maxHp, h = a.hp, y = a.maxMp, b = a.mp, S = a.level, M = r.pbSet !== void 0 ? Ze(r.pbSet, 0, 20) : a.pb;
  const _ = Ze(a.exp + (r.expDelta ?? 0), 0, 1e7), z = r.roleTitle !== void 0 && r.roleTitle.trim().length > 0 ? r.roleTitle.trim() : a.roleTitle;
  if (f.autoCalcConHp) {
    const G = Xt(g.con) - Xt(a.attributes.con);
    G !== 0 && (p = Math.max(1, p + G * S), G > 0 ? h = Math.min(p, h + G * S) : h = Math.min(p, h));
  }
  let J = r.weapon !== void 0 ? r.weapon.trim() : a.weapon, C = r.armor !== void 0 ? r.armor.trim() : a.armor;
  f.autoDefaultEquipFill && ((!J || J === "无") && (J = f.defaultWeapon), (!C || C === "无") && (C = f.defaultArmor));
  let E = r.damage ?? 0, $ = !!r.bypassShield;
  if (r.hpDelta !== void 0 && r.hpDelta < 0 && (E += Math.abs(r.hpDelta)), E > 0) {
    if ($)
      h = Math.max(0, h - E);
    else {
      const G = zS(E, d);
      G.absorbedByShield + G.absorbedByVehicle > 0 && s.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: E }
      }), h = Math.max(0, h - G.overflowToHp);
    }
    c.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: h - a.hp },
      tone: h <= 0 ? "critical" : "warning"
    });
  }
  r.hpDelta !== void 0 && r.hpDelta > 0 && (h = Math.min(p, h + r.hpDelta)), r.heal !== void 0 && r.heal > 0 && (h = Math.min(p, h + r.heal)), r.mpSet !== void 0 ? b = Ze(r.mpSet, 0, y) : r.mpDelta !== void 0 && (b = Ze(b + r.mpDelta, 0, y));
  const B = a.encounter.active;
  let Q = a.encounter, V = a.encounter.allies, D = !1;
  if (r.encounter)
    if (r.encounter.clear)
      Q = Ri, B && (D = !0);
    else {
      const G = { ...a.encounter.enemies };
      if (r.encounter.enemiesSet)
        for (const [A, L] of Object.entries(r.encounter.enemiesSet))
          L === null ? delete G[A] : G[A] = Qh(A, G[A], L);
      const ge = { ...a.encounter.allies };
      if (r.encounter.alliesSet)
        for (const [A, L] of Object.entries(r.encounter.alliesSet))
          L === null ? delete ge[A] : (Object.keys(ge).length < nd || A in ge) && (ge[A] = Qh(A, ge[A], L));
      for (const [A, L] of Object.entries(G)) {
        if (L.hp <= 0) {
          f.autoEnemyZeroPrune && delete G[A];
          continue;
        }
        G[A] = Xh(L, f.autoSwarmState);
      }
      for (const [A, L] of Object.entries(ge)) {
        if (L.hp <= 0) {
          if (f.autoEnemyZeroPrune) {
            const W = m !== null ? m.has(A) : !1, le = L.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${A} ${L.status}`);
            if (!W && le && !/倒地|濒死/.test(L.status)) {
              delete ge[A];
              continue;
            }
            /倒地|濒死/.test(L.status) || (ge[A] = { ...L, status: "倒地濒死" });
          }
          continue;
        }
        ge[A] = Xh(L, f.autoSwarmState);
      }
      V = ge;
      const he = Object.keys(G).length, be = r.encounter.active !== void 0 ? r.encounter.active : he > 0;
      if (f.autoCombatClose && he === 0 && (B || r.encounter.enemiesSet))
        Q = Ri, D = !0;
      else {
        const A = {};
        for (const L of Object.keys(G).slice(0, ad)) {
          const W = G[L];
          W && (A[L] = W);
        }
        Q = {
          active: be,
          round: r.encounter.round ?? (B ? a.encounter.round : 1),
          initiativeOwner: r.encounter.initiativeOwner ?? a.encounter.initiativeOwner,
          allies: ge,
          enemies: A
        };
      }
    }
  let ue = !1;
  if (f.autoProtagonistZeroDown && h <= 0 && (ue = !0, f.protagonistMinHP > 0 && p >= f.protagonistMinHP && (h = f.protagonistMinHP), (a.hp > 0 || Q.active) && (f.autoCombatClose && Q.active && (V = Q.allies, Q = Ri, D = !0), s.push({ type: "combat.downed", payload: { hp: h } }))), D && s.push({
    type: "combat.closed",
    payload: {
      allies: ey(V)
    }
  }), r.rest && f.autoRestFormula) {
    const G = f.autoCalcConHp ? Xt(g.con) : 0;
    if (r.rest.mode === "long")
      h = p, b = y, s.push({ type: "combat.rest.long", payload: {} });
    else {
      const ge = r.rest.explicitRoll ?? (o ? o.rng.rollDice(1, 6)[0] ?? 4 : 4), he = Math.max(1, ge + G), be = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      h = Math.min(p, h + he), b = Math.min(y, b + be);
    }
  }
  if (f.autoLevelUp) {
    const G = DS(_, Zp);
    if (G.lvl > S) {
      const ge = S, he = G.lvl - ge, be = f.autoCalcConHp ? Xt(g.con) : 0, A = Math.max(1, 5 + be) * he, L = 4 * he;
      S = G.lvl, f.autoSyncPB && (M = G.pb), p += A, y += L, ue || (h = p, b = y);
      let W = 0;
      for (let le = ge + 1; le <= G.lvl; le++)
        le % 2 === 0 && W++;
      s.push({
        type: "combat.level_up",
        payload: {
          fromLvl: ge,
          toLvl: G.lvl,
          pb: M,
          gained: he,
          evenLevels: W,
          hpGain: A,
          mpGain: L
        }
      }), c.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: he, maxHp: A, maxMp: L },
        tone: "positive"
      });
    }
  }
  const ie = qS(Q.enemies), ce = f.autoCalcAC ? Jp(C, g, d, ie, f.defaultArmor) : a.ac, oe = f.autoCalcDC ? Fp(M, g.wis, g.con) : a.dc;
  return f.protagonistMinHP > 0 && p >= f.protagonistMinHP && h < f.protagonistMinHP && (h = f.protagonistMinHP), {
    nextState: {
      roleTitle: z,
      level: S,
      pb: M,
      exp: _,
      hp: Ze(h, 0, p),
      maxHp: p,
      mp: Ze(b, 0, y),
      maxMp: y,
      ac: ce,
      dc: oe,
      weapon: J,
      armor: C,
      attributes: g,
      encounter: Q,
      config: f
    },
    ...s.length > 0 ? { events: s } : {},
    ...c.length > 0 ? { cues: c } : {}
  };
}
function VS(a, r, o) {
  const s = Rn(a, r);
  return s.rejected ? a : s.nextState;
}
function GS(a, r, o, s) {
  if (r === "apply_damage") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "apply_damage requires positive finite amount" };
    const f = o.bypassShield === !0, d = Rn(a, { damage: Math.round(c), bypassShield: f }, s);
    if (d.rejected) return d;
    const m = {
      summary: `主角受击 ${Math.round(c)} 点${f ? "(穿盾真伤)" : ""} -> HP ${d.nextState.hp}/${d.nextState.maxHp}`,
      tags: ["combat", "damage"]
    };
    return { ...d, actionFacts: [m] };
  }
  if (r === "heal") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "heal requires positive finite amount" };
    const f = Rn(a, { heal: Math.round(c) }, s);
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
  if (r === "short_rest") {
    const c = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 6 ? Math.floor(o.explicitRoll) : s.rng.rollDice(1, 6)[0] ?? 4, f = Rn(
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
  if (r === "long_rest") {
    if (a.encounter.active)
      return { rejected: !0, reason: "Cannot take long rest while combat encounter is active" };
    const c = Rn(a, { rest: { mode: "long" } }, s);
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
  if (r === "add_exp") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "add_exp requires positive finite amount" };
    const f = Rn(a, { expDelta: Math.round(c) }, s);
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
  if (r === "roll_initiative") {
    if (!a.encounter.active)
      return { rejected: !0, reason: "No active combat encounter for initiative roll" };
    const c = Object.values(a.encounter.enemies).map((h) => h.dc), f = c.length > 0 ? Math.max(...c) : 10, d = s.rng.rollDice(1, 20)[0] ?? 10, m = Xt(a.attributes.dex), g = d + m, p = g >= f ? "player" : "enemy";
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
  if (r === "close_combat") {
    if (!a.encounter.active)
      return { rejected: !0, reason: "Combat is not active" };
    const c = Rn(a, { encounter: { clear: !0 } }, s);
    return c.rejected ? c : {
      ...c,
      actionFacts: [{ summary: "战斗已脱战收束", tags: ["combat"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported d20-combat action: ${r}` };
}
function YS(a, r, o) {
  if (r.type === "mvu.baseline.collapsed") {
    if (!a.encounter.active || !a.config.autoCombatClose)
      return { nextState: a };
    const s = ey(a.encounter.allies);
    return {
      nextState: {
        ...a,
        encounter: Ri
      },
      events: [
        {
          type: "combat.closed",
          payload: { allies: s, reason: "baseline_collapsed" }
        }
      ]
    };
  }
  if (r.type === "items.equip.changed") {
    const s = r.payload.slot, c = typeof r.payload.itemName == "string" ? r.payload.itemName : "";
    return s === "weapon" ? Rn(a, { weapon: c || "无" }, o) : s === "armor" ? Rn(a, { armor: c || "无" }, o) : { nextState: a };
  }
  if (r.type === "items.carrier.depleted") {
    const s = typeof r.payload.coreName == "string" ? r.payload.coreName.trim() : "";
    if (!s || !a.config.autoDefaultEquipFill)
      return { nextState: a };
    const c = a.weapon.includes(s), f = a.armor.includes(s);
    return !c && !f ? { nextState: a } : Rn(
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
function XS(a) {
  const r = `LV.${a.level} ${a.roleTitle}(PB+${a.pb}) | HP:${a.hp}/${a.maxHp} | MP:${a.mp}/${a.maxMp} | AC:${a.ac} | DC:${a.dc} | EXP:${a.exp}`;
  if (!a.encounter.active)
    return r;
  const o = Object.values(a.encounter.enemies).map((s) => `${s.name}(${s.hp}/${s.maxHp})`).join(",");
  return `${r} | 战中R${a.encounter.round}[${o || "无敌"}]`;
}
function QS() {
  return {
    id: Vo,
    version: _S,
    schemaVersion: CS,
    manifest: AS,
    gmPrompt: LS,
    initialState: Wp,
    migrate: (a) => IS(a),
    extractionSpec: {
      promptHint: $S,
      collectionCaps: {
        allies: nd,
        enemies: ad
      },
      validate: NS
    },
    reduce: VS,
    reduceV2: Rn,
    handleAction: GS,
    handleEvent: YS,
    buildCodexEntries: TS,
    buildDeclarativePanel: US,
    formatSummary: XS
  };
}
const Go = "items-economy", KS = "1.0.0", PS = 1, ZS = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description: "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting."
};
function FS(a, r) {
  const o = [];
  for (const [s, c] of Object.entries(a.artifactCodex)) {
    const f = c.orthogonalTags.length > 0 ? `[${c.orthogonalTags.join("/")}]` : "", d = `器物志「${s}」：${c.quality} | 充能:${c.charges}/${c.maxCharges} | ${c.actionCost}${f} ${c.effect}`;
    o.push({
      id: `${Go}:artifact:${s}`,
      pluginId: Go,
      scope: "global",
      keys: [s],
      priority: 60,
      content: d,
      tags: ["artifact", c.quality]
    });
  }
  return o;
}
function JS(a, r) {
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
    panelId: `${Go}-panel`,
    pluginId: Go,
    title: "背包与器物志",
    subtitle: `${o.length} 件道具 / ${s.length} 件奇物`,
    order: 30,
    badge: `🎒${o.length}`,
    sections: c
  };
}
const WS = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>"
].join(`
`), eE = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）"
].join(`
`), tE = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3e3, maxPrice: 1e4, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15e3, maxPrice: 1e5, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 1e5, maxPermanentBonus: 2 }
};
function nE(a) {
  return !Number.isFinite(a) || a <= 0 ? 0 : Math.max(1, Math.floor(a * 0.5));
}
function wl(a) {
  const r = a.trim(), o = r.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? r.slice(o[0].length) : r, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: r, quality: s, core: m, note: g };
}
function Kh(a) {
  const r = wl(a);
  return r.core.length > 0 && /详见/.test(r.note);
}
function jt(a, r, o = !0) {
  if (!r) return null;
  if (Object.prototype.hasOwnProperty.call(a, r))
    return r;
  const s = wl(r);
  if (!s.core) return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = wl(f);
    d.core === s.core && (s.quality && d.quality && s.quality !== d.quality || o && s.note && d.note && s.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function aE(a, r, o, s) {
  const c = tE[a].dc, f = Math.max(1, Math.floor(s)), d = r + o;
  return r <= 1 ? {
    outcome: "nat1_loss",
    roll: r,
    total: d,
    dc: c,
    materialsConsumed: f,
    craftedQty: 0,
    bonusCharge: 0
  } : d < c ? {
    outcome: "fail_half_loss",
    roll: r,
    total: d,
    dc: c,
    materialsConsumed: Math.max(1, Math.floor(f * 0.5)),
    craftedQty: 0,
    bonusCharge: 0
  } : r >= 20 || d >= c + 5 ? {
    outcome: "masterwork",
    roll: r,
    total: d,
    dc: c,
    materialsConsumed: f,
    craftedQty: 1,
    bonusCharge: 1
  } : {
    outcome: "success",
    roll: r,
    total: d,
    dc: c,
    materialsConsumed: f,
    craftedQty: 1,
    bonusCharge: 0
  };
}
const Sa = 64, Yo = 24, ty = "无(徒手1d4钝击|力或敏)", ny = "无(基础AC10+敏调)", lE = "【精良】技能领悟卷轴(领悟或强化1技能)", iE = "【稀有】属性潜能结晶(任意属性+1)", oE = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), jf = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Ro(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function jo(a, r, o, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < r || c > o ? { ok: !1, reason: `${s} out of range [${r}, ${o}]` } : { ok: !0, value: c };
}
function Nu(a, r, o) {
  return typeof a != "string" ? { ok: !1, reason: `${o} must be a string` } : a.length > r ? { ok: !1, reason: `${o} exceeds max length ${r}` } : { ok: !0, value: a };
}
function ld(a) {
  return typeof a == "string" && oE.has(a);
}
function rE(a) {
  if (!Ro(a))
    return { ok: !1, reason: "items-economy delta must be a plain object" };
  let r;
  if (a.inventoryAdd !== void 0) {
    if (!Ro(a.inventoryAdd))
      return { ok: !1, reason: "inventoryAdd must be a plain object" };
    const d = Object.keys(a.inventoryAdd);
    if (d.length > Sa)
      return { ok: !1, reason: `inventoryAdd exceeds cap (${Sa})` };
    r = {};
    for (const m of d) {
      if (jf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventoryAdd has invalid key '${m}'` };
      const g = jo(a.inventoryAdd[m], -9999, 9999, `inventoryAdd.${m}`);
      if (!g.ok) return g;
      r[m] = g.value;
    }
  }
  let o;
  if (a.inventorySet !== void 0) {
    if (!Ro(a.inventorySet))
      return { ok: !1, reason: "inventorySet must be a plain object" };
    const d = Object.keys(a.inventorySet);
    if (d.length > Sa)
      return { ok: !1, reason: `inventorySet exceeds cap (${Sa})` };
    o = {};
    for (const m of d) {
      if (jf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventorySet has invalid key '${m}'` };
      const g = a.inventorySet[m];
      if (g === null)
        o[m] = null;
      else {
        const p = jo(g, 0, 99999, `inventorySet.${m}`);
        if (!p.ok) return p;
        o[m] = p.value;
      }
    }
  }
  let s;
  if (a.artifactCodexSet !== void 0) {
    if (!Ro(a.artifactCodexSet))
      return { ok: !1, reason: "artifactCodexSet must be a plain object" };
    const d = Object.keys(a.artifactCodexSet);
    if (d.length > Yo)
      return { ok: !1, reason: `artifactCodexSet exceeds cap (${Yo})` };
    s = {};
    for (const m of d) {
      if (jf.has(m) || m.trim().length === 0 || m.length > 80)
        return { ok: !1, reason: `artifactCodexSet has invalid key '${m}'` };
      const g = a.artifactCodexSet[m];
      if (g === null) {
        s[m] = null;
        continue;
      }
      if (!Ro(g))
        return { ok: !1, reason: `artifactCodexSet.${m} must be an object or null` };
      const p = {};
      if (g.quality !== void 0) {
        if (!ld(g.quality))
          return { ok: !1, reason: `artifactCodexSet.${m}.quality is invalid` };
        p.quality = g.quality;
      }
      if (g.charges !== void 0) {
        const h = jo(g.charges, 0, 999, `artifactCodexSet.${m}.charges`);
        if (!h.ok) return h;
        p.charges = h.value;
      }
      if (g.chargesDelta !== void 0) {
        const h = jo(g.chargesDelta, -999, 999, `artifactCodexSet.${m}.chargesDelta`);
        if (!h.ok) return h;
        p.chargesDelta = h.value;
      }
      if (g.maxCharges !== void 0) {
        const h = jo(g.maxCharges, 0, 999, `artifactCodexSet.${m}.maxCharges`);
        if (!h.ok) return h;
        p.maxCharges = h.value;
      }
      if (g.actionCost !== void 0) {
        const h = Nu(g.actionCost, 60, `artifactCodexSet.${m}.actionCost`);
        if (!h.ok) return h;
        p.actionCost = h.value;
      }
      if (g.orthogonalTags !== void 0) {
        if (!Array.isArray(g.orthogonalTags) || g.orthogonalTags.length > 6 || !g.orthogonalTags.every((h) => typeof h == "string" && h.length <= 20))
          return { ok: !1, reason: `artifactCodexSet.${m}.orthogonalTags is invalid` };
        p.orthogonalTags = [...g.orthogonalTags];
      }
      if (g.effect !== void 0) {
        const h = Nu(g.effect, 200, `artifactCodexSet.${m}.effect`);
        if (!h.ok) return h;
        p.effect = h.value;
      }
      s[m] = p;
    }
  }
  let c;
  if (a.equippedWeapon !== void 0) {
    const d = Nu(a.equippedWeapon, 120, "equippedWeapon");
    if (!d.ok) return d;
    c = d.value;
  }
  let f;
  if (a.equippedArmor !== void 0) {
    const d = Nu(a.equippedArmor, 120, "equippedArmor");
    if (!d.ok) return d;
    f = d.value;
  }
  return {
    ok: !0,
    value: {
      ...r !== void 0 ? { inventoryAdd: r } : {},
      ...o !== void 0 ? { inventorySet: o } : {},
      ...s !== void 0 ? { artifactCodexSet: s } : {},
      ...c !== void 0 ? { equippedWeapon: c } : {},
      ...f !== void 0 ? { equippedArmor: f } : {}
    }
  };
}
const uE = {
  defaultWeapon: ty,
  defaultArmor: ny,
  levelUpSkillItem: lE,
  levelUpStatItem: iE
};
function ay() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: ty,
    equippedArmor: ny,
    fallbackWalletGold: 20,
    config: uE
  };
}
function $o(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Jn(a, r, o) {
  return Number.isFinite(a) ? Math.max(r, Math.min(o, Math.round(a))) : r;
}
function zi(a, r) {
  const o = Object.keys(a);
  if (o.length <= r) return a;
  const s = {};
  for (const c of o.slice(o.length - r)) {
    const f = a[c];
    f !== void 0 && (s[c] = f);
  }
  return s;
}
function Ph(a, r) {
  if (r) {
    const o = r.readNamespace("mvu-base");
    if ($o(o) && typeof o.gold == "number" && Number.isFinite(o.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(o.gold)) };
  }
  return { hasMvuBase: !1, gold: a.fallbackWalletGold };
}
function sE(a) {
  const r = ay();
  if (!$o(a))
    return r;
  const o = {};
  if ($o(a.inventory))
    for (const [m, g] of Object.entries(a.inventory))
      typeof g == "number" && Number.isFinite(g) && g > 0 && (o[m.slice(0, 100)] = Jn(g, 1, 99999));
  const s = {};
  if ($o(a.artifactCodex))
    for (const [m, g] of Object.entries(a.artifactCodex)) {
      if (!$o(g)) continue;
      const p = ld(g.quality) ? g.quality : "普通", h = typeof g.maxCharges == "number" ? Jn(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? Jn(g.charges, 0, h) : h;
      s[m.slice(0, 80)] = {
        name: typeof g.name == "string" && g.name.trim().length > 0 ? g.name.slice(0, 80) : m,
        quality: p,
        charges: y,
        maxCharges: h,
        actionCost: typeof g.actionCost == "string" ? g.actionCost.slice(0, 60) : "[附赠]",
        orthogonalTags: Array.isArray(g.orthogonalTags) ? g.orthogonalTags.filter((b) => typeof b == "string").slice(0, 6) : [],
        effect: typeof g.effect == "string" ? g.effect.slice(0, 200) : ""
      };
    }
  const c = typeof a.equippedWeapon == "string" && a.equippedWeapon.trim().length > 0 ? a.equippedWeapon.slice(0, 120) : r.equippedWeapon, f = typeof a.equippedArmor == "string" && a.equippedArmor.trim().length > 0 ? a.equippedArmor.slice(0, 120) : r.equippedArmor, d = typeof a.fallbackWalletGold == "number" && Number.isFinite(a.fallbackWalletGold) ? Jn(a.fallbackWalletGold, 0, 1e8) : r.fallbackWalletGold;
  return {
    inventory: zi(o, Sa),
    artifactCodex: zi(s, Yo),
    equippedWeapon: c,
    equippedArmor: f,
    fallbackWalletGold: d,
    config: r.config
  };
}
function cE(a, r) {
  const o = /* @__PURE__ */ new Set();
  for (const [c, f] of Object.entries(r))
    f <= 0 || Kh(c) && o.add(wl(c).core);
  const s = [];
  for (const [c, f] of Object.entries(a)) {
    if (f <= 0 || c in r && (r[c] ?? 0) > 0 || !Kh(c)) continue;
    const d = wl(c).core;
    d && !o.has(d) && !s.includes(d) && s.push(d);
  }
  return s;
}
function Zf(a, r, o, s, c, f) {
  const d = [], m = {};
  for (const [b, S] of Object.entries(r))
    Number.isFinite(S) && S > 0 && (m[b] = Jn(S, 1, 99999));
  const g = { ...o }, p = cE(a.inventory, m);
  for (const b of p) {
    const S = jt(g, b, !1);
    S && !f.has(S) && delete g[S], d.push({
      type: "items.carrier.depleted",
      payload: { coreName: b }
    });
  }
  let h = s.trim(), y = c.trim();
  if ((!h || h === "无") && (h = a.config.defaultWeapon), (!y || y === "无") && (y = a.config.defaultArmor), !h.startsWith("无(")) {
    const b = jt(m, h, !1);
    if (b)
      h = b;
    else if (jt(a.inventory, h, !1)) {
      const S = wl(h).core;
      h = a.config.defaultWeapon, S && !p.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  if (!y.startsWith("无(")) {
    const b = jt(m, y, !1);
    if (b)
      y = b;
    else if (jt(a.inventory, y, !1)) {
      const S = wl(y).core;
      y = a.config.defaultArmor, S && !p.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  return h !== a.equippedWeapon && d.push({
    type: "items.equip.changed",
    payload: { slot: "weapon", itemName: h }
  }), y !== a.equippedArmor && d.push({
    type: "items.equip.changed",
    payload: { slot: "armor", itemName: y }
  }), {
    inventory: zi(m, Sa),
    artifactCodex: zi(g, Yo),
    equippedWeapon: h,
    equippedArmor: y,
    events: d
  };
}
function id(a, r, o) {
  const s = { ...a.inventory };
  if (r.inventorySet)
    for (const [m, g] of Object.entries(r.inventorySet))
      if (g === null || g <= 0) {
        const p = jt(s, m, !1);
        p && delete s[p];
      } else {
        const p = jt(s, m, !0);
        s[p ?? m] = Jn(g, 1, 99999);
      }
  if (r.inventoryAdd)
    for (const [m, g] of Object.entries(r.inventoryAdd)) {
      if (g === 0) continue;
      const p = jt(s, m, g > 0);
      if (g < 0 && !p)
        continue;
      const h = p ?? m, b = (s[h] ?? 0) + g;
      b <= 0 ? delete s[h] : s[h] = Jn(b, 1, 99999);
    }
  const c = { ...a.artifactCodex }, f = /* @__PURE__ */ new Set();
  if (r.artifactCodexSet)
    for (const [m, g] of Object.entries(r.artifactCodexSet)) {
      if (g === null) {
        const S = jt(c, m, !1);
        S && delete c[S];
        continue;
      }
      const p = jt(c, m, !0) ?? m, h = c[p], y = g.maxCharges !== void 0 ? Jn(g.maxCharges, 0, 999) : (h == null ? void 0 : h.maxCharges) ?? 1, b = g.charges !== void 0 ? Jn(g.charges, 0, y) : Jn(((h == null ? void 0 : h.charges) ?? y) + (g.chargesDelta ?? 0), 0, y);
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
  const d = Zf(
    a,
    s,
    c,
    r.equippedWeapon ?? a.equippedWeapon,
    r.equippedArmor ?? a.equippedArmor,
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
function fE(a, r, o) {
  const s = id(a, r);
  return s.rejected ? a : s.nextState;
}
function dE(a, r, o, s) {
  if (r === "buy_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.unitPrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "buy_item requires valid itemName, positive unitPrice, and qty" };
    const m = Math.round(f) * d, g = Ph(a, s);
    if (g.gold < m)
      return {
        rejected: !0,
        reason: `Insufficient gold to buy ${c}: need ${m}, have ${g.gold}`
      };
    const p = { ...a.inventory }, h = jt(p, c, !0) ?? c;
    p[h] = (p[h] ?? 0) + d;
    const y = g.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: -m, reason: `购买 ${c}×${d}` } }] : [], b = {
      summary: `购入 ${c}×${d}，花费 ${m} 金币`,
      tags: ["economy", "buy"]
    };
    return {
      nextState: {
        ...a,
        inventory: zi(p, Sa),
        fallbackWalletGold: g.hasMvuBase ? a.fallbackWalletGold : g.gold - m
      },
      ...y.length > 0 ? { events: y } : {},
      actionFacts: [b]
    };
  }
  if (r === "sell_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.basePrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "sell_item requires valid itemName, positive basePrice, and qty" };
    const m = jt(a.inventory, c, !1), g = m ? a.inventory[m] ?? 0 : 0;
    if (!m || g < d)
      return { rejected: !0, reason: `Cannot sell ${c}×${d}: only hold ${g}` };
    const p = nE(f) * d, h = { ...a.inventory };
    g - d <= 0 ? delete h[m] : h[m] = g - d;
    const y = Zf(
      a,
      h,
      { ...a.artifactCodex },
      a.equippedWeapon,
      a.equippedArmor,
      /* @__PURE__ */ new Set()
    ), b = Ph(a, s), S = [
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
  if (r === "equip_item") {
    const c = o.slot, f = typeof o.itemName == "string" ? o.itemName.trim() : "";
    if (c !== "weapon" && c !== "armor" || !f)
      return { rejected: !0, reason: "equip_item requires slot ('weapon'|'armor') and itemName" };
    const d = jt(a.inventory, f, !1);
    if (!d)
      return { rejected: !0, reason: `Cannot equip unowned item: ${f}` };
    const m = c === "weapon" ? d : a.equippedWeapon, g = c === "armor" ? d : a.equippedArmor;
    return {
      nextState: { ...a, equippedWeapon: m, equippedArmor: g },
      events: [{ type: "items.equip.changed", payload: { slot: c, itemName: d } }],
      actionFacts: [{ summary: `装备${c === "weapon" ? "武器" : "防具"}：${d}`, tags: ["equip"] }]
    };
  }
  if (r === "unequip_item") {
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
  if (r === "consume_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "consume_item requires valid itemName and positive qty" };
    const d = jt(a.inventory, c, !1), m = d ? a.inventory[d] ?? 0 : 0;
    if (!d || m < f)
      return { rejected: !0, reason: `Insufficient quantity for ${c}: have ${m}, need ${f}` };
    const g = id(a, { inventoryAdd: { [d]: -f } });
    return g.rejected ? g : {
      ...g,
      actionFacts: [{ summary: `消耗道具 ${d}×${f}`, tags: ["consume"] }]
    };
  }
  if (r === "use_artifact_charge") {
    const c = typeof o.artifactName == "string" ? o.artifactName.trim() : "", f = typeof o.cost == "number" && Number.isFinite(o.cost) ? Math.floor(o.cost) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "use_artifact_charge requires artifactName and positive cost" };
    const d = jt(a.artifactCodex, c, !1), m = d ? a.artifactCodex[d] : void 0;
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
  if (r === "craft_item") {
    const c = typeof o.materialKey == "string" ? o.materialKey.trim() : "", f = typeof o.materialQty == "number" && Number.isFinite(o.materialQty) ? Math.floor(o.materialQty) : 1, d = typeof o.outputItemName == "string" ? o.outputItemName.trim() : "", m = ld(o.quality) ? o.quality : "普通", g = typeof o.modifier == "number" && Number.isFinite(o.modifier) ? Math.round(o.modifier) : 0;
    if (!c || f <= 0 || !d)
      return { rejected: !0, reason: "craft_item requires materialKey, positive materialQty, and outputItemName" };
    const p = jt(a.inventory, c, !1), h = p ? a.inventory[p] ?? 0 : 0;
    if (!p || h < f)
      return { rejected: !0, reason: `Insufficient material ${c}: have ${h}, need ${f}` };
    const y = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 20 ? Math.floor(o.explicitRoll) : s.rng.rollDice(1, 20)[0] ?? 10, b = aE(m, y, g, f), S = { ...a.inventory }, M = h - b.materialsConsumed;
    if (M <= 0 ? delete S[p] : S[p] = M, b.craftedQty > 0) {
      const z = jt(S, d, !0) ?? d;
      S[z] = (S[z] ?? 0) + b.craftedQty;
    }
    const _ = Zf(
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
  return { rejected: !0, reason: `Unsupported items-economy action: ${r}` };
}
function mE(a, r, o) {
  if (r.type === "combat.level_up") {
    const s = typeof r.payload.gained == "number" && Number.isFinite(r.payload.gained) ? Math.max(0, Math.floor(r.payload.gained)) : 0, c = typeof r.payload.evenLevels == "number" && Number.isFinite(r.payload.evenLevels) ? Math.max(0, Math.floor(r.payload.evenLevels)) : 0;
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
        inventory: zi(f, Sa)
      }
    };
  }
  return { nextState: a };
}
function gE(a) {
  const r = Object.entries(a.inventory).slice(0, 6).map(([s, c]) => `${s}×${c}`).join(","), o = Object.entries(a.artifactCodex).slice(0, 4).map(([s, c]) => `${s}(${c.charges}/${c.maxCharges})`).join(",");
  return [
    `武器:${a.equippedWeapon}`,
    `防具:${a.equippedArmor}`,
    ...r ? [`道具:${r}`] : ["道具:空"],
    ...o ? [`器物志:${o}`] : []
  ].join(" | ");
}
function vE() {
  return {
    id: Go,
    version: KS,
    schemaVersion: PS,
    manifest: ZS,
    gmPrompt: WS,
    initialState: ay,
    migrate: (a) => sE(a),
    extractionSpec: {
      promptHint: eE,
      collectionCaps: {
        inventory: Sa,
        artifactCodex: Yo
      },
      validate: rE
    },
    reduce: fE,
    reduceV2: id,
    handleAction: dE,
    handleEvent: mE,
    buildCodexEntries: FS,
    buildDeclarativePanel: JS,
    formatSummary: gE
  };
}
const Oi = "atlas", hE = "1.0.0", pE = 1, yE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, od = 64, rd = 128, ud = 48, Rl = 6, sd = 32, ly = 8, Zh = 1200, kl = 240, bE = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], Fh = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function cd(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function jn(a, r) {
  return typeof a == "string" && a.length <= r;
}
function xE(a) {
  return typeof a == "string" && bE.includes(a);
}
function fd(a) {
  return a === "normal" || a === "danger";
}
function SE(a) {
  if (!cd(a) || a.name !== void 0 && !jn(a.name, kl) || a.dossier !== void 0 && !jn(a.dossier, Zh) || a.rawCard !== void 0 && !jn(a.rawCard, Zh) || a.locked !== void 0 && typeof a.locked != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > kl)
        return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > ly * 2)
        return !1;
      for (const r of a.keywords)
        if (!jn(r, 64))
          return !1;
    } else
      return !1;
  return typeof a.name == "string" && a.name.trim().length > 0 || typeof a.rawCard == "string" && a.rawCard.trim().length > 0;
}
function EE(a) {
  return !(!cd(a) || !jn(a.name, kl) || a.name.trim().length === 0 || !jn(a.text, kl) || a.text.trim().length === 0 || a.time !== void 0 && !jn(a.time, 64));
}
function _E(a) {
  if (!cd(a))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (a.location !== void 0 && !jn(a.location, kl))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (a.locationSummary !== void 0 && !jn(a.locationSummary, kl))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (a.time !== void 0 && !jn(a.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (a.inCombat !== void 0 && typeof a.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (a.danger !== void 0 && !fd(a.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (a.connectedFrom !== void 0 && !jn(a.connectedFrom, kl))
    return { ok: !1, reason: "atlas.connectedFrom must be a bounded string." };
  let r;
  if (a.characters !== void 0) {
    if (!Array.isArray(a.characters) || a.characters.length > 16)
      return { ok: !1, reason: "atlas.characters must be an array of <= 16 items." };
    r = [];
    for (const s of a.characters) {
      if (!SE(s))
        return { ok: !1, reason: "atlas.characters contains an invalid character entry." };
      r.push(s);
    }
  }
  let o;
  if (a.loreEvents !== void 0) {
    if (!Array.isArray(a.loreEvents) || a.loreEvents.length > 16)
      return { ok: !1, reason: "atlas.loreEvents must be an array of <= 16 items." };
    o = [];
    for (const s of a.loreEvents) {
      if (!EE(s))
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
      ...r !== void 0 ? { characters: r } : {},
      ...o !== void 0 ? { loreEvents: o } : {}
    }
  };
}
const CE = /* @__PURE__ */ new Set([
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
]), Jh = /* @__PURE__ */ new Set([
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
function iy(a) {
  let r = 2166136261;
  for (let o = 0; o < a.length; o++)
    r ^= a.charCodeAt(o), r = Math.imul(r, 16777619);
  return (r >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function el(a) {
  const r = a.trim(), o = r.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? r.slice(o[0].length) : r, f = c.replace(/(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: r, quality: s, core: f || c.trim() };
}
function AE(a) {
  return a.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function oy(a) {
  const r = a.trim();
  return /地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(r) ? "metro" : /城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(r) ? "castle" : /森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(r) ? "forest" : /港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(r) ? "port" : /遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(r) ? "ruin" : /雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(r) ? "mountain" : /据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(r) ? "town" : "landmark";
}
const Du = [
  [1, 0],
  [0, -1],
  [-1, 0],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1]
];
function TE(a, r, o) {
  const s = a ? Math.round(a.x) : 0, c = a ? Math.round(a.y) : 0, f = new Set(
    Object.values(o).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`)
  );
  if (!a && !f.has("0,0"))
    return { x: 0, y: 0 };
  const d = r ? parseInt(iy(r), 36) % Du.length : 0, m = d > 0 ? [...Du.slice(d), ...Du.slice(0, d)] : Du;
  for (const [g, p] of m) {
    const h = s + g, y = c + p;
    if (!f.has(`${h},${y}`))
      return { x: h, y };
  }
  for (let g = 2; g <= 64; g++) {
    for (const [p, h] of m) {
      const y = s + p * g, b = c + h * g;
      if (!f.has(`${y},${b}`))
        return { x: y, y: b };
    }
    for (let p = -g + 1; p <= g - 1; p++) {
      if (p === 0) continue;
      const h = [
        [s + g, c + p],
        [s - g, c + p],
        [s + p, c - g],
        [s + p, c + g]
      ];
      for (const [y, b] of h)
        if (!f.has(`${y},${b}`))
          return { x: y, y: b };
    }
  }
  return { x: s + 65, y: c };
}
function ME(a) {
  const r = a.trim();
  if (!r) return [];
  const o = /* @__PURE__ */ new Set(), s = r.split(/[·•]+/).map((f) => f.trim()).filter(Boolean), c = s.length >= 2 ? s.slice(1).join("·") : r;
  (s.length >= 2 || r.length >= 2 && !Jh.has(r)) && o.add(r);
  for (const f of c.split(/[·•\-/\\|\s、，,：:]+/).map((d) => d.trim()).filter(Boolean))
    f.length >= 2 && !Jh.has(f) && o.add(f);
  return o.size === 0 && (r.length >= 3 || s.length >= 2) && o.add(r), [...o];
}
function Fu(a, r) {
  const o = [], s = /* @__PURE__ */ new Set(), c = el(r).core, f = (m, g = !1) => {
    const p = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    p && (!g && (p.length < 2 || CE.has(p)) || s.has(p) || (s.add(p), o.push(p)));
  };
  c.length >= 2 && f(c, !0);
  const d = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const m of d)
    f(m, !1);
  return o.length === 0 && c.length > 0 && f(c, !0), o.slice(0, ly);
}
function NE(a, r = "") {
  const o = a.split(/\r?\n/).map((d) => AE(d.trim())).filter(Boolean);
  let s = "", c = "";
  for (const d of o) {
    if (!s) {
      const g = d.match(/^目标[:：]\s*(.+)$/);
      if (g && g[1]) {
        const p = g[1].replace(/\*\*|__|`/g, "").trim(), h = p.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
        h ? s = h : s = [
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
  const f = el(s || r).core || s || r || `角色_${iy(a)}`;
  return {
    name: f,
    keywords: Fu(c, f),
    dossier: o.join(`
`)
  };
}
function Ui(a, r, o = Rl) {
  const s = a ? [...a] : [];
  for (const c of r ?? []) {
    const f = c.text.trim();
    if (!f) continue;
    const d = c.time.trim() || "近期";
    s.some((m) => m.time === d && m.text === f) || s.push({ time: d, text: f });
  }
  return s.length > o ? s.slice(-o) : s;
}
function Hu(a, r, o = !0) {
  const s = r.trim(), c = el(s).core;
  if (!c) return null;
  if (Object.prototype.hasOwnProperty.call(a, s)) return s;
  const f = Object.keys(a), d = f.find((m) => el(m).core === c);
  if (d) return d;
  if (o && c.length >= 2) {
    const m = f.filter((g) => {
      const p = el(g).core;
      return p.length >= 2 && (p.includes(c) || c.includes(p));
    });
    if (m.length === 1 && m[0] !== void 0)
      return m[0];
  }
  return null;
}
function DE(a, r) {
  const o = [];
  for (const s of Object.values(a.nodes)) {
    const c = ME(s.name);
    if (c.length === 0)
      continue;
    const f = s.summary ? ` ${s.summary}` : " 已探索地标", d = s.danger === "danger" ? " [曾发生交锋]" : "";
    o.push({
      id: `${Oi}:loc:${s.name}`,
      pluginId: Oi,
      scope: "global",
      keys: c,
      priority: 50,
      content: `[LOC_DOSSIER // ${s.name}]${f}${d}`,
      tags: ["atlas", "location", s.biome, s.danger]
    });
  }
  for (const s of Object.values(a.roster)) {
    const c = Fu(s.keywords, s.name);
    if (c.length === 0)
      continue;
    const f = s.chronicle.length > 0 ? `
【近期经历】
${s.chronicle.map((d) => `- [${d.time || "近期"}] ${d.text}`).join(`
`)}` : "";
    o.push({
      id: `${Oi}:char:${s.name}`,
      pluginId: Oi,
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
function kE(a, r) {
  const o = Object.values(a.nodes), s = Object.values(a.roster), c = Object.keys(a.pendingLore).length, f = a.currentLocation ? a.nodes[a.currentLocation] : void 0, d = f ? Fh[f.biome].label : "未记录", m = o.slice(0, 12).map((p) => ({
    id: p.name,
    label: `${p.name === a.currentLocation ? "★ " : ""}${p.name}`,
    detail: `${Fh[p.biome].label}${p.danger === "danger" ? " · ⚠曾交锋" : ""}${p.summary ? ` · ${p.summary.slice(0, 32)}` : ""}`,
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
    pluginId: Oi,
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
const OE = [
  "【地图与角色志规范】",
  "- 地点命名采用「大区域·具体场所」（如「灰烬港·锈锚酒馆」），避免仅写泛词（如「大厅」「森林」）。",
  "- 重要人物首次正式登场或身份蜕变时，使用 <character> 块记录「目标」「触发词」与核心微雕设定。",
  "- 角色关键经历与阵营变化在剧情中自然呈现，由副通道沉淀入编年史。"
].join(`
`), wE = [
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
function ya(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Ju(a) {
  const r = a.trim();
  return r.length === 0 || r === "无" || r === "未知";
}
function ry(a, r, o) {
  return a.some(
    (s) => s.from === r && s.to === o || s.from === o && s.to === r
  );
}
function uy(a) {
  var o;
  const r = Object.values(a);
  return r.length === 0 ? "" : (r.sort((s, c) => c.visitCount !== s.visitCount ? c.visitCount - s.visitCount : s.name < c.name ? -1 : s.name > c.name ? 1 : 0), ((o = r[0]) == null ? void 0 : o.name) ?? "");
}
function dd(a, r, o) {
  var b, S;
  const s = r.trim();
  if (Ju(s))
    return { state: a, locationChanged: !1 };
  const c = ((b = o.time) == null ? void 0 : b.trim()) || "未知", f = ((S = o.summary) == null ? void 0 : S.trim()) ?? "", d = o.inCombat === !0 || o.danger === "danger", m = { ...a.nodes };
  let g = [...a.edges];
  const p = o.connectedFrom && m[o.connectedFrom.trim()] ? o.connectedFrom.trim() : a.currentLocation && m[a.currentLocation] ? a.currentLocation : null, h = m[s];
  if (h)
    m[s] = {
      ...h,
      danger: d ? "danger" : o.danger ?? h.danger,
      summary: f.length > 0 ? f : h.summary,
      lastTime: c !== "未知" ? c : h.lastTime,
      visitCount: h.visitCount + 1
    };
  else {
    if (Object.keys(m).length >= od)
      return { state: a, locationChanged: !1 };
    const M = p ? m[p] ?? null : null, _ = TE(M, s, m);
    m[s] = {
      name: s,
      x: _.x,
      y: _.y,
      biome: oy(s),
      danger: d ? "danger" : "normal",
      summary: f,
      firstTime: c,
      lastTime: c,
      visitCount: 1,
      locked: !1
    };
  }
  p && p !== s && m[p] && g.length < rd && !ry(g, p, s) && (g = [...g, { from: p, to: s }]);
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
function sy(a, r) {
  const o = typeof r.rawCard == "string" && r.rawCard.trim().length > 0 ? NE(r.rawCard, r.name ?? "") : null, s = (r.name ?? (o == null ? void 0 : o.name) ?? "").trim();
  if (!s)
    return { state: a, charName: null };
  const c = el(s).core || s, d = Hu(a.roster, s, !1) ?? c, m = a.roster[d];
  if (!m && Object.keys(a.roster).length >= ud)
    return { state: a, charName: null };
  const g = Fu(
    r.keywords ?? (o == null ? void 0 : o.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    d
  ), p = (r.dossier ?? (o == null ? void 0 : o.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), h = typeof r.locked == "boolean" ? r.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...a.pendingLore
  };
  let b = [];
  const S = Object.keys(a.roster).filter((z) => z !== d).map((z) => el(z).core);
  for (const z of Object.keys(y)) {
    const J = z === c || z === d, C = !J && c.length >= 2 && z.length >= 2 && (c.includes(z) || z.includes(c)) && !S.some(
      (E) => E.length > 0 && (E === z || E.includes(z) || z.includes(E))
    );
    (J || C) && (b = Ui(
      b,
      y[z],
      Rl
    ), delete y[z]);
  }
  const M = Ui(
    m == null ? void 0 : m.chronicle,
    b,
    Rl
  ), _ = {
    ...a.roster,
    [d]: {
      name: d,
      keywords: g,
      dossier: p,
      chronicle: M,
      locked: h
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
function md(a, r) {
  var m;
  const o = r.text.trim(), s = el(r.name).core;
  if (!s || !o)
    return a;
  const c = ((m = r.time) == null ? void 0 : m.trim()) || "近期", f = Hu(a.roster, r.name, !0);
  if (f) {
    const g = a.roster[f];
    if (!g) return a;
    const p = Ui(
      g.chronicle,
      [{ time: c, text: o }],
      Rl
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
  return !Object.prototype.hasOwnProperty.call(d, s) && Object.keys(d).length >= sd ? a : (d[s] = Ui(
    d[s],
    [{ time: c, text: o }],
    Rl
  ), {
    ...a,
    pendingLore: d
  });
}
function cy() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function RE(a) {
  if (!ya(a))
    return cy();
  const r = {};
  if (ya(a.nodes))
    for (const [m, g] of Object.entries(a.nodes).slice(0, od)) {
      if (!ya(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const h = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      r[p] = {
        name: p,
        x: h,
        y,
        biome: xE(g.biome) ? g.biome : oy(p),
        danger: fd(g.danger) ? g.danger : "normal",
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
      if (o.length >= rd) break;
      if (!ya(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", p = typeof m.to == "string" ? m.to.trim() : "";
      !g || !p || g === p || !r[g] || !r[p] || ry(o, g, p) || o.push({ from: g, to: p });
    }
  const s = {};
  if (ya(a.roster))
    for (const [m, g] of Object.entries(a.roster).slice(0, ud)) {
      if (!ya(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const h = Array.isArray(g.keywords) ? g.keywords.filter((b) => typeof b == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(ya).map((b) => ({
        time: typeof b.time == "string" ? b.time : "近期",
        text: typeof b.text == "string" ? b.text : ""
      })).filter((b) => b.text.trim().length > 0) : [];
      s[p] = {
        name: p,
        keywords: Fu(h, p),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: Ui([], y, Rl),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const c = {};
  if (ya(a.pendingLore))
    for (const [m, g] of Object.entries(a.pendingLore).slice(
      0,
      sd
    )) {
      if (!Array.isArray(g)) continue;
      const p = g.filter(ya).map((h) => ({
        time: typeof h.time == "string" ? h.time : "近期",
        text: typeof h.text == "string" ? h.text : ""
      })).filter((h) => h.text.trim().length > 0);
      p.length > 0 && (c[m] = Ui([], p, Rl));
    }
  const f = typeof a.currentLocation == "string" ? a.currentLocation.trim() : "";
  return {
    currentLocation: f && r[f] ? f : uy(r),
    nodes: r,
    edges: o,
    roster: s,
    pendingLore: c
  };
}
function fy(a, r) {
  let o = a;
  if (typeof r.location == "string" && !Ju(r.location))
    o = dd(o, r.location, {
      ...r.locationSummary !== void 0 ? { summary: r.locationSummary } : {},
      ...r.time !== void 0 ? { time: r.time } : {},
      ...r.inCombat !== void 0 ? { inCombat: r.inCombat } : {},
      ...r.danger !== void 0 ? { danger: r.danger } : {},
      ...r.connectedFrom !== void 0 ? { connectedFrom: r.connectedFrom } : {}
    }).state;
  else if ((r.inCombat === !0 || r.danger === "danger") && o.currentLocation && o.nodes[o.currentLocation]) {
    const s = o.nodes[o.currentLocation];
    s && s.danger !== "danger" && (o = {
      ...o,
      nodes: {
        ...o.nodes,
        [s.name]: { ...s, danger: "danger" }
      }
    });
  }
  if (r.characters)
    for (const s of r.characters)
      o = sy(o, s).state;
  if (r.loreEvents)
    for (const s of r.loreEvents)
      o = md(o, s);
  return o;
}
function jE(a, r, o) {
  const s = fy(a, r), c = [];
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
function zE(a, r, o, s) {
  switch (r) {
    case "travel_to":
    case "select_location": {
      const c = typeof o.location == "string" ? o.location.trim() : "";
      if (Ju(c))
        return { rejected: !0, reason: "地点名称不能为空或无效。" };
      const f = typeof o.summary == "string" ? o.summary : void 0, d = typeof o.time == "string" ? o.time : void 0, m = fd(o.danger) ? o.danger : void 0, g = typeof o.connectedFrom == "string" ? o.connectedFrom : void 0, { state: p, locationChanged: h } = dd(a, c, {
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
      const c = typeof o.location == "string" ? o.location.trim() : "", f = a.nodes[c];
      if (!f)
        return { rejected: !0, reason: `地标「${c}」不存在。` };
      if (f.locked)
        return { rejected: !0, reason: `地标「${c}」已锁定，请先解锁再移除。` };
      const d = { ...a.nodes };
      delete d[c];
      const m = a.edges.filter(
        (p) => p.from !== c && p.to !== c
      ), g = a.currentLocation === c ? uy(d) : a.currentLocation;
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
      const c = typeof o.rawCard == "string" ? o.rawCard : void 0, f = typeof o.name == "string" ? o.name : void 0, d = typeof o.dossier == "string" ? o.dossier : void 0, m = typeof o.locked == "boolean" ? o.locked : void 0, g = Array.isArray(o.keywords) ? o.keywords.filter((y) => typeof y == "string") : typeof o.keywords == "string" ? o.keywords : void 0, { state: p, charName: h } = sy(a, {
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
        nextState: md(a, {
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = Hu(a.roster, c, !1);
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = Hu(a.roster, c, !1);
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
      return { rejected: !0, reason: `未知的 atlas 动作类型: ${r}` };
  }
}
function UE(a, r, o) {
  if (r.type === "mvu.location.changed" || r.type === "atlas.record_location") {
    const s = typeof r.payload.location == "string" ? r.payload.location : typeof r.payload.to == "string" ? r.payload.to : "";
    if (Ju(s))
      return { nextState: a };
    const c = typeof r.payload.summary == "string" ? r.payload.summary : void 0, f = typeof r.payload.time == "string" ? r.payload.time : void 0, d = r.payload.inCombat === !0, { state: m } = dd(a, s, {
      ...c !== void 0 ? { summary: c } : {},
      ...f !== void 0 ? { time: f } : {},
      ...d ? { inCombat: !0 } : {}
    });
    return { nextState: m };
  }
  if (r.type === "combat.started" || r.type === "combat.closed" || r.type === "damage_taken") {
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
  if (r.type === "mvu.lore.emitted" || r.type === "atlas.append_lore") {
    const s = typeof r.payload.name == "string" ? r.payload.name : "", c = typeof r.payload.text == "string" ? r.payload.text : "", f = typeof r.payload.time == "string" ? r.payload.time : void 0;
    return !s.trim() || !c.trim() ? { nextState: a } : {
      nextState: md(a, {
        name: s,
        text: c,
        ...f !== void 0 ? { time: f } : {}
      })
    };
  }
  return { nextState: a };
}
function LE(a) {
  const r = Object.keys(a.nodes).length, o = Object.keys(a.roster).length, s = a.currentLocation || "未记录", c = a.currentLocation ? a.nodes[a.currentLocation] : void 0, f = (c == null ? void 0 : c.danger) === "danger" ? "(交锋区)" : "";
  return `位置:${s}${f} | 已探:${r}点/${a.edges.length}路 | 角色志:${o}人`;
}
function $E() {
  return {
    id: Oi,
    version: hE,
    schemaVersion: pE,
    manifest: yE,
    gmPrompt: OE,
    initialState: cy,
    migrate: (a) => RE(a),
    extractionSpec: {
      promptHint: wE,
      collectionCaps: {
        nodes: od,
        edges: rd,
        roster: ud,
        pendingLore: sd
      },
      validate: _E
    },
    reduce: fy,
    reduceV2: jE,
    handleAction: zE,
    handleEvent: UE,
    buildCodexEntries: DE,
    buildDeclarativePanel: kE,
    formatSummary: LE
  };
}
const wi = "memory-codex", HE = "1.0.0", BE = 1, qE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description: "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。"
};
function IE(a, r) {
  return a.realmId ? r !== null && a.realmId === r : !0;
}
function VE(a, r) {
  var m;
  const o = ((m = r.activeRealm) == null ? void 0 : m.realmId) ?? null, s = a.records.filter(
    (g) => IE(g, o)
  );
  if (s.length === 0)
    return [];
  const c = [], f = s.slice(-a.recentWindow), d = new Set(f.map((g) => g.id));
  if (f.length > 0) {
    const g = f.map(
      (p) => `- [${p.time}] ${p.title}：${p.summary}`
    );
    c.push({
      id: `${wi}:recent-window`,
      pluginId: wi,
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
      id: `${wi}:rec:${g.id}`,
      pluginId: wi,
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
const Li = 80, dy = 8, gd = 4, Xo = 1, Qo = 10, vd = 80, hd = 360;
function my(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Zo(a) {
  return a === 1 || a === 2 || a === 3;
}
function Wu(a) {
  return Number.isFinite(a) ? Math.max(
    Xo,
    Math.min(Qo, Math.floor(a))
  ) : gd;
}
function Ff(a, r) {
  const o = [], s = /* @__PURE__ */ new Set(), c = (d) => {
    const m = d.trim();
    m.length < 2 || m.length > 48 || s.has(m) || (s.add(m), o.push(m));
  }, f = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const d of f)
    c(d);
  return o.length === 0 && c(r), o.slice(0, dy);
}
function GE(a) {
  if (!my(a) || typeof a.title != "string" || a.title.trim().length === 0 || a.title.length > vd || typeof a.summary != "string" || a.summary.trim().length === 0 || a.summary.length > hd || a.id !== void 0 && (typeof a.id != "string" || a.id.trim().length === 0 || a.id.length > 64) || a.importance !== void 0 && !Zo(a.importance) || a.pinned !== void 0 && typeof a.pinned != "boolean" || a.time !== void 0 && (typeof a.time != "string" || a.time.length > 64) || a.realmScoped !== void 0 && typeof a.realmScoped != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > 240) return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > dy * 2) return !1;
      for (const r of a.keywords)
        if (typeof r != "string" || r.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function YE(a) {
  if (!my(a))
    return { ok: !1, reason: "memory-codex delta must be a plain object." };
  let r;
  if (a.entries !== void 0) {
    if (!Array.isArray(a.entries) || a.entries.length > 12)
      return { ok: !1, reason: "memory-codex.entries must be an array of <= 12 items." };
    r = [];
    for (const s of a.entries) {
      if (!GE(s))
        return { ok: !1, reason: "memory-codex.entries contains an invalid entry." };
      r.push(s);
    }
  }
  let o;
  if (a.recentWindow !== void 0) {
    if (typeof a.recentWindow != "number" || !Number.isFinite(a.recentWindow) || a.recentWindow < Xo || a.recentWindow > Qo)
      return {
        ok: !1,
        reason: `memory-codex.recentWindow must be between ${Xo} and ${Qo}.`
      };
    o = Math.floor(a.recentWindow);
  }
  return {
    ok: !0,
    value: {
      ...r !== void 0 ? { entries: r } : {},
      ...o !== void 0 ? { recentWindow: o } : {}
    }
  };
}
function XE(a, r) {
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
    pluginId: wi,
    title: "🧠 剧情记忆库",
    subtitle: `已沉淀 ${a.records.length}/${Li} 条 · 置顶 ${o} 条`,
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
            max: Li,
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
                params: { recentWindow: Math.max(Xo, a.recentWindow - 1) },
                disabled: a.recentWindow <= Xo
              },
              {
                label: "窗口 +1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.min(Qo, a.recentWindow + 1) },
                disabled: a.recentWindow >= Qo,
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
const QE = [
  "【剧情记忆与连续性规范】",
  "- 引用已召回的 [RECENT_MEMORY] 与 [MEMORY // ...] 关键事实，保持承诺、因果与伏笔前后一致。",
  "- 无需在正文输出记忆归档标签，关键事件摘要由副通道自动沉淀。"
].join(`
`), KE = [
  "memory-codex 插件增量 JSON 字段：",
  "- entries?: Array<{ title: string; summary: string; keywords?: string[]; importance?: 1 | 2 | 3; pinned?: boolean; time?: string; realmScoped?: boolean }>",
  "- recentWindow?: number（最近常驻召回窗口 1..10）"
].join(`
`);
function Wh(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function gy(a) {
  if (a.length <= Li)
    return a;
  const r = [...a];
  for (; r.length > Li; ) {
    let o = -1, s = 4;
    for (let c = 0; c < r.length; c++) {
      const f = r[c];
      if (!(!f || f.pinned) && f.importance < s && (s = f.importance, o = c, s === 1))
        break;
    }
    o < 0 && (o = 0), r.splice(o, 1);
  }
  return r;
}
function Ko(a, r, o, s) {
  var M, _;
  const c = r.title.trim().slice(0, vd), f = r.summary.trim().slice(0, hd);
  if (!c || !f)
    return { state: a, record: null };
  const d = ((M = r.time) == null ? void 0 : M.trim()) || `T${o}`, m = Zo(r.importance) ? r.importance : 2, g = r.pinned === !0, p = Ff(r.keywords, c), h = r.realmScoped === !0 && s ? s : void 0, y = a.records.findIndex(
    (z) => r.id !== void 0 && z.id === r.id || z.title === c && z.summary === f
  );
  if (y >= 0) {
    const z = a.records[y];
    if (!z) return { state: a, record: null };
    const J = {
      ...z,
      time: d,
      keywords: r.keywords !== void 0 ? Ff(r.keywords, c) : z.keywords,
      importance: r.importance !== void 0 ? r.importance : z.importance,
      pinned: r.pinned !== void 0 ? r.pinned : z.pinned
    }, C = [...a.records];
    return C[y] = J, {
      state: { ...a, records: C },
      record: J
    };
  }
  const S = {
    id: ((_ = r.id) == null ? void 0 : _.trim()) || `mem_${a.nextSeq}`,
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
      ...a,
      nextSeq: a.nextSeq + 1,
      records: gy([...a.records, S])
    },
    record: S
  };
}
function vy() {
  return {
    records: [],
    recentWindow: gd,
    nextSeq: 1
  };
}
function PE(a) {
  if (!Wh(a))
    return vy();
  const r = [];
  if (Array.isArray(a.records)) {
    let c = 1;
    for (const f of a.records) {
      if (!Wh(f)) continue;
      const d = typeof f.title == "string" ? f.title.trim().slice(0, vd) : "", m = typeof f.summary == "string" ? f.summary.trim().slice(0, hd) : "";
      if (!d || !m) continue;
      const g = typeof f.id == "string" && f.id.trim().length > 0 ? f.id.trim() : `mem_${c++}`, p = typeof f.turn == "number" && Number.isFinite(f.turn) && f.turn >= 0 ? Math.floor(f.turn) : 0, h = Array.isArray(f.keywords) ? f.keywords.filter((b) => typeof b == "string") : void 0, y = typeof f.realmId == "string" && f.realmId.trim().length > 0 ? f.realmId.trim() : void 0;
      r.push({
        id: g,
        turn: p,
        time: typeof f.time == "string" ? f.time : `T${p}`,
        title: d,
        summary: m,
        keywords: Ff(h, d),
        importance: Zo(f.importance) ? f.importance : 2,
        pinned: f.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const o = typeof a.recentWindow == "number" ? Wu(a.recentWindow) : gd, s = typeof a.nextSeq == "number" && Number.isFinite(a.nextSeq) && a.nextSeq > r.length ? Math.floor(a.nextSeq) : r.length + 1;
  return {
    records: gy(r),
    recentWindow: o,
    nextSeq: s
  };
}
function ZE(a, r) {
  let o = a;
  if (typeof r.recentWindow == "number" && (o = {
    ...o,
    recentWindow: Wu(r.recentWindow)
  }), r.entries)
    for (const s of r.entries)
      o = Ko(o, s, o.nextSeq, null).state;
  return o;
}
function FE(a, r, o) {
  var c;
  let s = a;
  if (typeof r.recentWindow == "number" && (s = {
    ...s,
    recentWindow: Wu(r.recentWindow)
  }), r.entries) {
    const f = ((c = o.activeRealm) == null ? void 0 : c.realmId) ?? null;
    for (const d of r.entries)
      s = Ko(
        s,
        d,
        o.logicalClock.turn,
        f
      ).state;
  }
  return { nextState: s };
}
function JE(a, r, o, s) {
  var c;
  switch (r) {
    case "add_memory": {
      const f = typeof o.title == "string" ? o.title.trim() : "", d = typeof o.summary == "string" ? o.summary.trim() : "";
      if (!f || !d)
        return { rejected: !0, reason: "新增记忆需要有效的标题与摘要。" };
      const m = Array.isArray(o.keywords) ? o.keywords.filter((M) => typeof M == "string") : typeof o.keywords == "string" ? o.keywords : void 0, g = Zo(o.importance) ? o.importance : 2, p = o.pinned === !0, h = typeof o.time == "string" ? o.time : void 0, y = o.realmScoped === !0, { state: b, record: S } = Ko(
        a,
        {
          title: f,
          summary: d,
          importance: g,
          pinned: p,
          realmScoped: y,
          ...m !== void 0 ? { keywords: m } : {},
          ...h !== void 0 ? { time: h } : {}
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
      const f = typeof o.id == "string" ? o.id.trim() : "", d = a.records.findIndex((h) => h.id === f);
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
      const d = Wu(f);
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
      return { rejected: !0, reason: `未知的 memory-codex 动作类型: ${r}` };
  }
}
function WE(a, r, o) {
  var s, c;
  if (r.type === "memory.record") {
    const f = typeof r.payload.title == "string" ? r.payload.title.trim() : "", d = typeof r.payload.summary == "string" ? r.payload.summary.trim() : "";
    if (!f || !d)
      return { nextState: a };
    const m = Array.isArray(r.payload.keywords) ? r.payload.keywords.filter((b) => typeof b == "string") : typeof r.payload.keywords == "string" ? r.payload.keywords : void 0, g = Zo(r.payload.importance) ? r.payload.importance : 2, p = r.payload.pinned === !0, h = r.payload.realmScoped === !0, { state: y } = Ko(
      a,
      {
        title: f,
        summary: d,
        importance: g,
        pinned: p,
        realmScoped: h,
        ...m !== void 0 ? { keywords: m } : {}
      },
      o.logicalClock.turn,
      ((s = o.activeRealm) == null ? void 0 : s.realmId) ?? null
    );
    return { nextState: y };
  }
  if (r.type === "mvu.baseline.collapsed") {
    const f = typeof r.payload.displayName == "string" ? r.payload.displayName : typeof r.payload.key == "string" ? r.payload.key : "底线", { state: d } = Ko(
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
function e_(a) {
  const r = a.records.filter((c) => c.pinned).length, o = a.records[a.records.length - 1], s = o ? ` | 最新:${o.title}` : "";
  return `记忆:${a.records.length}/${Li}(置顶${r}|窗口${a.recentWindow})${s}`;
}
function t_() {
  return {
    id: wi,
    version: HE,
    schemaVersion: BE,
    manifest: qE,
    gmPrompt: QE,
    initialState: vy,
    migrate: (a) => PE(a),
    extractionSpec: {
      promptHint: KE,
      collectionCaps: {
        records: Li
      },
      validate: YE
    },
    reduce: ZE,
    reduceV2: FE,
    handleAction: JE,
    handleEvent: WE,
    buildCodexEntries: VE,
    buildDeclarativePanel: XE,
    formatSummary: e_
  };
}
const hy = 145, py = 86, n_ = 0.45, a_ = 2.4, l_ = 30, Bu = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function ba(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function i_(a) {
  if (!ba(a))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const r = {};
  if (ba(a.nodes))
    for (const [d, m] of Object.entries(a.nodes)) {
      if (!ba(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const p = typeof m.x == "number" && Number.isFinite(m.x) ? m.x : 0, h = typeof m.y == "number" && Number.isFinite(m.y) ? m.y : 0;
      r[g] = {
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
  if (Array.isArray(a.edges))
    for (const d of a.edges) {
      if (!ba(d)) continue;
      const m = typeof d.from == "string" ? d.from : "", g = typeof d.to == "string" ? d.to : "";
      m && g && r[m] && r[g] && o.push({ from: m, to: g });
    }
  const s = {};
  if (ba(a.roster))
    for (const [d, m] of Object.entries(a.roster)) {
      if (!ba(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const p = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], h = Array.isArray(m.chronicle) ? m.chronicle.filter(ba).map((y) => ({
        time: typeof y.time == "string" ? y.time : "近期",
        text: typeof y.text == "string" ? y.text : ""
      })).filter((y) => y.text.trim().length > 0) : [];
      s[g] = {
        name: g,
        keywords: p,
        dossier: typeof m.dossier == "string" ? m.dossier : "",
        chronicle: h,
        locked: m.locked === !0
      };
    }
  const c = ba(a.pendingLore) ? Object.keys(a.pendingLore).filter((d) => {
    const m = a.pendingLore && ba(a.pendingLore) ? a.pendingLore[d] : null;
    return Array.isArray(m) && m.length > 0;
  }) : [];
  return {
    currentLocation: typeof a.currentLocation == "string" ? a.currentLocation.trim() : "",
    nodes: r,
    edges: o,
    roster: s,
    pendingLoreKeys: c
  };
}
function o_(a, r = 10) {
  const o = a.trim();
  if (o.length <= r) return o;
  const s = o.split(/[·•]+/).map((c) => c.trim()).filter(Boolean);
  if (s.length >= 2) {
    let c = s[s.length - 1] ?? o;
    for (let f = s.length - 2; f >= 1; f--) {
      const d = s[f];
      if (!d) continue;
      const m = `${d}·${c}`;
      if (m.length <= r)
        c = m;
      else
        break;
    }
    return c.length > r ? `${c.slice(0, r - 1)}…` : c;
  }
  return `${o.slice(0, r - 1)}…`;
}
function r_(a) {
  const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const s of a) {
    const c = o_(s.name, 10);
    r.set(s.name, c), o.set(c, (o.get(c) ?? 0) + 1);
  }
  for (const s of a) {
    const c = r.get(s.name) ?? s.name;
    if ((o.get(c) ?? 0) <= 1) continue;
    const f = s.name.trim().split(/[·•]+/).map((m) => m.trim()).filter(Boolean), d = f[0];
    if (f.length >= 2 && d) {
      const g = `${d.slice(0, 2)}·${c}`;
      r.set(
        s.name,
        g.length > 10 ? `${g.slice(0, 9)}…` : g
      );
    }
  }
  return r;
}
function ku(a) {
  return Number.isFinite(a) ? Math.min(
    a_,
    Math.max(n_, Number(a.toFixed(2)))
  ) : 1;
}
function zu(a, r, o, s, c) {
  const f = s / 2, d = c / 2;
  return [
    f + (a * hy - o.camX) * o.zoom,
    d + (r * py - o.camY) * o.zoom
  ];
}
function u_(a, r, o, s, c, f, d = l_) {
  let m = null, g = d;
  for (const p of o) {
    const [h, y] = zu(
      p.x,
      p.y,
      s,
      c,
      f
    ), b = Math.hypot(a - h, r - y);
    b < g && (g = b, m = p);
  }
  return m;
}
const s_ = "view-atlas-canvas", c_ = "atlas";
function f_(a) {
  const r = a.ownerDocument.defaultView;
  if (!r || typeof r.getComputedStyle != "function")
    return {
      bg: "#050d08",
      gold: "#ffcc00",
      goldHi: "#ffe97d",
      cyan: "#38f2ff",
      crimson: "#ff2e55",
      txt: "#f4fce8"
    };
  const o = r.getComputedStyle(a), s = (c, f) => (o.getPropertyValue(c) || "").trim() || f;
  return {
    bg: s("--mvu-bg", "#050d08"),
    gold: s("--mvu-gold", "#ffcc00"),
    goldHi: s("--mvu-gold-hi", "#ffe97d"),
    cyan: s("--mvu-cyan", "#38f2ff"),
    crimson: s("--mvu-crimson", "#ff2e55"),
    txt: s("--mvu-txt", "#f4fce8")
  };
}
function ep(a) {
  if (!a) return 0;
  let r = 0;
  const o = a.querySelectorAll("canvas");
  for (const s of o)
    s.width = 0, s.height = 0, r += 1;
  return r;
}
function tp(a, r, o, s) {
  if (!a.isConnected) return;
  const c = a.getContext("2d", { alpha: !1 });
  if (!c) return;
  const f = a.getBoundingClientRect(), d = Math.max(120, Math.round(f.width || 300)), m = Math.max(120, Math.round(f.height || 240)), g = r.ownerDocument.defaultView, p = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), h = Math.round(d * p), y = Math.round(m * p);
  (a.width !== h || a.height !== y) && (a.width = h, a.height = y);
  const b = f_(r);
  c.setTransform(p, 0, 0, p, 0, 0), c.fillStyle = b.bg, c.fillRect(0, 0, d, m), c.save(), c.globalAlpha = 0.45, c.strokeStyle = b.gold, c.lineWidth = 1.5, c.beginPath();
  for (const _ of o.edges) {
    const z = o.nodes[_.from], J = o.nodes[_.to];
    if (!z || !J) continue;
    const [C, E] = zu(z.x, z.y, s, d, m), [$, B] = zu(J.x, J.y, s, d, m);
    c.moveTo(C, E), c.lineTo($, B);
  }
  c.stroke(), c.restore();
  const S = Object.values(o.nodes), M = r_(S);
  c.textAlign = "center";
  for (const _ of S) {
    const [z, J] = zu(_.x, _.y, s, d, m);
    if (z < -90 || z > d + 90 || J < -40 || J > m + 40) continue;
    const C = _.name === o.currentLocation, E = _.name === s.selectedLoc, $ = Bu[_.biome] ?? Bu.landmark;
    $ && (E && (c.strokeStyle = b.cyan, c.lineWidth = 1.5, c.beginPath(), c.arc(z, J, 12.5, 0, Math.PI * 2), c.stroke()), c.fillStyle = C ? b.gold : _.danger === "danger" ? "#2c0b12" : $.fill, c.strokeStyle = C ? b.goldHi : _.danger === "danger" ? b.crimson : $.stroke, c.lineWidth = C ? 2.2 : 1.6, c.beginPath(), c.arc(z, J, 9, 0, Math.PI * 2), c.fill(), c.stroke(), c.font = "800 9px monospace", c.fillStyle = C ? b.bg : _.danger === "danger" ? "#ff859d" : $.stroke, c.fillText($.sym, z, J + 3), c.font = "700 11px monospace", c.fillStyle = C ? b.gold : E ? b.cyan : b.txt, c.fillText(M.get(_.name) ?? _.name, z, J + 22));
  }
}
function d_(a = {}) {
  const r = a.id ?? s_, o = a.pluginId ?? c_, s = a.slot ?? "drawer_tab", c = a.title ?? "🗺️ 地图与角色志";
  let f = null;
  return {
    id: r,
    pluginId: o,
    slot: s,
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
      let y = "map", b = null, S = null, M = null, _ = "", z = "";
      const J = /* @__PURE__ */ new Set();
      let C = !1;
      const E = (X, de) => {
        if (!p) return;
        const G = p.setTimeout(() => {
          J.delete(G), C || X();
        }, de);
        J.add(G);
      }, $ = () => {
        b !== null && p && typeof p.cancelAnimationFrame == "function" && p.cancelAnimationFrame(b), b = null;
      }, B = () => i_(m.getPluginState()), Q = (X) => {
        const de = X.currentLocation ? X.nodes[X.currentLocation] : void 0;
        de ? (h.camX = de.x * hy, h.camY = de.y * py, h.selectedLoc = de.name) : (h.camX = 0, h.camY = 0, h.selectedLoc = ""), h.zoom = 1, h.hasUserPanned = !1;
      }, V = g.createElement("div");
      V.setAttribute("data-mvu-atlas-view", "true"), V.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const D = g.createElement("div");
      D.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const ue = g.createElement("button");
      ue.type = "button", ue.setAttribute("data-atlas-tab", "map");
      const ie = g.createElement("button");
      ie.type = "button", ie.setAttribute("data-atlas-tab", "roster");
      const ce = g.createElement("div");
      ce.style.cssText = "display:flex;flex-direction:column;gap:8px;", D.append(ue, ie), V.append(D, ce), d.replaceChildren(V);
      const oe = (X, de) => {
        X.style.cssText = de ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, ee = () => {
        if (C || y !== "map" || !S) return;
        const X = S;
        if (p && typeof p.requestAnimationFrame == "function") {
          if (b !== null) return;
          b = p.requestAnimationFrame(() => {
            b = null, !C && y === "map" && S === X && tp(X, V, B(), h);
          });
        } else
          tp(X, V, B(), h);
      }, re = (X, de = "default") => {
        const G = g.createElement("button");
        G.type = "button", G.textContent = X;
        const ge = de === "danger" ? "var(--mvu-crimson,#ff2e55)" : de === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", he = de === "danger" ? "#ff9eb0" : de === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return G.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${he};border:1px solid ${ge};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, G;
      }, fe = () => {
        if (C) return;
        const X = B();
        if (ue.textContent = `🗺️ 探索地图(${Object.keys(X.nodes).length})`, ie.textContent = `♟ 角色志(${Object.keys(X.roster).length})`, oe(ue, y === "map"), oe(ie, y === "roster"), $(), M && (M.disconnect(), M = null), ep(ce), S = null, ce.replaceChildren(), y === "map") {
          !h.hasUserPanned && X.currentLocation && X.nodes[X.currentLocation] && Q(X), (!h.selectedLoc || !X.nodes[h.selectedLoc]) && (h.selectedLoc = X.currentLocation || Object.keys(X.nodes)[0] || "");
          const de = g.createElement("div");
          de.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const G = g.createElement("span");
          G.setAttribute("data-atlas-zoom", "true"), G.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const ge = () => {
            G.textContent = `${Math.round(h.zoom * 100)}%`;
          };
          ge();
          const he = re("＋ 放大");
          he.addEventListener("click", () => {
            h.zoom = ku(h.zoom * 1.2), ge(), ee();
          });
          const be = re("－ 缩小");
          be.addEventListener("click", () => {
            h.zoom = ku(h.zoom / 1.2), ge(), ee();
          });
          const A = re("⌖ 回到当前", "cyan");
          A.addEventListener("click", () => {
            Q(B()), ge(), te(), ee();
          }), de.append(he, G, be, A);
          const L = g.createElement("canvas");
          L.setAttribute("data-atlas-canvas", "true"), L.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", S = L;
          const W = g.createElement("div");
          W.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", W.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const le = g.createElement("div");
          le.setAttribute("data-atlas-detail", "true"), le.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const k = g.createElement("div");
          k.style.cssText = "white-space:pre-wrap;";
          const me = g.createElement("div");
          me.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const pe = re("📌 锁定", "cyan"), ae = re("✕ 移除此地标", "danger");
          me.append(pe, ae), le.append(k, me);
          const te = () => {
            const _e = B(), Ie = h.selectedLoc ? _e.nodes[h.selectedLoc] : void 0;
            if (!Ie) {
              _ = "", k.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", me.style.display = "none";
              return;
            }
            _ && _ !== Ie.name && (_ = "");
            const it = Bu[Ie.biome] ?? Bu.landmark, $t = [
              Ie.name === _e.currentLocation ? "当前所在" : "",
              (it == null ? void 0 : it.label) ?? "地标",
              Ie.danger === "danger" ? "⚠曾发生交锋" : "",
              Ie.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), Un = Ie.summary ? `
地点笔记：${Ie.summary}` : `
地点笔记：（暂无记录）`;
            k.textContent = `◈ ${Ie.name} [${$t}]
记录时间：${Ie.lastTime || Ie.firstTime || "未知"}${Un}`, pe.textContent = Ie.locked ? "🔓 解锁地标" : "📌 锁定地标", ae.textContent = _ === Ie.name ? "⚠ 再点确认移除" : "✕ 移除此地标", ae.disabled = Ie.locked, me.style.display = "flex";
          };
          pe.addEventListener("click", () => {
            h.selectedLoc && (m.dispatchAction("toggle_location_lock", {
              location: h.selectedLoc
            }), te());
          }), ae.addEventListener("click", () => {
            const _e = h.selectedLoc;
            if (_e) {
              if (_ !== _e) {
                _ = _e, ae.textContent = "⚠ 再点确认移除", E(() => {
                  _ === _e && (_ = "", te());
                }, 3e3);
                return;
              }
              _ = "", m.dispatchAction("remove_location", { location: _e }), fe();
            }
          });
          const Te = /* @__PURE__ */ new Map();
          let et = !1, ht = !1, Je = !1, qe = null, Ae = 0, st = 0, Kt = 0, _t = 0, En = 0, zn = 1;
          const dn = () => {
            const _e = [...Te.values()];
            if (_e.length < 2) return 0;
            const Ie = _e[0], it = _e[1];
            return !Ie || !it ? 0 : Math.hypot(Ie.x - it.x, Ie.y - it.y);
          };
          L.addEventListener("pointerdown", (_e) => {
            if (Te.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), typeof L.setPointerCapture == "function")
              try {
                L.setPointerCapture(_e.pointerId);
              } catch {
              }
            Te.size === 1 ? (et = !0, ht = !1, Je = !1, qe = _e.pointerId, Ae = Kt = _e.clientX, st = _t = _e.clientY) : Te.size === 2 && (et = !1, ht = !0, Je = !0, qe = null, En = Math.max(10, dn()), zn = h.zoom);
          }), L.addEventListener("pointermove", (_e) => {
            if (Te.has(_e.pointerId)) {
              if (Te.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), Te.size >= 2) {
                const Ie = dn();
                En > 0 && Ie > 0 && (h.zoom = ku(
                  zn * (Ie / En)
                ), ge(), ee());
                return;
              }
              !et || _e.pointerId !== qe || (!ht && (Math.abs(_e.clientX - Ae) > 6 || Math.abs(_e.clientY - st) > 6) && (ht = !0), ht && (h.hasUserPanned = !0, h.camX -= (_e.clientX - Kt) / h.zoom, h.camY -= (_e.clientY - _t) / h.zoom, Kt = _e.clientX, _t = _e.clientY, ee()));
            }
          });
          const ea = (_e) => {
            if (Te.delete(_e.pointerId), typeof L.releasePointerCapture == "function")
              try {
                L.releasePointerCapture(_e.pointerId);
              } catch {
              }
            if (Te.size === 1) {
              const it = Te.entries().next().value;
              it && (et = !0, ht = !0, qe = it[0], Kt = it[1].x, _t = it[1].y);
              return;
            }
            const Ie = !Je && et && !ht && _e.type === "pointerup" && _e.pointerId === qe;
            if (et = !1, qe = null, Te.size === 0 && (Je = !1), Ie) {
              const it = L.getBoundingClientRect(), $t = _e.clientX - it.left, Un = _e.clientY - it.top, Ln = u_(
                $t,
                Un,
                Object.values(B().nodes),
                h,
                it.width || 300,
                it.height || 240
              );
              Ln && (h.selectedLoc = Ln.name, te(), ee());
            }
          };
          L.addEventListener("pointerup", ea), L.addEventListener("pointercancel", ea), L.addEventListener(
            "wheel",
            (_e) => {
              _e.preventDefault(), h.zoom = ku(
                h.zoom * (_e.deltaY < 0 ? 1.1 : 0.9)
              ), ge(), ee();
            },
            { passive: !1 }
          ), p && typeof p.ResizeObserver == "function" && (M = new p.ResizeObserver(() => {
            ee();
          }), M.observe(L)), ce.append(de, L, W, le), te(), ee();
        } else {
          const de = Object.values(X.roster);
          if (de.length === 0) {
            const G = g.createElement("div");
            G.style.cssText = "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;", G.textContent = "暂无已收录角色（重要人物登场并建档后将显示在此）。", ce.appendChild(G);
          } else
            for (const G of de) {
              const ge = g.createElement("div");
              ge.setAttribute("data-atlas-char", G.name), ge.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${G.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;
              const he = g.createElement("div");
              he.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const be = g.createElement("strong");
              be.style.color = "var(--mvu-gold-hi,#ffe97d)", be.textContent = `【${G.name}】触发词: ${G.keywords.join(", ")}${G.locked ? " · 📌永久保留" : ""}`;
              const A = g.createElement("div");
              A.style.cssText = "display:flex;gap:5px;";
              const L = re(
                G.locked ? "🔓 取消保留" : "📌 永久保留",
                "cyan"
              );
              L.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: G.name
                }), fe();
              });
              const W = re("✕ 移除", "danger");
              W.disabled = G.locked, W.addEventListener("click", () => {
                if (z !== G.name) {
                  z = G.name, W.textContent = "⚠ 确认移除?", E(() => {
                    z === G.name && (z = "", fe());
                  }, 3e3);
                  return;
                }
                z = "", m.dispatchAction("remove_character", { name: G.name }), fe();
              }), A.append(L, W), he.append(be, A);
              const le = g.createElement("div");
              if (le.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", le.textContent = G.dossier || "（暂无微雕档案）", ge.append(he, le), G.chronicle.length > 0) {
                const k = g.createElement("div");
                k.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", k.textContent = `【近期经历】
${G.chronicle.map((me) => `- [${me.time || "近期"}] ${me.text}`).join(`
`)}`, ge.appendChild(k);
              }
              ce.appendChild(ge);
            }
          if (X.pendingLoreKeys.length > 0) {
            const G = g.createElement("div");
            G.setAttribute("data-atlas-pending-lore", "true"), G.style.cssText = "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;", G.textContent = `⏳ 暂存的角色经历（${X.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`, ce.appendChild(G);
          }
        }
      };
      ue.addEventListener("click", () => {
        y !== "map" && (y = "map", fe());
      }), ie.addEventListener("click", () => {
        y !== "roster" && (y = "roster", fe());
      });
      const Z = m.subscribe(() => {
        C || fe();
      });
      fe();
      const Y = () => {
        if (!C) {
          if (C = !0, $(), p)
            for (const X of J)
              p.clearTimeout(X);
          J.clear(), M && (M.disconnect(), M = null), Z(), ep(d), S = null, d.replaceChildren(), f === Y && (f = null);
        }
      };
      return f = Y, Y;
    },
    unmount() {
      f && (f(), f = null);
    }
  };
}
var zf = { exports: {} }, zo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var np;
function m_() {
  if (np) return zo;
  np = 1;
  var a = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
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
  return zo.Fragment = r, zo.jsx = o, zo.jsxs = o, zo;
}
var ap;
function g_() {
  return ap || (ap = 1, zf.exports = m_()), zf.exports;
}
var O = g_(), Uf = { exports: {} }, Me = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lp;
function v_() {
  if (lp) return Me;
  lp = 1;
  var a = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), S = Symbol.iterator;
  function M(A) {
    return A === null || typeof A != "object" ? null : (A = S && A[S] || A["@@iterator"], typeof A == "function" ? A : null);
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
  }, z = Object.assign, J = {};
  function C(A, L, W) {
    this.props = A, this.context = L, this.refs = J, this.updater = W || _;
  }
  C.prototype.isReactComponent = {}, C.prototype.setState = function(A, L) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, L, "setState");
  }, C.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function E() {
  }
  E.prototype = C.prototype;
  function $(A, L, W) {
    this.props = A, this.context = L, this.refs = J, this.updater = W || _;
  }
  var B = $.prototype = new E();
  B.constructor = $, z(B, C.prototype), B.isPureReactComponent = !0;
  var Q = Array.isArray;
  function V() {
  }
  var D = { H: null, A: null, T: null, S: null }, ue = Object.prototype.hasOwnProperty;
  function ie(A, L, W) {
    var le = W.ref;
    return {
      $$typeof: a,
      type: A,
      key: L,
      ref: le !== void 0 ? le : null,
      props: W
    };
  }
  function ce(A, L) {
    return ie(A.type, L, A.props);
  }
  function oe(A) {
    return typeof A == "object" && A !== null && A.$$typeof === a;
  }
  function ee(A) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(W) {
      return L[W];
    });
  }
  var re = /\/+/g;
  function fe(A, L) {
    return typeof A == "object" && A !== null && A.key != null ? ee("" + A.key) : L.toString(36);
  }
  function Z(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(V, V) : (A.status = "pending", A.then(
          function(L) {
            A.status === "pending" && (A.status = "fulfilled", A.value = L);
          },
          function(L) {
            A.status === "pending" && (A.status = "rejected", A.reason = L);
          }
        )), A.status) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw A.reason;
        }
    }
    throw A;
  }
  function Y(A, L, W, le, k) {
    var me = typeof A;
    (me === "undefined" || me === "boolean") && (A = null);
    var pe = !1;
    if (A === null) pe = !0;
    else
      switch (me) {
        case "bigint":
        case "string":
        case "number":
          pe = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case a:
            case r:
              pe = !0;
              break;
            case h:
              return pe = A._init, Y(
                pe(A._payload),
                L,
                W,
                le,
                k
              );
          }
      }
    if (pe)
      return k = k(A), pe = le === "" ? "." + fe(A, 0) : le, Q(k) ? (W = "", pe != null && (W = pe.replace(re, "$&/") + "/"), Y(k, L, W, "", function(Te) {
        return Te;
      })) : k != null && (oe(k) && (k = ce(
        k,
        W + (k.key == null || A && A.key === k.key ? "" : ("" + k.key).replace(
          re,
          "$&/"
        ) + "/") + pe
      )), L.push(k)), 1;
    pe = 0;
    var ae = le === "" ? "." : le + ":";
    if (Q(A))
      for (var te = 0; te < A.length; te++)
        le = A[te], me = ae + fe(le, te), pe += Y(
          le,
          L,
          W,
          me,
          k
        );
    else if (te = M(A), typeof te == "function")
      for (A = te.call(A), te = 0; !(le = A.next()).done; )
        le = le.value, me = ae + fe(le, te++), pe += Y(
          le,
          L,
          W,
          me,
          k
        );
    else if (me === "object") {
      if (typeof A.then == "function")
        return Y(
          Z(A),
          L,
          W,
          le,
          k
        );
      throw L = String(A), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return pe;
  }
  function X(A, L, W) {
    if (A == null) return A;
    var le = [], k = 0;
    return Y(A, le, "", "", function(me) {
      return L.call(W, me, k++);
    }), le;
  }
  function de(A) {
    if (A._status === -1) {
      var L = A._result, W = L();
      W.then(
        function(le) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = le, W.status === void 0 && (W.status = "fulfilled", W.value = le));
        },
        function(le) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = le, W.status === void 0 && (W.status = "rejected", W.reason = le));
        }
      ), A._status === -1 && (A._status = 0, A._result = W);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var G = typeof reportError == "function" ? reportError : function(A) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
        error: A
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", A);
      return;
    }
    console.error(A);
  };
  function ge(A) {
    var L = D.T, W = {};
    W.types = L !== null ? L.types : null, D.T = W;
    try {
      var le = A(), k = D.S;
      k !== null && k(W, le), typeof le == "object" && le !== null && typeof le.then == "function" && le.then(V, G);
    } catch (me) {
      G(me);
    } finally {
      L !== null && W.types !== null && (L.types = W.types), D.T = L;
    }
  }
  function he(A) {
    var L = D.T;
    if (L !== null) {
      var W = L.types;
      W === null ? L.types = [A] : W.indexOf(A) === -1 && W.push(A);
    } else ge(he.bind(null, A));
  }
  var be = {
    map: X,
    forEach: function(A, L, W) {
      X(
        A,
        function() {
          L.apply(this, arguments);
        },
        W
      );
    },
    count: function(A) {
      var L = 0;
      return X(A, function() {
        L++;
      }), L;
    },
    toArray: function(A) {
      return X(A, function(L) {
        return L;
      }) || [];
    },
    only: function(A) {
      if (!oe(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return Me.Activity = y, Me.Children = be, Me.Component = C, Me.Fragment = o, Me.Profiler = c, Me.PureComponent = $, Me.StrictMode = s, Me.Suspense = g, Me.ViewTransition = b, Me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = D, Me.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return D.H.useMemoCache(A);
    }
  }, Me.addTransitionType = he, Me.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, Me.cacheSignal = function() {
    return null;
  }, Me.cloneElement = function(A, L, W) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var le = z({}, A.props), k = A.key;
    if (L != null)
      for (me in L.key !== void 0 && (k = "" + L.key), L)
        !ue.call(L, me) || me === "key" || me === "__self" || me === "__source" || me === "ref" && L.ref === void 0 || (le[me] = L[me]);
    var me = arguments.length - 2;
    if (me === 1) le.children = W;
    else if (1 < me) {
      for (var pe = Array(me), ae = 0; ae < me; ae++)
        pe[ae] = arguments[ae + 2];
      le.children = pe;
    }
    return ie(A.type, k, le);
  }, Me.createContext = function(A) {
    return A = {
      $$typeof: d,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, A.Provider = A, A.Consumer = {
      $$typeof: f,
      _context: A
    }, A;
  }, Me.createElement = function(A, L, W) {
    var le, k = {}, me = null;
    if (L != null)
      for (le in L.key !== void 0 && (me = "" + L.key), L)
        ue.call(L, le) && le !== "key" && le !== "__self" && le !== "__source" && (k[le] = L[le]);
    var pe = arguments.length - 2;
    if (pe === 1) k.children = W;
    else if (1 < pe) {
      for (var ae = Array(pe), te = 0; te < pe; te++)
        ae[te] = arguments[te + 2];
      k.children = ae;
    }
    if (A && A.defaultProps)
      for (le in pe = A.defaultProps, pe)
        k[le] === void 0 && (k[le] = pe[le]);
    return ie(A, me, k);
  }, Me.createRef = function() {
    return { current: null };
  }, Me.forwardRef = function(A) {
    return { $$typeof: m, render: A };
  }, Me.isValidElement = oe, Me.lazy = function(A) {
    return {
      $$typeof: h,
      _payload: { _status: -1, _result: A },
      _init: de
    };
  }, Me.memo = function(A, L) {
    return {
      $$typeof: p,
      type: A,
      compare: L === void 0 ? null : L
    };
  }, Me.startTransition = ge, Me.unstable_useCacheRefresh = function() {
    return D.H.useCacheRefresh();
  }, Me.use = function(A) {
    return D.H.use(A);
  }, Me.useActionState = function(A, L, W) {
    return D.H.useActionState(A, L, W);
  }, Me.useCallback = function(A, L) {
    return D.H.useCallback(A, L);
  }, Me.useContext = function(A) {
    return D.H.useContext(A);
  }, Me.useDebugValue = function() {
  }, Me.useDeferredValue = function(A, L) {
    return D.H.useDeferredValue(A, L);
  }, Me.useEffect = function(A, L) {
    return D.H.useEffect(A, L);
  }, Me.useEffectEvent = function(A) {
    return D.H.useEffectEvent(A);
  }, Me.useId = function() {
    return D.H.useId();
  }, Me.useImperativeHandle = function(A, L, W) {
    return D.H.useImperativeHandle(A, L, W);
  }, Me.useInsertionEffect = function(A, L) {
    return D.H.useInsertionEffect(A, L);
  }, Me.useLayoutEffect = function(A, L) {
    return D.H.useLayoutEffect(A, L);
  }, Me.useMemo = function(A, L) {
    return D.H.useMemo(A, L);
  }, Me.useOptimistic = function(A, L) {
    return D.H.useOptimistic(A, L);
  }, Me.useReducer = function(A, L, W) {
    return D.H.useReducer(A, L, W);
  }, Me.useRef = function(A) {
    return D.H.useRef(A);
  }, Me.useState = function(A) {
    return D.H.useState(A);
  }, Me.useSyncExternalStore = function(A, L, W) {
    return D.H.useSyncExternalStore(
      A,
      L,
      W
    );
  }, Me.useTransition = function() {
    return D.H.useTransition();
  }, Me.version = "19.3.1", Me;
}
var ip;
function pd() {
  return ip || (ip = 1, Uf.exports = v_()), Uf.exports;
}
var Qt = pd();
const Ou = {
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
}, h_ = [
  Ou.default,
  Ou.hd2d,
  Ou.cyber,
  Ou.parchment
];
function qu(a) {
  return a === "hd2d" || a === "cyber" || a === "parchment" || a === "default" ? a : "default";
}
function p_(a, r) {
  return !Number.isFinite(a) || !Number.isFinite(r) || r <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(a / r * 100)));
}
function y_(a) {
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
function b_(a, r) {
  return a === "danger" ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : a === "warning" ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : a === "primary" ? "mvu-dpanel-fill mvu-dpanel-fill-primary" : r <= 25 ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : r <= 55 ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : "mvu-dpanel-fill";
}
function op(a) {
  const r = a.pendingConfirmKey === a.actionKey, o = y_(a.action.tone), s = a.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", c = () => {
    if (!a.action.disabled) {
      if (a.action.confirmText && !r) {
        a.onRequestConfirm(a.actionKey);
        return;
      }
      a.onRequestConfirm(null), a.onExecute(a.action);
    }
  };
  return /* @__PURE__ */ O.jsxs("span", { className: "mvu-dpanel-action-wrap", children: [
    /* @__PURE__ */ O.jsx(
      "button",
      {
        type: "button",
        className: `${s}${o ? ` ${o}` : ""}`,
        disabled: !!a.action.disabled,
        "data-mvu-panel-action": `${a.pluginId}:${a.action.actionType}`,
        onClick: c,
        children: r ? `确认：${a.action.confirmText}` : a.action.label
      }
    ),
    r ? /* @__PURE__ */ O.jsx(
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
function x_(a) {
  const [r, o] = Qt.useState(null), [s, c] = Qt.useState(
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
    const h = `${g}-w-${p}`;
    switch (m.kind) {
      case "stat_bar": {
        const y = p_(m.value, m.max), b = m.unit ? ` ${m.unit}` : "";
        return /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-stat", "data-mvu-widget": "stat_bar", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-row", children: [
            /* @__PURE__ */ O.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
            /* @__PURE__ */ O.jsxs("span", { className: "mvu-dpanel-value", children: [
              m.value,
              "/",
              m.max,
              b
            ] })
          ] }),
          /* @__PURE__ */ O.jsx("div", { className: "mvu-dpanel-track", children: /* @__PURE__ */ O.jsx(
            "div",
            {
              className: b_(m.tone, y),
              style: { width: `${y}%` }
            }
          ) })
        ] }, h);
      }
      case "key_value":
        return /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-kv", "data-mvu-widget": "key_value", children: [
          /* @__PURE__ */ O.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
          /* @__PURE__ */ O.jsx("span", { className: "mvu-dpanel-value", children: m.value })
        ] }, h);
      case "tag_list":
        return /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-tags", "data-mvu-widget": "tag_list", children: [
          m.label ? /* @__PURE__ */ O.jsx("div", { className: "mvu-dpanel-label", children: m.label }) : null,
          /* @__PURE__ */ O.jsx("div", { className: "mvu-dpanel-tag-row", children: m.tags.length === 0 ? /* @__PURE__ */ O.jsx("span", { className: "mvu-drawer-meta", children: "（无）" }) : m.tags.map((y, b) => /* @__PURE__ */ O.jsx("span", { className: "mvu-chip", children: y }, `${h}-t-${b}`)) })
        ] }, h);
      case "text":
        return /* @__PURE__ */ O.jsx("p", { className: "mvu-dpanel-text", "data-mvu-widget": "text", children: m.content }, h);
      case "action_row":
        return /* @__PURE__ */ O.jsx("div", { className: "mvu-dpanel-actions", "data-mvu-widget": "action_row", children: m.actions.map((y, b) => /* @__PURE__ */ O.jsx(
          op,
          {
            pluginId: a.spec.pluginId,
            action: y,
            actionKey: `${h}-a-${b}`,
            pendingConfirmKey: r,
            onRequestConfirm: o,
            onExecute: f
          },
          `${h}-a-${b}`
        )) }, h);
      case "item_list":
        return /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-list", "data-mvu-widget": "item_list", children: [
          m.title ? /* @__PURE__ */ O.jsx("div", { className: "mvu-dpanel-label", children: m.title }) : null,
          m.items.length === 0 ? /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-meta", children: "（暂无条目）" }) : m.items.map((y) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-list-item", children: [
            /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-list-info", children: [
              /* @__PURE__ */ O.jsx("span", { className: "mvu-dpanel-item-name", children: y.label }),
              y.detail ? /* @__PURE__ */ O.jsx("span", { className: "mvu-dpanel-item-detail", children: y.detail }) : null
            ] }),
            y.action ? /* @__PURE__ */ O.jsx(
              op,
              {
                pluginId: a.spec.pluginId,
                action: y.action,
                actionKey: `${h}-item-${y.id}`,
                pendingConfirmKey: r,
                onRequestConfirm: o,
                onExecute: f,
                compact: !0
              }
            ) : null
          ] }, y.id))
        ] }, h);
      case "divider":
        return /* @__PURE__ */ O.jsx("hr", { className: "mvu-dpanel-divider", "data-mvu-widget": "divider" }, h);
    }
  };
  return /* @__PURE__ */ O.jsxs(
    "section",
    {
      className: "mvu-dpanel",
      "data-mvu-panel": a.spec.panelId,
      "data-mvu-panel-plugin": a.spec.pluginId,
      children: [
        /* @__PURE__ */ O.jsxs("header", { className: "mvu-dpanel-head", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-titles", children: [
            /* @__PURE__ */ O.jsx("h4", { className: "mvu-dpanel-title", children: a.spec.title }),
            a.spec.subtitle ? /* @__PURE__ */ O.jsx("p", { className: "mvu-dpanel-subtitle", children: a.spec.subtitle }) : null
          ] }),
          a.spec.badge ? /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-info", children: a.spec.badge }) : null
        ] }),
        s ? /* @__PURE__ */ O.jsx(
          "div",
          {
            className: `mvu-dpanel-feedback ${s.ok ? "mvu-pill-positive" : "mvu-pill-critical"}`,
            "data-mvu-panel-feedback": "true",
            children: s.text
          }
        ) : null,
        /* @__PURE__ */ O.jsx("div", { className: "mvu-dpanel-body", children: a.spec.sections.map((m) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-section", "data-mvu-panel-section": m.id, children: [
          m.title ? /* @__PURE__ */ O.jsx("div", { className: "mvu-dpanel-sec-title", children: m.title }) : null,
          m.widgets.map((g, p) => d(g, m.id, p))
        ] }, m.id)) })
      ]
    }
  );
}
function S_(a) {
  return [...a].sort(
    (r, o) => (r.order ?? 100) - (o.order ?? 100) || r.panelId.localeCompare(o.panelId)
  );
}
function E_(a) {
  const r = S_(a.panels);
  return r.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: a.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ O.jsx("div", { className: "mvu-dpanel-stack", children: r.map((o) => /* @__PURE__ */ O.jsx(
    x_,
    {
      spec: o,
      ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {}
    },
    `${o.pluginId}:${o.panelId}`
  )) });
}
function __(a = []) {
  const r = /* @__PURE__ */ new Map();
  for (const o of a)
    r.set(o.id, o);
  return {
    register(o) {
      return r.set(o.id, o), () => {
        r.get(o.id) === o && r.delete(o.id);
      };
    },
    unregister(o) {
      return r.delete(o);
    },
    getById(o) {
      return r.get(o);
    },
    listBySlot(o) {
      return [...r.values()].filter((s) => s.slot === o);
    },
    listAll() {
      return [...r.values()];
    },
    clear() {
      r.clear();
    }
  };
}
function C_(a) {
  return {
    pluginId: a.pluginId,
    slot: a.slot,
    getSnapshot: () => a.getSnapshot(),
    getPluginState: () => a.getSnapshot()[a.pluginId],
    dispatchAction(r, o) {
      return a.dispatchAction ? a.dispatchAction(a.pluginId, r, o) : { ok: !1, reason: "CustomViewHost has no dispatchAction handler wired." };
    },
    subscribe(r) {
      return a.subscribe ? a.subscribe(r) : () => {
      };
    }
  };
}
function yy(a) {
  const r = Qt.useRef(null), [o, s] = Qt.useState(null);
  return Qt.useEffect(() => {
    const c = r.current;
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
  }, [a.renderer, a.bridge]), /* @__PURE__ */ O.jsxs(
    "div",
    {
      className: `mvu-cview-host mvu-cview-slot-${a.renderer.slot}${a.className ? ` ${a.className}` : ""}`,
      "data-mvu-custom-view": a.renderer.id,
      "data-mvu-custom-view-slot": a.renderer.slot,
      "data-mvu-custom-view-plugin": a.renderer.pluginId,
      children: [
        o ? /* @__PURE__ */ O.jsxs("div", { className: "mvu-cview-error", "data-mvu-custom-view-error": "true", children: [
          "视图「",
          a.renderer.title,
          "」异常：",
          o
        ] }) : null,
        /* @__PURE__ */ O.jsx("div", { ref: r, className: "mvu-cview-mount" })
      ]
    }
  );
}
function A_(a) {
  var f;
  const [r, o] = Qt.useState(!1), s = a.stagedDraft;
  if (!s || s.pendingFacts.length === 0)
    return null;
  const c = s.pendingFacts.length;
  return /* @__PURE__ */ O.jsxs(
    "section",
    {
      className: "mvu-staged-bar",
      "data-mvu-staged-draft": "true",
      "aria-label": "待提交本地操作暂存条",
      children: [
        /* @__PURE__ */ O.jsxs("div", { className: "mvu-staged-row", children: [
          /* @__PURE__ */ O.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-staged-summary-btn",
              "data-mvu-staged-toggle": "true",
              onClick: () => o((d) => !d),
              children: [
                /* @__PURE__ */ O.jsxs("span", { className: "mvu-pill mvu-pill-warning", children: [
                  "暂存 ",
                  c
                ] }),
                /* @__PURE__ */ O.jsx("span", { className: "mvu-staged-summary-text", children: ((f = s.pendingFacts[c - 1]) == null ? void 0 : f.summary) ?? "待随下回合提交的确定性操作" }),
                /* @__PURE__ */ O.jsx("span", { className: "mvu-drawer-meta", children: r ? "收起 ▴" : "详情 ▾" })
              ]
            }
          ),
          a.onDiscard ? /* @__PURE__ */ O.jsx(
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
        r ? /* @__PURE__ */ O.jsx("ul", { className: "mvu-staged-list", "data-mvu-staged-list": "true", children: s.pendingFacts.map((d) => /* @__PURE__ */ O.jsxs("li", { className: "mvu-staged-item", children: [
          /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: d.pluginId }),
          /* @__PURE__ */ O.jsx("span", { className: "mvu-staged-item-text", children: d.summary })
        ] }, d.factId)) }) : null
      ]
    }
  );
}
function T_(a) {
  const r = a.cues ?? [], o = a.summary.split("|").map((s) => s.trim()).filter((s) => s.length > 0);
  return /* @__PURE__ */ O.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ O.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ O.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      a.budgetWarning ? /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      a.walNotice ? /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: a.walNotice }) : null
    ] }),
    /* @__PURE__ */ O.jsx("div", { className: "mvu-stage-chips", children: o.length > 0 ? o.map((s, c) => /* @__PURE__ */ O.jsx("span", { className: "mvu-chip", children: s }, `chip-${c}`)) : /* @__PURE__ */ O.jsx("span", { className: "mvu-chip", children: a.summary || "等待状态同步…" }) }),
    r.length > 0 ? /* @__PURE__ */ O.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: r.slice(0, 4).map((s, c) => /* @__PURE__ */ O.jsx("span", { className: `mvu-pill mvu-pill-${s.tone}`, children: s.tags && s.tags.length > 0 ? s.tags.join("/") : s.type }, `cue-${c}`)) }) : null
  ] });
}
function M_(a) {
  switch (a) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}
function N_(a) {
  switch (a) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function D_(a) {
  var $, B, Q, V;
  const r = ((($ = a.declarativePanels) == null ? void 0 : $.length) ?? 0) > 0, o = (((B = a.modules) == null ? void 0 : B.length) ?? 0) > 0 || (((Q = a.realms) == null ? void 0 : Q.length) ?? 0) > 0, s = (a.drawerCustomViews ?? []).filter((D) => D.slot === "drawer_tab"), c = s.length > 0, f = a.initialTab ?? (r ? "panels" : o ? "modules" : "diagnostics"), [d, m] = Qt.useState(f), [g, p] = Qt.useState(((V = s[0]) == null ? void 0 : V.id) ?? null), [h, y] = Qt.useState("");
  if (!a.open) return null;
  const b = Object.entries(a.pluginSummaries ?? {}), S = a.circuitStates ?? [], M = a.diagnostics ?? [], _ = a.modules ?? [], z = a.realms ?? [], J = s.find((D) => D.id === g) ?? s[0] ?? null, C = () => {
    const D = h.trim();
    !D || !a.onCreateRealm || (a.onCreateRealm(D), y(""));
  }, E = /* @__PURE__ */ O.jsxs(O.Fragment, { children: [
    a.inline ? null : /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-header", children: [
      /* @__PURE__ */ O.jsx("h2", { className: "mvu-drawer-title", children: "控制台与抽屉" }),
      /* @__PURE__ */ O.jsx(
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
    /* @__PURE__ */ O.jsxs("nav", { className: "mvu-drawer-tabs", role: "tablist", "aria-label": "控制台功能页签", children: [
      /* @__PURE__ */ O.jsx(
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
      /* @__PURE__ */ O.jsx(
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
      c ? /* @__PURE__ */ O.jsx(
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
      /* @__PURE__ */ O.jsx(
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
    /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-body", children: [
      d === "panels" ? /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "panels", children: [
        /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "声明式操作面板（0-Token 确定性操作）" }),
        /* @__PURE__ */ O.jsx(
          E_,
          {
            panels: a.declarativePanels ?? [],
            ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {}
          }
        )
      ] }) : null,
      d === "modules" ? /* @__PURE__ */ O.jsxs(O.Fragment, { children: [
        /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "modules", children: [
          /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "模块热开关（关闭即 0 Token）" }),
          _.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : _.map((D) => /* @__PURE__ */ O.jsxs(
            "div",
            {
              className: "mvu-drawer-item",
              "data-mvu-module-item": D.pluginId,
              children: [
                /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ O.jsxs("div", { className: "mvu-dpanel-titles", children: [
                    /* @__PURE__ */ O.jsx("span", { className: "mvu-drawer-item-title", children: D.displayName || D.pluginId }),
                    /* @__PURE__ */ O.jsx("span", { className: "mvu-drawer-meta", children: D.pluginId })
                  ] }),
                  /* @__PURE__ */ O.jsxs("label", { className: "mvu-switch-label", children: [
                    /* @__PURE__ */ O.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: D.enabled,
                        disabled: !D.toggleable || !a.onToggleModule,
                        "data-mvu-module-toggle": D.pluginId,
                        onChange: (ue) => {
                          var ie;
                          return (ie = a.onToggleModule) == null ? void 0 : ie.call(a, D.pluginId, ue.target.checked);
                        }
                      }
                    ),
                    /* @__PURE__ */ O.jsxs("span", { children: [
                      D.enabled ? "已开启" : "已休眠",
                      D.toggleable ? "" : " · 锁定"
                    ] })
                  ] })
                ] }),
                D.description ? /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: D.description }) : null,
                /* @__PURE__ */ O.jsxs("div", { className: "mvu-stage-chips", children: [
                  /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: M_(D.scope) }),
                  /* @__PURE__ */ O.jsx(
                    "span",
                    {
                      className: `mvu-pill ${D.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                      children: D.criticality === "critical" ? "核心" : "可选"
                    }
                  ),
                  /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-positive", children: N_(D.extractionMode) })
                ] })
              ]
            },
            D.pluginId
          ))
        ] }),
        /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
          /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
          z.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ O.jsx("div", { className: "mvu-realm-list", children: z.map((D) => {
            const ue = D.realmId === a.activeRealmId;
            return /* @__PURE__ */ O.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-realm-btn${ue ? " mvu-btn-primary" : ""}`,
                "data-mvu-realm-select": D.realmId,
                onClick: () => {
                  var ie;
                  return (ie = a.onSwitchRealm) == null ? void 0 : ie.call(a, D.realmId);
                },
                children: [
                  /* @__PURE__ */ O.jsx("span", { children: D.name }),
                  /* @__PURE__ */ O.jsx("span", { className: "mvu-pill", children: D.kind === "hub" ? "主世界" : "副本" })
                ]
              },
              D.realmId
            );
          }) }),
          a.onCreateRealm ? /* @__PURE__ */ O.jsxs("div", { className: "mvu-realm-create", children: [
            /* @__PURE__ */ O.jsx(
              "input",
              {
                type: "text",
                className: "mvu-text-input",
                "data-mvu-realm-input": "true",
                value: h,
                placeholder: "新建动态副本名称…",
                onChange: (D) => y(D.target.value)
              }
            ),
            /* @__PURE__ */ O.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-realm-create": "true",
                disabled: !h.trim(),
                onClick: C,
                children: "创建"
              }
            )
          ] }) : null
        ] }),
        a.onThemeChange ? /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
          /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
          /* @__PURE__ */ O.jsx("div", { className: "mvu-theme-grid", children: h_.map((D) => {
            const ue = (a.theme ?? "default") === D.id;
            return /* @__PURE__ */ O.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-theme-btn${ue ? " mvu-btn-primary" : ""}`,
                "data-mvu-theme-pick": D.id,
                onClick: () => {
                  var ie;
                  return (ie = a.onThemeChange) == null ? void 0 : ie.call(a, D.id);
                },
                children: [
                  /* @__PURE__ */ O.jsx(
                    "span",
                    {
                      className: "mvu-theme-swatch",
                      style: { background: D.palette.accent, borderColor: D.palette.gold }
                    }
                  ),
                  /* @__PURE__ */ O.jsx("span", { children: D.name })
                ]
              },
              D.id
            );
          }) })
        ] }) : null,
        a.onLoadHd2dStage || a.onLoadStudioPaint ? /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "visual-packs", children: [
          /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "视觉拓展包（按需加载）" }),
          /* @__PURE__ */ O.jsxs("div", { className: "mvu-theme-grid", children: [
            a.onLoadHd2dStage ? /* @__PURE__ */ O.jsx(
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
            a.onLoadStudioPaint ? /* @__PURE__ */ O.jsx(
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
          a.visualNotice ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-item-body", "data-mvu-visual-notice": "true", children: a.visualNotice }) : null
        ] }) : null,
        a.onSelectSubApiProfile ? /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-profile", children: [
          /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 连接配置（Connection Profile）" }),
          /* @__PURE__ */ O.jsxs(
            "select",
            {
              className: "mvu-text-input",
              "data-mvu-subapi-profile-select": "true",
              "aria-label": "选择副 API 连接配置",
              value: a.subApiProfileId ?? "",
              onChange: (D) => {
                var ue;
                return (ue = a.onSelectSubApiProfile) == null ? void 0 : ue.call(a, D.target.value);
              },
              children: [
                /* @__PURE__ */ O.jsx("option", { value: "", children: "自动降级（酒馆默认静默通道）" }),
                (a.subApiProfiles ?? []).map((D) => /* @__PURE__ */ O.jsx("option", { value: D.id, children: D.label }, D.id))
              ]
            }
          ),
          /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-item-body", children: "推荐选择独立的 ConnectionManager Profile 以避免主对话上下文污染。" })
        ] }) : null
      ] }) : null,
      d === "views" && c ? /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "views", children: [
        /* @__PURE__ */ O.jsx("div", { className: "mvu-stage-chips", children: s.map((D) => /* @__PURE__ */ O.jsx(
          "button",
          {
            type: "button",
            className: `mvu-btn mvu-touch-btn mvu-btn-compact${(J == null ? void 0 : J.id) === D.id ? " mvu-btn-primary" : ""}`,
            "data-mvu-cview-pick": D.id,
            onClick: () => p(D.id),
            children: D.title
          },
          D.id
        )) }),
        J && a.createCustomViewBridge ? /* @__PURE__ */ O.jsx(
          yy,
          {
            renderer: J,
            bridge: a.createCustomViewBridge(J)
          }
        ) : /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
      ] }) : null,
      d === "diagnostics" ? /* @__PURE__ */ O.jsxs(O.Fragment, { children: [
        /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
          b.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : b.map(([D, ue]) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-title", children: D }),
            /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: ue })
          ] }, D))
        ] }),
        /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
          S.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : S.map((D) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": D.pluginId, children: [
            /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ O.jsx("span", { className: "mvu-drawer-item-title", children: D.pluginId }),
              /* @__PURE__ */ O.jsxs(
                "span",
                {
                  className: `mvu-pill ${D.status === "circuit_open" ? "mvu-pill-critical" : D.status === "degraded" ? "mvu-pill-warning" : "mvu-pill-positive"}`,
                  children: [
                    D.status,
                    " (",
                    D.consecutiveFailures,
                    "/",
                    D.threshold,
                    ")"
                  ]
                }
              )
            ] }),
            D.lastError ? /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: D.lastError }) : null,
            D.status === "circuit_open" && a.onResetCircuit ? /* @__PURE__ */ O.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                onClick: () => {
                  var ue;
                  return (ue = a.onResetCircuit) == null ? void 0 : ue.call(a, D.pluginId);
                },
                children: "恢复插件"
              }
            ) : null
          ] }, D.pluginId))
        ] }),
        /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-row", children: [
            /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
            M.length > 0 && a.onClearDiagnostics ? /* @__PURE__ */ O.jsx(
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
          M.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : M.slice().reverse().map((D) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
            /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-critical", children: D.failureKind }),
              /* @__PURE__ */ O.jsxs("span", { className: "mvu-drawer-meta", children: [
                "尝试 ",
                D.attempts,
                " 次 · ",
                D.elapsedMs,
                "ms"
              ] })
            ] }),
            /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: D.reason }),
            D.rawReplyPreview ? /* @__PURE__ */ O.jsx("pre", { className: "mvu-diag-pre", children: D.rawReplyPreview }) : null
          ] }, D.id))
        ] }),
        a.walNotice ? /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
          /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-item-text", children: a.walNotice })
        ] }) : null,
        /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
          /* @__PURE__ */ O.jsxs("label", { className: "mvu-toggle-row", children: [
            /* @__PURE__ */ O.jsx(
              "input",
              {
                type: "checkbox",
                checked: a.externalKeyboardEnterSend,
                onChange: (D) => a.onToggleExternalKeyboardEnterSend(D.target.checked)
              }
            ),
            /* @__PURE__ */ O.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
          ] })
        ] })
      ] }) : null
    ] })
  ] });
  return a.inline ? /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer mvu-drawer-inline", "data-mvu-drawer": "true", "aria-label": "MVU 集合控制台", children: E }) : /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: a.onClose, children: /* @__PURE__ */ O.jsx(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (D) => D.stopPropagation(),
      children: E
    }
  ) });
}
const k_ = "mvu_core_studio_wal", nl = "chat_entries", O_ = "mvu_core_studio_wal_v1";
function w_(a) {
  return Array.isArray(a);
}
function Lf(a) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const r = globalThis.localStorage.getItem(a);
    if (!r) return [];
    const o = JSON.parse(r);
    return w_(o) ? o : [];
  } catch {
    return [];
  }
}
function rp(a, r) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(a, JSON.stringify(r)), !0);
  } catch {
    return !1;
  }
}
function R_(a) {
  return new Promise((r, o) => {
    if (typeof globalThis.indexedDB > "u") {
      o(new Error("IndexedDB unavailable"));
      return;
    }
    const s = globalThis.indexedDB.open(a, 1);
    s.onupgradeneeded = () => {
      const c = s.result;
      c.objectStoreNames.contains(nl) || c.createObjectStore(nl, { keyPath: "chatId" });
    }, s.onsuccess = () => r(s.result), s.onerror = () => o(s.error ?? new Error("IndexedDB open failed"));
  });
}
function up(a, r) {
  return new Promise((o, s) => {
    const d = a.transaction(nl, "readonly").objectStore(nl).get(r);
    d.onsuccess = () => {
      const m = d.result;
      o(m && Array.isArray(m.entries) ? m.entries : []);
    }, d.onerror = () => s(d.error ?? new Error("IndexedDB get failed"));
  });
}
function j_(a, r) {
  return new Promise((o, s) => {
    const d = a.transaction(nl, "readwrite").objectStore(nl).put(r);
    d.onsuccess = () => o(), d.onerror = () => s(d.error ?? new Error("IndexedDB put failed"));
  });
}
function z_(a, r) {
  return new Promise((o, s) => {
    const d = a.transaction(nl, "readwrite").objectStore(nl).delete(r);
    d.onsuccess = () => o(), d.onerror = () => s(d.error ?? new Error("IndexedDB delete failed"));
  });
}
function U_(a = {}) {
  const r = a.dbName ?? k_, o = a.localStorageKey ?? O_, s = a.maxPerChat ?? Wf, c = Math.min(
    Vf,
    a.globalLruCap ?? Vf
  );
  let f = !a.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function p() {
    if (f !== "indexeddb") return null;
    d || (d = R_(r).then((_) => (m = _, _)));
    try {
      return await d;
    } catch {
      return f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, null;
    }
  }
  async function h(_) {
    const z = await p();
    if (z)
      try {
        const C = await up(z, _.chatId), E = Gf(C, _, s);
        await j_(z, { chatId: _.chatId, entries: E });
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const C = Lf(o), E = Kx(C, _, c);
      if (rp(o, E)) return;
      f = "memory";
    }
    const J = g.get(_.chatId) ?? [];
    g.set(_.chatId, Gf(J, _, s));
  }
  async function y(_) {
    const z = await p();
    if (z)
      try {
        return await up(z, _);
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return f === "localstorage" ? Lf(o).filter((J) => J.chatId === _) : g.get(_) ?? [];
  }
  async function b(_) {
    const z = await p();
    if (z)
      try {
        await z_(z, _);
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const J = Lf(o).filter((C) => C.chatId !== _);
      rp(o, J);
      return;
    }
    g.delete(_);
  }
  async function S(_, z) {
    const J = await y(_), C = Fx(J, _, z);
    return J.length > 0 && C.discards.length === J.length && await b(_), C;
  }
  function M() {
    m && (m.close(), m = null), d = null, g.clear();
  }
  return {
    getBackend: () => f,
    append: h,
    listForChat: y,
    clearChat: b,
    recoverForChat: S,
    dispose: M
  };
}
var $f = { exports: {} }, Uo = {}, Hf = { exports: {} }, Bf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sp;
function L_() {
  return sp || (sp = 1, (function(a) {
    function r(Z, Y) {
      var X = Z.length;
      Z.push(Y);
      e: for (; 0 < X; ) {
        var de = X - 1 >>> 1, G = Z[de];
        if (0 < c(G, Y))
          Z[de] = Y, Z[X] = G, X = de;
        else break e;
      }
    }
    function o(Z) {
      return Z.length === 0 ? null : Z[0];
    }
    function s(Z) {
      if (Z.length === 0) return null;
      var Y = Z[0], X = Z.pop();
      if (X !== Y) {
        Z[0] = X;
        e: for (var de = 0, G = Z.length, ge = G >>> 1; de < ge; ) {
          var he = 2 * (de + 1) - 1, be = Z[he], A = he + 1, L = Z[A];
          if (0 > c(be, X))
            A < G && 0 > c(L, be) ? (Z[de] = L, Z[A] = X, de = A) : (Z[de] = be, Z[he] = X, de = he);
          else if (A < G && 0 > c(L, X))
            Z[de] = L, Z[A] = X, de = A;
          else break e;
        }
      }
      return Y;
    }
    function c(Z, Y) {
      var X = Z.sortIndex - Y.sortIndex;
      return X !== 0 ? X : Z.id - Y.id;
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
    var g = [], p = [], h = 1, y = null, b = 3, S = !1, M = !1, _ = !1, z = !1, J = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, E = typeof setImmediate < "u" ? setImmediate : null;
    function $(Z) {
      for (var Y = o(p); Y !== null; ) {
        if (Y.callback === null) s(p);
        else if (Y.startTime <= Z)
          s(p), Y.sortIndex = Y.expirationTime, r(g, Y);
        else break;
        Y = o(p);
      }
    }
    function B(Z) {
      if (_ = !1, $(Z), !M)
        if (o(g) !== null)
          M = !0, Q || (Q = !0, oe());
        else {
          var Y = o(p);
          Y !== null && fe(B, Y.startTime - Z);
        }
    }
    var Q = !1, V = -1, D = 5, ue = -1;
    function ie() {
      return z ? !0 : !(a.unstable_now() - ue < D);
    }
    function ce() {
      if (z = !1, Q) {
        var Z = a.unstable_now();
        ue = Z;
        var Y = !0;
        try {
          e: {
            M = !1, _ && (_ = !1, C(V), V = -1), S = !0;
            var X = b;
            try {
              t: {
                for ($(Z), y = o(g); y !== null && !(y.expirationTime > Z && ie()); ) {
                  var de = y.callback;
                  if (typeof de == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var G = de(
                      y.expirationTime <= Z
                    );
                    if (Z = a.unstable_now(), typeof G == "function") {
                      y.callback = G, $(Z), Y = !0;
                      break t;
                    }
                    y === o(g) && s(g), $(Z);
                  } else s(g);
                  y = o(g);
                }
                if (y !== null) Y = !0;
                else {
                  var ge = o(p);
                  ge !== null && fe(
                    B,
                    ge.startTime - Z
                  ), Y = !1;
                }
              }
              break e;
            } finally {
              y = null, b = X, S = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? oe() : Q = !1;
        }
      }
    }
    var oe;
    if (typeof E == "function")
      oe = function() {
        E(ce);
      };
    else if (typeof MessageChannel < "u") {
      var ee = new MessageChannel(), re = ee.port2;
      ee.port1.onmessage = ce, oe = function() {
        re.postMessage(null);
      };
    } else
      oe = function() {
        J(ce, 0);
      };
    function fe(Z, Y) {
      V = J(function() {
        Z(a.unstable_now());
      }, Y);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(Z) {
      Z.callback = null;
    }, a.unstable_forceFrameRate = function(Z) {
      0 > Z || 125 < Z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : D = 0 < Z ? Math.floor(1e3 / Z) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, a.unstable_next = function(Z) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = b;
      }
      var X = b;
      b = Y;
      try {
        return Z();
      } finally {
        b = X;
      }
    }, a.unstable_requestPaint = function() {
      z = !0;
    }, a.unstable_runWithPriority = function(Z, Y) {
      switch (Z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Z = 3;
      }
      var X = b;
      b = Z;
      try {
        return Y();
      } finally {
        b = X;
      }
    }, a.unstable_scheduleCallback = function(Z, Y, X) {
      var de = a.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? de + X : de) : X = de, Z) {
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
      return G = X + G, Z = {
        id: h++,
        callback: Y,
        priorityLevel: Z,
        startTime: X,
        expirationTime: G,
        sortIndex: -1
      }, X > de ? (Z.sortIndex = X, r(p, Z), o(g) === null && Z === o(p) && (_ ? (C(V), V = -1) : _ = !0, fe(B, X - de))) : (Z.sortIndex = G, r(g, Z), M || S || (M = !0, Q || (Q = !0, oe()))), Z;
    }, a.unstable_shouldYield = ie, a.unstable_wrapCallback = function(Z) {
      var Y = b;
      return function() {
        var X = b;
        b = Y;
        try {
          return Z.apply(this, arguments);
        } finally {
          b = X;
        }
      };
    };
  })(Bf)), Bf;
}
var cp;
function $_() {
  return cp || (cp = 1, Hf.exports = L_()), Hf.exports;
}
var qf = { exports: {} }, Ot = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fp;
function H_() {
  if (fp) return Ot;
  fp = 1;
  var a = pd();
  function r(h) {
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
  var s = {
    d: {
      f: o,
      r: function() {
        throw Error(r(522));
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
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: S == null ? null : S === d ? d : "" + S,
      children: h,
      containerInfo: y,
      implementation: b
    };
  }
  var g = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(h, y) {
    if (h === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return Ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, Ot.browser = function(h) {
    return { $$typeof: f, _reason: h };
  }, Ot.createPortal = function(h, y) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(r(299));
    return m(h, y, null, b);
  }, Ot.flushSync = function(h) {
    var y = g.T, b = s.p;
    try {
      if (g.T = null, s.p = 2, h) return h();
    } finally {
      g.T = y, s.p = b, s.d.f();
    }
  }, Ot.preconnect = function(h, y) {
    typeof h == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, s.d.C(h, y));
  }, Ot.prefetchDNS = function(h) {
    typeof h == "string" && s.d.D(h);
  }, Ot.preinit = function(h, y) {
    if (typeof h == "string" && y && typeof y.as == "string") {
      var b = y.as, S = p(b, y.crossOrigin), M = typeof y.integrity == "string" ? y.integrity : void 0, _ = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      b === "style" ? s.d.S(
        h,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: S,
          integrity: M,
          fetchPriority: _
        }
      ) : b === "script" && s.d.X(h, {
        crossOrigin: S,
        integrity: M,
        fetchPriority: _,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Ot.preinitModule = function(h, y) {
    if (typeof h == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var b = p(
            y.as,
            y.crossOrigin
          );
          s.d.M(h, {
            crossOrigin: b,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && s.d.M(h);
  }, Ot.preload = function(h, y) {
    if (typeof h == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var b = y.as, S = p(b, y.crossOrigin);
      s.d.L(h, b, {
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
  }, Ot.preloadModule = function(h, y) {
    if (typeof h == "string")
      if (y) {
        var b = p(y.as, y.crossOrigin);
        s.d.m(h, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: b,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else s.d.m(h);
  }, Ot.requestFormReset = function(h) {
    s.d.r(h);
  }, Ot.unstable_batchedUpdates = function(h, y) {
    return h(y);
  }, Ot.useFormState = function(h, y, b) {
    return g.H.useFormState(h, y, b);
  }, Ot.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Ot.version = "19.3.1", Ot;
}
var dp;
function B_() {
  if (dp) return qf.exports;
  dp = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (r) {
        console.error(r);
      }
  }
  return a(), qf.exports = H_(), qf.exports;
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
var mp;
function q_() {
  if (mp) return Uo;
  mp = 1;
  var a = $_(), r = pd(), o = B_();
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
      var i = n.return;
      if (i === null) break;
      var u = i.alternate;
      if (u === null) {
        if (l = i.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (i.child === u.child) {
        for (u = i.child; u; ) {
          if (u === n) return g(i), e;
          if (u === l) return g(i), t;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== l.return) n = i, l = u;
      else {
        for (var v = !1, x = i.child; x; ) {
          if (x === n) {
            v = !0, n = i, l = u;
            break;
          }
          if (x === l) {
            v = !0, l = i, n = u;
            break;
          }
          x = x.sibling;
        }
        if (!v) {
          for (x = u.child; x; ) {
            if (x === n) {
              v = !0, n = u, l = i;
              break;
            }
            if (x === l) {
              v = !0, l = u, n = i;
              break;
            }
            x = x.sibling;
          }
          if (!v) throw Error(s(189));
        }
      }
      if (n.alternate !== l) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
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
  function y(e, t, n, l, i, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, l, i, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        t,
        n,
        l,
        i,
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
  function z(e) {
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
  function E(e, t, n) {
    return e === n ? !0 : e === t ? (J = e, !0) : !1;
  }
  function $(e, t, n) {
    return e === n ? (C = e, !1) : e === t ? (C !== null && (J = e), !0) : !1;
  }
  function B(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Q(e, t, n) {
    for (var l = 0, i = e; i; i = n(i)) l++;
    i = 0;
    for (var u = t; u; u = n(u)) i++;
    for (; 0 < l - i; ) e = n(e), l--;
    for (; 0 < i - l; ) t = n(t), i--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var V = Object.assign, D = Symbol.for("react.element"), ue = Symbol.for("react.transitional.element"), ie = Symbol.for("react.portal"), ce = Symbol.for("react.fragment"), oe = Symbol.for("react.strict_mode"), ee = Symbol.for("react.profiler"), re = Symbol.for("react.consumer"), fe = Symbol.for("react.context"), Z = Symbol.for("react.forward_ref"), Y = Symbol.for("react.suspense"), X = Symbol.for("react.suspense_list"), de = Symbol.for("react.memo"), G = Symbol.for("react.lazy"), ge = Symbol.for("react.activity"), he = Symbol.for("react.legacy_hidden"), be = Symbol.for("react.memo_cache_sentinel"), A = Symbol.for("react.view_transition"), L = Symbol.for("react.recoverable"), W = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var k = Symbol.for("react.client.reference");
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === k ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ce:
        return "Fragment";
      case ee:
        return "Profiler";
      case oe:
        return "StrictMode";
      case Y:
        return "Suspense";
      case X:
        return "SuspenseList";
      case ge:
        return "Activity";
      case A:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ie:
          return "Portal";
        case fe:
          return e.displayName || "Context";
        case re:
          return (e._context.displayName || "Context") + ".Consumer";
        case Z:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case de:
          return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
        case G:
          t = e._payload, e = e._init;
          try {
            return me(e(t));
          } catch {
          }
      }
    return null;
  }
  var pe = Array.isArray, ae = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, te = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Te = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, et = [], ht = -1;
  function Je(e) {
    return { current: e };
  }
  function qe(e) {
    0 > ht || (e.current = et[ht], et[ht] = null, ht--);
  }
  function Ae(e, t) {
    ht++, et[ht] = e.current, e.current = t;
  }
  var st = Je(null), Kt = Je(null), _t = Je(null), En = Je(null);
  function zn(e, t) {
    switch (Ae(_t, t), Ae(Kt, e), Ae(st, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Vv(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Vv(t), e = Gv(t, e);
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
    qe(st), Ae(st, e);
  }
  function dn() {
    qe(st), qe(Kt), qe(_t);
  }
  function ea(e) {
    var t = e.memoizedState;
    t !== null && (Ti._currentValue = t.memoizedState, Ae(En, e)), t = st.current;
    var n = Gv(t, e.type);
    t !== n && (Ae(Kt, e), Ae(st, n));
  }
  function _e(e) {
    Kt.current === e && (qe(st), qe(Kt)), En.current === e && (qe(En), Ti._currentValue = Te);
  }
  var Ie, it;
  function $t(e) {
    if (Ie === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Ie = t && t[1] || "", it = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ie + e + it;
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
              var P = function() {
                throw Error();
              };
              if (Object.defineProperty(P.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(P, []);
                } catch (se) {
                  var w = se;
                }
                Reflect.construct(e, [], P);
              } else {
                try {
                  P.call();
                } catch (se) {
                  w = se;
                }
                P = !1;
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
                  }), P = !0, new e();
                } finally {
                  P && (H !== void 0 ? Object.defineProperty(e.prototype, "props", H) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (se) {
                w = se;
              }
              (P = e()) && typeof P.catch == "function" && P.catch(function() {
              });
            }
          } catch (se) {
            if (se && w && typeof se.stack == "string")
              return [se.stack, w.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = l.DetermineComponentFrameRoot(), v = u[0], x = u[1];
      if (v && x) {
        var T = v.split(`
`), j = x.split(`
`);
        for (i = l = 0; l < T.length && !T[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; i < j.length && !j[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (l === T.length || i === j.length)
          for (l = T.length - 1, i = j.length - 1; 1 <= l && 0 <= i && T[l] !== j[i]; )
            i--;
        for (; 1 <= l && 0 <= i; l--, i--)
          if (T[l] !== j[i]) {
            if (l !== 1 || i !== 1)
              do
                if (l--, i--, 0 > i || T[l] !== j[i]) {
                  var q = `
` + T[l].replace(" at new ", " at ");
                  return e.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", e.displayName)), q;
                }
              while (1 <= l && 0 <= i);
            break;
          }
      }
    } finally {
      Un = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? $t(n) : "";
  }
  function es(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return $t(e.type);
      case 16:
        return $t("Lazy");
      case 13:
        return e.child !== t && t !== null ? $t("Suspense Fallback") : $t("Suspense");
      case 19:
        return $t("SuspenseList");
      case 0:
      case 15:
        return Ln(e.type, !1);
      case 11:
        return Ln(e.type.render, !1);
      case 1:
        return Ln(e.type, !0);
      case 31:
        return $t("Activity");
      case 30:
        return $t("ViewTransition");
      default:
        return "";
    }
  }
  function Fo(e) {
    try {
      var t = "", n = null;
      do
        t += es(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var $n = Object.prototype.hasOwnProperty, jl = a.unstable_scheduleCallback, zl = a.unstable_cancelCallback, Jo = a.unstable_shouldYield, Wo = a.unstable_requestPaint, Ut = a.unstable_now, er = a.unstable_getCurrentPriorityLevel, Ht = a.unstable_ImmediatePriority, Ul = a.unstable_UserBlockingPriority, $i = a.unstable_NormalPriority, yd = a.unstable_LowPriority, Hi = a.unstable_IdlePriority, I = a.log, F = a.unstable_setDisableYieldValue, ne = null, xe = null;
  function ze(e) {
    if (typeof I == "function" && F(e), xe && typeof xe.setStrictMode == "function")
      try {
        xe.setStrictMode(ne, e);
      } catch {
      }
  }
  var Ve = Math.clz32 ? Math.clz32 : Ct, tt = Math.log, Ke = Math.LN2;
  function Ct(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (tt(e) / Ke | 0) | 0;
  }
  var _n = 256, Ll = 262144, _a = 4194304;
  function ta(e) {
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
  function $l(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var i = 0, u = e.suspendedLanes, v = e.pingedLanes;
    e = e.warmLanes;
    var x = l & 134217727;
    return x !== 0 ? (l = x & ~u, l !== 0 ? i = ta(l) : (v &= x, v !== 0 ? i = ta(v) : n || (n = x & ~e, n !== 0 && (i = ta(n))))) : (x = l & ~u, x !== 0 ? i = ta(x) : v !== 0 ? i = ta(v) : n || (n = l & ~e, n !== 0 && (i = ta(n)))), i === 0 ? 0 : t !== 0 && t !== i && (t & u) === 0 && (u = i & -i, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : i;
  }
  function Ca(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Hn(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var l = 31 - Ve(n), i = 1 << l;
        t |= e[l], n &= ~i;
      }
    return t;
  }
  function Cn(e, t) {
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
  function al() {
    var e = _a;
    return _a <<= 1, (_a & 62914560) === 0 && (_a = 4194304), e;
  }
  function Hl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Aa(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ts(e, t, n, l, i, u) {
    var v = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var x = e.entanglements, T = e.expirationTimes, j = e.hiddenUpdates;
    for (n = v & ~n; 0 < n; ) {
      var q = 31 - Ve(n), P = 1 << q;
      x[q] = 0, T[q] = -1;
      var w = j[q];
      if (w !== null)
        for (j[q] = null, q = 0; q < w.length; q++) {
          var H = w[q];
          H !== null && (H.lane &= -536870913);
        }
      n &= ~P;
    }
    l !== 0 && Bt(e, l, 0), u !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(v & ~t));
  }
  function Bt(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Ve(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function Ta(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - Ve(n), i = 1 << l;
      i & t | e[l] & t && (e[l] |= t), n &= ~i;
    }
  }
  function bd(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : ns(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function ns(e) {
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
  function as(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function xd() {
    var e = te.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Mh(e.type));
  }
  function Sd(e, t) {
    var n = te.p;
    try {
      return te.p = e, t();
    } finally {
      te.p = n;
    }
  }
  var na = Math.random().toString(36).slice(2), At = "__reactFiber$" + na, Pt = "__reactProps$" + na, Bl = "__reactContainer$" + na, Ed = "__reactEvents$" + na, Ey = "__reactListeners$" + na, _y = "__reactHandles$" + na, _d = "__reactResources$" + na, Bi = "__reactMarker$" + na, tr = "__reactLoad$" + na;
  function nr(e) {
    delete e[At], delete e[Pt], delete e[Ey], delete e[_y];
  }
  function ll(e) {
    var t;
    if (t = e[At]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Bl] || n[At]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = rh(e); e !== null; ) {
            if (n = e[At]) return n;
            e = rh(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function ql(e) {
    if (e = e[At] || e[Bl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function qi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Il(e) {
    var t = e[_d];
    return t || (t = e[_d] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function yt(e) {
    e[Bi] = !0;
  }
  function Cd(e) {
    e[tr] = void 0;
  }
  var Ad = /* @__PURE__ */ new Set(), Td = {};
  function il(e, t) {
    Vl(e, t), Vl(e + "Capture", t);
  }
  function Vl(e, t) {
    for (Td[e] = t, e = 0; e < t.length; e++)
      Ad.add(t[e]);
  }
  var Cy = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Md = {}, Nd = {};
  function Ay(e) {
    return $n.call(Nd, e) ? !0 : $n.call(Md, e) ? !1 : Cy.test(e) ? Nd[e] = !0 : (Md[e] = !0, !1);
  }
  var $e = !1;
  function Dd() {
    var e = $e;
    return $e = !1, e;
  }
  function ar(e, t, n) {
    if (Ay(t))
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
  function lr(e, t, n) {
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
  function aa(e, t, n, l) {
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
  function an(e) {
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
  function kd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ty(e, t, n) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var i = l.get, u = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(v) {
          n = "" + v, u.call(this, v);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(v) {
          n = "" + v;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function ls(e) {
    if (!e._valueTracker) {
      var t = kd(e) ? "checked" : "value";
      e._valueTracker = Ty(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Od(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = kd(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  var My = /[\n"\\]/g;
  function mn(e) {
    return e.replace(
      My,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function is(e, t, n, l, i, u, v, x) {
    e.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.type = v : e.removeAttribute("type"), t != null ? v === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + an(t)) : e.value !== "" + an(t) && (e.value = "" + an(t)) : v !== "submit" && v !== "reset" || e.removeAttribute("value"), t != null ? v === "number" && e.value == t ? os(e, an(e.value)) : os(e, an(t)) : n != null ? os(e, an(n)) : l != null && e.removeAttribute("value"), i == null && u != null && (e.defaultChecked = !!u), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + an(x) : e.removeAttribute("name");
  }
  function wd(e, t, n, l, i, u, v, x) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        ls(e);
        return;
      }
      n = n != null ? "" + an(n) : "", t = t != null ? "" + an(t) : n, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? i, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = x ? e.checked : !!l, e.defaultChecked = !!l, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (e.name = v), ls(e);
  }
  function os(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Gl(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++)
        t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++)
        i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + an(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, l && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Rd(e, t, n) {
    if (t != null && (t = "" + an(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + an(n) : "";
  }
  function jd(e, t, n, l) {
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
    n = an(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), ls(e);
  }
  function Yl(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ny = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function zd(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Ny.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Ud(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", $e = !0);
      for (var i in t)
        l = t[i], t.hasOwnProperty(i) && n[i] !== l && (zd(e, i, l), $e = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && zd(e, u, t[u]);
  }
  function rs(e) {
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
  ]), ky = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ir(e) {
    return ky.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Bn() {
  }
  var us = null;
  function ss(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Xl = null, Ql = null;
  function Ld(e) {
    var t = ql(e);
    if (t && (e = t.stateNode)) {
      var n = e[Pt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (is(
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
              'input[name="' + mn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var i = l[Pt] || null;
                if (!i) throw Error(s(90));
                is(
                  l,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              l = n[t], l.form === e.form && Od(l);
          }
          break e;
        case "textarea":
          Rd(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Gl(e, !!n.multiple, t, !1);
      }
    }
  }
  var cs = !1;
  function $d(e, t, n) {
    if (cs) return e(t, n);
    cs = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (cs = !1, (Xl !== null || Ql !== null) && (iu(), Xl && (t = Xl, e = Ql, Ql = Xl = null, Ld(t), e)))
        for (t = 0; t < e.length; t++) Ld(e[t]);
    }
  }
  function Ii(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = n[Pt] || null;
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
  var la = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), fs = !1;
  if (la)
    try {
      var Vi = {};
      Object.defineProperty(Vi, "passive", {
        get: function() {
          fs = !0;
        }
      }), window.addEventListener("test", Vi, Vi), window.removeEventListener("test", Vi, Vi);
    } catch {
      fs = !1;
    }
  var Ma = null, ds = null, or = null;
  function Hd() {
    if (or) return or;
    var e, t = ds, n = t.length, l, i = "value" in Ma ? Ma.value : Ma.textContent, u = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var v = n - e;
    for (l = 1; l <= v && t[n - l] === i[u - l]; l++) ;
    return or = i.slice(e, 1 < l ? 1 - l : void 0);
  }
  function rr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ur() {
    return !0;
  }
  function Bd() {
    return !1;
  }
  function qt(e) {
    function t(n, l, i, u, v) {
      this._reactName = n, this._targetInst = i, this.type = l, this.nativeEvent = u, this.target = v, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(u) : u[x]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ur : Bd, this.isPropagationStopped = Bd, this;
    }
    return V(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ur);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ur);
      },
      persist: function() {
      },
      isPersistent: ur
    }), t;
  }
  var Na = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, sr = qt(Na), Gi = V({}, Na, { view: 0, detail: 0 }), Oy = qt(Gi), ms, gs, Yi, cr = V({}, Gi, {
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
    getModifierState: hs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Yi && (Yi && e.type === "mousemove" ? (ms = e.screenX - Yi.screenX, gs = e.screenY - Yi.screenY) : gs = ms = 0, Yi = e), ms);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : gs;
    }
  }), qd = qt(cr), wy = V({}, cr, { dataTransfer: 0 }), Ry = qt(wy), jy = V({}, Gi, { relatedTarget: 0 }), vs = qt(jy), zy = V({}, Na, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Uy = qt(zy), Ly = V({}, Na, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), $y = qt(Ly), Hy = V({}, Na, { data: 0 }), Id = qt(Hy), By = {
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
  }, Iy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Vy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Iy[e]) ? !!t[e] : !1;
  }
  function hs() {
    return Vy;
  }
  var Gy = V({}, Gi, {
    key: function(e) {
      if (e.key) {
        var t = By[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = rr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? qy[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: hs,
    charCode: function(e) {
      return e.type === "keypress" ? rr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? rr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Yy = qt(Gy), Xy = V({}, cr, {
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
  }), Vd = qt(Xy), Qy = V({}, Na, { submitter: 0 }), Ky = qt(Qy), Py = V({}, Gi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: hs
  }), Zy = qt(Py), Fy = V({}, Na, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Jy = qt(Fy), Wy = V({}, cr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), e0 = qt(Wy), t0 = V({}, Na, {
    newState: 0,
    oldState: 0,
    source: 0
  }), n0 = qt(t0), a0 = [9, 13, 27, 32], ps = la && "CompositionEvent" in window, Xi = null;
  la && "documentMode" in document && (Xi = document.documentMode);
  var l0 = la && "TextEvent" in window && !Xi, Gd = la && (!ps || Xi && 8 < Xi && 11 >= Xi), Yd = " ", Xd = !1;
  function Qd(e, t) {
    switch (e) {
      case "keyup":
        return a0.indexOf(t.keyCode) !== -1;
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
  function Kd(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Kl = !1;
  function i0(e, t) {
    switch (e) {
      case "compositionend":
        return Kd(t);
      case "keypress":
        return t.which !== 32 ? null : (Xd = !0, Yd);
      case "textInput":
        return e = t.data, e === Yd && Xd ? null : e;
      default:
        return null;
    }
  }
  function o0(e, t) {
    if (Kl)
      return e === "compositionend" || !ps && Qd(e, t) ? (e = Hd(), or = ds = Ma = null, Kl = !1, e) : null;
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
        return Gd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var r0 = {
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
  function Pd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!r0[e.type] : t === "textarea";
  }
  function Zd(e, t, n, l) {
    Xl ? Ql ? Ql.push(l) : Ql = [l] : Xl = l, t = fu(t, "onChange"), 0 < t.length && (n = new sr(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var Qi = null, Ki = null;
  function u0(e) {
    Lv(e, 0);
  }
  function fr(e) {
    var t = qi(e);
    if (Od(t)) return e;
  }
  function Fd(e, t) {
    if (e === "change") return t;
  }
  var Jd = !1;
  if (la) {
    var ys;
    if (la) {
      var bs = "oninput" in document;
      if (!bs) {
        var Wd = document.createElement("div");
        Wd.setAttribute("oninput", "return;"), bs = typeof Wd.oninput == "function";
      }
      ys = bs;
    } else ys = !1;
    Jd = ys && (!document.documentMode || 9 < document.documentMode);
  }
  function em() {
    Qi && (Qi.detachEvent("onpropertychange", tm), Ki = Qi = null);
  }
  function tm(e) {
    if (e.propertyName === "value" && fr(Ki)) {
      var t = [];
      Zd(
        t,
        Ki,
        e,
        ss(e)
      ), $d(u0, t);
    }
  }
  function s0(e, t, n) {
    e === "focusin" ? (em(), Qi = t, Ki = n, Qi.attachEvent("onpropertychange", tm)) : e === "focusout" && em();
  }
  function c0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return fr(Ki);
  }
  function f0(e, t) {
    if (e === "click") return fr(t);
  }
  function d0(e, t) {
    if (e === "input" || e === "change")
      return fr(t);
  }
  function m0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ln = typeof Object.is == "function" ? Object.is : m0;
  function Pi(e, t) {
    if (ln(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var i = n[l];
      if (!$n.call(t, i) || !ln(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function xs(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function nm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function am(e, t) {
    var n = nm(e);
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
      n = nm(n);
    }
  }
  function lm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? lm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function im(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = xs(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = xs(e.document);
    }
    return t;
  }
  function Ss(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var g0 = la && "documentMode" in document && 11 >= document.documentMode, Pl = null, Es = null, Zi = null, _s = !1;
  function om(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    _s || Pl == null || Pl !== xs(l) || (l = Pl, "selectionStart" in l && Ss(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Zi && Pi(Zi, l) || (Zi = l, l = fu(Es, "onSelect"), 0 < l.length && (t = new sr(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: l }), t.target = Pl)));
  }
  function ol(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Zl = {
    animationend: ol("Animation", "AnimationEnd"),
    animationiteration: ol("Animation", "AnimationIteration"),
    animationstart: ol("Animation", "AnimationStart"),
    transitionrun: ol("Transition", "TransitionRun"),
    transitionstart: ol("Transition", "TransitionStart"),
    transitioncancel: ol("Transition", "TransitionCancel"),
    transitionend: ol("Transition", "TransitionEnd")
  }, Cs = {}, rm = {};
  la && (rm = document.createElement("div").style, "AnimationEvent" in window || (delete Zl.animationend.animation, delete Zl.animationiteration.animation, delete Zl.animationstart.animation), "TransitionEvent" in window || delete Zl.transitionend.transition);
  function rl(e) {
    if (Cs[e]) return Cs[e];
    if (!Zl[e]) return e;
    var t = Zl[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in rm)
        return Cs[e] = t[n];
    return e;
  }
  var um = rl("animationend"), sm = rl("animationiteration"), cm = rl("animationstart"), v0 = rl("transitionrun"), h0 = rl("transitionstart"), p0 = rl("transitioncancel"), fm = rl("transitionend"), dm = /* @__PURE__ */ new Map(), As = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  As.push("scrollEnd");
  function An(e, t) {
    dm.set(e, t), il(t, [e]);
  }
  var y0 = 0;
  function ia(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Dn.identifierPrefix;
    var n = y0++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function mm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = hi;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var i = e[n[l]];
        if (i != null) {
          if (i === "none") return "none";
          t = t == null ? i : t + (" " + i);
        }
      }
    return t ?? e.default;
  }
  function oa(e, t) {
    return e = mm(e), t = mm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var dr = typeof reportError == "function" ? reportError : function(e) {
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
  }, gn = [], Fl = 0, Ts = 0;
  function mr() {
    for (var e = Fl, t = Ts = Fl = 0; t < e; ) {
      var n = gn[t];
      gn[t++] = null;
      var l = gn[t];
      gn[t++] = null;
      var i = gn[t];
      gn[t++] = null;
      var u = gn[t];
      if (gn[t++] = null, l !== null && i !== null) {
        var v = l.pending;
        v === null ? i.next = i : (i.next = v.next, v.next = i), l.pending = i;
      }
      u !== 0 && gm(n, i, u);
    }
  }
  function gr(e, t, n, l) {
    gn[Fl++] = e, gn[Fl++] = t, gn[Fl++] = n, gn[Fl++] = l, Ts |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Ms(e, t, n, l) {
    return gr(e, t, n, l), vr(e);
  }
  function ul(e, t) {
    return gr(e, null, null, t), vr(e);
  }
  function gm(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var i = !1, u = e.return; u !== null; )
      u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (i = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, i && t !== null && (i = 31 - Ve(n), e = u.hiddenUpdates, l = e[i], l === null ? e[i] = [t] : l.push(t), t.lane = n | 536870912), u) : null;
  }
  function vr(e) {
    if (50 < bo)
      throw bo = 0, lu = null, Error(s(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Jl = {};
  function b0(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Zt(e, t, n, l) {
    return new b0(e, t, n, l);
  }
  function Ns(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ra(e, t) {
    var n = e.alternate;
    return n === null ? (n = Zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function vm(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function hr(e, t, n, l, i, u) {
    var v = 0;
    if (l = e, typeof l == "function") Ns(l) && (v = 1);
    else if (typeof l == "string")
      v = Qb(
        e,
        n,
        st.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case ge:
          return e = Zt(31, n, t, i), e.elementType = ge, e.lanes = u, e;
        case ce:
          return sl(n.children, i, u, t);
        case oe:
          v = 8, i |= 24;
          break;
        case ee:
          return e = Zt(12, n, t, i | 2), e.elementType = ee, e.lanes = u, e;
        case Y:
          return e = Zt(13, n, t, i), e.elementType = Y, e.lanes = u, e;
        case X:
          return e = Zt(19, n, t, i), e.elementType = X, e.lanes = u, e;
        case he:
        case A:
          return e = i | 32, e = Zt(30, n, t, e), e.elementType = A, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case fe:
                v = 10;
                break e;
              case re:
                v = 9;
                break e;
              case Z:
                v = 11;
                break e;
              case de:
                v = 14;
                break e;
              case G:
                v = 16, l = null;
                break e;
            }
          v = 29, n = Error(
            s(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Zt(v, n, t, i), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function sl(e, t, n, l) {
    return e = Zt(7, e, l, t), e.lanes = n, e;
  }
  function Ds(e, t, n) {
    return e = Zt(6, e, null, t), e.lanes = n, e;
  }
  function hm(e) {
    var t = Zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ks(e, t, n) {
    return t = Zt(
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
  var pm = /* @__PURE__ */ new WeakMap();
  function vn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = pm.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Fo(t)
      }, pm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Fo(t)
    };
  }
  var Wl = [], ei = 0, pr = null, Fi = 0, hn = [], pn = 0, Da = null, qn = 1, In = "";
  function ua(e, t) {
    Wl[ei++] = Fi, Wl[ei++] = pr, pr = e, Fi = t;
  }
  function ym(e, t, n) {
    hn[pn++] = qn, hn[pn++] = In, hn[pn++] = Da, Da = e;
    var l = qn;
    e = In;
    var i = 32 - Ve(l) - 1;
    l &= ~(1 << i), n += 1;
    var u = 32 - Ve(t) + i;
    if (30 < u) {
      var v = i - i % 5;
      u = (l & (1 << v) - 1).toString(32), l >>= v, i -= v, qn = 1 << 32 - Ve(t) + i | n << i | l, In = u + e;
    } else
      qn = 1 << u | n << i | l, In = e;
  }
  function yr(e) {
    e.return !== null && (ua(e, 1), ym(e, 1, 0));
  }
  function Os(e) {
    for (; e === pr; )
      pr = Wl[--ei], Wl[ei] = null, Fi = Wl[--ei], Wl[ei] = null;
    for (; e === Da; )
      Da = hn[--pn], hn[pn] = null, In = hn[--pn], hn[pn] = null, qn = hn[--pn], hn[pn] = null;
  }
  function bm(e, t) {
    hn[pn++] = qn, hn[pn++] = In, hn[pn++] = Da, qn = t.id, In = t.overflow, Da = e;
  }
  var bt = null, nt = null, ke = !1, ka = null, yn = !1, ws = Error(s(519));
  function Oa(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ji(vn(t, e)), ws;
  }
  function xm(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[At] = e, t[Pt] = l, n) {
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
        for (n = 0; n < So.length; n++)
          we(So[n], t);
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
        we("invalid", t), wd(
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
        we("invalid", t), jd(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || qv(t.textContent, n) ? (l.popover != null && (we("beforetoggle", t), we("toggle", t)), l.onScroll != null && we("scroll", t), l.onScrollEnd != null && we("scrollend", t), l.onClick != null && (t.onclick = Bn), t = !0) : t = !1, t || Oa(e, !0);
  }
  function br(e) {
    for (bt = e.return; bt; )
      switch (bt.tag) {
        case 5:
        case 31:
        case 13:
          yn = !1;
          return;
        case 27:
        case 3:
          yn = !0;
          return;
        default:
          bt = bt.return;
      }
  }
  function ti(e) {
    if (e !== bt) return !1;
    if (!ke) return br(e), ke = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || sf(e.type, e.memoizedProps)), n = !n), n && nt && Oa(e), br(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      nt = oh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      nt = oh(e);
    } else
      t === 27 ? (t = nt, Qa(e.type) ? (e = yf, yf = null, nt = e) : nt = t) : nt = bt ? xn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function cl() {
    nt = bt = null, ke = !1;
  }
  function Rs() {
    var e = ka;
    return e !== null && (Wt === null ? Wt = e : Wt.push.apply(
      Wt,
      e
    ), ka = null), e;
  }
  function Ji(e) {
    ka === null ? ka = [e] : ka.push(e);
  }
  var js = Je(null), fl = null, sa = null;
  function wa(e, t, n) {
    Ae(js, t._currentValue), t._currentValue = n;
  }
  function ca(e) {
    e._currentValue = js.current, qe(js);
  }
  function xr(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function zs(e, t, n, l) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var u = i.dependencies;
      if (u !== null) {
        var v = i.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var x = u;
          u = i;
          for (var T = 0; T < t.length; T++)
            if (x.context === t[T]) {
              u.lanes |= n, x = u.alternate, x !== null && (x.lanes |= n), xr(
                u.return,
                n,
                e
              ), l || (v = null);
              break e;
            }
          u = x.next;
        }
      } else if (i.tag === 18) {
        if (v = i.return, v === null) throw Error(s(341));
        v.lanes |= n, u = v.alternate, u !== null && (u.lanes |= n), xr(v, n, e), v = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, v = i.alternate, v !== null && (v.lanes |= n), xr(
          i.return,
          n,
          e
        ), v = i.child, v = v !== null ? v.sibling : null) : v = i.child;
      if (v !== null) v.return = i;
      else
        for (v = i; v !== null; ) {
          if (v === e) {
            v = null;
            break;
          }
          if (i = v.sibling, i !== null) {
            i.return = v.return, v = i;
            break;
          }
          v = v.return;
        }
      i = v;
    }
  }
  function dl(e, t, n, l) {
    e = null;
    for (var i = t, u = !1; i !== null; ) {
      if (!u) {
        if ((i.flags & 524288) !== 0) u = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var v = i.alternate;
        if (v === null) throw Error(s(387));
        if (v = v.memoizedProps, v !== null) {
          var x = i.type;
          ln(i.pendingProps.value, v.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (i === En.current) {
        if (v = i.alternate, v === null) throw Error(s(387));
        v.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(Ti) : e = [Ti]);
      }
      i = i.return;
    }
    return e !== null && zs(
      t,
      e,
      n,
      l
    ), t.flags |= 262144, e !== null;
  }
  function Sr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ln(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ml(e) {
    fl = e, sa = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Tt(e) {
    return Sm(fl, e);
  }
  function Er(e, t) {
    return fl === null && ml(e), Sm(e, t);
  }
  function Sm(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, sa === null) {
      if (e === null) throw Error(s(308));
      sa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else sa = sa.next = t;
    return n;
  }
  var x0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, S0 = a.unstable_scheduleCallback, E0 = a.unstable_NormalPriority, dt = {
    $$typeof: fe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Us() {
    return {
      controller: new x0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Wi(e) {
    e.refCount--, e.refCount === 0 && S0(E0, function() {
      e.controller.abort();
    });
  }
  function Em(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        n.indexOf(l) === -1 && n.push(l);
      }
    }
  }
  var eo = null;
  function _0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var to = null, Ls = 0, gl = 0, ni = null;
  function C0(e, t) {
    if (to === null) {
      var n = to = [];
      Ls = 0, gl = Wc(), ni = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return Ls++, t.then(_m, _m), t;
  }
  function _m() {
    if (--Ls === 0 && (eo = null, to !== null)) {
      ni !== null && (ni.status = "fulfilled");
      var e = to;
      to = null, gl = 0, ni = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function A0(e, t) {
    var n = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        n.push(i);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var i = 0; i < n.length; i++) (0, n[i])(t);
      },
      function(i) {
        for (l.status = "rejected", l.reason = i, i = 0; i < n.length; i++)
          (0, n[i])(void 0);
      }
    ), l;
  }
  var Cm = ae.S;
  ae.S = function(e, t) {
    if (hv = Ut(), typeof t == "object" && t !== null && typeof t.then == "function" && C0(e, t), eo !== null)
      for (var n = xi; n !== null; )
        Em(n, eo), n = n.next;
    if (n = e.types, n !== null) {
      for (var l = xi; l !== null; )
        Em(l, n), l = l.next;
      if (gl !== 0) {
        l = eo, l === null && (l = eo = []);
        for (var i = 0; i < n.length; i++) {
          var u = n[i];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Cm !== null && Cm(e, t);
  };
  var vl = Je(null);
  function $s() {
    var e = vl.current;
    return e !== null ? e : We.pooledCache;
  }
  function _r(e, t) {
    t === null ? Ae(vl, vl.current) : Ae(vl, t.pool);
  }
  function Am() {
    var e = $s();
    return e === null ? null : { parent: dt._currentValue, pool: e };
  }
  var ai = Error(s(460)), Hs = Error(s(474)), Cr = Error(s(542)), Ar = { then: function() {
  } };
  function Tm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Mm(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Bn, Bn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Dm(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Bn, Bn);
        else {
          if (e = We, e !== null && 100 < e.shellSuspendCounter)
            throw Error(s(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Dm(e), e;
        }
        throw pl = t, ai;
    }
  }
  function hl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (pl = n, ai) : n;
    }
  }
  var pl = null;
  function Nm() {
    if (pl === null) throw Error(s(459));
    var e = pl;
    return pl = null, e;
  }
  function Dm(e) {
    if (e === ai || e === Cr)
      throw Error(s(483));
  }
  var li = null, no = 0;
  function Tr(e) {
    var t = no;
    return no += 1, li === null && (li = []), Mm(li, e, t);
  }
  function Ra(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Mr(e, t) {
    throw t.$$typeof === D ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(
      s(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function km(e) {
    function t(R, N) {
      if (e) {
        var U = R.deletions;
        U === null ? (R.deletions = [N], R.flags |= 16) : U.push(N);
      }
    }
    function n(R, N) {
      if (!e) return null;
      for (; N !== null; )
        t(R, N), N = N.sibling;
      return null;
    }
    function l(R) {
      for (var N = /* @__PURE__ */ new Map(); R !== null; )
        R.key === null ? N.set(R.index, R) : N.set(R.key, R), R = R.sibling;
      return N;
    }
    function i(R, N) {
      return R = ra(R, N), R.index = 0, R.sibling = null, R;
    }
    function u(R, N, U) {
      return R.index = U, e ? (U = R.alternate, U !== null ? (U = U.index, U < N ? (R.flags |= 2, N) : U) : (R.flags |= 134217730, N)) : (R.flags |= 1048576, N);
    }
    function v(R) {
      return e && R.alternate === null && (R.flags |= 134217730), R;
    }
    function x(R, N, U, K) {
      return N === null || N.tag !== 6 ? (N = Ds(U, R.mode, K), N.return = R, N) : (N = i(N, U), N.return = R, N);
    }
    function T(R, N, U, K) {
      var ve = U.type;
      return ve === ce ? (R = q(
        R,
        N,
        U.props.children,
        K,
        U.key
      ), Ra(R, U), R) : N !== null && (N.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === G && hl(ve) === N.type) ? (N = i(N, U.props), Ra(N, U), N.return = R, N) : (N = hr(
        U.type,
        U.key,
        U.props,
        null,
        R.mode,
        K
      ), Ra(N, U), N.return = R, N);
    }
    function j(R, N, U, K) {
      return N === null || N.tag !== 4 || N.stateNode.containerInfo !== U.containerInfo || N.stateNode.implementation !== U.implementation ? (N = ks(U, R.mode, K), N.return = R, N) : (N = i(N, U.children || []), N.return = R, N);
    }
    function q(R, N, U, K, ve) {
      return N === null || N.tag !== 7 ? (N = sl(
        U,
        R.mode,
        K,
        ve
      ), N.return = R, N) : (N = i(N, U), N.return = R, N);
    }
    function P(R, N, U) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return N = Ds(
          "" + N,
          R.mode,
          U
        ), N.return = R, N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ue:
            return U = hr(
              N.type,
              N.key,
              N.props,
              null,
              R.mode,
              U
            ), Ra(U, N), U.return = R, U;
          case ie:
            return N = ks(
              N,
              R.mode,
              U
            ), N.return = R, N;
          case G:
            return N = hl(N), P(R, N, U);
        }
        if (pe(N) || le(N))
          return N = sl(
            N,
            R.mode,
            U,
            null
          ), N.return = R, N;
        if (typeof N.then == "function")
          return P(R, Tr(N), U);
        if (N.$$typeof === fe)
          return P(
            R,
            Er(R, N),
            U
          );
        Mr(R, N);
      }
      return null;
    }
    function w(R, N, U, K) {
      var ve = N !== null ? N.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return ve !== null ? null : x(R, N, "" + U, K);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case ue:
            return U.key === ve ? T(R, N, U, K) : null;
          case ie:
            return U.key === ve ? j(R, N, U, K) : null;
          case G:
            return U = hl(U), w(R, N, U, K);
        }
        if (pe(U) || le(U))
          return ve !== null ? null : q(R, N, U, K, null);
        if (typeof U.then == "function")
          return w(
            R,
            N,
            Tr(U),
            K
          );
        if (U.$$typeof === fe)
          return w(
            R,
            N,
            Er(R, U),
            K
          );
        Mr(R, U);
      }
      return null;
    }
    function H(R, N, U, K, ve) {
      if (typeof K == "string" && K !== "" || typeof K == "number" || typeof K == "bigint")
        return R = R.get(U) || null, x(N, R, "" + K, ve);
      if (typeof K == "object" && K !== null) {
        switch (K.$$typeof) {
          case ue:
            return R = R.get(
              K.key === null ? U : K.key
            ) || null, T(N, R, K, ve);
          case ie:
            return R = R.get(
              K.key === null ? U : K.key
            ) || null, j(N, R, K, ve);
          case G:
            return K = hl(K), H(
              R,
              N,
              U,
              K,
              ve
            );
        }
        if (pe(K) || le(K))
          return R = R.get(U) || null, q(N, R, K, ve, null);
        if (typeof K.then == "function")
          return H(
            R,
            N,
            U,
            Tr(K),
            ve
          );
        if (K.$$typeof === fe)
          return H(
            R,
            N,
            U,
            Er(N, K),
            ve
          );
        Mr(N, K);
      }
      return null;
    }
    function se(R, N, U, K) {
      for (var ve = null, je = null, Se = N, Ce = N = 0, vt = null; Se !== null && Ce < U.length; Ce++) {
        Se.index > Ce ? (vt = Se, Se = null) : vt = Se.sibling;
        var Ue = w(
          R,
          Se,
          U[Ce],
          K
        );
        if (Ue === null) {
          Se === null && (Se = vt);
          break;
        }
        e && Se && Ue.alternate === null && t(R, Se), N = u(Ue, N, Ce), je === null ? ve = Ue : je.sibling = Ue, je = Ue, Se = vt;
      }
      if (Ce === U.length)
        return n(R, Se), ke && ua(R, Ce), ve;
      if (Se === null) {
        for (; Ce < U.length; Ce++)
          Se = P(R, U[Ce], K), Se !== null && (N = u(
            Se,
            N,
            Ce
          ), je === null ? ve = Se : je.sibling = Se, je = Se);
        return ke && ua(R, Ce), ve;
      }
      for (Se = l(Se); Ce < U.length; Ce++)
        vt = H(
          Se,
          R,
          Ce,
          U[Ce],
          K
        ), vt !== null && (e && (Ue = vt.alternate, Ue !== null && Se.delete(Ue.key === null ? Ce : Ue.key)), N = u(
          vt,
          N,
          Ce
        ), je === null ? ve = vt : je.sibling = vt, je = vt);
      return e && Se.forEach(function(Ja) {
        return t(R, Ja);
      }), ke && ua(R, Ce), ve;
    }
    function ye(R, N, U, K) {
      if (U == null) throw Error(s(151));
      for (var ve = null, je = null, Se = N, Ce = N = 0, vt = null, Ue = U.next(); Se !== null && !Ue.done; Ce++, Ue = U.next()) {
        Se.index > Ce ? (vt = Se, Se = null) : vt = Se.sibling;
        var Ja = w(R, Se, Ue.value, K);
        if (Ja === null) {
          Se === null && (Se = vt);
          break;
        }
        e && Se && Ja.alternate === null && t(R, Se), N = u(Ja, N, Ce), je === null ? ve = Ja : je.sibling = Ja, je = Ja, Se = vt;
      }
      if (Ue.done)
        return n(R, Se), ke && ua(R, Ce), ve;
      if (Se === null) {
        for (; !Ue.done; Ce++, Ue = U.next())
          Ue = P(R, Ue.value, K), Ue !== null && (N = u(Ue, N, Ce), je === null ? ve = Ue : je.sibling = Ue, je = Ue);
        return ke && ua(R, Ce), ve;
      }
      for (Se = l(Se); !Ue.done; Ce++, Ue = U.next())
        Ue = H(Se, R, Ce, Ue.value, K), Ue !== null && (e && (vt = Ue.alternate, vt !== null && Se.delete(
          vt.key === null ? Ce : vt.key
        )), N = u(Ue, N, Ce), je === null ? ve = Ue : je.sibling = Ue, je = Ue);
      return e && Se.forEach(function(ix) {
        return t(R, ix);
      }), ke && ua(R, Ce), ve;
    }
    function De(R, N, U, K) {
      if (typeof U == "object" && U !== null && U.type === ce && U.key === null && U.props.ref === void 0 && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case ue:
            e: {
              for (var ve = U.key; N !== null; ) {
                if (N.key === ve) {
                  if (ve = U.type, ve === ce) {
                    if (N.tag === 7) {
                      n(
                        R,
                        N.sibling
                      ), K = i(
                        N,
                        U.props.children
                      ), Ra(K, U), K.return = R, R = K;
                      break e;
                    }
                  } else if (N.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === G && hl(ve) === N.type) {
                    n(
                      R,
                      N.sibling
                    ), K = i(N, U.props), Ra(K, U), K.return = R, R = K;
                    break e;
                  }
                  n(R, N);
                  break;
                } else t(R, N);
                N = N.sibling;
              }
              U.type === ce ? (K = sl(
                U.props.children,
                R.mode,
                K,
                U.key
              ), Ra(K, U), K.return = R, R = K) : (K = hr(
                U.type,
                U.key,
                U.props,
                null,
                R.mode,
                K
              ), Ra(K, U), K.return = R, R = K);
            }
            return v(R);
          case ie:
            e: {
              for (ve = U.key; N !== null; ) {
                if (N.key === ve)
                  if (N.tag === 4 && N.stateNode.containerInfo === U.containerInfo && N.stateNode.implementation === U.implementation) {
                    n(
                      R,
                      N.sibling
                    ), K = i(N, U.children || []), K.return = R, R = K;
                    break e;
                  } else {
                    n(R, N);
                    break;
                  }
                else t(R, N);
                N = N.sibling;
              }
              K = ks(U, R.mode, K), K.return = R, R = K;
            }
            return v(R);
          case G:
            return U = hl(U), De(
              R,
              N,
              U,
              K
            );
        }
        if (pe(U))
          return se(
            R,
            N,
            U,
            K
          );
        if (le(U)) {
          if (ve = le(U), typeof ve != "function") throw Error(s(150));
          return U = ve.call(U), ye(
            R,
            N,
            U,
            K
          );
        }
        if (typeof U.then == "function")
          return De(
            R,
            N,
            Tr(U),
            K
          );
        if (U.$$typeof === fe)
          return De(
            R,
            N,
            Er(R, U),
            K
          );
        Mr(R, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, N !== null && N.tag === 6 ? (n(R, N.sibling), K = i(N, U), K.return = R, R = K) : (n(R, N), K = Ds(U, R.mode, K), K.return = R, R = K), v(R)) : n(R, N);
    }
    return function(R, N, U, K) {
      try {
        no = 0;
        var ve = De(
          R,
          N,
          U,
          K
        );
        return li = null, ve;
      } catch (Se) {
        if (Se === ai || Se === Cr) throw Se;
        var je = Zt(29, Se, null, R.mode);
        return je.lanes = K, je.return = R, je;
      } finally {
      }
    };
  }
  var yl = km(!0), Om = km(!1), ja = !1;
  function Bs(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function qs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function za(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ua(e, t, n) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Be & 2) !== 0) {
      var i = l.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), l.pending = t, t = vr(e), gm(e, null, n), t;
    }
    return gr(e, l, t, n), vr(e);
  }
  function ao(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Ta(e, n);
    }
  }
  function Is(e, t) {
    var n = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var i = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var v = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? i = u = v : u = u.next = v, n = n.next;
        } while (n !== null);
        u === null ? i = u = t : u = u.next = t;
      } else i = u = t;
      n = {
        baseState: l.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Vs = !1;
  function lo() {
    if (Vs) {
      var e = ni;
      if (e !== null) throw e;
    }
  }
  function io(e, t, n, l) {
    Vs = !1;
    var i = e.updateQueue;
    ja = !1;
    var u = i.firstBaseUpdate, v = i.lastBaseUpdate, x = i.shared.pending;
    if (x !== null) {
      i.shared.pending = null;
      var T = x, j = T.next;
      T.next = null, v === null ? u = j : v.next = j, v = T;
      var q = e.alternate;
      q !== null && (q = q.updateQueue, x = q.lastBaseUpdate, x !== v && (x === null ? q.firstBaseUpdate = j : x.next = j, q.lastBaseUpdate = T));
    }
    if (u !== null) {
      var P = i.baseState;
      v = 0, q = j = T = null, x = u;
      do {
        var w = x.lane & -536870913, H = w !== x.lane;
        if (H ? (Re & w) === w : (l & w) === w) {
          w !== 0 && w === gl && (Vs = !0), q !== null && (q = q.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var se = e, ye = x;
            w = t;
            var De = n;
            switch (ye.tag) {
              case 1:
                if (se = ye.payload, typeof se == "function") {
                  P = se.call(De, P, w);
                  break e;
                }
                P = se;
                break e;
              case 3:
                se.flags = se.flags & -65537 | 128;
              case 0:
                if (se = ye.payload, w = typeof se == "function" ? se.call(De, P, w) : se, w == null) break e;
                P = V({}, P, w);
                break e;
              case 2:
                ja = !0;
            }
          }
          w = x.callback, w !== null && (e.flags |= 64, H && (e.flags |= 8192), H = i.callbacks, H === null ? i.callbacks = [w] : H.push(w));
        } else
          H = {
            lane: w,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, q === null ? (j = q = H, T = P) : q = q.next = H, v |= w;
        if (x = x.next, x === null) {
          if (x = i.shared.pending, x === null)
            break;
          H = x, x = H.next, H.next = null, i.lastBaseUpdate = H, i.shared.pending = null;
        }
      } while (!0);
      q === null && (T = P), i.baseState = T, i.firstBaseUpdate = j, i.lastBaseUpdate = q, u === null && (i.shared.lanes = 0), Va |= v, e.lanes = v, e.memoizedState = P;
    }
  }
  function wm(e, t) {
    if (typeof e != "function")
      throw Error(s(191, e));
    e.call(t);
  }
  function Rm(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        wm(n[e], t);
  }
  var La = Je(null), Nr = Je(0);
  function jm(e, t) {
    e = va, Ae(Nr, e), Ae(La, t), va = e | t.baseLanes;
  }
  function Gs() {
    Ae(Nr, va), Ae(La, La.current);
  }
  function Ys() {
    va = Nr.current, qe(La), qe(Nr);
  }
  var Mt = Je(null), Lt = null;
  function $a(e) {
    var t = e.alternate;
    Ae(Nt, Nt.current & 1), Ae(Mt, e), Lt === null && (t === null || La.current !== null || t.memoizedState !== null) && (Lt = e);
  }
  function Xs(e) {
    Ae(Nt, Nt.current), Ae(Mt, e), Lt === null && (Lt = e);
  }
  function zm(e) {
    e.tag === 22 ? (Ae(Nt, Nt.current), Ae(Mt, e), Lt === null && (Lt = e)) : Ha();
  }
  function Ha() {
    Ae(Nt, Nt.current), Ae(Mt, Mt.current);
  }
  function on(e) {
    qe(Mt), Lt === e && (Lt = null), qe(Nt);
  }
  var Nt = Je(0);
  function oo(e, t) {
    Ae(Mt, Mt.current), Ae(Nt, t);
  }
  function Qs(e) {
    qe(Nt), qe(Mt), Lt === e && (Lt = null);
  }
  function Dr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || hf(n) || pf(n)))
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
  var fa = 0, Ne = null, Pe = null, mt = null, kr = !1, ii = !1, bl = !1, Or = 0, ro = 0, oi = null, T0 = 0;
  function rt() {
    throw Error(s(321));
  }
  function Ks(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!ln(e[n], t[n])) return !1;
    return !0;
  }
  function Ps(e, t, n, l, i, u) {
    return fa = u, Ne = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ae.H = e === null || e.memoizedState === null ? yg : bg, bl = !1, u = n(l, i), bl = !1, ii && (u = Lm(
      t,
      n,
      l,
      i
    )), Um(e), u;
  }
  function Um(e) {
    ae.H = $r;
    var t = Pe !== null && Pe.next !== null;
    if (fa = 0, mt = Pe = Ne = null, kr = !1, ro = 0, oi = null, t) throw Error(s(300));
    e === null || gt || (e = e.dependencies, e !== null && Sr(e) && (gt = !0));
  }
  function Lm(e, t, n, l) {
    Ne = e;
    var i = 0;
    do {
      if (ii && (oi = null), ro = 0, ii = !1, 25 <= i) throw Error(s(301));
      if (i += 1, mt = Pe = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      ae.H = j0, u = t(n, l);
    } while (ii);
    return u;
  }
  function M0() {
    var e = ae.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? uo(t) : t, e = e.useState()[0], (Pe !== null ? Pe.memoizedState : null) !== e && (Ne.flags |= 1024), t;
  }
  function Zs() {
    var e = Or !== 0;
    return Or = 0, e;
  }
  function Fs(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Js(e) {
    if (kr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      kr = !1;
    }
    fa = 0, mt = Pe = Ne = null, ii = !1, ro = Or = 0, oi = null;
  }
  function It() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return mt === null ? Ne.memoizedState = mt = e : mt = mt.next = e, mt;
  }
  function ct() {
    if (Pe === null) {
      var e = Ne.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Pe.next;
    var t = mt === null ? Ne.memoizedState : mt.next;
    if (t !== null)
      mt = t, Pe = e;
    else {
      if (e === null)
        throw Ne.alternate === null ? Error(s(467)) : Error(s(310));
      Pe = e, e = {
        memoizedState: Pe.memoizedState,
        baseState: Pe.baseState,
        baseQueue: Pe.baseQueue,
        queue: Pe.queue,
        next: null
      }, mt === null ? Ne.memoizedState = mt = e : mt = mt.next = e;
    }
    return mt;
  }
  function wr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function uo(e) {
    var t = ro;
    return ro += 1, oi === null && (oi = []), e = Mm(oi, e, t), t = Ne, (mt === null ? t.memoizedState : mt.next) === null && (t = t.alternate, ae.H = t === null || t.memoizedState === null ? yg : bg), e;
  }
  function Rr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return uo(e);
      if (e.$$typeof === L) return;
      if (e.$$typeof === fe) return Tt(e);
    }
    throw Error(s(438, String(e)));
  }
  function Ws(e) {
    var t = null, n = Ne.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var l = Ne.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = wr(), Ne.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = be;
    return t.index++, n;
  }
  function da(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function jr(e) {
    var t = ct();
    return ec(t, Pe, e);
  }
  function ec(e, t, n) {
    var l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = n;
    var i = e.baseQueue, u = l.pending;
    if (u !== null) {
      if (i !== null) {
        var v = i.next;
        i.next = u.next, u.next = v;
      }
      t.baseQueue = i = u, l.pending = null;
    }
    if (u = e.baseState, i === null) e.memoizedState = u;
    else {
      t = i.next;
      var x = v = null, T = null, j = t, q = !1;
      do {
        var P = j.lane & -536870913;
        if (P !== j.lane ? (Re & P) === P : (fa & P) === P) {
          var w = j.revertLane;
          if (w === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }), P === gl && (q = !0);
          else if ((fa & w) === w) {
            j = j.next, w === gl && (q = !0);
            continue;
          } else
            P = {
              lane: 0,
              revertLane: j.revertLane,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }, T === null ? (x = T = P, v = u) : T = T.next = P, Ne.lanes |= w, Va |= w;
          P = j.action, bl && n(u, P), u = j.hasEagerState ? j.eagerState : n(u, P);
        } else
          w = {
            lane: P,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          }, T === null ? (x = T = w, v = u) : T = T.next = w, Ne.lanes |= P, Va |= P;
        j = j.next;
      } while (j !== null && j !== t);
      if (T === null ? v = u : T.next = x, !ln(u, e.memoizedState) && (gt = !0, q && (n = ni, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = v, e.baseQueue = T, l.lastRenderedState = u;
    }
    return i === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function tc(e) {
    var t = ct(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, i = n.pending, u = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var v = i = i.next;
      do
        u = e(u, v.action), v = v.next;
      while (v !== i);
      ln(u, t.memoizedState) || (gt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function $m(e, t, n) {
    var l = Ne, i = ct(), u = ke;
    if (u) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = t();
    var v = !ln(
      (Pe || i).memoizedState,
      n
    );
    if (v && (i.memoizedState = n, gt = !0), i = i.queue, lc(qm.bind(null, l, i, e), [
      e
    ]), e = i.getSnapshot !== t || v || mt !== null && (mt.memoizedState.tag & 1) !== 0, ri(
      e ? 9 : 8,
      { destroy: void 0 },
      Bm.bind(null, l, i, n, t),
      null
    ), e) {
      if (l.flags |= 2048, We === null) throw Error(s(349));
      u || (fa & 127) !== 0 || Hm(l, t, n);
    }
    return n;
  }
  function Hm(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Ne.updateQueue, t === null ? (t = wr(), Ne.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Bm(e, t, n, l) {
    t.value = n, t.getSnapshot = l, Im(t) && Vm(e);
  }
  function qm(e, t, n) {
    return n(function() {
      Im(t) && Vm(e);
    });
  }
  function Im(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ln(e, n);
    } catch {
      return !0;
    }
  }
  function Vm(e) {
    var t = ul(e, 2);
    t !== null && en(t, e, 2);
  }
  function nc(e) {
    var t = It();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), bl) {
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
      lastRenderedReducer: da,
      lastRenderedState: e
    }, t;
  }
  function Gm(e, t, n, l) {
    return e.baseState = n, ec(
      e,
      Pe,
      typeof l == "function" ? l : da
    );
  }
  function N0(e, t, n, l, i) {
    if (Lr(e)) throw Error(s(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: i,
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
      ae.T !== null ? n(!0) : u.isTransition = !1, l(u), n = t.pending, n === null ? (u.next = t.pending = u, Ym(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function Ym(e, t) {
    var n = t.action, l = t.payload, i = e.state;
    if (t.isTransition) {
      var u = ae.T, v = {};
      v.types = u !== null ? u.types : null, ae.T = v;
      try {
        var x = n(i, l), T = ae.S;
        T !== null && T(v, x), Xm(e, t, x);
      } catch (j) {
        ac(e, t, j);
      } finally {
        u !== null && v.types !== null && (u.types = v.types), ae.T = u;
      }
    } else
      try {
        u = n(i, l), Xm(e, t, u);
      } catch (j) {
        ac(e, t, j);
      }
  }
  function Xm(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        Qm(e, t, l);
      },
      function(l) {
        return ac(e, t, l);
      }
    ) : Qm(e, t, n);
  }
  function Qm(e, t, n) {
    t.status = "fulfilled", t.value = n, Km(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ym(e, n)));
  }
  function ac(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, Km(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function Km(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Pm(e, t) {
    return t;
  }
  function Zm(e, t) {
    if (ke) {
      var n = We.formState;
      if (n !== null) {
        e: {
          var l = Ne;
          if (ke) {
            if (nt) {
              t: {
                for (var i = nt, u = yn; i.nodeType !== 8; ) {
                  if (!u) {
                    i = null;
                    break t;
                  }
                  if (i = xn(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                u = i.data, i = u === "F!" || u === "F" ? i : null;
              }
              if (i) {
                nt = xn(
                  i.nextSibling
                ), l = i.data === "F!";
                break e;
              }
            }
            Oa(l);
          }
          l = !1;
        }
        l && (t = n[0]);
      }
    }
    return n = It(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Pm,
      lastRenderedState: t
    }, n.queue = l, n = vg.bind(
      null,
      Ne,
      l
    ), l.dispatch = n, l = nc(!1), u = sc.bind(
      null,
      Ne,
      !1,
      l.queue
    ), l = It(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = i, n = N0.bind(
      null,
      Ne,
      i,
      u,
      n
    ), i.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function Fm(e) {
    var t = ct();
    return Jm(t, Pe, e);
  }
  function Jm(e, t, n) {
    if (t = ec(
      e,
      t,
      Pm
    )[0], e = jr(da)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = uo(t);
      } catch (v) {
        throw v === ai ? Cr : v;
      }
    else l = t;
    t = ct();
    var i = t.queue, u = i.dispatch;
    return n !== t.memoizedState && (Ne.flags |= 2048, ri(
      9,
      { destroy: void 0 },
      D0.bind(null, i, n),
      null
    )), [l, u, e];
  }
  function D0(e, t) {
    e.action = t;
  }
  function Wm(e) {
    var t = ct(), n = Pe;
    if (n !== null)
      return Jm(t, n, e);
    ct(), t = t.memoizedState, n = ct();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function ri(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = Ne.updateQueue, t === null && (t = wr(), Ne.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function eg() {
    return ct().memoizedState;
  }
  function zr(e, t, n, l) {
    var i = It();
    Ne.flags |= e, i.memoizedState = ri(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function Ur(e, t, n, l) {
    var i = ct();
    l = l === void 0 ? null : l;
    var u = i.memoizedState.inst;
    Pe !== null && l !== null && Ks(l, Pe.memoizedState.deps) ? i.memoizedState = ri(t, u, n, l) : (Ne.flags |= e, i.memoizedState = ri(
      1 | t,
      u,
      n,
      l
    ));
  }
  function tg(e, t) {
    zr(8390656, 8, e, t);
  }
  function lc(e, t) {
    Ur(2048, 8, e, t);
  }
  function k0(e) {
    Ne.flags |= 4;
    var t = Ne.updateQueue;
    if (t === null)
      t = wr(), Ne.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function ng(e) {
    var t = ct().memoizedState;
    return k0({ ref: t, nextImpl: e }), function() {
      if ((Be & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function ag(e, t) {
    return Ur(4, 2, e, t);
  }
  function lg(e, t) {
    return Ur(4, 4, e, t);
  }
  function ig(e, t) {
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
  function og(e, t, n) {
    n = n != null ? n.concat([e]) : null, Ur(4, 4, ig.bind(null, t, e), n);
  }
  function ic() {
  }
  function rg(e, t) {
    var n = ct();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && Ks(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function ug(e, t) {
    var n = ct();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && Ks(t, l[1]))
      return l[0];
    if (l = e(), bl) {
      ze(!0);
      try {
        e();
      } finally {
        ze(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function oc(e, t, n) {
    return n === void 0 || (fa & 1073741824) !== 0 && (Re & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = yv(), Ne.lanes |= e, Va |= e, n);
  }
  function sg(e, t, n, l) {
    return ln(n, t) ? n : La.current !== null ? (e = oc(e, n, l), ln(e, t) || (gt = !0), e) : (fa & 106) === 0 || (fa & 1073741824) !== 0 && (Re & 261930) === 0 ? (gt = !0, e.memoizedState = n) : (e = yv(), Ne.lanes |= e, Va |= e, t);
  }
  function cg(e, t, n, l, i) {
    var u = te.p;
    te.p = u !== 0 && 8 > u ? u : 8;
    var v = ae.T, x = {};
    x.types = v !== null ? v.types : null, ae.T = x, sc(e, !1, t, n);
    try {
      var T = i(), j = ae.S;
      if (j !== null && j(x, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var q = A0(
          T,
          l
        );
        so(
          e,
          t,
          q,
          cn(e)
        );
      } else
        so(
          e,
          t,
          l,
          cn(e)
        );
    } catch (P) {
      so(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: P },
        cn()
      );
    } finally {
      te.p = u, v !== null && x.types !== null && (v.types = x.types), ae.T = v;
    }
  }
  function O0() {
  }
  function rc(e, t, n, l) {
    if (e.tag !== 5) throw Error(s(476));
    var i = fg(e).queue;
    cg(
      e,
      i,
      t,
      Te,
      n === null ? O0 : function() {
        return dg(e), n(l);
      }
    );
  }
  function fg(e) {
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
        lastRenderedReducer: da,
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
        lastRenderedReducer: da,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function dg(e) {
    var t = fg(e);
    t.next === null && (t = e.alternate.memoizedState), so(
      e,
      t.next.queue,
      {},
      cn()
    );
  }
  function uc() {
    return Tt(Ti);
  }
  function mg() {
    return ct().memoizedState;
  }
  function gg() {
    return ct().memoizedState;
  }
  function w0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = cn();
          e = za(n);
          var l = Ua(t, e, n);
          l !== null && (en(l, t, n), ao(l, t, n)), t = { cache: Us() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function R0(e, t, n) {
    var l = cn();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Lr(e) ? hg(t, n) : (n = Ms(e, t, n, l), n !== null && (en(n, e, l), pg(n, t, l)));
  }
  function vg(e, t, n) {
    var l = cn();
    so(e, t, n, l);
  }
  function so(e, t, n, l) {
    var i = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Lr(e)) hg(t, i);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var v = t.lastRenderedState, x = u(v, n);
          if (i.hasEagerState = !0, i.eagerState = x, ln(x, v))
            return gr(e, t, i, 0), We === null && mr(), !1;
        } catch {
        } finally {
        }
      if (n = Ms(e, t, i, l), n !== null)
        return en(n, e, l), pg(n, t, l), !0;
    }
    return !1;
  }
  function sc(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: Wc(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Lr(e)) {
      if (t) throw Error(s(479));
    } else
      t = Ms(
        e,
        n,
        l,
        2
      ), t !== null && en(t, e, 2);
  }
  function Lr(e) {
    var t = e.alternate;
    return e === Ne || t !== null && t === Ne;
  }
  function hg(e, t) {
    ii = kr = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function pg(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Ta(e, n);
    }
  }
  var $r = {
    readContext: Tt,
    use: Rr,
    useCallback: rt,
    useContext: rt,
    useEffect: rt,
    useImperativeHandle: rt,
    useLayoutEffect: rt,
    useInsertionEffect: rt,
    useMemo: rt,
    useReducer: rt,
    useRef: rt,
    useState: rt,
    useDebugValue: rt,
    useDeferredValue: rt,
    useTransition: rt,
    useSyncExternalStore: rt,
    useId: rt,
    useHostTransitionStatus: rt,
    useFormState: rt,
    useActionState: rt,
    useOptimistic: rt,
    useMemoCache: rt,
    useCacheRefresh: rt,
    useEffectEvent: rt
  }, yg = {
    readContext: Tt,
    use: Rr,
    useCallback: function(e, t) {
      return It().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Tt,
    useEffect: tg,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, zr(
        4194308,
        4,
        ig.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return zr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      zr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = It();
      t = t === void 0 ? null : t;
      var l = e();
      if (bl) {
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
      var l = It();
      if (n !== void 0) {
        var i = n(t);
        if (bl) {
          ze(!0);
          try {
            n(t);
          } finally {
            ze(!1);
          }
        }
      } else i = t;
      return l.memoizedState = l.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, l.queue = e, e = e.dispatch = R0.bind(
        null,
        Ne,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = It();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = nc(e);
      var t = e.queue, n = vg.bind(null, Ne, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: ic,
    useDeferredValue: function(e, t) {
      var n = It();
      return oc(n, e, t);
    },
    useTransition: function() {
      var e = nc(!1);
      return e = cg.bind(
        null,
        Ne,
        e.queue,
        !0,
        !1
      ), It().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = Ne, i = It();
      if (ke) {
        if (n === void 0)
          throw Error(s(407));
        n = n();
      } else {
        if (n = t(), We === null)
          throw Error(s(349));
        (Re & 127) !== 0 || Hm(l, t, n);
      }
      i.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return i.queue = u, tg(qm.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, ri(
        9,
        { destroy: void 0 },
        Bm.bind(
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
      var e = It(), t = We.identifierPrefix;
      if (ke) {
        var n = In, l = qn;
        n = (l & ~(1 << 32 - Ve(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Or++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = T0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: uc,
    useFormState: Zm,
    useActionState: Zm,
    useOptimistic: function(e) {
      var t = It();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = sc.bind(
        null,
        Ne,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Ws,
    useCacheRefresh: function() {
      return It().memoizedState = w0.bind(
        null,
        Ne
      );
    },
    useEffectEvent: function(e) {
      var t = It(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Be & 2) !== 0)
          throw Error(s(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, bg = {
    readContext: Tt,
    use: Rr,
    useCallback: rg,
    useContext: Tt,
    useEffect: lc,
    useImperativeHandle: og,
    useInsertionEffect: ag,
    useLayoutEffect: lg,
    useMemo: ug,
    useReducer: jr,
    useRef: eg,
    useState: function() {
      return jr(da);
    },
    useDebugValue: ic,
    useDeferredValue: function(e, t) {
      var n = ct();
      return sg(
        n,
        Pe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = jr(da)[0], t = ct().memoizedState;
      return [
        typeof e == "boolean" ? e : uo(e),
        t
      ];
    },
    useSyncExternalStore: $m,
    useId: mg,
    useHostTransitionStatus: uc,
    useFormState: Fm,
    useActionState: Fm,
    useOptimistic: function(e, t) {
      var n = ct();
      return Gm(n, Pe, e, t);
    },
    useMemoCache: Ws,
    useCacheRefresh: gg,
    useEffectEvent: ng
  }, j0 = {
    readContext: Tt,
    use: Rr,
    useCallback: rg,
    useContext: Tt,
    useEffect: lc,
    useImperativeHandle: og,
    useInsertionEffect: ag,
    useLayoutEffect: lg,
    useMemo: ug,
    useReducer: tc,
    useRef: eg,
    useState: function() {
      return tc(da);
    },
    useDebugValue: ic,
    useDeferredValue: function(e, t) {
      var n = ct();
      return Pe === null ? oc(n, e, t) : sg(
        n,
        Pe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = tc(da)[0], t = ct().memoizedState;
      return [
        typeof e == "boolean" ? e : uo(e),
        t
      ];
    },
    useSyncExternalStore: $m,
    useId: mg,
    useHostTransitionStatus: uc,
    useFormState: Wm,
    useActionState: Wm,
    useOptimistic: function(e, t) {
      var n = ct();
      return Pe !== null ? Gm(n, Pe, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Ws,
    useCacheRefresh: gg,
    useEffectEvent: ng
  };
  function cc(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : V({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var fc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = cn(), i = za(l);
      i.payload = t, n != null && (i.callback = n), t = Ua(e, i, l), t !== null && (en(t, e, l), ao(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = cn(), i = za(l);
      i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Ua(e, i, l), t !== null && (en(t, e, l), ao(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = cn(), l = za(n);
      l.tag = 2, t != null && (l.callback = t), t = Ua(e, l, n), t !== null && (en(t, e, n), ao(t, e, n));
    }
  };
  function xg(e, t, n, l, i, u, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, v) : t.prototype && t.prototype.isPureReactComponent ? !Pi(n, l) || !Pi(i, u) : !0;
  }
  function Sg(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && fc.enqueueReplaceState(t, t.state, null);
  }
  function xl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var l in t)
        l !== "ref" && (n[l] = t[l]);
    }
    if (e = e.defaultProps) {
      n === t && (n = V({}, n));
      for (var i in e)
        n[i] === void 0 && (n[i] = e[i]);
    }
    return n;
  }
  function Eg(e) {
    dr(e);
  }
  function _g(e) {
    console.error(e);
  }
  function Cg(e) {
    dr(e);
  }
  function Hr(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Ag(e, t, n) {
    try {
      var l = e.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function dc(e, t, n) {
    return n = za(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Hr(e, t);
    }, n;
  }
  function Tg(e) {
    return e = za(e), e.tag = 3, e;
  }
  function Mg(e, t, n, l) {
    var i = n.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var u = l.value;
      e.payload = function() {
        return i(u);
      }, e.callback = function() {
        Ag(t, n, l);
      };
    }
    var v = n.stateNode;
    v !== null && typeof v.componentDidCatch == "function" && (e.callback = function() {
      Ag(t, n, l), typeof i != "function" && (Ga === null ? Ga = /* @__PURE__ */ new Set([this]) : Ga.add(this));
      var x = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function z0(e, t, n, l, i) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && dl(
        t,
        n,
        i,
        !0
      ), n = Mt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Lt === null ? ou() : n.alternate === null && ut === 0 && (ut = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, l === Ar ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Zc(e, l, i)), !1;
          case 22:
            return n.flags |= 65536, l === Ar ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), Zc(e, l, i)), !1;
        }
        throw Error(s(435, n.tag));
      }
      return Zc(e, l, i), ou(), !1;
    }
    if (ke)
      return t = Mt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, l !== ws && (e = Error(s(422), { cause: l }), Ji(vn(e, n)))) : (l !== ws && (t = Error(s(423), {
        cause: l
      }), Ji(
        vn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, l = vn(l, n), i = dc(
        e.stateNode,
        l,
        i
      ), Is(e, i), ut !== 4 && (ut = 2)), !1;
    var u = Error(s(520), { cause: l });
    if (u = vn(u, n), yo === null ? yo = [u] : yo.push(u), ut !== 4 && (ut = 2), t === null) return !0;
    l = vn(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = i & -i, n.lanes |= e, e = dc(n.stateNode, l, e), Is(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ga === null || !Ga.has(u))))
            return n.flags |= 65536, i &= -i, n.lanes |= i, i = Tg(i), Mg(
              i,
              e,
              n,
              l
            ), Is(n, i), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var mc = Error(s(461)), gt = !1;
  function pt(e, t, n, l) {
    t.child = e === null ? Om(t, null, n, l) : yl(
      t,
      e.child,
      n,
      l
    );
  }
  function Ng(e, t, n, l, i) {
    n = n.render;
    var u = t.ref;
    if ("ref" in l) {
      var v = {};
      for (var x in l)
        x !== "ref" && (v[x] = l[x]);
    } else v = l;
    return ml(t), l = Ps(
      e,
      t,
      n,
      v,
      u,
      i
    ), x = Zs(), e !== null && !gt ? (Fs(e, t, i), ma(e, t, i)) : (ke && x && yr(t), t.flags |= 1, pt(e, t, l, i), t.child);
  }
  function Dg(e, t, n, l, i) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Ns(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, kg(
        e,
        t,
        u,
        l,
        i
      )) : (e = hr(
        n.type,
        null,
        l,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Sc(e, i)) {
      var v = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Pi, n(v, l) && e.ref === t.ref)
        return ma(e, t, i);
    }
    return t.flags |= 1, e = ra(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function kg(e, t, n, l, i) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Pi(u, l) && e.ref === t.ref)
        if (gt = !1, t.pendingProps = l = u, Sc(e, i))
          (e.flags & 131072) !== 0 && (gt = !0);
        else
          return t.lanes = e.lanes, ma(e, t, i);
    }
    return gc(
      e,
      t,
      n,
      l,
      i
    );
  }
  function Og(e, t, n, l) {
    var i = l.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, e !== null) {
          for (l = t.child = e.child, i = 0; l !== null; )
            i = i | l.lanes | l.childLanes, l = l.sibling;
          l = i & ~u;
        } else l = 0, t.child = null;
        return wg(
          e,
          t,
          u,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && _r(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? jm(t, u) : Gs(), zm(t);
      else
        return l = t.lanes = 536870912, wg(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          l
        );
    } else
      u !== null ? (_r(t, u.cachePool), jm(t, u), Ha(), t.memoizedState = null) : (e !== null && _r(t, null), Gs(), Ha());
    return pt(e, t, i, n), t.child;
  }
  function co(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function wg(e, t, n, l, i) {
    var u = $s();
    return u = u === null ? null : { parent: dt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && _r(t, null), Gs(), zm(t), e !== null && dl(e, t, l, !0), t.childLanes = i, null;
  }
  function Br(e, t) {
    return t = qr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Rg(e, t, n) {
    return yl(t, e.child, null, n), e = Br(t, t.pendingProps), e.flags |= 2, on(t), t.memoizedState = null, e;
  }
  function U0(e, t, n) {
    var l = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ke) {
        if (l.mode === "hidden")
          return e = Br(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, co(null, e);
        if (Xs(t), (e = nt) ? (e = ih(
          e,
          yn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: qn, overflow: In } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = hm(e), n.return = t, t.child = n, bt = t, nt = null)) : e = null, e === null) throw Oa(t);
        return t.lanes = 536870912, null;
      }
      return Br(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var v = u.dehydrated;
      if (Xs(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = Rg(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (gt || dl(e, t, n, !1), i = (n & e.childLanes) !== 0, gt || i) {
        if (La.current === null) {
          if (l = We, l !== null && (v = bd(l, n), v !== 0 && v !== u.retryLane))
            throw u.retryLane = v, ul(e, v), en(l, e, v), mc;
          ou();
        }
        t = Rg(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, nt = xn(v.nextSibling), bt = t, ke = !0, ka = null, yn = !1, e !== null && bm(t, e), t = Br(t, l), t.flags |= 134221824;
      return t;
    }
    return e = ra(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ui(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(s(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function gc(e, t, n, l, i) {
    return ml(t), n = Ps(
      e,
      t,
      n,
      l,
      void 0,
      i
    ), l = Zs(), e !== null && !gt ? (Fs(e, t, i), ma(e, t, i)) : (ke && l && yr(t), t.flags |= 1, pt(e, t, n, i), t.child);
  }
  function jg(e, t, n, l, i, u) {
    return ml(t), t.updateQueue = null, n = Lm(
      t,
      l,
      n,
      i
    ), Um(e), l = Zs(), e !== null && !gt ? (Fs(e, t, u), ma(e, t, u)) : (ke && l && yr(t), t.flags |= 1, pt(e, t, n, u), t.child);
  }
  function zg(e, t, n, l, i) {
    if (ml(t), t.stateNode === null) {
      var u = Jl, v = n.contextType;
      typeof v == "object" && v !== null && (u = Tt(v)), u = new n(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = fc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, Bs(t), v = n.contextType, u.context = typeof v == "object" && v !== null ? Tt(v) : Jl, u.state = t.memoizedState, v = n.getDerivedStateFromProps, typeof v == "function" && (cc(
        t,
        n,
        v,
        l
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (v = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), v !== u.state && fc.enqueueReplaceState(u, u.state, null), io(t, l, u, i), lo(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var x = t.memoizedProps, T = xl(n, x);
      u.props = T;
      var j = u.context, q = n.contextType;
      v = Jl, typeof q == "object" && q !== null && (v = Tt(q));
      var P = n.getDerivedStateFromProps;
      q = typeof P == "function" || typeof u.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, q || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (x || j !== v) && Sg(
        t,
        u,
        l,
        v
      ), ja = !1;
      var w = t.memoizedState;
      u.state = w, io(t, l, u, i), lo(), j = t.memoizedState, x || w !== j || ja ? (typeof P == "function" && (cc(
        t,
        n,
        P,
        l
      ), j = t.memoizedState), (T = ja || xg(
        t,
        n,
        T,
        l,
        w,
        j,
        v
      )) ? (q || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = j), u.props = l, u.state = j, u.context = v, l = T) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, qs(e, t), v = t.memoizedProps, q = xl(n, v), u.props = q, P = t.pendingProps, w = u.context, j = n.contextType, T = Jl, typeof j == "object" && j !== null && (T = Tt(j)), x = n.getDerivedStateFromProps, (j = typeof x == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (v !== P || w !== T) && Sg(
        t,
        u,
        l,
        T
      ), ja = !1, w = t.memoizedState, u.state = w, io(t, l, u, i), lo();
      var H = t.memoizedState;
      v !== P || w !== H || ja || e !== null && e.dependencies !== null && Sr(e.dependencies) ? (typeof x == "function" && (cc(
        t,
        n,
        x,
        l
      ), H = t.memoizedState), (q = ja || xg(
        t,
        n,
        q,
        l,
        w,
        H,
        T
      ) || e !== null && e.dependencies !== null && Sr(e.dependencies)) ? (j || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, H, T), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        H,
        T
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || v === e.memoizedProps && w === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && w === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = H), u.props = l, u.state = H, u.context = T, l = q) : (typeof u.componentDidUpdate != "function" || v === e.memoizedProps && w === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && w === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, ui(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = yl(
      t,
      e.child,
      null,
      i
    ), t.child = yl(
      t,
      null,
      n,
      i
    )) : pt(e, t, n, i), t.memoizedState = u.state, e = t.child) : e = ma(
      e,
      t,
      i
    ), e;
  }
  function Ug(e, t, n, l) {
    return cl(), t.flags |= 256, pt(e, t, n, l), t.child;
  }
  var vc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function hc(e) {
    return { baseLanes: e, cachePool: Am() };
  }
  function pc(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= sn), e;
  }
  function Lg(e, t, n) {
    var l = t.pendingProps, i = !1, u = (t.flags & 128) !== 0, v;
    if ((v = u) || (v = e !== null && e.memoizedState === null ? !1 : (Nt.current & 2) !== 0), v && (i = !0, t.flags &= -129), v = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ke) {
        if (i ? $a(t) : Ha(), (e = nt) ? (e = ih(
          e,
          yn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: qn, overflow: In } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = hm(e), n.return = t, t.child = n, bt = t, nt = null)) : e = null, e === null) throw Oa(t);
        return pf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, i ? (Ha(), i = t.mode, u = qr(
        { mode: "hidden", children: u },
        i
      ), l = sl(
        l,
        i,
        n,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = hc(n), l.childLanes = pc(
        e,
        v,
        n
      ), t.memoizedState = vc, co(null, l)) : ($a(t), yc(t, u));
    }
    var x = e.memoizedState;
    if (x !== null) {
      var T = x.dehydrated;
      if (T !== null)
        return L0(
          e,
          t,
          u,
          v,
          l,
          T,
          x,
          n
        );
    }
    return i ? (Ha(), i = l.fallback, u = t.mode, x = e.child, T = x.sibling, l = ra(x, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = x.subtreeFlags & 1206910976, T !== null ? i = ra(T, i) : (i = sl(
      i,
      u,
      n,
      null
    ), i.flags |= 2), i.return = t, l.return = t, l.sibling = i, t.child = l, co(null, l), l = t.child, i = e.child.memoizedState, i === null ? i = hc(n) : (u = i.cachePool, u !== null ? (x = dt._currentValue, u = u.parent !== x ? { parent: x, pool: x } : u) : u = Am(), i = {
      baseLanes: i.baseLanes | n,
      cachePool: u
    }), l.memoizedState = i, l.childLanes = pc(
      e,
      v,
      n
    ), t.memoizedState = vc, co(e.child, l)) : ($a(t), n = e.child, e = n.sibling, n = ra(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (v = t.deletions, v === null ? (t.deletions = [e], t.flags |= 16) : v.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function yc(e, t) {
    return t = qr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function qr(e, t) {
    return e = Zt(22, e, null, t), e.lanes = 0, e;
  }
  function Ir(e, t, n) {
    return yl(t, e.child, null, n), e = yc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function L0(e, t, n, l, i, u, v, x) {
    if (n)
      return t.flags & 256 ? ($a(t), t.flags &= -257, Ir(
        e,
        t,
        x
      )) : t.memoizedState !== null ? (Ha(), t.child = e.child, t.flags |= 128, null) : (Ha(), u = i.fallback, v = t.mode, i = qr(
        { mode: "visible", children: i.children },
        v
      ), u = sl(
        u,
        v,
        x,
        null
      ), u.flags |= 2, i.return = t, u.return = t, i.sibling = u, t.child = i, yl(t, e.child, null, x), i = t.child, i.memoizedState = hc(x), i.childLanes = pc(
        e,
        l,
        x
      ), t.memoizedState = vc, co(null, i));
    if ($a(t), pf(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var T = l.dgst;
      return l = T, l !== "" && (i = Error(s(419)), i.stack = "", i.digest = l, Ji({ value: i, source: null, stack: null })), Ir(
        e,
        t,
        x
      );
    }
    if (gt || dl(e, t, x, !1), l = (x & e.childLanes) !== 0, gt || l) {
      if (La.current !== null)
        return Ir(
          e,
          t,
          x
        );
      if (l = We, l !== null && (i = bd(
        l,
        x
      ), i !== 0 && i !== v.retryLane))
        throw v.retryLane = i, ul(e, i), en(l, e, i), mc;
      return hf(u) || ou(), Ir(
        e,
        t,
        x
      );
    }
    return hf(u) ? (t.flags |= 192, t.child = e.child, null) : (e = v.treeContext, nt = xn(u.nextSibling), bt = t, ke = !0, ka = null, yn = !1, e !== null && bm(t, e), t = yc(
      t,
      i.children
    ), t.flags |= 134221824, t);
  }
  function $g(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), xr(e.return, t, n);
  }
  function Hg(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Dr(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Vr(e, t, n, l, i, u) {
    var v = e.memoizedState;
    v === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: n,
      tailMode: i,
      treeForkCount: u
    } : (v.isBackwards = t, v.rendering = null, v.renderingStartTime = 0, v.last = l, v.tail = n, v.tailMode = i, v.treeForkCount = u);
  }
  function bc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function xc(e, t, n) {
    var l = t.pendingProps, i = l.revealOrder, u = l.tail;
    l = l.children;
    var v = Nt.current;
    if (t.flags & 128)
      return oo(t, v), null;
    var x = (v & 2) !== 0;
    if (x ? (v = v & 1 | 2, t.flags |= 128) : v &= 1, oo(t, v), i === "backwards" && e !== null ? (bc(e), pt(e, t, l, n), bc(e)) : pt(e, t, l, n), l = ke ? Fi : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && $g(e, n, t);
        else if (e.tag === 19)
          $g(e, n, t);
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
    switch (i) {
      case "backwards":
        n = Hg(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, bc(t)), Vr(
          t,
          !0,
          i,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && Dr(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        Vr(
          t,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "together":
        Vr(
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
        n = Hg(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Vr(
          t,
          !1,
          i,
          n,
          u,
          l
        );
    }
    return t.child;
  }
  function Bg(e, t, n) {
    var l = t.pendingProps;
    return wa(t, t.type, l.value), pt(e, t, l.children, n), t.child;
  }
  function ma(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Va |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (dl(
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
      for (e = t.child, n = ra(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = ra(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Sc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Sr(e)));
  }
  function $0(e, t, n) {
    switch (t.tag) {
      case 3:
        zn(t, t.stateNode.containerInfo), wa(t, dt, e.memoizedState.cache), cl();
        break;
      case 27:
      case 5:
        ea(t);
        break;
      case 4:
        zn(t, t.stateNode.containerInfo);
        break;
      case 10:
        wa(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Xs(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return $a(t), t.flags |= 128, null;
          l = dl(
            e,
            t,
            n,
            !1
          );
          var i = t.child.childLanes;
          return l || (n & i) !== 0 ? Lg(e, t, n) : ($a(t), e = ma(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        $a(t);
        break;
      case 19:
        if (t.flags & 128)
          return xc(
            e,
            t,
            n
          );
        if (i = (e.flags & 128) !== 0, l = (n & t.childLanes) !== 0, l || (dl(
          e,
          t,
          n,
          !1
        ), l = (n & t.childLanes) !== 0), i) {
          if (l)
            return xc(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), oo(t, Nt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Og(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        wa(t, dt, e.memoizedState.cache);
    }
    return ma(e, t, n);
  }
  function qg(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        gt = !0;
      else {
        if (!Sc(e, n) && (t.flags & 128) === 0)
          return gt = !1, $0(
            e,
            t,
            n
          );
        gt = (e.flags & 131072) !== 0;
      }
    else
      gt = !1, ke && (t.flags & 1048576) !== 0 && ym(t, Fi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = hl(t.elementType), t.type = e, typeof e == "function")
            Ns(e) ? (l = xl(e, l), t.tag = 1, t = zg(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = gc(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === Z) {
                t.tag = 11, t = Ng(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (i === de) {
                t.tag = 14, t = Dg(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (i === fe) {
                t.tag = 10, t.type = e, t = Bg(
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
        return gc(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return l = t.type, i = xl(
          l,
          t.pendingProps
        ), zg(
          e,
          t,
          l,
          i,
          n
        );
      case 3:
        e: {
          if (zn(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(s(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          i = u.element, qs(e, t), io(t, l, null, n);
          var v = t.memoizedState;
          if (l = v.cache, wa(t, dt, l), l !== u.cache && zs(
            t,
            [dt],
            n,
            !0
          ), lo(), l = v.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: v.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Ug(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== i) {
              i = vn(
                Error(s(424)),
                t
              ), Ji(i), t = Ug(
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
              for (nt = xn(e.firstChild), bt = t, ke = !0, ka = null, yn = !0, n = Om(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (cl(), l === i) {
              t = ma(
                e,
                t,
                n
              );
              break e;
            }
            pt(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ui(e, t), e === null ? (n = dh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : ke || (t.stateNode = Yv(
          t.type,
          t.pendingProps,
          _t.current,
          t
        )) : t.memoizedState = dh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ea(t), e === null && ke && (l = t.stateNode = uh(
          t.type,
          t.pendingProps,
          _t.current
        ), bt = t, yn = !0, i = nt, Qa(t.type) ? (yf = i, nt = xn(l.firstChild)) : nt = i), pt(
          e,
          t,
          t.pendingProps.children,
          n
        ), ui(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ke && ((i = l = nt) && (l = wb(
          l,
          t.type,
          t.pendingProps,
          yn
        ), l !== null ? (t.stateNode = l, bt = t, nt = xn(l.firstChild), yn = !1, i = !0) : i = !1), i || Oa(t)), ea(t), i = t.type, u = t.pendingProps, v = e !== null ? e.memoizedProps : null, l = u.children, sf(i, u) ? l = null : v !== null && sf(i, v) && (t.flags |= 32), t.memoizedState !== null && (i = Ps(
          e,
          t,
          M0,
          null,
          null,
          n
        ), Ti._currentValue = i), ui(e, t), pt(e, t, l, n), t.child;
      case 6:
        return e === null && ke && ((e = n = nt) && (n = Rb(
          n,
          t.pendingProps,
          yn
        ), n !== null ? (t.stateNode = n, bt = t, nt = null, e = !0) : e = !1), e || Oa(t)), null;
      case 13:
        return Lg(e, t, n);
      case 4:
        return zn(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = yl(
          t,
          null,
          l,
          n
        ) : pt(e, t, l, n), t.child;
      case 11:
        return Ng(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return l = t.pendingProps, ui(e, t), pt(e, t, l, n), t.child;
      case 8:
        return pt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return pt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Bg(e, t, n);
      case 9:
        return i = t.type._context, l = t.pendingProps.children, ml(t), i = Tt(i), l = l(i), t.flags |= 1, pt(e, t, l, n), t.child;
      case 14:
        return Dg(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return kg(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return xc(e, t, n);
      case 31:
        return U0(e, t, n);
      case 22:
        return Og(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return ml(t), l = Tt(dt), e === null ? (i = $s(), i === null && (i = We, u = Us(), i.pooledCache = u, u.refCount++, u !== null && (i.pooledCacheLanes |= n), i = u), t.memoizedState = { parent: l, cache: i }, Bs(t), wa(t, dt, i)) : ((e.lanes & n) !== 0 && (qs(e, t), io(t, null, null, n), lo()), i = e.memoizedState, u = t.memoizedState, i.parent !== l ? (i = { parent: l, cache: l }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), wa(t, dt, l)) : (l = u.cache, wa(t, dt, l), l !== i.cache && zs(
          t,
          [dt],
          n,
          !0
        ))), pt(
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ke && yr(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : ui(e, t), pt(e, t, l.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function ga(e) {
    e.flags |= 4;
  }
  function Ec(e, t, n, l, i) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? hh(t, l) : hh(t, l) && (l.src !== n.src || l.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Ev()) e.flags |= 8192;
        else
          throw pl = Ar, Hs;
    } else e.flags &= -16777217;
  }
  function Ig(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !ph(t))
      if (Ev()) e.flags |= 8192;
      else
        throw pl = Ar, Hs;
  }
  function Gr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? al() : 536870912, e.lanes |= t, mi |= t);
  }
  function fo(e, t) {
    if (!ke)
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
      for (var i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, l |= i.subtreeFlags & 1206910976, l |= i.flags & 1206910976, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, l |= i.subtreeFlags, l |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function H0(e, t, n) {
    var l = t.pendingProps;
    switch (Os(t), t.tag) {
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
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ca(dt), dn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ti(t) ? ga(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Rs())), at(t), null;
      case 26:
        var i = t.type, u = t.memoizedState;
        return e === null ? (ga(t), u !== null ? (at(t), Ig(t, u)) : (at(t), Ec(
          t,
          i,
          null,
          l,
          n
        ))) : u ? u !== e.memoizedState ? (ga(t), at(t), Ig(t, u)) : (at(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ga(t), at(t), Ec(
          t,
          i,
          e,
          l,
          n
        )), null;
      case 27:
        if (_e(t), n = _t.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ga(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return at(t), t.subtreeFlags &= -33554433, null;
          }
          e = st.current, ti(t) ? xm(t) : (e = uh(i, l, n), t.stateNode = e, ga(t));
        }
        return at(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (_e(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ga(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return at(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = st.current, ti(t))
            xm(t);
          else {
            var v = _o(
              _t.current
            );
            switch (u) {
              case 1:
                u = v.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                u = v.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    u = v.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    u = v.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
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
                    u = typeof l.is == "string" ? v.createElement(i, { is: l.is }) : v.createElement(i);
                }
            }
            u[At] = t, u[Pt] = l;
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
            e: switch (kt(u, i, l), i) {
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
            l && ga(t);
          }
        }
        return at(t), t.subtreeFlags &= -33554433, Ec(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && ga(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(s(166));
          if (e = _t.current, ti(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, i = bt, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  l = i.memoizedProps;
              }
            e[At] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || qv(e.nodeValue, n)), e || Oa(t, !0);
          } else
            e = _o(e).createTextNode(
              l
            ), e[At] = t, t.stateNode = e;
        }
        return at(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = ti(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[At] = t;
            } else
              cl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            at(t), e = !1;
          } else
            n = Rs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (on(t), t) : (on(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return at(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = ti(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[At] = t;
            } else
              cl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            at(t), i = !1;
          } else
            i = Rs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (on(t), t) : (on(t), null);
        }
        return on(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, i = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== i && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Gr(t, t.updateQueue), at(t), null);
      case 4:
        return dn(), e === null && af(t.stateNode.containerInfo), t.flags |= 67108864, at(t), null;
      case 10:
        return ca(t.type), at(t), null;
      case 19:
        if (Qs(t), l = t.memoizedState, l === null) return at(t), null;
        if (i = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (i) fo(l, !1);
          else {
            if (ut !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Dr(e), u !== null) {
                  for (t.flags |= 128, fo(l, !1), e = u.updateQueue, t.updateQueue = e, Gr(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    vm(n, e), n = n.sibling;
                  return oo(
                    t,
                    Nt.current & 1 | 2
                  ), ke && ua(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Ut() > nu && (t.flags |= 128, i = !0, fo(l, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = Dr(u), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Gr(t, e), fo(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !ke)
                return at(t), null;
            } else
              2 * Ut() - l.renderingStartTime > nu && n !== 536870912 && (t.flags |= 128, i = !0, fo(l, !1), t.lanes = 4194304);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Ut(), e.sibling = null, u = Nt.current, u = i ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !n || ke ? oo(t, u) : (n = u, Ae(Mt, t), Ae(Nt, n), Lt === null && (Lt = t)), ke && ua(t, l.treeForkCount), e;
        }
        return at(t), null;
      case 22:
      case 23:
        return on(t), Ys(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (at(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : at(t), n = t.updateQueue, n !== null && Gr(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && qe(vl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ca(dt), at(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, at(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function B0(e, t) {
    switch (Os(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ca(dt), dn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return _e(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (on(t), t.alternate === null)
            throw Error(s(340));
          cl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (on(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          cl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Qs(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return dn(), null;
      case 10:
        return ca(t.type), null;
      case 22:
      case 23:
        return on(t), Ys(), e !== null && qe(vl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ca(dt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vg(e, t) {
    switch (Os(t), t.tag) {
      case 3:
        ca(dt), dn();
        break;
      case 26:
      case 27:
      case 5:
        _e(t);
        break;
      case 4:
        dn();
        break;
      case 31:
        t.memoizedState !== null && on(t);
        break;
      case 13:
        on(t);
        break;
      case 19:
        Qs(t);
        break;
      case 10:
        ca(t.type);
        break;
      case 22:
      case 23:
        on(t), Ys(), e !== null && qe(vl);
        break;
      case 24:
        ca(dt);
    }
  }
  function mo(e, t) {
    try {
      var n = t.updateQueue, l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            l = void 0;
            var u = n.create, v = n.inst;
            l = u(), v.destroy = l;
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (x) {
      Xe(t, t.return, x);
    }
  }
  function Ba(e, t, n) {
    try {
      var l = t.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var v = l.inst, x = v.destroy;
            if (x !== void 0) {
              v.destroy = void 0, i = t;
              var T = n, j = x;
              try {
                j();
              } catch (q) {
                Xe(
                  i,
                  T,
                  q
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (q) {
      Xe(t, t.return, q);
    }
  }
  function Gg(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Rm(t, n);
      } catch (l) {
        Xe(e, e.return, l);
      }
    }
  }
  function Yg(e, t, n) {
    n.props = xl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      Xe(e, t, l);
    }
  }
  function Vn(e, t) {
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
            var i = e.stateNode, u = ia(e.memoizedProps, i);
            (i.ref === null || i.ref.name !== u) && (i.ref = Jv(u)), l = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var v = new fn(e);
              y(
                e.child,
                !1,
                kb,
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
        typeof n == "function" ? e.refCleanup = n(l) : n.current = l;
      }
    } catch (x) {
      Xe(e, t, x);
    }
  }
  function Dt(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (i) {
          Xe(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (i) {
          Xe(e, t, i);
        }
      else n.current = null;
  }
  function Yr(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        lh(
          e.stateNode,
          t[n]
        );
  }
  function Xg(e) {
    for (var t = e.return; t !== null && (Cc(t) && lh(e.stateNode, t.stateNode), !_c(t)); )
      t = t.return;
  }
  function go(e) {
    for (var t = e.return; t !== null && (Cc(t) && Ob(e.stateNode, t.stateNode), !_c(t)); )
      t = t.return;
  }
  function _c(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Cc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Ac(e) {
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
    } catch (i) {
      Xe(e, e.return, i);
    }
  }
  function Tc(e, t, n) {
    try {
      var l = e.stateNode;
      db(l, e.type, n, t), l[Pt] = t;
    } catch (i) {
      Xe(e, e.return, i);
    }
  }
  function Qg(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Qa(e.type) || e.tag === 4;
  }
  function Mc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Qg(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Qa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Nc(e, t, n, l) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Bn)), Yr(e, l), $e = !0;
    else if (i !== 4 && (i === 27 && (Yr(e, l), l = null, Qa(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Nc(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        Nc(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function Xr(e, t, n, l) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Yr(e, l), $e = !0;
    else if (i !== 4 && (i === 27 && (Yr(e, l), l = null, Qa(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Xr(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        Xr(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function Kg(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      kt(t, l, n), t[At] = e, t[Pt] = n;
    } catch (u) {
      Xe(e, e.return, u);
    }
  }
  var Qr = !1, rn = null;
  function Pg(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Qr = !0);
  }
  var Gn = null;
  function Zg() {
    var e = Gn;
    return Gn = null, e;
  }
  var Ft = 0;
  function si(e, t, n, l, i) {
    return Ft = 0, Fg(
      e.child,
      t,
      n,
      l,
      i
    );
  }
  function Fg(e, t, n, l, i) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var v = e.stateNode;
        if (l !== null) {
          var x = df(v);
          l.push(x), x.view && (u = !0);
        } else
          u || df(v).view && (u = !0);
        Qr = !0, Zv(
          v,
          Ft === 0 ? t : t + "_" + Ft,
          n
        ), Ft++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || Fg(
        e.child,
        t,
        n,
        l,
        i
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Yn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Fv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Yn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Kr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Kr(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(s(544));
          var n = t.name;
          t = oa(t.default, t.share), t !== "none" && (si(
            e,
            n,
            t,
            null,
            !1
          ) || Yn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Dc(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, l = e.memoizedProps, i = ia(l, n), u = oa(
        l.default,
        n.paired ? l.share : l.enter
      );
      u !== "none" ? si(e, i, u, null, !1) ? (Kr(e), n.paired || t || pi(e, l.onEnter)) : Yn(e.child, !1) : Kr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Dc(e, t), e = e.sibling;
    else Kr(e);
  }
  function kc(e) {
    if (rn !== null && rn.size !== 0) {
      var t = rn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, l = n.name;
              if (l != null && l !== "auto") {
                var i = t.get(l);
                if (i !== void 0) {
                  var u = oa(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (si(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, i.paired = u, u.paired = i, pi(e, n.onShare)) : Yn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            kc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Oc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = ia(t, e.stateNode), l = rn !== null ? rn.get(n) : void 0, i = oa(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      i !== "none" && (si(e, n, i, null, !1) ? l !== void 0 ? (i = e.stateNode, l.paired = i, i.paired = l, rn.delete(n), pi(e, t.onShare)) : pi(e, t.onExit) : Yn(e.child, !1)), rn !== null && kc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Oc(e), e = e.sibling;
    else
      rn !== null && kc(e);
  }
  function Jg(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = ia(t, e.stateNode);
        t = oa(t.default, t.update), e.flags &= -5, t !== "none" && si(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Jg(e);
      e = e.sibling;
    }
  }
  function wc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Yn(e.child, !1));
          }
          wc(e);
        }
        e = e.sibling;
      }
  }
  function Pr(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Yn(e.child, !1), wc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Pr(e), e = e.sibling;
    else wc(e);
  }
  function Wg(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Yn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Wg(e), e = e.sibling;
  }
  function Rc(e, t, n, l, i, u, v) {
    for (var x = !1; t !== null; ) {
      if (t.tag === 5) {
        var T = t.stateNode;
        if (u !== null && Ft < u.length) {
          var j = u[Ft], q = df(T);
          (j.view || q.view) && (x = !0);
          var P;
          if (P = (e.flags & 4) === 0)
            if (q.clip) P = !0;
            else {
              P = j.rect;
              var w = q.rect;
              P = P.y !== w.y || P.x !== w.x || P.height !== w.height || P.width !== w.width;
            }
          P && (e.flags |= 4), q.abs ? q = !j.abs : (j = j.rect, q = q.rect, q = j.height !== q.height || j.width !== q.width), q && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Zv(
          T,
          Ft === 0 ? n : n + "_" + Ft,
          i
        ), x && (e.flags & 4) !== 0 || (Gn === null && (Gn = []), Gn.push(
          T,
          Ft === 0 ? l : l + "_" + Ft,
          t.memoizedProps
        )), Ft++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && v ? e.flags |= t.flags & 32 : Rc(
        e,
        t.child,
        n,
        l,
        i,
        u,
        v
      ) && (x = !0));
      t = t.sibling;
    }
    return x;
  }
  function ev(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, l = e.stateNode, i = ia(n, l), u = oa(n.default, n.update), v;
        v = e.memoizedState, e.memoizedState = null, l = e;
        var x = e.child;
        Ft = 0, i = Rc(
          l,
          x,
          i,
          i,
          u,
          v,
          !1
        ), (e.flags & 4) !== 0 && i && pi(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && ev(e);
      e = e.sibling;
    }
  }
  var xt = !1, Ge = !1, Xn = !1, jc = !1, tv = typeof WeakSet == "function" ? WeakSet : Set, St = null, Qn = !1, vo = !1, Zr = !1, zc = !1;
  function q0(e, t, n) {
    if (e = e.containerInfo, rf = Mi, e = im(e), Ss(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var i = l.getSelection && l.getSelection();
          if (i && i.rangeCount !== 0) {
            l = i.anchorNode;
            var u = i.anchorOffset, v = i.focusNode;
            i = i.focusOffset;
            try {
              l.nodeType, v.nodeType;
            } catch {
              l = null;
              break e;
            }
            var x = 0, T = -1, j = -1, q = 0, P = 0, w = e, H = null;
            t: for (; ; ) {
              for (var se; w !== l || u !== 0 && w.nodeType !== 3 || (T = x + u), w !== v || i !== 0 && w.nodeType !== 3 || (j = x + i), w.nodeType === 3 && (x += w.nodeValue.length), (se = w.firstChild) !== null; )
                H = w, w = se;
              for (; ; ) {
                if (w === e) break t;
                if (H === l && ++q === u && (T = x), H === v && ++P === i && (j = x), (se = w.nextSibling) !== null) break;
                w = H, H = w.parentNode;
              }
              w = se;
            }
            l = T === -1 || j === -1 ? null : { start: T, end: j };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (uf = { focusedElem: e, selectionRange: l }, Mi = !1, n = (n & 335544064) === n, St = t, t = n ? 9270 : 1024; St !== null; ) {
      if (e = St, n && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          n && Oc(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Pg(e), Fr(n);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && n && Oc(l), Fr(n);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            n && Pg(e), Fr(n);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, St = l) : (n && Jg(e), Fr(n));
      }
    }
    rn = null;
  }
  function Fr(e) {
    for (; St !== null; ) {
      var t = St, n = e, l = t.alternate, i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && l !== null) {
            n = void 0, i = l.memoizedProps, l = l.memoizedState;
            var u = t.stateNode;
            try {
              var v = xl(
                t.type,
                i
              );
              n = u.getSnapshotBeforeUpdate(
                v,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (x) {
              Xe(t, t.return, x);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, n = l.nodeType, n === 9)
              vf(l);
            else if (n === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  vf(l);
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
          n && l !== null && (n = ia(
            l.memoizedProps,
            l.stateNode
          ), i = t.memoizedProps, i = oa(i.default, i.update), i !== "none" && si(
            l,
            n,
            i,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(s(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, St = l;
        break;
      }
      St = t.return;
    }
  }
  function nv(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Kn(e, n), l & 4 && mo(5, n);
        break;
      case 1:
        if (Kn(e, n), l & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (v) {
              Xe(n, n.return, v);
            }
          else {
            var i = xl(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                i,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (v) {
              Xe(
                n,
                n.return,
                v
              );
            }
          }
        l & 64 && Gg(n), l & 512 && Vn(n, n.return);
        break;
      case 3:
        if (Kn(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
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
            Rm(e, t);
          } catch (v) {
            Xe(n, n.return, v);
          }
        }
        break;
      case 27:
        t === null && l & 4 && Kg(n);
      case 26:
      case 5:
        Kn(e, n), t === null && l & 4 && Ac(n), l & 512 && Vn(n, n.return);
        break;
      case 12:
        Kn(e, n);
        break;
      case 31:
        Kn(e, n), l & 4 && ov(e, n);
        break;
      case 13:
        Kn(e, n), l & 4 && rv(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = W0.bind(
          null,
          n
        ), jb(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || xt, !l) {
          var u = t !== null && t.memoizedState !== null || Ge;
          t = xt, i = Ge, xt = l, (Ge = u) && !i ? (l = 2, (n.subtreeFlags & 8772) !== 0 && (l |= 1), Nn(
            e,
            n,
            l
          )) : Kn(e, n), xt = t, Ge = i;
        }
        break;
      case 30:
        Kn(e, n), l & 512 && Vn(n, n.return);
        break;
      case 7:
        l & 512 && Vn(n, n.return);
      default:
        Kn(e, n);
    }
  }
  function Uc(e, t) {
    for (e = e.child; e !== null; )
      av(e, t), e = e.sibling;
  }
  function av(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var l = n.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var i = e.stateNode, u = e.memoizedProps.style, v = u != null && u.hasOwnProperty("display") ? u.display : null;
            i.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
          }
        } catch (T) {
          Xe(e, e.return, T);
        }
        Lc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, $e = !0;
        } catch (T) {
          Xe(e, e.return, T);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          t ? Pv(x, !0) : Pv(e.stateNode, !1);
        } catch (T) {
          Xe(e, e.return, T);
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
  function Lc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, l = t;
          switch (n.tag) {
            case 4:
              av(n, l);
              break e;
            case 22:
              n.memoizedState === null && Lc(n, l);
              break e;
            default:
              Lc(n, l);
          }
        }
        e = e.sibling;
      }
  }
  function lv(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, lv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && nr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var lt = null, Jt = !1;
  function Tn(e, t, n) {
    for (n = n.child; n !== null; )
      iv(e, t, n), n = n.sibling;
  }
  function iv(e, t, n) {
    if (xe && typeof xe.onCommitFiberUnmount == "function")
      try {
        xe.onCommitFiberUnmount(ne, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ge || Dt(n, t), Tn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ge && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ge || Dt(n, t), go(n);
        var l = lt, i = Jt;
        Qa(n.type) && (lt = n.stateNode, Jt = !1), Tn(
          e,
          t,
          n
        ), sh(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), lt = l, Jt = i;
        break;
      case 5:
        Ge || Dt(n, t), go(n);
      case 6:
        if (n.tag === 6 && go(n), l = lt, i = Jt, lt = null, Tn(
          e,
          t,
          n
        ), lt = l, Jt = i, lt !== null)
          if (Jt)
            try {
              (lt.nodeType === 9 ? lt.body : lt.nodeName === "HTML" ? lt.ownerDocument.body : lt).removeChild(n.stateNode), $e = !0;
            } catch (u) {
              Xe(
                n,
                t,
                u
              );
            }
          else
            try {
              lt.removeChild(n.stateNode), $e = !0;
            } catch (u) {
              Xe(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        lt !== null && (Jt ? (e = lt, Kv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Ni(e)) : Kv(lt, n.stateNode));
        break;
      case 4:
        l = lt, i = Jt, lt = n.stateNode.containerInfo, Jt = !0, Tn(
          e,
          t,
          n
        ), lt = l, Jt = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ba(2, n, t), Ge || Ba(4, n, t), Tn(
          e,
          t,
          n
        );
        break;
      case 1:
        Ge || (Dt(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && Yg(
          n,
          t,
          l
        )), Tn(
          e,
          t,
          n
        );
        break;
      case 21:
        Tn(
          e,
          t,
          n
        );
        break;
      case 22:
        Ge = (l = Ge) || n.memoizedState !== null, Tn(
          e,
          t,
          n
        ), Ge = l;
        break;
      case 30:
        Dt(n, t), Tn(
          e,
          t,
          n
        );
        break;
      case 7:
        Ge || Dt(n, t), Tn(
          e,
          t,
          n
        );
        break;
      default:
        Tn(
          e,
          t,
          n
        );
    }
  }
  function ov(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ni(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
    }
  }
  function rv(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ni(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
  }
  function I0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new tv()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new tv()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function Jr(e, t) {
    var n = I0(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var i = eb.bind(null, e, l);
        l.then(i, i);
      }
    });
  }
  function Vt(e, t, n) {
    var l = t.deletions;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var u = l[i], v = e, x = t, T = x;
        e: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (Qa(T.type)) {
                lt = T.stateNode, Jt = !1;
                break e;
              }
              break;
            case 5:
              lt = T.stateNode, Jt = !1;
              break e;
            case 3:
            case 4:
              lt = T.stateNode.containerInfo, Jt = !0;
              break e;
          }
          T = T.return;
        }
        if (lt === null) throw Error(s(160));
        iv(v, x, u), lt = null, Jt = !1, v = u.alternate, v !== null && (v.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        uv(t, e, n), t = t.sibling;
  }
  var Mn = null;
  function uv(e, t, n) {
    var l = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var v = l[u];
            v.ref.impl = v.nextImpl;
          }
        Vt(t, e, n), Gt(e), i & 4 && (Ba(3, e, e.return), mo(3, e), Ba(5, e, e.return));
        break;
      case 1:
        Vt(t, e, n), Gt(e), i & 512 && (Ge || l === null || Dt(l, l.return)), i & 64 && xt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = Mn, Vt(t, e, n), Gt(e), i & 512 && (Ge || l === null || Dt(l, l.return)), i & 4)
          if (i = l !== null ? l.memoizedState : null, n = e.memoizedState, l === null)
            if (n === null)
              if (e.stateNode === null)
                if (xt)
                  e.stateNode = Yv(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, i = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        l = i.getElementsByTagName("title")[0], (!l || l[Bi] || l[At] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = i.createElement(t), i.head.insertBefore(
                          l,
                          i.querySelector("head > title")
                        )), kt(l, t, n), l[At] = e, yt(l), t = l;
                        break e;
                      case "link":
                        if (u = vh(
                          "link",
                          "href",
                          i
                        ).get(t + (n.href || ""))) {
                          for (v = 0; v < u.length; v++)
                            if (l = u[v], l.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && l.getAttribute("rel") === (n.rel == null ? null : n.rel) && l.getAttribute("title") === (n.title == null ? null : n.title) && l.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(v, 1);
                              break t;
                            }
                        }
                        l = i.createElement(t), kt(l, t, n), i.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = vh(
                          "meta",
                          "content",
                          i
                        ).get(t + (n.content || ""))) {
                          for (v = 0; v < u.length; v++)
                            if (l = u[v], l.getAttribute("content") === (n.content == null ? null : "" + n.content) && l.getAttribute("name") === (n.name == null ? null : n.name) && l.getAttribute("property") === (n.property == null ? null : n.property) && l.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && l.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(v, 1);
                              break t;
                            }
                        }
                        l = i.createElement(t), kt(l, t, n), i.head.appendChild(l);
                        break;
                      default:
                        throw Error(s(468, t));
                    }
                    l[At] = e, yt(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                xt || Ef(u, e.type, e.stateNode);
            else
              e.stateNode = gh(
                u,
                n,
                e.memoizedProps
              );
          else
            i !== n ? (i === null ? (t = l.stateNode, t === null || Ge || t.parentNode.removeChild(t)) : i.count--, n === null ? xt || Ef(u, e.type, e.stateNode) : gh(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && Tc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Vt(t, e, n), Gt(e), i & 512 && (Ge || l === null || Dt(l, l.return)), l !== null && i & 4 && Tc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = Xn, Xn = !1, Vt(t, e, n), Xn = u, Gt(e), i & 512 && (Ge || l === null || Dt(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Yl(t, ""), $e = !0;
          } catch (q) {
            Xe(e, e.return, q);
          }
        }
        i & 4 && e.stateNode != null && (t = e.memoizedProps, Tc(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), i & 1024 && (jc = !0);
        break;
      case 6:
        if (Vt(t, e, n), Gt(e), i & 4) {
          if (e.stateNode === null)
            throw Error(s(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, $e = !0;
          } catch (q) {
            Xe(e, e.return, q);
          }
        }
        break;
      case 3:
        if ($e = !1, mu = null, u = Mn, Mn = Co(t.containerInfo), Vt(t, e, n), Mn = u, Gt(e), i & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Ni(t.containerInfo);
          } catch (q) {
            Xe(e, e.return, q);
          }
        jc && (jc = !1, sv(e)), $e = !1;
        break;
      case 4:
        i = Xn, Xn = xt, l = Dd(), u = Mn, Mn = Co(
          e.stateNode.containerInfo
        ), Vt(t, e, n), Gt(e), Mn = u, $e && vo && (Zr = !0), $e = l, Xn = i;
        break;
      case 12:
        Vt(t, e, n), Gt(e);
        break;
      case 31:
        Vt(t, e, n), Gt(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Jr(e, t)));
        break;
      case 13:
        Vt(t, e, n), Gt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (tu = Ut()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Jr(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, v = l !== null && l.memoizedState !== null;
        var x = xt, T = Ge, j = Xn;
        xt = x || u, Xn = j || u, Ge = T || v, Vt(t, e, n), Ge = T, Xn = j, xt = x, Gt(e), i & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || v || xt || Ge || (t = v || Ge, n = xt, l = Ge, xt = u || xt, Ge = t, qa(e, 2), xt = n, Ge = l), !u && Xn || Uc(e, u)), i & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Jr(e, n))));
        break;
      case 19:
        Vt(t, e, n), Gt(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Jr(e, t)));
        break;
      case 30:
        i & 512 && (Ge || l === null || Dt(l, l.return)), i = Dd(), u = vo, v = (n & 335544064) === n, x = e.memoizedProps, vo = v && oa(
          x.default,
          x.update
        ) !== "none", Vt(t, e, n), Gt(e), v && l !== null && $e && (e.flags |= 4), vo = u, $e = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Ge || l === null || Dt(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Vt(t, e, n), Gt(e);
    }
  }
  function Gt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, l = e.return; l !== null; ) {
          if (Qg(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var i = e.return; i !== null; ) {
          if (Cc(i)) {
            var u = i.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (_c(i)) break;
          i = i.return;
        }
        var v = l;
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var x = n.stateNode, T = Mc(e);
            Xr(
              e,
              T,
              x,
              v
            );
            break;
          case 5:
            var j = n.stateNode;
            n.flags & 32 && (Yl(j, ""), n.flags &= -33);
            var q = Mc(e);
            Xr(
              e,
              q,
              j,
              v
            );
            break;
          case 3:
          case 4:
            var P = n.stateNode.containerInfo, w = Mc(e);
            Nc(
              e,
              w,
              P,
              v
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
  function sv(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        sv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Mi = !0, t.reset(), Mi = !1), e = e.sibling;
      }
  }
  function ci(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        cv(t, e), t = t.sibling;
    else ev(t);
  }
  function cv(e, t) {
    var n = e.alternate;
    if (n === null) Dc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (zc = Qn = !1, Zg(), ci(t, e), !Qn && !Zr) {
            if (e = Gn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                n = e[l];
                var i = e[l + 1];
                Fv(n, e[l + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + i + ")"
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
            )), zc = !0;
          }
          Gn = null;
          break;
        case 5:
          ci(t, e);
          break;
        case 4:
          l = Qn, Qn = !1, ci(t, e), Qn && (Zr = !0), Qn = l;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Dc(e, !1) : ci(t, e));
          break;
        case 30:
          l = Qn, i = Zg(), Qn = !1, ci(t, e), Qn && (e.flags |= 4);
          var u = e.memoizedProps, v = e.stateNode;
          t = ia(u, v), v = ia(n.memoizedProps, v);
          var x = oa(u.default, u.update);
          x === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, Ft = 0, t = Rc(
            e,
            n,
            t,
            v,
            x,
            u,
            !0
          ), Ft !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (pi(
            e,
            e.memoizedProps.onUpdate
          ), Gn = i) : i !== null && (i.push.apply(i, Gn), Gn = i), Qn = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          ci(t, e);
      }
  }
  function Kn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        nv(e, t.alternate, t), t = t.sibling;
  }
  function qa(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, l = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ba(4, n, n.return), qa(
            n,
            l
          );
          break;
        case 1:
          Dt(n, n.return);
          var i = n.stateNode;
          typeof i.componentWillUnmount == "function" && Yg(
            n,
            n.return,
            i
          ), qa(
            n,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && sh(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Dt(n, n.return), n.tag !== 5 && n.tag !== 27 || go(n), qa(
            n,
            l
          );
          break;
        case 6:
          go(n);
          break;
        case 26:
          Dt(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Ge || i.parentNode.removeChild(i), qa(
            n,
            l
          );
          break;
        case 22:
          n.memoizedState === null && qa(
            n,
            l
          );
          break;
        case 30:
          Dt(n, n.return), qa(
            n,
            l
          );
          break;
        case 7:
          Dt(n, n.return);
        default:
          qa(
            n,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Nn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var l = t.alternate, i = e, u = t, v = u.flags, x = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Nn(
            i,
            u,
            n
          ), mo(4, u);
          break;
        case 1:
          if (Nn(
            i,
            u,
            n
          ), l = u, i = l.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (q) {
              Xe(l, l.return, q);
            }
          if (l = u, i = l.updateQueue, i !== null) {
            var T = l.stateNode;
            try {
              var j = i.shared.hiddenCallbacks;
              if (j !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < j.length; i++)
                  wm(j[i], T);
            } catch (q) {
              Xe(l, l.return, q);
            }
          }
          x && v & 64 && Gg(u), Vn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && Kg(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Xg(u), Nn(
            i,
            u,
            n
          ), x && l === null && v & 4 && Ac(u), Vn(u, u.return);
          break;
        case 6:
          Xg(u);
          break;
        case 26:
          T = u.stateNode, u.memoizedState !== null || T === null || xt || Ef(
            Co(T.ownerDocument),
            u.type,
            T
          ), Nn(
            i,
            u,
            n
          ), x && l === null && v & 4 && Ac(u), Vn(u, u.return);
          break;
        case 12:
          Nn(
            i,
            u,
            n
          );
          break;
        case 31:
          Nn(
            i,
            u,
            n
          ), x && v & 4 && ov(i, u);
          break;
        case 13:
          Nn(
            i,
            u,
            n
          ), x && v & 4 && rv(i, u);
          break;
        case 22:
          u.memoizedState === null && Nn(
            i,
            u,
            n
          ), Vn(u, u.return);
          break;
        case 30:
          Nn(
            i,
            u,
            n
          ), Vn(u, u.return);
          break;
        case 7:
          Vn(u, u.return);
        default:
          Nn(
            i,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function $c(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Wi(n));
  }
  function Hc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Wi(e));
  }
  function bn(e, t, n, l) {
    var i = (n & 335544064) === n;
    if (t.subtreeFlags & (i ? 10262 : 10256))
      for (t = t.child; t !== null; )
        fv(
          e,
          t,
          n,
          l
        ), t = t.sibling;
    else i && Wg(t);
  }
  function fv(e, t, n, l) {
    var i = (n & 335544064) === n;
    i && t.alternate === null && t.return !== null && t.return.alternate !== null && Pr(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        bn(
          e,
          t,
          n,
          l
        ), u & 2048 && mo(9, t);
        break;
      case 1:
        bn(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        bn(
          e,
          t,
          n,
          l
        ), i && zc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && Wi(u)));
        break;
      case 12:
        if (u & 2048) {
          bn(
            e,
            t,
            n,
            l
          ), u = t.stateNode;
          try {
            var v = t.memoizedProps, x = v.id, T = v.onPostCommit;
            typeof T == "function" && T(
              x,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (j) {
            Xe(t, t.return, j);
          }
        } else
          bn(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        bn(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        bn(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        v = t.stateNode, x = t.alternate, t.memoizedState !== null ? (i && x !== null && x.memoizedState === null && Pr(x), v._visibility & 2 ? bn(
          e,
          t,
          n,
          l
        ) : ho(
          e,
          t
        )) : (i && x !== null && x.memoizedState !== null && Pr(t), v._visibility & 2 ? bn(
          e,
          t,
          n,
          l
        ) : (v._visibility |= 2, fi(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && $c(x, t);
        break;
      case 24:
        bn(
          e,
          t,
          n,
          l
        ), u & 2048 && Hc(t.alternate, t);
        break;
      case 30:
        i && (u = t.alternate, u !== null && (Yn(u.child, !0), Yn(t.child, !0))), bn(
          e,
          t,
          n,
          l
        );
        break;
      default:
        bn(
          e,
          t,
          n,
          l
        );
    }
  }
  function fi(e, t, n, l, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, v = t, x = n, T = l, j = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          fi(
            u,
            v,
            x,
            T,
            i
          ), mo(8, v);
          break;
        case 23:
          break;
        case 22:
          var q = v.stateNode;
          v.memoizedState !== null ? q._visibility & 2 ? fi(
            u,
            v,
            x,
            T,
            i
          ) : ho(
            u,
            v
          ) : (q._visibility |= 2, fi(
            u,
            v,
            x,
            T,
            i
          )), i && j & 2048 && $c(
            v.alternate,
            v
          );
          break;
        case 24:
          fi(
            u,
            v,
            x,
            T,
            i
          ), i && j & 2048 && Hc(v.alternate, v);
          break;
        default:
          fi(
            u,
            v,
            x,
            T,
            i
          );
      }
      t = t.sibling;
    }
  }
  function ho(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, l = t, i = l.flags;
        switch (l.tag) {
          case 22:
            ho(n, l), i & 2048 && $c(
              l.alternate,
              l
            );
            break;
          case 24:
            ho(n, l), i & 2048 && Hc(l.alternate, l);
            break;
          default:
            ho(n, l);
        }
        t = t.sibling;
      }
  }
  var Sl = 8192;
  function El(e, t, n) {
    if (e.subtreeFlags & Sl)
      for (e = e.child; e !== null; )
        dv(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function dv(e, t, n) {
    switch (e.tag) {
      case 26:
        El(
          e,
          t,
          n
        ), e.flags & Sl && (e.memoizedState !== null ? Kb(
          n,
          Mn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && bh(n, e)));
        break;
      case 5:
        El(
          e,
          t,
          n
        ), e.flags & Sl && (e = e.stateNode, (t & 335544128) === t && bh(n, e));
        break;
      case 3:
      case 4:
        var l = Mn;
        Mn = Co(e.stateNode.containerInfo), El(
          e,
          t,
          n
        ), Mn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Sl, Sl = 16777216, El(
          e,
          t,
          n
        ), Sl = l) : El(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Sl) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var i = e.stateNode;
          i.paired = null, rn === null && (rn = /* @__PURE__ */ new Map()), rn.set(l, i);
        }
        El(
          e,
          t,
          n
        );
        break;
      default:
        El(
          e,
          t,
          n
        );
    }
  }
  function mv(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function po(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          St = l, vv(
            l,
            e
          );
        }
      mv(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        gv(e), e = e.sibling;
  }
  function gv(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        po(e), e.flags & 2048 && Ba(9, e, e.return);
        break;
      case 3:
        po(e);
        break;
      case 12:
        po(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Wr(e)) : po(e);
        break;
      default:
        po(e);
    }
  }
  function Wr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          St = l, vv(
            l,
            e
          );
        }
      mv(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ba(8, t, t.return), Wr(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Wr(t));
          break;
        default:
          Wr(t);
      }
      e = e.sibling;
    }
  }
  function vv(e, t) {
    for (; St !== null; ) {
      var n = St;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Ba(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Wi(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, St = l;
      else
        e: for (n = e; St !== null; ) {
          l = St;
          var i = l.sibling, u = l.return;
          if (lv(l), l === n) {
            St = null;
            break e;
          }
          if (i !== null) {
            i.return = u, St = i;
            break e;
          }
          St = u;
        }
    }
  }
  var V0 = {
    getCacheForType: function(e) {
      var t = Tt(dt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Tt(dt).controller.signal;
    }
  }, G0 = typeof WeakMap == "function" ? WeakMap : Map, Be = 0, We = null, Oe = null, Re = 0, Ye = 0, un = null, Ia = !1, di = !1, Bc = !1, va = 0, ut = 0, Va = 0, _l = 0, eu = 0, sn = 0, mi = 0, yo = null, Wt = null, qc = !1, tu = 0, hv = 0, nu = 1 / 0, au = null, Ga = null, ot = 0, Dn = null, Cl = null, Pn = 0, Ic = 0, Vc = null, pv = null, gi = null, vi = null, hi = null, bo = 0, lu = null;
  function cn() {
    return (Be & 2) !== 0 && Re !== 0 ? Re & -Re : ae.T !== null ? Wc() : xd();
  }
  function yv() {
    if (sn === 0)
      if ((Re & 536870912) === 0 || ke) {
        var e = Ll;
        Ll <<= 1, (Ll & 3932160) === 0 && (Ll = 262144), sn = e;
      } else sn = 536870912;
    return e = Mt.current, e !== null && (e.flags |= 32), sn;
  }
  function pi(e, t) {
    if (t != null) {
      var n = e.stateNode, l = n.ref;
      l === null && (l = n.ref = Jv(
        ia(e.memoizedProps, n)
      )), vi === null && (vi = []), vi.push(t.bind(null, l));
    }
  }
  function en(e, t, n) {
    (e === We && (Ye === 2 || Ye === 9) || e.cancelPendingCommit !== null) && (yi(e, 0), Ya(
      e,
      Re,
      sn,
      !1
    )), Aa(e, n), ((Be & 2) === 0 || e !== We) && (e === We && ((Be & 2) === 0 && (_l |= n), ut === 4 && Ya(
      e,
      Re,
      sn,
      !1
    )), Zn(e));
  }
  function bv(e, t, n) {
    if ((Be & 6) !== 0) throw Error(s(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ca(e, t), i = l ? Q0(e, t) : Yc(e, t, !0), u = l;
    do {
      if (i === 0) {
        di && !l && Ya(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !Y0(n)) {
          i = Yc(e, t, !1), u = !1;
          continue;
        }
        if (i === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var v = 0;
          else
            v = e.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
          if (v !== 0) {
            t = v;
            e: {
              var x = e;
              i = yo;
              var T = x.current.memoizedState.isDehydrated;
              if (T && (yi(x, v).flags |= 256), v = Yc(
                x,
                v,
                !1
              ), v !== 2 && v !== 6) {
                if (Bc && !T) {
                  x.errorRecoveryDisabledLanes |= u, _l |= u, i = 4;
                  break e;
                }
                u = Wt, Wt = i, u !== null && (Wt === null ? Wt = u : Wt.push.apply(
                  Wt,
                  u
                ));
              }
              i = v;
            }
            if (u = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          yi(e, 0), Ya(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, u = i, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Ya(
                l,
                t,
                sn,
                !Ia
              );
              break e;
            case 2:
              Wt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (i = tu + 300 - Ut(), 10 < i)) {
            if (Ya(
              l,
              t,
              sn,
              !Ia
            ), $l(l, 0, !0) !== 0) break e;
            Pn = t, l.timeoutHandle = ff(
              xv.bind(
                null,
                l,
                n,
                Wt,
                au,
                qc,
                t,
                sn,
                _l,
                mi,
                Ia,
                u,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          xv(
            l,
            n,
            Wt,
            au,
            qc,
            t,
            sn,
            _l,
            mi,
            Ia,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Zn(e);
  }
  function xv(e, t, n, l, i, u, v, x, T, j, q, P, w, H) {
    e.timeoutHandle = -1;
    var se = t.subtreeFlags, ye = (u & 335544064) === u;
    if (P = null, (ye || se & 8192 || (se & 16785408) === 16785408) && (P = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Bn
    }, rn = null, dv(
      t,
      u,
      P
    ), ye && (se = P, ye = e.containerInfo, ye = (ye.nodeType === 9 ? ye : ye.ownerDocument).__reactViewTransition, ye != null && (se.count++, se.waitingForViewTransition = !0, se = Mo.bind(se), ye.finished.then(se, se))), se = (u & 62914560) === u ? tu - Ut() : (u & 4194048) === u ? hv - Ut() : 0, se = Pb(
      P,
      se
    ), se !== null)) {
      Pn = u, e.cancelPendingCommit = se(
        Nv.bind(
          null,
          e,
          t,
          u,
          n,
          l,
          i,
          v,
          x,
          T,
          j,
          q,
          P,
          null,
          w,
          H
        )
      ), Ya(e, u, v, !j);
      return;
    }
    Nv(
      e,
      t,
      u,
      n,
      l,
      i,
      v,
      x,
      T,
      j,
      q,
      P
    );
  }
  function Y0(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var i = n[l], u = i.getSnapshot;
          i = i.value;
          try {
            if (!ln(u(), i)) return !1;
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
  function Ya(e, t, n, l) {
    t = Hn(e, t), t &= ~eu, t &= ~_l, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var u = 31 - Ve(i), v = 1 << u;
      l[u] = -1, i &= ~v;
    }
    n !== 0 && Bt(e, n, t);
  }
  function iu() {
    return (Be & 6) === 0 ? (xo(0), !1) : !0;
  }
  function Gc() {
    if (Oe !== null) {
      if (Ye === 0)
        var e = Oe.return;
      else
        e = Oe, sa = fl = null, Js(e), li = null, no = 0, e = Oe;
      for (; e !== null; )
        Vg(e.alternate, e), e = e.return;
      Oe = null;
    }
  }
  function yi(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, vb(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Pn = 0, Gc(), We = e, Oe = n = ra(e.current, null), Re = t, Ye = 0, un = null, Ia = !1, di = Ca(e, t), Bc = !1, mi = sn = eu = _l = Va = ut = 0, Wt = yo = null, qc = !1, va = Hn(e, t), mr(), n;
  }
  function Sv(e, t) {
    Ne = null, ae.H = $r, t === ai || t === Cr ? (t = Nm(), Ye = 3) : t === Hs ? (t = Nm(), Ye = 4) : Ye = t === mc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, un = t, Oe === null && (ut = 1, Hr(
      e,
      vn(t, e.current)
    ));
  }
  function Ev() {
    var e = Mt.current;
    return e === null ? !0 : (Re & 4194048) === Re ? Lt === null : (Re & 62914560) === Re || (Re & 536870912) !== 0 ? e === Lt : !1;
  }
  function _v() {
    var e = ae.H;
    return ae.H = $r, e === null ? $r : e;
  }
  function Cv() {
    var e = ae.A;
    return ae.A = V0, e;
  }
  function ou() {
    ut = 4, Ia || (Re & 4194048) !== Re && Mt.current !== null || (di = !0), (Va & 134217727) === 0 && (_l & 134217727) === 0 || We === null || Ya(
      We,
      Re,
      sn,
      !1
    );
  }
  function Yc(e, t, n) {
    var l = Be;
    Be |= 2;
    var i = _v(), u = Cv();
    (We !== e || Re !== t) && (au = null, yi(e, t)), t = !1;
    var v = ut;
    e: do
      try {
        if (Ye !== 0 && Oe !== null) {
          var x = Oe, T = un;
          switch (Ye) {
            case 8:
              Gc(), v = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Mt.current === null && (t = !0);
              var j = Ye;
              if (Ye = 0, un = null, bi(e, x, T, j), n && di) {
                v = 0;
                break e;
              }
              break;
            default:
              j = Ye, Ye = 0, un = null, bi(e, x, T, j);
          }
        }
        X0(), v = ut;
        break;
      } catch (q) {
        Sv(e, q);
      }
    while (!0);
    return t && e.shellSuspendCounter++, sa = fl = null, Be = l, ae.H = i, ae.A = u, Oe === null && (We = null, Re = 0, mr()), v;
  }
  function X0() {
    for (; Oe !== null; ) Av(Oe);
  }
  function Q0(e, t) {
    var n = Be;
    Be |= 2;
    var l = _v(), i = Cv();
    We !== e || Re !== t ? (au = null, nu = Ut() + 500, yi(e, t)) : di = Ca(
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
              Ye = 0, un = null, bi(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Tm(u)) {
                Ye = 0, un = null, Tv(t);
                break;
              }
              t = function() {
                Ye !== 2 && Ye !== 9 || We !== e || (Ye = 7), Zn(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ye = 7;
              break e;
            case 4:
              Ye = 5;
              break e;
            case 7:
              Tm(u) ? (Ye = 0, un = null, Tv(t)) : (Ye = 0, un = null, bi(e, t, u, 7));
              break;
            case 5:
              var v = null;
              switch (Oe.tag) {
                case 26:
                  v = Oe.memoizedState;
                case 5:
                case 27:
                  var x = Oe;
                  if (v ? ph(v) : x.stateNode.complete) {
                    Ye = 0, un = null;
                    var T = x.sibling;
                    if (T !== null) Oe = T;
                    else {
                      var j = x.return;
                      j !== null ? (Oe = j, ru(j)) : Oe = null;
                    }
                    break t;
                  }
              }
              Ye = 0, un = null, bi(e, t, u, 5);
              break;
            case 6:
              Ye = 0, un = null, bi(e, t, u, 6);
              break;
            case 8:
              Gc(), ut = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        K0();
        break;
      } catch (q) {
        Sv(e, q);
      }
    while (!0);
    return sa = fl = null, ae.H = l, ae.A = i, Be = n, Oe !== null ? 0 : (We = null, Re = 0, mr(), ut);
  }
  function K0() {
    for (; Oe !== null && !Jo(); )
      Av(Oe);
  }
  function Av(e) {
    var t = qg(e.alternate, e, va);
    e.memoizedProps = e.pendingProps, t === null ? ru(e) : Oe = t;
  }
  function Tv(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = jg(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Re
        );
        break;
      case 11:
        t = jg(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Re
        );
        break;
      case 5:
        Js(t);
        var l = t;
        l === bt && (ke ? (br(l), l.tag === 5 && l.stateNode != null && (nt = l.stateNode)) : (br(l), ke = !0));
      default:
        Vg(n, t), t = Oe = vm(t, va), t = qg(n, t, va);
    }
    e.memoizedProps = e.pendingProps, t === null ? ru(e) : Oe = t;
  }
  function bi(e, t, n, l) {
    sa = fl = null, Js(t), li = null, no = 0;
    var i = t.return;
    try {
      if (z0(
        e,
        i,
        t,
        n,
        Re
      )) {
        ut = 1, Hr(
          e,
          vn(n, e.current)
        ), Oe = null;
        return;
      }
    } catch (u) {
      if (i !== null) throw Oe = i, u;
      ut = 1, Hr(
        e,
        vn(n, e.current)
      ), Oe = null;
      return;
    }
    t.flags & 32768 ? (ke || l === 1 ? e = !0 : di || (Re & 536870912) !== 0 ? e = !1 : (Ia = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Mt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Mv(t, e)) : ru(t);
  }
  function ru(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Mv(
          t,
          Ia
        );
        return;
      }
      e = t.return;
      var n = H0(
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
  function Mv(e, t) {
    do {
      var n = B0(e.alternate, e);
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
  function Nv(e, t, n, l, i, u, v, x, T, j, q, P) {
    e.cancelPendingCommit = null;
    do
      uu();
    while (ot !== 0);
    if ((Be & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      e === We && (Oe = We = null, Re = 0), Cl = t, Dn = e, Pn = n, Vc = i, pv = l, P0(
        e,
        t,
        n,
        v,
        x,
        T,
        P
      );
    }
  }
  function P0(e, t, n, l, i, u, v) {
    var x = t.lanes | t.childLanes;
    if (Ic = x, x |= Ts, ts(
      e,
      n,
      x,
      l,
      i,
      u
    ), vi = null, (n & 335544064) === n ? (hi = _0(e), l = 10262) : (hi = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, tb($i, function() {
      return Pc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Qr = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = ae.T, ae.T = null, i = te.p, te.p = 2, u = Be, Be |= 4;
      try {
        q0(e, t, n);
      } finally {
        Be = u, te.p = i, ae.T = l;
      }
    }
    ot = 1, Qr ? gi = Sb(
      v,
      e.containerInfo,
      hi,
      Xc,
      Qc,
      F0,
      Kc,
      Pc,
      Z0
    ) : (Xc(), Qc(), Kc());
  }
  function Z0(e) {
    if (ot !== 0) {
      var t = Dn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function F0() {
    ot === 3 && (ot = 0, cv(Cl, Dn), ot = 4);
  }
  function Xc() {
    if (ot === 1) {
      ot = 0;
      var e = Dn, t = Cl, n = Pn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = ae.T, ae.T = null;
        var i = te.p;
        te.p = 2;
        var u = Be;
        Be |= 4;
        try {
          vo = Zr = !1, uv(t, e, n), n = uf;
          var v = im(e.containerInfo), x = n.focusedElem, T = n.selectionRange;
          if (v !== x && x && x.ownerDocument && lm(
            x.ownerDocument.documentElement,
            x
          )) {
            if (T !== null && Ss(x)) {
              var j = T.start, q = T.end;
              if (q === void 0 && (q = j), "selectionStart" in x)
                x.selectionStart = j, x.selectionEnd = Math.min(
                  q,
                  x.value.length
                );
              else {
                var P = x.ownerDocument || document, w = P && P.defaultView || window;
                if (w.getSelection) {
                  var H = w.getSelection(), se = x.textContent.length, ye = Math.min(T.start, se), De = T.end === void 0 ? ye : Math.min(T.end, se);
                  !H.extend && ye > De && (v = De, De = ye, ye = v);
                  var R = am(
                    x,
                    ye
                  ), N = am(
                    x,
                    De
                  );
                  if (R && N && (H.rangeCount !== 1 || H.anchorNode !== R.node || H.anchorOffset !== R.offset || H.focusNode !== N.node || H.focusOffset !== N.offset)) {
                    var U = P.createRange();
                    U.setStart(R.node, R.offset), H.removeAllRanges(), ye > De ? (H.addRange(U), H.extend(N.node, N.offset)) : (U.setEnd(N.node, N.offset), H.addRange(U));
                  }
                }
              }
            }
            for (P = [], H = x; H = H.parentNode; )
              H.nodeType === 1 && P.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < P.length; x++) {
              var K = P[x];
              K.element.scrollLeft = K.left, K.element.scrollTop = K.top;
            }
          }
          Mi = !!rf, uf = rf = null;
        } finally {
          Be = u, te.p = i, ae.T = l;
        }
      }
      e.current = t, ot = 2;
    }
  }
  function Qc() {
    if (ot === 2) {
      ot = 0;
      var e = Dn, t = Cl, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = ae.T, ae.T = null;
        var l = te.p;
        te.p = 2;
        var i = Be;
        Be |= 4;
        try {
          nv(e, t.alternate, t);
        } finally {
          Be = i, te.p = l, ae.T = n;
        }
      }
      ot = 3;
    }
  }
  function Kc() {
    if (ot === 4 || ot === 3) {
      ot = 0;
      var e = gi;
      gi = null, Wo();
      var t = Dn, n = Cl, l = Pn, i = pv, u = (l & 335544064) === l ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? ot = 5 : (ot = 0, Cl = Dn = null, Dv(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Ga = null), as(l), n = n.stateNode, xe && typeof xe.onCommitFiberRoot == "function")
        try {
          xe.onCommitFiberRoot(
            ne,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        n = ae.T, u = te.p, te.p = 2, ae.T = null;
        try {
          for (var v = t.onRecoverableError, x = 0; x < i.length; x++) {
            var T = i[x];
            v(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          ae.T = n, te.p = u;
        }
      }
      if (i = vi, v = hi, hi = null, i !== null && (vi = null, v === null && (v = []), e !== null))
        for (T = 0; T < i.length; T++)
          n = (0, i[T])(
            v
          ), n !== void 0 && e.finished.finally(n);
      (Pn & 3) !== 0 && uu(), Zn(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === lu ? bo++ : (bo = 0, lu = t) : (bo = 0, lu = null), xo(0);
    }
  }
  function Dv(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Wi(t)));
  }
  function uu() {
    return gi !== null && (gi.skipTransition(), gi = null), Xc(), Qc(), Kc(), Pc();
  }
  function Pc() {
    if (ot !== 5) return !1;
    var e = Dn, t = Ic;
    Ic = 0;
    var n = as(Pn), l = ae.T, i = te.p;
    try {
      te.p = 32 > n ? 32 : n, ae.T = null, n = Vc, Vc = null;
      var u = Dn, v = Pn;
      if (ot = 0, Cl = Dn = null, Pn = 0, (Be & 6) !== 0) throw Error(s(331));
      var x = Be;
      if (Be |= 4, gv(u.current), fv(
        u,
        u.current,
        v,
        n
      ), Be = x, xo(0, !1), xe && typeof xe.onPostCommitFiberRoot == "function")
        try {
          xe.onPostCommitFiberRoot(ne, u);
        } catch {
        }
      return !0;
    } finally {
      te.p = i, ae.T = l, Dv(e, t);
    }
  }
  function kv(e, t, n) {
    t = vn(n, t), t = dc(e.stateNode, t, 2), e = Ua(e, t, 2), e !== null && (Aa(e, 2), Zn(e));
  }
  function Xe(e, t, n) {
    if (e.tag === 3)
      kv(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          kv(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ga === null || !Ga.has(l))) {
            e = vn(n, e), n = Tg(2), l = Ua(t, n, 2), l !== null && (Mg(
              n,
              l,
              t,
              e
            ), Aa(l, 2), Zn(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Zc(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new G0();
      var i = /* @__PURE__ */ new Set();
      l.set(t, i);
    } else
      i = l.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), l.set(t, i));
    i.has(n) || (Bc = !0, i.add(n), e = J0.bind(null, e, t, n), t.then(e, e));
  }
  function J0(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, We === e && (Re & n) === n && ((ut === 4 || ut === 3 && (Re & 62914560) === Re && 300 > Ut() - tu) && (Be & 2) === 0 ? yi(e, 0) : eu |= n, mi === Re && (mi = 0)), Zn(e);
  }
  function Ov(e, t) {
    t === 0 && (t = al()), e = ul(e, t), e !== null && (Aa(e, t), Zn(e));
  }
  function W0(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ov(e, n);
  }
  function eb(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, i = e.memoizedState;
        i !== null && (n = i.retryLane);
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
    l !== null && l.delete(t), Ov(e, n);
  }
  function tb(e, t) {
    return jl(e, t);
  }
  var xi = null, Si = null, Fc = !1, su = !1, Jc = !1, Xa = 0;
  function Zn(e) {
    e !== Si && e.next === null && (Si === null ? xi = Si = e : Si = Si.next = e), su = !0, Fc || (Fc = !0, ab());
  }
  function xo(e, t) {
    if (!Jc && su) {
      Jc = !0;
      do
        for (var n = !1, l = xi; l !== null; ) {
          if (e !== 0) {
            var i = l.pendingLanes;
            if (i === 0) var u = 0;
            else {
              var v = l.suspendedLanes, x = l.pingedLanes;
              u = (1 << 31 - Ve(42 | e) + 1) - 1, u &= i & ~(v & ~x), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, zv(l, u));
          } else
            u = Re, u = $l(
              l,
              l === We ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Ca(l, u) || (n = !0, zv(l, u));
          l = l.next;
        }
      while (n);
      Jc = !1;
    }
  }
  function nb() {
    wv();
  }
  function wv() {
    su = Fc = !1;
    var e = 0;
    Xa !== 0 && gb() && (e = Xa);
    for (var t = Ut(), n = null, l = xi; l !== null; ) {
      var i = l.next, u = Rv(l, t);
      u === 0 ? (l.next = null, n === null ? xi = i : n.next = i, i === null && (Si = n)) : (n = l, (e !== 0 || (u & 3) !== 0) && (su = !0)), l = i;
    }
    ot !== 0 && ot !== 5 || xo(e), Xa !== 0 && (Xa = 0);
  }
  function Rv(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var v = 31 - Ve(u), x = 1 << v, T = i[v];
      T === -1 ? ((x & n) === 0 || (x & l) !== 0) && (i[v] = Cn(x, t)) : T <= t && (e.expiredLanes |= x), u &= ~x;
    }
    if (t = We, n = Re, n = $l(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (Ye === 2 || Ye === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && zl(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Ca(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && zl(l), as(n)) {
        case 2:
        case 8:
          n = Ul;
          break;
        case 32:
          n = $i;
          break;
        case 268435456:
          n = Hi;
          break;
        default:
          n = $i;
      }
      return l = jv.bind(null, e), n = jl(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && zl(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function jv(e, t) {
    if (ot !== 0 && ot !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (uu() && e.callbackNode !== n)
      return null;
    var l = Re;
    return l = $l(
      e,
      e === We ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (bv(e, l, t), Rv(e, Ut()), e.callbackNode != null && e.callbackNode === n ? jv.bind(null, e) : null);
  }
  function zv(e, t) {
    if (uu()) return null;
    bv(e, t, !0);
  }
  function ab() {
    hb(function() {
      (Be & 6) !== 0 ? jl(
        Ht,
        nb
      ) : wv();
    });
  }
  function Wc() {
    if (Xa === 0) {
      var e = gl;
      e === 0 && (e = _n, _n <<= 1, (_n & 261888) === 0 && (_n = 256)), Xa = e;
    }
    return Xa;
  }
  function Uv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ir(e);
  }
  function lb(e, t, n, l, i) {
    if (t === "submit" && n && n.stateNode === i) {
      var u = Uv(
        (i[Pt] || null).action
      ), v = l.submitter;
      v && (t = (t = v[Pt] || null) ? Uv(t.formAction) : v.getAttribute("formAction"), t !== null && (u = t, v = null));
      var x = new sr(
        "action",
        "action",
        null,
        l,
        i
      );
      e.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Xa !== 0) {
                  var T = new FormData(i, v);
                  rc(
                    n,
                    {
                      pending: !0,
                      data: T,
                      method: i.method,
                      action: u
                    },
                    null,
                    T
                  );
                }
              } else
                typeof u == "function" && (x.preventDefault(), T = new FormData(i, v), rc(
                  n,
                  {
                    pending: !0,
                    data: T,
                    method: i.method,
                    action: u
                  },
                  u,
                  T
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var ef = 0; ef < As.length; ef++) {
    var tf = As[ef], ib = tf.toLowerCase(), ob = tf[0].toUpperCase() + tf.slice(1);
    An(
      ib,
      "on" + ob
    );
  }
  An(um, "onAnimationEnd"), An(sm, "onAnimationIteration"), An(cm, "onAnimationStart"), An("dblclick", "onDoubleClick"), An("focusin", "onFocus"), An("focusout", "onBlur"), An(v0, "onTransitionRun"), An(h0, "onTransitionStart"), An(p0, "onTransitionCancel"), An(fm, "onTransitionEnd"), Vl("onMouseEnter", ["mouseout", "mouseover"]), Vl("onMouseLeave", ["mouseout", "mouseover"]), Vl("onPointerEnter", ["pointerout", "pointerover"]), Vl("onPointerLeave", ["pointerout", "pointerover"]), il(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), il(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), il("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), il(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), il(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), il(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var So = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), rb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(So)
  );
  function Lv(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], i = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var v = l.length - 1; 0 <= v; v--) {
            var x = l[v], T = x.instance, j = x.currentTarget;
            if (x = x.listener, T !== u && i.isPropagationStopped())
              break e;
            u = x, i.currentTarget = j;
            try {
              u(i);
            } catch (q) {
              dr(q);
            }
            i.currentTarget = null, u = T;
          }
        else
          for (v = 0; v < l.length; v++) {
            if (x = l[v], T = x.instance, j = x.currentTarget, x = x.listener, T !== u && i.isPropagationStopped())
              break e;
            u = x, i.currentTarget = j;
            try {
              u(i);
            } catch (q) {
              dr(q);
            }
            i.currentTarget = null, u = T;
          }
      }
    }
  }
  function we(e, t) {
    var n = t[Ed];
    n === void 0 && (n = t[Ed] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || ($v(t, e, 2, !1), n.add(l));
  }
  function nf(e, t, n) {
    var l = 0;
    t && (l |= 4), $v(
      n,
      e,
      l,
      t
    );
  }
  var cu = "_reactListening" + Math.random().toString(36).slice(2);
  function af(e) {
    if (!e[cu]) {
      e[cu] = !0, Ad.forEach(function(n) {
        n !== "selectionchange" && (rb.has(n) || nf(n, !1, e), nf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[cu] || (t[cu] = !0, nf("selectionchange", !1, t));
    }
  }
  function $v(e, t, n, l) {
    switch (Mh(t)) {
      case 2:
        var i = Wb;
        break;
      case 8:
        i = ex;
        break;
      default:
        i = Cf;
    }
    n = i.bind(
      null,
      t,
      n,
      e
    ), i = void 0, !fs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), l ? i !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
      passive: i
    }) : e.addEventListener(t, n, !1);
  }
  function lf(e, t, n, l, i) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var v = l.tag;
        if (v === 3 || v === 4) {
          var x = l.stateNode.containerInfo;
          if (x === i) break;
          if (v === 4)
            for (v = l.return; v !== null; ) {
              var T = v.tag;
              if ((T === 3 || T === 4) && v.stateNode.containerInfo === i)
                return;
              v = v.return;
            }
          for (; x !== null; ) {
            if (v = ll(x), v === null) return;
            if (T = v.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              l = u = v;
              continue e;
            }
            x = x.parentNode;
          }
        }
        l = l.return;
      }
    $d(function() {
      var j = u, q = ss(n), P = [];
      e: {
        var w = dm.get(e);
        if (w !== void 0) {
          var H = sr, se = e;
          switch (e) {
            case "keypress":
              if (rr(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = Yy;
              break;
            case "focusin":
              se = "focus", H = vs;
              break;
            case "focusout":
              se = "blur", H = vs;
              break;
            case "beforeblur":
            case "afterblur":
              H = vs;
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
              H = qd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = Ry;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = Zy;
              break;
            case um:
            case sm:
            case cm:
              H = Uy;
              break;
            case fm:
              H = Jy;
              break;
            case "scroll":
            case "scrollend":
              H = Oy;
              break;
            case "wheel":
              H = e0;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = $y;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = Vd;
              break;
            case "submit":
              H = Ky;
              break;
            case "toggle":
            case "beforetoggle":
              H = n0;
          }
          var ye = (t & 4) !== 0, De = !ye && (e === "scroll" || e === "scrollend"), R = ye ? w !== null ? w + "Capture" : null : w;
          ye = [];
          for (var N = j, U; N !== null; ) {
            var K = N;
            if (U = K.stateNode, K = K.tag, K !== 5 && K !== 26 && K !== 27 || U === null || R === null || (K = Ii(N, R), K != null && ye.push(
              Eo(N, K, U)
            )), De) break;
            N = N.return;
          }
          0 < ye.length && (w = new H(
            w,
            se,
            null,
            n,
            q
          ), P.push({ event: w, listeners: ye }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (H = e === "mouseover" || e === "pointerover", w = e === "mouseout" || e === "pointerout", H && n !== us && (se = n.relatedTarget || n.fromElement) && (ll(se) || se[Bl]))
            break e;
          (w || H) && (se = q.window === q ? q : (H = q.ownerDocument) ? H.defaultView || H.parentWindow : window, w ? (H = n.relatedTarget || n.toElement, w = j, H = H ? ll(H) : null, H !== null && (De = f(H), ye = H.tag, H !== De || ye !== 5 && ye !== 27 && ye !== 6) && (H = null)) : (w = null, H = j), w !== H && (ye = qd, K = "onMouseLeave", R = "onMouseEnter", N = "mouse", (e === "pointerout" || e === "pointerover") && (ye = Vd, K = "onPointerLeave", R = "onPointerEnter", N = "pointer"), De = w == null ? se : qi(w), U = H == null ? se : qi(H), se = new ye(
            K,
            N + "leave",
            w,
            n,
            q
          ), se.target = De, se.relatedTarget = U, K = null, ll(q) === j && (ye = new ye(
            R,
            N + "enter",
            H,
            n,
            q
          ), ye.target = U, ye.relatedTarget = De, K = ye), De = K, ye = w && H ? Q(
            w,
            H,
            ub
          ) : null, w !== null && Hv(
            P,
            se,
            w,
            ye,
            !1
          ), H !== null && De !== null && Hv(
            P,
            De,
            H,
            ye,
            !0
          )));
        }
        e: {
          if (w = j ? qi(j) : window, H = w.nodeName && w.nodeName.toLowerCase(), H === "select" || H === "input" && w.type === "file")
            var ve = Fd;
          else if (Pd(w))
            if (Jd)
              ve = d0;
            else {
              ve = c0;
              var je = s0;
            }
          else
            H = w.nodeName, !H || H.toLowerCase() !== "input" || w.type !== "checkbox" && w.type !== "radio" ? j && rs(j.elementType) && (ve = Fd) : ve = f0;
          if (ve && (ve = ve(e, j))) {
            Zd(
              P,
              ve,
              n,
              q
            );
            break e;
          }
          je && je(e, w, j);
        }
        switch (je = j ? qi(j) : window, e) {
          case "focusin":
            (Pd(je) || je.contentEditable === "true") && (Pl = je, Es = j, Zi = null);
            break;
          case "focusout":
            Zi = Es = Pl = null;
            break;
          case "mousedown":
            _s = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            _s = !1, om(P, n, q);
            break;
          case "selectionchange":
            if (g0) break;
          case "keydown":
          case "keyup":
            om(P, n, q);
        }
        var Se;
        if (ps)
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
          Kl ? Qd(e, n) && (Ce = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (Gd && n.locale !== "ko" && (Kl || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && Kl && (Se = Hd()) : (Ma = q, ds = "value" in Ma ? Ma.value : Ma.textContent, Kl = !0)), je = fu(j, Ce), 0 < je.length && (Ce = new Id(
          Ce,
          e,
          null,
          n,
          q
        ), P.push({ event: Ce, listeners: je }), Se ? Ce.data = Se : (Se = Kd(n), Se !== null && (Ce.data = Se)))), (Se = l0 ? i0(e, n) : o0(e, n)) && (Ce = fu(j, "onBeforeInput"), 0 < Ce.length && (je = new Id(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          q
        ), P.push({
          event: je,
          listeners: Ce
        }), je.data = Se)), lb(
          P,
          e,
          j,
          n,
          q
        );
      }
      Lv(P, t);
    });
  }
  function Eo(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function fu(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var i = e, u = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || u === null || (i = Ii(e, n), i != null && l.unshift(
        Eo(e, i, u)
      ), i = Ii(e, t), i != null && l.push(
        Eo(e, i, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function ub(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Hv(e, t, n, l, i) {
    for (var u = t._reactName, v = []; n !== null && n !== l; ) {
      var x = n, T = x.alternate, j = x.stateNode;
      if (x = x.tag, T !== null && T === l) break;
      x !== 5 && x !== 26 && x !== 27 || j === null || (T = j, i ? (j = Ii(n, u), j != null && v.unshift(
        Eo(n, j, T)
      )) : i || (j = Ii(n, u), j != null && v.push(
        Eo(n, j, T)
      ))), n = n.return;
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var sb = /\r\n?/g, cb = /\u0000|\uFFFD/g;
  function Bv(e) {
    return (typeof e == "string" ? e : "" + e).replace(sb, `
`).replace(cb, "");
  }
  function qv(e, t) {
    return t = Bv(t), Bv(e) === t;
  }
  function Qe(e, t, n, l, i, u) {
    switch (n) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Yl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Yl(e, "" + l);
        else return;
        break;
      case "className":
        lr(e, "class", l);
        break;
      case "tabIndex":
        lr(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        lr(e, n, l);
        break;
      case "style":
        Ud(e, l, u);
        return;
      case "data":
        if (t !== "object") {
          lr(e, "data", l);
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
        l = ir(l), e.setAttribute(n, l);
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
          typeof u == "function" && (n === "formAction" ? (t !== "input" && Qe(e, t, "name", i.name, i, null), Qe(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Qe(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Qe(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Qe(e, t, "encType", i.encType, i, null), Qe(e, t, "method", i.method, i, null), Qe(e, t, "target", i.target, i, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = ir(l), e.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (e.onclick = Bn);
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
            if (i.children != null) throw Error(s(60));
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
        n = ir(l), e.setAttributeNS(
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
        we("beforetoggle", e), we("toggle", e), ar(e, "popover", l);
        break;
      case "xlinkActuate":
        aa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        aa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        aa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        aa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        aa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        aa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        aa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        aa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        aa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        ar(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Dy.get(n) || n, ar(e, n, l);
        else return;
    }
    $e = !0;
  }
  function of(e, t, n, l, i, u) {
    switch (n) {
      case "style":
        Ud(e, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(s(61));
          if (n = l.__html, n != null) {
            if (i.children != null) throw Error(s(60));
            (u != null ? u.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Yl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Yl(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && we("scroll", e);
        return;
      case "onScrollEnd":
        l != null && we("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Bn);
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
        if (!Td.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), u = n.slice(2, i ? n.length - 7 : void 0), t = e[Pt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, i), typeof l == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, l, i);
              break e;
            }
            $e = !0, n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : ar(e, n, l);
          }
        return;
    }
    $e = !0;
  }
  function kt(e, t, n) {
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
        var l = !1, i = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var v = n[u];
            if (v != null)
              switch (u) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, t));
                default:
                  Qe(e, t, u, v, n, null);
              }
          }
        i && Qe(e, t, "srcSet", n.srcSet, n, null), l && Qe(e, t, "src", n.src, n, null);
        return;
      case "input":
        we("invalid", e);
        var x = u = v = i = null, T = null, j = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var q = n[l];
            if (q != null)
              switch (l) {
                case "name":
                  i = q;
                  break;
                case "type":
                  v = q;
                  break;
                case "checked":
                  T = q;
                  break;
                case "defaultChecked":
                  j = q;
                  break;
                case "value":
                  u = q;
                  break;
                case "defaultValue":
                  x = q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (q != null)
                    throw Error(s(137, t));
                  break;
                default:
                  Qe(e, t, l, q, n, null);
              }
          }
        wd(
          e,
          u,
          x,
          T,
          j,
          v,
          i,
          !1
        );
        return;
      case "select":
        we("invalid", e), l = v = u = null;
        for (i in n)
          if (n.hasOwnProperty(i) && (x = n[i], x != null))
            switch (i) {
              case "value":
                u = x;
                break;
              case "defaultValue":
                v = x;
                break;
              case "multiple":
                l = x;
              default:
                Qe(e, t, i, x, n, null);
            }
        t = u, n = v, e.multiple = !!l, t != null ? Gl(e, !!l, t, !1) : n != null && Gl(e, !!l, n, !0);
        return;
      case "textarea":
        we("invalid", e), u = i = l = null;
        for (v in n)
          if (n.hasOwnProperty(v) && (x = n[v], x != null))
            switch (v) {
              case "value":
                l = x;
                break;
              case "defaultValue":
                i = x;
                break;
              case "children":
                u = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(s(91));
                break;
              default:
                Qe(e, t, v, x, n, null);
            }
        jd(e, l, i, u);
        return;
      case "option":
        for (T in n)
          if (n.hasOwnProperty(T) && (l = n[T], l != null))
            switch (T) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Qe(e, t, T, l, n, null);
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
        for (l = 0; l < So.length; l++)
          we(So[l], e);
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
        for (j in n)
          if (n.hasOwnProperty(j) && (l = n[j], l != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                Qe(e, t, j, l, n, null);
            }
        return;
      default:
        if (rs(t)) {
          for (q in n)
            n.hasOwnProperty(q) && (l = n[q], l !== void 0 && of(
              e,
              t,
              q,
              l,
              n,
              void 0
            ));
          return;
        }
    }
    for (x in n)
      n.hasOwnProperty(x) && (l = n[x], l != null && Qe(e, t, x, l, n, null));
  }
  var fb = {};
  function db(e, t, n, l) {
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
        var i = null, u = null, v = null, x = null, T = null, j = null, q = null;
        for (H in n) {
          var P = n[H];
          if (n.hasOwnProperty(H) && P != null)
            switch (H) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = P;
              default:
                l.hasOwnProperty(H) || Qe(e, t, H, null, l, P);
            }
        }
        for (var w in l) {
          var H = l[w];
          if (P = n[w], l.hasOwnProperty(w) && (H != null || P != null))
            switch (w) {
              case "type":
                H !== P && ($e = !0), u = H;
                break;
              case "name":
                H !== P && ($e = !0), i = H;
                break;
              case "checked":
                H !== P && ($e = !0), j = H;
                break;
              case "defaultChecked":
                H !== P && ($e = !0), q = H;
                break;
              case "value":
                H !== P && ($e = !0), v = H;
                break;
              case "defaultValue":
                H !== P && ($e = !0), x = H;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (H != null)
                  throw Error(s(137, t));
                break;
              default:
                H !== P && Qe(
                  e,
                  t,
                  w,
                  H,
                  l,
                  P
                );
            }
        }
        is(
          e,
          v,
          x,
          T,
          j,
          q,
          u,
          i
        );
        return;
      case "select":
        H = v = x = w = null;
        for (u in n)
          if (T = n[u], n.hasOwnProperty(u) && T != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                H = T;
              default:
                l.hasOwnProperty(u) || Qe(
                  e,
                  t,
                  u,
                  null,
                  l,
                  T
                );
            }
        for (i in l)
          if (u = l[i], T = n[i], l.hasOwnProperty(i) && (u != null || T != null))
            switch (i) {
              case "value":
                u !== T && ($e = !0), w = u;
                break;
              case "defaultValue":
                u !== T && ($e = !0), x = u;
                break;
              case "multiple":
                u !== T && ($e = !0), v = u;
              default:
                u !== T && Qe(
                  e,
                  t,
                  i,
                  u,
                  l,
                  T
                );
            }
        t = x, n = v, l = H, w != null ? Gl(e, !!n, w, !1) : !!l != !!n && (t != null ? Gl(e, !!n, t, !0) : Gl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        H = w = null;
        for (x in n)
          if (i = n[x], n.hasOwnProperty(x) && i != null && !l.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Qe(e, t, x, null, l, i);
            }
        for (v in l)
          if (i = l[v], u = n[v], l.hasOwnProperty(v) && (i != null || u != null))
            switch (v) {
              case "value":
                i !== u && ($e = !0), w = i;
                break;
              case "defaultValue":
                i !== u && ($e = !0), H = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(s(91));
                break;
              default:
                i !== u && Qe(e, t, v, i, l, u);
            }
        Rd(e, w, H);
        return;
      case "option":
        for (var se in n)
          if (w = n[se], n.hasOwnProperty(se) && w != null && !l.hasOwnProperty(se))
            switch (se) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Qe(
                  e,
                  t,
                  se,
                  null,
                  l,
                  w
                );
            }
        for (T in l)
          if (w = l[T], H = n[T], l.hasOwnProperty(T) && w !== H && (w != null || H != null))
            switch (T) {
              case "selected":
                w !== H && ($e = !0), e.selected = w && typeof w != "function" && typeof w != "symbol";
                break;
              default:
                Qe(
                  e,
                  t,
                  T,
                  w,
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
          w = n[ye], n.hasOwnProperty(ye) && w != null && !l.hasOwnProperty(ye) && Qe(e, t, ye, null, l, w);
        for (j in l)
          if (w = l[j], H = n[j], l.hasOwnProperty(j) && w !== H && (w != null || H != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (w != null)
                  throw Error(s(137, t));
                break;
              default:
                Qe(
                  e,
                  t,
                  j,
                  w,
                  l,
                  H
                );
            }
        return;
      default:
        if (rs(t)) {
          for (var De in n)
            w = n[De], n.hasOwnProperty(De) && w !== void 0 && !l.hasOwnProperty(De) && of(
              e,
              t,
              De,
              void 0,
              l,
              w
            );
          for (q in l)
            w = l[q], H = n[q], !l.hasOwnProperty(q) || w === H || w === void 0 && H === void 0 || of(
              e,
              t,
              q,
              w,
              l,
              H
            );
          return;
        }
    }
    for (var R in n)
      w = n[R], n.hasOwnProperty(R) && w != null && !l.hasOwnProperty(R) && Qe(e, t, R, null, l, w);
    for (P in l)
      w = l[P], H = n[P], !l.hasOwnProperty(P) || w === H || w == null && H == null || Qe(e, t, P, w, l, H);
  }
  function Iv(e) {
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
  function mb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var i = n[l], u = i.transferSize, v = i.initiatorType, x = i.duration;
        if (u && x && Iv(v)) {
          for (v = 0, x = i.responseEnd, l += 1; l < n.length; l++) {
            var T = n[l], j = T.startTime;
            if (j > x) break;
            var q = T.transferSize, P = T.initiatorType;
            q && Iv(P) && (T = T.responseEnd, v += q * (T < x ? 1 : (x - j) / (T - j)));
          }
          if (--l, t += 8 * (u + v) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var rf = null, uf = null;
  function _o(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Vv(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Gv(e, t) {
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
  function Yv(e, t, n, l) {
    return n = _o(
      n
    ).createElement(e), n[At] = l, n[Pt] = t, kt(n, e, t), yt(n), n;
  }
  function sf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var cf = null;
  function gb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === cf ? !1 : (cf = e, !0) : (cf = null, !1);
  }
  var ff = typeof setTimeout == "function" ? setTimeout : void 0, vb = typeof clearTimeout == "function" ? clearTimeout : void 0, Xv = typeof Promise == "function" ? Promise : void 0, Qv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ff, hb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Xv < "u" ? function(e) {
    return Xv.resolve(null).then(e).catch(pb);
  } : ff;
  function pb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Qa(e) {
    return e === "head";
  }
  function Kv(e, t) {
    var n = t, l = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8)
        if (n = i.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(i), Ni(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          bf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, bf(n);
          for (var u = n.firstChild; u; ) {
            var v = u.nextSibling, x = u.nodeName;
            u[Bi] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = v;
          }
        } else
          n === "body" && bf(e.ownerDocument.body);
      n = i;
    } while (n);
    Ni(t);
  }
  function Pv(e, t) {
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
  function Zv(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var i = l = 0; i < t.length; i++) {
          var u = t[i];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Fv(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function yb(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function df(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return yb(t, n, e);
  }
  function bb(e) {
    return e.documentElement.clientHeight;
  }
  function xb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Sb(e, t, n, l, i, u, v, x, T) {
    var j = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var q = j.startViewTransition({
        update: function() {
          var w = j.defaultView, H = w.navigation && w.navigation.transition, se = j.fonts.status;
          l();
          var ye = [];
          if (se === "loaded" && (bb(j), j.fonts.status === "loading" && ye.push(j.fonts.ready)), se = ye.length, e !== null)
            for (var De = e.suspenseyImages, R = 0, N = 0; N < De.length; N++) {
              var U = De[N];
              if (!U.complete) {
                var K = U.getBoundingClientRect();
                if (0 < K.bottom && 0 < K.right && K.top < w.innerHeight && K.left < w.innerWidth) {
                  if (R += yh(U), R > gu) {
                    ye.length = se;
                    break;
                  }
                  U = new Promise(
                    xb.bind(U)
                  ), ye.push(U);
                }
              }
            }
          if (0 < ye.length)
            return w = Promise.race([
              Promise.all(ye),
              new Promise(function(ve) {
                return setTimeout(ve, 500);
              })
            ]).then(i, i), (H ? Promise.allSettled([H.finished, w]) : w).then(u, u);
          if (i(), H)
            return H.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      j.__reactViewTransition = q;
      var P = [];
      return q.ready.then(
        function() {
          for (var w = j.documentElement.getAnimations({
            subtree: !0
          }), H = 0; H < w.length; H++) {
            var se = w[H], ye = se.effect, De = ye.pseudoElement;
            if (De != null && De.startsWith("::view-transition")) {
              P.push(se), se = ye.getKeyframes();
              for (var R = De = void 0, N = !0, U = 0; U < se.length; U++) {
                var K = se[U], ve = K.width;
                if (De === void 0) De = ve;
                else if (De !== ve) {
                  N = !1;
                  break;
                }
                if (ve = K.height, R === void 0) R = ve;
                else if (R !== ve) {
                  N = !1;
                  break;
                }
                delete K.width, delete K.height, K.transform === "none" && delete K.transform;
              }
              N && De !== void 0 && R !== void 0 && (ye.setKeyframes(se), N = getComputedStyle(
                ye.target,
                ye.pseudoElement
              ), N.width !== De || N.height !== R) && (N = se[0], N.width = De, N.height = R, N = se[se.length - 1], N.width = De, N.height = R, ye.setKeyframes(se));
            }
          }
          v();
        },
        function(w) {
          j.__reactViewTransition === q && (j.__reactViewTransition = null);
          try {
            if (typeof w == "object" && w !== null)
              switch (w.name) {
                case "InvalidStateError":
                  (w.message === "View transition was skipped because document visibility state is hidden." || w.message === "Skipping view transition because document visibility state has become hidden." || w.message === "Skipping view transition because viewport size changed." || w.message === "Transition was aborted because of invalid state") && (w = null);
              }
            w !== null && T(w);
          } finally {
            l(), i(), v();
          }
        }
      ), q.finished.finally(function() {
        for (var w = 0; w < P.length; w++)
          P[w].cancel();
        j.__reactViewTransition === q && (j.__reactViewTransition = null), x();
      }), q;
    } catch {
      return l(), i(), v(), null;
    }
  }
  function Al(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Al.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : V({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Al.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), l = [], i = 0; i < n.length; i++) {
      var u = n[i].effect;
      u !== null && u.target === e && u.pseudoElement === t && l.push(n[i]);
    }
    return l;
  }, Al.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Jv(e) {
    return {
      name: e,
      group: new Al("group", e),
      imagePair: new Al("image-pair", e),
      old: new Al("old", e),
      new: new Al("new", e)
    };
  }
  function fn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  fn.prototype.addEventListener = function(e, t, n) {
    var l = null, i = null;
    if (!(n != null && typeof n != "boolean" && (l = n.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (eh(u, e, t, n) === -1) {
        var v = this, x = t;
        n != null && typeof n != "boolean" && n.once === !0 && (x = function(T) {
          v.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, T) : t.handleEvent(T);
        }), l !== null && (i = v.removeEventListener.bind(
          v,
          e,
          t,
          n
        ), l.addEventListener("abort", i, { once: !0 }), i = l.removeEventListener.bind(l, "abort", i)), l = Ei(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: x,
          cleanup: i
        }), y(
          this._fragmentFiber.child,
          !1,
          Eb,
          e,
          x,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Eb(e, t, n, l) {
    return z(e).addEventListener(
      t,
      n,
      l
    ), !1;
  }
  fn.prototype.removeEventListener = function(e, t, n) {
    var l = this._eventListeners;
    if (l !== null && (t = eh(
      l,
      e,
      t,
      n
    ), t !== -1)) {
      var i = l[t];
      n = i.attachedListener;
      var u = i.cleanup;
      i = Ei(i.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        _b,
        e,
        n,
        i
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function _b(e, t, n, l) {
    return z(e).removeEventListener(
      t,
      n,
      l
    ), !1;
  }
  function Ei(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Wv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function eh(e, t, n, l) {
    if (e.length === 0) return -1;
    l = Wv(l);
    for (var i = 0; i < e.length; i++) {
      var u = e[i];
      if (u.type === t && u.listener === n && Wv(u.optionsOrUseCapture) === l)
        return i;
    }
    return -1;
  }
  fn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = z(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var i = 0; i < n.length; i++) {
          var u = n[i];
          l.addEventListener(
            u.type,
            u.attachedListener,
            Ei(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), n)
        for (i = 0; i < n.length; i++)
          u = n[i], l.removeEventListener(
            u.type,
            u.attachedListener,
            Ei(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, fn.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      th,
      e,
      void 0,
      void 0
    );
  };
  function th(e, t) {
    return e.tag === 6 ? !1 : (e = z(e), zb(e, t));
  }
  fn.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      mf,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !th(t[n], e); n--) ;
  };
  function mf(e, t) {
    return t.push(e), !1;
  }
  fn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = z(e), e = _o(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      Cb,
      e,
      void 0,
      void 0
    ));
  };
  function Cb(e, t) {
    return e.tag === 6 ? !1 : (e = z(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  fn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Ab,
      e,
      void 0,
      void 0
    );
  };
  function Ab(e, t) {
    return e.tag === 6 || (e = z(e), t.observe(e)), !1;
  }
  fn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        Tb,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < kn.length; n++) {
        var l = kn[n];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : kn[t++] = l;
      }
      kn.length = t;
    }
  };
  function Tb(e, t) {
    return e.tag === 6 || (e = z(e), t.unobserve(e)), !1;
  }
  var kn = [], gf = !1;
  function Mb(e, t, n) {
    kn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), gf || (gf = !0, Ub(function() {
      gf = !1;
      var l = kn;
      kn = [];
      for (var i = 0; i < l.length; i++) {
        var u = l[i];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  fn.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      Nb,
      e,
      void 0,
      void 0
    ), e;
  };
  function Nb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = z(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  fn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : z(t).getRootNode(e);
  }, fn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    y(
      this._fragmentFiber.child,
      !1,
      mf,
      n,
      void 0,
      void 0
    );
    var l = z(t);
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
      var i = l = n.compareDocumentPosition(e);
      return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = M(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = z(n).compareDocumentPosition(
        e
      ), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = z(n[0]), i = z(n[n.length - 1]);
    var u = S(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var v = t.compareDocumentPosition(e), x = i.compareDocumentPosition(e), T = v & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = l && u && v & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && i === e || T || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : v, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Db(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Db(e, t, n, l, i) {
    var u = ll(i);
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
        return u = i.ownerDocument, i === u || i === u.documentElement || i === u.body;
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === n) && (t = Q(
      n,
      u,
      B
    ), t === null ? t = !1 : (y(
      t,
      !0,
      E,
      u,
      n
    ), u = J, J = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = Q(
      l,
      u,
      B
    ), t === null ? t = !1 : (y(
      t,
      !0,
      $,
      u,
      l
    ), u = J, C = J = null, t = u !== null)), t) : !1;
  }
  function nh(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  fn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(s(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      mf,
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
        e = z(l), nh(e, n);
        return;
      }
      if (l = z(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          n = "host" in l ? l.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = n ? t.length - 1 : 0; l !== (n ? -1 : t.length); ) {
      var i = t[l];
      i.tag === 6 ? (i = z(i), nh(i, n)) : z(i).scrollIntoView(e), l += n ? -1 : 1;
    }
  };
  function kb(e, t) {
    return e = z(e), ah(e, t), !1;
  }
  function ah(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function lh(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var i = n[l];
        e.addEventListener(
          i.type,
          i.attachedListener,
          Ei(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var v = 0, x = 0; x < kn.length; x++) {
        var T = kn[x];
        (T.fragmentInstance !== t || T.observer !== u || T.instance !== e) && (kn[v++] = T);
      }
      kn.length = v, u.observe(e);
    }), ah(e, t));
  }
  function Ob(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var i = n[l];
        e.removeEventListener(
          i.type,
          i.attachedListener,
          Ei(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? Mb(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function vf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          vf(n), nr(n);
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
  function wb(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var i = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Bi])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = xn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Rb(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = xn(e.nextSibling), e === null)) return null;
    return e;
  }
  function ih(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = xn(e.nextSibling), e === null)) return null;
    return e;
  }
  function hf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function pf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function jb(e, t) {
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
  function xn(e) {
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
  var yf = null;
  function oh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return xn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function rh(e) {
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
  function zb(e, t) {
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
  function Ub(e) {
    Qv(function() {
      Qv(function(t) {
        return e(t);
      });
    });
  }
  function uh(e, t, n) {
    switch (t = _o(n), e) {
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
  function sh(e, t, n) {
    for (var l in n) {
      var i = n[l];
      n.hasOwnProperty(l) && i != null && Qe(e, t, l, null, fb, i);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Bn && (e.onclick = null), nr(e);
  }
  function bf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    nr(e);
  }
  var Sn = /* @__PURE__ */ new Map(), ch = /* @__PURE__ */ new Set();
  function Co(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var ha = te.d;
  te.d = {
    f: Lb,
    r: $b,
    D: Hb,
    C: Bb,
    L: qb,
    m: Ib,
    X: Gb,
    S: Vb,
    M: Yb
  };
  function Lb() {
    var e = ha.f(), t = iu();
    return e || t;
  }
  function $b(e) {
    var t = ql(e);
    t !== null && t.tag === 5 && t.type === "form" ? dg(t) : ha.r(e);
  }
  var _i = typeof document > "u" ? null : document;
  function fh(e, t, n) {
    var l = _i;
    if (l && typeof t == "string" && t) {
      var i = mn(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof n == "string" && (i += '[crossorigin="' + n + '"]'), ch.has(i) || (ch.add(i), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(i) === null && (t = l.createElement("link"), kt(t, "link", e), yt(t), l.head.appendChild(t)));
    }
  }
  function Hb(e) {
    ha.D(e), fh("dns-prefetch", e, null);
  }
  function Bb(e, t) {
    ha.C(e, t), fh("preconnect", e, t);
  }
  function qb(e, t, n) {
    ha.L(e, t, n);
    var l = _i;
    if (l && e && t) {
      var i = 'link[rel="preload"][as="' + mn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + mn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (i += '[imagesizes="' + mn(
        n.imageSizes
      ) + '"]')) : i += '[href="' + mn(e) + '"]';
      var u = i;
      switch (t) {
        case "style":
          u = Ci(e);
          break;
        case "script":
          u = Ai(e);
      }
      if (!(Sn.has(u) || (e = V(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Sn.set(u, e), l.querySelector(i) !== null || t === "style" && l.querySelector(Ao(u)) || t === "script" && l.querySelector(To(u))))) {
        var v = l.createElement("link");
        kt(v, "link", e), t === "style" && (v[tr] = !0, v.onload = v.onerror = function() {
          Cd(v);
        }), yt(v), l.head.appendChild(v);
      }
    }
  }
  function Ib(e, t) {
    ha.m(e, t);
    var n = _i;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + mn(l) + '"][href="' + mn(e) + '"]', u = i;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ai(e);
      }
      if (!Sn.has(u) && (e = V({ rel: "modulepreload", href: e }, t), Sn.set(u, e), n.querySelector(i) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(To(u)))
              return;
        }
        l = n.createElement("link"), kt(l, "link", e), yt(l), n.head.appendChild(l);
      }
    }
  }
  function Vb(e, t, n) {
    ha.S(e, t, n);
    var l = _i;
    if (l && e) {
      var i = Il(l).hoistableStyles, u = Ci(e);
      t = t || "default";
      var v = i.get(u);
      if (!v) {
        var x = { loading: 0, preload: null };
        if (v = l.querySelector(
          Ao(u)
        ))
          x.loading = 5;
        else {
          e = V(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Sn.get(u)) && xf(e, n);
          var T = v = l.createElement("link");
          yt(T), kt(T, "link", e), T._p = new Promise(function(j, q) {
            T.onload = j, T.onerror = q;
          }), T.addEventListener("load", function() {
            x.loading |= 1;
          }), T.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, du(v, t, l);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: x
        }, i.set(u, v);
      }
    }
  }
  function Gb(e, t) {
    ha.X(e, t);
    var n = _i;
    if (n && e) {
      var l = Il(n).hoistableScripts, i = Ai(e), u = l.get(i);
      u || (u = n.querySelector(To(i)), u || (e = V({ src: e, async: !0 }, t), (t = Sn.get(i)) && Sf(e, t), u = n.createElement("script"), yt(u), kt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(i, u));
    }
  }
  function Yb(e, t) {
    ha.M(e, t);
    var n = _i;
    if (n && e) {
      var l = Il(n).hoistableScripts, i = Ai(e), u = l.get(i);
      u || (u = n.querySelector(To(i)), u || (e = V({ src: e, async: !0, type: "module" }, t), (t = Sn.get(i)) && Sf(e, t), u = n.createElement("script"), yt(u), kt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(i, u));
    }
  }
  function dh(e, t, n, l) {
    var i = (i = _t.current) ? Co(i) : null;
    if (!i) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Ci(n.href), t = Il(
          i
        ).hoistableStyles, l = t.get(n), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Ci(n.href);
          var u = Il(
            i
          ).hoistableStyles, v = u.get(e);
          if (v || (i = i.ownerDocument || i, v = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, v), (u = i.querySelector(
            Ao(e)
          )) ? u._p || (v.instance = u, v.state.loading = 5) : (u = Sn.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Sn.set(e, u)), Xb(
            i,
            e,
            u,
            v.state
          ))), t && l === null)
            throw Error(s(528, ""));
          return v;
        }
        if (t && l !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Ai(n), t = Il(
          i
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
  function Ci(e) {
    return 'href="' + mn(e) + '"';
  }
  function Ao(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function mh(e) {
    return V({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Xb(e, t, n, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[tr] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[tr] = !0, t.onload = t.onerror = Cd.bind(null, t), kt(t, "link", n), yt(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Ai(e) {
    return '[src="' + mn(e) + '"]';
  }
  function To(e) {
    return "script[async]" + e;
  }
  function gh(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + mn(n.href) + '"]'
          );
          if (l)
            return t.instance = l, yt(l), l;
          var i = V({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), yt(l), kt(l, "style", i), du(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          i = Ci(n.href);
          var u = e.querySelector(
            Ao(i)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, yt(u), u;
          l = mh(n), (i = Sn.get(i)) && xf(l, i), u = (e.ownerDocument || e).createElement("link"), yt(u);
          var v = u;
          return v._p = new Promise(function(x, T) {
            v.onload = x, v.onerror = T;
          }), kt(u, "link", l), t.state.loading |= 4, du(u, n.precedence, e), t.instance = u;
        case "script":
          return u = Ai(n.src), (i = e.querySelector(
            To(u)
          )) ? (t.instance = i, yt(i), i) : (l = n, (i = Sn.get(u)) && (l = V({}, n), Sf(l, i)), e = e.ownerDocument || e, i = e.createElement("script"), yt(i), kt(i, "link", l), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, du(l, n.precedence, e));
    return t.instance;
  }
  function du(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = l.length ? l[l.length - 1] : null, u = i, v = 0; v < l.length; v++) {
      var x = l[v];
      if (x.dataset.precedence === t) u = x;
      else if (u !== i) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function xf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Sf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var mu = null;
  function vh(e, t, n) {
    if (mu === null) {
      var l = /* @__PURE__ */ new Map(), i = mu = /* @__PURE__ */ new Map();
      i.set(n, l);
    } else
      i = mu, l = i.get(n), l || (l = /* @__PURE__ */ new Map(), i.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
      var u = n[i];
      if (!(u[Bi] || u[At] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var v = u.getAttribute(t) || "";
        v = e + v;
        var x = l.get(v);
        x ? x.push(u) : l.set(v, [u]);
      }
    }
    return l;
  }
  function Ef(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Qb(e, t, n) {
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
  function hh(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function ph(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function yh(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function bh(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += yh(t), e.suspenseyImages.push(t)), e = Zb.bind(e), t.decode().then(e, e));
  }
  function Kb(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var i = Ci(l.href), u = t.querySelector(
          Ao(i)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Mo.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, yt(u);
          return;
        }
        u = t.ownerDocument || t, l = mh(l), (i = Sn.get(i)) && xf(l, i), u = u.createElement("link"), yt(u);
        var v = u;
        v._p = new Promise(function(x, T) {
          v.onload = x, v.onerror = T;
        }), kt(u, "link", l), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Mo.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var gu = 0;
  function Pb(e, t) {
    return e.stylesheets && e.count === 0 && hu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && hu(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && gu === 0 && (gu = 62500 * mb());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && hu(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > gu ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(i);
      };
    } : null;
  }
  function xh(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) hu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Mo() {
    this.count--, xh(this);
  }
  function Zb() {
    this.imgCount--, xh(this);
  }
  var vu = null;
  function hu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, vu = /* @__PURE__ */ new Map(), t.forEach(Fb, e), vu = null, Mo.call(e));
  }
  function Fb(e, t) {
    if (!(t.state.loading & 4)) {
      var n = vu.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), vu.set(e, n);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < i.length; u++) {
          var v = i[u];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (n.set(v.dataset.precedence, v), l = v);
        }
        l && n.set(null, l);
      }
      i = t.instance, v = i.getAttribute("data-precedence"), u = n.get(v) || l, u === l && n.set(null, i), n.set(v, i), this.count++, l = Mo.bind(this), i.addEventListener("load", l), i.addEventListener("error", l), u ? u.parentNode.insertBefore(i, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ti = {
    $$typeof: fe,
    Provider: null,
    Consumer: null,
    _currentValue: Te,
    _currentValue2: Te,
    _threadCount: 0
  };
  function Jb(e, t, n, l, i, u, v, x, T) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Hl(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Hl(0), this.hiddenUpdates = Hl(null), this.identifierPrefix = l, this.onUncaughtError = i, this.onCaughtError = u, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Sh(e, t, n, l, i, u, v, x, T, j, q, P) {
    return e = new Jb(
      e,
      t,
      n,
      v,
      T,
      j,
      q,
      P,
      x
    ), t = 1, u === !0 && (t |= 24), u = Zt(3, null, null, t), e.current = u, u.stateNode = e, t = Us(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, Bs(u), e;
  }
  function Eh(e) {
    return e ? (e = Jl, e) : Jl;
  }
  function _h(e, t, n, l, i, u) {
    i = Eh(i), l.context === null ? l.context = i : l.pendingContext = i, l = za(t), l.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = Ua(e, l, t), n !== null && (en(n, e, t), ao(n, e, t));
  }
  function Ch(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function _f(e, t) {
    Ch(e, t), (e = e.alternate) && Ch(e, t);
  }
  function Ah(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ul(e, 67108864);
      t !== null && en(t, e, 67108864), _f(e, 67108864);
    }
  }
  function Th(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = cn();
      t = ns(t);
      var n = ul(e, t);
      n !== null && en(n, e, t), _f(e, t);
    }
  }
  var Mi = !0;
  function Wb(e, t, n, l) {
    var i = ae.T;
    ae.T = null;
    var u = te.p;
    try {
      te.p = 2, Cf(e, t, n, l);
    } finally {
      te.p = u, ae.T = i;
    }
  }
  function ex(e, t, n, l) {
    var i = ae.T;
    ae.T = null;
    var u = te.p;
    try {
      te.p = 8, Cf(e, t, n, l);
    } finally {
      te.p = u, ae.T = i;
    }
  }
  function Cf(e, t, n, l) {
    if (Mi) {
      var i = Af(l);
      if (i === null)
        lf(
          e,
          t,
          l,
          pu,
          n
        ), Nh(e, l);
      else if (nx(
        i,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (Nh(e, l), t & 4 && -1 < tx.indexOf(e)) {
        for (; i !== null; ) {
          var u = ql(i);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var v = ta(u.pendingLanes);
                  if (v !== 0) {
                    var x = u;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; v; ) {
                      var T = 1 << 31 - Ve(v);
                      x.entanglements[1] |= T, v &= ~T;
                    }
                    Zn(u), (Be & 6) === 0 && (nu = Ut() + 500, xo(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = ul(u, 2), x !== null && en(x, u, 2), iu(), _f(u, 2);
            }
          if (u = Af(l), u === null && lf(
            e,
            t,
            l,
            pu,
            n
          ), u === i) break;
          i = u;
        }
        i !== null && l.stopPropagation();
      } else
        lf(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function Af(e) {
    return e = ss(e), Tf(e);
  }
  var pu = null;
  function Tf(e) {
    if (pu = null, e = ll(e), e !== null) {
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
    return pu = e, null;
  }
  function Mh(e) {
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
        switch (er()) {
          case Ht:
            return 2;
          case Ul:
            return 8;
          case $i:
          case yd:
            return 32;
          case Hi:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Mf = !1, Ka = null, Pa = null, Za = null, No = /* @__PURE__ */ new Map(), Do = /* @__PURE__ */ new Map(), Fa = [], tx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Nh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ka = null;
        break;
      case "dragenter":
      case "dragleave":
        Pa = null;
        break;
      case "mouseover":
      case "mouseout":
        Za = null;
        break;
      case "pointerover":
      case "pointerout":
        No.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Do.delete(t.pointerId);
    }
  }
  function ko(e, t, n, l, i, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [i]
    }, t !== null && (t = ql(t), t !== null && Ah(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function nx(e, t, n, l, i) {
    switch (t) {
      case "focusin":
        return Ka = ko(
          Ka,
          e,
          t,
          n,
          l,
          i
        ), !0;
      case "dragenter":
        return Pa = ko(
          Pa,
          e,
          t,
          n,
          l,
          i
        ), !0;
      case "mouseover":
        return Za = ko(
          Za,
          e,
          t,
          n,
          l,
          i
        ), !0;
      case "pointerover":
        var u = i.pointerId;
        return No.set(
          u,
          ko(
            No.get(u) || null,
            e,
            t,
            n,
            l,
            i
          )
        ), !0;
      case "gotpointercapture":
        return u = i.pointerId, Do.set(
          u,
          ko(
            Do.get(u) || null,
            e,
            t,
            n,
            l,
            i
          )
        ), !0;
    }
    return !1;
  }
  function Dh(e) {
    var t = ll(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, Sd(e.priority, function() {
              Th(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Sd(e.priority, function() {
              Th(n);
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
  function yu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Af(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        us = l, n.target.dispatchEvent(l), us = null;
      } else
        return t = ql(n), t !== null && Ah(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function kh(e, t, n) {
    yu(e) && n.delete(t);
  }
  function ax() {
    Mf = !1, Ka !== null && yu(Ka) && (Ka = null), Pa !== null && yu(Pa) && (Pa = null), Za !== null && yu(Za) && (Za = null), No.forEach(kh), Do.forEach(kh);
  }
  function bu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Mf || (Mf = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      ax
    )));
  }
  var xu = null;
  function Oh(e) {
    xu !== e && (xu = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        xu === e && (xu = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], i = e[t + 2];
          if (typeof l != "function") {
            if (Tf(l || n) === null)
              continue;
            break;
          }
          var u = ql(n);
          u !== null && (e.splice(t, 3), t -= 3, rc(
            u,
            {
              pending: !0,
              data: i,
              method: n.method,
              action: l
            },
            l,
            i
          ));
        }
      }
    ));
  }
  function Ni(e) {
    function t(T) {
      return bu(T, e);
    }
    Ka !== null && bu(Ka, e), Pa !== null && bu(Pa, e), Za !== null && bu(Za, e), No.forEach(t), Do.forEach(t);
    for (var n = 0; n < Fa.length; n++) {
      var l = Fa[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Fa.length && (n = Fa[0], n.blockedOn === null); )
      Dh(n), n.blockedOn === null && Fa.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var i = n[l], u = n[l + 1], v = i[Pt] || null;
        if (typeof u == "function")
          v || Oh(n);
        else if (v) {
          var x = null;
          if (u && u.hasAttribute("formAction")) {
            if (i = u, v = u[Pt] || null)
              x = v.formAction;
            else if (Tf(i) !== null) continue;
          } else x = v.action;
          typeof x == "function" ? n[l + 1] = x : (n.splice(l, 3), l -= 3), Oh(n);
        }
      }
  }
  function wh() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(v) {
            return i = v;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      i !== null && (i(), i = null), l || setTimeout(n, 20);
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
      var l = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
      };
    }
  }
  function Nf(e) {
    this._internalRoot = e;
  }
  Su.prototype.render = Nf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var n = t.current, l = cn();
    _h(n, l, e, t, null, null);
  }, Su.prototype.unmount = Nf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      _h(e.current, 2, null, e, null, null), iu(), t[Bl] = null;
    }
  };
  function Su(e) {
    this._internalRoot = e;
  }
  Su.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = xd();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Fa.length && t !== 0 && t < Fa[n].priority; n++) ;
      Fa.splice(n, 0, e), n === 0 && Dh(e);
    }
  };
  var Rh = r.version;
  if (Rh !== "19.3.1")
    throw Error(
      s(
        527,
        Rh,
        "19.3.1"
      )
    );
  te.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = p(t), e = e !== null ? h(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var lx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ae,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Eu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Eu.isDisabled && Eu.supportsFiber)
      try {
        ne = Eu.inject(
          lx
        ), xe = Eu;
      } catch {
      }
  }
  return Uo.createRoot = function(e, t) {
    if (!c(e)) throw Error(s(299));
    var n = !1, l = "", i = Eg, u = _g, v = Cg;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (v = t.onRecoverableError)), t = Sh(
      e,
      1,
      !1,
      null,
      null,
      n,
      l,
      null,
      i,
      u,
      v,
      wh
    ), e[Bl] = t.current, af(e), new Nf(t);
  }, Uo.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(s(299));
    var l = !1, i = "", u = Eg, v = _g, x = Cg, T = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (v = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError), n.formState !== void 0 && (T = n.formState)), t = Sh(
      e,
      1,
      !0,
      t,
      n ?? null,
      l,
      i,
      T,
      u,
      v,
      x,
      wh
    ), t.context = Eh(null), n = t.current, l = cn(), l = ns(l), i = za(l), i.callback = null, Ua(n, i, l), n = l, t.current.lanes = n, Aa(t, n), Zn(t), e[Bl] = t.current, af(e), new Su(t);
  }, Uo.version = "19.3.1", Uo;
}
var gp;
function I_() {
  if (gp) return $f.exports;
  gp = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (r) {
        console.error(r);
      }
  }
  return a(), $f.exports = q_(), $f.exports;
}
var V_ = I_();
const G_ = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}[data-mvu-theme=hd2d]{--mvu-bg: #050d08;--mvu-surface: #08150d;--mvu-surface-2: #0c1d13;--mvu-border: rgba(0, 255, 102, .32);--mvu-text: #f4fce8;--mvu-muted: #9ec4ac;--mvu-accent: #00ff66;--mvu-accent-text: #041208;--mvu-ok: #00ff66;--mvu-warn: #ffcc00;--mvu-err: #ff2e55;--mvu-gold: #ffcc00;--mvu-gold-hi: #ffe97d;--mvu-cyan: #38f2ff;--mvu-inset: #030805}[data-mvu-theme=cyber]{--mvu-bg: #050814;--mvu-surface: #0a1024;--mvu-surface-2: #0f1833;--mvu-border: rgba(56, 242, 255, .34);--mvu-text: #eef6ff;--mvu-muted: #94a3b8;--mvu-accent: #38f2ff;--mvu-accent-text: #050814;--mvu-ok: #38f2ff;--mvu-warn: #f472b6;--mvu-err: #fb7185;--mvu-gold: #f472b6;--mvu-gold-hi: #fbcfe8;--mvu-cyan: #60a5fa;--mvu-inset: #03050c}[data-mvu-theme=parchment]{--mvu-bg: #14100b;--mvu-surface: #1c160f;--mvu-surface-2: #241c13;--mvu-border: rgba(217, 119, 6, .38);--mvu-text: #f5efe6;--mvu-muted: #c2b29f;--mvu-accent: #d97706;--mvu-accent-text: #14100b;--mvu-ok: #d97706;--mvu-warn: #eab308;--mvu-err: #ef4444;--mvu-gold: #eab308;--mvu-gold-hi: #fef08a;--mvu-cyan: #38bdf8;--mvu-inset: #0d0a07}.mvu-touch-btn{min-width:44px;min-height:44px;padding:0 12px;touch-action:manipulation}.mvu-btn-compact{padding:0 10px;font-size:12px}.mvu-btn-warn{background:#f0b90b29;border-color:var(--mvu-warn);color:var(--mvu-gold-hi, #fde18c)}.mvu-btn:disabled{opacity:.48;cursor:not-allowed}.mvu-drawer-tabs{display:flex;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg)}.mvu-drawer-tab{flex:1 1 0;min-height:44px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--mvu-muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 4px;touch-action:manipulation}.mvu-drawer-tab-active{color:var(--mvu-text);border-bottom-color:var(--mvu-accent);background:var(--mvu-surface)}.mvu-dpanel-stack{display:flex;flex-direction:column;gap:10px}.mvu-dpanel{border:1px solid var(--mvu-border);border-radius:10px;background:var(--mvu-bg);overflow:hidden}.mvu-dpanel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--mvu-surface-2);border-bottom:1px solid var(--mvu-border)}.mvu-dpanel-titles{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-title{margin:0;font-size:13px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-subtitle{margin:0;font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-feedback{margin:8px 10px 0;padding:6px 8px;border-radius:6px;border:1px solid var(--mvu-err);font-size:12px}.mvu-dpanel-body{padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-dpanel-section{display:flex;flex-direction:column;gap:8px}.mvu-dpanel-sec-title{font-size:11px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-dpanel-stat{display:flex;flex-direction:column;gap:4px}.mvu-dpanel-row,.mvu-dpanel-kv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.mvu-dpanel-label{color:var(--mvu-muted);font-weight:600}.mvu-dpanel-value{color:var(--mvu-text);font-weight:700}.mvu-dpanel-track{height:7px;border-radius:4px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);overflow:hidden}.mvu-dpanel-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-dpanel-fill-primary{background:var(--mvu-accent)}.mvu-dpanel-fill-warn{background:var(--mvu-warn)}.mvu-dpanel-fill-danger{background:var(--mvu-err)}.mvu-dpanel-tags,.mvu-dpanel-list{display:flex;flex-direction:column;gap:6px}.mvu-dpanel-tag-row,.mvu-dpanel-actions{display:flex;flex-wrap:wrap;gap:6px}.mvu-dpanel-action-wrap{display:inline-flex;align-items:center;gap:4px}.mvu-dpanel-text{margin:0;font-size:12px;line-height:18px;color:var(--mvu-text)}.mvu-dpanel-list-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--mvu-surface);border:1px solid var(--mvu-border)}.mvu-dpanel-list-info{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-item-name{font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-item-detail{font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-divider{border:none;border-top:1px dashed var(--mvu-border);margin:2px 0}.mvu-switch-label{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:12px;font-weight:600;cursor:pointer}.mvu-realm-list{display:flex;flex-direction:column;gap:6px}.mvu-realm-btn{display:flex;align-items:center;justify-content:space-between;width:100%}.mvu-realm-create{display:flex;gap:6px;align-items:center}.mvu-text-input{flex:1 1 auto;min-width:0;min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:13px}.mvu-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mvu-theme-btn{display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;width:100%}.mvu-theme-swatch{width:12px;height:12px;border-radius:3px;border:2px solid transparent;flex-shrink:0}.mvu-stage-cviews{padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-cview-host{border:1px solid var(--mvu-border);border-radius:8px;background:var(--mvu-surface);overflow:hidden}.mvu-cview-error{padding:8px 10px;font-size:12px;color:var(--mvu-err);background:#f6465d1f}.mvu-staged-bar{padding:6px 10px;border-top:1px solid var(--mvu-warn);background:var(--mvu-surface-2);display:flex;flex-direction:column;gap:6px}.mvu-staged-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-staged-summary-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 4px;border:none;background:transparent;color:var(--mvu-text);display:flex;align-items:center;gap:6px;cursor:pointer;text-align:left;font-family:inherit;font-size:12px}.mvu-staged-summary-text{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-staged-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.mvu-staged-item{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mvu-text)}.mvu-staged-item-text{min-width:0;word-break:break-word}.mvu-rich-msg{display:flex;flex-direction:column;gap:8px}.mvu-tag-frame{padding:2px;border-radius:6px;background:linear-gradient(135deg,var(--mvu-accent) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,var(--mvu-inset, var(--mvu-bg)) 100%)}.mvu-tag-frame-war{background:linear-gradient(135deg,var(--mvu-err) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,#3a0812 100%)}.mvu-tag-shell{background:var(--mvu-bg);border-radius:4px;overflow:hidden}.mvu-tag-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:var(--mvu-surface);border-bottom:1px dashed var(--mvu-border)}.mvu-tag-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-tag-gem{width:6px;height:6px;background:var(--mvu-accent);transform:rotate(45deg);flex-shrink:0}.mvu-tag-frame-war .mvu-tag-gem{background:var(--mvu-err)}.mvu-tag-body{padding:8px 10px;display:flex;flex-direction:column;gap:6px}.mvu-tag-check-group{display:flex;flex-direction:column;gap:4px}.mvu-tag-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mvu-tag-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:4px;background:var(--mvu-inset, var(--mvu-surface-2));border:1px solid var(--mvu-border);font-size:11px;font-weight:700;color:var(--mvu-muted);white-space:nowrap}.mvu-tag-pill-accent{border-color:var(--mvu-accent);color:var(--mvu-accent)}.mvu-tag-pill-gold{border-color:var(--mvu-gold, var(--mvu-warn));color:var(--mvu-gold-hi, var(--mvu-warn))}.mvu-tag-pill-crimson{border-color:var(--mvu-err);color:#ff859d}.mvu-tag-pill-cyan{border-color:var(--mvu-cyan, #38f2ff);color:var(--mvu-cyan, #38f2ff)}.mvu-tag-row{padding:6px 8px;background:var(--mvu-surface-2);border-left:3px solid var(--mvu-accent);display:flex;flex-direction:column;gap:3px}.mvu-tag-row-foe{border-left-color:var(--mvu-err)}.mvu-tag-row-gold{border-left-color:var(--mvu-gold, var(--mvu-warn))}.mvu-tag-row-muted{border-left-color:var(--mvu-muted);opacity:.88}.mvu-tag-row-top{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-tag-sub{font-size:11px;line-height:16px;color:var(--mvu-muted);word-break:break-word}.mvu-tag-track{height:6px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow:hidden;margin-top:2px}.mvu-tag-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-tag-fill-mid{background:var(--mvu-warn)}.mvu-tag-fill-foe{background:var(--mvu-err)}.mvu-tag-folded{width:100%;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--mvu-surface);border:1px dashed var(--mvu-border);border-radius:6px;color:var(--mvu-muted);font-family:inherit;font-size:12px;cursor:pointer;touch-action:manipulation}.mvu-time-slate{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);font-size:12px;font-weight:700;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-time-atmo-dusk{border-color:#f59e0b}.mvu-time-atmo-night{border-color:var(--mvu-cyan, #38f2ff)}.mvu-time-sep{color:var(--mvu-muted)}.mvu-time-loc{color:var(--mvu-text)}.mvu-director-card{border:1px dashed var(--mvu-border);border-radius:6px;background:var(--mvu-bg);overflow:hidden}.mvu-director-toggle{width:100%;min-height:44px;padding:6px 10px;border:none;background:transparent;color:var(--mvu-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:inherit;font-size:12px;cursor:pointer;text-align:left;touch-action:manipulation}.mvu-director-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}.mvu-director-preview{color:var(--mvu-muted);opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-director-body{padding:8px 10px;border-top:1px dashed var(--mvu-border);display:flex;flex-direction:column;gap:4px}.mvu-director-line{margin:0;font-size:12px;line-height:18px;color:var(--mvu-muted)}.mvu-console-body{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-inline{width:100%;max-width:100%;height:100%;border-left:none;box-shadow:none}";
function Y_(a) {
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
function X_(a) {
  var C;
  const [r, o] = Qt.useState(a.initialExpanded ?? !1), [s, c] = Qt.useState(!1), [f, d] = Qt.useState(qu(a.theme)), m = Qt.useRef(null), g = a.theme ? qu(a.theme) : f, p = (E) => {
    var $;
    d(E), ($ = a.onThemeChange) == null || $.call(a, E);
  }, h = a.messages ?? a.initialMessages ?? [], y = (a.customViews ?? []).filter((E) => E.slot === "stage"), b = (a.customViews ?? []).filter((E) => E.slot === "drawer_tab"), S = a.syncStatus ?? "idle", M = Y_(S), _ = S === "sync_failed" || h.some((E) => E.role === "assistant" && E.status === "sync_failed"), z = (C = [...h].reverse().find((E) => E.role === "assistant" && E.status === "sync_failed")) == null ? void 0 : C.turnUid;
  Qt.useEffect(() => {
    a.registerController({
      setExpanded: (E) => {
        var $;
        o(E), ($ = a.onExpandChange) == null || $.call(a, E);
      },
      clearMarkdownCache: () => {
      }
    });
  }, [a.registerController, a.onExpandChange]), Qt.useEffect(() => {
    if (!r) return;
    const E = window.visualViewport;
    if (!E) return;
    let $ = 0;
    const B = () => {
      $ = 0;
      const V = m.current;
      V && (V.style.height = `${Math.round(E.height)}px`, V.style.top = `${Math.round(E.offsetTop)}px`);
    }, Q = () => {
      $ === 0 && ($ = window.requestAnimationFrame(B));
    };
    return B(), E.addEventListener("resize", Q), E.addEventListener("scroll", Q), () => {
      E.removeEventListener("resize", Q), E.removeEventListener("scroll", Q), $ !== 0 && window.cancelAnimationFrame($);
    };
  }, [r]);
  const J = (E) => {
    var $;
    o(E), ($ = a.onExpandChange) == null || $.call(a, E);
  };
  if (!r) {
    const E = S === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : S === "stale" || S === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ O.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "data-mvu-theme": g,
        "aria-label": "Open MVU Core Studio",
        onClick: () => J(!0),
        children: [
          /* @__PURE__ */ O.jsx("span", { className: E }),
          /* @__PURE__ */ O.jsx("span", { children: "MVU" })
        ]
      }
    );
  }
  return /* @__PURE__ */ O.jsxs(
    "div",
    {
      ref: m,
      className: "mvu-overlay",
      "data-mvu-overlay": "true",
      "data-mvu-theme": g,
      children: [
        /* @__PURE__ */ O.jsxs("header", { className: "mvu-header", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "mvu-title-group", children: [
            /* @__PURE__ */ O.jsxs("div", { className: "mvu-title-row", children: [
              /* @__PURE__ */ O.jsx("h1", { className: "mvu-title", children: "MVU Core Studio · 集合控制台" }),
              /* @__PURE__ */ O.jsx(
                "span",
                {
                  className: `mvu-pill mvu-pill-${M.tone}`,
                  "data-mvu-sync-badge": S,
                  children: M.label
                }
              )
            ] }),
            /* @__PURE__ */ O.jsx("p", { className: "mvu-subtitle", children: a.hostLabel })
          ] }),
          /* @__PURE__ */ O.jsxs("div", { className: "mvu-header-actions", children: [
            _ && a.onRetryFailed ? /* @__PURE__ */ O.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                "data-mvu-retry-badge": "true",
                onClick: () => {
                  var E;
                  return (E = a.onRetryFailed) == null ? void 0 : E.call(a, z);
                },
                children: "重试"
              }
            ) : null,
            /* @__PURE__ */ O.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm",
                "data-mvu-collapse": "true",
                onClick: () => J(!1),
                children: "收起控制台"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ O.jsx(
          T_,
          {
            summary: a.stageSummary ?? "等待状态初始化…",
            ...a.stageCues ? { cues: a.stageCues } : {},
            ...a.budgetWarning !== void 0 ? { budgetWarning: a.budgetWarning } : {},
            ...a.walNotice !== void 0 ? { walNotice: a.walNotice } : {}
          }
        ),
        y.length > 0 && a.createCustomViewBridge ? /* @__PURE__ */ O.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: y.map((E) => /* @__PURE__ */ O.jsx(
          yy,
          {
            renderer: E,
            bridge: a.createCustomViewBridge(E)
          },
          E.id
        )) }) : null,
        a.stagedDraft ? /* @__PURE__ */ O.jsx(
          A_,
          {
            stagedDraft: a.stagedDraft,
            ...a.onDiscardStagedDraft ? { onDiscard: a.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ O.jsx("div", { className: "mvu-console-body", "data-mvu-console-body": "true", children: /* @__PURE__ */ O.jsx(
          D_,
          {
            open: !0,
            inline: !0,
            onClose: () => J(!1),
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
            onThemeChange: p,
            ...b.length > 0 ? { drawerCustomViews: b } : {},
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
        ) })
      ]
    }
  );
}
function Q_(a, r) {
  const o = document.createElement("div");
  o.id = "mvu-core-studio-shadow-host", o.setAttribute("data-mvu-shadow-host", "true"), a.appendChild(o);
  const s = o.attachShadow({ mode: "open" }), c = document.createElement("style");
  c.textContent = G_, s.appendChild(c);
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
  }, g = { ...r };
  const p = V_.createRoot(f), h = () => {
    p.render(
      /* @__PURE__ */ O.jsx(
        X_,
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
    shadowRoot: s,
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
const K_ = "neutral-card-stage-v1";
function P_(a) {
  const r = a.tags && a.tags.length > 0 ? `[${a.tags.join("/")}]` : `[${a.type}]`, o = a.actors.length > 0 ? a.actors.join(",") : "scene", s = Object.entries(a.deltas).map(([c, f]) => `${c}=${String(f)}`).join(" ");
  return `${r} ${o}${s ? ` (${s})` : ""}`;
}
function by(a = 12) {
  const r = Math.max(1, a);
  let o = null;
  const s = [];
  let c = 0;
  return {
    id: K_,
    name: "Neutral Card Stage (V1)",
    socketVersion: sx,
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
          headline: P_(m)
        });
      s.length > r && s.splice(0, s.length - r);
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
function Z_(a = by()) {
  const r = /* @__PURE__ */ new Map();
  r.set(a.id, a);
  let o = a.id;
  const s = () => r.get(o) ?? a;
  return {
    register(c) {
      r.set(c.id, c);
    },
    setActive(c) {
      return r.has(c) ? (o = c, !0) : !1;
    },
    getActive: s,
    listIds() {
      return [...r.keys()];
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
      for (const f of r.values())
        try {
          (c = f.dispose) == null || c.call(f);
        } catch {
        }
      r.clear();
    }
  };
}
const F_ = {
  subApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1,
  theme: "default"
}, xy = /* @__PURE__ */ new WeakMap();
function vp() {
  if (typeof globalThis.AbortController != "function")
    return Jf();
  const a = new globalThis.AbortController(), r = /* @__PURE__ */ new Map(), o = {
    get aborted() {
      return a.signal.aborted;
    },
    get reason() {
      return a.signal.reason;
    },
    addEventListener(s, c) {
      const f = () => c();
      r.set(c, f), a.signal.addEventListener("abort", f, { once: !0 });
    },
    removeEventListener(s, c) {
      const f = r.get(c);
      f && (a.signal.removeEventListener("abort", f), r.delete(c));
    }
  };
  return xy.set(o, a.signal), {
    signal: o,
    abort(s) {
      a.abort(s);
    }
  };
}
function J_(a) {
  return xy.get(a);
}
function zt(a) {
  return typeof a != "object" || a === null || Array.isArray(a) ? null : Object.prototype.toString.call(a) === "[object Object]" ? a : null;
}
function Ol(a, r) {
  if (!a) return;
  const o = a[r];
  return typeof o == "string" && o.trim().length > 0 ? o.trim() : void 0;
}
function Sy(a) {
  const r = zt(a.extensionSettings), o = zt(r == null ? void 0 : r[Iu]);
  if (!o) return F_;
  const s = typeof o.subApiProfileId == "string" ? o.subApiProfileId.trim() : "", c = !!o.externalKeyboardEnterSend, f = qu(typeof o.theme == "string" ? o.theme : void 0), d = zt(o.expandedByCharacter), m = {};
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
function W_(a, r) {
  const o = Sy(a), s = {
    subApiProfileId: r.subApiProfileId ?? o.subApiProfileId,
    expandedByCharacter: r.expandedByCharacter ?? o.expandedByCharacter,
    externalKeyboardEnterSend: r.externalKeyboardEnterSend ?? o.externalKeyboardEnterSend,
    theme: r.theme !== void 0 ? qu(r.theme) : o.theme
  }, c = zt(a.extensionSettings);
  return c && (c[Iu] = {
    subApiProfileId: s.subApiProfileId,
    expandedByCharacter: { ...s.expandedByCharacter },
    externalKeyboardEnterSend: s.externalKeyboardEnterSend,
    theme: s.theme
  }), typeof a.saveSettingsDebounced == "function" && a.saveSettingsDebounced(), s;
}
function hp(a) {
  const r = zt(a.extensionSettings), o = zt(r == null ? void 0 : r.connectionManager), s = o == null ? void 0 : o.profiles;
  if (!Array.isArray(s))
    return [];
  const c = /* @__PURE__ */ new Set(), f = [];
  for (const d of s) {
    const m = zt(d), g = Ol(m, "id");
    if (!g || c.has(g)) continue;
    c.add(g);
    const p = Ol(m, "name") ?? g, h = Ol(m, "model");
    f.push({
      id: g,
      label: h ? `${p} (${h})` : p
    });
  }
  return f;
}
function pp(a) {
  return typeof a.characterId == "number" || typeof a.characterId == "string" ? String(a.characterId) : "default";
}
function If(a, r, o) {
  let s = r;
  if (s === void 0 && Array.isArray(a.characters) && a.characterId !== void 0) {
    const d = typeof a.characterId == "number" ? a.characterId : Number.parseInt(a.characterId, 10);
    Number.isInteger(d) && d >= 0 && d < a.characters.length && (s = a.characters[d]);
  }
  const c = s !== void 0 ? o1(s) : null, f = o !== void 0 ? r1(o) : null;
  return u1({
    ...c && c.ok ? { card: c.data } : {},
    ...f && f.ok ? { worldbook: f.data } : {}
  });
}
function eC(a, r) {
  const o = Ol(a, "mvu_state_payload");
  return o ? r.decode(o) : null;
}
function tC(a, r, o) {
  const s = [], c = [], f = [], d = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < a.length; g++) {
    const p = a[g];
    if (!p) continue;
    const h = p.is_system ? "system" : p.is_user ? "user" : "assistant", y = typeof p.send_date == "string" ? p.send_date : "", b = typeof p.mes == "string" ? p.mes : "", S = zt(p.extra);
    let M = Ol(S, "mvu_turn_uid");
    if (!M && Array.isArray(p.swipe_info))
      for (const ie of p.swipe_info) {
        const ce = zt(ie == null ? void 0 : ie.extra), oe = Ol(ce, "mvu_turn_uid");
        if (oe) {
          M = oe;
          break;
        }
      }
    if (M || (M = qo("turn", `${o}|${g}|${y}`)), h !== "assistant") {
      const ie = {
        turnUid: M,
        role: h,
        status: "idle",
        content: b,
        state: null,
        sendDate: y
      };
      s.push(ie), d.set(M, g), f.push({
        id: `${M}-${g}`,
        role: h,
        text: b,
        turnUid: M
      });
      continue;
    }
    const _ = Array.isArray(p.swipes) && p.swipes.length > 0 ? p.swipes : [b], z = typeof p.swipe_id == "number" && p.swipe_id >= 0 && p.swipe_id < _.length ? p.swipe_id : 0, J = /* @__PURE__ */ new Set(), C = [], E = [];
    for (let ie = 0; ie < _.length; ie++) {
      const ce = _[ie] ?? "", oe = Array.isArray(p.swipe_info) ? p.swipe_info[ie] : void 0, ee = zt(oe == null ? void 0 : oe.extra) ?? (ie === z ? S : null), re = typeof (oe == null ? void 0 : oe.send_date) == "string" && oe.send_date.length > 0 ? oe.send_date : y;
      let Z = Ol(ee, "mvu_swipe_uid") ?? "", Y = !1;
      (!Z || J.has(Z)) && (Z && J.has(Z) && (Y = !0, m.push(g)), Z = qo(
        "swipe",
        `${M}|${ie}|${re}|${Wn(ce)}`
      )), J.add(Z);
      let X = Y ? null : eC(ee, r);
      const de = Wn(ce);
      let G = "idle";
      X ? X.meta.contentFingerprint !== de ? G = "stale" : G = X.meta.status : Y && (G = "syncing_state", X = null), C.push({
        swipeUid: Z,
        mirroredTurnUid: M,
        sendDate: re,
        content: ce,
        contentFingerprint: de,
        status: G,
        state: X
      }), E.push({
        swipeIndex: ie,
        sendDate: re,
        content: ce,
        existingEnvelope: X
      });
    }
    const $ = C[z] ?? C[0], B = $ ? $.content : b, Q = $ ? $.state : null, V = $ ? $.status : "idle", D = $ ? $.swipeUid : `${M}_s0`, ue = {
      turnUid: M,
      role: "assistant",
      status: V,
      content: B,
      state: Q,
      activeSwipeUid: D,
      sendDate: ($ == null ? void 0 : $.sendDate) ?? y,
      swipes: C
    };
    s.push(ue), d.set(M, g), c.push({
      messageIndex: g,
      role: "assistant",
      sendDate: ($ == null ? void 0 : $.sendDate) ?? y,
      content: B,
      activeSwipeIndex: z,
      swipes: E,
      existingEnvelope: Q
    }), f.push({
      id: `${M}-${D}`,
      role: "assistant",
      text: B,
      turnUid: M,
      status: V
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
function yp(a, r, o) {
  var h;
  let s, c = 0;
  if (r.state) {
    const y = o.encode(r.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    s = y.payload, c = y.byteLength;
  }
  const f = r.activeSwipeUid ?? `${r.turnUid}_s0`, d = px(r.turnUid, f, s);
  zt(a.extra) || (a.extra = {});
  const m = zt(a.extra);
  m && (m.mvu_turn_uid = d.mvu_turn_uid, m.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? m.mvu_state_payload = d.mvu_state_payload : delete m.mvu_state_payload);
  const g = Array.isArray(a.swipes) ? a.swipes.length : 0, p = typeof a.swipe_id == "number" && a.swipe_id >= 0 ? a.swipe_id : 0;
  if (g > 0 || Array.isArray(a.swipe_info)) {
    const y = Math.max(g, ((h = a.swipe_info) == null ? void 0 : h.length) ?? 0, p + 1);
    Array.isArray(a.swipe_info) || (a.swipe_info = []);
    for (let b = 0; b < y; b++) {
      a.swipe_info[b] || (a.swipe_info[b] = {});
      const S = a.swipe_info[b];
      if (!S) continue;
      zt(S.extra) || (S.extra = {});
      const M = zt(S.extra);
      M && (M.mvu_turn_uid = r.turnUid, b === p && (M.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? M.mvu_state_payload = d.mvu_state_payload : delete M.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: c };
}
function nC(a) {
  if (typeof a == "string") return a;
  const r = zt(a);
  if (!r) return "";
  if (typeof r.content == "string") return r.content;
  if (typeof r.text == "string") return r.text;
  if (Array.isArray(r.choices) && r.choices.length > 0) {
    const o = zt(r.choices[0]), s = zt(o == null ? void 0 : o.message);
    if (typeof (s == null ? void 0 : s.content) == "string") return s.content;
    if (typeof (o == null ? void 0 : o.text) == "string") return o.text;
  }
  return "";
}
function aC(a) {
  return async (r) => {
    if (r.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const o = a.getFreshContext(), c = a.getSettings().subApiProfileId;
    if (c.length > 0 && o.ConnectionManagerRequestService && typeof o.ConnectionManagerRequestService.sendRequest == "function") {
      const d = J_(r.signal), m = {
        stream: !1,
        extractData: !0,
        includePreset: !1,
        ...d ? { signal: d } : {}
      }, g = await o.ConnectionManagerRequestService.sendRequest(
        c,
        [
          { role: "system", content: r.systemPrompt },
          { role: "user", content: r.userPrompt }
        ],
        512,
        m
      );
      return {
        rawText: nC(g),
        channel: "connection_manager"
      };
    }
    const f = o.generateQuietPrompt;
    if (typeof f == "function") {
      const d = await a.runWithQuietReentrancyGuard(
        () => f({
          quietPrompt: `${r.systemPrompt}

${r.userPrompt}`,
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
function lC(a) {
  return a === "swipe" || a === "regenerate" || a === "continue" || a === "impersonate" ? a : "normal";
}
function iC(a) {
  return a.eventTypes ?? a.event_types ?? {};
}
function oC() {
  return {
    now: () => Date.now(),
    setTimeout: (a, r) => globalThis.setTimeout(a, r),
    clearTimeout: (a) => {
      typeof a == "number" && globalThis.clearTimeout(a);
    }
  };
}
function wu(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 ? a : typeof a == "string" && /^\d+$/.test(a) ? Number.parseInt(a, 10) : null;
}
function rC(a, r) {
  var Hi;
  const o = typeof a == "function" ? a : () => a, s = r && typeof r == "object" && "nodeType" in r ? { mountTarget: r } : r ?? {}, c = Iu, f = s.scheduler ?? oC(), d = Gu(), m = o();
  let g = If(m);
  const p = Ep({
    createAbortController: vp
  }), h = Xx({
    world: g,
    codec: d,
    tokenManager: p
  }), y = jp(), b = U_(), S = Z_(by()), M = __(), _ = /* @__PURE__ */ new Map(), z = [];
  let J = 0, C = !1, E = [], $ = /* @__PURE__ */ new Map(), B = [], Q = [], V = !1, D = "idle", ue = `WAL 就绪 (${b.getBackend()})`;
  const ie = async (I) => {
    J++;
    try {
      return await I();
    } finally {
      J--;
    }
  }, ce = () => Sy(o()), oe = (I) => W_(o(), I), ee = aC({
    getFreshContext: o,
    getSettings: ce,
    runWithQuietReentrancyGuard: ie
  }), re = I1({
    scheduler: f,
    createAbortController: vp,
    requestSubApi: ee,
    debounceMs: s.debounceMs ?? Vu,
    ...s.timeoutMs !== void 0 ? { timeoutMs: s.timeoutMs } : {},
    ...s.maxRetries !== void 0 ? { maxRetries: s.maxRetries } : {},
    diagnostics: y,
    validateToken: (I) => p.validate(I)
  }), fe = (I) => {
    const F = o();
    typeof F.setExtensionPrompt == "function" && F.setExtensionPrompt(c, I, 1, 0);
  }, Z = (I) => {
    if (h.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const F = h.formatSummaries(I), ne = Object.values(F).filter((xe) => xe.length > 0);
    return ne.length > 0 ? ne.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, Y = () => {
    const I = Lo(E, "normal", E.length);
    return I.ancestorState ? {
      envelope: I.ancestorState,
      baseTurnUid: I.ancestorState.meta.turnUid,
      baseSwipeUid: I.ancestorState.meta.swipeUid
    } : {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  }, X = () => {
    const I = Lo(E, "normal", E.length);
    return Z(I.ancestorState);
  }, de = () => {
    const I = Lo(E, "normal", E.length);
    return h.formatSummaries(I.ancestorState);
  }, G = () => Object.values(h.getCircuitStates()), ge = () => {
    const I = h.getRealmManager();
    return h.listPluginIds().map((F) => {
      const ne = h.getPluginManifest(F);
      return {
        pluginId: F,
        displayName: (ne == null ? void 0 : ne.displayName) ?? F,
        ...(ne == null ? void 0 : ne.description) !== void 0 ? { description: ne.description } : {},
        scope: (ne == null ? void 0 : ne.scope) ?? "global",
        criticality: (ne == null ? void 0 : ne.criticality) ?? "critical",
        extractionMode: (ne == null ? void 0 : ne.extractionMode) ?? "subapi",
        toggleable: (ne == null ? void 0 : ne.toggleable) ?? !0,
        enabled: I.isModuleEnabledFlag(F)
      };
    });
  }, he = () => {
    const I = Y();
    return h.buildDeclarativePanels(I.envelope);
  }, be = (I, F, ne) => {
    const xe = Y(), ze = h.dispatchAction({
      pluginId: I,
      actionType: F,
      ...ne !== void 0 ? { params: ne } : {},
      baseEnvelope: xe.envelope,
      baseTurnUid: xe.baseTurnUid,
      baseSwipeUid: xe.baseSwipeUid,
      nowMs: f.now(),
      persistToStagedDraft: !0
    });
    return ze.ok && te(), ze;
  }, A = (I) => C_({
    pluginId: I.pluginId,
    slot: I.slot,
    getSnapshot: () => {
      var ne;
      const F = h.getStagedDraftManager().getDraft();
      return F ? F.draftNamespaces : ((ne = Y().envelope) == null ? void 0 : ne.namespaces) ?? {};
    },
    dispatchAction: (F, ne, xe) => {
      const ze = be(F, ne, xe);
      return ze.ok ? { ok: !0 } : { ok: !1, reason: ze.reason ?? ze.failureCode ?? "DISPATCH_FAILED" };
    }
  }), L = (I = "normal", F) => {
    var Ke, Ct;
    const ne = xx(E, I, E.length), xe = h.getStagedDraftManager().getDraft() !== null;
    if (ne.clearPrompt && !xe || h.getActivePluginIds().length === 0)
      return null;
    const ze = ((Ke = ne.ancestorState) == null ? void 0 : Ke.meta.turnUid) ?? "turn_0", Ve = ((Ct = ne.ancestorState) == null ? void 0 : Ct.meta.swipeUid) ?? "swipe_turn_0_0", tt = E.slice(-6).map((_n) => ({
      role: _n.role,
      content: _n.content
    }));
    return h.assembleContext({
      baseEnvelope: ne.ancestorState,
      turnUid: ze,
      swipeUid: Ve,
      recentMessages: tt,
      ...F !== void 0 ? { queryText: F } : {},
      includeDicePool: !0
    });
  };
  let W = null, le = "idle", k = "idle", me = null, pe = null, ae = null;
  const te = () => {
    var xe;
    const I = X(), F = ce(), ne = hp(o());
    S.dispatchFrame({
      world: g,
      summary: I,
      cues: Q,
      budgetWarning: V,
      walNotice: ue
    }), W == null || W.update({
      messages: [...B],
      stageSummary: I,
      stageCues: Q,
      budgetWarning: V,
      syncStatus: D,
      pluginSummaries: de(),
      circuitStates: G(),
      diagnostics: y.list(),
      walNotice: ue,
      theme: F.theme,
      subApiProfiles: ne,
      subApiProfileId: F.subApiProfileId,
      hd2dStageStatus: le,
      studioPaintStatus: k,
      visualNotice: me,
      enableStructuredCards: !0,
      declarativePanels: he(),
      customViews: M.listAll(),
      createCustomViewBridge: A,
      modules: ge(),
      realms: h.getRealmManager().listRealms(),
      activeRealmId: ((xe = h.getActiveRealm()) == null ? void 0 : xe.realmId) ?? null,
      stagedDraft: h.getStagedDraftManager().getDraft()
    });
  }, Te = () => {
    B = E.map((I, F) => ({
      id: `${I.turnUid}-${I.activeSwipeUid ?? F}`,
      role: I.role,
      text: I.content,
      turnUid: I.turnUid,
      ...I.role === "assistant" ? { status: I.status } : {}
    }));
  }, et = () => {
    const I = o(), F = I.chatId ?? "default-chat", ne = Array.isArray(I.chat) ? I.chat : [], xe = tC(ne, d, F);
    return E = [...xe.floors], $ = new Map(xe.floorIndexToMessageIndex), B = [...xe.shellMessages], { chatId: F, hostSnapshots: xe.hostSnapshots };
  }, ht = async () => {
    const I = o();
    typeof I.saveChat == "function" ? await I.saveChat() : typeof I.saveChatConditional == "function" && await I.saveChatConditional();
  }, Je = (I) => {
    h.registerPlugin(I), _.set(I.id, {
      id: I.id,
      extractionSpec: I.extractionSpec
    }), te();
  }, qe = (I) => {
    const F = h.unregisterPlugin(I);
    return _.delete(I), F && te(), F;
  }, Ae = (I) => {
    M.register(I), te();
  };
  s.registerDefaultPlugin !== !1 && Je(Z1()), s.registerV2DefaultPack === !0 && (Je(ES()), Je(QS()), Je(vE()), Je($E()), Je(t_()), Ae(d_()));
  const st = async (I, F = {}) => {
    if (C) return null;
    const ne = o(), ze = (Array.isArray(ne.chat) ? ne.chat : [])[I];
    if (!ze || ze.is_user || ze.is_system)
      return null;
    const Ve = et(), tt = E.findIndex((Bt) => $.get(Bt.turnUid) === I);
    if (tt < 0) return null;
    const Ke = E[tt];
    if (!Ke || Ke.role !== "assistant") return null;
    const Ct = Ke.activeSwipeUid ?? `${Ke.turnUid}_s0`, _n = Lo(E, "regenerate", tt), Ll = Z(_n.ancestorState);
    E[tt] = _u(Ke, Ct, "syncing_state", null), D = "syncing_state", Te(), te();
    const _a = p.issueToken({
      floorTurnUid: Ke.turnUid,
      swipeUid: Ct
    }), ta = new Set(h.getSubApiExtractablePluginIds()), $l = [..._.values()].filter((Bt) => ta.has(Bt.id)), Ca = {
      ancestorSummary: Ll,
      latestStory: Ke.content,
      plugins: $l,
      token: _a
    }, Hn = F.debounced ? await re.scheduleDebounced(Ca) : await re.executeNow(Ca);
    if (C || !p.validate(_a).valid)
      return {
        turnUid: Ke.turnUid,
        swipeUid: Ct,
        status: "stale",
        summary: X(),
        cues: Q,
        budgetWarning: V,
        subApiResult: Hn
      };
    if (!Hn.ok) {
      const Bt = Hn.floorStatusSuggestion, Ta = E[tt];
      return Ta && (E[tt] = _u(Ta, Ct, Bt, null)), D = Bt, Te(), te(), {
        turnUid: Ke.turnUid,
        swipeUid: Ct,
        status: Bt,
        summary: X(),
        cues: Q,
        budgetWarning: V,
        subApiResult: Hn
      };
    }
    const Cn = h.commitTurn({
      turnUid: Ke.turnUid,
      swipeUid: Ct,
      content: Ke.content,
      updatedAtMs: f.now(),
      ancestorState: _n.ancestorState,
      rawDeltas: Hn.deltas,
      token: _a
    });
    if (Cn.status !== "committed" || !Cn.envelope) {
      const Bt = Cn.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", Ta = E[tt];
      return Ta && (E[tt] = _u(Ta, Ct, Bt, null)), D = Bt, Te(), te(), {
        turnUid: Ke.turnUid,
        swipeUid: Ct,
        status: Bt,
        summary: X(),
        cues: Q,
        budgetWarning: V,
        subApiResult: Hn
      };
    }
    const al = _u(
      E[tt] ?? Ke,
      Ct,
      "committed",
      Cn.envelope
    );
    E[tt] = al, Q = Cn.stageCues, V = Cn.budgetWarning, D = "committed";
    const Hl = o(), Aa = Array.isArray(Hl.chat) ? Hl.chat[I] : void 0;
    Aa && yp(Aa, al, d).ok && await ht();
    const ts = Qx(
      Ve.chatId,
      al.sendDate ?? new Date(f.now()).toISOString(),
      al.content,
      Cn.envelope,
      f.now()
    );
    return await b.append(ts), ue = `WAL 已写入 (${b.getBackend()})`, Te(), te(), {
      turnUid: Ke.turnUid,
      swipeUid: Ct,
      status: "committed",
      summary: X(),
      cues: Cn.stageCues,
      budgetWarning: Cn.budgetWarning,
      subApiResult: Hn
    };
  }, Kt = async (I) => {
    const F = $.get(I);
    return F === void 0 ? null : st(F, { debounced: !1 });
  }, _t = async (I, F) => {
    const ne = await b.recoverForChat(I, F);
    if (ne.recoveries.length > 0) {
      const xe = o(), ze = Array.isArray(xe.chat) ? xe.chat : [];
      let Ve = !1;
      for (const tt of ne.recoveries) {
        const Ke = ze[tt.messageIndex];
        if (!Ke) continue;
        const Ct = {
          turnUid: tt.entry.envelope.meta.turnUid,
          content: typeof Ke.mes == "string" ? Ke.mes : "",
          state: tt.entry.envelope,
          activeSwipeUid: tt.entry.envelope.meta.swipeUid,
          sendDate: tt.entry.sendDate
        };
        yp(Ke, Ct, d).ok && (Ve = !0);
      }
      Ve && (await ht(), et()), ue = `WAL 已补写恢复 ${ne.recoveries.length} 条状态`, te();
    }
    return ne;
  }, En = (...I) => {
    const F = typeof I[0] == "string" ? I[0] : "normal", ne = !!I[2], xe = lC(F), Ve = bx({
      dryRun: ne,
      rawType: F,
      quietReentrancyDepth: J
    });
    if (z.push({
      timestampMs: Date.now(),
      rawType: F,
      dryRun: ne,
      quietReentrancyDepth: J,
      skippedByGuard: Ve,
      argTypes: I.map((Ke) => Ke === null ? "null" : typeof Ke)
    }), Ve)
      return;
    const tt = L(xe);
    !tt || tt.combinedPrompt.trim().length === 0 ? fe("") : fe(tt.combinedPrompt), xe !== "impersonate" && (D = "streaming", te());
  }, zn = (...I) => {
    const F = o(), ne = Array.isArray(F.chat) ? F.chat : [], xe = wu(I[0]) ?? ne.length - 1;
    xe < 0 || xe >= ne.length || st(xe, { debounced: !1 });
  }, dn = (...I) => {
    const F = o(), ne = Array.isArray(F.chat) ? F.chat : [], xe = wu(I[0]) ?? ne.length - 1;
    if (xe < 0 || xe >= ne.length) return;
    et();
    const ze = E.find((Ve) => $.get(Ve.turnUid) === xe);
    if (!(!ze || ze.role !== "assistant")) {
      if (ze.status === "committed" && ze.state) {
        D = "committed", Te(), te();
        return;
      }
      st(xe, { debounced: !0 });
    }
  }, ea = (...I) => {
    const F = wu(I[0]);
    if (F !== null && F < E.length) {
      const ne = E[F];
      ne && (E = [...Ex(E, ne.turnUid, f.now()).floors]);
    }
    et(), te();
  }, _e = (...I) => {
    var ze;
    const F = wu(I[0]), ne = o(), xe = Array.isArray(ne.chat) ? ne.chat : [];
    if (F !== null && F < E.length && xe[F]) {
      const Ve = E[F], tt = typeof ((ze = xe[F]) == null ? void 0 : ze.mes) == "string" ? xe[F].mes : "";
      if (Ve) {
        E = [...Sx(E, Ve.turnUid, tt, f.now()).floors], D = "stale", Te(), te();
        return;
      }
    }
    et(), te();
  }, Ie = (I, F) => {
    const ne = I.trim() || `动态副本-${h.getRealmManager().listRealms().length + 1}`, ze = {
      realmId: qo(
        "realm",
        `${ne}|${f.now()}|${h.getRealmManager().listRealms().length}`
      ),
      name: ne,
      kind: "realm",
      createdAtMs: f.now(),
      ...F !== void 0 ? { rulesPrompt: F } : {}
    }, Ve = h.enterRealm(ze);
    return te(), Ve;
  }, it = () => {
    fe(""), p.advanceChatEpoch("chat_changed"), re.cancelPending(), h.getStagedDraftManager().discard(), h.exitRealm();
    const I = o();
    g = If(I), S.resetActive(), Q = [], V = !1, D = "idle";
    const { chatId: F, hostSnapshots: ne } = et();
    ue = `切聊已清空注入 (${b.getBackend()})`, te(), ne.length > 0 && _t(F, ne);
  }, $t = () => pe || (le = "loading", me = "正在按需加载 HD-2D 像素剧场…", te(), pe = (async () => {
    try {
      const I = await import("./src-g_x7LJG3.js"), F = I.createHd2dStageRenderer(), ne = I.createHd2dStageCustomView({
        controller: F
      });
      return S.register(F), S.setActive(F.id), le = "ready", me = "HD-2D 像素剧场已按需就绪", Ae(ne), F.id;
    } catch (I) {
      throw pe = null, le = "error", me = `HD-2D 剧场加载失败：${I instanceof Error ? I.message : String(I)}`, te(), I;
    }
  })(), pe), Un = () => ae || (k = "loading", me = "正在按需加载 1D 像素工坊…", te(), ae = (async () => {
    try {
      const F = (await import("./src-DewnVXcX.js")).createStudioPaintCustomView();
      return k = "ready", me = "1D 像素工坊已就绪（请切至「视图」标签页打开）", Ae(F), F.id;
    } catch (I) {
      throw ae = null, k = "error", me = `1D 像素工坊加载失败：${I instanceof Error ? I.message : String(I)}`, te(), I;
    }
  })(), ae), Ln = ce(), es = pp(m), Fo = Ln.expandedByCharacter[es] ?? !1;
  s.mountTarget && (W = Q_(s.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V2)",
    initialExpanded: Fo,
    messages: B,
    stageSummary: X(),
    stageCues: Q,
    pluginSummaries: de(),
    circuitStates: G(),
    diagnostics: y.list(),
    syncStatus: D,
    walNotice: ue,
    theme: Ln.theme,
    onThemeChange: (I) => {
      oe({ theme: I }), te();
    },
    subApiProfiles: hp(m),
    subApiProfileId: Ln.subApiProfileId,
    onSelectSubApiProfile: (I) => {
      oe({ subApiProfileId: I.trim() }), te();
    },
    hd2dStageStatus: le,
    studioPaintStatus: k,
    visualNotice: me,
    onLoadHd2dStage: () => {
      $t();
    },
    onLoadStudioPaint: () => {
      Un();
    },
    enableStructuredCards: !0,
    declarativePanels: he(),
    customViews: M.listAll(),
    createCustomViewBridge: A,
    modules: ge(),
    realms: h.getRealmManager().listRealms(),
    activeRealmId: ((Hi = h.getActiveRealm()) == null ? void 0 : Hi.realmId) ?? null,
    stagedDraft: h.getStagedDraftManager().getDraft(),
    onSend: (I) => {
      const F = o(), ne = typeof document < "u" ? document.getElementById("send_textarea") : null;
      ne instanceof HTMLTextAreaElement && (ne.value = I, ne.dispatchEvent(new Event("input", { bubbles: !0 })));
      const xe = typeof document < "u" ? document.getElementById("send_but") : null;
      xe instanceof HTMLElement ? xe.click() : typeof F.generate == "function" && F.generate("normal");
    },
    onSwipe: () => {
      var F;
      const I = o();
      typeof ((F = I.swipe) == null ? void 0 : F.right) == "function" ? I.swipe.right() : typeof I.generate == "function" && I.generate("swipe");
    },
    onRetryFailed: (I) => {
      if (I) {
        Kt(I);
        return;
      }
      const F = [...E].reverse().find((ne) => ne.role === "assistant" && (ne.status === "sync_failed" || ne.status === "stale"));
      F && Kt(F.turnUid);
    },
    onResetCircuit: (I) => {
      h.resetPluginCircuit(I), te();
    },
    onClearDiagnostics: () => {
      y.clear(), te();
    },
    onDispatchAction: (I, F, ne) => {
      be(I, F, ne);
    },
    onToggleModule: (I, F) => {
      h.setModuleEnabled(I, F), te();
    },
    onSwitchRealm: (I) => {
      const F = h.getRealmManager().listRealms().find((ne) => ne.realmId === I);
      F ? h.enterRealm(F) : h.exitRealm(), te();
    },
    onCreateRealm: (I) => {
      Ie(I);
    },
    onDiscardStagedDraft: () => {
      h.getStagedDraftManager().discard(), te();
    },
    onExpandChange: (I) => {
      const F = o(), ne = pp(F), xe = ce();
      oe({
        expandedByCharacter: {
          ...xe.expandedByCharacter,
          [ne]: I
        }
      });
    }
  }));
  const $n = iC(m), jl = $n.GENERATION_STARTED ?? "generation_started", zl = $n.MESSAGE_RECEIVED ?? "message_received", Jo = $n.MESSAGE_SWIPED ?? "message_swiped", Wo = $n.MESSAGE_DELETED ?? "message_deleted", Ut = $n.MESSAGE_EDITED ?? "message_edited", er = $n.CHAT_CHANGED ?? "chat_id_changed", Ht = m.eventSource;
  Ht && (Ht.on(jl, En), Ht.on(zl, zn), Ht.on(Jo, dn), Ht.on(Wo, ea), Ht.on(Ut, _e), Ht.on(er, it));
  const Ul = et();
  return te(), Ul.hostSnapshots.length > 0 && _t(Ul.chatId, Ul.hostSnapshots), {
    promptKey: c,
    walStore: b,
    stageRendererRegistry: S,
    customViewRegistry: M,
    registerPlugin: Je,
    unregisterPlugin: qe,
    getRegisteredPluginIds: () => [..._.keys()],
    registerCustomView: Ae,
    registerStageRenderer: (I) => S.register(I),
    setActiveStageRenderer: (I) => S.setActive(I),
    mountLazyStagePack: async (I) => {
      const F = await I();
      return S.register(F.stageRenderer), S.setActive(F.stageRenderer.id), F.stageView ? Ae(F.stageView) : te(), F.stageRenderer.id;
    },
    mountLazyCustomView: async (I) => {
      const F = await I();
      return Ae(F), F.id;
    },
    loadHd2dStage: $t,
    loadStudioPaint: Un,
    setModuleEnabled: (I, F) => {
      const ne = h.setModuleEnabled(I, F);
      return ne.ok && te(), ne;
    },
    getModuleToggleItems: ge,
    enterRealm: (I) => {
      const F = h.enterRealm(I);
      return te(), F;
    },
    createDynamicRealm: Ie,
    exitRealm: () => {
      h.exitRealm(), te();
    },
    listRealms: () => h.getRealmManager().listRealms(),
    getActiveRealm: () => h.getActiveRealm(),
    dispatchAction: be,
    getStagedDraft: () => h.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const I = h.getStagedDraftManager().discard();
      return I && te(), I;
    },
    buildDeclarativePanels: he,
    assemblePromptContext: L,
    getFloors: () => [...E],
    getActiveSummary: X,
    getCircuitStates: G,
    getDiagnostics: () => y.list(),
    clearDiagnostics: () => {
      y.clear(), te();
    },
    getSettings: ce,
    updateSettings: oe,
    getWorldDomain: () => g,
    loadWorldDomain: (I, F) => (g = If(o(), I, F), te(), g),
    getRecordedGenerations: () => [...z],
    setPromptContext: fe,
    runWithQuietReentrancyGuard: ie,
    syncAssistantFloor: st,
    retryFailedFloor: Kt,
    recoverChatWal: _t,
    dispose: () => {
      if (!C) {
        if (C = !0, fe(""), p.dispose(), re.dispose(), h.dispose(), Ht) {
          const I = (F, ne) => {
            typeof Ht.removeListener == "function" ? Ht.removeListener(F, ne) : typeof Ht.off == "function" && Ht.off(F, ne);
          };
          I(jl, En), I(zl, zn), I(Jo, dn), I(Wo, ea), I(Ut, _e), I(er, it);
        }
        S.disposeAll(), b.dispose(), W == null || W.dispose();
      }
    }
  };
}
let Ru = null;
function uC() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const a = window.SillyTavern;
  return !a || typeof a.getContext != "function" ? null : (Ru && Ru.dispose(), Ru = rC(
    () => {
      var r, o;
      return ((o = (r = window.SillyTavern) == null ? void 0 : r.getContext) == null ? void 0 : o.call(r)) ?? {};
    },
    { mountTarget: document.body, registerV2DefaultPack: !0 }
  ), Ru);
}
if (typeof window < "u" && typeof document < "u") {
  const a = () => {
    uC();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : a();
}
export {
  sC as C,
  F_ as D,
  sx as S,
  vp as a,
  uC as b,
  rC as c,
  If as e,
  tC as h,
  hp as l,
  yp as p,
  Sy as r,
  W_ as w
};

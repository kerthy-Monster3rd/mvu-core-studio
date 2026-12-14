const To = "clock.tick";
function Ff() {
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
function Wa(a) {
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
const dx = 8 * 1024, mx = 16 * 1024, Ls = "mvu_core_studio", gx = 3, Bs = 600, Pf = 3, qf = 6, hx = 1;
function _p(a, o = 2166136261) {
  let i = o >>> 0;
  for (let s = 0; s < a.length; s++)
    i ^= a.charCodeAt(s), i = Math.imul(i, 16777619);
  return i >>> 0;
}
function Uo(a, o = 2166136261) {
  return _p(a, o).toString(16).padStart(8, "0");
}
function vx(a) {
  return a.replace(/\r\n?/g, `
`).trim();
}
function ea(a) {
  const o = vx(a), i = Uo(o, 2166136261), s = Uo(`${o.length}${o}`, 2654435769);
  return `${i}${s}`;
}
function px(a) {
  let o = a >>> 0;
  return () => {
    o = o + 1831565813 >>> 0;
    let i = Math.imul(o ^ o >>> 15, 1 | o);
    return i = i + Math.imul(i ^ i >>> 7, 61 | i) ^ i, ((i ^ i >>> 14) >>> 0) / 4294967296;
  };
}
function Lo(a, o, i = 0) {
  const s = a.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", c = ea(`${s}:${i}:${o}`);
  return `${s}-${c}`;
}
function Fe(a) {
  if (typeof a != "object" || a === null || Array.isArray(a))
    return !1;
  const o = Object.getPrototypeOf(a);
  return o === Object.prototype || o === null;
}
function At(a, o = 32) {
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
function Se(a) {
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
  const i = At(a, o);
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
const yx = "mvu-full-snapshot-v1";
function bx(a) {
  return a === "idle" || a === "streaming" || a === "syncing_state" || a === "committed" || a === "sync_failed" || a === "stale";
}
function xx(a) {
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
function Sx(a) {
  if (!Fe(a))
    return null;
  const o = a.turn, i = a.elapsedHours, s = a.elapsedMinutes;
  return typeof o != "number" || !Number.isInteger(o) || o < 0 || typeof i != "number" || !Number.isFinite(i) || i < 0 || typeof s != "number" || !Number.isFinite(s) || s < 0 ? null : { turn: o, elapsedHours: i, elapsedMinutes: s };
}
function Ex(a) {
  if (!Fe(a))
    return null;
  const o = a.turnUid, i = a.swipeUid, s = a.contentFingerprint, c = a.status, f = a.updatedAtMs, d = xx(a.schemaVersions);
  if (typeof o != "string" || o.length === 0 || typeof i != "string" || i.length === 0 || typeof s != "string" || s.length === 0 || !bx(c) || typeof f != "number" || !Number.isFinite(f) || f < 0 || d === null)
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
    const v = Sx(a.logicalClock);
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
function Af(a) {
  if (!Fe(a))
    return null;
  const o = Ex(a.meta);
  if (o === null)
    return null;
  const i = a.namespaces;
  if (!Fe(i) || !At(i).ok)
    return null;
  const c = {};
  for (const f of Object.keys(i))
    c[f] = Ue(i[f]);
  return Se({
    meta: o,
    namespaces: c
  });
}
function Hs(a) {
  const o = dx, i = mx;
  if (!Number.isFinite(o) || o <= 0 || !Number.isFinite(i) || i < o)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: yx,
    encode(s) {
      const c = At(s);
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
      const f = Af(s);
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
          return Af(c);
        } catch {
          return null;
        }
      }
      return Af(s);
    }
  };
}
function _x(a, o, i) {
  return i !== void 0 ? {
    mvu_turn_uid: a,
    mvu_swipe_uid: o,
    mvu_state_payload: i
  } : {
    mvu_turn_uid: a,
    mvu_swipe_uid: o
  };
}
function xs(a, o, i, s) {
  var g;
  const c = Cx(a);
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
function Cx(a) {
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
function Ax(a) {
  return a.dryRun || a.rawType === "quiet" || a.quietReentrancyDepth > 0;
}
function Ro(a, o, i) {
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
function Tx(a, o, i) {
  const s = Ro(a, o, i);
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
function Cp(a, o) {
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
function Nx(a, o, i, s) {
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
      var x;
      if (y < c)
        return v;
      if (y === c) {
        const S = (x = v.swipes) == null ? void 0 : x.map((k) => {
          if (v.activeSwipeUid !== void 0 && k.swipeUid !== v.activeSwipeUid)
            return k;
          const E = k.state ? {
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
            state: E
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
      return v.role === "assistant" && v.status !== "idle" ? (g.push(v.turnUid), Cp(v, s)) : v;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function Mx(a, o, i) {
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
    !m || d === s || (d > s && m.role === "assistant" && m.status !== "idle" ? (c.push(m.turnUid), f.push(Cp(m, i))) : f.push(m));
  }
  return {
    floors: f,
    staleTurnUids: c,
    changed: !0
  };
}
function Ap(a) {
  const o = (a == null ? void 0 : a.createAbortController) ?? Ff, i = (a == null ? void 0 : a.swipeDebounceMs) ?? Bs;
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
        for (const [x, S] of d.entries())
          S.token.floorTurnUid === g.floorTurnUid && (d.delete(x), S.controller.abort("floor_superseded"));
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
      for (const [y, x] of d.entries())
        x.token.floorTurnUid === g && (d.delete(y), x.controller.abort(p), v++);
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
const Jf = Se([
  { tagName: "think", minDepth: 0, mode: "strip" },
  { tagName: "director_notes", minDepth: 2, mode: "strip" },
  { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" },
  { tagName: "character", minDepth: 4, mode: "collapse", placeholder: "[角色卡已折叠]" },
  { tagName: "time", minDepth: 4, mode: "strip" }
]);
function Dx(a) {
  return a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function kx(a, o) {
  const i = Dx(o.tagName.trim());
  if (!i)
    return a;
  const s = new RegExp(`<${i}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${i}>`, "gi"), c = o.mode === "collapse" ? o.placeholder ?? "" : "";
  return a.replace(s, c);
}
function Ox(a, o, i = Jf) {
  if (!a)
    return "";
  let s = a;
  for (const c of i)
    o >= c.minDepth && (s = kx(s, c));
  return s.replace(/\n{3,}/g, `

`).trim();
}
function wx(a, o = Jf) {
  const i = a.length - 1;
  return a.map((s, c) => {
    const f = i - c, d = Ox(s.content, f, o);
    return d === s.content ? s : {
      role: s.role,
      content: d
    };
  });
}
const zv = [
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
function Tp(a, o, i = 0, s = "mvu-v2-rng") {
  const c = Number.isInteger(i) && i >= 0 ? i : 0, f = _p(`${s}${a}${o}${c}`), d = px(f), m = () => d(), g = (y, x) => {
    const S = Math.ceil(Math.min(y, x)), k = Math.floor(Math.max(y, x));
    if (k <= S)
      return S;
    const E = k - S + 1;
    return S + Math.floor(d() * E);
  };
  return {
    nextFloat: m,
    nextInt: g,
    rollDice: (y, x) => {
      const S = Math.max(0, Math.min(64, Math.floor(y))), k = Math.max(2, Math.min(1e3, Math.floor(x))), E = [];
      for (let $ = 0; $ < S; $++)
        E.push(g(1, k));
      return E;
    },
    pick: (y) => {
      if (y.length === 0)
        throw new RangeError("Cannot pick from an empty array");
      const x = g(0, y.length - 1);
      return y[x];
    }
  };
}
function Rx(a) {
  const o = a.salt ?? "mvu-v2-dice-pool", i = Math.max(0, Math.min(20, Math.floor(a.d20Count ?? 6))), s = Math.max(0, Math.min(20, Math.floor(a.d100Count ?? 3))), c = Math.max(0, Math.min(12, Math.floor(a.damageCountPerDie ?? 4))), f = Math.max(0, Math.min(zv.length, Math.floor(a.mbtiCount ?? 3))), d = Tp(a.turnUid, a.swipeUid, 0, o), m = d.rollDice(i, 20), g = d.rollDice(s, 100), p = {
    d4: d.rollDice(c, 4),
    d6: d.rollDice(c, 6),
    d8: d.rollDice(c, 8),
    d10: d.rollDice(c, 10),
    d12: d.rollDice(c, 12)
  }, v = [...zv], y = [];
  for (let x = 0; x < f && v.length > 0; x++) {
    const S = d.nextInt(0, v.length - 1), k = v[S];
    k !== void 0 && (y.push(k), v.splice(S, 1));
  }
  return Se({
    seedKey: `${a.turnUid}:${a.swipeUid}`,
    d20: m,
    d100: g,
    damageDice: p,
    mbtiCandidates: y
  });
}
function jx(a) {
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
const zx = 4096;
function $x(a) {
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
function Ux(a, o) {
  return a.scope === "global" ? !0 : a.scope === "hub" ? o === null : !(o === null || a.realmId !== void 0 && a.realmId !== o.realmId);
}
function Lx(a, o) {
  for (const i of o) {
    const s = i.trim().toLowerCase();
    if (s.length > 0 && a.includes(s))
      return !0;
  }
  return !1;
}
function Bx(a) {
  const o = a.activeRealm ?? null, i = [...a.activeModulePrompts].filter((X) => X.gmPrompt.trim().length > 0).sort((X, W) => X.order !== W.order ? X.order - W.order : X.pluginId < W.pluginId ? -1 : X.pluginId > W.pluginId ? 1 : 0), s = [], c = [];
  for (const X of i)
    c.push(X.pluginId), s.push(`[MODULE:${X.pluginId}]
${X.gmPrompt.trim()}`);
  o != null && o.rulesPrompt && o.rulesPrompt.trim().length > 0 && s.push(`[REALM:${o.realmId}]
${o.rulesPrompt.trim()}`);
  const f = s.join(`

`), d = Wa(f), m = a.recentMessages ?? [], g = wx(
    m,
    a.denoiseRules ?? Jf
  ), p = Math.max(1, Math.floor(a.codexScanWindow ?? 4)), y = g.slice(-p).map((X) => X.content);
  a.queryText && a.queryText.trim().length > 0 && y.push(a.queryText), o && y.push(o.name, o.realmId);
  const x = y.join(`
`).toLowerCase(), S = [];
  for (const X of a.dynamicCodexEntries ?? []) {
    if (!Ux(X, o))
      continue;
    const W = X.content.trim();
    W && S.push({
      id: X.id,
      keys: X.keys,
      alwaysOn: !!X.alwaysOn,
      priority: X.priority,
      content: W
    });
  }
  for (const X of a.staticWorldbookEntries ?? []) {
    const W = $x(X);
    W !== null && S.push(W);
  }
  S.sort((X, W) => X.priority !== W.priority ? W.priority - X.priority : X.id < W.id ? -1 : X.id > W.id ? 1 : 0);
  const k = Math.max(0, Math.floor(a.maxCodexBytes ?? zx)), E = [], $ = [];
  let J = 0;
  for (const X of S) {
    if (!(X.alwaysOn || Lx(x, X.keys)))
      continue;
    const fe = `[CODEX:${X.id}]
${X.content}`, ce = $.length > 0 ? 2 : 0, Z = Wa(fe);
    J + ce + Z > k || ($.push(fe), E.push(X.id), J += ce + Z);
  }
  const C = $.join(`

`), A = Wa(C), I = [];
  a.logicalClock && I.push(
    `[LOGICAL_CLOCK] Turn ${a.logicalClock.turn} | +${a.logicalClock.elapsedHours}h ${a.logicalClock.elapsedMinutes}m`
  );
  const w = Object.entries(a.activeSummaries ?? {}).filter(([, X]) => X.trim().length > 0).sort(([X], [W]) => X < W ? -1 : X > W ? 1 : 0);
  if (w.length > 0) {
    const X = w.map(([W, fe]) => `- ${W}: ${fe.trim()}`);
    I.push(`[LIVE_STATE]
${X.join(`
`)}`);
  }
  const q = a.pendingFacts ?? [];
  if (q.length > 0) {
    const X = q.map(
      (W) => `- (#${W.seq} ${W.pluginId}.${W.actionType}) ${W.summary}`
    );
    I.push(`[EXECUTED_ACTIONS]
${X.join(`
`)}`);
  }
  const M = a.dicePool ?? null;
  M !== null && I.push(jx(M));
  const G = I.join(`

`), te = Wa(G), oe = [f, C, G].filter((X) => X.length > 0).join(`

`);
  return Se({
    layerA: {
      text: f,
      byteLength: d,
      includedPluginIds: c
    },
    layerB: {
      text: C,
      byteLength: A,
      denoisedMessages: g,
      recalledCodexIds: E
    },
    layerC: {
      text: G,
      byteLength: te,
      pendingFactCount: q.length,
      dicePool: M
    },
    combinedPrompt: oe,
    totalBytes: Wa(oe)
  });
}
function Hx(a) {
  const o = (a == null ? void 0 : a.scope) ?? "global", i = (a == null ? void 0 : a.criticality) ?? "critical", s = (a == null ? void 0 : a.extractionMode) ?? "subapi", c = (a == null ? void 0 : a.toggleable) ?? !0, f = (a == null ? void 0 : a.defaultEnabled) ?? !0, d = a == null ? void 0 : a.order, m = typeof d == "number" && Number.isFinite(d) ? Math.floor(d) : 100, g = a != null && a.customViewSlots ? [...a.customViewSlots] : [];
  return Se({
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
function qx(a) {
  if (!a.realmId || a.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const o = At(a);
  if (!o.ok)
    throw new TypeError(`RealmStateSlot is not JSON-serializable at ${o.path}: ${o.detail}`);
  const i = Ue(a);
  return Se(i);
}
function Ix() {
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
      const g = Hx(m);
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
      const m = qx(d);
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
      return Se(d);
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
const $v = Se({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function Vx(a) {
  return Fe(a) ? typeof a.turn == "number" && Number.isInteger(a.turn) && a.turn >= 0 && typeof a.elapsedHours == "number" && Number.isFinite(a.elapsedHours) && a.elapsedHours >= 0 && typeof a.elapsedMinutes == "number" && Number.isFinite(a.elapsedMinutes) && a.elapsedMinutes >= 0 : !1;
}
function Gx(a) {
  return !(!Fe(a) || typeof a.factId != "string" || a.factId.length === 0 || typeof a.seq != "number" || !Number.isInteger(a.seq) || a.seq < 1 || typeof a.pluginId != "string" || a.pluginId.length === 0 || typeof a.actionType != "string" || a.actionType.length === 0 || typeof a.summary != "string" || typeof a.createdAtMs != "number" || !Number.isFinite(a.createdAtMs) || a.createdAtMs < 0 || a.tags !== void 0 && (!Array.isArray(a.tags) || !a.tags.every((o) => typeof o == "string")) || a.payload !== void 0 && !Fe(a.payload));
}
function Yx(a) {
  if (!Fe(a) || typeof a.baseTurnUid != "string" || typeof a.baseSwipeUid != "string" || typeof a.actionSeq != "number" || !Number.isInteger(a.actionSeq) || a.actionSeq < 0 || typeof a.updatedAtMs != "number" || !Number.isFinite(a.updatedAtMs) || a.updatedAtMs < 0 || a.activeRealmId !== null && typeof a.activeRealmId != "string" || !Vx(a.logicalClock) || !Fe(a.draftNamespaces) || !Array.isArray(a.pendingFacts) || !a.pendingFacts.every(Gx) || !At(a).ok)
    return null;
  const i = Ue(a);
  return Se(i);
}
function Xx() {
  let a = null;
  const o = (i, s) => a !== null && a.baseTurnUid === i && a.baseSwipeUid === s;
  return {
    getDraft() {
      return a;
    },
    isCompatibleWith: o,
    commitDraftStep(i) {
      const s = At(i.draftNamespaces);
      if (!s.ok)
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${s.path}: ${s.detail}`
        );
      const c = o(i.baseTurnUid, i.baseSwipeUid) ? a : null, f = ((c == null ? void 0 : c.actionSeq) ?? 0) + 1, d = [
        ...(c == null ? void 0 : c.pendingFacts) ?? [],
        ...i.appendedFacts
      ], m = Se({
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
      const c = Yx(s);
      return c === null ? null : (a = c, c);
    }
  };
}
function Ml(a) {
  return a instanceof Error ? a.message || a.name : String(a);
}
function Kx(a, o) {
  const i = typeof o.turnsDelta == "number" && Number.isFinite(o.turnsDelta) ? Math.max(0, Math.floor(o.turnsDelta)) : 0, s = typeof o.hoursDelta == "number" && Number.isFinite(o.hoursDelta) ? Math.max(0, Math.floor(o.hoursDelta)) : 0, c = typeof o.minutesDelta == "number" && Number.isFinite(o.minutesDelta) ? Math.max(0, Math.floor(o.minutesDelta)) : 0, f = a.elapsedMinutes + c, d = Math.floor(f / 60), m = f % 60;
  return {
    turn: a.turn + i,
    elapsedHours: a.elapsedHours + s + d,
    elapsedMinutes: m
  };
}
function Uv(a) {
  return a.turn > 0 || a.elapsedHours > 0 || a.elapsedMinutes > 0;
}
function Qx(a) {
  return Fe(a) ? !!(a.rejected === !0 && typeof a.reason == "string" || Object.prototype.hasOwnProperty.call(a, "nextState")) : !1;
}
function Zx(a) {
  const o = At(a);
  if (!o.ok)
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${o.path}: ${o.detail}`);
  const i = a.metadata !== void 0 ? Ue(a.metadata) : void 0, s = {
    worldId: a.worldId,
    characterId: a.characterId,
    loreEntries: [...a.loreEntries],
    ...i !== void 0 ? { metadata: i } : {}
  };
  return Se(s);
}
function Fx(a) {
  return a === "neutral" || a === "positive" || a === "warning" || a === "critical";
}
function Ss(a) {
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
    if (!Fx(s.tone))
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
      const g = At(s.payload);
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
    o.push(Se(m));
  }
  return { ok: !0, cues: Se(o) };
}
function Lv(a, o, i, s, c, f, d, m) {
  if (!a || a.length === 0)
    return [];
  const g = [];
  for (let p = 0; p < a.length; p++) {
    const v = a[p];
    if (!v || typeof v.summary != "string")
      continue;
    let y;
    if (v.payload !== void 0 && At(v.payload).ok) {
      const k = Ue(v.payload);
      Fe(k) && (y = k);
    }
    const x = {
      factId: Lo(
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
    g.push(Se(x));
  }
  return g;
}
function Px(a, o) {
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
          return { ok: !1, phase: "initialState", message: Ml(m) };
        }
      const f = i.namespaces[a.id], d = i.meta.schemaVersions[a.id];
      if (d !== a.schemaVersion)
        try {
          const m = typeof d == "number" ? d : 0;
          return { ok: !0, state: a.migrate(f, m) };
        } catch (m) {
          return { ok: !1, phase: "migrate", message: Ml(m) };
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
function Jx(a) {
  const o = Zx(a.world), i = a.codec ?? Hs(), s = a.circuitBreakerThreshold ?? gx;
  if (!Number.isInteger(s) || s < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const c = a.tokenManager ?? Ap(), f = a.realmManager ?? Ix(), d = a.stagedDraftManager ?? Xx(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), p = () => {
    const C = /* @__PURE__ */ new Set();
    for (const [A, I] of g.entries())
      I.status === "circuit_open" && C.add(A);
    return C;
  }, v = () => {
    const C = {};
    for (const [A, I] of g.entries())
      C[A] = Se({
        pluginId: A,
        consecutiveFailures: I.consecutiveFailures,
        threshold: s,
        status: I.status,
        ...I.lastError !== void 0 ? { lastError: I.lastError } : {},
        ...I.trippedAtMs !== void 0 ? { trippedAtMs: I.trippedAtMs } : {}
      });
    return Se(C);
  }, y = (C, A, I) => {
    const w = g.get(C);
    w && (w.consecutiveFailures += 1, w.lastError = A, w.consecutiveFailures >= s ? (w.status = "circuit_open", w.trippedAtMs = I) : w.status = "degraded");
  }, x = (C) => {
    const A = g.get(C);
    A && (A.consecutiveFailures = 0, A.status = "healthy", delete A.lastError, delete A.trippedAtMs);
  }, S = (C, A) => ({
    world: o,
    activeRealm: f.getActiveRealm(),
    logicalClock: Se({ ...A }),
    readNamespace(I) {
      if (Object.prototype.hasOwnProperty.call(C, I))
        return C[I];
    }
  }), k = (C, A, I, w, q) => ({
    ...S(C, A),
    turnUid: I,
    swipeUid: w,
    actionSeq: q,
    rng: Tp(I, w, q)
  }), E = (C, A, I, w, q, M, G, te) => {
    const ne = [...C];
    let oe = I;
    const X = [], W = [], fe = [];
    let ce = 0, Z = te;
    for (; ne.length > 0; ) {
      const L = ne.shift();
      if (!L)
        break;
      if (L.hop > 8)
        return {
          ok: !1,
          failureCode: "MAX_EVENT_HOPS_EXCEEDED",
          reason: `DomainEvent '${L.input.type}' exceeded max hop limit (8)`,
          logicalClock: oe,
          emittedEvents: X,
          emittedFacts: W,
          stageCues: fe
        };
      const Q = At(L.input.payload);
      if (!Q.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${L.input.type}' payload not serializable at ${Q.path}: ${Q.detail}`,
          logicalClock: oe,
          emittedEvents: X,
          emittedFacts: W,
          stageCues: fe
        };
      const ue = Ue(L.input.payload);
      if (!Fe(ue))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${L.input.type}' payload must be a plain object`,
          logicalClock: oe,
          emittedEvents: X,
          emittedFacts: W,
          stageCues: fe
        };
      const K = Se({
        eventId: Lo(
          "evt",
          `${w}:${q}:${M}:${L.sourcePluginId}:${L.input.type}:${L.hop}`,
          ce++
        ),
        sourcePluginId: L.sourcePluginId,
        hop: L.hop,
        type: L.input.type,
        ...L.input.targetPluginId !== void 0 ? { targetPluginId: L.input.targetPluginId } : {},
        payload: ue
      });
      X.push(K), K.type === To && (oe = Kx(oe, K.payload));
      const de = [];
      if (K.targetPluginId !== void 0) {
        const he = m.get(K.targetPluginId), ye = g.get(K.targetPluginId);
        he && he.handleEvent && (ye == null ? void 0 : ye.status) !== "circuit_open" && f.isModuleActive(he.id) && de.push(he.id);
      } else {
        const he = [...m.keys()].sort();
        for (const ye of he) {
          if (ye === K.sourcePluginId)
            continue;
          const T = m.get(ye), B = g.get(ye);
          T && T.handleEvent && (B == null ? void 0 : B.status) !== "circuit_open" && f.isModuleActive(ye) && de.push(ye);
        }
      }
      for (const he of de) {
        const ye = m.get(he);
        if (!ye || !ye.handleEvent)
          continue;
        const T = Object.prototype.hasOwnProperty.call(A, he) ? Se(Ue(A[he])) : Se(Ue(ye.resolveBaseState(null).ok ? ye.resolveBaseState(null).state : {})), B = k(
          A,
          oe,
          w,
          q,
          M
        );
        let ae;
        try {
          ae = ye.handleEvent(T, K, B);
        } catch (O) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${he}' threw in handleEvent('${K.type}'): ${Ml(O)}`,
            logicalClock: oe,
            emittedEvents: X,
            emittedFacts: W,
            stageCues: fe
          };
        }
        if (ae.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: ae.reason,
            logicalClock: oe,
            emittedEvents: X,
            emittedFacts: W,
            stageCues: fe
          };
        const ee = At(ae.nextState);
        if (!ee.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${he}' produced non-serializable state at ${ee.path}: ${ee.detail}`,
            logicalClock: oe,
            emittedEvents: X,
            emittedFacts: W,
            stageCues: fe
          };
        if (A[he] = Se(Ue(ae.nextState)), ae.cues && ae.cues.length > 0) {
          const O = Ss(ae.cues);
          if (!O.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${he}' emitted invalid StageCue: ${O.message}`,
              logicalClock: oe,
              emittedEvents: X,
              emittedFacts: W,
              stageCues: fe
            };
          fe.push(...O.cues);
        }
        if (ae.actionFacts && ae.actionFacts.length > 0) {
          const O = Lv(
            ae.actionFacts,
            he,
            `event:${K.type}`,
            M,
            G,
            w,
            q,
            Z
          );
          Z += O.length, W.push(...O);
        }
        if (ae.events && ae.events.length > 0)
          for (const O of ae.events)
            ne.push({
              sourcePluginId: he,
              hop: K.hop + 1,
              input: O
            });
      }
    }
    return {
      ok: !0,
      logicalClock: oe,
      emittedEvents: X,
      emittedFacts: W,
      stageCues: fe
    };
  }, $ = (C, A, I) => {
    const w = A ?? (C == null ? void 0 : C.meta.turnUid) ?? "", q = I ?? (C == null ? void 0 : C.meta.swipeUid) ?? "", M = d.isCompatibleWith(w, q) ? d.getDraft() : null, G = {};
    if (C)
      for (const ne of Object.keys(C.namespaces))
        G[ne] = Ue(C.namespaces[ne]);
    if (M)
      for (const ne of Object.keys(M.draftNamespaces))
        G[ne] = Ue(M.draftNamespaces[ne]);
    for (const [ne, oe] of m.entries())
      if (!Object.prototype.hasOwnProperty.call(G, ne)) {
        const X = oe.resolveBaseState(C);
        X.ok && At(X.state).ok && (G[ne] = Ue(X.state));
      }
    const te = M ? { ...M.logicalClock } : C != null && C.meta.logicalClock ? { ...C.meta.logicalClock } : { ...$v };
    return { namespaces: G, logicalClock: te, compatibleDraft: M };
  }, J = (C) => {
    var he, ye;
    const A = $(
      C.baseEnvelope,
      C.baseTurnUid,
      C.baseSwipeUid
    ), I = Se(Ue(A.namespaces)), w = Se({ ...A.logicalClock }), q = (((he = A.compatibleDraft) == null ? void 0 : he.actionSeq) ?? 0) + 1, M = (T, B) => ({
      ok: !1,
      failureCode: T,
      reason: B,
      draftNamespaces: I,
      logicalClock: w,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: d.getDraft()
    }), G = C.params ?? {}, te = At(G);
    if (!te.ok)
      return M(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${te.path}: ${te.detail}`
      );
    const ne = Se(Ue(G)), oe = Ue(A.namespaces);
    let X = { ...A.logicalClock };
    const W = [], fe = [], ce = [];
    if (C.pluginId === "kernel" && C.actionType === To)
      W.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: To,
          payload: ne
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
      const ae = Se(Ue(oe[C.pluginId])), ee = k(
        oe,
        X,
        C.baseTurnUid,
        C.baseSwipeUid,
        q
      );
      let O;
      try {
        O = T.handleAction(ae, C.actionType, ne, ee);
      } catch (be) {
        return M("PLUGIN_EXCEPTION", Ml(be));
      }
      if (O.rejected === !0)
        return M("TRANSACTION_REJECTED", O.reason);
      const me = At(O.nextState);
      if (!me.ok)
        return M(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${me.path}: ${me.detail}`
        );
      if (oe[C.pluginId] = Se(Ue(O.nextState)), O.cues && O.cues.length > 0) {
        const be = Ss(O.cues);
        if (!be.ok)
          return M("NON_SERIALIZABLE_STATE", be.message);
        ce.push(...be.cues);
      }
      if (O.actionFacts && O.actionFacts.length > 0 && fe.push(
        ...Lv(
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
        for (const be of O.events)
          W.push({
            sourcePluginId: C.pluginId,
            hop: 1,
            input: be
          });
    }
    const Z = E(
      W,
      oe,
      X,
      C.baseTurnUid,
      C.baseSwipeUid,
      q,
      C.nowMs,
      fe.length
    );
    if (!Z.ok)
      return M(
        Z.failureCode ?? "TRANSACTION_REJECTED",
        Z.reason ?? "Event cascade rejected"
      );
    X = Z.logicalClock;
    const L = Se([...fe, ...Z.emittedFacts]), Q = Se([...ce, ...Z.stageCues]), ue = Se(
      Ue(oe)
    ), K = Se({ ...X });
    let de = d.getDraft();
    return C.persistToStagedDraft !== !1 && (de = d.commitDraftStep({
      baseTurnUid: C.baseTurnUid,
      baseSwipeUid: C.baseSwipeUid,
      updatedAtMs: C.nowMs,
      activeRealmId: ((ye = f.getActiveRealm()) == null ? void 0 : ye.realmId) ?? null,
      logicalClock: K,
      draftNamespaces: ue,
      appendedFacts: L
    })), {
      ok: !0,
      draftNamespaces: ue,
      logicalClock: K,
      emittedEvents: Se(Z.emittedEvents),
      emittedFacts: L,
      stageCues: Q,
      stagedDraft: de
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
      m.set(C.id, Px(C, A)), g.set(C.id, {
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
      for (const [I, w] of m.entries()) {
        const q = g.get(I);
        if ((q == null ? void 0 : q.status) !== "circuit_open" && f.isModuleActive(I) && Object.prototype.hasOwnProperty.call(C.namespaces, I))
          try {
            A[I] = w.formatSummary(C.namespaces[I]);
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
        actionType: To,
        params: A,
        baseEnvelope: C.baseEnvelope,
        baseTurnUid: C.baseTurnUid,
        baseSwipeUid: C.baseSwipeUid,
        nowMs: C.nowMs,
        ...C.persistToStagedDraft !== void 0 ? { persistToStagedDraft: C.persistToStagedDraft } : {}
      });
    },
    assembleContext(C) {
      var ne, oe, X;
      const A = $(
        C.baseEnvelope,
        ((ne = C.baseEnvelope) == null ? void 0 : ne.meta.turnUid) ?? "",
        ((oe = C.baseEnvelope) == null ? void 0 : oe.meta.swipeUid) ?? ""
      ), I = f.getOrderedActiveModuleIds(p()), w = S(A.namespaces, A.logicalClock), q = [], M = [], G = {};
      for (const W of I) {
        const fe = m.get(W);
        if (fe && (fe.gmPrompt && fe.gmPrompt.trim().length > 0 && q.push({
          pluginId: W,
          order: fe.manifest.order,
          gmPrompt: fe.gmPrompt
        }), Object.prototype.hasOwnProperty.call(A.namespaces, W))) {
          const ce = Se(Ue(A.namespaces[W]));
          try {
            const Z = fe.formatSummary(ce);
            Z.trim().length > 0 && (G[W] = Z);
          } catch {
          }
          if (fe.buildCodexEntries)
            try {
              const Z = fe.buildCodexEntries(ce, w);
              Array.isArray(Z) && M.push(...Z);
            } catch {
            }
        }
      }
      const te = C.includeDicePool ? Rx({
        turnUid: C.turnUid,
        swipeUid: C.swipeUid
      }) : null;
      return Bx({
        activeModulePrompts: q,
        activeRealm: f.getActiveRealm(),
        ...C.recentMessages ? { recentMessages: C.recentMessages } : {},
        ...C.queryText !== void 0 ? { queryText: C.queryText } : {},
        dynamicCodexEntries: M,
        ...C.staticWorldbookEntries ? { staticWorldbookEntries: C.staticWorldbookEntries } : {},
        activeSummaries: G,
        pendingFacts: ((X = A.compatibleDraft) == null ? void 0 : X.pendingFacts) ?? [],
        logicalClock: Uv(A.logicalClock) ? A.logicalClock : null,
        dicePool: te,
        ...C.denoiseRules ? { denoiseRules: C.denoiseRules } : {},
        ...C.maxCodexBytes !== void 0 ? { maxCodexBytes: C.maxCodexBytes } : {},
        ...C.codexScanWindow !== void 0 ? { codexScanWindow: C.codexScanWindow } : {}
      });
    },
    buildDeclarativePanels(C) {
      const A = $(
        C,
        (C == null ? void 0 : C.meta.turnUid) ?? "",
        (C == null ? void 0 : C.meta.swipeUid) ?? ""
      ), I = f.getOrderedActiveModuleIds(p()), w = S(A.namespaces, A.logicalClock), q = [];
      for (const M of I) {
        const G = m.get(M);
        if (!(!G || !G.buildDeclarativePanel) && Object.prototype.hasOwnProperty.call(A.namespaces, M))
          try {
            const te = Se(Ue(A.namespaces[M])), ne = G.buildDeclarativePanel(te, w);
            if (ne !== null && At(ne).ok) {
              const X = Se(Ue(ne));
              q.push({
                spec: X,
                order: ne.order ?? G.manifest.order
              });
            }
          } catch {
          }
      }
      return q.sort((M, G) => M.order !== G.order ? M.order - G.order : M.spec.pluginId < G.spec.pluginId ? -1 : M.spec.pluginId > G.spec.pluginId ? 1 : 0), Se(q.map((M) => M.spec));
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
      const A = C.ancestorState ? Se({
        meta: {
          ...C.ancestorState.meta,
          schemaVersions: { ...C.ancestorState.meta.schemaVersions }
        },
        namespaces: Ue(C.ancestorState.namespaces)
      }) : null, I = (A == null ? void 0 : A.meta.turnUid) ?? "", w = (A == null ? void 0 : A.meta.swipeUid) ?? "", q = d.isCompatibleWith(I, w) ? d.getDraft() : null;
      let M = q ? { ...q.logicalClock } : A != null && A.meta.logicalClock ? { ...A.meta.logicalClock } : { ...$v };
      const G = [], te = [], ne = C.rawDeltas ?? {}, oe = [], X = {}, W = {}, fe = [...m.values()];
      for (const O of fe) {
        const me = g.get(O.id), be = O.manifest.criticality === "optional";
        if ((me == null ? void 0 : me.status) === "circuit_open") {
          te.push(O.id), q && Object.prototype.hasOwnProperty.call(q.draftNamespaces, O.id) ? (X[O.id] = Ue(q.draftNamespaces[O.id]), W[O.id] = O.schemaVersion) : A && Object.prototype.hasOwnProperty.call(A.namespaces, O.id) && (X[O.id] = Ue(A.namespaces[O.id]), W[O.id] = A.meta.schemaVersions[O.id] ?? O.schemaVersion);
          continue;
        }
        if (!f.isModuleActive(O.id)) {
          q && Object.prototype.hasOwnProperty.call(q.draftNamespaces, O.id) ? (X[O.id] = Ue(q.draftNamespaces[O.id]), W[O.id] = O.schemaVersion) : A && Object.prototype.hasOwnProperty.call(A.namespaces, O.id) && (X[O.id] = Ue(A.namespaces[O.id]), W[O.id] = A.meta.schemaVersions[O.id] ?? O.schemaVersion);
          continue;
        }
        const ie = O.resolveBaseState(
          A,
          q == null ? void 0 : q.draftNamespaces
        );
        if (!ie.ok) {
          G.push({
            pluginId: O.id,
            phase: ie.phase,
            message: ie.message
          }), y(O.id, ie.message, C.updatedAtMs), A && Object.prototype.hasOwnProperty.call(A.namespaces, O.id) && (X[O.id] = Ue(A.namespaces[O.id]), W[O.id] = A.meta.schemaVersions[O.id] ?? O.schemaVersion);
          continue;
        }
        const pe = At(ie.state);
        if (!pe.ok) {
          const Te = `Non-serializable base state at ${pe.path}: ${pe.detail}`;
          G.push({
            pluginId: O.id,
            phase: "serialize",
            message: Te
          }), y(O.id, Te, C.updatedAtMs);
          continue;
        }
        const Ce = Se(Ue(ie.state)), at = Object.prototype.hasOwnProperty.call(ne, O.id);
        if (O.manifest.extractionMode === "none" && !at) {
          X[O.id] = Ce, W[O.id] = O.schemaVersion, oe.push({
            entry: O,
            frozenBaseState: Ce,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const ft = at ? ne[O.id] : {};
        let lt;
        try {
          const Te = O.validateDelta(ft);
          if (!Te.ok) {
            if (G.push({
              pluginId: O.id,
              phase: "validate",
              message: Te.message
            }), be) {
              y(O.id, Te.message, C.updatedAtMs), X[O.id] = Ce, W[O.id] = O.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: G,
              skippedCircuitOpenPlugins: te,
              circuitStates: v()
            };
          }
          lt = Te.value;
        } catch (Te) {
          const pt = Ml(Te);
          G.push({
            pluginId: O.id,
            phase: "validate",
            message: pt
          }), y(O.id, pt, C.updatedAtMs), X[O.id] = Ce, W[O.id] = O.schemaVersion;
          continue;
        }
        const He = At(lt);
        if (!He.ok) {
          const Te = `Non-serializable validated delta at ${He.path}: ${He.detail}`;
          if (G.push({
            pluginId: O.id,
            phase: "validate",
            message: Te
          }), be) {
            y(O.id, Te, C.updatedAtMs), X[O.id] = Ce, W[O.id] = O.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: G,
            skippedCircuitOpenPlugins: te,
            circuitStates: v()
          };
        }
        oe.push({
          entry: O,
          frozenBaseState: Ce,
          validatedDelta: Se(Ue(lt)),
          skipReduce: !1
        });
      }
      const ce = /* @__PURE__ */ new Set(), Z = [], L = [], Q = {};
      for (const O of oe)
        Q[O.entry.id] = O.frozenBaseState;
      for (const O of oe) {
        if (O.skipReduce) {
          ce.add(O.entry.id);
          continue;
        }
        const me = O.entry.manifest.criticality === "optional";
        try {
          let be;
          if (O.entry.reduceV2) {
            const pe = k(
              Q,
              M,
              C.turnUid,
              C.swipeUid,
              0
            ), Ce = O.entry.reduceV2(
              O.frozenBaseState,
              O.validatedDelta,
              pe
            );
            if (Qx(Ce)) {
              if (Ce.rejected === !0) {
                if (G.push({
                  pluginId: O.entry.id,
                  phase: "reduce",
                  message: Ce.reason
                }), me) {
                  y(O.entry.id, Ce.reason, C.updatedAtMs), X[O.entry.id] = O.frozenBaseState, W[O.entry.id] = O.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: !1,
                  stageCues: [],
                  pluginErrors: G,
                  skippedCircuitOpenPlugins: te,
                  circuitStates: v()
                };
              }
              if (be = Ce.nextState, Ce.cues && Ce.cues.length > 0) {
                const at = Ss(Ce.cues);
                at.ok && L.push(...at.cues);
              }
              if (Ce.events && Ce.events.length > 0)
                for (const at of Ce.events)
                  Z.push({
                    sourcePluginId: O.entry.id,
                    hop: 1,
                    input: at
                  });
            } else
              be = Ce;
          } else
            be = O.entry.reduce(
              O.frozenBaseState,
              O.validatedDelta,
              o
            );
          const ie = At(be);
          if (!ie.ok) {
            const pe = `Non-serializable reduced state at ${ie.path}: ${ie.detail}`;
            G.push({
              pluginId: O.entry.id,
              phase: "serialize",
              message: pe
            }), y(O.entry.id, pe, C.updatedAtMs), X[O.entry.id] = O.frozenBaseState, W[O.entry.id] = O.entry.schemaVersion;
            continue;
          }
          X[O.entry.id] = Se(Ue(be)), W[O.entry.id] = O.entry.schemaVersion, ce.add(O.entry.id);
        } catch (be) {
          const ie = Ml(be);
          G.push({
            pluginId: O.entry.id,
            phase: "reduce",
            message: ie
          }), y(O.entry.id, ie, C.updatedAtMs), X[O.entry.id] = O.frozenBaseState, W[O.entry.id] = O.entry.schemaVersion;
        }
      }
      if (C.clockTick) {
        const O = {};
        C.clockTick.turnsDelta !== void 0 && (O.turnsDelta = C.clockTick.turnsDelta), C.clockTick.hoursDelta !== void 0 && (O.hoursDelta = C.clockTick.hoursDelta), C.clockTick.minutesDelta !== void 0 && (O.minutesDelta = C.clockTick.minutesDelta), C.clockTick.reason !== void 0 && (O.reason = C.clockTick.reason), Z.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: To,
            payload: O
          }
        });
      }
      if (Z.length > 0) {
        const O = E(
          Z,
          X,
          M,
          C.turnUid,
          C.swipeUid,
          0,
          C.updatedAtMs,
          0
        );
        if (!O.ok)
          return G.push({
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
            pluginErrors: G,
            skippedCircuitOpenPlugins: te,
            circuitStates: v()
          };
        M = O.logicalClock, L.push(...O.stageCues);
      }
      const ue = Object.keys(X).sort(), K = {}, de = {};
      for (const O of ue) {
        K[O] = X[O];
        const me = W[O];
        me !== void 0 && (de[O] = me);
      }
      const he = f.getActiveRealm(), ye = [...m.keys()].some(
        (O) => !f.isModuleActive(O)
      ), T = f.getOrderedActiveModuleIds(p()), B = Uv(M) || (A == null ? void 0 : A.meta.logicalClock) !== void 0, ae = Se({
        meta: {
          turnUid: C.turnUid,
          swipeUid: C.swipeUid,
          contentFingerprint: ea(C.content),
          status: "committed",
          updatedAtMs: C.updatedAtMs,
          schemaVersions: de,
          ...he !== null ? { activeRealmId: he.realmId } : {},
          ...ye || he !== null ? { enabledModuleIds: T } : {},
          ...B ? { logicalClock: M } : {}
        },
        namespaces: K
      }), ee = i.encode(ae);
      if (!ee.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: ee,
          budgetWarning: ee.warning,
          stageCues: [],
          pluginErrors: G,
          skippedCircuitOpenPlugins: te,
          circuitStates: v()
        };
      q !== null && d.consumeIfCompatible(I, w);
      for (const O of oe) {
        const me = O.entry.id;
        if (ce.has(me)) {
          if (!O.entry.postCommit) {
            x(me);
            continue;
          }
          try {
            const be = O.entry.postCommit(
              ae.namespaces,
              o
            ), ie = Ss(be);
            if (!ie.ok) {
              G.push({
                pluginId: me,
                phase: "postCommit",
                message: ie.message
              }), y(me, ie.message, C.updatedAtMs);
              continue;
            }
            L.push(...ie.cues), x(me);
          } catch (be) {
            const ie = Ml(be);
            G.push({
              pluginId: me,
              phase: "postCommit",
              message: ie
            }), y(me, ie, C.updatedAtMs);
          }
        }
      }
      return C.token !== void 0 && c.completeToken(C.token), {
        status: "committed",
        envelope: ae,
        encodeResult: ee,
        budgetWarning: ee.warning,
        stageCues: Se(L),
        pluginErrors: G,
        skippedCircuitOpenPlugins: te,
        circuitStates: v()
      };
    },
    dispose() {
      d.discard(), c.dispose();
    }
  };
}
function Wx(a, o, i, s, c) {
  return {
    chatId: a,
    sendDate: o,
    normalizedContentFingerprint: ea(i),
    envelope: s,
    savedAtMs: c
  };
}
function If(a, o, i = Pf) {
  const s = Math.max(1, Math.floor(i)), c = a.filter((m) => m.chatId !== o.chatId), d = a.filter((m) => m.chatId === o.chatId).concat(o).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-s);
  return [...c, ...d];
}
function e1(a, o, i = qf, s = Pf) {
  const c = If(a, o, s), f = Math.max(1, Math.floor(i));
  return [...c].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-f);
}
function t1(a, o) {
  return a === null ? !0 : a.meta.updatedAtMs < o.meta.updatedAtMs;
}
function n1(a, o, i, s) {
  if (a.chatId !== o)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: a
    };
  const f = (s ?? Hs()).decode(a.envelope);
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
    const y = v.swipes && v.activeSwipeIndex >= 0 && v.activeSwipeIndex < v.swipes.length ? v.swipes[v.activeSwipeIndex] : void 0, x = (y == null ? void 0 : y.sendDate) ?? v.sendDate, S = (y == null ? void 0 : y.content) ?? v.content, k = ea(S);
    if (x === a.sendDate && k === a.normalizedContentFingerprint) {
      d = v.messageIndex, m = v.activeSwipeIndex, g = "active", p = y ? y.existingEnvelope : v.existingEnvelope;
      break;
    }
    if (v.swipes && v.swipes.length > 0) {
      for (let E = 0; E < v.swipes.length; E++) {
        if (E === v.activeSwipeIndex)
          continue;
        const $ = v.swipes[E];
        if (!$)
          continue;
        const J = $.sendDate ?? v.sendDate, C = ea($.content);
        if (J === a.sendDate && C === a.normalizedContentFingerprint) {
          d = v.messageIndex, m = E, g = "swipe_scan", p = $.existingEnvelope;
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
  } : t1(p, f) ? {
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
function a1(a, o, i, s) {
  const c = Hs(), f = [], d = /* @__PURE__ */ new Map();
  for (const m of a) {
    const g = n1(m, o, i, c);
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
const l1 = Se({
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
}), i1 = Se({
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
}), o1 = Se({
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
}), r1 = Se({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), s1 = Se({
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
  promptStoreKey: Ls,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), u1 = Se({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
Se({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: l1,
  probeB: i1,
  probeC: o1,
  probeD: r1,
  probeE: s1,
  probeF: u1
});
const Vf = 200, c1 = 2e3, f1 = 4e3;
function Ea(a, o, i = f1) {
  const s = a[o];
  if (typeof s != "string") return "";
  const c = s.trim();
  return c.length <= i ? c : c.slice(0, i);
}
function Gf(a, o, i) {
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
function Np(a) {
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
function Mp(a, o) {
  let i = [];
  if (Array.isArray(a))
    i = a;
  else if (Fe(a))
    i = Object.values(a);
  else
    return [];
  const s = [];
  for (let c = 0; c < i.length; c++) {
    if (s.length >= Vf) {
      o.push(`Worldbook entries capped at ${Vf}`);
      break;
    }
    const f = i[c];
    if (!Fe(f)) continue;
    const d = Ea(f, "content", c1);
    if (!d) continue;
    const m = Array.isArray(f.keys) ? Gf(f.keys, 32, 64) : Gf(f.key, 32, 64), g = Ea(f, "comment", 128) || Ea(f, "name", 128) || `entry_${c}`, p = f.uid ?? f.id, v = typeof p == "string" || typeof p == "number" ? String(p) : `wb_${Uo(`${g}:${d}`).slice(0, 8)}`, y = typeof f.enabled == "boolean" ? f.enabled : typeof f.disable == "boolean" ? !f.disable : !0, x = !!f.constant, S = f.order ?? f.insertion_order, k = typeof S == "number" && Number.isFinite(S) ? Math.floor(S) : c;
    s.push({
      uid: v,
      keys: m,
      comment: g,
      content: d,
      enabled: y,
      constant: x,
      order: k
    });
  }
  return s.sort((c, f) => c.order - f.order), s;
}
function d1(a) {
  const o = Np(a);
  if (!o.ok) return o;
  if (!Fe(o.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const i = o.value, s = [];
  let c = "legacy_v1", f = i;
  i.spec === "chara_card_v3" && Fe(i.data) ? (c = "chara_card_v3", f = i.data) : (i.spec === "chara_card_v2" && Fe(i.data) || Fe(i.data) && typeof i.data.name == "string") && (c = "chara_card_v2", f = i.data);
  const d = Ea(f, "name", 128);
  if (!d)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = Ea(f, "description"), g = Ea(f, "personality"), p = Ea(f, "scenario"), v = Ea(f, "first_mes"), y = Gf(f.tags, 32, 48);
  let x = [];
  Fe(f.character_book) && (x = Mp(f.character_book.entries, s));
  const S = `char_${Uo(`${c}:${d}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: Se({
      spec: c,
      characterId: S,
      name: d,
      description: m,
      personality: g,
      scenario: p,
      firstMessage: v,
      tags: y,
      embeddedLoreEntries: x
    }),
    warnings: s
  };
}
function m1(a) {
  const o = Np(a);
  if (!o.ok) return o;
  const i = [];
  let s = "Imported Worldbook", c = null;
  if (Array.isArray(o.value))
    c = o.value;
  else if (Fe(o.value)) {
    const g = Ea(o.value, "name", 128);
    g && (s = g), c = o.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const f = Mp(c, i);
  if (f.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const d = f.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Uo(`${s}:${d}`)}`;
  return {
    ok: !0,
    data: Se({
      worldId: m,
      name: s,
      entries: f
    }),
    warnings: i
  };
}
function g1(a) {
  var g, p, v, y, x, S, k, E;
  const o = [], i = /* @__PURE__ */ new Set(), s = ($) => {
    if ($)
      for (const J of $)
        J.enabled && (i.has(J.uid) || (i.add(J.uid), o.push(J)));
  };
  s((g = a.worldbook) == null ? void 0 : g.entries), s((p = a.card) == null ? void 0 : p.embeddedLoreEntries), o.sort(($, J) => $.order - J.order);
  const c = o.slice(0, Vf).map(($) => `${$.keys.length > 0 ? `[${$.keys.join(", ")}] ` : ""}${$.comment}: ${$.content}`), f = a.worldIdOverride ?? ((v = a.worldbook) == null ? void 0 : v.worldId) ?? (a.card ? `world_from_${a.card.characterId}` : "world_default"), d = a.characterIdOverride ?? ((y = a.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((x = a.card) == null ? void 0 : x.spec) ?? "worldbook_only",
    characterName: ((S = a.card) == null ? void 0 : S.name) ?? "",
    worldbookName: ((k = a.worldbook) == null ? void 0 : k.name) ?? "",
    scenario: ((E = a.card) == null ? void 0 : E.scenario) ?? "",
    tags: a.card ? [...a.card.tags] : [],
    activeLoreCount: c.length
  };
  return Se({
    worldId: f,
    characterId: d,
    loreEntries: c,
    metadata: m
  });
}
const h1 = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function Dp(a) {
  return h1;
}
let Tf;
// @__NO_SIDE_EFFECTS__
function v1(a) {
  return Tf == null ? void 0 : Tf.get(a);
}
let Nf;
// @__NO_SIDE_EFFECTS__
function p1(a) {
  return Nf == null ? void 0 : Nf.get(a);
}
let Mf;
// @__NO_SIDE_EFFECTS__
function y1(a, o) {
  var i;
  return (i = Mf == null ? void 0 : Mf.get(a)) == null ? void 0 : i.get(o);
}
// @__NO_SIDE_EFFECTS__
function b1(a) {
  var i, s;
  const o = typeof a;
  return o === "string" ? `"${a}"` : o === "number" || o === "bigint" || o === "boolean" ? `${a}` : o === "object" || o === "function" ? (a && ((s = (i = Object.getPrototypeOf(a)) == null ? void 0 : i.constructor) == null ? void 0 : s.name)) ?? "null" : o;
}
function Di(a, o, i, s, c) {
  const f = c && "input" in c ? c.input : i.value, d = (c == null ? void 0 : c.expected) ?? a.expects ?? null, m = (c == null ? void 0 : c.received) ?? /* @__PURE__ */ b1(f), g = {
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
  }, p = a.kind === "schema", v = (c == null ? void 0 : c.message) ?? a.message ?? /* @__PURE__ */ y1(a.reference, g.lang) ?? (p ? /* @__PURE__ */ p1(g.lang) : null) ?? s.message ?? /* @__PURE__ */ v1(g.lang);
  v !== void 0 && (g.message = typeof v == "function" ? v(g) : v), p && (i.typed = !1), i.issues ? i.issues.push(g) : i.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function x1(a, o) {
  return Object.prototype.hasOwnProperty.call(a, o) && o !== "__proto__" && o !== "prototype" && o !== "constructor";
}
function Xo(a) {
  return a["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (o) => a["~run"]({ value: o }, /* @__PURE__ */ Dp())
  }, a;
}
// @__NO_SIDE_EFFECTS__
function kp(a, o) {
  return {
    kind: "validation",
    type: "max_length",
    reference: kp,
    async: !1,
    expects: `<=${a}`,
    requirement: a,
    message: o,
    "~run"(i, s) {
      return i.typed && i.value.length > this.requirement && Di(this, "length", i, s, { received: `${i.value.length}` }), i;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Op(a, o) {
  return {
    kind: "validation",
    type: "min_length",
    reference: Op,
    async: !1,
    expects: `>=${a}`,
    requirement: a,
    message: o,
    "~run"(i, s) {
      return i.typed && i.value.length < this.requirement && Di(this, "length", i, s, { received: `${i.value.length}` }), i;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function S1(a, o, i) {
  return typeof a.fallback == "function" ? a.fallback(o, i) : a.fallback;
}
// @__NO_SIDE_EFFECTS__
function E1(a, o, i) {
  return typeof a.default == "function" ? a.default(o, i) : a.default;
}
// @__NO_SIDE_EFFECTS__
function wp(a, o) {
  return Xo({
    kind: "schema",
    type: "object",
    reference: wp,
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
            const p = g ? c[d] : /* @__PURE__ */ E1(m), v = m["~run"]({ value: p }, s);
            if (v.issues) {
              const y = {
                type: "object",
                origin: "value",
                input: c,
                key: d,
                value: p
              };
              for (const x of v.issues)
                x.path ? x.path.unshift(y) : x.path = [y], (f = i.issues) == null || f.push(x);
              if (i.issues || (i.issues = v.issues), s.abortEarly) {
                i.typed = !1;
                break;
              }
            }
            v.typed || (i.typed = !1), i.value[d] = v.value;
          } else if (m.fallback !== void 0) i.value[d] = /* @__PURE__ */ S1(m);
          else if (m.type !== "exact_optional" && m.type !== "optional" && m.type !== "nullish" && (Di(this, "key", i, s, {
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
      } else Di(this, "type", i, s);
      return i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Rp(a, o, i) {
  return Xo({
    kind: "schema",
    type: "record",
    reference: Rp,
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
        for (const g in f) if (/* @__PURE__ */ x1(f, g)) {
          const p = f[g], v = this.key["~run"]({ value: g }, c);
          if (v.issues) {
            const x = {
              type: "object",
              origin: "key",
              input: f,
              key: g,
              value: p
            };
            for (const S of v.issues)
              S.path = [x], (d = s.issues) == null || d.push(S);
            if (s.issues || (s.issues = v.issues), c.abortEarly) {
              s.typed = !1;
              break;
            }
          }
          const y = this.value["~run"]({ value: p }, c);
          if (y.issues) {
            const x = {
              type: "object",
              origin: "value",
              input: f,
              key: g,
              value: p
            };
            for (const S of y.issues)
              S.path ? S.path.unshift(x) : S.path = [x], (m = s.issues) == null || m.push(S);
            if (s.issues || (s.issues = y.issues), c.abortEarly) {
              s.typed = !1;
              break;
            }
          }
          (!v.typed || !y.typed) && (s.typed = !1), v.typed && (s.value[v.value] = y.value);
        }
      } else Di(this, "type", s, c);
      return s;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function jp(a) {
  return Xo({
    kind: "schema",
    type: "string",
    reference: jp,
    expects: "string",
    async: !1,
    message: a,
    "~run"(o, i) {
      return typeof o.value == "string" ? o.typed = !0 : Di(this, "type", o, i), o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function zp() {
  return Xo({
    kind: "schema",
    type: "unknown",
    reference: zp,
    expects: "unknown",
    async: !1,
    "~run"(a) {
      return a.typed = !0, a;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function _1(...a) {
  return Xo({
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
function C1(a, o, i) {
  const s = a["~run"]({ value: o }, /* @__PURE__ */ Dp());
  return {
    typed: s.typed,
    success: !s.issues,
    output: s.value,
    issues: s.issues
  };
}
function A1(a) {
  let o = a.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const i = /<\/think>/gi;
  let s = -1;
  for (let f = i.exec(o); f !== null; f = i.exec(o))
    s = f.index + f[0].length;
  s >= 0 && (o = o.slice(s));
  const c = o.search(/<think\b[^>]*>/i);
  return c >= 0 && (o = o.slice(0, c)), o.trim();
}
function T1(a) {
  var s;
  const o = [], i = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let c = i.exec(a); c !== null; c = i.exec(a)) {
    const f = (s = c[1]) == null ? void 0 : s.trim();
    f && f.length > 0 && o.push(f);
  }
  return o;
}
function N1(a) {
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
const M1 = /* @__PURE__ */ wp({
  deltas: /* @__PURE__ */ Rp(
    /* @__PURE__ */ _1(/* @__PURE__ */ jp(), /* @__PURE__ */ Op(1), /* @__PURE__ */ kp(64)),
    /* @__PURE__ */ zp()
  )
});
function D1(a) {
  const o = /* @__PURE__ */ C1(M1, a);
  return o.success ? { ok: !0, data: o.output } : { ok: !1, reason: o.issues.map((s) => s.message).join("; ") || "Invalid sub-API envelope" };
}
function k1(a, o) {
  var d;
  let i;
  try {
    i = JSON.parse(a);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const s = D1(i);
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
function O1(a, o) {
  var y;
  const i = A1(a);
  if (i.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: i,
      candidateCount: 0
    };
  const s = /* @__PURE__ */ new Map();
  for (const x of o)
    s.set(x.id, x);
  let c = 0;
  const f = (x, S) => {
    let k = null;
    for (let E = x.length - 1; E >= 0; E--) {
      const $ = x[E];
      if (!$) continue;
      c++;
      const J = k1($, s);
      if (J.ok)
        return {
          hit: {
            ok: !0,
            stage: S,
            matchedSlice: $,
            deltas: J.deltas,
            candidateCount: c,
            optionalPluginErrors: J.optionalPluginErrors
          }
        };
      (!k || J.code === "PLUGIN_SCHEMA_INVALID") && (k = { code: J.code, reason: J.reason });
    }
    return { hit: null, error: k };
  }, d = T1(i), m = f(d, "fence");
  if (m.hit)
    return m.hit;
  const g = N1(i), p = f(g, "balanced_brace");
  if (p.hit)
    return p.hit;
  if (c === 0)
    return {
      ok: !1,
      code: "NO_JSON_CANDIDATE",
      reason: "No fenced JSON block or balanced {...} object found in sub-API reply",
      strippedText: i,
      candidateCount: 0
    };
  const v = ((y = m.error) == null ? void 0 : y.code) === "PLUGIN_SCHEMA_INVALID" ? m.error : p.error ?? m.error;
  return {
    ok: !1,
    code: v ? v.code : "ENVELOPE_INVALID",
    reason: v ? v.reason : "All JSON candidates failed validation",
    strippedText: i,
    candidateCount: c
  };
}
const w1 = 2e3, R1 = 4e3;
function $p(a) {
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
function Bv(a, o, i) {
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
function Es(a, o) {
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
function j1(a) {
  var I, w, q, M, G;
  const o = Math.max(128, a.maxAncestorSummaryChars ?? w1), i = Math.max(256, a.maxStoryChars ?? R1), s = Bv(a.ancestorSummary, o, !1), c = Bv(a.latestStory, i, !0), { extractable: f, skippedIds: d } = $p(a.plugins), m = f.map((te) => te.id), g = f.map((te) => {
    var W;
    const ne = Object.entries(te.extractionSpec.collectionCaps).map(([fe, ce]) => `${fe}<=${ce}`).join(", "), oe = ne.length > 0 ? ` [caps: ${ne}]` : "", X = ((W = te.manifest) == null ? void 0 : W.criticality) === "optional" ? " (optional)" : "";
    return `- "${te.id}"${X}: ${te.extractionSpec.promptHint}${oe}`;
  }), p = [];
  p.push(...Es(a.customPrompts, "slot1_head")), p.push(
    [
      "You are a deterministic RPG state extractor.",
      'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
      "Do not include prose, explanations, or markdown outside the JSON object.",
      "Only emit finite numbers within declared bounds and respect collection caps.",
      "Active plugin extraction specs:",
      ...g
    ].join(`
`)
  );
  const v = ((I = a.extraNote) == null ? void 0 : I.trim()) ?? "";
  v.length > 0 && p.push(`<user_custom_compiler_note>
${v}
</user_custom_compiler_note>`), p.push(...Es(a.customPrompts, "slot2_after_dsl"));
  const y = p.join(`

`), x = [];
  x.push(...Es(a.customPrompts, "slot3_before_scene"));
  const S = [
    "[ANCESTOR_STATE_SUMMARY]",
    s.value || "(initial state)"
  ], k = ((w = a.userInput) == null ? void 0 : w.trim()) ?? "";
  k.length > 0 && S.push("", "[USER_INPUT]", k), S.push("", "[LATEST_STORY_FLOOR]", c.value || "(empty story)"), x.push(S.join(`
`));
  const E = ((q = a.overrideHint) == null ? void 0 : q.trim()) ?? "";
  E.length > 0 && x.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${E}
</override_hint>`
  );
  const $ = ((M = a.tailLockPrompt) == null ? void 0 : M.trim()) ?? "";
  $.length > 0 && x.push($), x.push(...Es(a.customPrompts, "slot4_tail"));
  const J = ((G = a.repairFeedback) == null ? void 0 : G.trim()) ?? "";
  J.length > 0 && x.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${J}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}}。
</syntax_repair_feedback>`
  );
  const C = x.join(`

`), A = Wa(y) + Wa(C);
  return {
    systemPrompt: y,
    userPrompt: C,
    estimatedBytes: A,
    activePluginIds: m,
    skippedPluginIds: d,
    storyTruncated: c.truncated,
    summaryTruncated: s.truncated,
    hasOverrideHint: E.length > 0,
    hasRepairFeedback: J.length > 0
  };
}
const z1 = 20, $1 = 600;
function U1(a, o = $1) {
  return a.length <= o ? a : `${a.slice(0, o)}...(truncated ${a.length - o} chars)`;
}
function Up(a = z1) {
  const o = Math.max(1, a), i = [];
  let s = 0;
  return {
    record(c) {
      s++;
      const f = {
        ...c,
        id: `diag_${s}`,
        rawReplyPreview: U1(c.rawReplyPreview)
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
const L1 = 35e3, B1 = 2, H1 = 300;
function q1(a) {
  if (typeof a != "object" || a === null) return null;
  if ("status" in a) {
    const o = a.status;
    if (typeof o == "number" && Number.isFinite(o))
      return o;
  }
  return null;
}
function I1(a) {
  const o = a instanceof Error ? a.message : typeof a == "string" ? a : "Unknown sub-API error", i = o.toLowerCase(), s = q1(a);
  return a instanceof Error && a.name === "AbortError" || i.includes("abort") ? { kind: "aborted", retryable: !1, message: o } : s === 429 || i.includes("429") || i.includes("rate limit") || i.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: o } : s !== null && s >= 500 && s <= 599 || i.includes("network") || i.includes("fetch") || i.includes("econnreset") || i.includes("econnrefused") || i.includes("socket") || i.includes("temporarily unavailable") || i.includes("502") || i.includes("503") || i.includes("504") ? { kind: "network", retryable: !0, message: o } : { kind: "unknown", retryable: !1, message: o };
}
function V1(a, o, i) {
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
function G1(a) {
  const { scheduler: o } = a, i = a.createAbortController ?? Ff, s = a.timeoutMs ?? L1, c = a.debounceMs ?? Bs, f = Math.max(0, a.maxRetries ?? B1), d = Math.max(10, a.retryBaseDelayMs ?? H1), m = Math.max(0, Math.min(2, a.maxRepairAttempts ?? 0)), g = a.diagnostics ?? Up(), p = a.validateToken;
  let v = !1, y = null, x = null, S = null;
  function k(A) {
    if (v)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!A)
      return { valid: !0 };
    if (A.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (p) {
      const I = p(A);
      if (!I.valid)
        return {
          valid: !1,
          kind: I.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${I.reason}`
        };
    }
    return { valid: !0 };
  }
  function E(A, I, w, q, M, G) {
    return g.record({
      timestampMs: o.now(),
      ...A.token ? { floorTurnUid: A.token.floorTurnUid, swipeUid: A.token.swipeUid } : {},
      ...A.provider ? { provider: A.provider } : {},
      failureKind: I,
      reason: w,
      rawReplyPreview: q,
      attempts: M,
      elapsedMs: G
    });
  }
  async function $(A, I, w, q) {
    const M = i();
    let G = !1;
    const te = () => {
      M.abort(q.reason ?? "Outer signal aborted");
    };
    q.aborted ? M.abort(q.reason ?? "Outer signal aborted") : q.addEventListener("abort", te);
    let ne = null;
    try {
      const oe = new Promise((fe) => {
        ne = o.setTimeout(() => {
          G = !0, M.abort("SUBAPI_TIMEOUT"), fe({ timedOut: !0 });
        }, s);
      }), X = A({
        systemPrompt: I,
        userPrompt: w,
        signal: M.signal
      }).then((fe) => ({ timedOut: !1, response: fe })), W = await Promise.race([X, oe]);
      return W.timedOut || G ? (X.catch(() => {
      }), { timedOut: !0 }) : W;
    } finally {
      ne !== null && o.clearTimeout(ne), q.removeEventListener("abort", te);
    }
  }
  async function J(A, I) {
    var Q, ue;
    const w = o.now(), { extractable: q } = $p(A.plugins);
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
      const K = "No requestSubApi transport configured", de = E(A, "unknown", K, "", 0, o.now() - w);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: K,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: o.now() - w,
        diagnostic: de
      };
    }
    const G = k(A.token);
    if (!G.valid)
      return {
        ok: !1,
        failureKind: G.kind,
        reason: G.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: o.now() - w
      };
    if (I != null && I.aborted)
      return {
        ok: !1,
        failureKind: "token_invalidated",
        reason: "Superseded by newer request",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: o.now() - w
      };
    const te = i(), ne = () => te.abort("TOKEN_ABORTED"), oe = () => te.abort("SUPERSEDED");
    (Q = A.token) == null || Q.signal.addEventListener("abort", ne), I == null || I.addEventListener("abort", oe);
    const X = Math.max(
      0,
      Math.min(2, A.maxRepairAttempts ?? m)
    ), W = (K) => j1({
      ancestorSummary: A.ancestorSummary,
      latestStory: A.latestStory,
      plugins: q,
      ...A.provider ? { provider: A.provider } : {},
      ...A.maxAncestorSummaryChars !== void 0 ? { maxAncestorSummaryChars: A.maxAncestorSummaryChars } : {},
      ...A.maxStoryChars !== void 0 ? { maxStoryChars: A.maxStoryChars } : {},
      ...A.userInput !== void 0 ? { userInput: A.userInput } : {},
      ...A.overrideHint !== void 0 ? { overrideHint: A.overrideHint } : {},
      ...A.extraNote !== void 0 ? { extraNote: A.extraNote } : {},
      ...A.tailLockPrompt !== void 0 ? { tailLockPrompt: A.tailLockPrompt } : {},
      ...A.customPrompts ? { customPrompts: A.customPrompts } : {},
      ...K !== void 0 ? { repairFeedback: K } : {}
    });
    let fe = W(), ce = 0, Z = 0, L = 0;
    try {
      for (; ; ) {
        const K = k(A.token);
        if (!K.valid)
          return {
            ok: !1,
            failureKind: K.kind,
            reason: K.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ce,
            repairAttemptsUsed: L,
            elapsedMs: o.now() - w
          };
        if (I != null && I.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ce,
            repairAttemptsUsed: L,
            elapsedMs: o.now() - w
          };
        ce++;
        try {
          const de = await $(
            M,
            fe.systemPrompt,
            fe.userPrompt,
            te.signal
          );
          if (de.timedOut) {
            const B = o.now() - w, ae = `Sub-API request timed out after ${s}ms`, ee = E(A, "timeout", ae, "", ce, B);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: ae,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ce,
              repairAttemptsUsed: L,
              elapsedMs: B,
              diagnostic: ee
            };
          }
          const he = k(A.token);
          if (!he.valid)
            return {
              ok: !1,
              failureKind: he.kind,
              reason: he.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ce,
              repairAttemptsUsed: L,
              elapsedMs: o.now() - w
            };
          if (I != null && I.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ce,
              repairAttemptsUsed: L,
              elapsedMs: o.now() - w
            };
          const ye = O1(de.response.rawText, q), T = o.now() - w;
          if (!ye.ok) {
            if (L < X) {
              L++, fe = W(ye.reason);
              continue;
            }
            const B = E(
              A,
              "schema_invalid",
              ye.reason,
              de.response.rawText,
              ce,
              T
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: ye.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ce,
              repairAttemptsUsed: L,
              elapsedMs: T,
              diagnostic: B
            };
          }
          return {
            ok: !0,
            deltas: ye.deltas,
            stage: ye.stage,
            attempts: ce,
            repairAttemptsUsed: L,
            elapsedMs: T,
            channel: de.response.channel,
            optionalPluginErrors: ye.optionalPluginErrors
          };
        } catch (de) {
          const he = k(A.token);
          if (!he.valid)
            return {
              ok: !1,
              failureKind: he.kind,
              reason: he.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ce,
              repairAttemptsUsed: L,
              elapsedMs: o.now() - w
            };
          if (I != null && I.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ce,
              repairAttemptsUsed: L,
              elapsedMs: o.now() - w
            };
          const ye = I1(de);
          if (ye.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: ye.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ce,
              repairAttemptsUsed: L,
              elapsedMs: o.now() - w
            };
          if (ye.retryable && Z < f) {
            Z++;
            const ee = d * Math.pow(2, Z - 1);
            if (!await V1(o, ee, te.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: ce,
                repairAttemptsUsed: L,
                elapsedMs: o.now() - w
              };
            continue;
          }
          const B = o.now() - w, ae = E(
            A,
            ye.kind,
            ye.message,
            "",
            ce,
            B
          );
          return {
            ok: !1,
            failureKind: ye.kind,
            reason: ye.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: ce,
            repairAttemptsUsed: L,
            elapsedMs: B,
            diagnostic: ae
          };
        }
      }
    } finally {
      (ue = A.token) == null || ue.signal.removeEventListener("abort", ne), I == null || I.removeEventListener("abort", oe);
    }
  }
  function C(A = "Cancelled pending debounced sub-API request") {
    if (y !== null && (o.clearTimeout(y), y = null), x) {
      const I = x;
      x = null, I({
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
      }) : new Promise((I) => {
        x = I, y = o.setTimeout(() => {
          y = null, x = null;
          const w = i();
          S = w, J(A, w.signal).then((q) => {
            S === w && (S = null), I(q);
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
const Ds = 40, Yf = 20, Y1 = 2;
function tl(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function ct(a, o, i) {
  return typeof a == "number" && Number.isFinite(a) && a >= o && a <= i;
}
function Ca(a, o, i) {
  return typeof a == "string" && a.length >= o && a.length <= i;
}
function Xf(a) {
  return a <= -25 ? "hostile" : a >= 70 ? "bonded" : a >= 25 ? "friendly" : "neutral";
}
function Hv(a, o, i, s, c) {
  const f = s > c, d = a <= Math.floor(o * 0.2), m = i <= 0, g = [];
  return f && g.push("ENCUMBERED"), d && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: f, criticalHp: d, exhausted: m, derivedTags: g };
}
function X1(a) {
  if (!Array.isArray(a)) return [];
  const o = [];
  for (const i of a) {
    if (o.length >= Ds) break;
    if (!tl(i) || !Ca(i.id, 1, 64) || !Ca(i.name, 1, 64) || !ct(i.qty, 1, 9999))
      continue;
    const s = i.weight !== void 0 && ct(i.weight, 0, 500) ? i.weight : void 0;
    o.push({
      id: i.id,
      name: i.name,
      qty: Math.floor(i.qty),
      ...s !== void 0 ? { weight: s } : {}
    });
  }
  return o;
}
function K1(a) {
  if (!Array.isArray(a)) return [];
  const o = [];
  for (const i of a) {
    if (o.length >= Yf) break;
    if (!tl(i) || !Ca(i.actorId, 1, 64) || !Ca(i.name, 1, 64) || !ct(i.affinity, -100, 100))
      continue;
    const s = Math.round(i.affinity);
    o.push({
      actorId: i.actorId,
      name: i.name,
      affinity: s,
      tier: Xf(s)
    });
  }
  return o;
}
function Q1(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const o = [];
  for (const i of a) {
    if (!tl(i))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!Ca(i.id, 1, 64) || !Ca(i.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!ct(i.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (i.weight !== void 0 && !ct(i.weight, 0, 500))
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
function Z1(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const o = [];
  for (const i of a) {
    if (!tl(i))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!Ca(i.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!ct(i.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    o.push({ id: i.id, qty: Math.floor(i.qty) });
  }
  return { ok: !0, value: o };
}
function F1(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const o = [];
  for (const i of a) {
    if (!tl(i))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!Ca(i.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (i.name !== void 0 && !Ca(i.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!ct(i.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    o.push({
      actorId: i.actorId,
      ...i.name !== void 0 ? { name: i.name } : {},
      affinityDelta: i.affinityDelta
    });
  }
  return { ok: !0, value: o };
}
function P1(a) {
  return tl(a) && typeof a.hp == "number" && typeof a.maxHp == "number" && typeof a.encumbered == "boolean" && typeof a.criticalHp == "boolean" && typeof a.exhausted == "boolean";
}
function J1() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: Y1,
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
      if (!tl(a) || !ct(a.hp, 0, 9999) || !ct(a.maxHp, 1, 9999) || !ct(a.load, 0, 9999) || !ct(a.maxLoad, 1, 9999))
        return i;
      const s = Math.min(a.hp, a.maxHp), c = a.maxHp, f = ct(a.maxMp, 1, 9999) ? a.maxMp : i.maxMp, d = ct(a.mp, 0, f) ? a.mp : Math.min(i.mp, f), m = ct(a.maxStamina, 1, 9999) ? a.maxStamina : i.maxStamina, g = ct(a.stamina, 0, m) ? a.stamina : Math.min(i.stamina, m), p = ct(a.gold, 0, 9999999) ? Math.floor(a.gold) : i.gold, v = a.load, y = a.maxLoad, x = Hv(s, c, g, v, y);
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
        ...x,
        inventory: X1(a.inventory),
        relationships: K1(a.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Ds,
        relationships: Yf
      },
      validate(a) {
        if (!tl(a))
          return { ok: !1, reason: "Delta must be an object" };
        const o = a.hpDelta, i = a.mpDelta, s = a.staminaDelta, c = a.goldDelta, f = a.loadDelta;
        if (o !== void 0 && !ct(o, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (i !== void 0 && !ct(i, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (s !== void 0 && !ct(s, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (c !== void 0 && !ct(c, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (f !== void 0 && !ct(f, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let d;
        if (a.inventoryAdd !== void 0) {
          const p = Q1(a.inventoryAdd);
          if (!p.ok) return p;
          d = p.value;
        }
        let m;
        if (a.inventoryRemove !== void 0) {
          const p = Z1(a.inventoryRemove);
          if (!p.ok) return p;
          m = p.value;
        }
        let g;
        if (a.relationshipDeltas !== void 0) {
          const p = F1(a.relationshipDeltas);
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
          }) : g.size < Ds && g.set(S.id, {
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
          const E = k.qty - S.qty;
          E <= 0 ? g.delete(S.id) : g.set(S.id, { ...k, qty: E });
        }
      const p = [...g.values()], v = /* @__PURE__ */ new Map();
      for (const S of a.relationships)
        v.set(S.actorId, S);
      if (o.relationshipDeltas)
        for (const S of o.relationshipDeltas) {
          const k = v.get(S.actorId);
          if (k) {
            const E = Math.max(-100, Math.min(100, Math.round(k.affinity + S.affinityDelta)));
            v.set(S.actorId, {
              actorId: k.actorId,
              name: S.name ?? k.name,
              affinity: E,
              tier: Xf(E)
            });
          } else if (v.size < Yf) {
            const E = Math.max(-100, Math.min(100, Math.round(S.affinityDelta)));
            v.set(S.actorId, {
              actorId: S.actorId,
              name: S.name ?? S.actorId,
              affinity: E,
              tier: Xf(E)
            });
          }
        }
      const y = [...v.values()], x = Hv(s, a.maxHp, f, m, a.maxLoad);
      return {
        ...a,
        hp: s,
        mp: c,
        stamina: f,
        gold: d,
        load: m,
        ...x,
        inventory: p,
        relationships: y
      };
    },
    formatSummary(a) {
      const o = a.derivedTags.map((f) => `[${f}]`).join(" "), i = o.length > 0 ? ` ${o}` : "", s = a.inventory.length > 0 ? ` | Bag ${a.inventory.length}/${Ds}` : "", c = a.relationships.length > 0 ? ` | Rel ${a.relationships.map((f) => `${f.name}:${f.affinity}(${f.tier})`).join(",")}` : "";
      return `HP ${a.hp}/${a.maxHp} | MP ${a.mp}/${a.maxMp} | STA ${a.stamina}/${a.maxStamina} | Gold ${a.gold} | Load ${a.load}/${a.maxLoad}${s}${c}${i}`;
    },
    postCommit(a, o) {
      const i = a["core-stats-ref"];
      if (!P1(i))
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
const Bo = "mvu-base", W1 = "1.0.0", eS = 1, tS = {
  scope: "global",
  criticality: "critical",
  extractionMode: "subapi",
  toggleable: !1,
  defaultEnabled: !0,
  order: 10,
  displayName: "MVU Base Core",
  description: "Universal Masic v8.1.0 core ruleset: fixed/flat containers, 5-atom collapse, dual-track task clocks, baseline collapse loop, hard tail-tags, and NPC roster/lore."
};
function nS(a, o) {
  const i = [];
  for (const [s, c] of Object.entries(a.roles)) {
    const f = c.hpCurrent !== void 0 && c.hpMax !== void 0 ? ` | HP:${c.hpCurrent}/${c.hpMax}` : "", d = a.loreLog.filter((g) => g.name === s).slice(-3).map((g) => `[${g.time}] ${g.text}`).join("；"), m = [
      `角色 ${s}：${c.camp} | ${c.panel}${f} | 好感:${c.affinity} | 状态:${c.status}`,
      ...d ? [`近期履历：${d}`] : []
    ].join(`
`);
    i.push({
      id: `${Bo}:role:${s}`,
      pluginId: Bo,
      scope: "global",
      keys: [s],
      priority: 40,
      content: m,
      tags: ["role", c.camp]
    });
  }
  return i;
}
const aS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), lS = /* @__PURE__ */ new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]), qv = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), Lp = /[（(]\s*护盾\s*[）)]/, iS = /[（(]\s*载具\s*[）)]/, Bp = /[（(]\s*战时\s*[）)]/, Hp = /[（(]\s*负面\s*[）)]/, oS = /[（(]\s*永久\s*[）)]/, rS = /[（(]\s*底线\s*[）)]/, sS = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, qp = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, Ip = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, Vp = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function an(a) {
  return aS.has(a);
}
function Wf(a) {
  return oS.test(a);
}
function Gp(a) {
  return Lp.test(a);
}
function Yp(a) {
  return iS.test(a);
}
function uS(a) {
  return !Wf(a) && (Lp.test(a) || Bp.test(a));
}
function cS(a) {
  return !Wf(a) && (Hp.test(a) || Bp.test(a));
}
function fS(a) {
  return Hp.test(a);
}
function ws(a) {
  const o = a.replace(rS, "").trim();
  return o.length > 0 ? o : a.trim();
}
function Kf(a) {
  return a.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function Xp(a) {
  const o = a.match(qp);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "named" };
  const i = a.match(Ip);
  if (i && i[2] !== void 0)
    return { value: Number(i[2]), kind: "lead" };
  const s = a.match(Vp);
  return s && s[2] !== void 0 ? { value: Number(s[2]), kind: "unit" } : null;
}
function dS(a, o, i) {
  const s = Math.max(0, Math.floor(i)), c = o.kind === "named" ? qp : o.kind === "lead" ? Ip : Vp;
  return a.replace(c, (f, d) => `${d}${String(s)}`);
}
function Rs(a) {
  const o = a.trim(), i = o.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = i ? (i[1] ?? i[2] ?? "").trim() : "", c = i ? o.slice(i[0].length) : o, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: o, quality: s, core: m, note: g };
}
function zn(a, o, i = !1) {
  if (!o)
    return null;
  if (Object.prototype.hasOwnProperty.call(a, o))
    return o;
  const s = Rs(o);
  if (!s.core)
    return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = Rs(f);
    d.core === s.core && (s.quality && d.quality && s.quality !== d.quality || i && s.note && d.note && s.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function Kp(a) {
  const o = a.trim();
  if (lS.has(o.toLowerCase()) || sS.test(o))
    return !0;
  if (Gp(o) || Yp(o)) {
    const i = Xp(o);
    if (!i || !Number.isFinite(i.value) || i.value <= 0)
      return !0;
  }
  return !1;
}
function mS(a, o) {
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
        tags: c.map(([d, m]) => `${fS(m) ? "⚠ " : ""}${d}: ${m}`)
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
    panelId: `${Bo}-panel`,
    pluginId: Bo,
    title: "基础档案与环境",
    subtitle: a.env.location,
    order: 10,
    badge: `💰${a.gold}`,
    sections: s
  };
}
const gS = [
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
`), hS = [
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
`), qs = 32, Is = 20, Vs = 24, Gs = 32, Ys = 8, Xs = 20;
function jn(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Kt(a, o, i, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < o || c > i ? { ok: !1, reason: `${s} out of range [${o}, ${i}]` } : { ok: !0, value: c };
}
function ba(a, o, i) {
  return typeof a != "string" ? { ok: !1, reason: `${i} must be a string` } : a.length > o ? { ok: !1, reason: `${i} exceeds max length ${o}` } : { ok: !0, value: a };
}
function No(a, o, i) {
  const s = Object.keys(a);
  if (s.length > o)
    return `${i} exceeds max entries (${o})`;
  for (const c of s)
    if (an(c) || c.trim().length === 0 || c.length > 80)
      return `${i} contains invalid or forbidden key '${c}'`;
  return null;
}
function vS(a) {
  if (!jn(a))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let o;
  if (a.env !== void 0) {
    if (!jn(a.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const x of ["time", "location", "currentGoal", "locationNote"])
      if (a.env[x] !== void 0) {
        const S = ba(a.env[x], 160, `env.${x}`);
        if (!S.ok) return S;
        y[x] = S.value;
      }
    o = y;
  }
  let i;
  if (a.protagonistName !== void 0) {
    const y = ba(a.protagonistName, 60, "protagonistName");
    if (!y.ok) return y;
    i = y.value;
  }
  let s;
  if (a.goldDelta !== void 0) {
    const y = Kt(a.goldDelta, -1e6, 1e6, "goldDelta");
    if (!y.ok) return y;
    s = y.value;
  }
  let c;
  if (a.goldSet !== void 0) {
    const y = Kt(a.goldSet, 0, 1e8, "goldSet");
    if (!y.ok) return y;
    c = y.value;
  }
  let f;
  if (a.baselineMeters !== void 0) {
    if (!jn(a.baselineMeters))
      return { ok: !1, reason: "baselineMeters must be a plain object" };
    const y = No(a.baselineMeters, Ys, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [x, S] of Object.entries(a.baselineMeters)) {
      if (!jn(S))
        return { ok: !1, reason: `baselineMeters.${x} must be an object` };
      const k = {};
      if (S.current !== void 0) {
        const E = Kt(S.current, 0, 1e4, `baselineMeters.${x}.current`);
        if (!E.ok) return E;
        k.current = E.value;
      }
      if (S.delta !== void 0) {
        const E = Kt(S.delta, -1e4, 1e4, `baselineMeters.${x}.delta`);
        if (!E.ok) return E;
        k.delta = E.value;
      }
      if (S.max !== void 0) {
        const E = Kt(S.max, 1, 1e4, `baselineMeters.${x}.max`);
        if (!E.ok) return E;
        k.max = E.value;
      }
      f[x] = k;
    }
  }
  let d;
  if (a.buffsSet !== void 0) {
    if (!jn(a.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = No(a.buffsSet, qs, "buffsSet");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [x, S] of Object.entries(a.buffsSet))
      if (S === null)
        d[x] = null;
      else {
        const k = ba(S, 180, `buffsSet.${x}`);
        if (!k.ok) return k;
        d[x] = k.value;
      }
  }
  let m;
  if (a.tasksSet !== void 0) {
    if (!jn(a.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = No(a.tasksSet, Is, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [x, S] of Object.entries(a.tasksSet)) {
      if (S === null) {
        m[x] = null;
        continue;
      }
      if (!jn(S))
        return { ok: !1, reason: `tasksSet.${x} must be an object or null` };
      const k = {};
      if (S.progress !== void 0) {
        const E = Kt(S.progress, 0, 100, `tasksSet.${x}.progress`);
        if (!E.ok) return E;
        k.progress = E.value;
      }
      if (S.progressDelta !== void 0) {
        const E = Kt(S.progressDelta, -100, 100, `tasksSet.${x}.progressDelta`);
        if (!E.ok) return E;
        k.progressDelta = E.value;
      }
      if (S.maxProgress !== void 0) {
        const E = Kt(S.maxProgress, 1, 100, `tasksSet.${x}.maxProgress`);
        if (!E.ok) return E;
        k.maxProgress = E.value;
      }
      if (S.risk !== void 0) {
        const E = Kt(S.risk, 0, 100, `tasksSet.${x}.risk`);
        if (!E.ok) return E;
        k.risk = E.value;
      }
      if (S.riskDelta !== void 0) {
        const E = Kt(S.riskDelta, -100, 100, `tasksSet.${x}.riskDelta`);
        if (!E.ok) return E;
        k.riskDelta = E.value;
      }
      if (S.maxRisk !== void 0) {
        const E = Kt(S.maxRisk, 1, 100, `tasksSet.${x}.maxRisk`);
        if (!E.ok) return E;
        k.maxRisk = E.value;
      }
      if (S.note !== void 0) {
        const E = ba(S.note, 160, `tasksSet.${x}.note`);
        if (!E.ok) return E;
        k.note = E.value;
      }
      m[x] = k;
    }
  }
  let g;
  if (a.rolesSet !== void 0) {
    if (!jn(a.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = No(a.rolesSet, Vs, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [x, S] of Object.entries(a.rolesSet)) {
      if (S === null) {
        g[x] = null;
        continue;
      }
      if (!jn(S))
        return { ok: !1, reason: `rolesSet.${x} must be an object or null` };
      const k = {};
      if (S.camp !== void 0) {
        if (S.camp !== "友方" && S.camp !== "敌方" && S.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${x}.camp must be 友方|敌方|中立` };
        k.camp = S.camp;
      }
      if (S.panel !== void 0) {
        const E = ba(S.panel, 80, `rolesSet.${x}.panel`);
        if (!E.ok) return E;
        k.panel = E.value;
      }
      if (S.hpCurrent !== void 0) {
        const E = Kt(S.hpCurrent, 0, 1e5, `rolesSet.${x}.hpCurrent`);
        if (!E.ok) return E;
        k.hpCurrent = E.value;
      }
      if (S.hpMax !== void 0) {
        const E = Kt(S.hpMax, 1, 1e5, `rolesSet.${x}.hpMax`);
        if (!E.ok) return E;
        k.hpMax = E.value;
      }
      if (S.affinity !== void 0) {
        const E = Kt(S.affinity, -100, 100, `rolesSet.${x}.affinity`);
        if (!E.ok) return E;
        k.affinity = E.value;
      }
      if (S.affinityDelta !== void 0) {
        const E = Kt(S.affinityDelta, -100, 100, `rolesSet.${x}.affinityDelta`);
        if (!E.ok) return E;
        k.affinityDelta = E.value;
      }
      if (S.status !== void 0) {
        const E = ba(S.status, 120, `rolesSet.${x}.status`);
        if (!E.ok) return E;
        k.status = E.value;
      }
      g[x] = k;
    }
  }
  let p;
  if (a.skillsSet !== void 0) {
    if (!jn(a.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = No(a.skillsSet, Gs, "skillsSet");
    if (y) return { ok: !1, reason: y };
    p = {};
    for (const [x, S] of Object.entries(a.skillsSet))
      if (S === null)
        p[x] = null;
      else {
        const k = ba(S, 180, `skillsSet.${x}`);
        if (!k.ok) return k;
        p[x] = k.value;
      }
  }
  let v;
  if (a.loreAdd !== void 0) {
    if (!Array.isArray(a.loreAdd) || a.loreAdd.length > 8)
      return { ok: !1, reason: "loreAdd must be an array of at most 8 entries" };
    v = [];
    for (let y = 0; y < a.loreAdd.length; y++) {
      const x = a.loreAdd[y];
      if (!jn(x))
        return { ok: !1, reason: `loreAdd[${y}] must be an object` };
      const S = ba(x.name, 60, `loreAdd[${y}].name`);
      if (!S.ok || S.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const k = ba(x.text, 120, `loreAdd[${y}].text`);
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
const Iv = /倒地|濒死/, pS = /倒地|濒死|战后负伤/;
function Qp() {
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
function yS(a) {
  const o = Qp();
  if (!nn(a))
    return o;
  let i = o.env;
  nn(a.env) && (i = {
    time: typeof a.env.time == "string" && a.env.time.trim().length > 0 ? a.env.time.slice(0, 160) : o.env.time,
    location: typeof a.env.location == "string" && a.env.location.trim().length > 0 ? Kf(a.env.location.slice(0, 160)) : o.env.location,
    currentGoal: typeof a.env.currentGoal == "string" ? a.env.currentGoal.slice(0, 160) : o.env.currentGoal,
    locationNote: typeof a.env.locationNote == "string" ? a.env.locationNote.slice(0, 160) : o.env.locationNote
  });
  const s = typeof a.protagonistName == "string" && a.protagonistName.trim().length > 0 ? a.protagonistName.trim().slice(0, 60) : o.protagonistName, c = typeof a.gold == "number" && Number.isFinite(a.gold) ? Be(a.gold, 0, 1e8) : o.gold, f = {};
  if (nn(a.baselineMeters))
    for (const [x, S] of Object.entries(a.baselineMeters)) {
      if (an(x) || !nn(S)) continue;
      const k = typeof S.max == "number" && Number.isFinite(S.max) ? Be(S.max, 1, 1e4) : 10, E = typeof S.current == "number" && Number.isFinite(S.current) ? Be(S.current, 0, k) : k;
      f[x] = {
        key: x,
        displayName: typeof S.displayName == "string" && S.displayName.trim().length > 0 ? S.displayName.trim() : ws(x),
        current: E,
        max: k
      };
    }
  const d = {};
  if (nn(a.buffs))
    for (const [x, S] of Object.entries(a.buffs))
      an(x) || typeof S != "string" || Kp(S) || (d[x] = S.slice(0, 180));
  const m = {};
  if (nn(a.tasks))
    for (const [x, S] of Object.entries(a.tasks)) {
      if (an(x) || !nn(S)) continue;
      const k = typeof S.maxProgress == "number" ? Be(S.maxProgress, 1, 100) : 3, E = typeof S.maxRisk == "number" ? Be(S.maxRisk, 1, 100) : 3;
      m[x] = {
        progress: typeof S.progress == "number" ? Be(S.progress, 0, k) : 0,
        maxProgress: k,
        risk: typeof S.risk == "number" ? Be(S.risk, 0, E) : 0,
        maxRisk: E,
        note: typeof S.note == "string" ? S.note.slice(0, 160) : ""
      };
    }
  const g = {};
  if (nn(a.roles))
    for (const [x, S] of Object.entries(a.roles)) {
      if (an(x) || !nn(S)) continue;
      const k = S.camp === "友方" || S.camp === "敌方" || S.camp === "中立" ? S.camp : "中立", E = typeof S.hpMax == "number" && Number.isFinite(S.hpMax) ? Be(S.hpMax, 1, 1e5) : void 0, $ = typeof S.hpCurrent == "number" && Number.isFinite(S.hpCurrent) ? Be(S.hpCurrent, 0, E ?? 1e5) : void 0;
      g[x] = {
        camp: k,
        panel: typeof S.panel == "string" ? S.panel.slice(0, 80) : "平民",
        ...$ !== void 0 ? { hpCurrent: $ } : {},
        ...E !== void 0 ? { hpMax: E } : {},
        affinity: typeof S.affinity == "number" ? Be(S.affinity, -100, 100) : 0,
        status: typeof S.status == "string" ? S.status.slice(0, 120) : "在场"
      };
    }
  const p = {};
  if (nn(a.skills))
    for (const [x, S] of Object.entries(a.skills))
      an(x) || typeof S != "string" || S.trim().length === 0 || (p[x] = S.slice(0, 180));
  const v = [];
  if (Array.isArray(a.loreLog))
    for (const x of a.loreLog.slice(-Xs))
      nn(x) && typeof x.name == "string" && typeof x.text == "string" && v.push({
        name: x.name.slice(0, 60),
        text: x.text.slice(0, 120),
        time: typeof x.time == "string" ? x.time.slice(0, 60) : ""
      });
  const y = nn(a.config) && typeof a.config.autoBaselineCollapse == "boolean" ? a.config.autoBaselineCollapse : o.config.autoBaselineCollapse;
  return {
    env: i,
    protagonistName: s,
    gold: c,
    baselineMeters: Jn(f, Ys),
    buffs: Jn(d, qs),
    tasks: Jn(m, Is),
    roles: Jn(g, Vs),
    skills: Jn(p, Gs),
    loreLog: v,
    config: { autoBaselineCollapse: y }
  };
}
function Zp(a, o) {
  if (Object.prototype.hasOwnProperty.call(a, o))
    return o;
  const i = ws(o), s = Object.keys(a).filter((c) => ws(c) === i);
  return s.length === 1 && s[0] !== void 0 ? s[0] : o;
}
function Fp(a, o, i, s) {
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
    an(i) || Kp(s) || (o[i] = s);
  return Jn(o, qs);
}
function bS(a, o) {
  const i = a.trim();
  if (i === "主角") return !0;
  const s = Rs(i).core, c = Rs(o).core;
  return !!(c && (i === o || s === c));
}
function Pp(a, o, i) {
  var k, E, $, J;
  const s = {
    time: ((k = o.env) == null ? void 0 : k.time) !== void 0 && !qv.has(o.env.time.trim()) ? o.env.time.trim() : a.env.time,
    location: ((E = o.env) == null ? void 0 : E.location) !== void 0 && !qv.has(o.env.location.trim()) ? Kf(o.env.location) : Kf(a.env.location),
    currentGoal: (($ = o.env) == null ? void 0 : $.currentGoal) !== void 0 ? o.env.currentGoal.trim() : a.env.currentGoal,
    locationNote: ((J = o.env) == null ? void 0 : J.locationNote) !== void 0 ? o.env.locationNote.trim() : a.env.locationNote
  }, c = o.protagonistName !== void 0 && o.protagonistName.trim().length > 0 ? o.protagonistName.trim() : a.protagonistName;
  let f = a.gold;
  o.goldSet !== void 0 ? f = Be(o.goldSet, 0, 1e8) : o.goldDelta !== void 0 && (f = Be(a.gold + o.goldDelta, 0, 1e8));
  const d = { ...a.baselineMeters };
  if (o.baselineMeters)
    for (const [C, A] of Object.entries(o.baselineMeters)) {
      if (an(C)) continue;
      const I = Zp(d, C), w = d[I], q = A.max !== void 0 ? Be(A.max, 1, 1e4) : (w == null ? void 0 : w.max) ?? 10;
      let M = (w == null ? void 0 : w.current) ?? q;
      A.current !== void 0 ? M = Be(A.current, 0, q) : A.delta !== void 0 ? M = Be(M + A.delta, 0, q) : M = Be(M, 0, q), d[I] = {
        key: I,
        displayName: (w == null ? void 0 : w.displayName) ?? ws(I),
        current: M,
        max: q
      };
    }
  const m = { ...a.buffs };
  if (o.buffsSet) {
    for (const [C, A] of Object.entries(o.buffsSet))
      if (!an(C))
        if (A === null) {
          const I = zn(m, C, !1);
          I && delete m[I];
        } else {
          const I = zn(m, C, !0);
          m[I ?? C] = A;
        }
  }
  const g = Fp(
    a.baselineMeters,
    d,
    m,
    a.config.autoBaselineCollapse
  ), p = { ...a.tasks };
  if (o.tasksSet)
    for (const [C, A] of Object.entries(o.tasksSet)) {
      if (an(C)) continue;
      if (A === null) {
        const ne = zn(p, C, !1);
        ne && delete p[ne];
        continue;
      }
      const I = zn(p, C, !0) ?? C, w = p[I], q = A.maxProgress !== void 0 ? Be(A.maxProgress, 1, 100) : (w == null ? void 0 : w.maxProgress) ?? 3, M = A.maxRisk !== void 0 ? Be(A.maxRisk, 1, 100) : (w == null ? void 0 : w.maxRisk) ?? 3, G = A.progress !== void 0 ? Be(A.progress, 0, q) : Be(((w == null ? void 0 : w.progress) ?? 0) + (A.progressDelta ?? 0), 0, q), te = A.risk !== void 0 ? Be(A.risk, 0, M) : Be(((w == null ? void 0 : w.risk) ?? 0) + (A.riskDelta ?? 0), 0, M);
      p[I] = {
        progress: G,
        maxProgress: q,
        risk: te,
        maxRisk: M,
        note: A.note !== void 0 ? A.note : (w == null ? void 0 : w.note) ?? ""
      };
    }
  const v = { ...a.roles };
  if (o.rolesSet)
    for (const [C, A] of Object.entries(o.rolesSet)) {
      if (an(C) || bS(C, c)) continue;
      if (A === null) {
        const te = zn(v, C, !1);
        te && delete v[te];
        continue;
      }
      const I = zn(v, C, !0) ?? C, w = v[I], q = A.hpMax !== void 0 ? Be(A.hpMax, 1, 1e5) : w == null ? void 0 : w.hpMax, M = A.hpCurrent !== void 0 ? Be(A.hpCurrent, 0, q ?? 1e5) : (w == null ? void 0 : w.hpCurrent) !== void 0 && q !== void 0 ? Be(w.hpCurrent, 0, q) : w == null ? void 0 : w.hpCurrent, G = A.affinity !== void 0 ? Be(A.affinity, -100, 100) : Be(((w == null ? void 0 : w.affinity) ?? 0) + (A.affinityDelta ?? 0), -100, 100);
      v[I] = {
        camp: A.camp ?? (w == null ? void 0 : w.camp) ?? "中立",
        panel: A.panel ?? (w == null ? void 0 : w.panel) ?? "平民",
        ...M !== void 0 ? { hpCurrent: M } : {},
        ...q !== void 0 ? { hpMax: q } : {},
        affinity: G,
        status: A.status ?? (w == null ? void 0 : w.status) ?? "在场"
      };
    }
  const y = { ...a.skills };
  if (o.skillsSet) {
    for (const [C, A] of Object.entries(o.skillsSet))
      if (!an(C))
        if (A === null || A.trim().length === 0) {
          const I = zn(y, C, !1);
          I && delete y[I];
        } else {
          const I = zn(y, C, !0);
          y[I ?? C] = A;
        }
  }
  const x = [...a.loreLog];
  if (o.loreAdd && o.loreAdd.length > 0)
    for (const C of o.loreAdd)
      x.push({
        name: C.name,
        text: C.text,
        time: s.time
      });
  return {
    nextState: {
      env: s,
      protagonistName: c,
      gold: f,
      baselineMeters: Jn(d, Ys),
      buffs: Dl(m),
      tasks: Jn(p, Is),
      roles: Jn(v, Vs),
      skills: Jn(y, Gs),
      loreLog: x.slice(-Xs),
      config: a.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function xS(a, o, i) {
  const s = Pp(a, o);
  return s.rejected ? a : s.nextState;
}
function SS(a, o, i, s) {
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
    const d = Zp(a.baselineMeters, c), m = a.baselineMeters[d];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${c}` };
    const g = Be(m.current + f, 0, m.max), p = {
      ...a.baselineMeters,
      [d]: { ...m, current: g }
    }, v = { ...a.buffs }, y = Fp(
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
    const d = [...a.loreLog, { name: c, text: f, time: a.env.time }].slice(-Xs);
    return {
      nextState: { ...a, loreLog: d },
      actionFacts: [{ summary: `Lore(${c}): ${f}`, tags: ["lore"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported mvu-base action: ${o}` };
}
function ES(a, o, i) {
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
      for (const [y, x] of Object.entries(f)) {
        if (c <= 0) break;
        if (!p(x)) continue;
        const S = Xp(x);
        !S || !Number.isFinite(S.value) || S.value <= 0 || (S.value > c ? (f[y] = dS(x, S, S.value - c), c = 0) : (c -= S.value, delete f[y], v && d.push(y)));
      }
    };
    m(Gp, !1), c > 0 && m(Yp, !0);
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
      uS(m) || (s[d] = m);
    const c = { ...a.roles }, f = o.payload.allies;
    if (nn(f))
      for (const [d, m] of Object.entries(f)) {
        if (!nn(m)) continue;
        const g = zn(c, d, !1);
        if (!g) continue;
        const p = c[g];
        if (!p) continue;
        const v = typeof m.hp == "number" && Number.isFinite(m.hp) ? Math.max(0, Math.round(m.hp)) : void 0, y = typeof m.maxHp == "number" && Number.isFinite(m.maxHp) ? Math.max(1, Math.round(m.maxHp)) : p.hpMax;
        if (v === void 0) continue;
        let x = p.status;
        v <= 0 && !Iv.test(x) ? x = "倒地濒死" : v > 0 && Iv.test(x) && (x = "战后负伤"), c[g] = {
          ...p,
          hpCurrent: v,
          ...y !== void 0 ? { hpMax: y } : {},
          status: x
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
      cS(d) || (s[f] = d);
    const c = { ...a.roles };
    for (const [f, d] of Object.entries(c)) {
      if (d.camp !== "友方" || d.hpMax === void 0) continue;
      const m = pS.test(d.status) ? "休整完毕" : d.status;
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
    const c = { ...a.skills }, f = zn(c, s, !1);
    f && delete c[f];
    const d = { ...a.buffs }, m = zn(d, s, !1);
    return m && d[m] !== void 0 && Wf(d[m]) && delete d[m], {
      nextState: {
        ...a,
        skills: c,
        buffs: Dl(d)
      }
    };
  }
  return { nextState: a };
}
function _S(a) {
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
function CS() {
  return {
    id: Bo,
    version: W1,
    schemaVersion: eS,
    manifest: tS,
    gmPrompt: gS,
    initialState: Qp,
    migrate: (a) => yS(a),
    extractionSpec: {
      promptHint: hS,
      collectionCaps: {
        buffs: qs,
        tasks: Is,
        roles: Vs,
        skills: Gs,
        baselineMeters: Ys,
        loreLog: Xs
      },
      validate: vS
    },
    reduce: xS,
    reduceV2: Pp,
    handleAction: SS,
    handleEvent: ES,
    buildCodexEntries: nS,
    buildDeclarativePanel: mS,
    formatSummary: _S
  };
}
const Ho = "d20-combat", AS = "1.0.0", TS = 1, NS = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 20,
  displayName: "D20 Combat & Progression",
  description: "Masic v8.1.0 D20 combat, AC/DC derivation, shield/vehicle absorption, 20-level EXP progression, swarm collapse, and short/long rest mechanics."
};
function MS(a, o) {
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
      id: `${Ho}:active_encounter`,
      pluginId: Ho,
      scope: "global",
      keys: ["战斗", ...Object.keys(a.encounter.enemies)],
      alwaysOn: !0,
      priority: 90,
      content: c,
      tags: ["combat"]
    }
  ];
}
const ed = 2, td = 12, Jp = "无(徒手1d4钝击|力或敏)", js = "无(基础AC10+敏调)", DS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Ai(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function zt(a, o, i, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < o || c > i ? { ok: !1, reason: `${s} out of range [${o}, ${i}]` } : { ok: !0, value: c };
}
function $o(a, o, i) {
  return typeof a != "string" ? { ok: !1, reason: `${i} must be a string` } : a.length > o ? { ok: !1, reason: `${i} exceeds max length ${o}` } : { ok: !0, value: a };
}
function Vv(a, o, i) {
  if (!Ai(a))
    return { ok: !1, reason: `${i} must be a plain object` };
  const s = Object.keys(a);
  if (s.length > o)
    return { ok: !1, reason: `${i} exceeds cap (${o})` };
  const c = {};
  for (const f of s) {
    if (DS.has(f) || f.trim().length === 0 || f.length > 60)
      return { ok: !1, reason: `${i} has invalid key '${f}'` };
    const d = a[f];
    if (d === null) {
      c[f] = null;
      continue;
    }
    if (!Ai(d))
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
      const g = $o(d.action, 140, `${i}.${f}.action`);
      if (!g.ok) return g;
      m.action = g.value;
    }
    if (d.status !== void 0) {
      const g = $o(d.status, 100, `${i}.${f}.status`);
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
function kS(a) {
  if (!Ai(a))
    return { ok: !1, reason: "d20-combat delta must be a plain object" };
  let o;
  if (a.damage !== void 0) {
    const E = zt(a.damage, 0, 1e5, "damage");
    if (!E.ok) return E;
    o = E.value;
  }
  let i;
  if (a.bypassShield !== void 0) {
    if (typeof a.bypassShield != "boolean")
      return { ok: !1, reason: "bypassShield must be a boolean" };
    i = a.bypassShield;
  }
  let s;
  if (a.heal !== void 0) {
    const E = zt(a.heal, 0, 1e5, "heal");
    if (!E.ok) return E;
    s = E.value;
  }
  let c;
  if (a.hpDelta !== void 0) {
    const E = zt(a.hpDelta, -1e5, 1e5, "hpDelta");
    if (!E.ok) return E;
    c = E.value;
  }
  let f;
  if (a.mpDelta !== void 0) {
    const E = zt(a.mpDelta, -1e4, 1e4, "mpDelta");
    if (!E.ok) return E;
    f = E.value;
  }
  let d;
  if (a.mpSet !== void 0) {
    const E = zt(a.mpSet, 0, 1e4, "mpSet");
    if (!E.ok) return E;
    d = E.value;
  }
  let m;
  if (a.expDelta !== void 0) {
    const E = zt(a.expDelta, 0, 5e5, "expDelta");
    if (!E.ok) return E;
    m = E.value;
  }
  let g;
  if (a.pbSet !== void 0) {
    const E = zt(a.pbSet, 0, 20, "pbSet");
    if (!E.ok) return E;
    g = E.value;
  }
  let p;
  if (a.roleTitle !== void 0) {
    const E = $o(a.roleTitle, 60, "roleTitle");
    if (!E.ok) return E;
    p = E.value;
  }
  let v;
  if (a.weapon !== void 0) {
    const E = $o(a.weapon, 120, "weapon");
    if (!E.ok) return E;
    v = E.value;
  }
  let y;
  if (a.armor !== void 0) {
    const E = $o(a.armor, 120, "armor");
    if (!E.ok) return E;
    y = E.value;
  }
  let x;
  if (a.attributes !== void 0) {
    if (!Ai(a.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const E = {};
    for (const $ of ["str", "dex", "con", "int", "wis", "cha"])
      if (a.attributes[$] !== void 0) {
        const J = zt(a.attributes[$], 1, 30, `attributes.${$}`);
        if (!J.ok) return J;
        E[$] = J.value;
      }
    x = E;
  }
  let S;
  if (a.rest !== void 0) {
    if (!Ai(a.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (a.rest.mode !== "short" && a.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let E;
    if (a.rest.explicitRoll !== void 0) {
      const $ = zt(a.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!$.ok) return $;
      E = $.value;
    }
    S = {
      mode: a.rest.mode,
      ...E !== void 0 ? { explicitRoll: E } : {}
    };
  }
  let k;
  if (a.encounter !== void 0) {
    if (!Ai(a.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const E = {};
    if (a.encounter.active !== void 0) {
      if (typeof a.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      E.active = a.encounter.active;
    }
    if (a.encounter.round !== void 0) {
      const $ = zt(a.encounter.round, 0, 999, "encounter.round");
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
      const $ = Vv(a.encounter.alliesSet, ed, "encounter.alliesSet");
      if (!$.ok) return $;
      E.alliesSet = $.value;
    }
    if (a.encounter.enemiesSet !== void 0) {
      const $ = Vv(
        a.encounter.enemiesSet,
        td,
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
    k = E;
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
      ...x !== void 0 ? { attributes: x } : {},
      ...S !== void 0 ? { rest: S } : {},
      ...k !== void 0 ? { encounter: k } : {}
    }
  };
}
const Wp = [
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
function Qt(a) {
  return Math.floor((a - 10) / 2);
}
function ey(a, o, i) {
  return Math.max(0, 8 + Math.max(0, a) + Math.max(Qt(o), Qt(i)));
}
function OS(a, o = Wp) {
  let i = o[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const s of o)
    a >= s.exp && (i = s);
  return i;
}
const Gv = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Df(a, o, i = null, s = null) {
  const c = a.trim();
  if (!c)
    return null;
  const f = c.match(/(?:基础|固定)?\s*AC\s*(\d+)/i);
  if (!f || f[1] === void 0)
    return null;
  const d = Number(f[1]);
  if (!Number.isFinite(d))
    return null;
  const m = Qt(o.dex), g = c.match(
    /(?:敏调|敏捷调整值|敏捷|DEX)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), p = c.match(
    /(?:力调|体调|智调|感调|魅调|属性调|调整值|STR|CON|INT|WIS|CHA)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), v = g && g[1] !== void 0 ? Number(g[1]) : null, y = p && p[1] !== void 0 ? Number(p[1]) : null, x = /中甲|中护/.test(c), S = /重甲|重护/.test(c), k = v !== null ? v : S ? 0 : x ? 2 : Number.POSITIVE_INFINITY;
  let E = 0, $ = !1, J = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(c) && (!S || v !== null) && (E += Math.min(m, k), $ = !0);
  const C = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: Qt(o.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: Qt(o.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: Qt(o.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: Qt(o.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: Qt(o.cha) }
  ];
  for (const I of C)
    I.re.test(c) && (E += I.mod, J = !0);
  !$ && J && y !== null && (E = Math.min(E, y));
  let A = 0;
  if (i) {
    const I = (w) => {
      if (!w || !s || s.length === 0) return !1;
      for (const q of s)
        if (q.length >= 2 && w.includes(q)) return !0;
      return !1;
    };
    for (const [w, q] of Object.entries(i)) {
      if (Gv.test(w) || !q.trim()) continue;
      const M = I(w);
      for (const G of q.split(/[|｜,，;；\n]+/)) {
        if (!G || Gv.test(G)) continue;
        const te = M || I(G);
        for (const ne of G.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const oe = ne[1] === "-";
          if (oe && te) continue;
          const X = Number(ne[2]) || 0;
          A += oe ? -X : X;
        }
      }
    }
  }
  return Math.max(0, d + E + A);
}
function ty(a, o, i, s, c = js) {
  const f = Df(a, o, i, s);
  return f !== null ? f : Df(c, o, i, s) ?? Df(js, o, i, s) ?? Math.max(0, 10 + Qt(o.dex));
}
const wS = /[（(]\s*护盾\s*[）)]/, RS = /[（(]\s*载具\s*[）)]/, jS = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, zS = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, $S = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function Yv(a) {
  const o = a.match(jS);
  if (o && o[2] !== void 0) return Number(o[2]);
  const i = a.match(zS);
  if (i && i[2] !== void 0) return Number(i[2]);
  const s = a.match($S);
  return s && s[2] !== void 0 ? Number(s[2]) : 0;
}
function US(a, o) {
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
    if (!wS.test(d)) continue;
    const m = Yv(d);
    if (m <= 0) continue;
    const g = Math.min(m, s);
    c += g, s -= g;
  }
  for (const d of Object.values(o)) {
    if (s <= 0) break;
    if (!RS.test(d)) continue;
    const m = Yv(d);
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
function Xv(a, o) {
  if (!o || a.maxHp <= 0 || a.hp <= 0)
    return a;
  const i = a.hp <= a.maxHp * 0.5;
  return i && a.status.includes("围攻") ? { ...a, status: a.status.replace("围攻", "崩溃") } : !i && a.status.includes("崩溃") ? { ...a, status: a.status.replace("崩溃", "围攻") } : a;
}
function Ci(a, o) {
  const i = Qt(o);
  return `${a} ${o}(${i >= 0 ? "+" : ""}${i})`;
}
function LS(a, o) {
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
            Ci("力", a.attributes.str),
            Ci("敏", a.attributes.dex),
            Ci("体", a.attributes.con),
            Ci("智", a.attributes.int),
            Ci("感", a.attributes.wis),
            Ci("魅", a.attributes.cha)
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
    panelId: `${Ho}-panel`,
    pluginId: Ho,
    title: "D20 战斗与成长",
    subtitle: a.encounter.active ? `战中 R${a.encounter.round}` : "非战态",
    order: 20,
    badge: `LV.${a.level} AC${a.ac}`,
    sections: i
  };
}
const BS = [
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
`), HS = [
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
  defaultWeapon: Jp,
  defaultArmor: js,
  defaultRoleTitle: "冒险者"
}, Mi = {
  active: !1,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};
function ny() {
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
    weapon: Jp,
    armor: js,
    attributes: a,
    encounter: Mi,
    config: jt
  };
}
function kl(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Ze(a, o, i) {
  return Number.isFinite(a) ? Math.max(o, Math.min(i, Math.round(a))) : o;
}
function qS(a) {
  if (!a) return null;
  const o = a.readNamespace("mvu-base");
  if (!kl(o) || !kl(o.buffs)) return null;
  const i = {};
  for (const [s, c] of Object.entries(o.buffs))
    typeof c == "string" && (i[s] = c);
  return i;
}
function IS(a) {
  if (!a) return null;
  const o = a.readNamespace("mvu-base");
  return !kl(o) || !kl(o.roles) ? null : new Set(Object.keys(o.roles));
}
function VS(a) {
  const o = [];
  for (const i of Object.keys(a)) {
    const s = i.trim();
    s.length >= 2 && o.push(s);
  }
  return o;
}
function ay(a) {
  const o = {};
  for (const [i, s] of Object.entries(a))
    o[i] = { hp: s.hp, maxHp: s.maxHp };
  return o;
}
function Kv(a, o, i) {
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
function GS(a) {
  const o = ny();
  if (!kl(a))
    return o;
  const i = kl(a.attributes) ? a.attributes : {}, s = {
    str: typeof i.str == "number" ? Ze(i.str, 1, 30) : o.attributes.str,
    dex: typeof i.dex == "number" ? Ze(i.dex, 1, 30) : o.attributes.dex,
    con: typeof i.con == "number" ? Ze(i.con, 1, 30) : o.attributes.con,
    int: typeof i.int == "number" ? Ze(i.int, 1, 30) : o.attributes.int,
    wis: typeof i.wis == "number" ? Ze(i.wis, 1, 30) : o.attributes.wis,
    cha: typeof i.cha == "number" ? Ze(i.cha, 1, 30) : o.attributes.cha
  }, c = typeof a.maxHp == "number" ? Ze(a.maxHp, 1, 1e5) : o.maxHp, f = typeof a.hp == "number" ? Ze(a.hp, 0, c) : c, d = typeof a.maxMp == "number" ? Ze(a.maxMp, 0, 1e5) : o.maxMp, m = typeof a.mp == "number" ? Ze(a.mp, 0, d) : d, g = typeof a.level == "number" ? Ze(a.level, 1, 20) : o.level, p = typeof a.pb == "number" ? Ze(a.pb, 0, 20) : o.pb, v = typeof a.exp == "number" ? Ze(a.exp, 0, 1e7) : o.exp, y = typeof a.weapon == "string" && a.weapon.trim().length > 0 ? a.weapon.slice(0, 120) : o.weapon, x = typeof a.armor == "string" && a.armor.trim().length > 0 ? a.armor.slice(0, 120) : o.armor, S = typeof a.ac == "number" ? Ze(a.ac, 0, 60) : ty(x, s, null, null), k = typeof a.dc == "number" ? Ze(a.dc, 0, 60) : ey(p, s.wis, s.con), E = kl(a.config) ? a.config : {}, $ = {
    autoCalcAC: typeof E.autoCalcAC == "boolean" ? E.autoCalcAC : jt.autoCalcAC,
    autoCalcDC: typeof E.autoCalcDC == "boolean" ? E.autoCalcDC : jt.autoCalcDC,
    autoCalcConHp: typeof E.autoCalcConHp == "boolean" ? E.autoCalcConHp : jt.autoCalcConHp,
    autoLevelUp: typeof E.autoLevelUp == "boolean" ? E.autoLevelUp : jt.autoLevelUp,
    autoCombatClose: typeof E.autoCombatClose == "boolean" ? E.autoCombatClose : jt.autoCombatClose,
    autoSwarmState: typeof E.autoSwarmState == "boolean" ? E.autoSwarmState : jt.autoSwarmState,
    autoSyncPB: typeof E.autoSyncPB == "boolean" ? E.autoSyncPB : jt.autoSyncPB,
    autoDefaultEquipFill: typeof E.autoDefaultEquipFill == "boolean" ? E.autoDefaultEquipFill : jt.autoDefaultEquipFill,
    autoEnemyZeroPrune: typeof E.autoEnemyZeroPrune == "boolean" ? E.autoEnemyZeroPrune : jt.autoEnemyZeroPrune,
    autoProtagonistZeroDown: typeof E.autoProtagonistZeroDown == "boolean" ? E.autoProtagonistZeroDown : jt.autoProtagonistZeroDown,
    autoRestFormula: typeof E.autoRestFormula == "boolean" ? E.autoRestFormula : jt.autoRestFormula,
    protagonistMinHP: typeof E.protagonistMinHP == "number" ? Ze(E.protagonistMinHP, 0, 100) : jt.protagonistMinHP,
    defaultWeapon: typeof E.defaultWeapon == "string" && E.defaultWeapon.trim().length > 0 ? E.defaultWeapon.slice(0, 120) : jt.defaultWeapon,
    defaultArmor: typeof E.defaultArmor == "string" && E.defaultArmor.trim().length > 0 ? E.defaultArmor.slice(0, 120) : jt.defaultArmor,
    defaultRoleTitle: typeof E.defaultRoleTitle == "string" && E.defaultRoleTitle.trim().length > 0 ? E.defaultRoleTitle.slice(0, 60) : jt.defaultRoleTitle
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
    armor: x,
    attributes: s,
    encounter: Mi,
    config: $
  };
}
function $n(a, o, i) {
  var fe, ce, Z, L, Q, ue;
  const s = [], c = [], f = a.config, d = qS(i), m = IS(i), g = {
    str: ((fe = o.attributes) == null ? void 0 : fe.str) ?? a.attributes.str,
    dex: ((ce = o.attributes) == null ? void 0 : ce.dex) ?? a.attributes.dex,
    con: ((Z = o.attributes) == null ? void 0 : Z.con) ?? a.attributes.con,
    int: ((L = o.attributes) == null ? void 0 : L.int) ?? a.attributes.int,
    wis: ((Q = o.attributes) == null ? void 0 : Q.wis) ?? a.attributes.wis,
    cha: ((ue = o.attributes) == null ? void 0 : ue.cha) ?? a.attributes.cha
  };
  let p = a.maxHp, v = a.hp, y = a.maxMp, x = a.mp, S = a.level, k = o.pbSet !== void 0 ? Ze(o.pbSet, 0, 20) : a.pb;
  const E = Ze(a.exp + (o.expDelta ?? 0), 0, 1e7), $ = o.roleTitle !== void 0 && o.roleTitle.trim().length > 0 ? o.roleTitle.trim() : a.roleTitle;
  if (f.autoCalcConHp) {
    const K = Qt(g.con) - Qt(a.attributes.con);
    K !== 0 && (p = Math.max(1, p + K * S), K > 0 ? v = Math.min(p, v + K * S) : v = Math.min(p, v));
  }
  let J = o.weapon !== void 0 ? o.weapon.trim() : a.weapon, C = o.armor !== void 0 ? o.armor.trim() : a.armor;
  f.autoDefaultEquipFill && ((!J || J === "无") && (J = f.defaultWeapon), (!C || C === "无") && (C = f.defaultArmor));
  let A = o.damage ?? 0, I = !!o.bypassShield;
  if (o.hpDelta !== void 0 && o.hpDelta < 0 && (A += Math.abs(o.hpDelta)), A > 0) {
    if (I)
      v = Math.max(0, v - A);
    else {
      const K = US(A, d);
      K.absorbedByShield + K.absorbedByVehicle > 0 && s.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: A }
      }), v = Math.max(0, v - K.overflowToHp);
    }
    c.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: v - a.hp },
      tone: v <= 0 ? "critical" : "warning"
    });
  }
  o.hpDelta !== void 0 && o.hpDelta > 0 && (v = Math.min(p, v + o.hpDelta)), o.heal !== void 0 && o.heal > 0 && (v = Math.min(p, v + o.heal)), o.mpSet !== void 0 ? x = Ze(o.mpSet, 0, y) : o.mpDelta !== void 0 && (x = Ze(x + o.mpDelta, 0, y));
  const w = a.encounter.active;
  let q = a.encounter, M = a.encounter.allies, G = !1;
  if (o.encounter)
    if (o.encounter.clear)
      q = Mi, w && (G = !0);
    else {
      const K = { ...a.encounter.enemies };
      if (o.encounter.enemiesSet)
        for (const [T, B] of Object.entries(o.encounter.enemiesSet))
          B === null ? delete K[T] : K[T] = Kv(T, K[T], B);
      const de = { ...a.encounter.allies };
      if (o.encounter.alliesSet)
        for (const [T, B] of Object.entries(o.encounter.alliesSet))
          B === null ? delete de[T] : (Object.keys(de).length < ed || T in de) && (de[T] = Kv(T, de[T], B));
      for (const [T, B] of Object.entries(K)) {
        if (B.hp <= 0) {
          f.autoEnemyZeroPrune && delete K[T];
          continue;
        }
        K[T] = Xv(B, f.autoSwarmState);
      }
      for (const [T, B] of Object.entries(de)) {
        if (B.hp <= 0) {
          if (f.autoEnemyZeroPrune) {
            const ae = m !== null ? m.has(T) : !1, ee = B.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${T} ${B.status}`);
            if (!ae && ee && !/倒地|濒死/.test(B.status)) {
              delete de[T];
              continue;
            }
            /倒地|濒死/.test(B.status) || (de[T] = { ...B, status: "倒地濒死" });
          }
          continue;
        }
        de[T] = Xv(B, f.autoSwarmState);
      }
      M = de;
      const he = Object.keys(K).length, ye = o.encounter.active !== void 0 ? o.encounter.active : he > 0;
      if (f.autoCombatClose && he === 0 && (w || o.encounter.enemiesSet))
        q = Mi, G = !0;
      else {
        const T = {};
        for (const B of Object.keys(K).slice(0, td)) {
          const ae = K[B];
          ae && (T[B] = ae);
        }
        q = {
          active: ye,
          round: o.encounter.round ?? (w ? a.encounter.round : 1),
          initiativeOwner: o.encounter.initiativeOwner ?? a.encounter.initiativeOwner,
          allies: de,
          enemies: T
        };
      }
    }
  let te = !1;
  if (f.autoProtagonistZeroDown && v <= 0 && (te = !0, f.protagonistMinHP > 0 && p >= f.protagonistMinHP && (v = f.protagonistMinHP), (a.hp > 0 || q.active) && (f.autoCombatClose && q.active && (M = q.allies, q = Mi, G = !0), s.push({ type: "combat.downed", payload: { hp: v } }))), G && s.push({
    type: "combat.closed",
    payload: {
      allies: ay(M)
    }
  }), o.rest && f.autoRestFormula) {
    const K = f.autoCalcConHp ? Qt(g.con) : 0;
    if (o.rest.mode === "long")
      v = p, x = y, s.push({ type: "combat.rest.long", payload: {} });
    else {
      const de = o.rest.explicitRoll ?? (i ? i.rng.rollDice(1, 6)[0] ?? 4 : 4), he = Math.max(1, de + K), ye = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      v = Math.min(p, v + he), x = Math.min(y, x + ye);
    }
  }
  if (f.autoLevelUp) {
    const K = OS(E, Wp);
    if (K.lvl > S) {
      const de = S, he = K.lvl - de, ye = f.autoCalcConHp ? Qt(g.con) : 0, T = Math.max(1, 5 + ye) * he, B = 4 * he;
      S = K.lvl, f.autoSyncPB && (k = K.pb), p += T, y += B, te || (v = p, x = y);
      let ae = 0;
      for (let ee = de + 1; ee <= K.lvl; ee++)
        ee % 2 === 0 && ae++;
      s.push({
        type: "combat.level_up",
        payload: {
          fromLvl: de,
          toLvl: K.lvl,
          pb: k,
          gained: he,
          evenLevels: ae,
          hpGain: T,
          mpGain: B
        }
      }), c.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: he, maxHp: T, maxMp: B },
        tone: "positive"
      });
    }
  }
  const ne = VS(q.enemies), oe = f.autoCalcAC ? ty(C, g, d, ne, f.defaultArmor) : a.ac, X = f.autoCalcDC ? ey(k, g.wis, g.con) : a.dc;
  return f.protagonistMinHP > 0 && p >= f.protagonistMinHP && v < f.protagonistMinHP && (v = f.protagonistMinHP), {
    nextState: {
      roleTitle: $,
      level: S,
      pb: k,
      exp: E,
      hp: Ze(v, 0, p),
      maxHp: p,
      mp: Ze(x, 0, y),
      maxMp: y,
      ac: oe,
      dc: X,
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
function YS(a, o, i) {
  const s = $n(a, o);
  return s.rejected ? a : s.nextState;
}
function XS(a, o, i, s) {
  if (o === "apply_damage") {
    const c = i.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "apply_damage requires positive finite amount" };
    const f = i.bypassShield === !0, d = $n(a, { damage: Math.round(c), bypassShield: f }, s);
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
    const f = $n(a, { heal: Math.round(c) }, s);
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
    const c = typeof i.explicitRoll == "number" && Number.isFinite(i.explicitRoll) && i.explicitRoll >= 1 && i.explicitRoll <= 6 ? Math.floor(i.explicitRoll) : s.rng.rollDice(1, 6)[0] ?? 4, f = $n(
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
    const c = $n(a, { rest: { mode: "long" } }, s);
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
    const f = $n(a, { expDelta: Math.round(c) }, s);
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
    const c = Object.values(a.encounter.enemies).map((v) => v.dc), f = c.length > 0 ? Math.max(...c) : 10, d = s.rng.rollDice(1, 20)[0] ?? 10, m = Qt(a.attributes.dex), g = d + m, p = g >= f ? "player" : "enemy";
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
    const c = $n(a, { encounter: { clear: !0 } }, s);
    return c.rejected ? c : {
      ...c,
      actionFacts: [{ summary: "战斗已脱战收束", tags: ["combat"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported d20-combat action: ${o}` };
}
function KS(a, o, i) {
  if (o.type === "mvu.baseline.collapsed") {
    if (!a.encounter.active || !a.config.autoCombatClose)
      return { nextState: a };
    const s = ay(a.encounter.allies);
    return {
      nextState: {
        ...a,
        encounter: Mi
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
    return s === "weapon" ? $n(a, { weapon: c || "无" }, i) : s === "armor" ? $n(a, { armor: c || "无" }, i) : { nextState: a };
  }
  if (o.type === "items.carrier.depleted") {
    const s = typeof o.payload.coreName == "string" ? o.payload.coreName.trim() : "";
    if (!s || !a.config.autoDefaultEquipFill)
      return { nextState: a };
    const c = a.weapon.includes(s), f = a.armor.includes(s);
    return !c && !f ? { nextState: a } : $n(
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
function QS(a) {
  const o = `LV.${a.level} ${a.roleTitle}(PB+${a.pb}) | HP:${a.hp}/${a.maxHp} | MP:${a.mp}/${a.maxMp} | AC:${a.ac} | DC:${a.dc} | EXP:${a.exp}`;
  if (!a.encounter.active)
    return o;
  const i = Object.values(a.encounter.enemies).map((s) => `${s.name}(${s.hp}/${s.maxHp})`).join(",");
  return `${o} | 战中R${a.encounter.round}[${i || "无敌"}]`;
}
function ZS() {
  return {
    id: Ho,
    version: AS,
    schemaVersion: TS,
    manifest: NS,
    gmPrompt: BS,
    initialState: ny,
    migrate: (a) => GS(a),
    extractionSpec: {
      promptHint: HS,
      collectionCaps: {
        allies: ed,
        enemies: td
      },
      validate: kS
    },
    reduce: YS,
    reduceV2: $n,
    handleAction: XS,
    handleEvent: KS,
    buildCodexEntries: MS,
    buildDeclarativePanel: LS,
    formatSummary: QS
  };
}
const qo = "items-economy", FS = "1.0.0", PS = 1, JS = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description: "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting."
};
function WS(a, o) {
  const i = [];
  for (const [s, c] of Object.entries(a.artifactCodex)) {
    const f = c.orthogonalTags.length > 0 ? `[${c.orthogonalTags.join("/")}]` : "", d = `器物志「${s}」：${c.quality} | 充能:${c.charges}/${c.maxCharges} | ${c.actionCost}${f} ${c.effect}`;
    i.push({
      id: `${qo}:artifact:${s}`,
      pluginId: qo,
      scope: "global",
      keys: [s],
      priority: 60,
      content: d,
      tags: ["artifact", c.quality]
    });
  }
  return i;
}
function eE(a, o) {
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
    panelId: `${qo}-panel`,
    pluginId: qo,
    title: "背包与器物志",
    subtitle: `${i.length} 件道具 / ${s.length} 件奇物`,
    order: 30,
    badge: `🎒${i.length}`,
    sections: c
  };
}
const tE = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>"
].join(`
`), nE = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）"
].join(`
`), aE = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3e3, maxPrice: 1e4, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15e3, maxPrice: 1e5, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 1e5, maxPermanentBonus: 2 }
};
function lE(a) {
  return !Number.isFinite(a) || a <= 0 ? 0 : Math.max(1, Math.floor(a * 0.5));
}
function wl(a) {
  const o = a.trim(), i = o.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = i ? (i[1] ?? i[2] ?? "").trim() : "", c = i ? o.slice(i[0].length) : o, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: o, quality: s, core: m, note: g };
}
function Qv(a) {
  const o = wl(a);
  return o.core.length > 0 && /详见/.test(o.note);
}
function $t(a, o, i = !0) {
  if (!o) return null;
  if (Object.prototype.hasOwnProperty.call(a, o))
    return o;
  const s = wl(o);
  if (!s.core) return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = wl(f);
    d.core === s.core && (s.quality && d.quality && s.quality !== d.quality || i && s.note && d.note && s.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function iE(a, o, i, s) {
  const c = aE[a].dc, f = Math.max(1, Math.floor(s)), d = o + i;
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
const _a = 64, Io = 24, ly = "无(徒手1d4钝击|力或敏)", iy = "无(基础AC10+敏调)", oE = "【精良】技能领悟卷轴(领悟或强化1技能)", rE = "【稀有】属性潜能结晶(任意属性+1)", sE = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), kf = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Mo(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Do(a, o, i, s) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${s} must be a finite number` };
  const c = Math.round(a);
  return c < o || c > i ? { ok: !1, reason: `${s} out of range [${o}, ${i}]` } : { ok: !0, value: c };
}
function _s(a, o, i) {
  return typeof a != "string" ? { ok: !1, reason: `${i} must be a string` } : a.length > o ? { ok: !1, reason: `${i} exceeds max length ${o}` } : { ok: !0, value: a };
}
function nd(a) {
  return typeof a == "string" && sE.has(a);
}
function uE(a) {
  if (!Mo(a))
    return { ok: !1, reason: "items-economy delta must be a plain object" };
  let o;
  if (a.inventoryAdd !== void 0) {
    if (!Mo(a.inventoryAdd))
      return { ok: !1, reason: "inventoryAdd must be a plain object" };
    const d = Object.keys(a.inventoryAdd);
    if (d.length > _a)
      return { ok: !1, reason: `inventoryAdd exceeds cap (${_a})` };
    o = {};
    for (const m of d) {
      if (kf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventoryAdd has invalid key '${m}'` };
      const g = Do(a.inventoryAdd[m], -9999, 9999, `inventoryAdd.${m}`);
      if (!g.ok) return g;
      o[m] = g.value;
    }
  }
  let i;
  if (a.inventorySet !== void 0) {
    if (!Mo(a.inventorySet))
      return { ok: !1, reason: "inventorySet must be a plain object" };
    const d = Object.keys(a.inventorySet);
    if (d.length > _a)
      return { ok: !1, reason: `inventorySet exceeds cap (${_a})` };
    i = {};
    for (const m of d) {
      if (kf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventorySet has invalid key '${m}'` };
      const g = a.inventorySet[m];
      if (g === null)
        i[m] = null;
      else {
        const p = Do(g, 0, 99999, `inventorySet.${m}`);
        if (!p.ok) return p;
        i[m] = p.value;
      }
    }
  }
  let s;
  if (a.artifactCodexSet !== void 0) {
    if (!Mo(a.artifactCodexSet))
      return { ok: !1, reason: "artifactCodexSet must be a plain object" };
    const d = Object.keys(a.artifactCodexSet);
    if (d.length > Io)
      return { ok: !1, reason: `artifactCodexSet exceeds cap (${Io})` };
    s = {};
    for (const m of d) {
      if (kf.has(m) || m.trim().length === 0 || m.length > 80)
        return { ok: !1, reason: `artifactCodexSet has invalid key '${m}'` };
      const g = a.artifactCodexSet[m];
      if (g === null) {
        s[m] = null;
        continue;
      }
      if (!Mo(g))
        return { ok: !1, reason: `artifactCodexSet.${m} must be an object or null` };
      const p = {};
      if (g.quality !== void 0) {
        if (!nd(g.quality))
          return { ok: !1, reason: `artifactCodexSet.${m}.quality is invalid` };
        p.quality = g.quality;
      }
      if (g.charges !== void 0) {
        const v = Do(g.charges, 0, 999, `artifactCodexSet.${m}.charges`);
        if (!v.ok) return v;
        p.charges = v.value;
      }
      if (g.chargesDelta !== void 0) {
        const v = Do(g.chargesDelta, -999, 999, `artifactCodexSet.${m}.chargesDelta`);
        if (!v.ok) return v;
        p.chargesDelta = v.value;
      }
      if (g.maxCharges !== void 0) {
        const v = Do(g.maxCharges, 0, 999, `artifactCodexSet.${m}.maxCharges`);
        if (!v.ok) return v;
        p.maxCharges = v.value;
      }
      if (g.actionCost !== void 0) {
        const v = _s(g.actionCost, 60, `artifactCodexSet.${m}.actionCost`);
        if (!v.ok) return v;
        p.actionCost = v.value;
      }
      if (g.orthogonalTags !== void 0) {
        if (!Array.isArray(g.orthogonalTags) || g.orthogonalTags.length > 6 || !g.orthogonalTags.every((v) => typeof v == "string" && v.length <= 20))
          return { ok: !1, reason: `artifactCodexSet.${m}.orthogonalTags is invalid` };
        p.orthogonalTags = [...g.orthogonalTags];
      }
      if (g.effect !== void 0) {
        const v = _s(g.effect, 200, `artifactCodexSet.${m}.effect`);
        if (!v.ok) return v;
        p.effect = v.value;
      }
      s[m] = p;
    }
  }
  let c;
  if (a.equippedWeapon !== void 0) {
    const d = _s(a.equippedWeapon, 120, "equippedWeapon");
    if (!d.ok) return d;
    c = d.value;
  }
  let f;
  if (a.equippedArmor !== void 0) {
    const d = _s(a.equippedArmor, 120, "equippedArmor");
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
const cE = {
  defaultWeapon: ly,
  defaultArmor: iy,
  levelUpSkillItem: oE,
  levelUpStatItem: rE
};
function oy() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: ly,
    equippedArmor: iy,
    fallbackWalletGold: 20,
    config: cE
  };
}
function jo(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Wn(a, o, i) {
  return Number.isFinite(a) ? Math.max(o, Math.min(i, Math.round(a))) : o;
}
function ki(a, o) {
  const i = Object.keys(a);
  if (i.length <= o) return a;
  const s = {};
  for (const c of i.slice(i.length - o)) {
    const f = a[c];
    f !== void 0 && (s[c] = f);
  }
  return s;
}
function Zv(a, o) {
  if (o) {
    const i = o.readNamespace("mvu-base");
    if (jo(i) && typeof i.gold == "number" && Number.isFinite(i.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(i.gold)) };
  }
  return { hasMvuBase: !1, gold: a.fallbackWalletGold };
}
function fE(a) {
  const o = oy();
  if (!jo(a))
    return o;
  const i = {};
  if (jo(a.inventory))
    for (const [m, g] of Object.entries(a.inventory))
      typeof g == "number" && Number.isFinite(g) && g > 0 && (i[m.slice(0, 100)] = Wn(g, 1, 99999));
  const s = {};
  if (jo(a.artifactCodex))
    for (const [m, g] of Object.entries(a.artifactCodex)) {
      if (!jo(g)) continue;
      const p = nd(g.quality) ? g.quality : "普通", v = typeof g.maxCharges == "number" ? Wn(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? Wn(g.charges, 0, v) : v;
      s[m.slice(0, 80)] = {
        name: typeof g.name == "string" && g.name.trim().length > 0 ? g.name.slice(0, 80) : m,
        quality: p,
        charges: y,
        maxCharges: v,
        actionCost: typeof g.actionCost == "string" ? g.actionCost.slice(0, 60) : "[附赠]",
        orthogonalTags: Array.isArray(g.orthogonalTags) ? g.orthogonalTags.filter((x) => typeof x == "string").slice(0, 6) : [],
        effect: typeof g.effect == "string" ? g.effect.slice(0, 200) : ""
      };
    }
  const c = typeof a.equippedWeapon == "string" && a.equippedWeapon.trim().length > 0 ? a.equippedWeapon.slice(0, 120) : o.equippedWeapon, f = typeof a.equippedArmor == "string" && a.equippedArmor.trim().length > 0 ? a.equippedArmor.slice(0, 120) : o.equippedArmor, d = typeof a.fallbackWalletGold == "number" && Number.isFinite(a.fallbackWalletGold) ? Wn(a.fallbackWalletGold, 0, 1e8) : o.fallbackWalletGold;
  return {
    inventory: ki(i, _a),
    artifactCodex: ki(s, Io),
    equippedWeapon: c,
    equippedArmor: f,
    fallbackWalletGold: d,
    config: o.config
  };
}
function dE(a, o) {
  const i = /* @__PURE__ */ new Set();
  for (const [c, f] of Object.entries(o))
    f <= 0 || Qv(c) && i.add(wl(c).core);
  const s = [];
  for (const [c, f] of Object.entries(a)) {
    if (f <= 0 || c in o && (o[c] ?? 0) > 0 || !Qv(c)) continue;
    const d = wl(c).core;
    d && !i.has(d) && !s.includes(d) && s.push(d);
  }
  return s;
}
function Qf(a, o, i, s, c, f) {
  const d = [], m = {};
  for (const [x, S] of Object.entries(o))
    Number.isFinite(S) && S > 0 && (m[x] = Wn(S, 1, 99999));
  const g = { ...i }, p = dE(a.inventory, m);
  for (const x of p) {
    const S = $t(g, x, !1);
    S && !f.has(S) && delete g[S], d.push({
      type: "items.carrier.depleted",
      payload: { coreName: x }
    });
  }
  let v = s.trim(), y = c.trim();
  if ((!v || v === "无") && (v = a.config.defaultWeapon), (!y || y === "无") && (y = a.config.defaultArmor), !v.startsWith("无(")) {
    const x = $t(m, v, !1);
    if (x)
      v = x;
    else if ($t(a.inventory, v, !1)) {
      const S = wl(v).core;
      v = a.config.defaultWeapon, S && !p.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  if (!y.startsWith("无(")) {
    const x = $t(m, y, !1);
    if (x)
      y = x;
    else if ($t(a.inventory, y, !1)) {
      const S = wl(y).core;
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
    inventory: ki(m, _a),
    artifactCodex: ki(g, Io),
    equippedWeapon: v,
    equippedArmor: y,
    events: d
  };
}
function ad(a, o, i) {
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
      const v = p ?? m, x = (s[v] ?? 0) + g;
      x <= 0 ? delete s[v] : s[v] = Wn(x, 1, 99999);
    }
  const c = { ...a.artifactCodex }, f = /* @__PURE__ */ new Set();
  if (o.artifactCodexSet)
    for (const [m, g] of Object.entries(o.artifactCodexSet)) {
      if (g === null) {
        const S = $t(c, m, !1);
        S && delete c[S];
        continue;
      }
      const p = $t(c, m, !0) ?? m, v = c[p], y = g.maxCharges !== void 0 ? Wn(g.maxCharges, 0, 999) : (v == null ? void 0 : v.maxCharges) ?? 1, x = g.charges !== void 0 ? Wn(g.charges, 0, y) : Wn(((v == null ? void 0 : v.charges) ?? y) + (g.chargesDelta ?? 0), 0, y);
      c[p] = {
        name: p,
        quality: g.quality ?? (v == null ? void 0 : v.quality) ?? "普通",
        charges: x,
        maxCharges: y,
        actionCost: g.actionCost ?? (v == null ? void 0 : v.actionCost) ?? "[附赠]",
        orthogonalTags: g.orthogonalTags ?? (v == null ? void 0 : v.orthogonalTags) ?? [],
        effect: g.effect ?? (v == null ? void 0 : v.effect) ?? ""
      }, f.add(p);
    }
  const d = Qf(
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
function mE(a, o, i) {
  const s = ad(a, o);
  return s.rejected ? a : s.nextState;
}
function gE(a, o, i, s) {
  if (o === "buy_item") {
    const c = typeof i.itemName == "string" ? i.itemName.trim() : "", f = i.unitPrice, d = typeof i.qty == "number" && Number.isFinite(i.qty) ? Math.floor(i.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "buy_item requires valid itemName, positive unitPrice, and qty" };
    const m = Math.round(f) * d, g = Zv(a, s);
    if (g.gold < m)
      return {
        rejected: !0,
        reason: `Insufficient gold to buy ${c}: need ${m}, have ${g.gold}`
      };
    const p = { ...a.inventory }, v = $t(p, c, !0) ?? c;
    p[v] = (p[v] ?? 0) + d;
    const y = g.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: -m, reason: `购买 ${c}×${d}` } }] : [], x = {
      summary: `购入 ${c}×${d}，花费 ${m} 金币`,
      tags: ["economy", "buy"]
    };
    return {
      nextState: {
        ...a,
        inventory: ki(p, _a),
        fallbackWalletGold: g.hasMvuBase ? a.fallbackWalletGold : g.gold - m
      },
      ...y.length > 0 ? { events: y } : {},
      actionFacts: [x]
    };
  }
  if (o === "sell_item") {
    const c = typeof i.itemName == "string" ? i.itemName.trim() : "", f = i.basePrice, d = typeof i.qty == "number" && Number.isFinite(i.qty) ? Math.floor(i.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "sell_item requires valid itemName, positive basePrice, and qty" };
    const m = $t(a.inventory, c, !1), g = m ? a.inventory[m] ?? 0 : 0;
    if (!m || g < d)
      return { rejected: !0, reason: `Cannot sell ${c}×${d}: only hold ${g}` };
    const p = lE(f) * d, v = { ...a.inventory };
    g - d <= 0 ? delete v[m] : v[m] = g - d;
    const y = Qf(
      a,
      v,
      { ...a.artifactCodex },
      a.equippedWeapon,
      a.equippedArmor,
      /* @__PURE__ */ new Set()
    ), x = Zv(a, s), S = [
      ...y.events,
      ...x.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: p, reason: `出售 ${m}×${d}` } }] : []
    ];
    return {
      nextState: {
        ...a,
        inventory: y.inventory,
        artifactCodex: y.artifactCodex,
        equippedWeapon: y.equippedWeapon,
        equippedArmor: y.equippedArmor,
        fallbackWalletGold: x.hasMvuBase ? a.fallbackWalletGold : x.gold + p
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
    const g = ad(a, { inventoryAdd: { [d]: -f } });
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
    const c = typeof i.materialKey == "string" ? i.materialKey.trim() : "", f = typeof i.materialQty == "number" && Number.isFinite(i.materialQty) ? Math.floor(i.materialQty) : 1, d = typeof i.outputItemName == "string" ? i.outputItemName.trim() : "", m = nd(i.quality) ? i.quality : "普通", g = typeof i.modifier == "number" && Number.isFinite(i.modifier) ? Math.round(i.modifier) : 0;
    if (!c || f <= 0 || !d)
      return { rejected: !0, reason: "craft_item requires materialKey, positive materialQty, and outputItemName" };
    const p = $t(a.inventory, c, !1), v = p ? a.inventory[p] ?? 0 : 0;
    if (!p || v < f)
      return { rejected: !0, reason: `Insufficient material ${c}: have ${v}, need ${f}` };
    const y = typeof i.explicitRoll == "number" && Number.isFinite(i.explicitRoll) && i.explicitRoll >= 1 && i.explicitRoll <= 20 ? Math.floor(i.explicitRoll) : s.rng.rollDice(1, 20)[0] ?? 10, x = iE(m, y, g, f), S = { ...a.inventory }, k = v - x.materialsConsumed;
    if (k <= 0 ? delete S[p] : S[p] = k, x.craftedQty > 0) {
      const $ = $t(S, d, !0) ?? d;
      S[$] = (S[$] ?? 0) + x.craftedQty;
    }
    const E = Qf(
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
          summary: `生产检定[${m} DC${x.dc}] d20(${x.roll})+${g}=${x.total} -> ${x.outcome} (耗材×${x.materialsConsumed}, 产出×${x.craftedQty}${x.bonusCharge > 0 ? ", 精益求精+1充能" : ""})`,
          tags: ["craft", x.outcome]
        }
      ]
    };
  }
  return { rejected: !0, reason: `Unsupported items-economy action: ${o}` };
}
function hE(a, o, i) {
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
        inventory: ki(f, _a)
      }
    };
  }
  return { nextState: a };
}
function vE(a) {
  const o = Object.entries(a.inventory).slice(0, 6).map(([s, c]) => `${s}×${c}`).join(","), i = Object.entries(a.artifactCodex).slice(0, 4).map(([s, c]) => `${s}(${c.charges}/${c.maxCharges})`).join(",");
  return [
    `武器:${a.equippedWeapon}`,
    `防具:${a.equippedArmor}`,
    ...o ? [`道具:${o}`] : ["道具:空"],
    ...i ? [`器物志:${i}`] : []
  ].join(" | ");
}
function pE() {
  return {
    id: qo,
    version: FS,
    schemaVersion: PS,
    manifest: JS,
    gmPrompt: tE,
    initialState: oy,
    migrate: (a) => fE(a),
    extractionSpec: {
      promptHint: nE,
      collectionCaps: {
        inventory: _a,
        artifactCodex: Io
      },
      validate: uE
    },
    reduce: mE,
    reduceV2: ad,
    handleAction: gE,
    handleEvent: hE,
    buildCodexEntries: WS,
    buildDeclarativePanel: eE,
    formatSummary: vE
  };
}
const Ti = "atlas", yE = "1.0.0", bE = 1, xE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, ld = 64, id = 128, od = 48, Rl = 6, rd = 32, ry = 8, Fv = 1200, Ol = 240, SE = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], Pv = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function sd(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Un(a, o) {
  return typeof a == "string" && a.length <= o;
}
function EE(a) {
  return typeof a == "string" && SE.includes(a);
}
function ud(a) {
  return a === "normal" || a === "danger";
}
function _E(a) {
  if (!sd(a) || a.name !== void 0 && !Un(a.name, Ol) || a.dossier !== void 0 && !Un(a.dossier, Fv) || a.rawCard !== void 0 && !Un(a.rawCard, Fv) || a.locked !== void 0 && typeof a.locked != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > Ol)
        return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > ry * 2)
        return !1;
      for (const o of a.keywords)
        if (!Un(o, 64))
          return !1;
    } else
      return !1;
  return typeof a.name == "string" && a.name.trim().length > 0 || typeof a.rawCard == "string" && a.rawCard.trim().length > 0;
}
function CE(a) {
  return !(!sd(a) || !Un(a.name, Ol) || a.name.trim().length === 0 || !Un(a.text, Ol) || a.text.trim().length === 0 || a.time !== void 0 && !Un(a.time, 64));
}
function AE(a) {
  if (!sd(a))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (a.location !== void 0 && !Un(a.location, Ol))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (a.locationSummary !== void 0 && !Un(a.locationSummary, Ol))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (a.time !== void 0 && !Un(a.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (a.inCombat !== void 0 && typeof a.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (a.danger !== void 0 && !ud(a.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (a.connectedFrom !== void 0 && !Un(a.connectedFrom, Ol))
    return { ok: !1, reason: "atlas.connectedFrom must be a bounded string." };
  let o;
  if (a.characters !== void 0) {
    if (!Array.isArray(a.characters) || a.characters.length > 16)
      return { ok: !1, reason: "atlas.characters must be an array of <= 16 items." };
    o = [];
    for (const s of a.characters) {
      if (!_E(s))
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
      if (!CE(s))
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
const TE = /* @__PURE__ */ new Set([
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
]), Jv = /* @__PURE__ */ new Set([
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
function sy(a) {
  let o = 2166136261;
  for (let i = 0; i < a.length; i++)
    o ^= a.charCodeAt(i), o = Math.imul(o, 16777619);
  return (o >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function el(a) {
  const o = a.trim(), i = o.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), s = i ? (i[1] ?? i[2] ?? "").trim() : "", c = i ? o.slice(i[0].length) : o, f = c.replace(/(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: o, quality: s, core: f || c.trim() };
}
function NE(a) {
  return a.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function uy(a) {
  const o = a.trim();
  return /地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(o) ? "metro" : /城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(o) ? "castle" : /森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(o) ? "forest" : /港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(o) ? "port" : /遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(o) ? "ruin" : /雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(o) ? "mountain" : /据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(o) ? "town" : "landmark";
}
const Cs = [
  [1, 0],
  [0, -1],
  [-1, 0],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1]
];
function ME(a, o, i) {
  const s = a ? Math.round(a.x) : 0, c = a ? Math.round(a.y) : 0, f = new Set(
    Object.values(i).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`)
  );
  if (!a && !f.has("0,0"))
    return { x: 0, y: 0 };
  const d = o ? parseInt(sy(o), 36) % Cs.length : 0, m = d > 0 ? [...Cs.slice(d), ...Cs.slice(0, d)] : Cs;
  for (const [g, p] of m) {
    const v = s + g, y = c + p;
    if (!f.has(`${v},${y}`))
      return { x: v, y };
  }
  for (let g = 2; g <= 64; g++) {
    for (const [p, v] of m) {
      const y = s + p * g, x = c + v * g;
      if (!f.has(`${y},${x}`))
        return { x: y, y: x };
    }
    for (let p = -g + 1; p <= g - 1; p++) {
      if (p === 0) continue;
      const v = [
        [s + g, c + p],
        [s - g, c + p],
        [s + p, c - g],
        [s + p, c + g]
      ];
      for (const [y, x] of v)
        if (!f.has(`${y},${x}`))
          return { x: y, y: x };
    }
  }
  return { x: s + 65, y: c };
}
function DE(a) {
  const o = a.trim();
  if (!o) return [];
  const i = /* @__PURE__ */ new Set(), s = o.split(/[·•]+/).map((f) => f.trim()).filter(Boolean), c = s.length >= 2 ? s.slice(1).join("·") : o;
  (s.length >= 2 || o.length >= 2 && !Jv.has(o)) && i.add(o);
  for (const f of c.split(/[·•\-/\\|\s、，,：:]+/).map((d) => d.trim()).filter(Boolean))
    f.length >= 2 && !Jv.has(f) && i.add(f);
  return i.size === 0 && (o.length >= 3 || s.length >= 2) && i.add(o), [...i];
}
function Ks(a, o) {
  const i = [], s = /* @__PURE__ */ new Set(), c = el(o).core, f = (m, g = !1) => {
    const p = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    p && (!g && (p.length < 2 || TE.has(p)) || s.has(p) || (s.add(p), i.push(p)));
  };
  c.length >= 2 && f(c, !0);
  const d = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const m of d)
    f(m, !1);
  return i.length === 0 && c.length > 0 && f(c, !0), i.slice(0, ry);
}
function kE(a, o = "") {
  const i = a.split(/\r?\n/).map((d) => NE(d.trim())).filter(Boolean);
  let s = "", c = "";
  for (const d of i) {
    if (!s) {
      const g = d.match(/^目标[:：]\s*(.+)$/);
      if (g && g[1]) {
        const p = g[1].replace(/\*\*|__|`/g, "").trim(), v = p.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
        v ? s = v : s = [
          ...p.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)
        ].map((x) => (x[1] ?? "").trim()).filter(
          (x) => x.length > 0 && !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(x)
        )[0] ?? p.replace(/[\[【（(\]】）)]/g, "").trim();
        continue;
      }
    }
    const m = d.match(/^触发词[:：]\s*(.+)$/);
    m && m[1] && (c = m[1].replace(/\*\*|__|`/g, "").trim());
  }
  const f = el(s || o).core || s || o || `角色_${sy(a)}`;
  return {
    name: f,
    keywords: Ks(c, f),
    dossier: i.join(`
`)
  };
}
function Oi(a, o, i = Rl) {
  const s = a ? [...a] : [];
  for (const c of o ?? []) {
    const f = c.text.trim();
    if (!f) continue;
    const d = c.time.trim() || "近期";
    s.some((m) => m.time === d && m.text === f) || s.push({ time: d, text: f });
  }
  return s.length > i ? s.slice(-i) : s;
}
function zs(a, o, i = !0) {
  const s = o.trim(), c = el(s).core;
  if (!c) return null;
  if (Object.prototype.hasOwnProperty.call(a, s)) return s;
  const f = Object.keys(a), d = f.find((m) => el(m).core === c);
  if (d) return d;
  if (i && c.length >= 2) {
    const m = f.filter((g) => {
      const p = el(g).core;
      return p.length >= 2 && (p.includes(c) || c.includes(p));
    });
    if (m.length === 1 && m[0] !== void 0)
      return m[0];
  }
  return null;
}
function OE(a, o) {
  const i = [];
  for (const s of Object.values(a.nodes)) {
    const c = DE(s.name);
    if (c.length === 0)
      continue;
    const f = s.summary ? ` ${s.summary}` : " 已探索地标", d = s.danger === "danger" ? " [曾发生交锋]" : "";
    i.push({
      id: `${Ti}:loc:${s.name}`,
      pluginId: Ti,
      scope: "global",
      keys: c,
      priority: 50,
      content: `[LOC_DOSSIER // ${s.name}]${f}${d}`,
      tags: ["atlas", "location", s.biome, s.danger]
    });
  }
  for (const s of Object.values(a.roster)) {
    const c = Ks(s.keywords, s.name);
    if (c.length === 0)
      continue;
    const f = s.chronicle.length > 0 ? `
【近期经历】
${s.chronicle.map((d) => `- [${d.time || "近期"}] ${d.text}`).join(`
`)}` : "";
    i.push({
      id: `${Ti}:char:${s.name}`,
      pluginId: Ti,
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
function wE(a, o) {
  const i = Object.values(a.nodes), s = Object.values(a.roster), c = Object.keys(a.pendingLore).length, f = a.currentLocation ? a.nodes[a.currentLocation] : void 0, d = f ? Pv[f.biome].label : "未记录", m = i.slice(0, 12).map((p) => ({
    id: p.name,
    label: `${p.name === a.currentLocation ? "★ " : ""}${p.name}`,
    detail: `${Pv[p.biome].label}${p.danger === "danger" ? " · ⚠曾交锋" : ""}${p.summary ? ` · ${p.summary.slice(0, 32)}` : ""}`,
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
    pluginId: Ti,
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
const RE = [
  "【地图与角色志规范】",
  "- 地点命名采用「大区域·具体场所」（如「灰烬港·锈锚酒馆」），避免仅写泛词（如「大厅」「森林」）。",
  "- 重要人物首次正式登场或身份蜕变时，使用 <character> 块记录「目标」「触发词」与核心微雕设定。",
  "- 角色关键经历与阵营变化在剧情中自然呈现，由副通道沉淀入编年史。"
].join(`
`), jE = [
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
function Qs(a) {
  const o = a.trim();
  return o.length === 0 || o === "无" || o === "未知";
}
function cy(a, o, i) {
  return a.some(
    (s) => s.from === o && s.to === i || s.from === i && s.to === o
  );
}
function fy(a) {
  var i;
  const o = Object.values(a);
  return o.length === 0 ? "" : (o.sort((s, c) => c.visitCount !== s.visitCount ? c.visitCount - s.visitCount : s.name < c.name ? -1 : s.name > c.name ? 1 : 0), ((i = o[0]) == null ? void 0 : i.name) ?? "");
}
function cd(a, o, i) {
  var x, S;
  const s = o.trim();
  if (Qs(s))
    return { state: a, locationChanged: !1 };
  const c = ((x = i.time) == null ? void 0 : x.trim()) || "未知", f = ((S = i.summary) == null ? void 0 : S.trim()) ?? "", d = i.inCombat === !0 || i.danger === "danger", m = { ...a.nodes };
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
    if (Object.keys(m).length >= ld)
      return { state: a, locationChanged: !1 };
    const k = p ? m[p] ?? null : null, E = ME(k, s, m);
    m[s] = {
      name: s,
      x: E.x,
      y: E.y,
      biome: uy(s),
      danger: d ? "danger" : "normal",
      summary: f,
      firstTime: c,
      lastTime: c,
      visitCount: 1,
      locked: !1
    };
  }
  p && p !== s && m[p] && g.length < id && !cy(g, p, s) && (g = [...g, { from: p, to: s }]);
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
function dy(a, o) {
  const i = typeof o.rawCard == "string" && o.rawCard.trim().length > 0 ? kE(o.rawCard, o.name ?? "") : null, s = (o.name ?? (i == null ? void 0 : i.name) ?? "").trim();
  if (!s)
    return { state: a, charName: null };
  const c = el(s).core || s, d = zs(a.roster, s, !1) ?? c, m = a.roster[d];
  if (!m && Object.keys(a.roster).length >= od)
    return { state: a, charName: null };
  const g = Ks(
    o.keywords ?? (i == null ? void 0 : i.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    d
  ), p = (o.dossier ?? (i == null ? void 0 : i.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), v = typeof o.locked == "boolean" ? o.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...a.pendingLore
  };
  let x = [];
  const S = Object.keys(a.roster).filter(($) => $ !== d).map(($) => el($).core);
  for (const $ of Object.keys(y)) {
    const J = $ === c || $ === d, C = !J && c.length >= 2 && $.length >= 2 && (c.includes($) || $.includes(c)) && !S.some(
      (A) => A.length > 0 && (A === $ || A.includes($) || $.includes(A))
    );
    (J || C) && (x = Oi(
      x,
      y[$],
      Rl
    ), delete y[$]);
  }
  const k = Oi(
    m == null ? void 0 : m.chronicle,
    x,
    Rl
  ), E = {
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
      roster: E,
      pendingLore: y
    },
    charName: d
  };
}
function fd(a, o) {
  var m;
  const i = o.text.trim(), s = el(o.name).core;
  if (!s || !i)
    return a;
  const c = ((m = o.time) == null ? void 0 : m.trim()) || "近期", f = zs(a.roster, o.name, !0);
  if (f) {
    const g = a.roster[f];
    if (!g) return a;
    const p = Oi(
      g.chronicle,
      [{ time: c, text: i }],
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
  return !Object.prototype.hasOwnProperty.call(d, s) && Object.keys(d).length >= rd ? a : (d[s] = Oi(
    d[s],
    [{ time: c, text: i }],
    Rl
  ), {
    ...a,
    pendingLore: d
  });
}
function my() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function zE(a) {
  if (!xa(a))
    return my();
  const o = {};
  if (xa(a.nodes))
    for (const [m, g] of Object.entries(a.nodes).slice(0, ld)) {
      if (!xa(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const v = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      o[p] = {
        name: p,
        x: v,
        y,
        biome: EE(g.biome) ? g.biome : uy(p),
        danger: ud(g.danger) ? g.danger : "normal",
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
      if (i.length >= id) break;
      if (!xa(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", p = typeof m.to == "string" ? m.to.trim() : "";
      !g || !p || g === p || !o[g] || !o[p] || cy(i, g, p) || i.push({ from: g, to: p });
    }
  const s = {};
  if (xa(a.roster))
    for (const [m, g] of Object.entries(a.roster).slice(0, od)) {
      if (!xa(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const v = Array.isArray(g.keywords) ? g.keywords.filter((x) => typeof x == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(xa).map((x) => ({
        time: typeof x.time == "string" ? x.time : "近期",
        text: typeof x.text == "string" ? x.text : ""
      })).filter((x) => x.text.trim().length > 0) : [];
      s[p] = {
        name: p,
        keywords: Ks(v, p),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: Oi([], y, Rl),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const c = {};
  if (xa(a.pendingLore))
    for (const [m, g] of Object.entries(a.pendingLore).slice(
      0,
      rd
    )) {
      if (!Array.isArray(g)) continue;
      const p = g.filter(xa).map((v) => ({
        time: typeof v.time == "string" ? v.time : "近期",
        text: typeof v.text == "string" ? v.text : ""
      })).filter((v) => v.text.trim().length > 0);
      p.length > 0 && (c[m] = Oi([], p, Rl));
    }
  const f = typeof a.currentLocation == "string" ? a.currentLocation.trim() : "";
  return {
    currentLocation: f && o[f] ? f : fy(o),
    nodes: o,
    edges: i,
    roster: s,
    pendingLore: c
  };
}
function gy(a, o) {
  let i = a;
  if (typeof o.location == "string" && !Qs(o.location))
    i = cd(i, o.location, {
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
      i = dy(i, s).state;
  if (o.loreEvents)
    for (const s of o.loreEvents)
      i = fd(i, s);
  return i;
}
function $E(a, o, i) {
  const s = gy(a, o), c = [];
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
function UE(a, o, i, s) {
  switch (o) {
    case "travel_to":
    case "select_location": {
      const c = typeof i.location == "string" ? i.location.trim() : "";
      if (Qs(c))
        return { rejected: !0, reason: "地点名称不能为空或无效。" };
      const f = typeof i.summary == "string" ? i.summary : void 0, d = typeof i.time == "string" ? i.time : void 0, m = ud(i.danger) ? i.danger : void 0, g = typeof i.connectedFrom == "string" ? i.connectedFrom : void 0, { state: p, locationChanged: v } = cd(a, c, {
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
      ], x = v ? [
        {
          type: "atlas.location.changed",
          payload: { from: a.currentLocation, to: c }
        }
      ] : [];
      return {
        nextState: p,
        actionFacts: y,
        ...x.length > 0 ? { events: x } : {}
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
      ), g = a.currentLocation === c ? fy(d) : a.currentLocation;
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
      const c = typeof i.rawCard == "string" ? i.rawCard : void 0, f = typeof i.name == "string" ? i.name : void 0, d = typeof i.dossier == "string" ? i.dossier : void 0, m = typeof i.locked == "boolean" ? i.locked : void 0, g = Array.isArray(i.keywords) ? i.keywords.filter((y) => typeof y == "string") : typeof i.keywords == "string" ? i.keywords : void 0, { state: p, charName: v } = dy(a, {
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
        nextState: fd(a, {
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
      const c = typeof i.name == "string" ? i.name.trim() : "", f = zs(a.roster, c, !1);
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
      const c = typeof i.name == "string" ? i.name.trim() : "", f = zs(a.roster, c, !1);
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
function LE(a, o, i) {
  if (o.type === "mvu.location.changed" || o.type === "atlas.record_location") {
    const s = typeof o.payload.location == "string" ? o.payload.location : typeof o.payload.to == "string" ? o.payload.to : "";
    if (Qs(s))
      return { nextState: a };
    const c = typeof o.payload.summary == "string" ? o.payload.summary : void 0, f = typeof o.payload.time == "string" ? o.payload.time : void 0, d = o.payload.inCombat === !0, { state: m } = cd(a, s, {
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
      nextState: fd(a, {
        name: s,
        text: c,
        ...f !== void 0 ? { time: f } : {}
      })
    };
  }
  return { nextState: a };
}
function BE(a) {
  const o = Object.keys(a.nodes).length, i = Object.keys(a.roster).length, s = a.currentLocation || "未记录", c = a.currentLocation ? a.nodes[a.currentLocation] : void 0, f = (c == null ? void 0 : c.danger) === "danger" ? "(交锋区)" : "";
  return `位置:${s}${f} | 已探:${o}点/${a.edges.length}路 | 角色志:${i}人`;
}
function HE() {
  return {
    id: Ti,
    version: yE,
    schemaVersion: bE,
    manifest: xE,
    gmPrompt: RE,
    initialState: my,
    migrate: (a) => zE(a),
    extractionSpec: {
      promptHint: jE,
      collectionCaps: {
        nodes: ld,
        edges: id,
        roster: od,
        pendingLore: rd
      },
      validate: AE
    },
    reduce: gy,
    reduceV2: $E,
    handleAction: UE,
    handleEvent: LE,
    buildCodexEntries: OE,
    buildDeclarativePanel: wE,
    formatSummary: BE
  };
}
const Ni = "memory-codex", qE = "1.0.0", IE = 1, VE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description: "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。"
};
function GE(a, o) {
  return a.realmId ? o !== null && a.realmId === o : !0;
}
function YE(a, o) {
  var m;
  const i = ((m = o.activeRealm) == null ? void 0 : m.realmId) ?? null, s = a.records.filter(
    (g) => GE(g, i)
  );
  if (s.length === 0)
    return [];
  const c = [], f = s.slice(-a.recentWindow), d = new Set(f.map((g) => g.id));
  if (f.length > 0) {
    const g = f.map(
      (p) => `- [${p.time}] ${p.title}：${p.summary}`
    );
    c.push({
      id: `${Ni}:recent-window`,
      pluginId: Ni,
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
      id: `${Ni}:rec:${g.id}`,
      pluginId: Ni,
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
const wi = 80, hy = 8, dd = 4, Vo = 1, Go = 10, md = 80, gd = 360;
function vy(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Ko(a) {
  return a === 1 || a === 2 || a === 3;
}
function Zs(a) {
  return Number.isFinite(a) ? Math.max(
    Vo,
    Math.min(Go, Math.floor(a))
  ) : dd;
}
function Zf(a, o) {
  const i = [], s = /* @__PURE__ */ new Set(), c = (d) => {
    const m = d.trim();
    m.length < 2 || m.length > 48 || s.has(m) || (s.add(m), i.push(m));
  }, f = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const d of f)
    c(d);
  return i.length === 0 && c(o), i.slice(0, hy);
}
function XE(a) {
  if (!vy(a) || typeof a.title != "string" || a.title.trim().length === 0 || a.title.length > md || typeof a.summary != "string" || a.summary.trim().length === 0 || a.summary.length > gd || a.id !== void 0 && (typeof a.id != "string" || a.id.trim().length === 0 || a.id.length > 64) || a.importance !== void 0 && !Ko(a.importance) || a.pinned !== void 0 && typeof a.pinned != "boolean" || a.time !== void 0 && (typeof a.time != "string" || a.time.length > 64) || a.realmScoped !== void 0 && typeof a.realmScoped != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > 240) return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > hy * 2) return !1;
      for (const o of a.keywords)
        if (typeof o != "string" || o.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function KE(a) {
  if (!vy(a))
    return { ok: !1, reason: "memory-codex delta must be a plain object." };
  let o;
  if (a.entries !== void 0) {
    if (!Array.isArray(a.entries) || a.entries.length > 12)
      return { ok: !1, reason: "memory-codex.entries must be an array of <= 12 items." };
    o = [];
    for (const s of a.entries) {
      if (!XE(s))
        return { ok: !1, reason: "memory-codex.entries contains an invalid entry." };
      o.push(s);
    }
  }
  let i;
  if (a.recentWindow !== void 0) {
    if (typeof a.recentWindow != "number" || !Number.isFinite(a.recentWindow) || a.recentWindow < Vo || a.recentWindow > Go)
      return {
        ok: !1,
        reason: `memory-codex.recentWindow must be between ${Vo} and ${Go}.`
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
function QE(a, o) {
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
    pluginId: Ni,
    title: "🧠 剧情记忆库",
    subtitle: `已沉淀 ${a.records.length}/${wi} 条 · 置顶 ${i} 条`,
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
            max: wi,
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
                params: { recentWindow: Math.max(Vo, a.recentWindow - 1) },
                disabled: a.recentWindow <= Vo
              },
              {
                label: "窗口 +1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.min(Go, a.recentWindow + 1) },
                disabled: a.recentWindow >= Go,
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
const ZE = [
  "【剧情记忆与连续性规范】",
  "- 引用已召回的 [RECENT_MEMORY] 与 [MEMORY // ...] 关键事实，保持承诺、因果与伏笔前后一致。",
  "- 无需在正文输出记忆归档标签，关键事件摘要由副通道自动沉淀。"
].join(`
`), FE = [
  "memory-codex 插件增量 JSON 字段：",
  "- entries?: Array<{ title: string; summary: string; keywords?: string[]; importance?: 1 | 2 | 3; pinned?: boolean; time?: string; realmScoped?: boolean }>",
  "- recentWindow?: number（最近常驻召回窗口 1..10）"
].join(`
`);
function Wv(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function py(a) {
  if (a.length <= wi)
    return a;
  const o = [...a];
  for (; o.length > wi; ) {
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
function Yo(a, o, i, s) {
  var k, E;
  const c = o.title.trim().slice(0, md), f = o.summary.trim().slice(0, gd);
  if (!c || !f)
    return { state: a, record: null };
  const d = ((k = o.time) == null ? void 0 : k.trim()) || `T${i}`, m = Ko(o.importance) ? o.importance : 2, g = o.pinned === !0, p = Zf(o.keywords, c), v = o.realmScoped === !0 && s ? s : void 0, y = a.records.findIndex(
    ($) => o.id !== void 0 && $.id === o.id || $.title === c && $.summary === f
  );
  if (y >= 0) {
    const $ = a.records[y];
    if (!$) return { state: a, record: null };
    const J = {
      ...$,
      time: d,
      keywords: o.keywords !== void 0 ? Zf(o.keywords, c) : $.keywords,
      importance: o.importance !== void 0 ? o.importance : $.importance,
      pinned: o.pinned !== void 0 ? o.pinned : $.pinned
    }, C = [...a.records];
    return C[y] = J, {
      state: { ...a, records: C },
      record: J
    };
  }
  const S = {
    id: ((E = o.id) == null ? void 0 : E.trim()) || `mem_${a.nextSeq}`,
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
      records: py([...a.records, S])
    },
    record: S
  };
}
function yy() {
  return {
    records: [],
    recentWindow: dd,
    nextSeq: 1
  };
}
function PE(a) {
  if (!Wv(a))
    return yy();
  const o = [];
  if (Array.isArray(a.records)) {
    let c = 1;
    for (const f of a.records) {
      if (!Wv(f)) continue;
      const d = typeof f.title == "string" ? f.title.trim().slice(0, md) : "", m = typeof f.summary == "string" ? f.summary.trim().slice(0, gd) : "";
      if (!d || !m) continue;
      const g = typeof f.id == "string" && f.id.trim().length > 0 ? f.id.trim() : `mem_${c++}`, p = typeof f.turn == "number" && Number.isFinite(f.turn) && f.turn >= 0 ? Math.floor(f.turn) : 0, v = Array.isArray(f.keywords) ? f.keywords.filter((x) => typeof x == "string") : void 0, y = typeof f.realmId == "string" && f.realmId.trim().length > 0 ? f.realmId.trim() : void 0;
      o.push({
        id: g,
        turn: p,
        time: typeof f.time == "string" ? f.time : `T${p}`,
        title: d,
        summary: m,
        keywords: Zf(v, d),
        importance: Ko(f.importance) ? f.importance : 2,
        pinned: f.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const i = typeof a.recentWindow == "number" ? Zs(a.recentWindow) : dd, s = typeof a.nextSeq == "number" && Number.isFinite(a.nextSeq) && a.nextSeq > o.length ? Math.floor(a.nextSeq) : o.length + 1;
  return {
    records: py(o),
    recentWindow: i,
    nextSeq: s
  };
}
function JE(a, o) {
  let i = a;
  if (typeof o.recentWindow == "number" && (i = {
    ...i,
    recentWindow: Zs(o.recentWindow)
  }), o.entries)
    for (const s of o.entries)
      i = Yo(i, s, i.nextSeq, null).state;
  return i;
}
function WE(a, o, i) {
  var c;
  let s = a;
  if (typeof o.recentWindow == "number" && (s = {
    ...s,
    recentWindow: Zs(o.recentWindow)
  }), o.entries) {
    const f = ((c = i.activeRealm) == null ? void 0 : c.realmId) ?? null;
    for (const d of o.entries)
      s = Yo(
        s,
        d,
        i.logicalClock.turn,
        f
      ).state;
  }
  return { nextState: s };
}
function e_(a, o, i, s) {
  var c;
  switch (o) {
    case "add_memory": {
      const f = typeof i.title == "string" ? i.title.trim() : "", d = typeof i.summary == "string" ? i.summary.trim() : "";
      if (!f || !d)
        return { rejected: !0, reason: "新增记忆需要有效的标题与摘要。" };
      const m = Array.isArray(i.keywords) ? i.keywords.filter((k) => typeof k == "string") : typeof i.keywords == "string" ? i.keywords : void 0, g = Ko(i.importance) ? i.importance : 2, p = i.pinned === !0, v = typeof i.time == "string" ? i.time : void 0, y = i.realmScoped === !0, { state: x, record: S } = Yo(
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
        nextState: x,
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
      const d = Zs(f);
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
function t_(a, o, i) {
  var s, c;
  if (o.type === "memory.record") {
    const f = typeof o.payload.title == "string" ? o.payload.title.trim() : "", d = typeof o.payload.summary == "string" ? o.payload.summary.trim() : "";
    if (!f || !d)
      return { nextState: a };
    const m = Array.isArray(o.payload.keywords) ? o.payload.keywords.filter((x) => typeof x == "string") : typeof o.payload.keywords == "string" ? o.payload.keywords : void 0, g = Ko(o.payload.importance) ? o.payload.importance : 2, p = o.payload.pinned === !0, v = o.payload.realmScoped === !0, { state: y } = Yo(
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
    const f = typeof o.payload.displayName == "string" ? o.payload.displayName : typeof o.payload.key == "string" ? o.payload.key : "底线", { state: d } = Yo(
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
function n_(a) {
  const o = a.records.filter((c) => c.pinned).length, i = a.records[a.records.length - 1], s = i ? ` | 最新:${i.title}` : "";
  return `记忆:${a.records.length}/${wi}(置顶${o}|窗口${a.recentWindow})${s}`;
}
function a_() {
  return {
    id: Ni,
    version: qE,
    schemaVersion: IE,
    manifest: VE,
    gmPrompt: ZE,
    initialState: yy,
    migrate: (a) => PE(a),
    extractionSpec: {
      promptHint: FE,
      collectionCaps: {
        records: wi
      },
      validate: KE
    },
    reduce: JE,
    reduceV2: WE,
    handleAction: e_,
    handleEvent: t_,
    buildCodexEntries: YE,
    buildDeclarativePanel: QE,
    formatSummary: n_
  };
}
const by = 145, xy = 86, l_ = 0.45, i_ = 2.4, o_ = 30, $s = {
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
function r_(a) {
  if (!Sa(a))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const o = {};
  if (Sa(a.nodes))
    for (const [d, m] of Object.entries(a.nodes)) {
      if (!Sa(m)) continue;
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
      if (!Sa(d)) continue;
      const m = typeof d.from == "string" ? d.from : "", g = typeof d.to == "string" ? d.to : "";
      m && g && o[m] && o[g] && i.push({ from: m, to: g });
    }
  const s = {};
  if (Sa(a.roster))
    for (const [d, m] of Object.entries(a.roster)) {
      if (!Sa(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const p = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], v = Array.isArray(m.chronicle) ? m.chronicle.filter(Sa).map((y) => ({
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
  const c = Sa(a.pendingLore) ? Object.keys(a.pendingLore).filter((d) => {
    const m = a.pendingLore && Sa(a.pendingLore) ? a.pendingLore[d] : null;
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
function s_(a, o = 10) {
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
function u_(a) {
  const o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const s of a) {
    const c = s_(s.name, 10);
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
function As(a) {
  return Number.isFinite(a) ? Math.min(
    i_,
    Math.max(l_, Number(a.toFixed(2)))
  ) : 1;
}
function ks(a, o, i, s, c) {
  const f = s / 2, d = c / 2;
  return [
    f + (a * by - i.camX) * i.zoom,
    d + (o * xy - i.camY) * i.zoom
  ];
}
function c_(a, o, i, s, c, f, d = o_) {
  let m = null, g = d;
  for (const p of i) {
    const [v, y] = ks(
      p.x,
      p.y,
      s,
      c,
      f
    ), x = Math.hypot(a - v, o - y);
    x < g && (g = x, m = p);
  }
  return m;
}
const f_ = "view-atlas-canvas", d_ = "atlas";
function m_(a) {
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
function ep(a) {
  if (!a) return 0;
  let o = 0;
  const i = a.querySelectorAll("canvas");
  for (const s of i)
    s.width = 0, s.height = 0, o += 1;
  return o;
}
function tp(a, o, i, s) {
  if (!a.isConnected) return;
  const c = a.getContext("2d", { alpha: !1 });
  if (!c) return;
  const f = a.getBoundingClientRect(), d = Math.max(120, Math.round(f.width || 300)), m = Math.max(120, Math.round(f.height || 240)), g = o.ownerDocument.defaultView, p = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), v = Math.round(d * p), y = Math.round(m * p);
  (a.width !== v || a.height !== y) && (a.width = v, a.height = y);
  const x = m_(o);
  c.setTransform(p, 0, 0, p, 0, 0), c.fillStyle = x.bg, c.fillRect(0, 0, d, m), c.save(), c.globalAlpha = 0.45, c.strokeStyle = x.gold, c.lineWidth = 1.5, c.beginPath();
  for (const E of i.edges) {
    const $ = i.nodes[E.from], J = i.nodes[E.to];
    if (!$ || !J) continue;
    const [C, A] = ks($.x, $.y, s, d, m), [I, w] = ks(J.x, J.y, s, d, m);
    c.moveTo(C, A), c.lineTo(I, w);
  }
  c.stroke(), c.restore();
  const S = Object.values(i.nodes), k = u_(S);
  c.textAlign = "center";
  for (const E of S) {
    const [$, J] = ks(E.x, E.y, s, d, m);
    if ($ < -90 || $ > d + 90 || J < -40 || J > m + 40) continue;
    const C = E.name === i.currentLocation, A = E.name === s.selectedLoc, I = $s[E.biome] ?? $s.landmark;
    I && (A && (c.strokeStyle = x.cyan, c.lineWidth = 1.5, c.beginPath(), c.arc($, J, 12.5, 0, Math.PI * 2), c.stroke()), c.fillStyle = C ? x.gold : E.danger === "danger" ? "#2c0b12" : I.fill, c.strokeStyle = C ? x.goldHi : E.danger === "danger" ? x.crimson : I.stroke, c.lineWidth = C ? 2.2 : 1.6, c.beginPath(), c.arc($, J, 9, 0, Math.PI * 2), c.fill(), c.stroke(), c.font = "800 9px monospace", c.fillStyle = C ? x.bg : E.danger === "danger" ? "#ff859d" : I.stroke, c.fillText(I.sym, $, J + 3), c.font = "700 11px monospace", c.fillStyle = C ? x.gold : A ? x.cyan : x.txt, c.fillText(k.get(E.name) ?? E.name, $, J + 22));
  }
}
function g_(a = {}) {
  const o = a.id ?? f_, i = a.pluginId ?? d_, s = a.slot ?? "drawer_tab", c = a.title ?? "🗺️ 地图与角色志";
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
      let y = "map", x = null, S = null, k = null, E = "", $ = "";
      const J = /* @__PURE__ */ new Set();
      let C = !1;
      const A = (Q, ue) => {
        if (!p) return;
        const K = p.setTimeout(() => {
          J.delete(K), C || Q();
        }, ue);
        J.add(K);
      }, I = () => {
        x !== null && p && typeof p.cancelAnimationFrame == "function" && p.cancelAnimationFrame(x), x = null;
      }, w = () => r_(m.getPluginState()), q = (Q) => {
        const ue = Q.currentLocation ? Q.nodes[Q.currentLocation] : void 0;
        ue ? (v.camX = ue.x * by, v.camY = ue.y * xy, v.selectedLoc = ue.name) : (v.camX = 0, v.camY = 0, v.selectedLoc = ""), v.zoom = 1, v.hasUserPanned = !1;
      }, M = g.createElement("div");
      M.setAttribute("data-mvu-atlas-view", "true"), M.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const G = g.createElement("div");
      G.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const te = g.createElement("button");
      te.type = "button", te.setAttribute("data-atlas-tab", "map");
      const ne = g.createElement("button");
      ne.type = "button", ne.setAttribute("data-atlas-tab", "roster");
      const oe = g.createElement("div");
      oe.style.cssText = "display:flex;flex-direction:column;gap:8px;", G.append(te, ne), M.append(G, oe), d.replaceChildren(M);
      const X = (Q, ue) => {
        Q.style.cssText = ue ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, W = () => {
        if (C || y !== "map" || !S) return;
        const Q = S;
        if (p && typeof p.requestAnimationFrame == "function") {
          if (x !== null) return;
          x = p.requestAnimationFrame(() => {
            x = null, !C && y === "map" && S === Q && tp(Q, M, w(), v);
          });
        } else
          tp(Q, M, w(), v);
      }, fe = (Q, ue = "default") => {
        const K = g.createElement("button");
        K.type = "button", K.textContent = Q;
        const de = ue === "danger" ? "var(--mvu-crimson,#ff2e55)" : ue === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", he = ue === "danger" ? "#ff9eb0" : ue === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return K.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${he};border:1px solid ${de};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, K;
      }, ce = () => {
        if (C) return;
        const Q = w();
        if (te.textContent = `🗺️ 探索地图(${Object.keys(Q.nodes).length})`, ne.textContent = `♟ 角色志(${Object.keys(Q.roster).length})`, X(te, y === "map"), X(ne, y === "roster"), I(), k && (k.disconnect(), k = null), ep(oe), S = null, oe.replaceChildren(), y === "map") {
          !v.hasUserPanned && Q.currentLocation && Q.nodes[Q.currentLocation] && q(Q), (!v.selectedLoc || !Q.nodes[v.selectedLoc]) && (v.selectedLoc = Q.currentLocation || Object.keys(Q.nodes)[0] || "");
          const ue = g.createElement("div");
          ue.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const K = g.createElement("span");
          K.setAttribute("data-atlas-zoom", "true"), K.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const de = () => {
            K.textContent = `${Math.round(v.zoom * 100)}%`;
          };
          de();
          const he = fe("＋ 放大");
          he.addEventListener("click", () => {
            v.zoom = As(v.zoom * 1.2), de(), W();
          });
          const ye = fe("－ 缩小");
          ye.addEventListener("click", () => {
            v.zoom = As(v.zoom / 1.2), de(), W();
          });
          const T = fe("⌖ 回到当前", "cyan");
          T.addEventListener("click", () => {
            q(w()), de(), pe(), W();
          }), ue.append(he, K, ye, T);
          const B = g.createElement("canvas");
          B.setAttribute("data-atlas-canvas", "true"), B.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", S = B;
          const ae = g.createElement("div");
          ae.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", ae.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const ee = g.createElement("div");
          ee.setAttribute("data-atlas-detail", "true"), ee.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const O = g.createElement("div");
          O.style.cssText = "white-space:pre-wrap;";
          const me = g.createElement("div");
          me.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const be = fe("📌 锁定", "cyan"), ie = fe("✕ 移除此地标", "danger");
          me.append(be, ie), ee.append(O, me);
          const pe = () => {
            const _e = w(), ze = v.selectedLoc ? _e.nodes[v.selectedLoc] : void 0;
            if (!ze) {
              E = "", O.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", me.style.display = "none";
              return;
            }
            E && E !== ze.name && (E = "");
            const it = $s[ze.biome] ?? $s.landmark, Ht = [
              ze.name === _e.currentLocation ? "当前所在" : "",
              (it == null ? void 0 : it.label) ?? "地标",
              ze.danger === "danger" ? "⚠曾发生交锋" : "",
              ze.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), Bn = ze.summary ? `
地点笔记：${ze.summary}` : `
地点笔记：（暂无记录）`;
            O.textContent = `◈ ${ze.name} [${Ht}]
记录时间：${ze.lastTime || ze.firstTime || "未知"}${Bn}`, be.textContent = ze.locked ? "🔓 解锁地标" : "📌 锁定地标", ie.textContent = E === ze.name ? "⚠ 再点确认移除" : "✕ 移除此地标", ie.disabled = ze.locked, me.style.display = "flex";
          };
          be.addEventListener("click", () => {
            v.selectedLoc && (m.dispatchAction("toggle_location_lock", {
              location: v.selectedLoc
            }), pe());
          }), ie.addEventListener("click", () => {
            const _e = v.selectedLoc;
            if (_e) {
              if (E !== _e) {
                E = _e, ie.textContent = "⚠ 再点确认移除", A(() => {
                  E === _e && (E = "", pe());
                }, 3e3);
                return;
              }
              E = "", m.dispatchAction("remove_location", { location: _e }), ce();
            }
          });
          const Ce = /* @__PURE__ */ new Map();
          let at = !1, ft = !1, lt = !1, He = null, Te = 0, pt = 0, on = 0, Ut = 0, Tn = 0, Ln = 1;
          const Nn = () => {
            const _e = [...Ce.values()];
            if (_e.length < 2) return 0;
            const ze = _e[0], it = _e[1];
            return !ze || !it ? 0 : Math.hypot(ze.x - it.x, ze.y - it.y);
          };
          B.addEventListener("pointerdown", (_e) => {
            if (Ce.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), typeof B.setPointerCapture == "function")
              try {
                B.setPointerCapture(_e.pointerId);
              } catch {
              }
            Ce.size === 1 ? (at = !0, ft = !1, lt = !1, He = _e.pointerId, Te = on = _e.clientX, pt = Ut = _e.clientY) : Ce.size === 2 && (at = !1, ft = !0, lt = !0, He = null, Tn = Math.max(10, Nn()), Ln = v.zoom);
          }), B.addEventListener("pointermove", (_e) => {
            if (Ce.has(_e.pointerId)) {
              if (Ce.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), Ce.size >= 2) {
                const ze = Nn();
                Tn > 0 && ze > 0 && (v.zoom = As(
                  Ln * (ze / Tn)
                ), de(), W());
                return;
              }
              !at || _e.pointerId !== He || (!ft && (Math.abs(_e.clientX - Te) > 6 || Math.abs(_e.clientY - pt) > 6) && (ft = !0), ft && (v.hasUserPanned = !0, v.camX -= (_e.clientX - on) / v.zoom, v.camY -= (_e.clientY - Ut) / v.zoom, on = _e.clientX, Ut = _e.clientY, W()));
            }
          });
          const Aa = (_e) => {
            if (Ce.delete(_e.pointerId), typeof B.releasePointerCapture == "function")
              try {
                B.releasePointerCapture(_e.pointerId);
              } catch {
              }
            if (Ce.size === 1) {
              const it = Ce.entries().next().value;
              it && (at = !0, ft = !0, He = it[0], on = it[1].x, Ut = it[1].y);
              return;
            }
            const ze = !lt && at && !ft && _e.type === "pointerup" && _e.pointerId === He;
            if (at = !1, He = null, Ce.size === 0 && (lt = !1), ze) {
              const it = B.getBoundingClientRect(), Ht = _e.clientX - it.left, Bn = _e.clientY - it.top, ta = c_(
                Ht,
                Bn,
                Object.values(w().nodes),
                v,
                it.width || 300,
                it.height || 240
              );
              ta && (v.selectedLoc = ta.name, pe(), W());
            }
          };
          B.addEventListener("pointerup", Aa), B.addEventListener("pointercancel", Aa), B.addEventListener(
            "wheel",
            (_e) => {
              _e.preventDefault(), v.zoom = As(
                v.zoom * (_e.deltaY < 0 ? 1.1 : 0.9)
              ), de(), W();
            },
            { passive: !1 }
          ), p && typeof p.ResizeObserver == "function" && (k = new p.ResizeObserver(() => {
            W();
          }), k.observe(B)), oe.append(ue, B, ae, ee), pe(), W();
        } else {
          const ue = Object.values(Q.roster);
          if (ue.length === 0) {
            const K = g.createElement("div");
            K.style.cssText = "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;", K.textContent = "暂无已收录角色（重要人物登场并建档后将显示在此）。", oe.appendChild(K);
          } else
            for (const K of ue) {
              const de = g.createElement("div");
              de.setAttribute("data-atlas-char", K.name), de.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${K.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;
              const he = g.createElement("div");
              he.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const ye = g.createElement("strong");
              ye.style.color = "var(--mvu-gold-hi,#ffe97d)", ye.textContent = `【${K.name}】触发词: ${K.keywords.join(", ")}${K.locked ? " · 📌永久保留" : ""}`;
              const T = g.createElement("div");
              T.style.cssText = "display:flex;gap:5px;";
              const B = fe(
                K.locked ? "🔓 取消保留" : "📌 永久保留",
                "cyan"
              );
              B.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: K.name
                }), ce();
              });
              const ae = fe("✕ 移除", "danger");
              ae.disabled = K.locked, ae.addEventListener("click", () => {
                if ($ !== K.name) {
                  $ = K.name, ae.textContent = "⚠ 确认移除?", A(() => {
                    $ === K.name && ($ = "", ce());
                  }, 3e3);
                  return;
                }
                $ = "", m.dispatchAction("remove_character", { name: K.name }), ce();
              }), T.append(B, ae), he.append(ye, T);
              const ee = g.createElement("div");
              if (ee.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", ee.textContent = K.dossier || "（暂无微雕档案）", de.append(he, ee), K.chronicle.length > 0) {
                const O = g.createElement("div");
                O.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", O.textContent = `【近期经历】
${K.chronicle.map((me) => `- [${me.time || "近期"}] ${me.text}`).join(`
`)}`, de.appendChild(O);
              }
              oe.appendChild(de);
            }
          if (Q.pendingLoreKeys.length > 0) {
            const K = g.createElement("div");
            K.setAttribute("data-atlas-pending-lore", "true"), K.style.cssText = "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;", K.textContent = `⏳ 暂存的角色经历（${Q.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`, oe.appendChild(K);
          }
        }
      };
      te.addEventListener("click", () => {
        y !== "map" && (y = "map", ce());
      }), ne.addEventListener("click", () => {
        y !== "roster" && (y = "roster", ce());
      });
      const Z = m.subscribe(() => {
        C || ce();
      });
      ce();
      const L = () => {
        if (!C) {
          if (C = !0, I(), p)
            for (const Q of J)
              p.clearTimeout(Q);
          J.clear(), k && (k.disconnect(), k = null), Z(), ep(d), S = null, d.replaceChildren(), f === L && (f = null);
        }
      };
      return f = L, L;
    },
    unmount() {
      f && (f(), f = null);
    }
  };
}
function h_(a) {
  return !(a.key !== "Enter" || a.shiftKey || a.isComposing || a.keyCode === 229 || a.isCoarsePointer && !a.externalKeyboardEnterSend);
}
function v_() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(pointer: coarse)").matches;
}
var Of = { exports: {} }, ko = {};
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
function p_() {
  if (np) return ko;
  np = 1;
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
  return ko.Fragment = o, ko.jsx = i, ko.jsxs = i, ko;
}
var ap;
function y_() {
  return ap || (ap = 1, Of.exports = p_()), Of.exports;
}
var _ = y_(), wf = { exports: {} }, Ae = {};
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
function b_() {
  if (lp) return Ae;
  lp = 1;
  var a = Symbol.for("react.transitional.element"), o = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), x = Symbol.for("react.view_transition"), S = Symbol.iterator;
  function k(T) {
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
  }, $ = Object.assign, J = {};
  function C(T, B, ae) {
    this.props = T, this.context = B, this.refs = J, this.updater = ae || E;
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
  function I(T, B, ae) {
    this.props = T, this.context = B, this.refs = J, this.updater = ae || E;
  }
  var w = I.prototype = new A();
  w.constructor = I, $(w, C.prototype), w.isPureReactComponent = !0;
  var q = Array.isArray;
  function M() {
  }
  var G = { H: null, A: null, T: null, S: null }, te = Object.prototype.hasOwnProperty;
  function ne(T, B, ae) {
    var ee = ae.ref;
    return {
      $$typeof: a,
      type: T,
      key: B,
      ref: ee !== void 0 ? ee : null,
      props: ae
    };
  }
  function oe(T, B) {
    return ne(T.type, B, T.props);
  }
  function X(T) {
    return typeof T == "object" && T !== null && T.$$typeof === a;
  }
  function W(T) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ae) {
      return B[ae];
    });
  }
  var fe = /\/+/g;
  function ce(T, B) {
    return typeof T == "object" && T !== null && T.key != null ? W("" + T.key) : B.toString(36);
  }
  function Z(T) {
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
  function L(T, B, ae, ee, O) {
    var me = typeof T;
    (me === "undefined" || me === "boolean") && (T = null);
    var be = !1;
    if (T === null) be = !0;
    else
      switch (me) {
        case "bigint":
        case "string":
        case "number":
          be = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case a:
            case o:
              be = !0;
              break;
            case v:
              return be = T._init, L(
                be(T._payload),
                B,
                ae,
                ee,
                O
              );
          }
      }
    if (be)
      return O = O(T), be = ee === "" ? "." + ce(T, 0) : ee, q(O) ? (ae = "", be != null && (ae = be.replace(fe, "$&/") + "/"), L(O, B, ae, "", function(Ce) {
        return Ce;
      })) : O != null && (X(O) && (O = oe(
        O,
        ae + (O.key == null || T && T.key === O.key ? "" : ("" + O.key).replace(
          fe,
          "$&/"
        ) + "/") + be
      )), B.push(O)), 1;
    be = 0;
    var ie = ee === "" ? "." : ee + ":";
    if (q(T))
      for (var pe = 0; pe < T.length; pe++)
        ee = T[pe], me = ie + ce(ee, pe), be += L(
          ee,
          B,
          ae,
          me,
          O
        );
    else if (pe = k(T), typeof pe == "function")
      for (T = pe.call(T), pe = 0; !(ee = T.next()).done; )
        ee = ee.value, me = ie + ce(ee, pe++), be += L(
          ee,
          B,
          ae,
          me,
          O
        );
    else if (me === "object") {
      if (typeof T.then == "function")
        return L(
          Z(T),
          B,
          ae,
          ee,
          O
        );
      throw B = String(T), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return be;
  }
  function Q(T, B, ae) {
    if (T == null) return T;
    var ee = [], O = 0;
    return L(T, ee, "", "", function(me) {
      return B.call(ae, me, O++);
    }), ee;
  }
  function ue(T) {
    if (T._status === -1) {
      var B = T._result, ae = B();
      ae.then(
        function(ee) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ee, ae.status === void 0 && (ae.status = "fulfilled", ae.value = ee));
        },
        function(ee) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ee, ae.status === void 0 && (ae.status = "rejected", ae.reason = ee));
        }
      ), T._status === -1 && (T._status = 0, T._result = ae);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var K = typeof reportError == "function" ? reportError : function(T) {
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
  function de(T) {
    var B = G.T, ae = {};
    ae.types = B !== null ? B.types : null, G.T = ae;
    try {
      var ee = T(), O = G.S;
      O !== null && O(ae, ee), typeof ee == "object" && ee !== null && typeof ee.then == "function" && ee.then(M, K);
    } catch (me) {
      K(me);
    } finally {
      B !== null && ae.types !== null && (B.types = ae.types), G.T = B;
    }
  }
  function he(T) {
    var B = G.T;
    if (B !== null) {
      var ae = B.types;
      ae === null ? B.types = [T] : ae.indexOf(T) === -1 && ae.push(T);
    } else de(he.bind(null, T));
  }
  var ye = {
    map: Q,
    forEach: function(T, B, ae) {
      Q(
        T,
        function() {
          B.apply(this, arguments);
        },
        ae
      );
    },
    count: function(T) {
      var B = 0;
      return Q(T, function() {
        B++;
      }), B;
    },
    toArray: function(T) {
      return Q(T, function(B) {
        return B;
      }) || [];
    },
    only: function(T) {
      if (!X(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return Ae.Activity = y, Ae.Children = ye, Ae.Component = C, Ae.Fragment = i, Ae.Profiler = c, Ae.PureComponent = I, Ae.StrictMode = s, Ae.Suspense = g, Ae.ViewTransition = x, Ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, Ae.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return G.H.useMemoCache(T);
    }
  }, Ae.addTransitionType = he, Ae.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, Ae.cacheSignal = function() {
    return null;
  }, Ae.cloneElement = function(T, B, ae) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var ee = $({}, T.props), O = T.key;
    if (B != null)
      for (me in B.key !== void 0 && (O = "" + B.key), B)
        !te.call(B, me) || me === "key" || me === "__self" || me === "__source" || me === "ref" && B.ref === void 0 || (ee[me] = B[me]);
    var me = arguments.length - 2;
    if (me === 1) ee.children = ae;
    else if (1 < me) {
      for (var be = Array(me), ie = 0; ie < me; ie++)
        be[ie] = arguments[ie + 2];
      ee.children = be;
    }
    return ne(T.type, O, ee);
  }, Ae.createContext = function(T) {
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
  }, Ae.createElement = function(T, B, ae) {
    var ee, O = {}, me = null;
    if (B != null)
      for (ee in B.key !== void 0 && (me = "" + B.key), B)
        te.call(B, ee) && ee !== "key" && ee !== "__self" && ee !== "__source" && (O[ee] = B[ee]);
    var be = arguments.length - 2;
    if (be === 1) O.children = ae;
    else if (1 < be) {
      for (var ie = Array(be), pe = 0; pe < be; pe++)
        ie[pe] = arguments[pe + 2];
      O.children = ie;
    }
    if (T && T.defaultProps)
      for (ee in be = T.defaultProps, be)
        O[ee] === void 0 && (O[ee] = be[ee]);
    return ne(T, me, O);
  }, Ae.createRef = function() {
    return { current: null };
  }, Ae.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Ae.isValidElement = X, Ae.lazy = function(T) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: T },
      _init: ue
    };
  }, Ae.memo = function(T, B) {
    return {
      $$typeof: p,
      type: T,
      compare: B === void 0 ? null : B
    };
  }, Ae.startTransition = de, Ae.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, Ae.use = function(T) {
    return G.H.use(T);
  }, Ae.useActionState = function(T, B, ae) {
    return G.H.useActionState(T, B, ae);
  }, Ae.useCallback = function(T, B) {
    return G.H.useCallback(T, B);
  }, Ae.useContext = function(T) {
    return G.H.useContext(T);
  }, Ae.useDebugValue = function() {
  }, Ae.useDeferredValue = function(T, B) {
    return G.H.useDeferredValue(T, B);
  }, Ae.useEffect = function(T, B) {
    return G.H.useEffect(T, B);
  }, Ae.useEffectEvent = function(T) {
    return G.H.useEffectEvent(T);
  }, Ae.useId = function() {
    return G.H.useId();
  }, Ae.useImperativeHandle = function(T, B, ae) {
    return G.H.useImperativeHandle(T, B, ae);
  }, Ae.useInsertionEffect = function(T, B) {
    return G.H.useInsertionEffect(T, B);
  }, Ae.useLayoutEffect = function(T, B) {
    return G.H.useLayoutEffect(T, B);
  }, Ae.useMemo = function(T, B) {
    return G.H.useMemo(T, B);
  }, Ae.useOptimistic = function(T, B) {
    return G.H.useOptimistic(T, B);
  }, Ae.useReducer = function(T, B, ae) {
    return G.H.useReducer(T, B, ae);
  }, Ae.useRef = function(T) {
    return G.H.useRef(T);
  }, Ae.useState = function(T) {
    return G.H.useState(T);
  }, Ae.useSyncExternalStore = function(T, B, ae) {
    return G.H.useSyncExternalStore(
      T,
      B,
      ae
    );
  }, Ae.useTransition = function() {
    return G.H.useTransition();
  }, Ae.version = "19.3.1", Ae;
}
var ip;
function hd() {
  return ip || (ip = 1, wf.exports = b_()), wf.exports;
}
var nt = hd();
const x_ = 60;
function S_(a) {
  const o = a.trim();
  if (!o) return null;
  try {
    const i = new URL(o);
    return i.protocol === "http:" || i.protocol === "https:" ? i.toString() : null;
  } catch {
    return null;
  }
}
function Oo(a) {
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
          const m = a.slice(i + 1, f), g = a.slice(f + 2, d), p = S_(g);
          p ? o.push({ kind: "link", label: m, href: p }) : s(m), i = d + 1;
          continue;
        }
      }
    }
    s(c), i++;
  }
  return o;
}
function Sy(a) {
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
        const x = i[c] ?? "";
        if (x.trim().startsWith("```")) {
          c++;
          break;
        }
        y.push(x), c++;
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
        inlines: Oo(g[2] ?? "")
      }), c++;
      continue;
    }
    if (m.startsWith(">")) {
      const v = [];
      for (; c < i.length; ) {
        const y = (i[c] ?? "").trim();
        if (!y.startsWith(">")) break;
        v.push(Oo(y.replace(/^>\s?/, ""))), c++;
      }
      s.push({ kind: "blockquote", lines: v });
      continue;
    }
    if (/^[-*+]\s+/.test(m)) {
      const v = [];
      for (; c < i.length; ) {
        const y = (i[c] ?? "").trim();
        if (!/^[-*+]\s+/.test(y)) break;
        v.push(Oo(y.replace(/^[-*+]\s+/, ""))), c++;
      }
      s.push({ kind: "list", ordered: !1, items: v });
      continue;
    }
    if (/^\d+\.\s+/.test(m)) {
      const v = [];
      for (; c < i.length; ) {
        const y = (i[c] ?? "").trim();
        if (!/^\d+\.\s+/.test(y)) break;
        v.push(Oo(y.replace(/^\d+\.\s+/, ""))), c++;
      }
      s.push({ kind: "list", ordered: !0, items: v });
      continue;
    }
    const p = [];
    for (; c < i.length; ) {
      const v = i[c] ?? "", y = v.trim();
      if (y.length === 0 || y.startsWith("```") || y.startsWith(">") || /^(#{1,3})\s+/.test(y) || /^[-*+]\s+/.test(y) || /^\d+\.\s+/.test(y))
        break;
      p.push(Oo(v)), c++;
    }
    s.push({ kind: "paragraph", lines: p });
  }
  return s;
}
function E_(a = x_) {
  const o = Math.max(1, a), i = /* @__PURE__ */ new Map();
  return {
    parse(s) {
      const c = i.get(s);
      if (c)
        return i.delete(s), i.set(s, c), c;
      const f = Sy(s);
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
function Nl(a, o) {
  return a.map((i, s) => {
    const c = `${o}-${s}`;
    switch (i.kind) {
      case "text":
        return /* @__PURE__ */ _.jsx(nt.Fragment, { children: i.value }, c);
      case "strong":
        return /* @__PURE__ */ _.jsx("strong", { children: i.value }, c);
      case "em":
        return /* @__PURE__ */ _.jsx("em", { children: i.value }, c);
      case "code":
        return /* @__PURE__ */ _.jsx("code", { className: "mvu-md-code", children: i.value }, c);
      case "link":
        return /* @__PURE__ */ _.jsx(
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
function Rf(a) {
  const o = a.cache ? a.cache.parse(a.text) : Sy(a.text);
  return /* @__PURE__ */ _.jsx("div", { className: "mvu-md", children: o.map((i, s) => {
    const c = `b-${s}`;
    switch (i.kind) {
      case "heading":
        return i.level === 1 ? /* @__PURE__ */ _.jsx("h3", { className: "mvu-md-h1", children: Nl(i.inlines, c) }, c) : i.level === 2 ? /* @__PURE__ */ _.jsx("h4", { className: "mvu-md-h2", children: Nl(i.inlines, c) }, c) : /* @__PURE__ */ _.jsx("h5", { className: "mvu-md-h3", children: Nl(i.inlines, c) }, c);
      case "code_block":
        return /* @__PURE__ */ _.jsx("pre", { className: "mvu-md-pre", children: /* @__PURE__ */ _.jsx("code", { children: i.code }) }, c);
      case "blockquote":
        return /* @__PURE__ */ _.jsx("blockquote", { className: "mvu-md-quote", children: i.lines.map((f, d) => /* @__PURE__ */ _.jsx("p", { className: "mvu-md-p", children: Nl(f, `${c}-q-${d}`) }, `${c}-q-${d}`)) }, c);
      case "list":
        return i.ordered ? /* @__PURE__ */ _.jsx("ol", { className: "mvu-md-list", children: i.items.map((f, d) => /* @__PURE__ */ _.jsx("li", { children: Nl(f, `${c}-li-${d}`) }, `${c}-li-${d}`)) }, c) : /* @__PURE__ */ _.jsx("ul", { className: "mvu-md-list", children: i.items.map((f, d) => /* @__PURE__ */ _.jsx("li", { children: Nl(f, `${c}-li-${d}`) }, `${c}-li-${d}`)) }, c);
      case "paragraph":
        return /* @__PURE__ */ _.jsx("p", { className: "mvu-md-p", children: i.lines.map((f, d) => /* @__PURE__ */ _.jsxs(nt.Fragment, { children: [
          d > 0 ? /* @__PURE__ */ _.jsx("br", {}) : null,
          Nl(f, `${c}-l-${d}`)
        ] }, `${c}-l-${d}`)) }, c);
    }
  }) });
}
const Ts = {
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
}, __ = [
  Ts.default,
  Ts.hd2d,
  Ts.cyber,
  Ts.parchment
];
function op(a) {
  return a === "hd2d" || a === "cyber" || a === "parchment" || a === "default" ? a : "default";
}
const C_ = /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/, rp = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/, sp = /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i, A_ = /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;
function Us(a) {
  return a.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function vt(a) {
  return a.trim().replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2").trim();
}
function T_(a) {
  return a.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
}
function zo(a) {
  const o = [];
  let i = "", s = 0;
  for (let f = 0; f < a.length; f++) {
    const d = a.charAt(f);
    if (d === "(" || d === "（" || d === "[" || d === "【")
      s++, i += d;
    else if (d === ")" || d === "）" || d === "]" || d === "】")
      s = Math.max(0, s - 1), i += d;
    else if ((d === "|" || d === "｜") && s === 0) {
      const m = Us(i.trim());
      m && o.push(m), i = "";
    } else
      i += d;
  }
  const c = Us(i.trim());
  return c && o.push(c), o;
}
function up(a, o = "") {
  const i = `${a} ${o}`;
  return /大成功|暴击|CRIT|自然20|d20\(20\)/i.test(i) ? "crit" : /大失败|FUMBLE|自然1|d20\(1\)/i.test(i) ? "fumble" : /失败|未通过|闪避|未命中|未破防|格挡|MISS|FAIL/i.test(i) ? "miss" : "hit";
}
function N_(a) {
  const o = a.trim();
  if (!o) return "day";
  const i = o.match(/(\d{1,2})\s*[:：]\s*\d{2}/), s = i ? Number(i[1]) : -1;
  return /夜|凌晨|午夜|深夜|子时|亥时|丑时/.test(o) || s >= 20 || s >= 0 && s < 5 ? "night" : /黄昏|傍晚|夕阳|日落|暮|酉时/.test(o) || s >= 17 && s < 20 ? "dusk" : "day";
}
function M_(a) {
  const o = a.replace(/\r\n?/g, `
`).split(`
`).map((w) => Us(w.trim())).filter(Boolean);
  let i = !1, s = !1, c = "", f = "", d = "", m = "", g = "", p = "", v = "", y = "";
  const x = [], S = [], k = [], E = [], $ = [], J = () => k.length > 0 ? k[k.length - 1] ?? null : null, C = (w = !1) => {
    const q = J();
    if (!q || w) {
      const M = { topic: "", formula: "", result: "", effect: "" };
      return k.push(M), M;
    }
    return q;
  };
  for (const w of o)
    if (/^类型[:：]/.test(w)) {
      let q = !1, M = !1, G = "";
      for (const te of zo(w)) {
        let ne;
        if (ne = te.match(/^类型[:：]\s*(.+)$/)) {
          const oe = vt(ne[1] ?? "");
          /结算/.test(oe) ? (s = !0, M = !0) : /检定|探索|事件|非战/.test(oe) && (i = !0, q = !0);
        } else (ne = te.match(/^回合[:：]\s*(.+)$/)) ? c = vt(ne[1] ?? "") : (ne = te.match(/^先攻[:：]\s*(.+)$/)) ? f = vt(ne[1] ?? "") : (ne = te.match(/^项目[:：]\s*(.+)$/)) && (G = vt(ne[1] ?? ""), d || (d = G));
      }
      if (q || G && !M && !s) {
        const te = J(), ne = C(
          !!(te && (te.formula || te.result || te.effect || te.topic))
        );
        G && (ne.topic = G);
      }
    } else if (/^项目[:：]/.test(w)) {
      const q = vt(w.replace(/^项目[:：]\s*/, ""));
      if (d || (d = q), !s) {
        i = !0;
        const M = J(), G = C(
          !!(M && (M.formula || M.result || M.effect || M.topic))
        );
        G.topic = q;
      }
    } else if (/^变动[:：]/.test(w)) {
      const q = vt(w.replace(/^变动[:：]\s*/, ""));
      q && E.push(q), !i && x.length === 0 && !c && (s = !0);
    } else if (/^规则[:：]/.test(w)) {
      const q = vt(w.replace(/^规则[:：]\s*/, ""));
      q && $.push(q);
    } else if (/^基线[:：]/.test(w)) {
      const q = vt(w.replace(/^基线[:：]\s*/, ""));
      q && (m = m ? `${m}；${q}` : q);
    } else if (/^结算[:：]/.test(w)) {
      const q = vt(w.replace(/^结算[:：]\s*/, ""));
      q && (g = g ? `${g} | ${q}` : q);
    } else if (C_.test(w)) {
      const q = /^敌方/.test(w), M = /^(?:友方|队友)/.test(w);
      let G = "", te = "", ne = "", oe = "";
      for (const X of zo(w)) {
        let W;
        (W = X.match(
          /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/
        )) ? G = vt(W[1] ?? "") : (W = X.match(/^检定[:：]\s*(.+)$/)) ? te = vt(W[1] ?? "") : (W = X.match(/^结果[:：]\s*(.+)$/)) ? ne = vt(W[1] ?? "") : (W = X.match(/^伤害[:：]\s*(.+)$/)) && (oe = vt(W[1] ?? ""));
      }
      (G || te || ne || oe) && x.push({
        side: q ? "foe" : "ally",
        isCompanion: M,
        move: G,
        roll: te,
        result: ne,
        dmg: oe,
        outcome: up(ne, te)
      });
    } else if (rp.test(w)) {
      const q = /^敌方/.test(w) ? "foe" : "ally", M = w.replace(rp, "").trim(), G = zo(M), te = (X) => {
        const W = X.replace(/\*\*|__|`/g, "").trim();
        return !W || sp.test(W) ? !1 : /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(W) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(W);
      }, ne = [];
      for (const X of G)
        ne.length > 0 && !te(X) ? ne[ne.length - 1] = `${ne[ne.length - 1]} | ${X}` : ne.push(X);
      const oe = ne.length > 1 && ne.every(te) ? ne : [M];
      for (const X of oe) {
        const W = X.replace(/\*\*|__|`/g, "").trim(), fe = W.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i), ce = W.match(/\[([^\]]+)\]/), Z = W.replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "").replace(/\[[^\]]+\]/g, "").split(/[|｜]+/).map((K) => K.replace(/\s+/g, " ").trim()).filter(Boolean), L = Z.join(" · ") || (q === "foe" ? "敌方" : "主角"), ue = (Z.find((K) => !sp.test(K)) ?? Z[0] ?? "").replace(A_, "").replace(/\s+/g, " ").trim() || (q === "foe" ? "敌方" : "主角");
        S.push({
          side: q,
          name: L,
          actorName: ue,
          hp: fe ? Number(fe[1]) : null,
          maxHp: fe ? Number(fe[2]) : null,
          tag: ce != null && ce[1] ? ce[1].trim() : ""
        });
      }
    } else if (/^公式[:：]/.test(w)) {
      i = !0;
      const q = J(), M = C(!!(q && (q.formula || q.result)));
      for (const G of zo(w)) {
        let te;
        (te = G.match(/^公式[:：]\s*(.+)$/)) ? (M.formula = vt(te[1] ?? ""), p = M.formula) : (te = G.match(/^结果[:：]\s*(.+)$/)) ? (M.result = vt(te[1] ?? ""), v = M.result) : (te = G.match(/^项目[:：]\s*(.+)$/)) && (M.topic = vt(te[1] ?? ""), d || (d = M.topic));
      }
    } else if (/^效果[:：]/.test(w)) {
      const q = vt(w.replace(/^效果[:：]\s*/, ""));
      if (y = q, i || J()) {
        const M = C(!1);
        M.effect = M.effect ? `${M.effect}；${q}` : q;
      }
    }
  const A = k.filter((w) => w.formula || w.result || w.effect).map((w) => ({
    topic: w.topic,
    formula: w.formula,
    result: w.result,
    effect: w.effect,
    outcome: up(w.result, w.formula)
  }));
  return {
    mode: s && !i && x.length === 0 ? "settlement" : i && x.length === 0 ? "check" : "combat",
    isCheck: i,
    isSettlement: s,
    round: c,
    init: f,
    topic: d,
    actions: x,
    statuses: S,
    checks: A,
    changes: E,
    rules: $,
    baseline: m,
    settlement: g,
    formula: p,
    result: v,
    effect: y,
    rawLines: o
  };
}
function D_(a) {
  const o = a.replace(/\r\n?/g, `
`).split(`
`).map((p) => Us(p.trim())).filter(Boolean);
  let i = "未知角色", s = "未知角色", c = "中立", f = "", d = "", m = [];
  const g = [];
  for (const p of o) {
    let v;
    if (v = p.match(/^目标[:：]\s*(.+)$/)) {
      i = (v[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const y = [...i.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)].map((k) => (k[1] ?? "").trim()).filter(Boolean), x = T_(i);
      x ? s = x : s = y.filter(
        (E) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(E)
      )[0] ?? (i.replace(/[\[【（(\]】）)]/g, "").trim() || i);
      const S = y.find((k) => /友方|敌方|敌对|中立|首领|反派|BOSS/i.test(k)) ?? (y.length > 0 ? y[y.length - 1] ?? "" : "");
      S && (c = S);
    } else (v = p.match(/^职业[:：]\s*(.+)$/)) ? f = vt(v[1] ?? "") : (v = p.match(/^面板[:：]\s*(.+)$/)) ? d = vt(v[1] ?? "") : (v = p.match(/^触发词[:：]\s*(.+)$/)) ? m = (v[1] ?? "").replace(/\*\*|__|`/g, "").split(/[,，、/|;；]+/).map((y) => y.trim()).filter(Boolean) : (v = p.match(/^([^:：]{2,8})[:：]\s*(.+)$/)) ? g.push({
      key: (v[1] ?? "").trim(),
      value: vt(v[2] ?? "")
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
function k_(a) {
  const o = a.replace(/\r?\n/g, " ").replace(/^\s*⏱\s*/, "").trim(), i = zo(o), s = i[0] ?? o, c = i[1] ?? "", f = i.slice(2);
  return {
    raw: o,
    time: s,
    location: c,
    extras: f,
    atmosphere: N_(s || o)
  };
}
function O_(a) {
  const o = a.replace(/\r\n?/g, `
`).split(`
`).map((c) => c.trim()).filter(Boolean), i = o[0] ?? "", s = i.length > 42 ? `${i.slice(0, 42)}…` : i;
  return {
    raw: a.trim(),
    lines: o,
    summary: s
  };
}
function w_(a) {
  const o = [], i = /(?:^|\n)```[^\n]*\n[\s\S]*?(?:\n```(?=\s*(?:\n|$))|$)/g;
  let s;
  for (; (s = i.exec(a)) !== null; )
    o.push({ start: s.index, end: s.index + s[0].length });
  return o;
}
function R_(a, o) {
  for (const i of o)
    if (a >= i.start && a < i.end) return !0;
  return !1;
}
function j_(a, o, i) {
  const s = a.slice(o);
  if (i === "time") {
    const f = s.search(/\r?\n/);
    return f === -1 ? a.length : o + f;
  }
  const c = s.search(/\r?\n\s*\r?\n|\r?\n<\/?[a-zA-Z][\w-]*\b/);
  return c === -1 ? a.length : o + c;
}
const jf = /<(fight|character|time|director_notes)(?:\s[^>]*)?>/gi;
function z_(a) {
  const o = a.replace(/\r\n?/g, `
`);
  if (!o) return [];
  const i = w_(o), s = [];
  let c = 0;
  jf.lastIndex = 0;
  let f;
  for (; (f = jf.exec(o)) !== null; ) {
    const m = f.index;
    if (m < c || R_(m, i))
      continue;
    const g = (f[1] ?? "").toLowerCase();
    if (g !== "fight" && g !== "character" && g !== "time" && g !== "director_notes")
      continue;
    const p = g, v = m + f[0].length, y = new RegExp(`</${p}\\s*>`, "gi"), x = new RegExp(`<${p}(?:\\s[^>]*)?>`, "gi");
    y.lastIndex = v, x.lastIndex = v;
    const S = y.exec(o), k = x.exec(o);
    let E, $, J = !1;
    if (S && (!k || S.index < k.index))
      E = o.slice(v, S.index).trim(), $ = S.index + S[0].length;
    else {
      const A = j_(o, v, p);
      E = o.slice(v, A).trim(), $ = A, J = !0;
    }
    const C = o.slice(c, m);
    C.trim().length > 0 && s.push({ kind: "markdown", text: C }), p === "fight" ? s.push({
      kind: "fight",
      raw: E,
      parsed: M_(E),
      unclosed: J
    }) : p === "character" ? s.push({
      kind: "character",
      raw: E,
      parsed: D_(E),
      unclosed: J
    }) : p === "time" ? s.push({
      kind: "time",
      raw: E,
      parsed: k_(E),
      unclosed: J
    }) : s.push({
      kind: "director_notes",
      raw: E,
      parsed: O_(E),
      unclosed: J
    }), c = $, jf.lastIndex = c;
  }
  const d = o.slice(c);
  return d.trim().length > 0 && s.push({ kind: "markdown", text: d }), s;
}
function $_(a, o) {
  return !Number.isFinite(a) || !Number.isFinite(o) || o <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(a / o * 100)));
}
function cp(a) {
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
function U_(a) {
  switch (a) {
    case "night":
      return "🌙";
    case "dusk":
      return "🌇";
    case "day":
      return "☀";
  }
}
function L_(a) {
  const [o, i] = nt.useState(!a.defaultFolded), s = a.data, c = s.mode === "settlement" ? `结算 · ${s.topic || "重要变动"}` : s.mode === "check" ? `检定 · ${s.topic || "技能判定"}` : `战斗 · ${s.round || "交锋"}`;
  if (!o)
    return /* @__PURE__ */ _.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-tag-folded",
        "data-mvu-card": "fight",
        "data-mvu-fight-mode": s.mode,
        onClick: () => i(!0),
        children: [
          /* @__PURE__ */ _.jsxs("span", { children: [
            "▸ ",
            s.mode === "settlement" ? "✦" : "⚔",
            " ",
            c,
            "（点击展开）"
          ] }),
          /* @__PURE__ */ _.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: "展开" })
        ]
      }
    );
  const f = s.mode === "settlement" ? "SETTLEMENT" : s.init ? s.init : s.mode === "check" ? "CHECK" : "COMBAT", d = s.mode === "settlement" || s.init ? "mvu-tag-pill mvu-tag-pill-gold" : s.mode === "check" ? "mvu-tag-pill mvu-tag-pill-accent" : "mvu-tag-pill mvu-tag-pill-crimson", m = s.mode === "settlement" ? s.changes.length > 0 || s.rules.length > 0 || !!s.effect || !!s.settlement : s.mode === "check" ? s.checks.length > 0 || s.rules.length > 0 || !!s.formula || !!s.result || !!s.effect : s.actions.length > 0 || s.statuses.length > 0 || !!s.effect || !!s.settlement || !!s.baseline, g = s.checks.length > 0 ? s.checks : s.formula || s.result || s.effect ? [{ topic: s.topic, formula: s.formula, result: s.result, effect: s.effect, outcome: "hit" }] : [];
  return /* @__PURE__ */ _.jsx(
    "div",
    {
      className: `mvu-tag-frame${s.mode === "combat" ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "fight",
      "data-mvu-fight-mode": s.mode,
      children: /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ _.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ _.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ _.jsx("span", { children: c })
          ] }),
          /* @__PURE__ */ _.jsx("span", { className: d, children: f })
        ] }),
        /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-body", children: [
          s.mode === "settlement" ? /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
            s.changes.map((p, v) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ _.jsx("span", { children: "▸ 变动" }) }),
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: p })
            ] }, `ch-${v}`)),
            s.rules.map((p, v) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ _.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: p })
            ] }, `rl-${v}`)),
            s.effect ? /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: s.effect }) }) : null,
            s.settlement ? /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ _.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: s.settlement })
            ] }) : null
          ] }) : s.mode === "check" ? /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
            g.map((p, v) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-check-group", children: [
              p.formula || p.result ? /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row", children: [
                /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row-top", children: [
                  /* @__PURE__ */ _.jsx("span", { children: p.topic || (g.length > 1 ? `检定 #${v + 1}` : s.topic || "检定算式") }),
                  /* @__PURE__ */ _.jsx("span", { className: cp(p.outcome), children: p.result || "结算" })
                ] }),
                p.formula ? /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: p.formula }) : null
              ] }) : null,
              p.effect ? /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: p.effect }) }) : null
            ] }, `ck-${v}`)),
            s.rules.map((p, v) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ _.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: p })
            ] }, `crl-${v}`))
          ] }) : /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
            s.actions.map((p, v) => /* @__PURE__ */ _.jsxs(
              "div",
              {
                className: `mvu-tag-row${p.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                children: [
                  /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row-top", children: [
                    /* @__PURE__ */ _.jsxs("span", { children: [
                      p.side === "foe" ? "▪ 敌: " : p.isCompanion ? "▸ 友: " : "▸ 我: ",
                      p.move || "行动"
                    ] }),
                    p.result || p.dmg ? /* @__PURE__ */ _.jsx(
                      "span",
                      {
                        className: p.side === "foe" ? "mvu-tag-pill mvu-tag-pill-crimson" : cp(p.outcome),
                        children: `${p.result}${p.dmg ? ` ${p.dmg}` : ""}`.trim()
                      }
                    ) : null
                  ] }),
                  p.roll ? /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: p.roll }) : null
                ]
              },
              `act-${v}`
            )),
            s.statuses.map((p, v) => {
              const y = p.hp !== null && p.maxHp !== null ? $_(p.hp, p.maxHp) : 100, x = p.side === "foe" || y <= 30 ? "mvu-tag-fill mvu-tag-fill-foe" : y <= 60 ? "mvu-tag-fill mvu-tag-fill-mid" : "mvu-tag-fill", S = `${p.hp !== null && p.maxHp !== null ? `HP ${p.hp}/${p.maxHp}` : ""}${p.tag ? ` [${p.tag}]` : ""}`.trim() || "状态";
              return /* @__PURE__ */ _.jsxs(
                "div",
                {
                  className: `mvu-tag-row${p.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                  children: [
                    /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row-top", children: [
                      /* @__PURE__ */ _.jsx("span", { children: p.name }),
                      /* @__PURE__ */ _.jsx(
                        "span",
                        {
                          className: `mvu-tag-pill ${p.side === "foe" ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                          children: S
                        }
                      )
                    ] }),
                    p.hp !== null && p.maxHp !== null ? /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-track", children: /* @__PURE__ */ _.jsx("div", { className: x, style: { width: `${y}%` } }) }) : null
                  ]
                },
                `st-${v}`
              );
            }),
            s.effect ? /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: s.effect }) }) : null,
            s.settlement ? /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ _.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: s.settlement })
            ] }) : null,
            s.baseline ? /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row mvu-tag-row-muted", children: [
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ _.jsx("span", { children: "▸ 基线" }) }),
              /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: s.baseline })
            ] }) : null
          ] }),
          !m && s.rawLines.length > 0 ? s.rawLines.map((p, v) => /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: p }) }, `raw-${v}`)) : null
        ] })
      ] })
    }
  );
}
function B_(a) {
  const o = a.data;
  return /* @__PURE__ */ _.jsx(
    "div",
    {
      className: `mvu-tag-frame${o.isEnemy ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "character",
      "data-mvu-char-camp": o.camp,
      children: /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ _.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ _.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ _.jsxs("span", { children: [
              "◈ ",
              o.target
            ] })
          ] }),
          /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-pills", children: [
            /* @__PURE__ */ _.jsx(
              "span",
              {
                className: `mvu-tag-pill ${o.isEnemy ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                children: o.camp
              }
            ),
            a.onSaveCharacter ? /* @__PURE__ */ _.jsx(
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
        /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-body", children: [
          o.role || o.panel ? /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-pills", children: [
            o.role ? /* @__PURE__ */ _.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: o.role }) : null,
            o.panel ? /* @__PURE__ */ _.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-cyan", children: o.panel }) : null
          ] }) : null,
          o.keywords.length > 0 ? /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-pills", children: o.keywords.map((i, s) => /* @__PURE__ */ _.jsxs("span", { className: "mvu-tag-pill", children: [
            "#",
            i
          ] }, `kw-${s}`)) }) : null,
          o.details.map((i, s) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-tag-row", children: [
            /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ _.jsxs("span", { children: [
              "▸ ",
              i.key
            ] }) }),
            /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: i.value })
          ] }, `det-${s}`))
        ] })
      ] })
    }
  );
}
function H_(a) {
  const o = a.data;
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      className: `mvu-time-slate mvu-time-atmo-${o.atmosphere}`,
      "data-mvu-card": "time",
      "data-mvu-atmo": o.atmosphere,
      children: [
        /* @__PURE__ */ _.jsx("span", { className: "mvu-time-icon", "aria-hidden": "true", children: U_(o.atmosphere) }),
        /* @__PURE__ */ _.jsx("span", { className: "mvu-time-main", children: o.time || o.raw }),
        o.location ? /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
          /* @__PURE__ */ _.jsx("span", { className: "mvu-time-sep", children: "|" }),
          /* @__PURE__ */ _.jsx("span", { className: "mvu-time-loc", children: o.location })
        ] }) : null,
        o.extras.map((i, s) => /* @__PURE__ */ _.jsx("span", { className: "mvu-tag-pill", children: i }, `ex-${s}`))
      ]
    }
  );
}
function q_(a) {
  const [o, i] = nt.useState(!!a.defaultExpanded), s = a.data;
  return /* @__PURE__ */ _.jsxs("div", { className: "mvu-director-card", "data-mvu-card": "director_notes", children: [
    /* @__PURE__ */ _.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-director-toggle",
        "data-mvu-director-toggle": "true",
        "aria-expanded": o,
        onClick: () => i((c) => !c),
        children: [
          /* @__PURE__ */ _.jsxs("span", { className: "mvu-director-title", children: [
            /* @__PURE__ */ _.jsx("span", { children: "🎬 导演手记" }),
            !o && s.summary ? /* @__PURE__ */ _.jsx("span", { className: "mvu-director-preview", children: s.summary }) : null
          ] }),
          /* @__PURE__ */ _.jsx("span", { className: "mvu-tag-pill", children: o ? "收起 ▴" : "展开 ▾" })
        ]
      }
    ),
    o ? /* @__PURE__ */ _.jsx("div", { className: "mvu-director-body", "data-mvu-director-body": "true", children: s.lines.length === 0 ? /* @__PURE__ */ _.jsx("div", { className: "mvu-tag-sub", children: "（空手记）" }) : s.lines.map((c, f) => /* @__PURE__ */ _.jsx("p", { className: "mvu-director-line", children: c }, `dn-${f}`)) }) : null
  ] });
}
function I_(a) {
  if (a.enableStructuredCards === !1)
    return /* @__PURE__ */ _.jsx(
      Rf,
      {
        text: a.text,
        ...a.cache ? { cache: a.cache } : {}
      }
    );
  const o = z_(a.text);
  return o.length === 0 ? /* @__PURE__ */ _.jsx(
    Rf,
    {
      text: a.text,
      ...a.cache ? { cache: a.cache } : {}
    }
  ) : /* @__PURE__ */ _.jsx("div", { className: "mvu-rich-msg", children: o.map((i, s) => {
    switch (i.kind) {
      case "markdown":
        return /* @__PURE__ */ _.jsx(
          Rf,
          {
            text: i.text,
            ...a.cache ? { cache: a.cache } : {}
          },
          `md-${s}`
        );
      case "fight":
        return /* @__PURE__ */ _.jsx(L_, { data: i.parsed }, `fight-${s}`);
      case "character":
        return /* @__PURE__ */ _.jsx(
          B_,
          {
            data: i.parsed,
            raw: i.raw,
            ...a.onSaveCharacter ? { onSaveCharacter: a.onSaveCharacter } : {}
          },
          `char-${s}`
        );
      case "time":
        return /* @__PURE__ */ _.jsx(H_, { data: i.parsed }, `time-${s}`);
      case "director_notes":
        return /* @__PURE__ */ _.jsx(q_, { data: i.parsed }, `dn-${s}`);
    }
  }) });
}
function V_(a, o) {
  return !Number.isFinite(a) || !Number.isFinite(o) || o <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(a / o * 100)));
}
function G_(a) {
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
function Y_(a, o) {
  return a === "danger" ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : a === "warning" ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : a === "primary" ? "mvu-dpanel-fill mvu-dpanel-fill-primary" : o <= 25 ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : o <= 55 ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : "mvu-dpanel-fill";
}
function fp(a) {
  const o = a.pendingConfirmKey === a.actionKey, i = G_(a.action.tone), s = a.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", c = () => {
    if (!a.action.disabled) {
      if (a.action.confirmText && !o) {
        a.onRequestConfirm(a.actionKey);
        return;
      }
      a.onRequestConfirm(null), a.onExecute(a.action);
    }
  };
  return /* @__PURE__ */ _.jsxs("span", { className: "mvu-dpanel-action-wrap", children: [
    /* @__PURE__ */ _.jsx(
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
    o ? /* @__PURE__ */ _.jsx(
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
function X_(a) {
  const [o, i] = nt.useState(null), [s, c] = nt.useState(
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
        const y = V_(m.value, m.max), x = m.unit ? ` ${m.unit}` : "";
        return /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-stat", "data-mvu-widget": "stat_bar", children: [
          /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-row", children: [
            /* @__PURE__ */ _.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
            /* @__PURE__ */ _.jsxs("span", { className: "mvu-dpanel-value", children: [
              m.value,
              "/",
              m.max,
              x
            ] })
          ] }),
          /* @__PURE__ */ _.jsx("div", { className: "mvu-dpanel-track", children: /* @__PURE__ */ _.jsx(
            "div",
            {
              className: Y_(m.tone, y),
              style: { width: `${y}%` }
            }
          ) })
        ] }, v);
      }
      case "key_value":
        return /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-kv", "data-mvu-widget": "key_value", children: [
          /* @__PURE__ */ _.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
          /* @__PURE__ */ _.jsx("span", { className: "mvu-dpanel-value", children: m.value })
        ] }, v);
      case "tag_list":
        return /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-tags", "data-mvu-widget": "tag_list", children: [
          m.label ? /* @__PURE__ */ _.jsx("div", { className: "mvu-dpanel-label", children: m.label }) : null,
          /* @__PURE__ */ _.jsx("div", { className: "mvu-dpanel-tag-row", children: m.tags.length === 0 ? /* @__PURE__ */ _.jsx("span", { className: "mvu-drawer-meta", children: "（无）" }) : m.tags.map((y, x) => /* @__PURE__ */ _.jsx("span", { className: "mvu-chip", children: y }, `${v}-t-${x}`)) })
        ] }, v);
      case "text":
        return /* @__PURE__ */ _.jsx("p", { className: "mvu-dpanel-text", "data-mvu-widget": "text", children: m.content }, v);
      case "action_row":
        return /* @__PURE__ */ _.jsx("div", { className: "mvu-dpanel-actions", "data-mvu-widget": "action_row", children: m.actions.map((y, x) => /* @__PURE__ */ _.jsx(
          fp,
          {
            pluginId: a.spec.pluginId,
            action: y,
            actionKey: `${v}-a-${x}`,
            pendingConfirmKey: o,
            onRequestConfirm: i,
            onExecute: f
          },
          `${v}-a-${x}`
        )) }, v);
      case "item_list":
        return /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-list", "data-mvu-widget": "item_list", children: [
          m.title ? /* @__PURE__ */ _.jsx("div", { className: "mvu-dpanel-label", children: m.title }) : null,
          m.items.length === 0 ? /* @__PURE__ */ _.jsx("div", { className: "mvu-drawer-meta", children: "（暂无条目）" }) : m.items.map((y) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-list-item", children: [
            /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-list-info", children: [
              /* @__PURE__ */ _.jsx("span", { className: "mvu-dpanel-item-name", children: y.label }),
              y.detail ? /* @__PURE__ */ _.jsx("span", { className: "mvu-dpanel-item-detail", children: y.detail }) : null
            ] }),
            y.action ? /* @__PURE__ */ _.jsx(
              fp,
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
        return /* @__PURE__ */ _.jsx("hr", { className: "mvu-dpanel-divider", "data-mvu-widget": "divider" }, v);
    }
  };
  return /* @__PURE__ */ _.jsxs(
    "section",
    {
      className: "mvu-dpanel",
      "data-mvu-panel": a.spec.panelId,
      "data-mvu-panel-plugin": a.spec.pluginId,
      children: [
        /* @__PURE__ */ _.jsxs("header", { className: "mvu-dpanel-head", children: [
          /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-titles", children: [
            /* @__PURE__ */ _.jsx("h4", { className: "mvu-dpanel-title", children: a.spec.title }),
            a.spec.subtitle ? /* @__PURE__ */ _.jsx("p", { className: "mvu-dpanel-subtitle", children: a.spec.subtitle }) : null
          ] }),
          a.spec.badge ? /* @__PURE__ */ _.jsx("span", { className: "mvu-pill mvu-pill-info", children: a.spec.badge }) : null
        ] }),
        s ? /* @__PURE__ */ _.jsx(
          "div",
          {
            className: `mvu-dpanel-feedback ${s.ok ? "mvu-pill-positive" : "mvu-pill-critical"}`,
            "data-mvu-panel-feedback": "true",
            children: s.text
          }
        ) : null,
        /* @__PURE__ */ _.jsx("div", { className: "mvu-dpanel-body", children: a.spec.sections.map((m) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-section", "data-mvu-panel-section": m.id, children: [
          m.title ? /* @__PURE__ */ _.jsx("div", { className: "mvu-dpanel-sec-title", children: m.title }) : null,
          m.widgets.map((g, p) => d(g, m.id, p))
        ] }, m.id)) })
      ]
    }
  );
}
function K_(a) {
  return [...a].sort(
    (o, i) => (o.order ?? 100) - (i.order ?? 100) || o.panelId.localeCompare(i.panelId)
  );
}
function Q_(a) {
  const o = K_(a.panels);
  return o.length === 0 ? /* @__PURE__ */ _.jsx("p", { className: "mvu-drawer-empty", children: a.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ _.jsx("div", { className: "mvu-dpanel-stack", children: o.map((i) => /* @__PURE__ */ _.jsx(
    X_,
    {
      spec: i,
      ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {}
    },
    `${i.pluginId}:${i.panelId}`
  )) });
}
function Z_(a = []) {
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
function F_(a) {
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
function Ey(a) {
  const o = nt.useRef(null), [i, s] = nt.useState(null);
  return nt.useEffect(() => {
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
  }, [a.renderer, a.bridge]), /* @__PURE__ */ _.jsxs(
    "div",
    {
      className: `mvu-cview-host mvu-cview-slot-${a.renderer.slot}${a.className ? ` ${a.className}` : ""}`,
      "data-mvu-custom-view": a.renderer.id,
      "data-mvu-custom-view-slot": a.renderer.slot,
      "data-mvu-custom-view-plugin": a.renderer.pluginId,
      children: [
        i ? /* @__PURE__ */ _.jsxs("div", { className: "mvu-cview-error", "data-mvu-custom-view-error": "true", children: [
          "视图「",
          a.renderer.title,
          "」异常：",
          i
        ] }) : null,
        /* @__PURE__ */ _.jsx("div", { ref: o, className: "mvu-cview-mount" })
      ]
    }
  );
}
function P_(a) {
  var f;
  const [o, i] = nt.useState(!1), s = a.stagedDraft;
  if (!s || s.pendingFacts.length === 0)
    return null;
  const c = s.pendingFacts.length;
  return /* @__PURE__ */ _.jsxs(
    "section",
    {
      className: "mvu-staged-bar",
      "data-mvu-staged-draft": "true",
      "aria-label": "待提交本地操作暂存条",
      children: [
        /* @__PURE__ */ _.jsxs("div", { className: "mvu-staged-row", children: [
          /* @__PURE__ */ _.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-staged-summary-btn",
              "data-mvu-staged-toggle": "true",
              onClick: () => i((d) => !d),
              children: [
                /* @__PURE__ */ _.jsxs("span", { className: "mvu-pill mvu-pill-warning", children: [
                  "暂存 ",
                  c
                ] }),
                /* @__PURE__ */ _.jsx("span", { className: "mvu-staged-summary-text", children: ((f = s.pendingFacts[c - 1]) == null ? void 0 : f.summary) ?? "待随下回合提交的确定性操作" }),
                /* @__PURE__ */ _.jsx("span", { className: "mvu-drawer-meta", children: o ? "收起 ▴" : "详情 ▾" })
              ]
            }
          ),
          a.onDiscard ? /* @__PURE__ */ _.jsx(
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
        o ? /* @__PURE__ */ _.jsx("ul", { className: "mvu-staged-list", "data-mvu-staged-list": "true", children: s.pendingFacts.map((d) => /* @__PURE__ */ _.jsxs("li", { className: "mvu-staged-item", children: [
          /* @__PURE__ */ _.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: d.pluginId }),
          /* @__PURE__ */ _.jsx("span", { className: "mvu-staged-item-text", children: d.summary })
        ] }, d.factId)) }) : null
      ]
    }
  );
}
function J_(a) {
  const o = a.cues ?? [], i = a.summary.split("|").map((s) => s.trim()).filter((s) => s.length > 0);
  return /* @__PURE__ */ _.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ _.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ _.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      a.budgetWarning ? /* @__PURE__ */ _.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      a.walNotice ? /* @__PURE__ */ _.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: a.walNotice }) : null
    ] }),
    /* @__PURE__ */ _.jsx("div", { className: "mvu-stage-chips", children: i.length > 0 ? i.map((s, c) => /* @__PURE__ */ _.jsx("span", { className: "mvu-chip", children: s }, `chip-${c}`)) : /* @__PURE__ */ _.jsx("span", { className: "mvu-chip", children: a.summary || "等待状态同步…" }) }),
    o.length > 0 ? /* @__PURE__ */ _.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: o.slice(0, 4).map((s, c) => /* @__PURE__ */ _.jsx("span", { className: `mvu-pill mvu-pill-${s.tone}`, children: s.tags && s.tags.length > 0 ? s.tags.join("/") : s.type }, `cue-${c}`)) }) : null
  ] });
}
function W_(a) {
  switch (a) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}
function eC(a) {
  switch (a) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function tC(a) {
  var A, I, w, q;
  const o = (((A = a.declarativePanels) == null ? void 0 : A.length) ?? 0) > 0, i = (((I = a.modules) == null ? void 0 : I.length) ?? 0) > 0 || (((w = a.realms) == null ? void 0 : w.length) ?? 0) > 0, s = (a.drawerCustomViews ?? []).filter((M) => M.slot === "drawer_tab"), c = s.length > 0, f = a.initialTab ?? (o ? "panels" : i ? "modules" : "diagnostics"), [d, m] = nt.useState(f), [g, p] = nt.useState(((q = s[0]) == null ? void 0 : q.id) ?? null), [v, y] = nt.useState("");
  if (!a.open) return null;
  const x = Object.entries(a.pluginSummaries ?? {}), S = a.circuitStates ?? [], k = a.diagnostics ?? [], E = a.modules ?? [], $ = a.realms ?? [], J = s.find((M) => M.id === g) ?? s[0] ?? null, C = () => {
    const M = v.trim();
    !M || !a.onCreateRealm || (a.onCreateRealm(M), y(""));
  };
  return /* @__PURE__ */ _.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: a.onClose, children: /* @__PURE__ */ _.jsxs(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (M) => M.stopPropagation(),
      children: [
        /* @__PURE__ */ _.jsxs("div", { className: "mvu-drawer-header", children: [
          /* @__PURE__ */ _.jsx("h2", { className: "mvu-drawer-title", children: "控制台与抽屉" }),
          /* @__PURE__ */ _.jsx(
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
        /* @__PURE__ */ _.jsxs("nav", { className: "mvu-drawer-tabs", role: "tablist", "aria-label": "抽屉功能页签", children: [
          /* @__PURE__ */ _.jsx(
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
          /* @__PURE__ */ _.jsx(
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
          c ? /* @__PURE__ */ _.jsx(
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
          /* @__PURE__ */ _.jsx(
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
        /* @__PURE__ */ _.jsxs("div", { className: "mvu-drawer-body", children: [
          d === "panels" ? /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "panels", children: [
            /* @__PURE__ */ _.jsx("h3", { className: "mvu-drawer-heading", children: "声明式操作面板（0-Token 确定性操作）" }),
            /* @__PURE__ */ _.jsx(
              Q_,
              {
                panels: a.declarativePanels ?? [],
                ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {}
              }
            )
          ] }) : null,
          d === "modules" ? /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
            /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "modules", children: [
              /* @__PURE__ */ _.jsx("h3", { className: "mvu-drawer-heading", children: "模块热开关（关闭即 0 Token）" }),
              E.length === 0 ? /* @__PURE__ */ _.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : E.map((M) => /* @__PURE__ */ _.jsxs(
                "div",
                {
                  className: "mvu-drawer-item",
                  "data-mvu-module-item": M.pluginId,
                  children: [
                    /* @__PURE__ */ _.jsxs("div", { className: "mvu-drawer-row", children: [
                      /* @__PURE__ */ _.jsxs("div", { className: "mvu-dpanel-titles", children: [
                        /* @__PURE__ */ _.jsx("span", { className: "mvu-drawer-item-title", children: M.displayName || M.pluginId }),
                        /* @__PURE__ */ _.jsx("span", { className: "mvu-drawer-meta", children: M.pluginId })
                      ] }),
                      /* @__PURE__ */ _.jsxs("label", { className: "mvu-switch-label", children: [
                        /* @__PURE__ */ _.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: M.enabled,
                            disabled: !M.toggleable || !a.onToggleModule,
                            "data-mvu-module-toggle": M.pluginId,
                            onChange: (G) => {
                              var te;
                              return (te = a.onToggleModule) == null ? void 0 : te.call(a, M.pluginId, G.target.checked);
                            }
                          }
                        ),
                        /* @__PURE__ */ _.jsxs("span", { children: [
                          M.enabled ? "已开启" : "已休眠",
                          M.toggleable ? "" : " · 锁定"
                        ] })
                      ] })
                    ] }),
                    M.description ? /* @__PURE__ */ _.jsx("div", { className: "mvu-drawer-item-text", children: M.description }) : null,
                    /* @__PURE__ */ _.jsxs("div", { className: "mvu-stage-chips", children: [
                      /* @__PURE__ */ _.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: W_(M.scope) }),
                      /* @__PURE__ */ _.jsx(
                        "span",
                        {
                          className: `mvu-pill ${M.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                          children: M.criticality === "critical" ? "核心" : "可选"
                        }
                      ),
                      /* @__PURE__ */ _.jsx("span", { className: "mvu-pill mvu-pill-positive", children: eC(M.extractionMode) })
                    ] })
                  ]
                },
                M.pluginId
              ))
            ] }),
            /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
              /* @__PURE__ */ _.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
              $.length === 0 ? /* @__PURE__ */ _.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ _.jsx("div", { className: "mvu-realm-list", children: $.map((M) => {
                const G = M.realmId === a.activeRealmId;
                return /* @__PURE__ */ _.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `mvu-btn mvu-touch-btn mvu-realm-btn${G ? " mvu-btn-primary" : ""}`,
                    "data-mvu-realm-select": M.realmId,
                    onClick: () => {
                      var te;
                      return (te = a.onSwitchRealm) == null ? void 0 : te.call(a, M.realmId);
                    },
                    children: [
                      /* @__PURE__ */ _.jsx("span", { children: M.name }),
                      /* @__PURE__ */ _.jsx("span", { className: "mvu-pill", children: M.kind === "hub" ? "主世界" : "副本" })
                    ]
                  },
                  M.realmId
                );
              }) }),
              a.onCreateRealm ? /* @__PURE__ */ _.jsxs("div", { className: "mvu-realm-create", children: [
                /* @__PURE__ */ _.jsx(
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
                /* @__PURE__ */ _.jsx(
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
            a.onThemeChange ? /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
              /* @__PURE__ */ _.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
              /* @__PURE__ */ _.jsx("div", { className: "mvu-theme-grid", children: __.map((M) => {
                const G = (a.theme ?? "default") === M.id;
                return /* @__PURE__ */ _.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `mvu-btn mvu-touch-btn mvu-theme-btn${G ? " mvu-btn-primary" : ""}`,
                    "data-mvu-theme-pick": M.id,
                    onClick: () => {
                      var te;
                      return (te = a.onThemeChange) == null ? void 0 : te.call(a, M.id);
                    },
                    children: [
                      /* @__PURE__ */ _.jsx(
                        "span",
                        {
                          className: "mvu-theme-swatch",
                          style: { background: M.palette.accent, borderColor: M.palette.gold }
                        }
                      ),
                      /* @__PURE__ */ _.jsx("span", { children: M.name })
                    ]
                  },
                  M.id
                );
              }) })
            ] }) : null
          ] }) : null,
          d === "views" && c ? /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "views", children: [
            /* @__PURE__ */ _.jsx("div", { className: "mvu-stage-chips", children: s.map((M) => /* @__PURE__ */ _.jsx(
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
            J && a.createCustomViewBridge ? /* @__PURE__ */ _.jsx(
              Ey,
              {
                renderer: J,
                bridge: a.createCustomViewBridge(J)
              }
            ) : /* @__PURE__ */ _.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
          ] }) : null,
          d === "diagnostics" ? /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
            /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ _.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
              x.length === 0 ? /* @__PURE__ */ _.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : x.map(([M, G]) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-drawer-item", children: [
                /* @__PURE__ */ _.jsx("div", { className: "mvu-drawer-item-title", children: M }),
                /* @__PURE__ */ _.jsx("div", { className: "mvu-drawer-item-text", children: G })
              ] }, M))
            ] }),
            /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ _.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
              S.length === 0 ? /* @__PURE__ */ _.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : S.map((M) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": M.pluginId, children: [
                /* @__PURE__ */ _.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ _.jsx("span", { className: "mvu-drawer-item-title", children: M.pluginId }),
                  /* @__PURE__ */ _.jsxs(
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
                M.lastError ? /* @__PURE__ */ _.jsx("div", { className: "mvu-drawer-item-text", children: M.lastError }) : null,
                M.status === "circuit_open" && a.onResetCircuit ? /* @__PURE__ */ _.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                    onClick: () => {
                      var G;
                      return (G = a.onResetCircuit) == null ? void 0 : G.call(a, M.pluginId);
                    },
                    children: "恢复插件"
                  }
                ) : null
              ] }, M.pluginId))
            ] }),
            /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ _.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ _.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
                k.length > 0 && a.onClearDiagnostics ? /* @__PURE__ */ _.jsx(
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
              k.length === 0 ? /* @__PURE__ */ _.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : k.slice().reverse().map((M) => /* @__PURE__ */ _.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
                /* @__PURE__ */ _.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ _.jsx("span", { className: "mvu-pill mvu-pill-critical", children: M.failureKind }),
                  /* @__PURE__ */ _.jsxs("span", { className: "mvu-drawer-meta", children: [
                    "尝试 ",
                    M.attempts,
                    " 次 · ",
                    M.elapsedMs,
                    "ms"
                  ] })
                ] }),
                /* @__PURE__ */ _.jsx("div", { className: "mvu-drawer-item-text", children: M.reason }),
                M.rawReplyPreview ? /* @__PURE__ */ _.jsx("pre", { className: "mvu-diag-pre", children: M.rawReplyPreview }) : null
              ] }, M.id))
            ] }),
            a.walNotice ? /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ _.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
              /* @__PURE__ */ _.jsx("p", { className: "mvu-drawer-item-text", children: a.walNotice })
            ] }) : null,
            /* @__PURE__ */ _.jsxs("section", { className: "mvu-drawer-section", children: [
              /* @__PURE__ */ _.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
              /* @__PURE__ */ _.jsxs("label", { className: "mvu-toggle-row", children: [
                /* @__PURE__ */ _.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: a.externalKeyboardEnterSend,
                    onChange: (M) => a.onToggleExternalKeyboardEnterSend(M.target.checked)
                  }
                ),
                /* @__PURE__ */ _.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
              ] })
            ] })
          ] }) : null
        ] })
      ]
    }
  ) });
}
const nC = "mvu_core_studio_wal", nl = "chat_entries", aC = "mvu_core_studio_wal_v1";
function lC(a) {
  return Array.isArray(a);
}
function zf(a) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const o = globalThis.localStorage.getItem(a);
    if (!o) return [];
    const i = JSON.parse(o);
    return lC(i) ? i : [];
  } catch {
    return [];
  }
}
function dp(a, o) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(a, JSON.stringify(o)), !0);
  } catch {
    return !1;
  }
}
function iC(a) {
  return new Promise((o, i) => {
    if (typeof globalThis.indexedDB > "u") {
      i(new Error("IndexedDB unavailable"));
      return;
    }
    const s = globalThis.indexedDB.open(a, 1);
    s.onupgradeneeded = () => {
      const c = s.result;
      c.objectStoreNames.contains(nl) || c.createObjectStore(nl, { keyPath: "chatId" });
    }, s.onsuccess = () => o(s.result), s.onerror = () => i(s.error ?? new Error("IndexedDB open failed"));
  });
}
function mp(a, o) {
  return new Promise((i, s) => {
    const d = a.transaction(nl, "readonly").objectStore(nl).get(o);
    d.onsuccess = () => {
      const m = d.result;
      i(m && Array.isArray(m.entries) ? m.entries : []);
    }, d.onerror = () => s(d.error ?? new Error("IndexedDB get failed"));
  });
}
function oC(a, o) {
  return new Promise((i, s) => {
    const d = a.transaction(nl, "readwrite").objectStore(nl).put(o);
    d.onsuccess = () => i(), d.onerror = () => s(d.error ?? new Error("IndexedDB put failed"));
  });
}
function rC(a, o) {
  return new Promise((i, s) => {
    const d = a.transaction(nl, "readwrite").objectStore(nl).delete(o);
    d.onsuccess = () => i(), d.onerror = () => s(d.error ?? new Error("IndexedDB delete failed"));
  });
}
function sC(a = {}) {
  const o = a.dbName ?? nC, i = a.localStorageKey ?? aC, s = a.maxPerChat ?? Pf, c = Math.min(
    qf,
    a.globalLruCap ?? qf
  );
  let f = !a.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function p() {
    if (f !== "indexeddb") return null;
    d || (d = iC(o).then((E) => (m = E, E)));
    try {
      return await d;
    } catch {
      return f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, null;
    }
  }
  async function v(E) {
    const $ = await p();
    if ($)
      try {
        const C = await mp($, E.chatId), A = If(C, E, s);
        await oC($, { chatId: E.chatId, entries: A });
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const C = zf(i), A = e1(C, E, c);
      if (dp(i, A)) return;
      f = "memory";
    }
    const J = g.get(E.chatId) ?? [];
    g.set(E.chatId, If(J, E, s));
  }
  async function y(E) {
    const $ = await p();
    if ($)
      try {
        return await mp($, E);
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return f === "localstorage" ? zf(i).filter((J) => J.chatId === E) : g.get(E) ?? [];
  }
  async function x(E) {
    const $ = await p();
    if ($)
      try {
        await rC($, E);
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const J = zf(i).filter((C) => C.chatId !== E);
      dp(i, J);
      return;
    }
    g.delete(E);
  }
  async function S(E, $) {
    const J = await y(E), C = a1(J, E, $);
    return J.length > 0 && C.discards.length === J.length && await x(E), C;
  }
  function k() {
    m && (m.close(), m = null), d = null, g.clear();
  }
  return {
    getBackend: () => f,
    append: v,
    listForChat: y,
    clearChat: x,
    recoverForChat: S,
    dispose: k
  };
}
var $f = { exports: {} }, wo = {}, Uf = { exports: {} }, Lf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gp;
function uC() {
  return gp || (gp = 1, (function(a) {
    function o(Z, L) {
      var Q = Z.length;
      Z.push(L);
      e: for (; 0 < Q; ) {
        var ue = Q - 1 >>> 1, K = Z[ue];
        if (0 < c(K, L))
          Z[ue] = L, Z[Q] = K, Q = ue;
        else break e;
      }
    }
    function i(Z) {
      return Z.length === 0 ? null : Z[0];
    }
    function s(Z) {
      if (Z.length === 0) return null;
      var L = Z[0], Q = Z.pop();
      if (Q !== L) {
        Z[0] = Q;
        e: for (var ue = 0, K = Z.length, de = K >>> 1; ue < de; ) {
          var he = 2 * (ue + 1) - 1, ye = Z[he], T = he + 1, B = Z[T];
          if (0 > c(ye, Q))
            T < K && 0 > c(B, ye) ? (Z[ue] = B, Z[T] = Q, ue = T) : (Z[ue] = ye, Z[he] = Q, ue = he);
          else if (T < K && 0 > c(B, Q))
            Z[ue] = B, Z[T] = Q, ue = T;
          else break e;
        }
      }
      return L;
    }
    function c(Z, L) {
      var Q = Z.sortIndex - L.sortIndex;
      return Q !== 0 ? Q : Z.id - L.id;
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
    var g = [], p = [], v = 1, y = null, x = 3, S = !1, k = !1, E = !1, $ = !1, J = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, A = typeof setImmediate < "u" ? setImmediate : null;
    function I(Z) {
      for (var L = i(p); L !== null; ) {
        if (L.callback === null) s(p);
        else if (L.startTime <= Z)
          s(p), L.sortIndex = L.expirationTime, o(g, L);
        else break;
        L = i(p);
      }
    }
    function w(Z) {
      if (E = !1, I(Z), !k)
        if (i(g) !== null)
          k = !0, q || (q = !0, X());
        else {
          var L = i(p);
          L !== null && ce(w, L.startTime - Z);
        }
    }
    var q = !1, M = -1, G = 5, te = -1;
    function ne() {
      return $ ? !0 : !(a.unstable_now() - te < G);
    }
    function oe() {
      if ($ = !1, q) {
        var Z = a.unstable_now();
        te = Z;
        var L = !0;
        try {
          e: {
            k = !1, E && (E = !1, C(M), M = -1), S = !0;
            var Q = x;
            try {
              t: {
                for (I(Z), y = i(g); y !== null && !(y.expirationTime > Z && ne()); ) {
                  var ue = y.callback;
                  if (typeof ue == "function") {
                    y.callback = null, x = y.priorityLevel;
                    var K = ue(
                      y.expirationTime <= Z
                    );
                    if (Z = a.unstable_now(), typeof K == "function") {
                      y.callback = K, I(Z), L = !0;
                      break t;
                    }
                    y === i(g) && s(g), I(Z);
                  } else s(g);
                  y = i(g);
                }
                if (y !== null) L = !0;
                else {
                  var de = i(p);
                  de !== null && ce(
                    w,
                    de.startTime - Z
                  ), L = !1;
                }
              }
              break e;
            } finally {
              y = null, x = Q, S = !1;
            }
            L = void 0;
          }
        } finally {
          L ? X() : q = !1;
        }
      }
    }
    var X;
    if (typeof A == "function")
      X = function() {
        A(oe);
      };
    else if (typeof MessageChannel < "u") {
      var W = new MessageChannel(), fe = W.port2;
      W.port1.onmessage = oe, X = function() {
        fe.postMessage(null);
      };
    } else
      X = function() {
        J(oe, 0);
      };
    function ce(Z, L) {
      M = J(function() {
        Z(a.unstable_now());
      }, L);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(Z) {
      Z.callback = null;
    }, a.unstable_forceFrameRate = function(Z) {
      0 > Z || 125 < Z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < Z ? Math.floor(1e3 / Z) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, a.unstable_next = function(Z) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var L = 3;
          break;
        default:
          L = x;
      }
      var Q = x;
      x = L;
      try {
        return Z();
      } finally {
        x = Q;
      }
    }, a.unstable_requestPaint = function() {
      $ = !0;
    }, a.unstable_runWithPriority = function(Z, L) {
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
      var Q = x;
      x = Z;
      try {
        return L();
      } finally {
        x = Q;
      }
    }, a.unstable_scheduleCallback = function(Z, L, Q) {
      var ue = a.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? ue + Q : ue) : Q = ue, Z) {
        case 1:
          var K = -1;
          break;
        case 2:
          K = 250;
          break;
        case 5:
          K = 1073741823;
          break;
        case 4:
          K = 1e4;
          break;
        default:
          K = 5e3;
      }
      return K = Q + K, Z = {
        id: v++,
        callback: L,
        priorityLevel: Z,
        startTime: Q,
        expirationTime: K,
        sortIndex: -1
      }, Q > ue ? (Z.sortIndex = Q, o(p, Z), i(g) === null && Z === i(p) && (E ? (C(M), M = -1) : E = !0, ce(w, Q - ue))) : (Z.sortIndex = K, o(g, Z), k || S || (k = !0, q || (q = !0, X()))), Z;
    }, a.unstable_shouldYield = ne, a.unstable_wrapCallback = function(Z) {
      var L = x;
      return function() {
        var Q = x;
        x = L;
        try {
          return Z.apply(this, arguments);
        } finally {
          x = Q;
        }
      };
    };
  })(Lf)), Lf;
}
var hp;
function cC() {
  return hp || (hp = 1, Uf.exports = uC()), Uf.exports;
}
var Bf = { exports: {} }, Rt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vp;
function fC() {
  if (vp) return Rt;
  vp = 1;
  var a = hd();
  function o(v) {
    var y = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        y += "&args[]=" + encodeURIComponent(arguments[x]);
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
  function m(v, y, x) {
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: S == null ? null : S === d ? d : "" + S,
      children: v,
      containerInfo: y,
      implementation: x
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
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(o(299));
    return m(v, y, null, x);
  }, Rt.flushSync = function(v) {
    var y = g.T, x = s.p;
    try {
      if (g.T = null, s.p = 2, v) return v();
    } finally {
      g.T = y, s.p = x, s.d.f();
    }
  }, Rt.preconnect = function(v, y) {
    typeof v == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, s.d.C(v, y));
  }, Rt.prefetchDNS = function(v) {
    typeof v == "string" && s.d.D(v);
  }, Rt.preinit = function(v, y) {
    if (typeof v == "string" && y && typeof y.as == "string") {
      var x = y.as, S = p(x, y.crossOrigin), k = typeof y.integrity == "string" ? y.integrity : void 0, E = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      x === "style" ? s.d.S(
        v,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: S,
          integrity: k,
          fetchPriority: E
        }
      ) : x === "script" && s.d.X(v, {
        crossOrigin: S,
        integrity: k,
        fetchPriority: E,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Rt.preinitModule = function(v, y) {
    if (typeof v == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var x = p(
            y.as,
            y.crossOrigin
          );
          s.d.M(v, {
            crossOrigin: x,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && s.d.M(v);
  }, Rt.preload = function(v, y) {
    if (typeof v == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var x = y.as, S = p(x, y.crossOrigin);
      s.d.L(v, x, {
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
        var x = p(y.as, y.crossOrigin);
        s.d.m(v, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: x,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else s.d.m(v);
  }, Rt.requestFormReset = function(v) {
    s.d.r(v);
  }, Rt.unstable_batchedUpdates = function(v, y) {
    return v(y);
  }, Rt.useFormState = function(v, y, x) {
    return g.H.useFormState(v, y, x);
  }, Rt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Rt.version = "19.3.1", Rt;
}
var pp;
function dC() {
  if (pp) return Bf.exports;
  pp = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (o) {
        console.error(o);
      }
  }
  return a(), Bf.exports = fC(), Bf.exports;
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
var yp;
function mC() {
  if (yp) return wo;
  yp = 1;
  var a = cC(), o = hd(), i = dC();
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
        for (var h = !1, b = r.child; b; ) {
          if (b === n) {
            h = !0, n = r, l = u;
            break;
          }
          if (b === l) {
            h = !0, l = r, n = u;
            break;
          }
          b = b.sibling;
        }
        if (!h) {
          for (b = u.child; b; ) {
            if (b === n) {
              h = !0, n = u, l = r;
              break;
            }
            if (b === l) {
              h = !0, l = u, n = r;
              break;
            }
            b = b.sibling;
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
  function x(e) {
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
    var t = [null, null], n = x(e);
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
  var J = null, C = null;
  function A(e, t, n) {
    return e === n ? !0 : e === t ? (J = e, !0) : !1;
  }
  function I(e, t, n) {
    return e === n ? (C = e, !1) : e === t ? (C !== null && (J = e), !0) : !1;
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
  var M = Object.assign, G = Symbol.for("react.element"), te = Symbol.for("react.transitional.element"), ne = Symbol.for("react.portal"), oe = Symbol.for("react.fragment"), X = Symbol.for("react.strict_mode"), W = Symbol.for("react.profiler"), fe = Symbol.for("react.consumer"), ce = Symbol.for("react.context"), Z = Symbol.for("react.forward_ref"), L = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), ue = Symbol.for("react.memo"), K = Symbol.for("react.lazy"), de = Symbol.for("react.activity"), he = Symbol.for("react.legacy_hidden"), ye = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), B = Symbol.for("react.recoverable"), ae = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = ae && e[ae] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var O = Symbol.for("react.client.reference");
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === O ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case oe:
        return "Fragment";
      case W:
        return "Profiler";
      case X:
        return "StrictMode";
      case L:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case de:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ne:
          return "Portal";
        case ce:
          return e.displayName || "Context";
        case fe:
          return (e._context.displayName || "Context") + ".Consumer";
        case Z:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ue:
          return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
        case K:
          t = e._payload, e = e._init;
          try {
            return me(e(t));
          } catch {
          }
      }
    return null;
  }
  var be = Array.isArray, ie = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, pe = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ce = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, at = [], ft = -1;
  function lt(e) {
    return { current: e };
  }
  function He(e) {
    0 > ft || (e.current = at[ft], at[ft] = null, ft--);
  }
  function Te(e, t) {
    ft++, at[ft] = e.current, e.current = t;
  }
  var pt = lt(null), on = lt(null), Ut = lt(null), Tn = lt(null);
  function Ln(e, t) {
    switch (Te(Ut, t), Te(on, e), Te(pt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Gh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Gh(t), e = Yh(t, e);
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
  function Nn() {
    He(pt), He(on), He(Ut);
  }
  function Aa(e) {
    var t = e.memoizedState;
    t !== null && (Si._currentValue = t.memoizedState, Te(Tn, e)), t = pt.current;
    var n = Yh(t, e.type);
    t !== n && (Te(on, e), Te(pt, n));
  }
  function _e(e) {
    on.current === e && (He(pt), He(on)), Tn.current === e && (He(Tn), Si._currentValue = Ce);
  }
  var ze, it;
  function Ht(e) {
    if (ze === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        ze = t && t[1] || "", it = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ze + e + it;
  }
  var Bn = !1;
  function ta(e, t) {
    if (!e || Bn) return "";
    Bn = !0;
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
                  var R = se;
                }
                Reflect.construct(e, [], P);
              } else {
                try {
                  P.call();
                } catch (se) {
                  R = se;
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
                R = se;
              }
              (P = e()) && typeof P.catch == "function" && P.catch(function() {
              });
            }
          } catch (se) {
            if (se && R && typeof se.stack == "string")
              return [se.stack, R.stack];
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
      var u = l.DetermineComponentFrameRoot(), h = u[0], b = u[1];
      if (h && b) {
        var N = h.split(`
`), z = b.split(`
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
                  var V = `
` + N[l].replace(" at new ", " at ");
                  return e.displayName && V.includes("<anonymous>") && (V = V.replace("<anonymous>", e.displayName)), V;
                }
              while (1 <= l && 0 <= r);
            break;
          }
      }
    } finally {
      Bn = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Ht(n) : "";
  }
  function Qo(e, t) {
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
        return ta(e.type, !1);
      case 11:
        return ta(e.type.render, !1);
      case 1:
        return ta(e.type, !0);
      case 31:
        return Ht("Activity");
      case 30:
        return Ht("ViewTransition");
      default:
        return "";
    }
  }
  function Ri(e) {
    try {
      var t = "", n = null;
      do
        t += Qo(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Lt = Object.prototype.hasOwnProperty, al = a.unstable_scheduleCallback, Zo = a.unstable_cancelCallback, vd = a.unstable_shouldYield, Fo = a.unstable_requestPaint, Y = a.unstable_now, le = a.unstable_getCurrentPriorityLevel, re = a.unstable_ImmediatePriority, Ne = a.unstable_UserBlockingPriority, Ie = a.unstable_NormalPriority, bt = a.unstable_LowPriority, Pe = a.unstable_IdlePriority, Ke = a.log, Tt = a.unstable_setDisableYieldValue, hn = null, qt = null;
  function vn(e) {
    if (typeof Ke == "function" && Tt(e), qt && typeof qt.setStrictMode == "function")
      try {
        qt.setStrictMode(hn, e);
      } catch {
      }
  }
  var It = Math.clz32 ? Math.clz32 : na, Fs = Math.log, Po = Math.LN2;
  function na(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Fs(e) / Po | 0) | 0;
  }
  var Zt = 256, aa = 262144, ll = 4194304;
  function Hn(e) {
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
  function jl(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var r = 0, u = e.suspendedLanes, h = e.pingedLanes;
    e = e.warmLanes;
    var b = l & 134217727;
    return b !== 0 ? (l = b & ~u, l !== 0 ? r = Hn(l) : (h &= b, h !== 0 ? r = Hn(h) : n || (n = b & ~e, n !== 0 && (r = Hn(n))))) : (b = l & ~u, b !== 0 ? r = Hn(b) : h !== 0 ? r = Hn(h) : n || (n = l & ~e, n !== 0 && (r = Hn(n)))), r === 0 ? 0 : t !== 0 && t !== r && (t & u) === 0 && (u = r & -r, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : r;
  }
  function xt(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ta(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var l = 31 - It(n), r = 1 << l;
        t |= e[l], n &= ~r;
      }
    return t;
  }
  function Ty(e, t) {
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
  function pd() {
    var e = ll;
    return ll <<= 1, (ll & 62914560) === 0 && (ll = 4194304), e;
  }
  function Ps(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ji(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Ny(e, t, n, l, r, u) {
    var h = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var b = e.entanglements, N = e.expirationTimes, z = e.hiddenUpdates;
    for (n = h & ~n; 0 < n; ) {
      var V = 31 - It(n), P = 1 << V;
      b[V] = 0, N[V] = -1;
      var R = z[V];
      if (R !== null)
        for (z[V] = null, V = 0; V < R.length; V++) {
          var H = R[V];
          H !== null && (H.lane &= -536870913);
        }
      n &= ~P;
    }
    l !== 0 && yd(e, l, 0), u !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(h & ~t));
  }
  function yd(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - It(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function bd(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - It(n), r = 1 << l;
      r & t | e[l] & t && (e[l] |= t), n &= ~r;
    }
  }
  function xd(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Js(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Js(e) {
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
  function Ws(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Sd() {
    var e = pe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Mv(e.type));
  }
  function Ed(e, t) {
    var n = pe.p;
    try {
      return pe.p = e, t();
    } finally {
      pe.p = n;
    }
  }
  var la = Math.random().toString(36).slice(2), Nt = "__reactFiber$" + la, Ft = "__reactProps$" + la, zl = "__reactContainer$" + la, _d = "__reactEvents$" + la, My = "__reactListeners$" + la, Dy = "__reactHandles$" + la, Cd = "__reactResources$" + la, zi = "__reactMarker$" + la, Jo = "__reactLoad$" + la;
  function Wo(e) {
    delete e[Nt], delete e[Ft], delete e[My], delete e[Dy];
  }
  function il(e) {
    var t;
    if (t = e[Nt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[zl] || n[Nt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = sv(e); e !== null; ) {
            if (n = e[Nt]) return n;
            e = sv(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function $l(e) {
    if (e = e[Nt] || e[zl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function $i(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Ul(e) {
    var t = e[Cd];
    return t || (t = e[Cd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function St(e) {
    e[zi] = !0;
  }
  function Ad(e) {
    e[Jo] = void 0;
  }
  var Td = /* @__PURE__ */ new Set(), Nd = {};
  function ol(e, t) {
    Ll(e, t), Ll(e + "Capture", t);
  }
  function Ll(e, t) {
    for (Nd[e] = t, e = 0; e < t.length; e++)
      Td.add(t[e]);
  }
  var ky = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Md = {}, Dd = {};
  function Oy(e) {
    return Lt.call(Dd, e) ? !0 : Lt.call(Md, e) ? !1 : ky.test(e) ? Dd[e] = !0 : (Md[e] = !0, !1);
  }
  var Le = !1;
  function kd() {
    var e = Le;
    return Le = !1, e;
  }
  function er(e, t, n) {
    if (Oy(t))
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
  function tr(e, t, n) {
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
  function rn(e) {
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
  function Od(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function wy(e, t, n) {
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
  function eu(e) {
    if (!e._valueTracker) {
      var t = Od(e) ? "checked" : "value";
      e._valueTracker = wy(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function wd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = Od(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Ry = /[\n"\\]/g;
  function pn(e) {
    return e.replace(
      Ry,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function tu(e, t, n, l, r, u, h, b) {
    e.name = "", h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"), t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + rn(t)) : e.value !== "" + rn(t) && (e.value = "" + rn(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"), t != null ? h === "number" && e.value == t ? nu(e, rn(e.value)) : nu(e, rn(t)) : n != null ? nu(e, rn(n)) : l != null && e.removeAttribute("value"), r == null && u != null && (e.defaultChecked = !!u), r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"), b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" ? e.name = "" + rn(b) : e.removeAttribute("name");
  }
  function Rd(e, t, n, l, r, u, h, b) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        eu(e);
        return;
      }
      n = n != null ? "" + rn(n) : "", t = t != null ? "" + rn(t) : n, b || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? r, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = b ? e.checked : !!l, e.defaultChecked = !!l, h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h), eu(e);
  }
  function nu(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Bl(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var r = 0; r < n.length; r++)
        t["$" + n[r]] = !0;
      for (n = 0; n < e.length; n++)
        r = t.hasOwnProperty("$" + e[n].value), e[n].selected !== r && (e[n].selected = r), r && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + rn(n), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === n) {
          e[r].selected = !0, l && (e[r].defaultSelected = !0);
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function jd(e, t, n) {
    if (t != null && (t = "" + rn(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + rn(n) : "";
  }
  function zd(e, t, n, l) {
    if (t == null) {
      if (l != null) {
        if (n != null) throw Error(s(92));
        if (be(l)) {
          if (1 < l.length) throw Error(s(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), t = n;
    }
    n = rn(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), eu(e);
  }
  function Hl(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var jy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function $d(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || jy.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Ud(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", Le = !0);
      for (var r in t)
        l = t[r], t.hasOwnProperty(r) && n[r] !== l && ($d(e, r, l), Le = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && $d(e, u, t[u]);
  }
  function au(e) {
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
  var zy = /* @__PURE__ */ new Map([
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
  ]), $y = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function nr(e) {
    return $y.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function qn() {
  }
  var lu = null;
  function iu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ql = null, Il = null;
  function Ld(e) {
    var t = $l(e);
    if (t && (e = t.stateNode)) {
      var n = e[Ft] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (tu(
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
              'input[name="' + pn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var r = l[Ft] || null;
                if (!r) throw Error(s(90));
                tu(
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
              l = n[t], l.form === e.form && wd(l);
          }
          break e;
        case "textarea":
          jd(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Bl(e, !!n.multiple, t, !1);
      }
    }
  }
  var ou = !1;
  function Bd(e, t, n) {
    if (ou) return e(t, n);
    ou = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (ou = !1, (ql !== null || Il !== null) && (ns(), ql && (t = ql, e = Il, Il = ql = null, Ld(t), e)))
        for (t = 0; t < e.length; t++) Ld(e[t]);
    }
  }
  function Ui(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = n[Ft] || null;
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
  var oa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ru = !1;
  if (oa)
    try {
      var Li = {};
      Object.defineProperty(Li, "passive", {
        get: function() {
          ru = !0;
        }
      }), window.addEventListener("test", Li, Li), window.removeEventListener("test", Li, Li);
    } catch {
      ru = !1;
    }
  var Na = null, su = null, ar = null;
  function Hd() {
    if (ar) return ar;
    var e, t = su, n = t.length, l, r = "value" in Na ? Na.value : Na.textContent, u = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++) ;
    var h = n - e;
    for (l = 1; l <= h && t[n - l] === r[u - l]; l++) ;
    return ar = r.slice(e, 1 < l ? 1 - l : void 0);
  }
  function lr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ir() {
    return !0;
  }
  function qd() {
    return !1;
  }
  function Vt(e) {
    function t(n, l, r, u, h) {
      this._reactName = n, this._targetInst = r, this.type = l, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var b in e)
        e.hasOwnProperty(b) && (n = e[b], this[b] = n ? n(u) : u[b]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ir : qd, this.isPropagationStopped = qd, this;
    }
    return M(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ir);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ir);
      },
      persist: function() {
      },
      isPersistent: ir
    }), t;
  }
  var Ma = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, or = Vt(Ma), Bi = M({}, Ma, { view: 0, detail: 0 }), Uy = Vt(Bi), uu, cu, Hi, rr = M({}, Bi, {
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
    getModifierState: du,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Hi && (Hi && e.type === "mousemove" ? (uu = e.screenX - Hi.screenX, cu = e.screenY - Hi.screenY) : cu = uu = 0, Hi = e), uu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : cu;
    }
  }), Id = Vt(rr), Ly = M({}, rr, { dataTransfer: 0 }), By = Vt(Ly), Hy = M({}, Bi, { relatedTarget: 0 }), fu = Vt(Hy), qy = M({}, Ma, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Iy = Vt(qy), Vy = M({}, Ma, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Gy = Vt(Vy), Yy = M({}, Ma, { data: 0 }), Vd = Vt(Yy), Xy = {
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
  }, Ky = {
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
  }, Qy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Zy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Qy[e]) ? !!t[e] : !1;
  }
  function du() {
    return Zy;
  }
  var Fy = M({}, Bi, {
    key: function(e) {
      if (e.key) {
        var t = Xy[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = lr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ky[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: du,
    charCode: function(e) {
      return e.type === "keypress" ? lr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? lr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Py = Vt(Fy), Jy = M({}, rr, {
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
  }), Gd = Vt(Jy), Wy = M({}, Ma, { submitter: 0 }), e0 = Vt(Wy), t0 = M({}, Bi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: du
  }), n0 = Vt(t0), a0 = M({}, Ma, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), l0 = Vt(a0), i0 = M({}, rr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), o0 = Vt(i0), r0 = M({}, Ma, {
    newState: 0,
    oldState: 0,
    source: 0
  }), s0 = Vt(r0), u0 = [9, 13, 27, 32], mu = oa && "CompositionEvent" in window, qi = null;
  oa && "documentMode" in document && (qi = document.documentMode);
  var c0 = oa && "TextEvent" in window && !qi, Yd = oa && (!mu || qi && 8 < qi && 11 >= qi), Xd = " ", Kd = !1;
  function Qd(e, t) {
    switch (e) {
      case "keyup":
        return u0.indexOf(t.keyCode) !== -1;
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
  function Zd(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Vl = !1;
  function f0(e, t) {
    switch (e) {
      case "compositionend":
        return Zd(t);
      case "keypress":
        return t.which !== 32 ? null : (Kd = !0, Xd);
      case "textInput":
        return e = t.data, e === Xd && Kd ? null : e;
      default:
        return null;
    }
  }
  function d0(e, t) {
    if (Vl)
      return e === "compositionend" || !mu && Qd(e, t) ? (e = Hd(), ar = su = Na = null, Vl = !1, e) : null;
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
        return Yd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var m0 = {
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
  function Fd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!m0[e.type] : t === "textarea";
  }
  function Pd(e, t, n, l) {
    ql ? Il ? Il.push(l) : Il = [l] : ql = l, t = ss(t, "onChange"), 0 < t.length && (n = new or(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var Ii = null, Vi = null;
  function g0(e) {
    Lh(e, 0);
  }
  function sr(e) {
    var t = $i(e);
    if (wd(t)) return e;
  }
  function Jd(e, t) {
    if (e === "change") return t;
  }
  var Wd = !1;
  if (oa) {
    var gu;
    if (oa) {
      var hu = "oninput" in document;
      if (!hu) {
        var em = document.createElement("div");
        em.setAttribute("oninput", "return;"), hu = typeof em.oninput == "function";
      }
      gu = hu;
    } else gu = !1;
    Wd = gu && (!document.documentMode || 9 < document.documentMode);
  }
  function tm() {
    Ii && (Ii.detachEvent("onpropertychange", nm), Vi = Ii = null);
  }
  function nm(e) {
    if (e.propertyName === "value" && sr(Vi)) {
      var t = [];
      Pd(
        t,
        Vi,
        e,
        iu(e)
      ), Bd(g0, t);
    }
  }
  function h0(e, t, n) {
    e === "focusin" ? (tm(), Ii = t, Vi = n, Ii.attachEvent("onpropertychange", nm)) : e === "focusout" && tm();
  }
  function v0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return sr(Vi);
  }
  function p0(e, t) {
    if (e === "click") return sr(t);
  }
  function y0(e, t) {
    if (e === "input" || e === "change")
      return sr(t);
  }
  function b0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var sn = typeof Object.is == "function" ? Object.is : b0;
  function Gi(e, t) {
    if (sn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var r = n[l];
      if (!Lt.call(t, r) || !sn(e[r], t[r]))
        return !1;
    }
    return !0;
  }
  function vu(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function am(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function lm(e, t) {
    var n = am(e);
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
      n = am(n);
    }
  }
  function im(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? im(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function om(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = vu(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = vu(e.document);
    }
    return t;
  }
  function pu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var x0 = oa && "documentMode" in document && 11 >= document.documentMode, Gl = null, yu = null, Yi = null, bu = !1;
  function rm(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    bu || Gl == null || Gl !== vu(l) || (l = Gl, "selectionStart" in l && pu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Yi && Gi(Yi, l) || (Yi = l, l = ss(yu, "onSelect"), 0 < l.length && (t = new or(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: l }), t.target = Gl)));
  }
  function rl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Yl = {
    animationend: rl("Animation", "AnimationEnd"),
    animationiteration: rl("Animation", "AnimationIteration"),
    animationstart: rl("Animation", "AnimationStart"),
    transitionrun: rl("Transition", "TransitionRun"),
    transitionstart: rl("Transition", "TransitionStart"),
    transitioncancel: rl("Transition", "TransitionCancel"),
    transitionend: rl("Transition", "TransitionEnd")
  }, xu = {}, sm = {};
  oa && (sm = document.createElement("div").style, "AnimationEvent" in window || (delete Yl.animationend.animation, delete Yl.animationiteration.animation, delete Yl.animationstart.animation), "TransitionEvent" in window || delete Yl.transitionend.transition);
  function sl(e) {
    if (xu[e]) return xu[e];
    if (!Yl[e]) return e;
    var t = Yl[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in sm)
        return xu[e] = t[n];
    return e;
  }
  var um = sl("animationend"), cm = sl("animationiteration"), fm = sl("animationstart"), S0 = sl("transitionrun"), E0 = sl("transitionstart"), _0 = sl("transitioncancel"), dm = sl("transitionend"), mm = /* @__PURE__ */ new Map(), Su = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Su.push("scrollEnd");
  function Mn(e, t) {
    mm.set(e, t), ol(t, [e]);
  }
  var C0 = 0;
  function ra(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = wn.identifierPrefix;
    var n = C0++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function gm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = fi;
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
    return e = gm(e), t = gm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var ur = typeof reportError == "function" ? reportError : function(e) {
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
  }, yn = [], Xl = 0, Eu = 0;
  function cr() {
    for (var e = Xl, t = Eu = Xl = 0; t < e; ) {
      var n = yn[t];
      yn[t++] = null;
      var l = yn[t];
      yn[t++] = null;
      var r = yn[t];
      yn[t++] = null;
      var u = yn[t];
      if (yn[t++] = null, l !== null && r !== null) {
        var h = l.pending;
        h === null ? r.next = r : (r.next = h.next, h.next = r), l.pending = r;
      }
      u !== 0 && hm(n, r, u);
    }
  }
  function fr(e, t, n, l) {
    yn[Xl++] = e, yn[Xl++] = t, yn[Xl++] = n, yn[Xl++] = l, Eu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function _u(e, t, n, l) {
    return fr(e, t, n, l), dr(e);
  }
  function ul(e, t) {
    return fr(e, null, null, t), dr(e);
  }
  function hm(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var r = !1, u = e.return; u !== null; )
      u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (r = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, r && t !== null && (r = 31 - It(n), e = u.hiddenUpdates, l = e[r], l === null ? e[r] = [t] : l.push(t), t.lane = n | 536870912), u) : null;
  }
  function dr(e) {
    if (50 < go)
      throw go = 0, ts = null, Error(s(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Kl = {};
  function A0(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Pt(e, t, n, l) {
    return new A0(e, t, n, l);
  }
  function Cu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ua(e, t) {
    var n = e.alternate;
    return n === null ? (n = Pt(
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
  function mr(e, t, n, l, r, u) {
    var h = 0;
    if (l = e, typeof l == "function") Cu(l) && (h = 1);
    else if (typeof l == "string")
      h = Wb(
        e,
        n,
        pt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case de:
          return e = Pt(31, n, t, r), e.elementType = de, e.lanes = u, e;
        case oe:
          return cl(n.children, r, u, t);
        case X:
          h = 8, r |= 24;
          break;
        case W:
          return e = Pt(12, n, t, r | 2), e.elementType = W, e.lanes = u, e;
        case L:
          return e = Pt(13, n, t, r), e.elementType = L, e.lanes = u, e;
        case Q:
          return e = Pt(19, n, t, r), e.elementType = Q, e.lanes = u, e;
        case he:
        case T:
          return e = r | 32, e = Pt(30, n, t, e), e.elementType = T, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case ce:
                h = 10;
                break e;
              case fe:
                h = 9;
                break e;
              case Z:
                h = 11;
                break e;
              case ue:
                h = 14;
                break e;
              case K:
                h = 16, l = null;
                break e;
            }
          h = 29, n = Error(
            s(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Pt(h, n, t, r), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function cl(e, t, n, l) {
    return e = Pt(7, e, l, t), e.lanes = n, e;
  }
  function Au(e, t, n) {
    return e = Pt(6, e, null, t), e.lanes = n, e;
  }
  function pm(e) {
    var t = Pt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Tu(e, t, n) {
    return t = Pt(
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
  var ym = /* @__PURE__ */ new WeakMap();
  function bn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = ym.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Ri(t)
      }, ym.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ri(t)
    };
  }
  var Ql = [], Zl = 0, gr = null, Xi = 0, xn = [], Sn = 0, Da = null, In = 1, Vn = "";
  function ca(e, t) {
    Ql[Zl++] = Xi, Ql[Zl++] = gr, gr = e, Xi = t;
  }
  function bm(e, t, n) {
    xn[Sn++] = In, xn[Sn++] = Vn, xn[Sn++] = Da, Da = e;
    var l = In;
    e = Vn;
    var r = 32 - It(l) - 1;
    l &= ~(1 << r), n += 1;
    var u = 32 - It(t) + r;
    if (30 < u) {
      var h = r - r % 5;
      u = (l & (1 << h) - 1).toString(32), l >>= h, r -= h, In = 1 << 32 - It(t) + r | n << r | l, Vn = u + e;
    } else
      In = 1 << u | n << r | l, Vn = e;
  }
  function hr(e) {
    e.return !== null && (ca(e, 1), bm(e, 1, 0));
  }
  function Nu(e) {
    for (; e === gr; )
      gr = Ql[--Zl], Ql[Zl] = null, Xi = Ql[--Zl], Ql[Zl] = null;
    for (; e === Da; )
      Da = xn[--Sn], xn[Sn] = null, Vn = xn[--Sn], xn[Sn] = null, In = xn[--Sn], xn[Sn] = null;
  }
  function xm(e, t) {
    xn[Sn++] = In, xn[Sn++] = Vn, xn[Sn++] = Da, In = t.id, Vn = t.overflow, Da = e;
  }
  var Et = null, We = null, ke = !1, ka = null, En = !1, Mu = Error(s(519));
  function Oa(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ki(bn(t, e)), Mu;
  }
  function Sm(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[Nt] = e, t[Ft] = l, n) {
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
        for (n = 0; n < vo.length; n++)
          we(vo[n], t);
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
        we("invalid", t), Rd(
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
        we("invalid", t), zd(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || Ih(t.textContent, n) ? (l.popover != null && (we("beforetoggle", t), we("toggle", t)), l.onScroll != null && we("scroll", t), l.onScrollEnd != null && we("scrollend", t), l.onClick != null && (t.onclick = qn), t = !0) : t = !1, t || Oa(e, !0);
  }
  function vr(e) {
    for (Et = e.return; Et; )
      switch (Et.tag) {
        case 5:
        case 31:
        case 13:
          En = !1;
          return;
        case 27:
        case 3:
          En = !0;
          return;
        default:
          Et = Et.return;
      }
  }
  function Fl(e) {
    if (e !== Et) return !1;
    if (!ke) return vr(e), ke = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || lf(e.type, e.memoizedProps)), n = !n), n && We && Oa(e), vr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      We = rv(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      We = rv(e);
    } else
      t === 27 ? (t = We, Ka(e.type) ? (e = gf, gf = null, We = e) : We = t) : We = Et ? Cn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function fl() {
    We = Et = null, ke = !1;
  }
  function Du() {
    var e = ka;
    return e !== null && (en === null ? en = e : en.push.apply(
      en,
      e
    ), ka = null), e;
  }
  function Ki(e) {
    ka === null ? ka = [e] : ka.push(e);
  }
  var ku = lt(null), dl = null, fa = null;
  function wa(e, t, n) {
    Te(ku, t._currentValue), t._currentValue = n;
  }
  function da(e) {
    e._currentValue = ku.current, He(ku);
  }
  function pr(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Ou(e, t, n, l) {
    var r = e.child;
    for (r !== null && (r.return = e); r !== null; ) {
      var u = r.dependencies;
      if (u !== null) {
        var h = r.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var b = u;
          u = r;
          for (var N = 0; N < t.length; N++)
            if (b.context === t[N]) {
              u.lanes |= n, b = u.alternate, b !== null && (b.lanes |= n), pr(
                u.return,
                n,
                e
              ), l || (h = null);
              break e;
            }
          u = b.next;
        }
      } else if (r.tag === 18) {
        if (h = r.return, h === null) throw Error(s(341));
        h.lanes |= n, u = h.alternate, u !== null && (u.lanes |= n), pr(h, n, e), h = null;
      } else
        r.tag === 13 && r.memoizedState !== null && r.memoizedState.dehydrated === null ? (r.lanes |= n, h = r.alternate, h !== null && (h.lanes |= n), pr(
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
          var b = r.type;
          sn(r.pendingProps.value, h.value) || (e !== null ? e.push(b) : e = [b]);
        }
      } else if (r === Tn.current) {
        if (h = r.alternate, h === null) throw Error(s(387));
        h.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push(Si) : e = [Si]);
      }
      r = r.return;
    }
    return e !== null && Ou(
      t,
      e,
      n,
      l
    ), t.flags |= 262144, e !== null;
  }
  function yr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!sn(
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
  function Mt(e) {
    return Em(dl, e);
  }
  function br(e, t) {
    return dl === null && gl(e), Em(e, t);
  }
  function Em(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, fa === null) {
      if (e === null) throw Error(s(308));
      fa = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else fa = fa.next = t;
    return n;
  }
  var T0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, N0 = a.unstable_scheduleCallback, M0 = a.unstable_NormalPriority, dt = {
    $$typeof: ce,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function wu() {
    return {
      controller: new T0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Qi(e) {
    e.refCount--, e.refCount === 0 && N0(M0, function() {
      e.controller.abort();
    });
  }
  function _m(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        n.indexOf(l) === -1 && n.push(l);
      }
    }
  }
  var Zi = null;
  function D0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Fi = null, Ru = 0, hl = 0, Pl = null;
  function k0(e, t) {
    if (Fi === null) {
      var n = Fi = [];
      Ru = 0, hl = Zc(), Pl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return Ru++, t.then(Cm, Cm), t;
  }
  function Cm() {
    if (--Ru === 0 && (Zi = null, Fi !== null)) {
      Pl !== null && (Pl.status = "fulfilled");
      var e = Fi;
      Fi = null, hl = 0, Pl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function O0(e, t) {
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
  var Am = ie.S;
  ie.S = function(e, t) {
    if (ph = Y(), typeof t == "object" && t !== null && typeof t.then == "function" && k0(e, t), Zi !== null)
      for (var n = hi; n !== null; )
        _m(n, Zi), n = n.next;
    if (n = e.types, n !== null) {
      for (var l = hi; l !== null; )
        _m(l, n), l = l.next;
      if (hl !== 0) {
        l = Zi, l === null && (l = Zi = []);
        for (var r = 0; r < n.length; r++) {
          var u = n[r];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Am !== null && Am(e, t);
  };
  var vl = lt(null);
  function ju() {
    var e = vl.current;
    return e !== null ? e : Je.pooledCache;
  }
  function xr(e, t) {
    t === null ? Te(vl, vl.current) : Te(vl, t.pool);
  }
  function Tm() {
    var e = ju();
    return e === null ? null : { parent: dt._currentValue, pool: e };
  }
  var Jl = Error(s(460)), zu = Error(s(474)), Sr = Error(s(542)), Er = { then: function() {
  } };
  function Nm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Mm(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(qn, qn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, km(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
      default:
        if (typeof t.status == "string") t.then(qn, qn);
        else {
          if (e = Je, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, km(e), e;
        }
        throw yl = t, Jl;
    }
  }
  function pl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (yl = n, Jl) : n;
    }
  }
  var yl = null;
  function Dm() {
    if (yl === null) throw Error(s(459));
    var e = yl;
    return yl = null, e;
  }
  function km(e) {
    if (e === Jl || e === Sr)
      throw Error(s(483));
  }
  var Wl = null, Pi = 0;
  function _r(e) {
    var t = Pi;
    return Pi += 1, Wl === null && (Wl = []), Mm(Wl, e, t);
  }
  function Ra(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Cr(e, t) {
    throw t.$$typeof === G ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(
      s(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Om(e) {
    function t(j, D) {
      if (e) {
        var U = j.deletions;
        U === null ? (j.deletions = [D], j.flags |= 16) : U.push(D);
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
    function u(j, D, U) {
      return j.index = U, e ? (U = j.alternate, U !== null ? (U = U.index, U < D ? (j.flags |= 2, D) : U) : (j.flags |= 134217730, D)) : (j.flags |= 1048576, D);
    }
    function h(j) {
      return e && j.alternate === null && (j.flags |= 134217730), j;
    }
    function b(j, D, U, F) {
      return D === null || D.tag !== 6 ? (D = Au(U, j.mode, F), D.return = j, D) : (D = r(D, U), D.return = j, D);
    }
    function N(j, D, U, F) {
      var ge = U.type;
      return ge === oe ? (j = V(
        j,
        D,
        U.props.children,
        F,
        U.key
      ), Ra(j, U), j) : D !== null && (D.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === K && pl(ge) === D.type) ? (D = r(D, U.props), Ra(D, U), D.return = j, D) : (D = mr(
        U.type,
        U.key,
        U.props,
        null,
        j.mode,
        F
      ), Ra(D, U), D.return = j, D);
    }
    function z(j, D, U, F) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== U.containerInfo || D.stateNode.implementation !== U.implementation ? (D = Tu(U, j.mode, F), D.return = j, D) : (D = r(D, U.children || []), D.return = j, D);
    }
    function V(j, D, U, F, ge) {
      return D === null || D.tag !== 7 ? (D = cl(
        U,
        j.mode,
        F,
        ge
      ), D.return = j, D) : (D = r(D, U), D.return = j, D);
    }
    function P(j, D, U) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = Au(
          "" + D,
          j.mode,
          U
        ), D.return = j, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case te:
            return U = mr(
              D.type,
              D.key,
              D.props,
              null,
              j.mode,
              U
            ), Ra(U, D), U.return = j, U;
          case ne:
            return D = Tu(
              D,
              j.mode,
              U
            ), D.return = j, D;
          case K:
            return D = pl(D), P(j, D, U);
        }
        if (be(D) || ee(D))
          return D = cl(
            D,
            j.mode,
            U,
            null
          ), D.return = j, D;
        if (typeof D.then == "function")
          return P(j, _r(D), U);
        if (D.$$typeof === ce)
          return P(
            j,
            br(j, D),
            U
          );
        Cr(j, D);
      }
      return null;
    }
    function R(j, D, U, F) {
      var ge = D !== null ? D.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return ge !== null ? null : b(j, D, "" + U, F);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case te:
            return U.key === ge ? N(j, D, U, F) : null;
          case ne:
            return U.key === ge ? z(j, D, U, F) : null;
          case K:
            return U = pl(U), R(j, D, U, F);
        }
        if (be(U) || ee(U))
          return ge !== null ? null : V(j, D, U, F, null);
        if (typeof U.then == "function")
          return R(
            j,
            D,
            _r(U),
            F
          );
        if (U.$$typeof === ce)
          return R(
            j,
            D,
            br(j, U),
            F
          );
        Cr(j, U);
      }
      return null;
    }
    function H(j, D, U, F, ge) {
      if (typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint")
        return j = j.get(U) || null, b(D, j, "" + F, ge);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case te:
            return j = j.get(
              F.key === null ? U : F.key
            ) || null, N(D, j, F, ge);
          case ne:
            return j = j.get(
              F.key === null ? U : F.key
            ) || null, z(D, j, F, ge);
          case K:
            return F = pl(F), H(
              j,
              D,
              U,
              F,
              ge
            );
        }
        if (be(F) || ee(F))
          return j = j.get(U) || null, V(D, j, F, ge, null);
        if (typeof F.then == "function")
          return H(
            j,
            D,
            U,
            _r(F),
            ge
          );
        if (F.$$typeof === ce)
          return H(
            j,
            D,
            U,
            br(D, F),
            ge
          );
        Cr(D, F);
      }
      return null;
    }
    function se(j, D, U, F) {
      for (var ge = null, je = null, xe = D, Ee = D = 0, ht = null; xe !== null && Ee < U.length; Ee++) {
        xe.index > Ee ? (ht = xe, xe = null) : ht = xe.sibling;
        var $e = R(
          j,
          xe,
          U[Ee],
          F
        );
        if ($e === null) {
          xe === null && (xe = ht);
          break;
        }
        e && xe && $e.alternate === null && t(j, xe), D = u($e, D, Ee), je === null ? ge = $e : je.sibling = $e, je = $e, xe = ht;
      }
      if (Ee === U.length)
        return n(j, xe), ke && ca(j, Ee), ge;
      if (xe === null) {
        for (; Ee < U.length; Ee++)
          xe = P(j, U[Ee], F), xe !== null && (D = u(
            xe,
            D,
            Ee
          ), je === null ? ge = xe : je.sibling = xe, je = xe);
        return ke && ca(j, Ee), ge;
      }
      for (xe = l(xe); Ee < U.length; Ee++)
        ht = H(
          xe,
          j,
          Ee,
          U[Ee],
          F
        ), ht !== null && (e && ($e = ht.alternate, $e !== null && xe.delete($e.key === null ? Ee : $e.key)), D = u(
          ht,
          D,
          Ee
        ), je === null ? ge = ht : je.sibling = ht, je = ht);
      return e && xe.forEach(function(Ja) {
        return t(j, Ja);
      }), ke && ca(j, Ee), ge;
    }
    function ve(j, D, U, F) {
      if (U == null) throw Error(s(151));
      for (var ge = null, je = null, xe = D, Ee = D = 0, ht = null, $e = U.next(); xe !== null && !$e.done; Ee++, $e = U.next()) {
        xe.index > Ee ? (ht = xe, xe = null) : ht = xe.sibling;
        var Ja = R(j, xe, $e.value, F);
        if (Ja === null) {
          xe === null && (xe = ht);
          break;
        }
        e && xe && Ja.alternate === null && t(j, xe), D = u(Ja, D, Ee), je === null ? ge = Ja : je.sibling = Ja, je = Ja, xe = ht;
      }
      if ($e.done)
        return n(j, xe), ke && ca(j, Ee), ge;
      if (xe === null) {
        for (; !$e.done; Ee++, $e = U.next())
          $e = P(j, $e.value, F), $e !== null && (D = u($e, D, Ee), je === null ? ge = $e : je.sibling = $e, je = $e);
        return ke && ca(j, Ee), ge;
      }
      for (xe = l(xe); !$e.done; Ee++, $e = U.next())
        $e = H(xe, j, Ee, $e.value, F), $e !== null && (e && (ht = $e.alternate, ht !== null && xe.delete(
          ht.key === null ? Ee : ht.key
        )), D = u($e, D, Ee), je === null ? ge = $e : je.sibling = $e, je = $e);
      return e && xe.forEach(function(fx) {
        return t(j, fx);
      }), ke && ca(j, Ee), ge;
    }
    function De(j, D, U, F) {
      if (typeof U == "object" && U !== null && U.type === oe && U.key === null && U.props.ref === void 0 && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case te:
            e: {
              for (var ge = U.key; D !== null; ) {
                if (D.key === ge) {
                  if (ge = U.type, ge === oe) {
                    if (D.tag === 7) {
                      n(
                        j,
                        D.sibling
                      ), F = r(
                        D,
                        U.props.children
                      ), Ra(F, U), F.return = j, j = F;
                      break e;
                    }
                  } else if (D.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === K && pl(ge) === D.type) {
                    n(
                      j,
                      D.sibling
                    ), F = r(D, U.props), Ra(F, U), F.return = j, j = F;
                    break e;
                  }
                  n(j, D);
                  break;
                } else t(j, D);
                D = D.sibling;
              }
              U.type === oe ? (F = cl(
                U.props.children,
                j.mode,
                F,
                U.key
              ), Ra(F, U), F.return = j, j = F) : (F = mr(
                U.type,
                U.key,
                U.props,
                null,
                j.mode,
                F
              ), Ra(F, U), F.return = j, j = F);
            }
            return h(j);
          case ne:
            e: {
              for (ge = U.key; D !== null; ) {
                if (D.key === ge)
                  if (D.tag === 4 && D.stateNode.containerInfo === U.containerInfo && D.stateNode.implementation === U.implementation) {
                    n(
                      j,
                      D.sibling
                    ), F = r(D, U.children || []), F.return = j, j = F;
                    break e;
                  } else {
                    n(j, D);
                    break;
                  }
                else t(j, D);
                D = D.sibling;
              }
              F = Tu(U, j.mode, F), F.return = j, j = F;
            }
            return h(j);
          case K:
            return U = pl(U), De(
              j,
              D,
              U,
              F
            );
        }
        if (be(U))
          return se(
            j,
            D,
            U,
            F
          );
        if (ee(U)) {
          if (ge = ee(U), typeof ge != "function") throw Error(s(150));
          return U = ge.call(U), ve(
            j,
            D,
            U,
            F
          );
        }
        if (typeof U.then == "function")
          return De(
            j,
            D,
            _r(U),
            F
          );
        if (U.$$typeof === ce)
          return De(
            j,
            D,
            br(j, U),
            F
          );
        Cr(j, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, D !== null && D.tag === 6 ? (n(j, D.sibling), F = r(D, U), F.return = j, j = F) : (n(j, D), F = Au(U, j.mode, F), F.return = j, j = F), h(j)) : n(j, D);
    }
    return function(j, D, U, F) {
      try {
        Pi = 0;
        var ge = De(
          j,
          D,
          U,
          F
        );
        return Wl = null, ge;
      } catch (xe) {
        if (xe === Jl || xe === Sr) throw xe;
        var je = Pt(29, xe, null, j.mode);
        return je.lanes = F, je.return = j, je;
      } finally {
      }
    };
  }
  var bl = Om(!0), wm = Om(!1), ja = !1;
  function $u(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Uu(e, t) {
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
  function $a(e, t, n) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (qe & 2) !== 0) {
      var r = l.pending;
      return r === null ? t.next = t : (t.next = r.next, r.next = t), l.pending = t, t = dr(e), hm(e, null, n), t;
    }
    return fr(e, l, t, n), dr(e);
  }
  function Ji(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, bd(e, n);
    }
  }
  function Lu(e, t) {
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
  var Bu = !1;
  function Wi() {
    if (Bu) {
      var e = Pl;
      if (e !== null) throw e;
    }
  }
  function eo(e, t, n, l) {
    Bu = !1;
    var r = e.updateQueue;
    ja = !1;
    var u = r.firstBaseUpdate, h = r.lastBaseUpdate, b = r.shared.pending;
    if (b !== null) {
      r.shared.pending = null;
      var N = b, z = N.next;
      N.next = null, h === null ? u = z : h.next = z, h = N;
      var V = e.alternate;
      V !== null && (V = V.updateQueue, b = V.lastBaseUpdate, b !== h && (b === null ? V.firstBaseUpdate = z : b.next = z, V.lastBaseUpdate = N));
    }
    if (u !== null) {
      var P = r.baseState;
      h = 0, V = z = N = null, b = u;
      do {
        var R = b.lane & -536870913, H = R !== b.lane;
        if (H ? (Re & R) === R : (l & R) === R) {
          R !== 0 && R === hl && (Bu = !0), V !== null && (V = V.next = {
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: null,
            next: null
          });
          e: {
            var se = e, ve = b;
            R = t;
            var De = n;
            switch (ve.tag) {
              case 1:
                if (se = ve.payload, typeof se == "function") {
                  P = se.call(De, P, R);
                  break e;
                }
                P = se;
                break e;
              case 3:
                se.flags = se.flags & -65537 | 128;
              case 0:
                if (se = ve.payload, R = typeof se == "function" ? se.call(De, P, R) : se, R == null) break e;
                P = M({}, P, R);
                break e;
              case 2:
                ja = !0;
            }
          }
          R = b.callback, R !== null && (e.flags |= 64, H && (e.flags |= 8192), H = r.callbacks, H === null ? r.callbacks = [R] : H.push(R));
        } else
          H = {
            lane: R,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          }, V === null ? (z = V = H, N = P) : V = V.next = H, h |= R;
        if (b = b.next, b === null) {
          if (b = r.shared.pending, b === null)
            break;
          H = b, b = H.next, H.next = null, r.lastBaseUpdate = H, r.shared.pending = null;
        }
      } while (!0);
      V === null && (N = P), r.baseState = N, r.firstBaseUpdate = z, r.lastBaseUpdate = V, u === null && (r.shared.lanes = 0), Va |= h, e.lanes = h, e.memoizedState = P;
    }
  }
  function Rm(e, t) {
    if (typeof e != "function")
      throw Error(s(191, e));
    e.call(t);
  }
  function jm(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Rm(n[e], t);
  }
  var Ua = lt(null), Ar = lt(0);
  function zm(e, t) {
    e = pa, Te(Ar, e), Te(Ua, t), pa = e | t.baseLanes;
  }
  function Hu() {
    Te(Ar, pa), Te(Ua, Ua.current);
  }
  function qu() {
    pa = Ar.current, He(Ua), He(Ar);
  }
  var Dt = lt(null), Bt = null;
  function La(e) {
    var t = e.alternate;
    Te(kt, kt.current & 1), Te(Dt, e), Bt === null && (t === null || Ua.current !== null || t.memoizedState !== null) && (Bt = e);
  }
  function Iu(e) {
    Te(kt, kt.current), Te(Dt, e), Bt === null && (Bt = e);
  }
  function $m(e) {
    e.tag === 22 ? (Te(kt, kt.current), Te(Dt, e), Bt === null && (Bt = e)) : Ba();
  }
  function Ba() {
    Te(kt, kt.current), Te(Dt, Dt.current);
  }
  function un(e) {
    He(Dt), Bt === e && (Bt = null), He(kt);
  }
  var kt = lt(0);
  function to(e, t) {
    Te(Dt, Dt.current), Te(kt, t);
  }
  function Vu(e) {
    He(kt), He(Dt), Bt === e && (Bt = null);
  }
  function Tr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || df(n) || mf(n)))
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
  var ma = 0, Me = null, Qe = null, mt = null, Nr = !1, ei = !1, xl = !1, Mr = 0, no = 0, ti = null, w0 = 0;
  function rt() {
    throw Error(s(321));
  }
  function Gu(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!sn(e[n], t[n])) return !1;
    return !0;
  }
  function Yu(e, t, n, l, r, u) {
    return ma = u, Me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ie.H = e === null || e.memoizedState === null ? bg : xg, xl = !1, u = n(l, r), xl = !1, ei && (u = Lm(
      t,
      n,
      l,
      r
    )), Um(e), u;
  }
  function Um(e) {
    ie.H = zr;
    var t = Qe !== null && Qe.next !== null;
    if (ma = 0, mt = Qe = Me = null, Nr = !1, no = 0, ti = null, t) throw Error(s(300));
    e === null || gt || (e = e.dependencies, e !== null && yr(e) && (gt = !0));
  }
  function Lm(e, t, n, l) {
    Me = e;
    var r = 0;
    do {
      if (ei && (ti = null), no = 0, ei = !1, 25 <= r) throw Error(s(301));
      if (r += 1, mt = Qe = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      ie.H = H0, u = t(n, l);
    } while (ei);
    return u;
  }
  function R0() {
    var e = ie.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? ao(t) : t, e = e.useState()[0], (Qe !== null ? Qe.memoizedState : null) !== e && (Me.flags |= 1024), t;
  }
  function Xu() {
    var e = Mr !== 0;
    return Mr = 0, e;
  }
  function Ku(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Qu(e) {
    if (Nr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Nr = !1;
    }
    ma = 0, mt = Qe = Me = null, ei = !1, no = Mr = 0, ti = null;
  }
  function Gt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return mt === null ? Me.memoizedState = mt = e : mt = mt.next = e, mt;
  }
  function ut() {
    if (Qe === null) {
      var e = Me.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Qe.next;
    var t = mt === null ? Me.memoizedState : mt.next;
    if (t !== null)
      mt = t, Qe = e;
    else {
      if (e === null)
        throw Me.alternate === null ? Error(s(467)) : Error(s(310));
      Qe = e, e = {
        memoizedState: Qe.memoizedState,
        baseState: Qe.baseState,
        baseQueue: Qe.baseQueue,
        queue: Qe.queue,
        next: null
      }, mt === null ? Me.memoizedState = mt = e : mt = mt.next = e;
    }
    return mt;
  }
  function Dr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ao(e) {
    var t = no;
    return no += 1, ti === null && (ti = []), e = Mm(ti, e, t), t = Me, (mt === null ? t.memoizedState : mt.next) === null && (t = t.alternate, ie.H = t === null || t.memoizedState === null ? bg : xg), e;
  }
  function kr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return ao(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === ce) return Mt(e);
    }
    throw Error(s(438, String(e)));
  }
  function Zu(e) {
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
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Dr(), Me.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = ye;
    return t.index++, n;
  }
  function ga(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Or(e) {
    var t = ut();
    return Fu(t, Qe, e);
  }
  function Fu(e, t, n) {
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
      var b = h = null, N = null, z = t, V = !1;
      do {
        var P = z.lane & -536870913;
        if (P !== z.lane ? (Re & P) === P : (ma & P) === P) {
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
            }), P === hl && (V = !0);
          else if ((ma & R) === R) {
            z = z.next, R === hl && (V = !0);
            continue;
          } else
            P = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, N === null ? (b = N = P, h = u) : N = N.next = P, Me.lanes |= R, Va |= R;
          P = z.action, xl && n(u, P), u = z.hasEagerState ? z.eagerState : n(u, P);
        } else
          R = {
            lane: P,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, N === null ? (b = N = R, h = u) : N = N.next = R, Me.lanes |= P, Va |= P;
        z = z.next;
      } while (z !== null && z !== t);
      if (N === null ? h = u : N.next = b, !sn(u, e.memoizedState) && (gt = !0, V && (n = Pl, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = h, e.baseQueue = N, l.lastRenderedState = u;
    }
    return r === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Pu(e) {
    var t = ut(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, r = n.pending, u = t.memoizedState;
    if (r !== null) {
      n.pending = null;
      var h = r = r.next;
      do
        u = e(u, h.action), h = h.next;
      while (h !== r);
      sn(u, t.memoizedState) || (gt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function Bm(e, t, n) {
    var l = Me, r = ut(), u = ke;
    if (u) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = t();
    var h = !sn(
      (Qe || r).memoizedState,
      n
    );
    if (h && (r.memoizedState = n, gt = !0), r = r.queue, ec(Im.bind(null, l, r, e), [
      e
    ]), e = r.getSnapshot !== t || h || mt !== null && (mt.memoizedState.tag & 1) !== 0, ni(
      e ? 9 : 8,
      { destroy: void 0 },
      qm.bind(null, l, r, n, t),
      null
    ), e) {
      if (l.flags |= 2048, Je === null) throw Error(s(349));
      u || (ma & 127) !== 0 || Hm(l, t, n);
    }
    return n;
  }
  function Hm(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Me.updateQueue, t === null ? (t = Dr(), Me.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function qm(e, t, n, l) {
    t.value = n, t.getSnapshot = l, Vm(t) && Gm(e);
  }
  function Im(e, t, n) {
    return n(function() {
      Vm(t) && Gm(e);
    });
  }
  function Vm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !sn(e, n);
    } catch {
      return !0;
    }
  }
  function Gm(e) {
    var t = ul(e, 2);
    t !== null && tn(t, e, 2);
  }
  function Ju(e) {
    var t = Gt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), xl) {
        vn(!0);
        try {
          n();
        } finally {
          vn(!1);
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
  function Ym(e, t, n, l) {
    return e.baseState = n, Fu(
      e,
      Qe,
      typeof l == "function" ? l : ga
    );
  }
  function j0(e, t, n, l, r) {
    if (jr(e)) throw Error(s(485));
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
      ie.T !== null ? n(!0) : u.isTransition = !1, l(u), n = t.pending, n === null ? (u.next = t.pending = u, Xm(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function Xm(e, t) {
    var n = t.action, l = t.payload, r = e.state;
    if (t.isTransition) {
      var u = ie.T, h = {};
      h.types = u !== null ? u.types : null, ie.T = h;
      try {
        var b = n(r, l), N = ie.S;
        N !== null && N(h, b), Km(e, t, b);
      } catch (z) {
        Wu(e, t, z);
      } finally {
        u !== null && h.types !== null && (u.types = h.types), ie.T = u;
      }
    } else
      try {
        u = n(r, l), Km(e, t, u);
      } catch (z) {
        Wu(e, t, z);
      }
  }
  function Km(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        Qm(e, t, l);
      },
      function(l) {
        return Wu(e, t, l);
      }
    ) : Qm(e, t, n);
  }
  function Qm(e, t, n) {
    t.status = "fulfilled", t.value = n, Zm(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Xm(e, n)));
  }
  function Wu(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, Zm(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function Zm(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Fm(e, t) {
    return t;
  }
  function Pm(e, t) {
    if (ke) {
      var n = Je.formState;
      if (n !== null) {
        e: {
          var l = Me;
          if (ke) {
            if (We) {
              t: {
                for (var r = We, u = En; r.nodeType !== 8; ) {
                  if (!u) {
                    r = null;
                    break t;
                  }
                  if (r = Cn(
                    r.nextSibling
                  ), r === null) {
                    r = null;
                    break t;
                  }
                }
                u = r.data, r = u === "F!" || u === "F" ? r : null;
              }
              if (r) {
                We = Cn(
                  r.nextSibling
                ), l = r.data === "F!";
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
    return n = Gt(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Fm,
      lastRenderedState: t
    }, n.queue = l, n = vg.bind(
      null,
      Me,
      l
    ), l.dispatch = n, l = Ju(!1), u = ic.bind(
      null,
      Me,
      !1,
      l.queue
    ), l = Gt(), r = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = r, n = j0.bind(
      null,
      Me,
      r,
      u,
      n
    ), r.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function Jm(e) {
    var t = ut();
    return Wm(t, Qe, e);
  }
  function Wm(e, t, n) {
    if (t = Fu(
      e,
      t,
      Fm
    )[0], e = Or(ga)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = ao(t);
      } catch (h) {
        throw h === Jl ? Sr : h;
      }
    else l = t;
    t = ut();
    var r = t.queue, u = r.dispatch;
    return n !== t.memoizedState && (Me.flags |= 2048, ni(
      9,
      { destroy: void 0 },
      z0.bind(null, r, n),
      null
    )), [l, u, e];
  }
  function z0(e, t) {
    e.action = t;
  }
  function eg(e) {
    var t = ut(), n = Qe;
    if (n !== null)
      return Wm(t, n, e);
    ut(), t = t.memoizedState, n = ut();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function ni(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = Me.updateQueue, t === null && (t = Dr(), Me.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function tg() {
    return ut().memoizedState;
  }
  function wr(e, t, n, l) {
    var r = Gt();
    Me.flags |= e, r.memoizedState = ni(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function Rr(e, t, n, l) {
    var r = ut();
    l = l === void 0 ? null : l;
    var u = r.memoizedState.inst;
    Qe !== null && l !== null && Gu(l, Qe.memoizedState.deps) ? r.memoizedState = ni(t, u, n, l) : (Me.flags |= e, r.memoizedState = ni(
      1 | t,
      u,
      n,
      l
    ));
  }
  function ng(e, t) {
    wr(8390656, 8, e, t);
  }
  function ec(e, t) {
    Rr(2048, 8, e, t);
  }
  function $0(e) {
    Me.flags |= 4;
    var t = Me.updateQueue;
    if (t === null)
      t = Dr(), Me.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function ag(e) {
    var t = ut().memoizedState;
    return $0({ ref: t, nextImpl: e }), function() {
      if ((qe & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function lg(e, t) {
    return Rr(4, 2, e, t);
  }
  function ig(e, t) {
    return Rr(4, 4, e, t);
  }
  function og(e, t) {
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
  function rg(e, t, n) {
    n = n != null ? n.concat([e]) : null, Rr(4, 4, og.bind(null, t, e), n);
  }
  function tc() {
  }
  function sg(e, t) {
    var n = ut();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && Gu(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function ug(e, t) {
    var n = ut();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && Gu(t, l[1]))
      return l[0];
    if (l = e(), xl) {
      vn(!0);
      try {
        e();
      } finally {
        vn(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function nc(e, t, n) {
    return n === void 0 || (ma & 1073741824) !== 0 && (Re & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = bh(), Me.lanes |= e, Va |= e, n);
  }
  function cg(e, t, n, l) {
    return sn(n, t) ? n : Ua.current !== null ? (e = nc(e, n, l), sn(e, t) || (gt = !0), e) : (ma & 106) === 0 || (ma & 1073741824) !== 0 && (Re & 261930) === 0 ? (gt = !0, e.memoizedState = n) : (e = bh(), Me.lanes |= e, Va |= e, t);
  }
  function fg(e, t, n, l, r) {
    var u = pe.p;
    pe.p = u !== 0 && 8 > u ? u : 8;
    var h = ie.T, b = {};
    b.types = h !== null ? h.types : null, ie.T = b, ic(e, !1, t, n);
    try {
      var N = r(), z = ie.S;
      if (z !== null && z(b, N), N !== null && typeof N == "object" && typeof N.then == "function") {
        var V = O0(
          N,
          l
        );
        lo(
          e,
          t,
          V,
          mn(e)
        );
      } else
        lo(
          e,
          t,
          l,
          mn(e)
        );
    } catch (P) {
      lo(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: P },
        mn()
      );
    } finally {
      pe.p = u, h !== null && b.types !== null && (h.types = b.types), ie.T = h;
    }
  }
  function U0() {
  }
  function ac(e, t, n, l) {
    if (e.tag !== 5) throw Error(s(476));
    var r = dg(e).queue;
    fg(
      e,
      r,
      t,
      Ce,
      n === null ? U0 : function() {
        return mg(e), n(l);
      }
    );
  }
  function dg(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Ce,
      baseState: Ce,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ga,
        lastRenderedState: Ce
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
  function mg(e) {
    var t = dg(e);
    t.next === null && (t = e.alternate.memoizedState), lo(
      e,
      t.next.queue,
      {},
      mn()
    );
  }
  function lc() {
    return Mt(Si);
  }
  function gg() {
    return ut().memoizedState;
  }
  function hg() {
    return ut().memoizedState;
  }
  function L0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = mn();
          e = za(n);
          var l = $a(t, e, n);
          l !== null && (tn(l, t, n), Ji(l, t, n)), t = { cache: wu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function B0(e, t, n) {
    var l = mn();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, jr(e) ? pg(t, n) : (n = _u(e, t, n, l), n !== null && (tn(n, e, l), yg(n, t, l)));
  }
  function vg(e, t, n) {
    var l = mn();
    lo(e, t, n, l);
  }
  function lo(e, t, n, l) {
    var r = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (jr(e)) pg(t, r);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var h = t.lastRenderedState, b = u(h, n);
          if (r.hasEagerState = !0, r.eagerState = b, sn(b, h))
            return fr(e, t, r, 0), Je === null && cr(), !1;
        } catch {
        } finally {
        }
      if (n = _u(e, t, r, l), n !== null)
        return tn(n, e, l), yg(n, t, l), !0;
    }
    return !1;
  }
  function ic(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: Zc(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, jr(e)) {
      if (t) throw Error(s(479));
    } else
      t = _u(
        e,
        n,
        l,
        2
      ), t !== null && tn(t, e, 2);
  }
  function jr(e) {
    var t = e.alternate;
    return e === Me || t !== null && t === Me;
  }
  function pg(e, t) {
    ei = Nr = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function yg(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, bd(e, n);
    }
  }
  var zr = {
    readContext: Mt,
    use: kr,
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
  }, bg = {
    readContext: Mt,
    use: kr,
    useCallback: function(e, t) {
      return Gt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Mt,
    useEffect: ng,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, wr(
        4194308,
        4,
        og.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return wr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      wr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Gt();
      t = t === void 0 ? null : t;
      var l = e();
      if (xl) {
        vn(!0);
        try {
          e();
        } finally {
          vn(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = Gt();
      if (n !== void 0) {
        var r = n(t);
        if (xl) {
          vn(!0);
          try {
            n(t);
          } finally {
            vn(!1);
          }
        }
      } else r = t;
      return l.memoizedState = l.baseState = r, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: r
      }, l.queue = e, e = e.dispatch = B0.bind(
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
      e = Ju(e);
      var t = e.queue, n = vg.bind(null, Me, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: tc,
    useDeferredValue: function(e, t) {
      var n = Gt();
      return nc(n, e, t);
    },
    useTransition: function() {
      var e = Ju(!1);
      return e = fg.bind(
        null,
        Me,
        e.queue,
        !0,
        !1
      ), Gt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = Me, r = Gt();
      if (ke) {
        if (n === void 0)
          throw Error(s(407));
        n = n();
      } else {
        if (n = t(), Je === null)
          throw Error(s(349));
        (Re & 127) !== 0 || Hm(l, t, n);
      }
      r.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return r.queue = u, ng(Im.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, ni(
        9,
        { destroy: void 0 },
        qm.bind(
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
      var e = Gt(), t = Je.identifierPrefix;
      if (ke) {
        var n = Vn, l = In;
        n = (l & ~(1 << 32 - It(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Mr++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = w0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: lc,
    useFormState: Pm,
    useActionState: Pm,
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
      return t.queue = n, t = ic.bind(
        null,
        Me,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Zu,
    useCacheRefresh: function() {
      return Gt().memoizedState = L0.bind(
        null,
        Me
      );
    },
    useEffectEvent: function(e) {
      var t = Gt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((qe & 2) !== 0)
          throw Error(s(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, xg = {
    readContext: Mt,
    use: kr,
    useCallback: sg,
    useContext: Mt,
    useEffect: ec,
    useImperativeHandle: rg,
    useInsertionEffect: lg,
    useLayoutEffect: ig,
    useMemo: ug,
    useReducer: Or,
    useRef: tg,
    useState: function() {
      return Or(ga);
    },
    useDebugValue: tc,
    useDeferredValue: function(e, t) {
      var n = ut();
      return cg(
        n,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Or(ga)[0], t = ut().memoizedState;
      return [
        typeof e == "boolean" ? e : ao(e),
        t
      ];
    },
    useSyncExternalStore: Bm,
    useId: gg,
    useHostTransitionStatus: lc,
    useFormState: Jm,
    useActionState: Jm,
    useOptimistic: function(e, t) {
      var n = ut();
      return Ym(n, Qe, e, t);
    },
    useMemoCache: Zu,
    useCacheRefresh: hg,
    useEffectEvent: ag
  }, H0 = {
    readContext: Mt,
    use: kr,
    useCallback: sg,
    useContext: Mt,
    useEffect: ec,
    useImperativeHandle: rg,
    useInsertionEffect: lg,
    useLayoutEffect: ig,
    useMemo: ug,
    useReducer: Pu,
    useRef: tg,
    useState: function() {
      return Pu(ga);
    },
    useDebugValue: tc,
    useDeferredValue: function(e, t) {
      var n = ut();
      return Qe === null ? nc(n, e, t) : cg(
        n,
        Qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Pu(ga)[0], t = ut().memoizedState;
      return [
        typeof e == "boolean" ? e : ao(e),
        t
      ];
    },
    useSyncExternalStore: Bm,
    useId: gg,
    useHostTransitionStatus: lc,
    useFormState: eg,
    useActionState: eg,
    useOptimistic: function(e, t) {
      var n = ut();
      return Qe !== null ? Ym(n, Qe, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Zu,
    useCacheRefresh: hg,
    useEffectEvent: ag
  };
  function oc(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : M({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var rc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = mn(), r = za(l);
      r.payload = t, n != null && (r.callback = n), t = $a(e, r, l), t !== null && (tn(t, e, l), Ji(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = mn(), r = za(l);
      r.tag = 1, r.payload = t, n != null && (r.callback = n), t = $a(e, r, l), t !== null && (tn(t, e, l), Ji(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = mn(), l = za(n);
      l.tag = 2, t != null && (l.callback = t), t = $a(e, l, n), t !== null && (tn(t, e, n), Ji(t, e, n));
    }
  };
  function Sg(e, t, n, l, r, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, h) : t.prototype && t.prototype.isPureReactComponent ? !Gi(n, l) || !Gi(r, u) : !0;
  }
  function Eg(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && rc.enqueueReplaceState(t, t.state, null);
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
  function _g(e) {
    ur(e);
  }
  function Cg(e) {
    console.error(e);
  }
  function Ag(e) {
    ur(e);
  }
  function $r(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Tg(e, t, n) {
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
  function sc(e, t, n) {
    return n = za(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      $r(e, t);
    }, n;
  }
  function Ng(e) {
    return e = za(e), e.tag = 3, e;
  }
  function Mg(e, t, n, l) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var u = l.value;
      e.payload = function() {
        return r(u);
      }, e.callback = function() {
        Tg(t, n, l);
      };
    }
    var h = n.stateNode;
    h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
      Tg(t, n, l), typeof r != "function" && (Ga === null ? Ga = /* @__PURE__ */ new Set([this]) : Ga.add(this));
      var b = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: b !== null ? b : ""
      });
    });
  }
  function q0(e, t, n, l, r) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && ml(
        t,
        n,
        r,
        !0
      ), n = Dt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Bt === null ? as() : n.alternate === null && st === 0 && (st = 3), n.flags &= -257, n.flags |= 65536, n.lanes = r, l === Er ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Xc(e, l, r)), !1;
          case 22:
            return n.flags |= 65536, l === Er ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), Xc(e, l, r)), !1;
        }
        throw Error(s(435, n.tag));
      }
      return Xc(e, l, r), as(), !1;
    }
    if (ke)
      return t = Dt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = r, l !== Mu && (e = Error(s(422), { cause: l }), Ki(bn(e, n)))) : (l !== Mu && (t = Error(s(423), {
        cause: l
      }), Ki(
        bn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, r &= -r, e.lanes |= r, l = bn(l, n), r = sc(
        e.stateNode,
        l,
        r
      ), Lu(e, r), st !== 4 && (st = 2)), !1;
    var u = Error(s(520), { cause: l });
    if (u = bn(u, n), mo === null ? mo = [u] : mo.push(u), st !== 4 && (st = 2), t === null) return !0;
    l = bn(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = r & -r, n.lanes |= e, e = sc(n.stateNode, l, e), Lu(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ga === null || !Ga.has(u))))
            return n.flags |= 65536, r &= -r, n.lanes |= r, r = Ng(r), Mg(
              r,
              e,
              n,
              l
            ), Lu(n, r), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var uc = Error(s(461)), gt = !1;
  function yt(e, t, n, l) {
    t.child = e === null ? wm(t, null, n, l) : bl(
      t,
      e.child,
      n,
      l
    );
  }
  function Dg(e, t, n, l, r) {
    n = n.render;
    var u = t.ref;
    if ("ref" in l) {
      var h = {};
      for (var b in l)
        b !== "ref" && (h[b] = l[b]);
    } else h = l;
    return gl(t), l = Yu(
      e,
      t,
      n,
      h,
      u,
      r
    ), b = Xu(), e !== null && !gt ? (Ku(e, t, r), ha(e, t, r)) : (ke && b && hr(t), t.flags |= 1, yt(e, t, l, r), t.child);
  }
  function kg(e, t, n, l, r) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Cu(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, Og(
        e,
        t,
        u,
        l,
        r
      )) : (e = mr(
        n.type,
        null,
        l,
        t,
        t.mode,
        r
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !pc(e, r)) {
      var h = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Gi, n(h, l) && e.ref === t.ref)
        return ha(e, t, r);
    }
    return t.flags |= 1, e = ua(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Og(e, t, n, l, r) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Gi(u, l) && e.ref === t.ref)
        if (gt = !1, t.pendingProps = l = u, pc(e, r))
          (e.flags & 131072) !== 0 && (gt = !0);
        else
          return t.lanes = e.lanes, ha(e, t, r);
    }
    return cc(
      e,
      t,
      n,
      l,
      r
    );
  }
  function wg(e, t, n, l) {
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
        return Rg(
          e,
          t,
          u,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && xr(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? zm(t, u) : Hu(), $m(t);
      else
        return l = t.lanes = 536870912, Rg(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          l
        );
    } else
      u !== null ? (xr(t, u.cachePool), zm(t, u), Ba(), t.memoizedState = null) : (e !== null && xr(t, null), Hu(), Ba());
    return yt(e, t, r, n), t.child;
  }
  function io(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Rg(e, t, n, l, r) {
    var u = ju();
    return u = u === null ? null : { parent: dt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && xr(t, null), Hu(), $m(t), e !== null && ml(e, t, l, !0), t.childLanes = r, null;
  }
  function Ur(e, t) {
    return t = Lr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function jg(e, t, n) {
    return bl(t, e.child, null, n), e = Ur(t, t.pendingProps), e.flags |= 2, un(t), t.memoizedState = null, e;
  }
  function I0(e, t, n) {
    var l = t.pendingProps, r = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ke) {
        if (l.mode === "hidden")
          return e = Ur(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, io(null, e);
        if (Iu(t), (e = We) ? (e = ov(
          e,
          En
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: In, overflow: Vn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = pm(e), n.return = t, t.child = n, Et = t, We = null)) : e = null, e === null) throw Oa(t);
        return t.lanes = 536870912, null;
      }
      return Ur(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var h = u.dehydrated;
      if (Iu(t), r)
        if (t.flags & 256)
          t.flags &= -257, t = jg(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (gt || ml(e, t, n, !1), r = (n & e.childLanes) !== 0, gt || r) {
        if (Ua.current === null) {
          if (l = Je, l !== null && (h = xd(l, n), h !== 0 && h !== u.retryLane))
            throw u.retryLane = h, ul(e, h), tn(l, e, h), uc;
          as();
        }
        t = jg(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, We = Cn(h.nextSibling), Et = t, ke = !0, ka = null, En = !1, e !== null && xm(t, e), t = Ur(t, l), t.flags |= 134221824;
      return t;
    }
    return e = ua(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ai(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(s(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function cc(e, t, n, l, r) {
    return gl(t), n = Yu(
      e,
      t,
      n,
      l,
      void 0,
      r
    ), l = Xu(), e !== null && !gt ? (Ku(e, t, r), ha(e, t, r)) : (ke && l && hr(t), t.flags |= 1, yt(e, t, n, r), t.child);
  }
  function zg(e, t, n, l, r, u) {
    return gl(t), t.updateQueue = null, n = Lm(
      t,
      l,
      n,
      r
    ), Um(e), l = Xu(), e !== null && !gt ? (Ku(e, t, u), ha(e, t, u)) : (ke && l && hr(t), t.flags |= 1, yt(e, t, n, u), t.child);
  }
  function $g(e, t, n, l, r) {
    if (gl(t), t.stateNode === null) {
      var u = Kl, h = n.contextType;
      typeof h == "object" && h !== null && (u = Mt(h)), u = new n(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = rc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, $u(t), h = n.contextType, u.context = typeof h == "object" && h !== null ? Mt(h) : Kl, u.state = t.memoizedState, h = n.getDerivedStateFromProps, typeof h == "function" && (oc(
        t,
        n,
        h,
        l
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (h = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), h !== u.state && rc.enqueueReplaceState(u, u.state, null), eo(t, l, u, r), Wi(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var b = t.memoizedProps, N = Sl(n, b);
      u.props = N;
      var z = u.context, V = n.contextType;
      h = Kl, typeof V == "object" && V !== null && (h = Mt(V));
      var P = n.getDerivedStateFromProps;
      V = typeof P == "function" || typeof u.getSnapshotBeforeUpdate == "function", b = t.pendingProps !== b, V || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (b || z !== h) && Eg(
        t,
        u,
        l,
        h
      ), ja = !1;
      var R = t.memoizedState;
      u.state = R, eo(t, l, u, r), Wi(), z = t.memoizedState, b || R !== z || ja ? (typeof P == "function" && (oc(
        t,
        n,
        P,
        l
      ), z = t.memoizedState), (N = ja || Sg(
        t,
        n,
        N,
        l,
        R,
        z,
        h
      )) ? (V || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = z), u.props = l, u.state = z, u.context = h, l = N) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, Uu(e, t), h = t.memoizedProps, V = Sl(n, h), u.props = V, P = t.pendingProps, R = u.context, z = n.contextType, N = Kl, typeof z == "object" && z !== null && (N = Mt(z)), b = n.getDerivedStateFromProps, (z = typeof b == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== P || R !== N) && Eg(
        t,
        u,
        l,
        N
      ), ja = !1, R = t.memoizedState, u.state = R, eo(t, l, u, r), Wi();
      var H = t.memoizedState;
      h !== P || R !== H || ja || e !== null && e.dependencies !== null && yr(e.dependencies) ? (typeof b == "function" && (oc(
        t,
        n,
        b,
        l
      ), H = t.memoizedState), (V = ja || Sg(
        t,
        n,
        V,
        l,
        R,
        H,
        N
      ) || e !== null && e.dependencies !== null && yr(e.dependencies)) ? (z || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, H, N), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        H,
        N
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = H), u.props = l, u.state = H, u.context = N, l = V) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, ai(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = bl(
      t,
      e.child,
      null,
      r
    ), t.child = bl(
      t,
      null,
      n,
      r
    )) : yt(e, t, n, r), t.memoizedState = u.state, e = t.child) : e = ha(
      e,
      t,
      r
    ), e;
  }
  function Ug(e, t, n, l) {
    return fl(), t.flags |= 256, yt(e, t, n, l), t.child;
  }
  var fc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function dc(e) {
    return { baseLanes: e, cachePool: Tm() };
  }
  function mc(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= dn), e;
  }
  function Lg(e, t, n) {
    var l = t.pendingProps, r = !1, u = (t.flags & 128) !== 0, h;
    if ((h = u) || (h = e !== null && e.memoizedState === null ? !1 : (kt.current & 2) !== 0), h && (r = !0, t.flags &= -129), h = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ke) {
        if (r ? La(t) : Ba(), (e = We) ? (e = ov(
          e,
          En
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: In, overflow: Vn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = pm(e), n.return = t, t.child = n, Et = t, We = null)) : e = null, e === null) throw Oa(t);
        return mf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, r ? (Ba(), r = t.mode, u = Lr(
        { mode: "hidden", children: u },
        r
      ), l = cl(
        l,
        r,
        n,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = dc(n), l.childLanes = mc(
        e,
        h,
        n
      ), t.memoizedState = fc, io(null, l)) : (La(t), gc(t, u));
    }
    var b = e.memoizedState;
    if (b !== null) {
      var N = b.dehydrated;
      if (N !== null)
        return V0(
          e,
          t,
          u,
          h,
          l,
          N,
          b,
          n
        );
    }
    return r ? (Ba(), r = l.fallback, u = t.mode, b = e.child, N = b.sibling, l = ua(b, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = b.subtreeFlags & 1206910976, N !== null ? r = ua(N, r) : (r = cl(
      r,
      u,
      n,
      null
    ), r.flags |= 2), r.return = t, l.return = t, l.sibling = r, t.child = l, io(null, l), l = t.child, r = e.child.memoizedState, r === null ? r = dc(n) : (u = r.cachePool, u !== null ? (b = dt._currentValue, u = u.parent !== b ? { parent: b, pool: b } : u) : u = Tm(), r = {
      baseLanes: r.baseLanes | n,
      cachePool: u
    }), l.memoizedState = r, l.childLanes = mc(
      e,
      h,
      n
    ), t.memoizedState = fc, io(e.child, l)) : (La(t), n = e.child, e = n.sibling, n = ua(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (h = t.deletions, h === null ? (t.deletions = [e], t.flags |= 16) : h.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function gc(e, t) {
    return t = Lr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Lr(e, t) {
    return e = Pt(22, e, null, t), e.lanes = 0, e;
  }
  function Br(e, t, n) {
    return bl(t, e.child, null, n), e = gc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function V0(e, t, n, l, r, u, h, b) {
    if (n)
      return t.flags & 256 ? (La(t), t.flags &= -257, Br(
        e,
        t,
        b
      )) : t.memoizedState !== null ? (Ba(), t.child = e.child, t.flags |= 128, null) : (Ba(), u = r.fallback, h = t.mode, r = Lr(
        { mode: "visible", children: r.children },
        h
      ), u = cl(
        u,
        h,
        b,
        null
      ), u.flags |= 2, r.return = t, u.return = t, r.sibling = u, t.child = r, bl(t, e.child, null, b), r = t.child, r.memoizedState = dc(b), r.childLanes = mc(
        e,
        l,
        b
      ), t.memoizedState = fc, io(null, r));
    if (La(t), mf(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var N = l.dgst;
      return l = N, l !== "" && (r = Error(s(419)), r.stack = "", r.digest = l, Ki({ value: r, source: null, stack: null })), Br(
        e,
        t,
        b
      );
    }
    if (gt || ml(e, t, b, !1), l = (b & e.childLanes) !== 0, gt || l) {
      if (Ua.current !== null)
        return Br(
          e,
          t,
          b
        );
      if (l = Je, l !== null && (r = xd(
        l,
        b
      ), r !== 0 && r !== h.retryLane))
        throw h.retryLane = r, ul(e, r), tn(l, e, r), uc;
      return df(u) || as(), Br(
        e,
        t,
        b
      );
    }
    return df(u) ? (t.flags |= 192, t.child = e.child, null) : (e = h.treeContext, We = Cn(u.nextSibling), Et = t, ke = !0, ka = null, En = !1, e !== null && xm(t, e), t = gc(
      t,
      r.children
    ), t.flags |= 134221824, t);
  }
  function Bg(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), pr(e.return, t, n);
  }
  function Hg(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Tr(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Hr(e, t, n, l, r, u) {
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
  function hc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function vc(e, t, n) {
    var l = t.pendingProps, r = l.revealOrder, u = l.tail;
    l = l.children;
    var h = kt.current;
    if (t.flags & 128)
      return to(t, h), null;
    var b = (h & 2) !== 0;
    if (b ? (h = h & 1 | 2, t.flags |= 128) : h &= 1, to(t, h), r === "backwards" && e !== null ? (hc(e), yt(e, t, l, n), hc(e)) : yt(e, t, l, n), l = ke ? Xi : 0, !b && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Bg(e, n, t);
        else if (e.tag === 19)
          Bg(e, n, t);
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
        n = Hg(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null, hc(t)), Hr(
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
          if (e = r.alternate, e !== null && Tr(e) === null) {
            t.child = r;
            break;
          }
          e = r.sibling, r.sibling = n, n = r, r = e;
        }
        Hr(
          t,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "together":
        Hr(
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
        n = Hg(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null), Hr(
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
  function qg(e, t, n) {
    var l = t.pendingProps;
    return wa(t, t.type, l.value), yt(e, t, l.children, n), t.child;
  }
  function ha(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Va |= t.lanes, (n & t.childLanes) === 0)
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
  function pc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && yr(e)));
  }
  function G0(e, t, n) {
    switch (t.tag) {
      case 3:
        Ln(t, t.stateNode.containerInfo), wa(t, dt, e.memoizedState.cache), fl();
        break;
      case 27:
      case 5:
        Aa(t);
        break;
      case 4:
        Ln(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Iu(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return La(t), t.flags |= 128, null;
          l = ml(
            e,
            t,
            n,
            !1
          );
          var r = t.child.childLanes;
          return l || (n & r) !== 0 ? Lg(e, t, n) : (La(t), e = ha(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        La(t);
        break;
      case 19:
        if (t.flags & 128)
          return vc(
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
            return vc(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (r = t.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), to(t, kt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, wg(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        wa(t, dt, e.memoizedState.cache);
    }
    return ha(e, t, n);
  }
  function Ig(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        gt = !0;
      else {
        if (!pc(e, n) && (t.flags & 128) === 0)
          return gt = !1, G0(
            e,
            t,
            n
          );
        gt = (e.flags & 131072) !== 0;
      }
    else
      gt = !1, ke && (t.flags & 1048576) !== 0 && bm(t, Xi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = pl(t.elementType), t.type = e, typeof e == "function")
            Cu(e) ? (l = Sl(e, l), t.tag = 1, t = $g(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = cc(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var r = e.$$typeof;
              if (r === Z) {
                t.tag = 11, t = Dg(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (r === ue) {
                t.tag = 14, t = kg(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (r === ce) {
                t.tag = 10, t.type = e, t = qg(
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
        return cc(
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
        ), $g(
          e,
          t,
          l,
          r,
          n
        );
      case 3:
        e: {
          if (Ln(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(s(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          r = u.element, Uu(e, t), eo(t, l, null, n);
          var h = t.memoizedState;
          if (l = h.cache, wa(t, dt, l), l !== u.cache && Ou(
            t,
            [dt],
            n,
            !0
          ), Wi(), l = h.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: h.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Ug(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== r) {
              r = bn(
                Error(s(424)),
                t
              ), Ki(r), t = Ug(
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
              for (We = Cn(e.firstChild), Et = t, ke = !0, ka = null, En = !0, n = wm(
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
            yt(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ai(e, t), e === null ? (n = mv(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : ke || (t.stateNode = Xh(
          t.type,
          t.pendingProps,
          Ut.current,
          t
        )) : t.memoizedState = mv(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Aa(t), e === null && ke && (l = t.stateNode = uv(
          t.type,
          t.pendingProps,
          Ut.current
        ), Et = t, En = !0, r = We, Ka(t.type) ? (gf = r, We = Cn(l.firstChild)) : We = r), yt(
          e,
          t,
          t.pendingProps.children,
          n
        ), ai(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ke && ((r = l = We) && (l = Lb(
          l,
          t.type,
          t.pendingProps,
          En
        ), l !== null ? (t.stateNode = l, Et = t, We = Cn(l.firstChild), En = !1, r = !0) : r = !1), r || Oa(t)), Aa(t), r = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, l = u.children, lf(r, u) ? l = null : h !== null && lf(r, h) && (t.flags |= 32), t.memoizedState !== null && (r = Yu(
          e,
          t,
          R0,
          null,
          null,
          n
        ), Si._currentValue = r), ai(e, t), yt(e, t, l, n), t.child;
      case 6:
        return e === null && ke && ((e = n = We) && (n = Bb(
          n,
          t.pendingProps,
          En
        ), n !== null ? (t.stateNode = n, Et = t, We = null, e = !0) : e = !1), e || Oa(t)), null;
      case 13:
        return Lg(e, t, n);
      case 4:
        return Ln(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = bl(
          t,
          null,
          l,
          n
        ) : yt(e, t, l, n), t.child;
      case 11:
        return Dg(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return l = t.pendingProps, ai(e, t), yt(e, t, l, n), t.child;
      case 8:
        return yt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return yt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return qg(e, t, n);
      case 9:
        return r = t.type._context, l = t.pendingProps.children, gl(t), r = Mt(r), l = l(r), t.flags |= 1, yt(e, t, l, n), t.child;
      case 14:
        return kg(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Og(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return vc(e, t, n);
      case 31:
        return I0(e, t, n);
      case 22:
        return wg(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return gl(t), l = Mt(dt), e === null ? (r = ju(), r === null && (r = Je, u = wu(), r.pooledCache = u, u.refCount++, u !== null && (r.pooledCacheLanes |= n), r = u), t.memoizedState = { parent: l, cache: r }, $u(t), wa(t, dt, r)) : ((e.lanes & n) !== 0 && (Uu(e, t), eo(t, null, null, n), Wi()), r = e.memoizedState, u = t.memoizedState, r.parent !== l ? (r = { parent: l, cache: l }, t.memoizedState = r, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r), wa(t, dt, l)) : (l = u.cache, wa(t, dt, l), l !== r.cache && Ou(
          t,
          [dt],
          n,
          !0
        ))), yt(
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ke && hr(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : ai(e, t), yt(e, t, l.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function va(e) {
    e.flags |= 4;
  }
  function yc(e, t, n, l, r) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? pv(t, l) : pv(t, l) && (l.src !== n.src || l.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (r & 335544128) === r)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (_h()) e.flags |= 8192;
        else
          throw yl = Er, zu;
    } else e.flags &= -16777217;
  }
  function Vg(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !yv(t))
      if (_h()) e.flags |= 8192;
      else
        throw yl = Er, zu;
  }
  function qr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? pd() : 536870912, e.lanes |= t, si |= t);
  }
  function oo(e, t) {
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
  function et(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, l = 0;
    if (t)
      for (var r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags & 1206910976, l |= r.flags & 1206910976, r.return = e, r = r.sibling;
    else
      for (r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags, l |= r.flags, r.return = e, r = r.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function Y0(e, t, n) {
    var l = t.pendingProps;
    switch (Nu(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return et(t), null;
      case 1:
        return et(t), null;
      case 3:
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), da(dt), Nn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Fl(t) ? va(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Du())), et(t), null;
      case 26:
        var r = t.type, u = t.memoizedState;
        return e === null ? (va(t), u !== null ? (et(t), Vg(t, u)) : (et(t), yc(
          t,
          r,
          null,
          l,
          n
        ))) : u ? u !== e.memoizedState ? (va(t), et(t), Vg(t, u)) : (et(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && va(t), et(t), yc(
          t,
          r,
          e,
          l,
          n
        )), null;
      case 27:
        if (_e(t), n = Ut.current, r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && va(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return et(t), t.subtreeFlags &= -33554433, null;
          }
          e = pt.current, Fl(t) ? Sm(t) : (e = uv(r, l, n), t.stateNode = e, va(t));
        }
        return et(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (_e(t), r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && va(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return et(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = pt.current, Fl(t))
            Sm(t);
          else {
            var h = yo(
              Ut.current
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
            u[Nt] = t, u[Ft] = l;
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
            l && va(t);
          }
        }
        return et(t), t.subtreeFlags &= -33554433, yc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && va(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(s(166));
          if (e = Ut.current, Fl(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, r = Et, r !== null)
              switch (r.tag) {
                case 27:
                case 5:
                  l = r.memoizedProps;
              }
            e[Nt] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || Ih(e.nodeValue, n)), e || Oa(t, !0);
          } else
            e = yo(e).createTextNode(
              l
            ), e[Nt] = t, t.stateNode = e;
        }
        return et(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Fl(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[Nt] = t;
            } else
              fl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            et(t), e = !1;
          } else
            n = Du(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (un(t), t) : (un(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return et(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (r = Fl(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!r) throw Error(s(318));
              if (r = t.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(s(317));
              r[Nt] = t;
            } else
              fl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            et(t), r = !1;
          } else
            r = Du(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), r = !0;
          if (!r)
            return t.flags & 256 ? (un(t), t) : (un(t), null);
        }
        return un(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, r = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (r = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== r && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), qr(t, t.updateQueue), et(t), null);
      case 4:
        return Nn(), e === null && Wc(t.stateNode.containerInfo), t.flags |= 67108864, et(t), null;
      case 10:
        return da(t.type), et(t), null;
      case 19:
        if (Vu(t), l = t.memoizedState, l === null) return et(t), null;
        if (r = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (r) oo(l, !1);
          else {
            if (st !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Tr(e), u !== null) {
                  for (t.flags |= 128, oo(l, !1), e = u.updateQueue, t.updateQueue = e, qr(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    vm(n, e), n = n.sibling;
                  return to(
                    t,
                    kt.current & 1 | 2
                  ), ke && ca(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Y() > Wr && (t.flags |= 128, r = !0, oo(l, !1), t.lanes = 4194304);
          }
        else {
          if (!r)
            if (e = Tr(u), e !== null) {
              if (t.flags |= 128, r = !0, e = e.updateQueue, t.updateQueue = e, qr(t, e), oo(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !ke)
                return et(t), null;
            } else
              2 * Y() - l.renderingStartTime > Wr && n !== 536870912 && (t.flags |= 128, r = !0, oo(l, !1), t.lanes = 4194304);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Y(), e.sibling = null, u = kt.current, u = r ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !n || ke ? to(t, u) : (n = u, Te(Dt, t), Te(kt, n), Bt === null && (Bt = t)), ke && ca(t, l.treeForkCount), e;
        }
        return et(t), null;
      case 22:
      case 23:
        return un(t), qu(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (et(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : et(t), n = t.updateQueue, n !== null && qr(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && He(vl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), da(dt), et(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, et(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function X0(e, t) {
    switch (Nu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return da(dt), Nn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return _e(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (un(t), t.alternate === null)
            throw Error(s(340));
          fl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (un(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          fl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Vu(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Nn(), null;
      case 10:
        return da(t.type), null;
      case 22:
      case 23:
        return un(t), qu(), e !== null && He(vl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return da(dt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Gg(e, t) {
    switch (Nu(t), t.tag) {
      case 3:
        da(dt), Nn();
        break;
      case 26:
      case 27:
      case 5:
        _e(t);
        break;
      case 4:
        Nn();
        break;
      case 31:
        t.memoizedState !== null && un(t);
        break;
      case 13:
        un(t);
        break;
      case 19:
        Vu(t);
        break;
      case 10:
        da(t.type);
        break;
      case 22:
      case 23:
        un(t), qu(), e !== null && He(vl);
        break;
      case 24:
        da(dt);
    }
  }
  function ro(e, t) {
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
    } catch (b) {
      Ye(t, t.return, b);
    }
  }
  function Ha(e, t, n) {
    try {
      var l = t.updateQueue, r = l !== null ? l.lastEffect : null;
      if (r !== null) {
        var u = r.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var h = l.inst, b = h.destroy;
            if (b !== void 0) {
              h.destroy = void 0, r = t;
              var N = n, z = b;
              try {
                z();
              } catch (V) {
                Ye(
                  r,
                  N,
                  V
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (V) {
      Ye(t, t.return, V);
    }
  }
  function Yg(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        jm(t, n);
      } catch (l) {
        Ye(e, e.return, l);
      }
    }
  }
  function Xg(e, t, n) {
    n.props = Sl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      Ye(e, t, l);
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
            var r = e.stateNode, u = ra(e.memoizedProps, r);
            (r.ref === null || r.ref.name !== u) && (r.ref = Wh(u)), l = r.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var h = new gn(e);
              y(
                e.child,
                !1,
                $b,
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
    } catch (b) {
      Ye(e, t, b);
    }
  }
  function Ot(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (r) {
          Ye(e, t, r);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Ye(e, t, r);
        }
      else n.current = null;
  }
  function Ir(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        iv(
          e.stateNode,
          t[n]
        );
  }
  function Kg(e) {
    for (var t = e.return; t !== null && (xc(t) && iv(e.stateNode, t.stateNode), !bc(t)); )
      t = t.return;
  }
  function so(e) {
    for (var t = e.return; t !== null && (xc(t) && Ub(e.stateNode, t.stateNode), !bc(t)); )
      t = t.return;
  }
  function bc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function xc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Sc(e) {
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
      Ye(e, e.return, r);
    }
  }
  function Ec(e, t, n) {
    try {
      var l = e.stateNode;
      yb(l, e.type, n, t), l[Ft] = t;
    } catch (r) {
      Ye(e, e.return, r);
    }
  }
  function Qg(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ka(e.type) || e.tag === 4;
  }
  function _c(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Qg(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ka(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Cc(e, t, n, l) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(r, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(r), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = qn)), Ir(e, l), Le = !0;
    else if (r !== 4 && (r === 27 && (Ir(e, l), l = null, Ka(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Cc(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        Cc(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function Vr(e, t, n, l) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? n.insertBefore(r, t) : n.appendChild(r), Ir(e, l), Le = !0;
    else if (r !== 4 && (r === 27 && (Ir(e, l), l = null, Ka(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Vr(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        Vr(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function Zg(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, r = t.attributes; r.length; )
        t.removeAttributeNode(r[0]);
      wt(t, l, n), t[Nt] = e, t[Ft] = n;
    } catch (u) {
      Ye(e, e.return, u);
    }
  }
  var Gr = !1, cn = null;
  function Fg(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Gr = !0);
  }
  var Yn = null;
  function Pg() {
    var e = Yn;
    return Yn = null, e;
  }
  var Jt = 0;
  function li(e, t, n, l, r) {
    return Jt = 0, Jg(
      e.child,
      t,
      n,
      l,
      r
    );
  }
  function Jg(e, t, n, l, r) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var h = e.stateNode;
        if (l !== null) {
          var b = sf(h);
          l.push(b), b.view && (u = !0);
        } else
          u || sf(h).view && (u = !0);
        Gr = !0, Ph(
          h,
          Jt === 0 ? t : t + "_" + Jt,
          n
        ), Jt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && r || Jg(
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
      e.tag === 5 ? Jh(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Xn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Yr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Yr(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(s(544));
          var n = t.name;
          t = sa(t.default, t.share), t !== "none" && (li(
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
  function Ac(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, l = e.memoizedProps, r = ra(l, n), u = sa(
        l.default,
        n.paired ? l.share : l.enter
      );
      u !== "none" ? li(e, r, u, null, !1) ? (Yr(e), n.paired || t || di(e, l.onEnter)) : Xn(e.child, !1) : Yr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ac(e, t), e = e.sibling;
    else Yr(e);
  }
  function Tc(e) {
    if (cn !== null && cn.size !== 0) {
      var t = cn;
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
                  if (u !== "none" && (li(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, r.paired = u, u.paired = r, di(e, n.onShare)) : Xn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            Tc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Nc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = ra(t, e.stateNode), l = cn !== null ? cn.get(n) : void 0, r = sa(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      r !== "none" && (li(e, n, r, null, !1) ? l !== void 0 ? (r = e.stateNode, l.paired = r, r.paired = l, cn.delete(n), di(e, t.onShare)) : di(e, t.onExit) : Xn(e.child, !1)), cn !== null && Tc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Nc(e), e = e.sibling;
    else
      cn !== null && Tc(e);
  }
  function Wg(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = ra(t, e.stateNode);
        t = sa(t.default, t.update), e.flags &= -5, t !== "none" && li(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Wg(e);
      e = e.sibling;
    }
  }
  function Mc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Xn(e.child, !1));
          }
          Mc(e);
        }
        e = e.sibling;
      }
  }
  function Xr(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Xn(e.child, !1), Mc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Xr(e), e = e.sibling;
    else Mc(e);
  }
  function eh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Xn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && eh(e), e = e.sibling;
  }
  function Dc(e, t, n, l, r, u, h) {
    for (var b = !1; t !== null; ) {
      if (t.tag === 5) {
        var N = t.stateNode;
        if (u !== null && Jt < u.length) {
          var z = u[Jt], V = sf(N);
          (z.view || V.view) && (b = !0);
          var P;
          if (P = (e.flags & 4) === 0)
            if (V.clip) P = !0;
            else {
              P = z.rect;
              var R = V.rect;
              P = P.y !== R.y || P.x !== R.x || P.height !== R.height || P.width !== R.width;
            }
          P && (e.flags |= 4), V.abs ? V = !z.abs : (z = z.rect, V = V.rect, V = z.height !== V.height || z.width !== V.width), V && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Ph(
          N,
          Jt === 0 ? n : n + "_" + Jt,
          r
        ), b && (e.flags & 4) !== 0 || (Yn === null && (Yn = []), Yn.push(
          N,
          Jt === 0 ? l : l + "_" + Jt,
          t.memoizedProps
        )), Jt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && h ? e.flags |= t.flags & 32 : Dc(
        e,
        t.child,
        n,
        l,
        r,
        u,
        h
      ) && (b = !0));
      t = t.sibling;
    }
    return b;
  }
  function th(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, l = e.stateNode, r = ra(n, l), u = sa(n.default, n.update), h;
        h = e.memoizedState, e.memoizedState = null, l = e;
        var b = e.child;
        Jt = 0, r = Dc(
          l,
          b,
          r,
          r,
          u,
          h,
          !1
        ), (e.flags & 4) !== 0 && r && di(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && th(e);
      e = e.sibling;
    }
  }
  var _t = !1, Ve = !1, Kn = !1, kc = !1, nh = typeof WeakSet == "function" ? WeakSet : Set, Ct = null, Qn = !1, uo = !1, Kr = !1, Oc = !1;
  function K0(e, t, n) {
    if (e = e.containerInfo, nf = Ei, e = om(e), pu(e)) {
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
            var b = 0, N = -1, z = -1, V = 0, P = 0, R = e, H = null;
            t: for (; ; ) {
              for (var se; R !== l || u !== 0 && R.nodeType !== 3 || (N = b + u), R !== h || r !== 0 && R.nodeType !== 3 || (z = b + r), R.nodeType === 3 && (b += R.nodeValue.length), (se = R.firstChild) !== null; )
                H = R, R = se;
              for (; ; ) {
                if (R === e) break t;
                if (H === l && ++V === u && (N = b), H === h && ++P === r && (z = b), (se = R.nextSibling) !== null) break;
                R = H, H = R.parentNode;
              }
              R = se;
            }
            l = N === -1 || z === -1 ? null : { start: N, end: z };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (af = { focusedElem: e, selectionRange: l }, Ei = !1, n = (n & 335544064) === n, Ct = t, t = n ? 9270 : 1024; Ct !== null; ) {
      if (e = Ct, n && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          n && Nc(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Fg(e), Qr(n);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && n && Nc(l), Qr(n);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            n && Fg(e), Qr(n);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, Ct = l) : (n && Wg(e), Qr(n));
      }
    }
    cn = null;
  }
  function Qr(e) {
    for (; Ct !== null; ) {
      var t = Ct, n = e, l = t.alternate, r = t.flags;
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
            } catch (b) {
              Ye(t, t.return, b);
            }
          }
          break;
        case 3:
          if ((r & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, n = l.nodeType, n === 9)
              ff(l);
            else if (n === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ff(l);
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
          ), r = t.memoizedProps, r = sa(r.default, r.update), r !== "none" && li(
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
        l.return = t.return, Ct = l;
        break;
      }
      Ct = t.return;
    }
  }
  function ah(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Zn(e, n), l & 4 && ro(5, n);
        break;
      case 1:
        if (Zn(e, n), l & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (h) {
              Ye(n, n.return, h);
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
              Ye(
                n,
                n.return,
                h
              );
            }
          }
        l & 64 && Yg(n), l & 512 && Gn(n, n.return);
        break;
      case 3:
        if (Zn(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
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
            jm(e, t);
          } catch (h) {
            Ye(n, n.return, h);
          }
        }
        break;
      case 27:
        t === null && l & 4 && Zg(n);
      case 26:
      case 5:
        Zn(e, n), t === null && l & 4 && Sc(n), l & 512 && Gn(n, n.return);
        break;
      case 12:
        Zn(e, n);
        break;
      case 31:
        Zn(e, n), l & 4 && rh(e, n);
        break;
      case 13:
        Zn(e, n), l & 4 && sh(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = ib.bind(
          null,
          n
        ), Hb(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || _t, !l) {
          var u = t !== null && t.memoizedState !== null || Ve;
          t = _t, r = Ve, _t = l, (Ve = u) && !r ? (l = 2, (n.subtreeFlags & 8772) !== 0 && (l |= 1), On(
            e,
            n,
            l
          )) : Zn(e, n), _t = t, Ve = r;
        }
        break;
      case 30:
        Zn(e, n), l & 512 && Gn(n, n.return);
        break;
      case 7:
        l & 512 && Gn(n, n.return);
      default:
        Zn(e, n);
    }
  }
  function wc(e, t) {
    for (e = e.child; e !== null; )
      lh(e, t), e = e.sibling;
  }
  function lh(e, t) {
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
          Ye(e, e.return, N);
        }
        Rc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Le = !0;
        } catch (N) {
          Ye(e, e.return, N);
        }
        break;
      case 18:
        try {
          var b = e.stateNode;
          t ? Fh(b, !0) : Fh(e.stateNode, !1);
        } catch (N) {
          Ye(e, e.return, N);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && wc(e, t);
        break;
      default:
        wc(e, t);
    }
  }
  function Rc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, l = t;
          switch (n.tag) {
            case 4:
              lh(n, l);
              break e;
            case 22:
              n.memoizedState === null && Rc(n, l);
              break e;
            default:
              Rc(n, l);
          }
        }
        e = e.sibling;
      }
  }
  function ih(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ih(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Wo(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var tt = null, Wt = !1;
  function Dn(e, t, n) {
    for (n = n.child; n !== null; )
      oh(e, t, n), n = n.sibling;
  }
  function oh(e, t, n) {
    if (qt && typeof qt.onCommitFiberUnmount == "function")
      try {
        qt.onCommitFiberUnmount(hn, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ve || Ot(n, t), Dn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ve && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ve || Ot(n, t), so(n);
        var l = tt, r = Wt;
        Ka(n.type) && (tt = n.stateNode, Wt = !1), Dn(
          e,
          t,
          n
        ), cv(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), tt = l, Wt = r;
        break;
      case 5:
        Ve || Ot(n, t), so(n);
      case 6:
        if (n.tag === 6 && so(n), l = tt, r = Wt, tt = null, Dn(
          e,
          t,
          n
        ), tt = l, Wt = r, tt !== null)
          if (Wt)
            try {
              (tt.nodeType === 9 ? tt.body : tt.nodeName === "HTML" ? tt.ownerDocument.body : tt).removeChild(n.stateNode), Le = !0;
            } catch (u) {
              Ye(
                n,
                t,
                u
              );
            }
          else
            try {
              tt.removeChild(n.stateNode), Le = !0;
            } catch (u) {
              Ye(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        tt !== null && (Wt ? (e = tt, Zh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), _i(e)) : Zh(tt, n.stateNode));
        break;
      case 4:
        l = tt, r = Wt, tt = n.stateNode.containerInfo, Wt = !0, Dn(
          e,
          t,
          n
        ), tt = l, Wt = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ha(2, n, t), Ve || Ha(4, n, t), Dn(
          e,
          t,
          n
        );
        break;
      case 1:
        Ve || (Ot(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && Xg(
          n,
          t,
          l
        )), Dn(
          e,
          t,
          n
        );
        break;
      case 21:
        Dn(
          e,
          t,
          n
        );
        break;
      case 22:
        Ve = (l = Ve) || n.memoizedState !== null, Dn(
          e,
          t,
          n
        ), Ve = l;
        break;
      case 30:
        Ot(n, t), Dn(
          e,
          t,
          n
        );
        break;
      case 7:
        Ve || Ot(n, t), Dn(
          e,
          t,
          n
        );
        break;
      default:
        Dn(
          e,
          t,
          n
        );
    }
  }
  function rh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        _i(e);
      } catch (n) {
        Ye(t, t.return, n);
      }
    }
  }
  function sh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        _i(e);
      } catch (n) {
        Ye(t, t.return, n);
      }
  }
  function Q0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new nh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new nh()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function Zr(e, t) {
    var n = Q0(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var r = ob.bind(null, e, l);
        l.then(r, r);
      }
    });
  }
  function Yt(e, t, n) {
    var l = t.deletions;
    if (l !== null)
      for (var r = 0; r < l.length; r++) {
        var u = l[r], h = e, b = t, N = b;
        e: for (; N !== null; ) {
          switch (N.tag) {
            case 27:
              if (Ka(N.type)) {
                tt = N.stateNode, Wt = !1;
                break e;
              }
              break;
            case 5:
              tt = N.stateNode, Wt = !1;
              break e;
            case 3:
            case 4:
              tt = N.stateNode.containerInfo, Wt = !0;
              break e;
          }
          N = N.return;
        }
        if (tt === null) throw Error(s(160));
        oh(h, b, u), tt = null, Wt = !1, h = u.alternate, h !== null && (h.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        uh(t, e, n), t = t.sibling;
  }
  var kn = null;
  function uh(e, t, n) {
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
        Yt(t, e, n), Xt(e), r & 4 && (Ha(3, e, e.return), ro(3, e), Ha(5, e, e.return));
        break;
      case 1:
        Yt(t, e, n), Xt(e), r & 512 && (Ve || l === null || Ot(l, l.return)), r & 64 && _t && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = kn, Yt(t, e, n), Xt(e), r & 512 && (Ve || l === null || Ot(l, l.return)), r & 4)
          if (r = l !== null ? l.memoizedState : null, n = e.memoizedState, l === null)
            if (n === null)
              if (e.stateNode === null)
                if (_t)
                  e.stateNode = Xh(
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
                        l = r.getElementsByTagName("title")[0], (!l || l[zi] || l[Nt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = r.createElement(t), r.head.insertBefore(
                          l,
                          r.querySelector("head > title")
                        )), wt(l, t, n), l[Nt] = e, St(l), t = l;
                        break e;
                      case "link":
                        if (u = vv(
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
                        if (u = vv(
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
                    l[Nt] = e, St(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                _t || yf(u, e.type, e.stateNode);
            else
              e.stateNode = hv(
                u,
                n,
                e.memoizedProps
              );
          else
            r !== n ? (r === null ? (t = l.stateNode, t === null || Ve || t.parentNode.removeChild(t)) : r.count--, n === null ? _t || yf(u, e.type, e.stateNode) : hv(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && Ec(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Yt(t, e, n), Xt(e), r & 512 && (Ve || l === null || Ot(l, l.return)), l !== null && r & 4 && Ec(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = Kn, Kn = !1, Yt(t, e, n), Kn = u, Xt(e), r & 512 && (Ve || l === null || Ot(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Hl(t, ""), Le = !0;
          } catch (V) {
            Ye(e, e.return, V);
          }
        }
        r & 4 && e.stateNode != null && (t = e.memoizedProps, Ec(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), r & 1024 && (kc = !0);
        break;
      case 6:
        if (Yt(t, e, n), Xt(e), r & 4) {
          if (e.stateNode === null)
            throw Error(s(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Le = !0;
          } catch (V) {
            Ye(e, e.return, V);
          }
        }
        break;
      case 3:
        if (Le = !1, cs = null, u = kn, kn = bo(t.containerInfo), Yt(t, e, n), kn = u, Xt(e), r & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            _i(t.containerInfo);
          } catch (V) {
            Ye(e, e.return, V);
          }
        kc && (kc = !1, ch(e)), Le = !1;
        break;
      case 4:
        r = Kn, Kn = _t, l = kd(), u = kn, kn = bo(
          e.stateNode.containerInfo
        ), Yt(t, e, n), Xt(e), kn = u, Le && uo && (Kr = !0), Le = l, Kn = r;
        break;
      case 12:
        Yt(t, e, n), Xt(e);
        break;
      case 31:
        Yt(t, e, n), Xt(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Zr(e, t)));
        break;
      case 13:
        Yt(t, e, n), Xt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Jr = Y()), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Zr(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, h = l !== null && l.memoizedState !== null;
        var b = _t, N = Ve, z = Kn;
        _t = b || u, Kn = z || u, Ve = N || h, Yt(t, e, n), Ve = N, Kn = z, _t = b, Xt(e), r & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || h || _t || Ve || (t = h || Ve, n = _t, l = Ve, _t = u || _t, Ve = t, qa(e, 2), _t = n, Ve = l), !u && Kn || wc(e, u)), r & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Zr(e, n))));
        break;
      case 19:
        Yt(t, e, n), Xt(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Zr(e, t)));
        break;
      case 30:
        r & 512 && (Ve || l === null || Ot(l, l.return)), r = kd(), u = uo, h = (n & 335544064) === n, b = e.memoizedProps, uo = h && sa(
          b.default,
          b.update
        ) !== "none", Yt(t, e, n), Xt(e), h && l !== null && Le && (e.flags |= 4), uo = u, Le = r;
        break;
      case 21:
        break;
      case 7:
        r & 512 && (Ve || l === null || Ot(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Yt(t, e, n), Xt(e);
    }
  }
  function Xt(e) {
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
        for (var r = e.return; r !== null; ) {
          if (xc(r)) {
            var u = r.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (bc(r)) break;
          r = r.return;
        }
        var h = l;
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var b = n.stateNode, N = _c(e);
            Vr(
              e,
              N,
              b,
              h
            );
            break;
          case 5:
            var z = n.stateNode;
            n.flags & 32 && (Hl(z, ""), n.flags &= -33);
            var V = _c(e);
            Vr(
              e,
              V,
              z,
              h
            );
            break;
          case 3:
          case 4:
            var P = n.stateNode.containerInfo, R = _c(e);
            Cc(
              e,
              R,
              P,
              h
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (H) {
        Ye(e, e.return, H);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function ch(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        ch(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ei = !0, t.reset(), Ei = !1), e = e.sibling;
      }
  }
  function ii(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        fh(t, e), t = t.sibling;
    else th(t);
  }
  function fh(e, t) {
    var n = e.alternate;
    if (n === null) Ac(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Oc = Qn = !1, Pg(), ii(t, e), !Qn && !Kr) {
            if (e = Yn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                n = e[l];
                var r = e[l + 1];
                Jh(n, e[l + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), Oc = !0;
          }
          Yn = null;
          break;
        case 5:
          ii(t, e);
          break;
        case 4:
          l = Qn, Qn = !1, ii(t, e), Qn && (Kr = !0), Qn = l;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Ac(e, !1) : ii(t, e));
          break;
        case 30:
          l = Qn, r = Pg(), Qn = !1, ii(t, e), Qn && (e.flags |= 4);
          var u = e.memoizedProps, h = e.stateNode;
          t = ra(u, h), h = ra(n.memoizedProps, h);
          var b = sa(u.default, u.update);
          b === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, Jt = 0, t = Dc(
            e,
            n,
            t,
            h,
            b,
            u,
            !0
          ), Jt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (di(
            e,
            e.memoizedProps.onUpdate
          ), Yn = r) : r !== null && (r.push.apply(r, Yn), Yn = r), Qn = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          ii(t, e);
      }
  }
  function Zn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ah(e, t.alternate, t), t = t.sibling;
  }
  function qa(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, l = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ha(4, n, n.return), qa(
            n,
            l
          );
          break;
        case 1:
          Ot(n, n.return);
          var r = n.stateNode;
          typeof r.componentWillUnmount == "function" && Xg(
            n,
            n.return,
            r
          ), qa(
            n,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && cv(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Ot(n, n.return), n.tag !== 5 && n.tag !== 27 || so(n), qa(
            n,
            l
          );
          break;
        case 6:
          so(n);
          break;
        case 26:
          Ot(n, n.return), r = n.stateNode, n.memoizedState !== null || r === null || Ve || r.parentNode.removeChild(r), qa(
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
          Ot(n, n.return), qa(
            n,
            l
          );
          break;
        case 7:
          Ot(n, n.return);
        default:
          qa(
            n,
            l
          );
      }
      e = e.sibling;
    }
  }
  function On(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var l = t.alternate, r = e, u = t, h = u.flags, b = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          On(
            r,
            u,
            n
          ), ro(4, u);
          break;
        case 1:
          if (On(
            r,
            u,
            n
          ), l = u, r = l.stateNode, typeof r.componentDidMount == "function")
            try {
              r.componentDidMount();
            } catch (V) {
              Ye(l, l.return, V);
            }
          if (l = u, r = l.updateQueue, r !== null) {
            var N = l.stateNode;
            try {
              var z = r.shared.hiddenCallbacks;
              if (z !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < z.length; r++)
                  Rm(z[r], N);
            } catch (V) {
              Ye(l, l.return, V);
            }
          }
          b && h & 64 && Yg(u), Gn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && Zg(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Kg(u), On(
            r,
            u,
            n
          ), b && l === null && h & 4 && Sc(u), Gn(u, u.return);
          break;
        case 6:
          Kg(u);
          break;
        case 26:
          N = u.stateNode, u.memoizedState !== null || N === null || _t || yf(
            bo(N.ownerDocument),
            u.type,
            N
          ), On(
            r,
            u,
            n
          ), b && l === null && h & 4 && Sc(u), Gn(u, u.return);
          break;
        case 12:
          On(
            r,
            u,
            n
          );
          break;
        case 31:
          On(
            r,
            u,
            n
          ), b && h & 4 && rh(r, u);
          break;
        case 13:
          On(
            r,
            u,
            n
          ), b && h & 4 && sh(r, u);
          break;
        case 22:
          u.memoizedState === null && On(
            r,
            u,
            n
          ), Gn(u, u.return);
          break;
        case 30:
          On(
            r,
            u,
            n
          ), Gn(u, u.return);
          break;
        case 7:
          Gn(u, u.return);
        default:
          On(
            r,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function jc(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Qi(n));
  }
  function zc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Qi(e));
  }
  function _n(e, t, n, l) {
    var r = (n & 335544064) === n;
    if (t.subtreeFlags & (r ? 10262 : 10256))
      for (t = t.child; t !== null; )
        dh(
          e,
          t,
          n,
          l
        ), t = t.sibling;
    else r && eh(t);
  }
  function dh(e, t, n, l) {
    var r = (n & 335544064) === n;
    r && t.alternate === null && t.return !== null && t.return.alternate !== null && Xr(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        _n(
          e,
          t,
          n,
          l
        ), u & 2048 && ro(9, t);
        break;
      case 1:
        _n(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        _n(
          e,
          t,
          n,
          l
        ), r && Oc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && Qi(u)));
        break;
      case 12:
        if (u & 2048) {
          _n(
            e,
            t,
            n,
            l
          ), u = t.stateNode;
          try {
            var h = t.memoizedProps, b = h.id, N = h.onPostCommit;
            typeof N == "function" && N(
              b,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (z) {
            Ye(t, t.return, z);
          }
        } else
          _n(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        _n(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        _n(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        h = t.stateNode, b = t.alternate, t.memoizedState !== null ? (r && b !== null && b.memoizedState === null && Xr(b), h._visibility & 2 ? _n(
          e,
          t,
          n,
          l
        ) : co(
          e,
          t
        )) : (r && b !== null && b.memoizedState !== null && Xr(t), h._visibility & 2 ? _n(
          e,
          t,
          n,
          l
        ) : (h._visibility |= 2, oi(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && jc(b, t);
        break;
      case 24:
        _n(
          e,
          t,
          n,
          l
        ), u & 2048 && zc(t.alternate, t);
        break;
      case 30:
        r && (u = t.alternate, u !== null && (Xn(u.child, !0), Xn(t.child, !0))), _n(
          e,
          t,
          n,
          l
        );
        break;
      default:
        _n(
          e,
          t,
          n,
          l
        );
    }
  }
  function oi(e, t, n, l, r) {
    for (r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, h = t, b = n, N = l, z = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          oi(
            u,
            h,
            b,
            N,
            r
          ), ro(8, h);
          break;
        case 23:
          break;
        case 22:
          var V = h.stateNode;
          h.memoizedState !== null ? V._visibility & 2 ? oi(
            u,
            h,
            b,
            N,
            r
          ) : co(
            u,
            h
          ) : (V._visibility |= 2, oi(
            u,
            h,
            b,
            N,
            r
          )), r && z & 2048 && jc(
            h.alternate,
            h
          );
          break;
        case 24:
          oi(
            u,
            h,
            b,
            N,
            r
          ), r && z & 2048 && zc(h.alternate, h);
          break;
        default:
          oi(
            u,
            h,
            b,
            N,
            r
          );
      }
      t = t.sibling;
    }
  }
  function co(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, l = t, r = l.flags;
        switch (l.tag) {
          case 22:
            co(n, l), r & 2048 && jc(
              l.alternate,
              l
            );
            break;
          case 24:
            co(n, l), r & 2048 && zc(l.alternate, l);
            break;
          default:
            co(n, l);
        }
        t = t.sibling;
      }
  }
  var El = 8192;
  function _l(e, t, n) {
    if (e.subtreeFlags & El)
      for (e = e.child; e !== null; )
        mh(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function mh(e, t, n) {
    switch (e.tag) {
      case 26:
        _l(
          e,
          t,
          n
        ), e.flags & El && (e.memoizedState !== null ? ex(
          n,
          kn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && xv(n, e)));
        break;
      case 5:
        _l(
          e,
          t,
          n
        ), e.flags & El && (e = e.stateNode, (t & 335544128) === t && xv(n, e));
        break;
      case 3:
      case 4:
        var l = kn;
        kn = bo(e.stateNode.containerInfo), _l(
          e,
          t,
          n
        ), kn = l;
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
          r.paired = null, cn === null && (cn = /* @__PURE__ */ new Map()), cn.set(l, r);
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
  function gh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function fo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          Ct = l, vh(
            l,
            e
          );
        }
      gh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        hh(e), e = e.sibling;
  }
  function hh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        fo(e), e.flags & 2048 && Ha(9, e, e.return);
        break;
      case 3:
        fo(e);
        break;
      case 12:
        fo(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Fr(e)) : fo(e);
        break;
      default:
        fo(e);
    }
  }
  function Fr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          Ct = l, vh(
            l,
            e
          );
        }
      gh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ha(8, t, t.return), Fr(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Fr(t));
          break;
        default:
          Fr(t);
      }
      e = e.sibling;
    }
  }
  function vh(e, t) {
    for (; Ct !== null; ) {
      var n = Ct;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Ha(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Qi(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, Ct = l;
      else
        e: for (n = e; Ct !== null; ) {
          l = Ct;
          var r = l.sibling, u = l.return;
          if (ih(l), l === n) {
            Ct = null;
            break e;
          }
          if (r !== null) {
            r.return = u, Ct = r;
            break e;
          }
          Ct = u;
        }
    }
  }
  var Z0 = {
    getCacheForType: function(e) {
      var t = Mt(dt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Mt(dt).controller.signal;
    }
  }, F0 = typeof WeakMap == "function" ? WeakMap : Map, qe = 0, Je = null, Oe = null, Re = 0, Ge = 0, fn = null, Ia = !1, ri = !1, $c = !1, pa = 0, st = 0, Va = 0, Cl = 0, Pr = 0, dn = 0, si = 0, mo = null, en = null, Uc = !1, Jr = 0, ph = 0, Wr = 1 / 0, es = null, Ga = null, ot = 0, wn = null, Al = null, Fn = 0, Lc = 0, Bc = null, yh = null, ui = null, ci = null, fi = null, go = 0, ts = null;
  function mn() {
    return (qe & 2) !== 0 && Re !== 0 ? Re & -Re : ie.T !== null ? Zc() : Sd();
  }
  function bh() {
    if (dn === 0)
      if ((Re & 536870912) === 0 || ke) {
        var e = aa;
        aa <<= 1, (aa & 3932160) === 0 && (aa = 262144), dn = e;
      } else dn = 536870912;
    return e = Dt.current, e !== null && (e.flags |= 32), dn;
  }
  function di(e, t) {
    if (t != null) {
      var n = e.stateNode, l = n.ref;
      l === null && (l = n.ref = Wh(
        ra(e.memoizedProps, n)
      )), ci === null && (ci = []), ci.push(t.bind(null, l));
    }
  }
  function tn(e, t, n) {
    (e === Je && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null) && (mi(e, 0), Ya(
      e,
      Re,
      dn,
      !1
    )), ji(e, n), ((qe & 2) === 0 || e !== Je) && (e === Je && ((qe & 2) === 0 && (Cl |= n), st === 4 && Ya(
      e,
      Re,
      dn,
      !1
    )), Pn(e));
  }
  function xh(e, t, n) {
    if ((qe & 6) !== 0) throw Error(s(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || xt(e, t), r = l ? W0(e, t) : qc(e, t, !0), u = l;
    do {
      if (r === 0) {
        ri && !l && Ya(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !P0(n)) {
          r = qc(e, t, !1), u = !1;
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
              var b = e;
              r = mo;
              var N = b.current.memoizedState.isDehydrated;
              if (N && (mi(b, h).flags |= 256), h = qc(
                b,
                h,
                !1
              ), h !== 2 && h !== 6) {
                if ($c && !N) {
                  b.errorRecoveryDisabledLanes |= u, Cl |= u, r = 4;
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
          mi(e, 0), Ya(e, t, 0, !0);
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
              Ya(
                l,
                t,
                dn,
                !Ia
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
          if ((t & 62914560) === t && (r = Jr + 300 - Y(), 10 < r)) {
            if (Ya(
              l,
              t,
              dn,
              !Ia
            ), jl(l, 0, !0) !== 0) break e;
            Fn = t, l.timeoutHandle = rf(
              Sh.bind(
                null,
                l,
                n,
                en,
                es,
                Uc,
                t,
                dn,
                Cl,
                si,
                Ia,
                u,
                "Throttled",
                -0,
                0
              ),
              r
            );
            break e;
          }
          Sh(
            l,
            n,
            en,
            es,
            Uc,
            t,
            dn,
            Cl,
            si,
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
    Pn(e);
  }
  function Sh(e, t, n, l, r, u, h, b, N, z, V, P, R, H) {
    e.timeoutHandle = -1;
    var se = t.subtreeFlags, ve = (u & 335544064) === u;
    if (P = null, (ve || se & 8192 || (se & 16785408) === 16785408) && (P = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: qn
    }, cn = null, mh(
      t,
      u,
      P
    ), ve && (se = P, ve = e.containerInfo, ve = (ve.nodeType === 9 ? ve : ve.ownerDocument).__reactViewTransition, ve != null && (se.count++, se.waitingForViewTransition = !0, se = Eo.bind(se), ve.finished.then(se, se))), se = (u & 62914560) === u ? Jr - Y() : (u & 4194048) === u ? ph - Y() : 0, se = tx(
      P,
      se
    ), se !== null)) {
      Fn = u, e.cancelPendingCommit = se(
        Dh.bind(
          null,
          e,
          t,
          u,
          n,
          l,
          r,
          h,
          b,
          N,
          z,
          V,
          P,
          null,
          R,
          H
        )
      ), Ya(e, u, h, !z);
      return;
    }
    Dh(
      e,
      t,
      u,
      n,
      l,
      r,
      h,
      b,
      N,
      z,
      V,
      P
    );
  }
  function P0(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var r = n[l], u = r.getSnapshot;
          r = r.value;
          try {
            if (!sn(u(), r)) return !1;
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
    t = Ta(e, t), t &= ~Pr, t &= ~Cl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var r = t; 0 < r; ) {
      var u = 31 - It(r), h = 1 << u;
      l[u] = -1, r &= ~h;
    }
    n !== 0 && yd(e, n, t);
  }
  function ns() {
    return (qe & 6) === 0 ? (ho(0), !1) : !0;
  }
  function Hc() {
    if (Oe !== null) {
      if (Ge === 0)
        var e = Oe.return;
      else
        e = Oe, fa = dl = null, Qu(e), Wl = null, Pi = 0, e = Oe;
      for (; e !== null; )
        Gg(e.alternate, e), e = e.return;
      Oe = null;
    }
  }
  function mi(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, Sb(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Fn = 0, Hc(), Je = e, Oe = n = ua(e.current, null), Re = t, Ge = 0, fn = null, Ia = !1, ri = xt(e, t), $c = !1, si = dn = Pr = Cl = Va = st = 0, en = mo = null, Uc = !1, pa = Ta(e, t), cr(), n;
  }
  function Eh(e, t) {
    Me = null, ie.H = zr, t === Jl || t === Sr ? (t = Dm(), Ge = 3) : t === zu ? (t = Dm(), Ge = 4) : Ge = t === uc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, fn = t, Oe === null && (st = 1, $r(
      e,
      bn(t, e.current)
    ));
  }
  function _h() {
    var e = Dt.current;
    return e === null ? !0 : (Re & 4194048) === Re ? Bt === null : (Re & 62914560) === Re || (Re & 536870912) !== 0 ? e === Bt : !1;
  }
  function Ch() {
    var e = ie.H;
    return ie.H = zr, e === null ? zr : e;
  }
  function Ah() {
    var e = ie.A;
    return ie.A = Z0, e;
  }
  function as() {
    st = 4, Ia || (Re & 4194048) !== Re && Dt.current !== null || (ri = !0), (Va & 134217727) === 0 && (Cl & 134217727) === 0 || Je === null || Ya(
      Je,
      Re,
      dn,
      !1
    );
  }
  function qc(e, t, n) {
    var l = qe;
    qe |= 2;
    var r = Ch(), u = Ah();
    (Je !== e || Re !== t) && (es = null, mi(e, t)), t = !1;
    var h = st;
    e: do
      try {
        if (Ge !== 0 && Oe !== null) {
          var b = Oe, N = fn;
          switch (Ge) {
            case 8:
              Hc(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Dt.current === null && (t = !0);
              var z = Ge;
              if (Ge = 0, fn = null, gi(e, b, N, z), n && ri) {
                h = 0;
                break e;
              }
              break;
            default:
              z = Ge, Ge = 0, fn = null, gi(e, b, N, z);
          }
        }
        J0(), h = st;
        break;
      } catch (V) {
        Eh(e, V);
      }
    while (!0);
    return t && e.shellSuspendCounter++, fa = dl = null, qe = l, ie.H = r, ie.A = u, Oe === null && (Je = null, Re = 0, cr()), h;
  }
  function J0() {
    for (; Oe !== null; ) Th(Oe);
  }
  function W0(e, t) {
    var n = qe;
    qe |= 2;
    var l = Ch(), r = Ah();
    Je !== e || Re !== t ? (es = null, Wr = Y() + 500, mi(e, t)) : ri = xt(
      e,
      t
    );
    e: do
      try {
        if (Ge !== 0 && Oe !== null) {
          t = Oe;
          var u = fn;
          t: switch (Ge) {
            case 1:
              Ge = 0, fn = null, gi(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Nm(u)) {
                Ge = 0, fn = null, Nh(t);
                break;
              }
              t = function() {
                Ge !== 2 && Ge !== 9 || Je !== e || (Ge = 7), Pn(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ge = 7;
              break e;
            case 4:
              Ge = 5;
              break e;
            case 7:
              Nm(u) ? (Ge = 0, fn = null, Nh(t)) : (Ge = 0, fn = null, gi(e, t, u, 7));
              break;
            case 5:
              var h = null;
              switch (Oe.tag) {
                case 26:
                  h = Oe.memoizedState;
                case 5:
                case 27:
                  var b = Oe;
                  if (h ? yv(h) : b.stateNode.complete) {
                    Ge = 0, fn = null;
                    var N = b.sibling;
                    if (N !== null) Oe = N;
                    else {
                      var z = b.return;
                      z !== null ? (Oe = z, ls(z)) : Oe = null;
                    }
                    break t;
                  }
              }
              Ge = 0, fn = null, gi(e, t, u, 5);
              break;
            case 6:
              Ge = 0, fn = null, gi(e, t, u, 6);
              break;
            case 8:
              Hc(), st = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        eb();
        break;
      } catch (V) {
        Eh(e, V);
      }
    while (!0);
    return fa = dl = null, ie.H = l, ie.A = r, qe = n, Oe !== null ? 0 : (Je = null, Re = 0, cr(), st);
  }
  function eb() {
    for (; Oe !== null && !vd(); )
      Th(Oe);
  }
  function Th(e) {
    var t = Ig(e.alternate, e, pa);
    e.memoizedProps = e.pendingProps, t === null ? ls(e) : Oe = t;
  }
  function Nh(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = zg(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Re
        );
        break;
      case 11:
        t = zg(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Re
        );
        break;
      case 5:
        Qu(t);
        var l = t;
        l === Et && (ke ? (vr(l), l.tag === 5 && l.stateNode != null && (We = l.stateNode)) : (vr(l), ke = !0));
      default:
        Gg(n, t), t = Oe = vm(t, pa), t = Ig(n, t, pa);
    }
    e.memoizedProps = e.pendingProps, t === null ? ls(e) : Oe = t;
  }
  function gi(e, t, n, l) {
    fa = dl = null, Qu(t), Wl = null, Pi = 0;
    var r = t.return;
    try {
      if (q0(
        e,
        r,
        t,
        n,
        Re
      )) {
        st = 1, $r(
          e,
          bn(n, e.current)
        ), Oe = null;
        return;
      }
    } catch (u) {
      if (r !== null) throw Oe = r, u;
      st = 1, $r(
        e,
        bn(n, e.current)
      ), Oe = null;
      return;
    }
    t.flags & 32768 ? (ke || l === 1 ? e = !0 : ri || (Re & 536870912) !== 0 ? e = !1 : (Ia = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Dt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Mh(t, e)) : ls(t);
  }
  function ls(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Mh(
          t,
          Ia
        );
        return;
      }
      e = t.return;
      var n = Y0(
        t.alternate,
        t,
        pa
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
    st === 0 && (st = 5);
  }
  function Mh(e, t) {
    do {
      var n = X0(e.alternate, e);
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
    st = 6, Oe = null;
  }
  function Dh(e, t, n, l, r, u, h, b, N, z, V, P) {
    e.cancelPendingCommit = null;
    do
      is();
    while (ot !== 0);
    if ((qe & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      e === Je && (Oe = Je = null, Re = 0), Al = t, wn = e, Fn = n, Bc = r, yh = l, tb(
        e,
        t,
        n,
        h,
        b,
        N,
        P
      );
    }
  }
  function tb(e, t, n, l, r, u, h) {
    var b = t.lanes | t.childLanes;
    if (Lc = b, b |= Eu, Ny(
      e,
      n,
      b,
      l,
      r,
      u
    ), ci = null, (n & 335544064) === n ? (fi = D0(e), l = 10262) : (fi = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, rb(Ie, function() {
      return Yc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Gr = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = ie.T, ie.T = null, r = pe.p, pe.p = 2, u = qe, qe |= 4;
      try {
        K0(e, t, n);
      } finally {
        qe = u, pe.p = r, ie.T = l;
      }
    }
    ot = 1, Gr ? ui = Nb(
      h,
      e.containerInfo,
      fi,
      Ic,
      Vc,
      ab,
      Gc,
      Yc,
      nb
    ) : (Ic(), Vc(), Gc());
  }
  function nb(e) {
    if (ot !== 0) {
      var t = wn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function ab() {
    ot === 3 && (ot = 0, fh(Al, wn), ot = 4);
  }
  function Ic() {
    if (ot === 1) {
      ot = 0;
      var e = wn, t = Al, n = Fn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = ie.T, ie.T = null;
        var r = pe.p;
        pe.p = 2;
        var u = qe;
        qe |= 4;
        try {
          uo = Kr = !1, uh(t, e, n), n = af;
          var h = om(e.containerInfo), b = n.focusedElem, N = n.selectionRange;
          if (h !== b && b && b.ownerDocument && im(
            b.ownerDocument.documentElement,
            b
          )) {
            if (N !== null && pu(b)) {
              var z = N.start, V = N.end;
              if (V === void 0 && (V = z), "selectionStart" in b)
                b.selectionStart = z, b.selectionEnd = Math.min(
                  V,
                  b.value.length
                );
              else {
                var P = b.ownerDocument || document, R = P && P.defaultView || window;
                if (R.getSelection) {
                  var H = R.getSelection(), se = b.textContent.length, ve = Math.min(N.start, se), De = N.end === void 0 ? ve : Math.min(N.end, se);
                  !H.extend && ve > De && (h = De, De = ve, ve = h);
                  var j = lm(
                    b,
                    ve
                  ), D = lm(
                    b,
                    De
                  );
                  if (j && D && (H.rangeCount !== 1 || H.anchorNode !== j.node || H.anchorOffset !== j.offset || H.focusNode !== D.node || H.focusOffset !== D.offset)) {
                    var U = P.createRange();
                    U.setStart(j.node, j.offset), H.removeAllRanges(), ve > De ? (H.addRange(U), H.extend(D.node, D.offset)) : (U.setEnd(D.node, D.offset), H.addRange(U));
                  }
                }
              }
            }
            for (P = [], H = b; H = H.parentNode; )
              H.nodeType === 1 && P.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof b.focus == "function" && b.focus(), b = 0; b < P.length; b++) {
              var F = P[b];
              F.element.scrollLeft = F.left, F.element.scrollTop = F.top;
            }
          }
          Ei = !!nf, af = nf = null;
        } finally {
          qe = u, pe.p = r, ie.T = l;
        }
      }
      e.current = t, ot = 2;
    }
  }
  function Vc() {
    if (ot === 2) {
      ot = 0;
      var e = wn, t = Al, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = ie.T, ie.T = null;
        var l = pe.p;
        pe.p = 2;
        var r = qe;
        qe |= 4;
        try {
          ah(e, t.alternate, t);
        } finally {
          qe = r, pe.p = l, ie.T = n;
        }
      }
      ot = 3;
    }
  }
  function Gc() {
    if (ot === 4 || ot === 3) {
      ot = 0;
      var e = ui;
      ui = null, Fo();
      var t = wn, n = Al, l = Fn, r = yh, u = (l & 335544064) === l ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? ot = 5 : (ot = 0, Al = wn = null, kh(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Ga = null), Ws(l), n = n.stateNode, qt && typeof qt.onCommitFiberRoot == "function")
        try {
          qt.onCommitFiberRoot(
            hn,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        n = ie.T, u = pe.p, pe.p = 2, ie.T = null;
        try {
          for (var h = t.onRecoverableError, b = 0; b < r.length; b++) {
            var N = r[b];
            h(N.value, {
              componentStack: N.stack
            });
          }
        } finally {
          ie.T = n, pe.p = u;
        }
      }
      if (r = ci, h = fi, fi = null, r !== null && (ci = null, h === null && (h = []), e !== null))
        for (N = 0; N < r.length; N++)
          n = (0, r[N])(
            h
          ), n !== void 0 && e.finished.finally(n);
      (Fn & 3) !== 0 && is(), Pn(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === ts ? go++ : (go = 0, ts = t) : (go = 0, ts = null), ho(0);
    }
  }
  function kh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Qi(t)));
  }
  function is() {
    return ui !== null && (ui.skipTransition(), ui = null), Ic(), Vc(), Gc(), Yc();
  }
  function Yc() {
    if (ot !== 5) return !1;
    var e = wn, t = Lc;
    Lc = 0;
    var n = Ws(Fn), l = ie.T, r = pe.p;
    try {
      pe.p = 32 > n ? 32 : n, ie.T = null, n = Bc, Bc = null;
      var u = wn, h = Fn;
      if (ot = 0, Al = wn = null, Fn = 0, (qe & 6) !== 0) throw Error(s(331));
      var b = qe;
      if (qe |= 4, hh(u.current), dh(
        u,
        u.current,
        h,
        n
      ), qe = b, ho(0, !1), qt && typeof qt.onPostCommitFiberRoot == "function")
        try {
          qt.onPostCommitFiberRoot(hn, u);
        } catch {
        }
      return !0;
    } finally {
      pe.p = r, ie.T = l, kh(e, t);
    }
  }
  function Oh(e, t, n) {
    t = bn(n, t), t = sc(e.stateNode, t, 2), e = $a(e, t, 2), e !== null && (ji(e, 2), Pn(e));
  }
  function Ye(e, t, n) {
    if (e.tag === 3)
      Oh(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Oh(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ga === null || !Ga.has(l))) {
            e = bn(n, e), n = Ng(2), l = $a(t, n, 2), l !== null && (Mg(
              n,
              l,
              t,
              e
            ), ji(l, 2), Pn(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Xc(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new F0();
      var r = /* @__PURE__ */ new Set();
      l.set(t, r);
    } else
      r = l.get(t), r === void 0 && (r = /* @__PURE__ */ new Set(), l.set(t, r));
    r.has(n) || ($c = !0, r.add(n), e = lb.bind(null, e, t, n), t.then(e, e));
  }
  function lb(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Je === e && (Re & n) === n && ((st === 4 || st === 3 && (Re & 62914560) === Re && 300 > Y() - Jr) && (qe & 2) === 0 ? mi(e, 0) : Pr |= n, si === Re && (si = 0)), Pn(e);
  }
  function wh(e, t) {
    t === 0 && (t = pd()), e = ul(e, t), e !== null && (ji(e, t), Pn(e));
  }
  function ib(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), wh(e, n);
  }
  function ob(e, t) {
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
    l !== null && l.delete(t), wh(e, n);
  }
  function rb(e, t) {
    return al(e, t);
  }
  var hi = null, vi = null, Kc = !1, os = !1, Qc = !1, Xa = 0;
  function Pn(e) {
    e !== vi && e.next === null && (vi === null ? hi = vi = e : vi = vi.next = e), os = !0, Kc || (Kc = !0, ub());
  }
  function ho(e, t) {
    if (!Qc && os) {
      Qc = !0;
      do
        for (var n = !1, l = hi; l !== null; ) {
          if (e !== 0) {
            var r = l.pendingLanes;
            if (r === 0) var u = 0;
            else {
              var h = l.suspendedLanes, b = l.pingedLanes;
              u = (1 << 31 - It(42 | e) + 1) - 1, u &= r & ~(h & ~b), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, $h(l, u));
          } else
            u = Re, u = jl(
              l,
              l === Je ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || xt(l, u) || (n = !0, $h(l, u));
          l = l.next;
        }
      while (n);
      Qc = !1;
    }
  }
  function sb() {
    Rh();
  }
  function Rh() {
    os = Kc = !1;
    var e = 0;
    Xa !== 0 && xb() && (e = Xa);
    for (var t = Y(), n = null, l = hi; l !== null; ) {
      var r = l.next, u = jh(l, t);
      u === 0 ? (l.next = null, n === null ? hi = r : n.next = r, r === null && (vi = n)) : (n = l, (e !== 0 || (u & 3) !== 0) && (os = !0)), l = r;
    }
    ot !== 0 && ot !== 5 || ho(e), Xa !== 0 && (Xa = 0);
  }
  function jh(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, r = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var h = 31 - It(u), b = 1 << h, N = r[h];
      N === -1 ? ((b & n) === 0 || (b & l) !== 0) && (r[h] = Ty(b, t)) : N <= t && (e.expiredLanes |= b), u &= ~b;
    }
    if (t = Je, n = Re, n = jl(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Zo(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || xt(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && Zo(l), Ws(n)) {
        case 2:
        case 8:
          n = Ne;
          break;
        case 32:
          n = Ie;
          break;
        case 268435456:
          n = Pe;
          break;
        default:
          n = Ie;
      }
      return l = zh.bind(null, e), n = al(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && Zo(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function zh(e, t) {
    if (ot !== 0 && ot !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (is() && e.callbackNode !== n)
      return null;
    var l = Re;
    return l = jl(
      e,
      e === Je ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (xh(e, l, t), jh(e, Y()), e.callbackNode != null && e.callbackNode === n ? zh.bind(null, e) : null);
  }
  function $h(e, t) {
    if (is()) return null;
    xh(e, t, !0);
  }
  function ub() {
    Eb(function() {
      (qe & 6) !== 0 ? al(
        re,
        sb
      ) : Rh();
    });
  }
  function Zc() {
    if (Xa === 0) {
      var e = hl;
      e === 0 && (e = Zt, Zt <<= 1, (Zt & 261888) === 0 && (Zt = 256)), Xa = e;
    }
    return Xa;
  }
  function Uh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : nr(e);
  }
  function cb(e, t, n, l, r) {
    if (t === "submit" && n && n.stateNode === r) {
      var u = Uh(
        (r[Ft] || null).action
      ), h = l.submitter;
      h && (t = (t = h[Ft] || null) ? Uh(t.formAction) : h.getAttribute("formAction"), t !== null && (u = t, h = null));
      var b = new or(
        "action",
        "action",
        null,
        l,
        r
      );
      e.push({
        event: b,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Xa !== 0) {
                  var N = new FormData(r, h);
                  ac(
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
                typeof u == "function" && (b.preventDefault(), N = new FormData(r, h), ac(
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
  for (var Fc = 0; Fc < Su.length; Fc++) {
    var Pc = Su[Fc], fb = Pc.toLowerCase(), db = Pc[0].toUpperCase() + Pc.slice(1);
    Mn(
      fb,
      "on" + db
    );
  }
  Mn(um, "onAnimationEnd"), Mn(cm, "onAnimationIteration"), Mn(fm, "onAnimationStart"), Mn("dblclick", "onDoubleClick"), Mn("focusin", "onFocus"), Mn("focusout", "onBlur"), Mn(S0, "onTransitionRun"), Mn(E0, "onTransitionStart"), Mn(_0, "onTransitionCancel"), Mn(dm, "onTransitionEnd"), Ll("onMouseEnter", ["mouseout", "mouseover"]), Ll("onMouseLeave", ["mouseout", "mouseover"]), Ll("onPointerEnter", ["pointerout", "pointerover"]), Ll("onPointerLeave", ["pointerout", "pointerover"]), ol(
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
  var vo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), mb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vo)
  );
  function Lh(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], r = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var h = l.length - 1; 0 <= h; h--) {
            var b = l[h], N = b.instance, z = b.currentTarget;
            if (b = b.listener, N !== u && r.isPropagationStopped())
              break e;
            u = b, r.currentTarget = z;
            try {
              u(r);
            } catch (V) {
              ur(V);
            }
            r.currentTarget = null, u = N;
          }
        else
          for (h = 0; h < l.length; h++) {
            if (b = l[h], N = b.instance, z = b.currentTarget, b = b.listener, N !== u && r.isPropagationStopped())
              break e;
            u = b, r.currentTarget = z;
            try {
              u(r);
            } catch (V) {
              ur(V);
            }
            r.currentTarget = null, u = N;
          }
      }
    }
  }
  function we(e, t) {
    var n = t[_d];
    n === void 0 && (n = t[_d] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Bh(t, e, 2, !1), n.add(l));
  }
  function Jc(e, t, n) {
    var l = 0;
    t && (l |= 4), Bh(
      n,
      e,
      l,
      t
    );
  }
  var rs = "_reactListening" + Math.random().toString(36).slice(2);
  function Wc(e) {
    if (!e[rs]) {
      e[rs] = !0, Td.forEach(function(n) {
        n !== "selectionchange" && (mb.has(n) || Jc(n, !1, e), Jc(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[rs] || (t[rs] = !0, Jc("selectionchange", !1, t));
    }
  }
  function Bh(e, t, n, l) {
    switch (Mv(t)) {
      case 2:
        var r = ix;
        break;
      case 8:
        r = ox;
        break;
      default:
        r = xf;
    }
    n = r.bind(
      null,
      t,
      n,
      e
    ), r = void 0, !ru || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0), l ? r !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: r
    }) : e.addEventListener(t, n, !0) : r !== void 0 ? e.addEventListener(t, n, {
      passive: r
    }) : e.addEventListener(t, n, !1);
  }
  function ef(e, t, n, l, r) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var h = l.tag;
        if (h === 3 || h === 4) {
          var b = l.stateNode.containerInfo;
          if (b === r) break;
          if (h === 4)
            for (h = l.return; h !== null; ) {
              var N = h.tag;
              if ((N === 3 || N === 4) && h.stateNode.containerInfo === r)
                return;
              h = h.return;
            }
          for (; b !== null; ) {
            if (h = il(b), h === null) return;
            if (N = h.tag, N === 5 || N === 6 || N === 26 || N === 27) {
              l = u = h;
              continue e;
            }
            b = b.parentNode;
          }
        }
        l = l.return;
      }
    Bd(function() {
      var z = u, V = iu(n), P = [];
      e: {
        var R = mm.get(e);
        if (R !== void 0) {
          var H = or, se = e;
          switch (e) {
            case "keypress":
              if (lr(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = Py;
              break;
            case "focusin":
              se = "focus", H = fu;
              break;
            case "focusout":
              se = "blur", H = fu;
              break;
            case "beforeblur":
            case "afterblur":
              H = fu;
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
              H = Id;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = By;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = n0;
              break;
            case um:
            case cm:
            case fm:
              H = Iy;
              break;
            case dm:
              H = l0;
              break;
            case "scroll":
            case "scrollend":
              H = Uy;
              break;
            case "wheel":
              H = o0;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = Gy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = Gd;
              break;
            case "submit":
              H = e0;
              break;
            case "toggle":
            case "beforetoggle":
              H = s0;
          }
          var ve = (t & 4) !== 0, De = !ve && (e === "scroll" || e === "scrollend"), j = ve ? R !== null ? R + "Capture" : null : R;
          ve = [];
          for (var D = z, U; D !== null; ) {
            var F = D;
            if (U = F.stateNode, F = F.tag, F !== 5 && F !== 26 && F !== 27 || U === null || j === null || (F = Ui(D, j), F != null && ve.push(
              po(D, F, U)
            )), De) break;
            D = D.return;
          }
          0 < ve.length && (R = new H(
            R,
            se,
            null,
            n,
            V
          ), P.push({ event: R, listeners: ve }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (H = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", H && n !== lu && (se = n.relatedTarget || n.fromElement) && (il(se) || se[zl]))
            break e;
          (R || H) && (se = V.window === V ? V : (H = V.ownerDocument) ? H.defaultView || H.parentWindow : window, R ? (H = n.relatedTarget || n.toElement, R = z, H = H ? il(H) : null, H !== null && (De = f(H), ve = H.tag, H !== De || ve !== 5 && ve !== 27 && ve !== 6) && (H = null)) : (R = null, H = z), R !== H && (ve = Id, F = "onMouseLeave", j = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (ve = Gd, F = "onPointerLeave", j = "onPointerEnter", D = "pointer"), De = R == null ? se : $i(R), U = H == null ? se : $i(H), se = new ve(
            F,
            D + "leave",
            R,
            n,
            V
          ), se.target = De, se.relatedTarget = U, F = null, il(V) === z && (ve = new ve(
            j,
            D + "enter",
            H,
            n,
            V
          ), ve.target = U, ve.relatedTarget = De, F = ve), De = F, ve = R && H ? q(
            R,
            H,
            gb
          ) : null, R !== null && Hh(
            P,
            se,
            R,
            ve,
            !1
          ), H !== null && De !== null && Hh(
            P,
            De,
            H,
            ve,
            !0
          )));
        }
        e: {
          if (R = z ? $i(z) : window, H = R.nodeName && R.nodeName.toLowerCase(), H === "select" || H === "input" && R.type === "file")
            var ge = Jd;
          else if (Fd(R))
            if (Wd)
              ge = y0;
            else {
              ge = v0;
              var je = h0;
            }
          else
            H = R.nodeName, !H || H.toLowerCase() !== "input" || R.type !== "checkbox" && R.type !== "radio" ? z && au(z.elementType) && (ge = Jd) : ge = p0;
          if (ge && (ge = ge(e, z))) {
            Pd(
              P,
              ge,
              n,
              V
            );
            break e;
          }
          je && je(e, R, z);
        }
        switch (je = z ? $i(z) : window, e) {
          case "focusin":
            (Fd(je) || je.contentEditable === "true") && (Gl = je, yu = z, Yi = null);
            break;
          case "focusout":
            Yi = yu = Gl = null;
            break;
          case "mousedown":
            bu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            bu = !1, rm(P, n, V);
            break;
          case "selectionchange":
            if (x0) break;
          case "keydown":
          case "keyup":
            rm(P, n, V);
        }
        var xe;
        if (mu)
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
          Vl ? Qd(e, n) && (Ee = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ee = "onCompositionStart");
        Ee && (Yd && n.locale !== "ko" && (Vl || Ee !== "onCompositionStart" ? Ee === "onCompositionEnd" && Vl && (xe = Hd()) : (Na = V, su = "value" in Na ? Na.value : Na.textContent, Vl = !0)), je = ss(z, Ee), 0 < je.length && (Ee = new Vd(
          Ee,
          e,
          null,
          n,
          V
        ), P.push({ event: Ee, listeners: je }), xe ? Ee.data = xe : (xe = Zd(n), xe !== null && (Ee.data = xe)))), (xe = c0 ? f0(e, n) : d0(e, n)) && (Ee = ss(z, "onBeforeInput"), 0 < Ee.length && (je = new Vd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          V
        ), P.push({
          event: je,
          listeners: Ee
        }), je.data = xe)), cb(
          P,
          e,
          z,
          n,
          V
        );
      }
      Lh(P, t);
    });
  }
  function po(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function ss(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var r = e, u = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || u === null || (r = Ui(e, n), r != null && l.unshift(
        po(e, r, u)
      ), r = Ui(e, t), r != null && l.push(
        po(e, r, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function gb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Hh(e, t, n, l, r) {
    for (var u = t._reactName, h = []; n !== null && n !== l; ) {
      var b = n, N = b.alternate, z = b.stateNode;
      if (b = b.tag, N !== null && N === l) break;
      b !== 5 && b !== 26 && b !== 27 || z === null || (N = z, r ? (z = Ui(n, u), z != null && h.unshift(
        po(n, z, N)
      )) : r || (z = Ui(n, u), z != null && h.push(
        po(n, z, N)
      ))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var hb = /\r\n?/g, vb = /\u0000|\uFFFD/g;
  function qh(e) {
    return (typeof e == "string" ? e : "" + e).replace(hb, `
`).replace(vb, "");
  }
  function Ih(e, t) {
    return t = qh(t), qh(e) === t;
  }
  function Xe(e, t, n, l, r, u) {
    switch (n) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Hl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Hl(e, "" + l);
        else return;
        break;
      case "className":
        tr(e, "class", l);
        break;
      case "tabIndex":
        tr(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        tr(e, n, l);
        break;
      case "style":
        Ud(e, l, u);
        return;
      case "data":
        if (t !== "object") {
          tr(e, "data", l);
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
        l = nr(l), e.setAttribute(n, l);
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
          typeof u == "function" && (n === "formAction" ? (t !== "input" && Xe(e, t, "name", r.name, r, null), Xe(
            e,
            t,
            "formEncType",
            r.formEncType,
            r,
            null
          ), Xe(
            e,
            t,
            "formMethod",
            r.formMethod,
            r,
            null
          ), Xe(
            e,
            t,
            "formTarget",
            r.formTarget,
            r,
            null
          )) : (Xe(e, t, "encType", r.encType, r, null), Xe(e, t, "method", r.method, r, null), Xe(e, t, "target", r.target, r, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = nr(l), e.setAttribute(n, l);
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
        n = nr(l), e.setAttributeNS(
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
        we("beforetoggle", e), we("toggle", e), er(e, "popover", l);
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
        er(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = zy.get(n) || n, er(e, n, l);
        else return;
    }
    Le = !0;
  }
  function tf(e, t, n, l, r, u) {
    switch (n) {
      case "style":
        Ud(e, l, u);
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
        if (typeof l == "string") Hl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Hl(e, "" + l);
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
        if (!Nd.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (r = n.endsWith("Capture"), u = n.slice(2, r ? n.length - 7 : void 0), t = e[Ft] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, r), typeof l == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, l, r);
              break e;
            }
            Le = !0, n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : er(e, n, l);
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
                  Xe(e, t, u, h, n, null);
              }
          }
        r && Xe(e, t, "srcSet", n.srcSet, n, null), l && Xe(e, t, "src", n.src, n, null);
        return;
      case "input":
        we("invalid", e);
        var b = u = h = r = null, N = null, z = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var V = n[l];
            if (V != null)
              switch (l) {
                case "name":
                  r = V;
                  break;
                case "type":
                  h = V;
                  break;
                case "checked":
                  N = V;
                  break;
                case "defaultChecked":
                  z = V;
                  break;
                case "value":
                  u = V;
                  break;
                case "defaultValue":
                  b = V;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (V != null)
                    throw Error(s(137, t));
                  break;
                default:
                  Xe(e, t, l, V, n, null);
              }
          }
        Rd(
          e,
          u,
          b,
          N,
          z,
          h,
          r,
          !1
        );
        return;
      case "select":
        we("invalid", e), l = h = u = null;
        for (r in n)
          if (n.hasOwnProperty(r) && (b = n[r], b != null))
            switch (r) {
              case "value":
                u = b;
                break;
              case "defaultValue":
                h = b;
                break;
              case "multiple":
                l = b;
              default:
                Xe(e, t, r, b, n, null);
            }
        t = u, n = h, e.multiple = !!l, t != null ? Bl(e, !!l, t, !1) : n != null && Bl(e, !!l, n, !0);
        return;
      case "textarea":
        we("invalid", e), u = r = l = null;
        for (h in n)
          if (n.hasOwnProperty(h) && (b = n[h], b != null))
            switch (h) {
              case "value":
                l = b;
                break;
              case "defaultValue":
                r = b;
                break;
              case "children":
                u = b;
                break;
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(s(91));
                break;
              default:
                Xe(e, t, h, b, n, null);
            }
        zd(e, l, r, u);
        return;
      case "option":
        for (N in n)
          if (n.hasOwnProperty(N) && (l = n[N], l != null))
            switch (N) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Xe(e, t, N, l, n, null);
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
        for (l = 0; l < vo.length; l++)
          we(vo[l], e);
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
        for (z in n)
          if (n.hasOwnProperty(z) && (l = n[z], l != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                Xe(e, t, z, l, n, null);
            }
        return;
      default:
        if (au(t)) {
          for (V in n)
            n.hasOwnProperty(V) && (l = n[V], l !== void 0 && tf(
              e,
              t,
              V,
              l,
              n,
              void 0
            ));
          return;
        }
    }
    for (b in n)
      n.hasOwnProperty(b) && (l = n[b], l != null && Xe(e, t, b, l, n, null));
  }
  var pb = {};
  function yb(e, t, n, l) {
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
        var r = null, u = null, h = null, b = null, N = null, z = null, V = null;
        for (H in n) {
          var P = n[H];
          if (n.hasOwnProperty(H) && P != null)
            switch (H) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                N = P;
              default:
                l.hasOwnProperty(H) || Xe(e, t, H, null, l, P);
            }
        }
        for (var R in l) {
          var H = l[R];
          if (P = n[R], l.hasOwnProperty(R) && (H != null || P != null))
            switch (R) {
              case "type":
                H !== P && (Le = !0), u = H;
                break;
              case "name":
                H !== P && (Le = !0), r = H;
                break;
              case "checked":
                H !== P && (Le = !0), z = H;
                break;
              case "defaultChecked":
                H !== P && (Le = !0), V = H;
                break;
              case "value":
                H !== P && (Le = !0), h = H;
                break;
              case "defaultValue":
                H !== P && (Le = !0), b = H;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (H != null)
                  throw Error(s(137, t));
                break;
              default:
                H !== P && Xe(
                  e,
                  t,
                  R,
                  H,
                  l,
                  P
                );
            }
        }
        tu(
          e,
          h,
          b,
          N,
          z,
          V,
          u,
          r
        );
        return;
      case "select":
        H = h = b = R = null;
        for (u in n)
          if (N = n[u], n.hasOwnProperty(u) && N != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                H = N;
              default:
                l.hasOwnProperty(u) || Xe(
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
                u !== N && (Le = !0), R = u;
                break;
              case "defaultValue":
                u !== N && (Le = !0), b = u;
                break;
              case "multiple":
                u !== N && (Le = !0), h = u;
              default:
                u !== N && Xe(
                  e,
                  t,
                  r,
                  u,
                  l,
                  N
                );
            }
        t = b, n = h, l = H, R != null ? Bl(e, !!n, R, !1) : !!l != !!n && (t != null ? Bl(e, !!n, t, !0) : Bl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        H = R = null;
        for (b in n)
          if (r = n[b], n.hasOwnProperty(b) && r != null && !l.hasOwnProperty(b))
            switch (b) {
              case "value":
                break;
              case "children":
                break;
              default:
                Xe(e, t, b, null, l, r);
            }
        for (h in l)
          if (r = l[h], u = n[h], l.hasOwnProperty(h) && (r != null || u != null))
            switch (h) {
              case "value":
                r !== u && (Le = !0), R = r;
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
                r !== u && Xe(e, t, h, r, l, u);
            }
        jd(e, R, H);
        return;
      case "option":
        for (var se in n)
          if (R = n[se], n.hasOwnProperty(se) && R != null && !l.hasOwnProperty(se))
            switch (se) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Xe(
                  e,
                  t,
                  se,
                  null,
                  l,
                  R
                );
            }
        for (N in l)
          if (R = l[N], H = n[N], l.hasOwnProperty(N) && R !== H && (R != null || H != null))
            switch (N) {
              case "selected":
                R !== H && (Le = !0), e.selected = R && typeof R != "function" && typeof R != "symbol";
                break;
              default:
                Xe(
                  e,
                  t,
                  N,
                  R,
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
        for (var ve in n)
          R = n[ve], n.hasOwnProperty(ve) && R != null && !l.hasOwnProperty(ve) && Xe(e, t, ve, null, l, R);
        for (z in l)
          if (R = l[z], H = n[z], l.hasOwnProperty(z) && R !== H && (R != null || H != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(s(137, t));
                break;
              default:
                Xe(
                  e,
                  t,
                  z,
                  R,
                  l,
                  H
                );
            }
        return;
      default:
        if (au(t)) {
          for (var De in n)
            R = n[De], n.hasOwnProperty(De) && R !== void 0 && !l.hasOwnProperty(De) && tf(
              e,
              t,
              De,
              void 0,
              l,
              R
            );
          for (V in l)
            R = l[V], H = n[V], !l.hasOwnProperty(V) || R === H || R === void 0 && H === void 0 || tf(
              e,
              t,
              V,
              R,
              l,
              H
            );
          return;
        }
    }
    for (var j in n)
      R = n[j], n.hasOwnProperty(j) && R != null && !l.hasOwnProperty(j) && Xe(e, t, j, null, l, R);
    for (P in l)
      R = l[P], H = n[P], !l.hasOwnProperty(P) || R === H || R == null && H == null || Xe(e, t, P, R, l, H);
  }
  function Vh(e) {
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
  function bb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var r = n[l], u = r.transferSize, h = r.initiatorType, b = r.duration;
        if (u && b && Vh(h)) {
          for (h = 0, b = r.responseEnd, l += 1; l < n.length; l++) {
            var N = n[l], z = N.startTime;
            if (z > b) break;
            var V = N.transferSize, P = N.initiatorType;
            V && Vh(P) && (N = N.responseEnd, h += V * (N < b ? 1 : (b - z) / (N - z)));
          }
          if (--l, t += 8 * (u + h) / (r.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var nf = null, af = null;
  function yo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Gh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Yh(e, t) {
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
  function Xh(e, t, n, l) {
    return n = yo(
      n
    ).createElement(e), n[Nt] = l, n[Ft] = t, wt(n, e, t), St(n), n;
  }
  function lf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var of = null;
  function xb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === of ? !1 : (of = e, !0) : (of = null, !1);
  }
  var rf = typeof setTimeout == "function" ? setTimeout : void 0, Sb = typeof clearTimeout == "function" ? clearTimeout : void 0, Kh = typeof Promise == "function" ? Promise : void 0, Qh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : rf, Eb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Kh < "u" ? function(e) {
    return Kh.resolve(null).then(e).catch(_b);
  } : rf;
  function _b(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ka(e) {
    return e === "head";
  }
  function Zh(e, t) {
    var n = t, l = 0;
    do {
      var r = n.nextSibling;
      if (e.removeChild(n), r && r.nodeType === 8)
        if (n = r.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(r), _i(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          hf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, hf(n);
          for (var u = n.firstChild; u; ) {
            var h = u.nextSibling, b = u.nodeName;
            u[zi] || b === "SCRIPT" || b === "STYLE" || b === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = h;
          }
        } else
          n === "body" && hf(e.ownerDocument.body);
      n = r;
    } while (n);
    _i(t);
  }
  function Fh(e, t) {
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
  function Ph(e, t, n) {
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
  function Jh(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Cb(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function sf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return Cb(t, n, e);
  }
  function Ab(e) {
    return e.documentElement.clientHeight;
  }
  function Tb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Nb(e, t, n, l, r, u, h, b, N) {
    var z = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var V = z.startViewTransition({
        update: function() {
          var R = z.defaultView, H = R.navigation && R.navigation.transition, se = z.fonts.status;
          l();
          var ve = [];
          if (se === "loaded" && (Ab(z), z.fonts.status === "loading" && ve.push(z.fonts.ready)), se = ve.length, e !== null)
            for (var De = e.suspenseyImages, j = 0, D = 0; D < De.length; D++) {
              var U = De[D];
              if (!U.complete) {
                var F = U.getBoundingClientRect();
                if (0 < F.bottom && 0 < F.right && F.top < R.innerHeight && F.left < R.innerWidth) {
                  if (j += bv(U), j > fs) {
                    ve.length = se;
                    break;
                  }
                  U = new Promise(
                    Tb.bind(U)
                  ), ve.push(U);
                }
              }
            }
          if (0 < ve.length)
            return R = Promise.race([
              Promise.all(ve),
              new Promise(function(ge) {
                return setTimeout(ge, 500);
              })
            ]).then(r, r), (H ? Promise.allSettled([H.finished, R]) : R).then(u, u);
          if (r(), H)
            return H.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      z.__reactViewTransition = V;
      var P = [];
      return V.ready.then(
        function() {
          for (var R = z.documentElement.getAnimations({
            subtree: !0
          }), H = 0; H < R.length; H++) {
            var se = R[H], ve = se.effect, De = ve.pseudoElement;
            if (De != null && De.startsWith("::view-transition")) {
              P.push(se), se = ve.getKeyframes();
              for (var j = De = void 0, D = !0, U = 0; U < se.length; U++) {
                var F = se[U], ge = F.width;
                if (De === void 0) De = ge;
                else if (De !== ge) {
                  D = !1;
                  break;
                }
                if (ge = F.height, j === void 0) j = ge;
                else if (j !== ge) {
                  D = !1;
                  break;
                }
                delete F.width, delete F.height, F.transform === "none" && delete F.transform;
              }
              D && De !== void 0 && j !== void 0 && (ve.setKeyframes(se), D = getComputedStyle(
                ve.target,
                ve.pseudoElement
              ), D.width !== De || D.height !== j) && (D = se[0], D.width = De, D.height = j, D = se[se.length - 1], D.width = De, D.height = j, ve.setKeyframes(se));
            }
          }
          h();
        },
        function(R) {
          z.__reactViewTransition === V && (z.__reactViewTransition = null);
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
      ), V.finished.finally(function() {
        for (var R = 0; R < P.length; R++)
          P[R].cancel();
        z.__reactViewTransition === V && (z.__reactViewTransition = null), b();
      }), V;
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
  function Wh(e) {
    return {
      name: e,
      group: new Tl("group", e),
      imagePair: new Tl("image-pair", e),
      old: new Tl("old", e),
      new: new Tl("new", e)
    };
  }
  function gn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  gn.prototype.addEventListener = function(e, t, n) {
    var l = null, r = null;
    if (!(n != null && typeof n != "boolean" && (l = n.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (tv(u, e, t, n) === -1) {
        var h = this, b = t;
        n != null && typeof n != "boolean" && n.once === !0 && (b = function(N) {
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
        ), l.addEventListener("abort", r, { once: !0 }), r = l.removeEventListener.bind(l, "abort", r)), l = pi(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: b,
          cleanup: r
        }), y(
          this._fragmentFiber.child,
          !1,
          Mb,
          e,
          b,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Mb(e, t, n, l) {
    return $(e).addEventListener(
      t,
      n,
      l
    ), !1;
  }
  gn.prototype.removeEventListener = function(e, t, n) {
    var l = this._eventListeners;
    if (l !== null && (t = tv(
      l,
      e,
      t,
      n
    ), t !== -1)) {
      var r = l[t];
      n = r.attachedListener;
      var u = r.cleanup;
      r = pi(r.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        Db,
        e,
        n,
        r
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function Db(e, t, n, l) {
    return $(e).removeEventListener(
      t,
      n,
      l
    ), !1;
  }
  function pi(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function ev(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function tv(e, t, n, l) {
    if (e.length === 0) return -1;
    l = ev(l);
    for (var r = 0; r < e.length; r++) {
      var u = e[r];
      if (u.type === t && u.listener === n && ev(u.optionsOrUseCapture) === l)
        return r;
    }
    return -1;
  }
  gn.prototype.dispatchEvent = function(e) {
    var t = x(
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
            pi(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), n)
        for (r = 0; r < n.length; r++)
          u = n[r], l.removeEventListener(
            u.type,
            u.attachedListener,
            pi(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, gn.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      nv,
      e,
      void 0,
      void 0
    );
  };
  function nv(e, t) {
    return e.tag === 6 ? !1 : (e = $(e), qb(e, t));
  }
  gn.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      uf,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !nv(t[n], e); n--) ;
  };
  function uf(e, t) {
    return t.push(e), !1;
  }
  gn.prototype.blur = function() {
    var e = x(
      this._fragmentFiber
    );
    e !== null && (e = $(e), e = yo(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      kb,
      e,
      void 0,
      void 0
    ));
  };
  function kb(e, t) {
    return e.tag === 6 ? !1 : (e = $(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  gn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Ob,
      e,
      void 0,
      void 0
    );
  };
  function Ob(e, t) {
    return e.tag === 6 || (e = $(e), t.observe(e)), !1;
  }
  gn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        wb,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < Rn.length; n++) {
        var l = Rn[n];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : Rn[t++] = l;
      }
      Rn.length = t;
    }
  };
  function wb(e, t) {
    return e.tag === 6 || (e = $(e), t.unobserve(e)), !1;
  }
  var Rn = [], cf = !1;
  function Rb(e, t, n) {
    Rn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), cf || (cf = !0, Ib(function() {
      cf = !1;
      var l = Rn;
      Rn = [];
      for (var r = 0; r < l.length; r++) {
        var u = l[r];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  gn.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      jb,
      e,
      void 0,
      void 0
    ), e;
  };
  function jb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = $(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  gn.prototype.getRootNode = function(e) {
    var t = x(
      this._fragmentFiber
    );
    return t === null ? this : $(t).getRootNode(e);
  }, gn.prototype.compareDocumentPosition = function(e) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    y(
      this._fragmentFiber.child,
      !1,
      uf,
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
      return n === e ? r = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = k(t)[1], n === null ? r = Node.DOCUMENT_POSITION_PRECEDING : (e = $(n).compareDocumentPosition(
        e
      ), r = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), r |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = $(n[0]), r = $(n[n.length - 1]);
    var u = S(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var h = t.compareDocumentPosition(e), b = r.compareDocumentPosition(e), N = h & Node.DOCUMENT_POSITION_CONTAINED_BY || b & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return b = l && u && h & Node.DOCUMENT_POSITION_FOLLOWING && b & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && r === e || N || b ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && r === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : h, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || zb(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function zb(e, t, n, l, r) {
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
        for (u = t, t = x(t); u !== null; ) {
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
      A,
      u,
      n
    ), u = J, J = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = q(
      l,
      u,
      w
    ), t === null ? t = !1 : (y(
      t,
      !0,
      I,
      u,
      l
    ), u = J, C = J = null, t = u !== null)), t) : !1;
  }
  function av(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  gn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(s(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      uf,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var l = k(
        this._fragmentFiber
      );
      if (l = n ? l[1] || l[0] || x(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = $(l), av(e, n);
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
      r.tag === 6 ? (r = $(r), av(r, n)) : $(r).scrollIntoView(e), l += n ? -1 : 1;
    }
  };
  function $b(e, t) {
    return e = $(e), lv(e, t), !1;
  }
  function lv(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function iv(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = n[l];
        e.addEventListener(
          r.type,
          r.attachedListener,
          pi(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var h = 0, b = 0; b < Rn.length; b++) {
        var N = Rn[b];
        (N.fragmentInstance !== t || N.observer !== u || N.instance !== e) && (Rn[h++] = N);
      }
      Rn.length = h, u.observe(e);
    }), lv(e, t));
  }
  function Ub(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = n[l];
        e.removeEventListener(
          r.type,
          r.attachedListener,
          pi(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? Rb(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function ff(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ff(n), Wo(n);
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
  function Lb(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var r = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[zi])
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
      if (e = Cn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Bb(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function ov(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function df(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function mf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Hb(e, t) {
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
  function Cn(e) {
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
  var gf = null;
  function rv(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Cn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function sv(e) {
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
  function qb(e, t) {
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
  function Ib(e) {
    Qh(function() {
      Qh(function(t) {
        return e(t);
      });
    });
  }
  function uv(e, t, n) {
    switch (t = yo(n), e) {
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
  function cv(e, t, n) {
    for (var l in n) {
      var r = n[l];
      n.hasOwnProperty(l) && r != null && Xe(e, t, l, null, pb, r);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === qn && (e.onclick = null), Wo(e);
  }
  function hf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Wo(e);
  }
  var An = /* @__PURE__ */ new Map(), fv = /* @__PURE__ */ new Set();
  function bo(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var ya = pe.d;
  pe.d = {
    f: Vb,
    r: Gb,
    D: Yb,
    C: Xb,
    L: Kb,
    m: Qb,
    X: Fb,
    S: Zb,
    M: Pb
  };
  function Vb() {
    var e = ya.f(), t = ns();
    return e || t;
  }
  function Gb(e) {
    var t = $l(e);
    t !== null && t.tag === 5 && t.type === "form" ? mg(t) : ya.r(e);
  }
  var yi = typeof document > "u" ? null : document;
  function dv(e, t, n) {
    var l = yi;
    if (l && typeof t == "string" && t) {
      var r = pn(t);
      r = 'link[rel="' + e + '"][href="' + r + '"]', typeof n == "string" && (r += '[crossorigin="' + n + '"]'), fv.has(r) || (fv.add(r), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(r) === null && (t = l.createElement("link"), wt(t, "link", e), St(t), l.head.appendChild(t)));
    }
  }
  function Yb(e) {
    ya.D(e), dv("dns-prefetch", e, null);
  }
  function Xb(e, t) {
    ya.C(e, t), dv("preconnect", e, t);
  }
  function Kb(e, t, n) {
    ya.L(e, t, n);
    var l = yi;
    if (l && e && t) {
      var r = 'link[rel="preload"][as="' + pn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (r += '[imagesrcset="' + pn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (r += '[imagesizes="' + pn(
        n.imageSizes
      ) + '"]')) : r += '[href="' + pn(e) + '"]';
      var u = r;
      switch (t) {
        case "style":
          u = bi(e);
          break;
        case "script":
          u = xi(e);
      }
      if (!(An.has(u) || (e = M(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), An.set(u, e), l.querySelector(r) !== null || t === "style" && l.querySelector(xo(u)) || t === "script" && l.querySelector(So(u))))) {
        var h = l.createElement("link");
        wt(h, "link", e), t === "style" && (h[Jo] = !0, h.onload = h.onerror = function() {
          Ad(h);
        }), St(h), l.head.appendChild(h);
      }
    }
  }
  function Qb(e, t) {
    ya.m(e, t);
    var n = yi;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", r = 'link[rel="modulepreload"][as="' + pn(l) + '"][href="' + pn(e) + '"]', u = r;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = xi(e);
      }
      if (!An.has(u) && (e = M({ rel: "modulepreload", href: e }, t), An.set(u, e), n.querySelector(r) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(So(u)))
              return;
        }
        l = n.createElement("link"), wt(l, "link", e), St(l), n.head.appendChild(l);
      }
    }
  }
  function Zb(e, t, n) {
    ya.S(e, t, n);
    var l = yi;
    if (l && e) {
      var r = Ul(l).hoistableStyles, u = bi(e);
      t = t || "default";
      var h = r.get(u);
      if (!h) {
        var b = { loading: 0, preload: null };
        if (h = l.querySelector(
          xo(u)
        ))
          b.loading = 5;
        else {
          e = M(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = An.get(u)) && vf(e, n);
          var N = h = l.createElement("link");
          St(N), wt(N, "link", e), N._p = new Promise(function(z, V) {
            N.onload = z, N.onerror = V;
          }), N.addEventListener("load", function() {
            b.loading |= 1;
          }), N.addEventListener("error", function() {
            b.loading |= 2;
          }), b.loading |= 4, us(h, t, l);
        }
        h = {
          type: "stylesheet",
          instance: h,
          count: 1,
          state: b
        }, r.set(u, h);
      }
    }
  }
  function Fb(e, t) {
    ya.X(e, t);
    var n = yi;
    if (n && e) {
      var l = Ul(n).hoistableScripts, r = xi(e), u = l.get(r);
      u || (u = n.querySelector(So(r)), u || (e = M({ src: e, async: !0 }, t), (t = An.get(r)) && pf(e, t), u = n.createElement("script"), St(u), wt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(r, u));
    }
  }
  function Pb(e, t) {
    ya.M(e, t);
    var n = yi;
    if (n && e) {
      var l = Ul(n).hoistableScripts, r = xi(e), u = l.get(r);
      u || (u = n.querySelector(So(r)), u || (e = M({ src: e, async: !0, type: "module" }, t), (t = An.get(r)) && pf(e, t), u = n.createElement("script"), St(u), wt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(r, u));
    }
  }
  function mv(e, t, n, l) {
    var r = (r = Ut.current) ? bo(r) : null;
    if (!r) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = bi(n.href), t = Ul(
          r
        ).hoistableStyles, l = t.get(n), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = bi(n.href);
          var u = Ul(
            r
          ).hoistableStyles, h = u.get(e);
          if (h || (r = r.ownerDocument || r, h = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, h), (u = r.querySelector(
            xo(e)
          )) ? u._p || (h.instance = u, h.state.loading = 5) : (u = An.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, An.set(e, u)), Jb(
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
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = xi(n), t = Ul(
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
  function bi(e) {
    return 'href="' + pn(e) + '"';
  }
  function xo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function gv(e) {
    return M({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Jb(e, t, n, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Jo] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Jo] = !0, t.onload = t.onerror = Ad.bind(null, t), wt(t, "link", n), St(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function xi(e) {
    return '[src="' + pn(e) + '"]';
  }
  function So(e) {
    return "script[async]" + e;
  }
  function hv(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + pn(n.href) + '"]'
          );
          if (l)
            return t.instance = l, St(l), l;
          var r = M({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), St(l), wt(l, "style", r), us(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          r = bi(n.href);
          var u = e.querySelector(
            xo(r)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, St(u), u;
          l = gv(n), (r = An.get(r)) && vf(l, r), u = (e.ownerDocument || e).createElement("link"), St(u);
          var h = u;
          return h._p = new Promise(function(b, N) {
            h.onload = b, h.onerror = N;
          }), wt(u, "link", l), t.state.loading |= 4, us(u, n.precedence, e), t.instance = u;
        case "script":
          return u = xi(n.src), (r = e.querySelector(
            So(u)
          )) ? (t.instance = r, St(r), r) : (l = n, (r = An.get(u)) && (l = M({}, n), pf(l, r)), e = e.ownerDocument || e, r = e.createElement("script"), St(r), wt(r, "link", l), e.head.appendChild(r), t.instance = r);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, us(l, n.precedence, e));
    return t.instance;
  }
  function us(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), r = l.length ? l[l.length - 1] : null, u = r, h = 0; h < l.length; h++) {
      var b = l[h];
      if (b.dataset.precedence === t) u = b;
      else if (u !== r) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function vf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function pf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var cs = null;
  function vv(e, t, n) {
    if (cs === null) {
      var l = /* @__PURE__ */ new Map(), r = cs = /* @__PURE__ */ new Map();
      r.set(n, l);
    } else
      r = cs, l = r.get(n), l || (l = /* @__PURE__ */ new Map(), r.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), r = 0; r < n.length; r++) {
      var u = n[r];
      if (!(u[zi] || u[Nt] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var h = u.getAttribute(t) || "";
        h = e + h;
        var b = l.get(h);
        b ? b.push(u) : l.set(h, [u]);
      }
    }
    return l;
  }
  function yf(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Wb(e, t, n) {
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
  function pv(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function yv(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function bv(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function xv(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += bv(t), e.suspenseyImages.push(t)), e = nx.bind(e), t.decode().then(e, e));
  }
  function ex(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var r = bi(l.href), u = t.querySelector(
          xo(r)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Eo.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, St(u);
          return;
        }
        u = t.ownerDocument || t, l = gv(l), (r = An.get(r)) && vf(l, r), u = u.createElement("link"), St(u);
        var h = u;
        h._p = new Promise(function(b, N) {
          h.onload = b, h.onerror = N;
        }), wt(u, "link", l), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Eo.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var fs = 0;
  function tx(e, t) {
    return e.stylesheets && e.count === 0 && ms(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && ms(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && fs === 0 && (fs = 62500 * bb());
      var r = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ms(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > fs ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(r);
      };
    } : null;
  }
  function Sv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ms(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Eo() {
    this.count--, Sv(this);
  }
  function nx() {
    this.imgCount--, Sv(this);
  }
  var ds = null;
  function ms(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, ds = /* @__PURE__ */ new Map(), t.forEach(ax, e), ds = null, Eo.call(e));
  }
  function ax(e, t) {
    if (!(t.state.loading & 4)) {
      var n = ds.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), ds.set(e, n);
        for (var r = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < r.length; u++) {
          var h = r[u];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (n.set(h.dataset.precedence, h), l = h);
        }
        l && n.set(null, l);
      }
      r = t.instance, h = r.getAttribute("data-precedence"), u = n.get(h) || l, u === l && n.set(null, r), n.set(h, r), this.count++, l = Eo.bind(this), r.addEventListener("load", l), r.addEventListener("error", l), u ? u.parentNode.insertBefore(r, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(r, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Si = {
    $$typeof: ce,
    Provider: null,
    Consumer: null,
    _currentValue: Ce,
    _currentValue2: Ce,
    _threadCount: 0
  };
  function lx(e, t, n, l, r, u, h, b, N) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ps(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ps(0), this.hiddenUpdates = Ps(null), this.identifierPrefix = l, this.onUncaughtError = r, this.onCaughtError = u, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = N, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ev(e, t, n, l, r, u, h, b, N, z, V, P) {
    return e = new lx(
      e,
      t,
      n,
      h,
      N,
      z,
      V,
      P,
      b
    ), t = 1, u === !0 && (t |= 24), u = Pt(3, null, null, t), e.current = u, u.stateNode = e, t = wu(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, $u(u), e;
  }
  function _v(e) {
    return e ? (e = Kl, e) : Kl;
  }
  function Cv(e, t, n, l, r, u) {
    r = _v(r), l.context === null ? l.context = r : l.pendingContext = r, l = za(t), l.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = $a(e, l, t), n !== null && (tn(n, e, t), Ji(n, e, t));
  }
  function Av(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function bf(e, t) {
    Av(e, t), (e = e.alternate) && Av(e, t);
  }
  function Tv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ul(e, 67108864);
      t !== null && tn(t, e, 67108864), bf(e, 67108864);
    }
  }
  function Nv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = mn();
      t = Js(t);
      var n = ul(e, t);
      n !== null && tn(n, e, t), bf(e, t);
    }
  }
  var Ei = !0;
  function ix(e, t, n, l) {
    var r = ie.T;
    ie.T = null;
    var u = pe.p;
    try {
      pe.p = 2, xf(e, t, n, l);
    } finally {
      pe.p = u, ie.T = r;
    }
  }
  function ox(e, t, n, l) {
    var r = ie.T;
    ie.T = null;
    var u = pe.p;
    try {
      pe.p = 8, xf(e, t, n, l);
    } finally {
      pe.p = u, ie.T = r;
    }
  }
  function xf(e, t, n, l) {
    if (Ei) {
      var r = Sf(l);
      if (r === null)
        ef(
          e,
          t,
          l,
          gs,
          n
        ), Dv(e, l);
      else if (sx(
        r,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (Dv(e, l), t & 4 && -1 < rx.indexOf(e)) {
        for (; r !== null; ) {
          var u = $l(r);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var h = Hn(u.pendingLanes);
                  if (h !== 0) {
                    var b = u;
                    for (b.pendingLanes |= 2, b.entangledLanes |= 2; h; ) {
                      var N = 1 << 31 - It(h);
                      b.entanglements[1] |= N, h &= ~N;
                    }
                    Pn(u), (qe & 6) === 0 && (Wr = Y() + 500, ho(0));
                  }
                }
                break;
              case 31:
              case 13:
                b = ul(u, 2), b !== null && tn(b, u, 2), ns(), bf(u, 2);
            }
          if (u = Sf(l), u === null && ef(
            e,
            t,
            l,
            gs,
            n
          ), u === r) break;
          r = u;
        }
        r !== null && l.stopPropagation();
      } else
        ef(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function Sf(e) {
    return e = iu(e), Ef(e);
  }
  var gs = null;
  function Ef(e) {
    if (gs = null, e = il(e), e !== null) {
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
    return gs = e, null;
  }
  function Mv(e) {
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
        switch (le()) {
          case re:
            return 2;
          case Ne:
            return 8;
          case Ie:
          case bt:
            return 32;
          case Pe:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var _f = !1, Qa = null, Za = null, Fa = null, _o = /* @__PURE__ */ new Map(), Co = /* @__PURE__ */ new Map(), Pa = [], rx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Dv(e, t) {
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
        _o.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Co.delete(t.pointerId);
    }
  }
  function Ao(e, t, n, l, r, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [r]
    }, t !== null && (t = $l(t), t !== null && Tv(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, r !== null && t.indexOf(r) === -1 && t.push(r), e);
  }
  function sx(e, t, n, l, r) {
    switch (t) {
      case "focusin":
        return Qa = Ao(
          Qa,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "dragenter":
        return Za = Ao(
          Za,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "mouseover":
        return Fa = Ao(
          Fa,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "pointerover":
        var u = r.pointerId;
        return _o.set(
          u,
          Ao(
            _o.get(u) || null,
            e,
            t,
            n,
            l,
            r
          )
        ), !0;
      case "gotpointercapture":
        return u = r.pointerId, Co.set(
          u,
          Ao(
            Co.get(u) || null,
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
  function kv(e) {
    var t = il(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, Ed(e.priority, function() {
              Nv(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Ed(e.priority, function() {
              Nv(n);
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
  function hs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Sf(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        lu = l, n.target.dispatchEvent(l), lu = null;
      } else
        return t = $l(n), t !== null && Tv(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Ov(e, t, n) {
    hs(e) && n.delete(t);
  }
  function ux() {
    _f = !1, Qa !== null && hs(Qa) && (Qa = null), Za !== null && hs(Za) && (Za = null), Fa !== null && hs(Fa) && (Fa = null), _o.forEach(Ov), Co.forEach(Ov);
  }
  function vs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, _f || (_f = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      ux
    )));
  }
  var ps = null;
  function wv(e) {
    ps !== e && (ps = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        ps === e && (ps = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], r = e[t + 2];
          if (typeof l != "function") {
            if (Ef(l || n) === null)
              continue;
            break;
          }
          var u = $l(n);
          u !== null && (e.splice(t, 3), t -= 3, ac(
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
  function _i(e) {
    function t(N) {
      return vs(N, e);
    }
    Qa !== null && vs(Qa, e), Za !== null && vs(Za, e), Fa !== null && vs(Fa, e), _o.forEach(t), Co.forEach(t);
    for (var n = 0; n < Pa.length; n++) {
      var l = Pa[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Pa.length && (n = Pa[0], n.blockedOn === null); )
      kv(n), n.blockedOn === null && Pa.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var r = n[l], u = n[l + 1], h = r[Ft] || null;
        if (typeof u == "function")
          h || wv(n);
        else if (h) {
          var b = null;
          if (u && u.hasAttribute("formAction")) {
            if (r = u, h = u[Ft] || null)
              b = h.formAction;
            else if (Ef(r) !== null) continue;
          } else b = h.action;
          typeof b == "function" ? n[l + 1] = b : (n.splice(l, 3), l -= 3), wv(n);
        }
      }
  }
  function Rv() {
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
  function Cf(e) {
    this._internalRoot = e;
  }
  ys.prototype.render = Cf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var n = t.current, l = mn();
    Cv(n, l, e, t, null, null);
  }, ys.prototype.unmount = Cf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Cv(e.current, 2, null, e, null, null), ns(), t[zl] = null;
    }
  };
  function ys(e) {
    this._internalRoot = e;
  }
  ys.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Sd();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Pa.length && t !== 0 && t < Pa[n].priority; n++) ;
      Pa.splice(n, 0, e), n === 0 && kv(e);
    }
  };
  var jv = o.version;
  if (jv !== "19.3.1")
    throw Error(
      s(
        527,
        jv,
        "19.3.1"
      )
    );
  pe.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = p(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var cx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ie,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var bs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!bs.isDisabled && bs.supportsFiber)
      try {
        hn = bs.inject(
          cx
        ), qt = bs;
      } catch {
      }
  }
  return wo.createRoot = function(e, t) {
    if (!c(e)) throw Error(s(299));
    var n = !1, l = "", r = _g, u = Cg, h = Ag;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (r = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError)), t = Ev(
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
      Rv
    ), e[zl] = t.current, Wc(e), new Cf(t);
  }, wo.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(s(299));
    var l = !1, r = "", u = _g, h = Cg, b = Ag, N = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (h = n.onCaughtError), n.onRecoverableError !== void 0 && (b = n.onRecoverableError), n.formState !== void 0 && (N = n.formState)), t = Ev(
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
      b,
      Rv
    ), t.context = _v(null), n = t.current, l = mn(), l = Js(l), r = za(l), r.callback = null, $a(n, r, l), n = l, t.current.lanes = n, ji(t, n), Pn(t), e[zl] = t.current, Wc(e), new ys(t);
  }, wo.version = "19.3.1", wo;
}
var bp;
function gC() {
  if (bp) return $f.exports;
  bp = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (o) {
        console.error(o);
      }
  }
  return a(), $f.exports = mC(), $f.exports;
}
var hC = gC();
const vC = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}[data-mvu-theme=hd2d]{--mvu-bg: #050d08;--mvu-surface: #08150d;--mvu-surface-2: #0c1d13;--mvu-border: rgba(0, 255, 102, .32);--mvu-text: #f4fce8;--mvu-muted: #9ec4ac;--mvu-accent: #00ff66;--mvu-accent-text: #041208;--mvu-ok: #00ff66;--mvu-warn: #ffcc00;--mvu-err: #ff2e55;--mvu-gold: #ffcc00;--mvu-gold-hi: #ffe97d;--mvu-cyan: #38f2ff;--mvu-inset: #030805}[data-mvu-theme=cyber]{--mvu-bg: #050814;--mvu-surface: #0a1024;--mvu-surface-2: #0f1833;--mvu-border: rgba(56, 242, 255, .34);--mvu-text: #eef6ff;--mvu-muted: #94a3b8;--mvu-accent: #38f2ff;--mvu-accent-text: #050814;--mvu-ok: #38f2ff;--mvu-warn: #f472b6;--mvu-err: #fb7185;--mvu-gold: #f472b6;--mvu-gold-hi: #fbcfe8;--mvu-cyan: #60a5fa;--mvu-inset: #03050c}[data-mvu-theme=parchment]{--mvu-bg: #14100b;--mvu-surface: #1c160f;--mvu-surface-2: #241c13;--mvu-border: rgba(217, 119, 6, .38);--mvu-text: #f5efe6;--mvu-muted: #c2b29f;--mvu-accent: #d97706;--mvu-accent-text: #14100b;--mvu-ok: #d97706;--mvu-warn: #eab308;--mvu-err: #ef4444;--mvu-gold: #eab308;--mvu-gold-hi: #fef08a;--mvu-cyan: #38bdf8;--mvu-inset: #0d0a07}.mvu-touch-btn{min-width:44px;min-height:44px;padding:0 12px;touch-action:manipulation}.mvu-btn-compact{padding:0 10px;font-size:12px}.mvu-btn-warn{background:#f0b90b29;border-color:var(--mvu-warn);color:var(--mvu-gold-hi, #fde18c)}.mvu-btn:disabled{opacity:.48;cursor:not-allowed}.mvu-drawer-tabs{display:flex;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg)}.mvu-drawer-tab{flex:1 1 0;min-height:44px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--mvu-muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 4px;touch-action:manipulation}.mvu-drawer-tab-active{color:var(--mvu-text);border-bottom-color:var(--mvu-accent);background:var(--mvu-surface)}.mvu-dpanel-stack{display:flex;flex-direction:column;gap:10px}.mvu-dpanel{border:1px solid var(--mvu-border);border-radius:10px;background:var(--mvu-bg);overflow:hidden}.mvu-dpanel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--mvu-surface-2);border-bottom:1px solid var(--mvu-border)}.mvu-dpanel-titles{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-title{margin:0;font-size:13px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-subtitle{margin:0;font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-feedback{margin:8px 10px 0;padding:6px 8px;border-radius:6px;border:1px solid var(--mvu-err);font-size:12px}.mvu-dpanel-body{padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-dpanel-section{display:flex;flex-direction:column;gap:8px}.mvu-dpanel-sec-title{font-size:11px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-dpanel-stat{display:flex;flex-direction:column;gap:4px}.mvu-dpanel-row,.mvu-dpanel-kv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.mvu-dpanel-label{color:var(--mvu-muted);font-weight:600}.mvu-dpanel-value{color:var(--mvu-text);font-weight:700}.mvu-dpanel-track{height:7px;border-radius:4px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);overflow:hidden}.mvu-dpanel-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-dpanel-fill-primary{background:var(--mvu-accent)}.mvu-dpanel-fill-warn{background:var(--mvu-warn)}.mvu-dpanel-fill-danger{background:var(--mvu-err)}.mvu-dpanel-tags,.mvu-dpanel-list{display:flex;flex-direction:column;gap:6px}.mvu-dpanel-tag-row,.mvu-dpanel-actions{display:flex;flex-wrap:wrap;gap:6px}.mvu-dpanel-action-wrap{display:inline-flex;align-items:center;gap:4px}.mvu-dpanel-text{margin:0;font-size:12px;line-height:18px;color:var(--mvu-text)}.mvu-dpanel-list-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--mvu-surface);border:1px solid var(--mvu-border)}.mvu-dpanel-list-info{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-item-name{font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-item-detail{font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-divider{border:none;border-top:1px dashed var(--mvu-border);margin:2px 0}.mvu-switch-label{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:12px;font-weight:600;cursor:pointer}.mvu-realm-list{display:flex;flex-direction:column;gap:6px}.mvu-realm-btn{display:flex;align-items:center;justify-content:space-between;width:100%}.mvu-realm-create{display:flex;gap:6px;align-items:center}.mvu-text-input{flex:1 1 auto;min-width:0;min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:13px}.mvu-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mvu-theme-btn{display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;width:100%}.mvu-theme-swatch{width:12px;height:12px;border-radius:3px;border:2px solid transparent;flex-shrink:0}.mvu-stage-cviews{padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-cview-host{border:1px solid var(--mvu-border);border-radius:8px;background:var(--mvu-surface);overflow:hidden}.mvu-cview-error{padding:8px 10px;font-size:12px;color:var(--mvu-err);background:#f6465d1f}.mvu-staged-bar{padding:6px 10px;border-top:1px solid var(--mvu-warn);background:var(--mvu-surface-2);display:flex;flex-direction:column;gap:6px}.mvu-staged-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-staged-summary-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 4px;border:none;background:transparent;color:var(--mvu-text);display:flex;align-items:center;gap:6px;cursor:pointer;text-align:left;font-family:inherit;font-size:12px}.mvu-staged-summary-text{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-staged-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.mvu-staged-item{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mvu-text)}.mvu-staged-item-text{min-width:0;word-break:break-word}.mvu-rich-msg{display:flex;flex-direction:column;gap:8px}.mvu-tag-frame{padding:2px;border-radius:6px;background:linear-gradient(135deg,var(--mvu-accent) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,var(--mvu-inset, var(--mvu-bg)) 100%)}.mvu-tag-frame-war{background:linear-gradient(135deg,var(--mvu-err) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,#3a0812 100%)}.mvu-tag-shell{background:var(--mvu-bg);border-radius:4px;overflow:hidden}.mvu-tag-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:var(--mvu-surface);border-bottom:1px dashed var(--mvu-border)}.mvu-tag-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-tag-gem{width:6px;height:6px;background:var(--mvu-accent);transform:rotate(45deg);flex-shrink:0}.mvu-tag-frame-war .mvu-tag-gem{background:var(--mvu-err)}.mvu-tag-body{padding:8px 10px;display:flex;flex-direction:column;gap:6px}.mvu-tag-check-group{display:flex;flex-direction:column;gap:4px}.mvu-tag-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mvu-tag-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:4px;background:var(--mvu-inset, var(--mvu-surface-2));border:1px solid var(--mvu-border);font-size:11px;font-weight:700;color:var(--mvu-muted);white-space:nowrap}.mvu-tag-pill-accent{border-color:var(--mvu-accent);color:var(--mvu-accent)}.mvu-tag-pill-gold{border-color:var(--mvu-gold, var(--mvu-warn));color:var(--mvu-gold-hi, var(--mvu-warn))}.mvu-tag-pill-crimson{border-color:var(--mvu-err);color:#ff859d}.mvu-tag-pill-cyan{border-color:var(--mvu-cyan, #38f2ff);color:var(--mvu-cyan, #38f2ff)}.mvu-tag-row{padding:6px 8px;background:var(--mvu-surface-2);border-left:3px solid var(--mvu-accent);display:flex;flex-direction:column;gap:3px}.mvu-tag-row-foe{border-left-color:var(--mvu-err)}.mvu-tag-row-gold{border-left-color:var(--mvu-gold, var(--mvu-warn))}.mvu-tag-row-muted{border-left-color:var(--mvu-muted);opacity:.88}.mvu-tag-row-top{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-tag-sub{font-size:11px;line-height:16px;color:var(--mvu-muted);word-break:break-word}.mvu-tag-track{height:6px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow:hidden;margin-top:2px}.mvu-tag-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-tag-fill-mid{background:var(--mvu-warn)}.mvu-tag-fill-foe{background:var(--mvu-err)}.mvu-tag-folded{width:100%;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--mvu-surface);border:1px dashed var(--mvu-border);border-radius:6px;color:var(--mvu-muted);font-family:inherit;font-size:12px;cursor:pointer;touch-action:manipulation}.mvu-time-slate{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);font-size:12px;font-weight:700;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-time-atmo-dusk{border-color:#f59e0b}.mvu-time-atmo-night{border-color:var(--mvu-cyan, #38f2ff)}.mvu-time-sep{color:var(--mvu-muted)}.mvu-time-loc{color:var(--mvu-text)}.mvu-director-card{border:1px dashed var(--mvu-border);border-radius:6px;background:var(--mvu-bg);overflow:hidden}.mvu-director-toggle{width:100%;min-height:44px;padding:6px 10px;border:none;background:transparent;color:var(--mvu-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:inherit;font-size:12px;cursor:pointer;text-align:left;touch-action:manipulation}.mvu-director-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}.mvu-director-preview{color:var(--mvu-muted);opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-director-body{padding:8px 10px;border-top:1px dashed var(--mvu-border);display:flex;flex-direction:column;gap:4px}.mvu-director-line{margin:0;font-size:12px;line-height:18px;color:var(--mvu-muted)}", pC = 24;
function yC(a) {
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
function bC(a) {
  var Z;
  const [o, i] = nt.useState(a.initialExpanded ?? !1), [s, c] = nt.useState(!1), [f, d] = nt.useState(!1), [m, g] = nt.useState(!1), [p, v] = nt.useState(op(a.theme)), [y, x] = nt.useState(""), [S, k] = nt.useState(
    a.initialMessages ?? [
      {
        id: "m3-boot",
        role: "system",
        text: "MVU Core Studio Shadow DOM Shell ready."
      }
    ]
  ), E = nt.useMemo(() => E_(), []), $ = nt.useRef(null), J = a.theme ? op(a.theme) : p, C = (L) => {
    var Q;
    v(L), (Q = a.onThemeChange) == null || Q.call(a, L);
  }, A = a.messages ?? S, I = Math.max(4, a.visibleWindowSize ?? pC), w = f ? 0 : Math.max(0, A.length - I), q = w > 0 ? A.slice(A.length - I) : A, M = (a.customViews ?? []).filter((L) => L.slot === "stage"), G = (a.customViews ?? []).filter((L) => L.slot === "drawer_tab"), te = a.syncStatus ?? "idle", ne = yC(te), oe = te === "sync_failed" || A.some((L) => L.role === "assistant" && L.status === "sync_failed"), X = (Z = [...A].reverse().find((L) => L.role === "assistant" && L.status === "sync_failed")) == null ? void 0 : Z.turnUid;
  nt.useEffect(() => {
    a.registerController({
      setExpanded: (L) => {
        var Q;
        i(L), (Q = a.onExpandChange) == null || Q.call(a, L);
      },
      clearMarkdownCache: () => {
        E.clear();
      }
    });
  }, [a.registerController, a.onExpandChange, E]), nt.useEffect(() => {
    if (!o) return;
    const L = window.visualViewport;
    if (!L) return;
    let Q = 0;
    const ue = () => {
      Q = 0;
      const de = $.current;
      de && (de.style.height = `${Math.round(L.height)}px`, de.style.top = `${Math.round(L.offsetTop)}px`);
    }, K = () => {
      Q === 0 && (Q = window.requestAnimationFrame(ue));
    };
    return ue(), L.addEventListener("resize", K), L.addEventListener("scroll", K), () => {
      L.removeEventListener("resize", K), L.removeEventListener("scroll", K), Q !== 0 && window.cancelAnimationFrame(Q);
    };
  }, [o]);
  const W = (L) => {
    var Q;
    i(L), L || c(!1), (Q = a.onExpandChange) == null || Q.call(a, L);
  }, fe = () => {
    var Q;
    const L = y.trim();
    L && (a.messages || k((ue) => [
      ...ue,
      { id: `msg-${Date.now()}-${ue.length}`, role: "user", text: L }
    ]), x(""), (Q = a.onSend) == null || Q.call(a, L));
  }, ce = (L) => {
    h_({
      key: L.key,
      shiftKey: L.shiftKey,
      isComposing: L.nativeEvent.isComposing,
      keyCode: L.keyCode,
      isCoarsePointer: v_(),
      externalKeyboardEnterSend: m
    }) && (L.preventDefault(), fe());
  };
  if (!o) {
    const L = te === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : te === "stale" || te === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ _.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "data-mvu-theme": J,
        "aria-label": "Open MVU Core Studio",
        onClick: () => W(!0),
        children: [
          /* @__PURE__ */ _.jsx("span", { className: L }),
          /* @__PURE__ */ _.jsx("span", { children: "MVU" })
        ]
      }
    );
  }
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      ref: $,
      className: "mvu-overlay",
      "data-mvu-overlay": "true",
      "data-mvu-theme": J,
      children: [
        /* @__PURE__ */ _.jsxs("header", { className: "mvu-header", children: [
          /* @__PURE__ */ _.jsxs("div", { className: "mvu-title-group", children: [
            /* @__PURE__ */ _.jsxs("div", { className: "mvu-title-row", children: [
              /* @__PURE__ */ _.jsx("h1", { className: "mvu-title", children: "MVU Core Studio" }),
              /* @__PURE__ */ _.jsx(
                "span",
                {
                  className: `mvu-pill mvu-pill-${ne.tone}`,
                  "data-mvu-sync-badge": te,
                  children: ne.label
                }
              )
            ] }),
            /* @__PURE__ */ _.jsx("p", { className: "mvu-subtitle", children: a.hostLabel })
          ] }),
          /* @__PURE__ */ _.jsxs("div", { className: "mvu-header-actions", children: [
            oe && a.onRetryFailed ? /* @__PURE__ */ _.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                "data-mvu-retry-badge": "true",
                onClick: () => {
                  var L;
                  return (L = a.onRetryFailed) == null ? void 0 : L.call(a, X);
                },
                children: "重试"
              }
            ) : null,
            /* @__PURE__ */ _.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm",
                "data-mvu-drawer-open": "true",
                onClick: () => c(!0),
                children: "抽屉"
              }
            ),
            /* @__PURE__ */ _.jsx(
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
        /* @__PURE__ */ _.jsx(
          J_,
          {
            summary: a.stageSummary ?? "等待状态初始化…",
            ...a.stageCues ? { cues: a.stageCues } : {},
            ...a.budgetWarning !== void 0 ? { budgetWarning: a.budgetWarning } : {},
            ...a.walNotice !== void 0 ? { walNotice: a.walNotice } : {}
          }
        ),
        M.length > 0 && a.createCustomViewBridge ? /* @__PURE__ */ _.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: M.map((L) => /* @__PURE__ */ _.jsx(
          Ey,
          {
            renderer: L,
            bridge: a.createCustomViewBridge(L)
          },
          L.id
        )) }) : null,
        /* @__PURE__ */ _.jsxs("main", { className: "mvu-feed", "data-mvu-feed": "true", children: [
          w > 0 ? /* @__PURE__ */ _.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ _.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-btn mvu-btn-sm",
              "data-mvu-expand-history": "true",
              onClick: () => d(!0),
              children: [
                "展开更早 ",
                w,
                " 条剧情"
              ]
            }
          ) }) : f && A.length > I ? /* @__PURE__ */ _.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ _.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-btn mvu-btn-sm",
              "data-mvu-collapse-history": "true",
              onClick: () => d(!1),
              children: [
                "收起历史剧情（仅看最近 ",
                I,
                " 条）"
              ]
            }
          ) }) : null,
          q.map((L) => {
            const Q = L.role === "user" ? "mvu-card mvu-card-user" : L.status === "sync_failed" ? "mvu-card mvu-card-failed" : "mvu-card";
            return /* @__PURE__ */ _.jsxs("article", { className: Q, "data-mvu-msg-role": L.role, children: [
              /* @__PURE__ */ _.jsxs("div", { className: "mvu-card-meta", children: [
                /* @__PURE__ */ _.jsx("span", { children: L.role }),
                L.status && L.role === "assistant" ? /* @__PURE__ */ _.jsx("span", { children: L.status === "sync_failed" && a.onRetryFailed ? /* @__PURE__ */ _.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                    onClick: () => {
                      var ue;
                      return (ue = a.onRetryFailed) == null ? void 0 : ue.call(a, L.turnUid);
                    },
                    children: "同步失败 · 重试"
                  }
                ) : L.status }) : null
              ] }),
              /* @__PURE__ */ _.jsx(
                I_,
                {
                  text: L.text,
                  cache: E,
                  ...a.enableStructuredCards !== void 0 ? { enableStructuredCards: a.enableStructuredCards } : {},
                  ...a.onSaveCharacter ? { onSaveCharacter: a.onSaveCharacter } : {}
                }
              )
            ] }, L.id);
          })
        ] }),
        a.stagedDraft ? /* @__PURE__ */ _.jsx(
          P_,
          {
            stagedDraft: a.stagedDraft,
            ...a.onDiscardStagedDraft ? { onDiscard: a.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ _.jsxs("footer", { className: "mvu-composer", children: [
          a.onSwipe ? /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: "mvu-btn",
              "data-mvu-swipe": "true",
              onClick: a.onSwipe,
              children: "重刷"
            }
          ) : null,
          /* @__PURE__ */ _.jsx(
            "textarea",
            {
              className: "mvu-textarea",
              "data-mvu-input": "true",
              rows: 2,
              value: y,
              placeholder: "输入行动指令…",
              onChange: (L) => x(L.target.value),
              onKeyDown: ce
            }
          ),
          /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              className: "mvu-btn mvu-btn-primary",
              "data-mvu-send": "true",
              onClick: fe,
              children: "发送"
            }
          )
        ] }),
        /* @__PURE__ */ _.jsx(
          tC,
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
            ...G.length > 0 ? { drawerCustomViews: G } : {},
            ...a.createCustomViewBridge ? { createCustomViewBridge: a.createCustomViewBridge } : {}
          }
        )
      ]
    }
  );
}
function xC(a, o) {
  const i = document.createElement("div");
  i.id = "mvu-core-studio-shadow-host", i.setAttribute("data-mvu-shadow-host", "true"), a.appendChild(i);
  const s = i.attachShadow({ mode: "open" }), c = document.createElement("style");
  c.textContent = vC, s.appendChild(c);
  const f = document.createElement("div");
  f.setAttribute("data-mvu-root", "true"), s.appendChild(f);
  const d = (x) => {
    x.stopPropagation();
  };
  i.addEventListener("keydown", d, !1), i.addEventListener("keyup", d, !1), i.addEventListener("keypress", d, !1);
  let m = {
    setExpanded: () => {
    },
    clearMarkdownCache: () => {
    }
  }, g = { ...o };
  const p = hC.createRoot(f), v = () => {
    p.render(
      /* @__PURE__ */ _.jsx(
        bC,
        {
          ...g,
          registerController: (x) => {
            m = x;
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
    setExpanded(x) {
      y || m.setExpanded(x);
    },
    update(x) {
      y || (g = { ...g, ...x }, v());
    },
    dispose() {
      y || (y = !0, m.clearMarkdownCache(), i.removeEventListener("keydown", d, !1), i.removeEventListener("keyup", d, !1), i.removeEventListener("keypress", d, !1), p.unmount(), i.remove());
    }
  };
}
const SC = "neutral-card-stage-v1";
function EC(a) {
  const o = a.tags && a.tags.length > 0 ? `[${a.tags.join("/")}]` : `[${a.type}]`, i = a.actors.length > 0 ? a.actors.join(",") : "scene", s = Object.entries(a.deltas).map(([c, f]) => `${c}=${String(f)}`).join(" ");
  return `${o} ${i}${s ? ` (${s})` : ""}`;
}
function _y(a = 12) {
  const o = Math.max(1, a);
  let i = null;
  const s = [];
  let c = 0;
  return {
    id: SC,
    name: "Neutral Card Stage (V1)",
    socketVersion: hx,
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
          headline: EC(m)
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
function _C(a = _y()) {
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
const CC = {
  subApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1
}, Cy = /* @__PURE__ */ new WeakMap();
function xp() {
  if (typeof globalThis.AbortController != "function")
    return Ff();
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
  return Cy.set(i, a.signal), {
    signal: i,
    abort(s) {
      a.abort(s);
    }
  };
}
function AC(a) {
  return Cy.get(a);
}
function ln(a) {
  return typeof a != "object" || a === null || Array.isArray(a) ? null : Object.prototype.toString.call(a) === "[object Object]" ? a : null;
}
function Os(a, o) {
  if (!a) return;
  const i = a[o];
  return typeof i == "string" && i.trim().length > 0 ? i.trim() : void 0;
}
function Ay(a) {
  const o = ln(a.extensionSettings), i = ln(o == null ? void 0 : o[Ls]);
  if (!i) return CC;
  const s = typeof i.subApiProfileId == "string" ? i.subApiProfileId.trim() : "", c = !!i.externalKeyboardEnterSend, f = ln(i.expandedByCharacter), d = {};
  if (f)
    for (const [m, g] of Object.entries(f))
      typeof g == "boolean" && (d[m] = g);
  return {
    subApiProfileId: s,
    expandedByCharacter: d,
    externalKeyboardEnterSend: c
  };
}
function TC(a, o) {
  const i = Ay(a), s = {
    subApiProfileId: o.subApiProfileId ?? i.subApiProfileId,
    expandedByCharacter: o.expandedByCharacter ?? i.expandedByCharacter,
    externalKeyboardEnterSend: o.externalKeyboardEnterSend ?? i.externalKeyboardEnterSend
  }, c = ln(a.extensionSettings);
  return c && (c[Ls] = {
    subApiProfileId: s.subApiProfileId,
    expandedByCharacter: { ...s.expandedByCharacter },
    externalKeyboardEnterSend: s.externalKeyboardEnterSend
  }), typeof a.saveSettingsDebounced == "function" && a.saveSettingsDebounced(), s;
}
function Sp(a) {
  return typeof a.characterId == "number" || typeof a.characterId == "string" ? String(a.characterId) : "default";
}
function Hf(a, o, i) {
  let s = o;
  if (s === void 0 && Array.isArray(a.characters) && a.characterId !== void 0) {
    const d = typeof a.characterId == "number" ? a.characterId : Number.parseInt(a.characterId, 10);
    Number.isInteger(d) && d >= 0 && d < a.characters.length && (s = a.characters[d]);
  }
  const c = s !== void 0 ? d1(s) : null, f = i !== void 0 ? m1(i) : null;
  return g1({
    ...c && c.ok ? { card: c.data } : {},
    ...f && f.ok ? { worldbook: f.data } : {}
  });
}
function NC(a, o) {
  const i = Os(a, "mvu_state_payload");
  return i ? o.decode(i) : null;
}
function MC(a, o, i) {
  const s = [], c = [], f = [], d = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < a.length; g++) {
    const p = a[g];
    if (!p) continue;
    const v = p.is_system ? "system" : p.is_user ? "user" : "assistant", y = typeof p.send_date == "string" ? p.send_date : "", x = typeof p.mes == "string" ? p.mes : "", S = ln(p.extra);
    let k = Os(S, "mvu_turn_uid");
    if (!k && Array.isArray(p.swipe_info))
      for (const ne of p.swipe_info) {
        const oe = ln(ne == null ? void 0 : ne.extra), X = Os(oe, "mvu_turn_uid");
        if (X) {
          k = X;
          break;
        }
      }
    if (k || (k = Lo("turn", `${i}|${g}|${y}`)), v !== "assistant") {
      const ne = {
        turnUid: k,
        role: v,
        status: "idle",
        content: x,
        state: null,
        sendDate: y
      };
      s.push(ne), d.set(k, g), f.push({
        id: `${k}-${g}`,
        role: v,
        text: x,
        turnUid: k
      });
      continue;
    }
    const E = Array.isArray(p.swipes) && p.swipes.length > 0 ? p.swipes : [x], $ = typeof p.swipe_id == "number" && p.swipe_id >= 0 && p.swipe_id < E.length ? p.swipe_id : 0, J = /* @__PURE__ */ new Set(), C = [], A = [];
    for (let ne = 0; ne < E.length; ne++) {
      const oe = E[ne] ?? "", X = Array.isArray(p.swipe_info) ? p.swipe_info[ne] : void 0, W = ln(X == null ? void 0 : X.extra) ?? (ne === $ ? S : null), fe = typeof (X == null ? void 0 : X.send_date) == "string" && X.send_date.length > 0 ? X.send_date : y;
      let Z = Os(W, "mvu_swipe_uid") ?? "", L = !1;
      (!Z || J.has(Z)) && (Z && J.has(Z) && (L = !0, m.push(g)), Z = Lo(
        "swipe",
        `${k}|${ne}|${fe}|${ea(oe)}`
      )), J.add(Z);
      let Q = L ? null : NC(W, o);
      const ue = ea(oe);
      let K = "idle";
      Q ? Q.meta.contentFingerprint !== ue ? K = "stale" : K = Q.meta.status : L && (K = "syncing_state", Q = null), C.push({
        swipeUid: Z,
        mirroredTurnUid: k,
        sendDate: fe,
        content: oe,
        contentFingerprint: ue,
        status: K,
        state: Q
      }), A.push({
        swipeIndex: ne,
        sendDate: fe,
        content: oe,
        existingEnvelope: Q
      });
    }
    const I = C[$] ?? C[0], w = I ? I.content : x, q = I ? I.state : null, M = I ? I.status : "idle", G = I ? I.swipeUid : `${k}_s0`, te = {
      turnUid: k,
      role: "assistant",
      status: M,
      content: w,
      state: q,
      activeSwipeUid: G,
      sendDate: (I == null ? void 0 : I.sendDate) ?? y,
      swipes: C
    };
    s.push(te), d.set(k, g), c.push({
      messageIndex: g,
      role: "assistant",
      sendDate: (I == null ? void 0 : I.sendDate) ?? y,
      content: w,
      activeSwipeIndex: $,
      swipes: A,
      existingEnvelope: q
    }), f.push({
      id: `${k}-${G}`,
      role: "assistant",
      text: w,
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
function Ep(a, o, i) {
  var v;
  let s, c = 0;
  if (o.state) {
    const y = i.encode(o.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    s = y.payload, c = y.byteLength;
  }
  const f = o.activeSwipeUid ?? `${o.turnUid}_s0`, d = _x(o.turnUid, f, s);
  ln(a.extra) || (a.extra = {});
  const m = ln(a.extra);
  m && (m.mvu_turn_uid = d.mvu_turn_uid, m.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? m.mvu_state_payload = d.mvu_state_payload : delete m.mvu_state_payload);
  const g = Array.isArray(a.swipes) ? a.swipes.length : 0, p = typeof a.swipe_id == "number" && a.swipe_id >= 0 ? a.swipe_id : 0;
  if (g > 0 || Array.isArray(a.swipe_info)) {
    const y = Math.max(g, ((v = a.swipe_info) == null ? void 0 : v.length) ?? 0, p + 1);
    Array.isArray(a.swipe_info) || (a.swipe_info = []);
    for (let x = 0; x < y; x++) {
      a.swipe_info[x] || (a.swipe_info[x] = {});
      const S = a.swipe_info[x];
      if (!S) continue;
      ln(S.extra) || (S.extra = {});
      const k = ln(S.extra);
      k && (k.mvu_turn_uid = o.turnUid, x === p && (k.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? k.mvu_state_payload = d.mvu_state_payload : delete k.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: c };
}
function DC(a) {
  if (typeof a == "string") return a;
  const o = ln(a);
  if (!o) return "";
  if (typeof o.content == "string") return o.content;
  if (typeof o.text == "string") return o.text;
  if (Array.isArray(o.choices) && o.choices.length > 0) {
    const i = ln(o.choices[0]), s = ln(i == null ? void 0 : i.message);
    if (typeof (s == null ? void 0 : s.content) == "string") return s.content;
    if (typeof (i == null ? void 0 : i.text) == "string") return i.text;
  }
  return "";
}
function kC(a) {
  return async (o) => {
    if (o.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const i = a.getFreshContext(), c = a.getSettings().subApiProfileId;
    if (c.length > 0 && i.ConnectionManagerRequestService && typeof i.ConnectionManagerRequestService.sendRequest == "function") {
      const d = AC(o.signal), m = {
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
        rawText: DC(g),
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
function OC(a) {
  return a === "swipe" || a === "regenerate" || a === "continue" || a === "impersonate" ? a : "normal";
}
function wC(a) {
  return a.eventTypes ?? a.event_types ?? {};
}
function RC() {
  return {
    now: () => Date.now(),
    setTimeout: (a, o) => globalThis.setTimeout(a, o),
    clearTimeout: (a) => {
      typeof a == "number" && globalThis.clearTimeout(a);
    }
  };
}
function Ns(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 ? a : typeof a == "string" && /^\d+$/.test(a) ? Number.parseInt(a, 10) : null;
}
function jC(a, o) {
  var Fo;
  const i = typeof a == "function" ? a : () => a, s = o && typeof o == "object" && "nodeType" in o ? { mountTarget: o } : o ?? {}, c = Ls, f = s.scheduler ?? RC(), d = Hs(), m = i();
  let g = Hf(m);
  const p = Ap({
    createAbortController: xp
  }), v = Jx({
    world: g,
    codec: d,
    tokenManager: p
  }), y = Up(), x = sC(), S = _C(_y()), k = Z_(), E = /* @__PURE__ */ new Map(), $ = [];
  let J = 0, C = !1, A = [], I = /* @__PURE__ */ new Map(), w = [], q = [], M = !1, G = "idle", te = `WAL 就绪 (${x.getBackend()})`;
  const ne = async (Y) => {
    J++;
    try {
      return await Y();
    } finally {
      J--;
    }
  }, oe = () => Ay(i()), X = (Y) => TC(i(), Y), W = kC({
    getFreshContext: i,
    getSettings: oe,
    runWithQuietReentrancyGuard: ne
  }), fe = G1({
    scheduler: f,
    createAbortController: xp,
    requestSubApi: W,
    debounceMs: s.debounceMs ?? Bs,
    ...s.timeoutMs !== void 0 ? { timeoutMs: s.timeoutMs } : {},
    ...s.maxRetries !== void 0 ? { maxRetries: s.maxRetries } : {},
    diagnostics: y,
    validateToken: (Y) => p.validate(Y)
  }), ce = (Y) => {
    const le = i();
    typeof le.setExtensionPrompt == "function" && le.setExtensionPrompt(c, Y, 1, 0);
  }, Z = (Y) => {
    if (v.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const le = v.formatSummaries(Y), re = Object.values(le).filter((Ne) => Ne.length > 0);
    return re.length > 0 ? re.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, L = () => {
    const Y = Ro(A, "normal", A.length);
    return Y.ancestorState ? {
      envelope: Y.ancestorState,
      baseTurnUid: Y.ancestorState.meta.turnUid,
      baseSwipeUid: Y.ancestorState.meta.swipeUid
    } : {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  }, Q = () => {
    const Y = Ro(A, "normal", A.length);
    return Z(Y.ancestorState);
  }, ue = () => {
    const Y = Ro(A, "normal", A.length);
    return v.formatSummaries(Y.ancestorState);
  }, K = () => Object.values(v.getCircuitStates()), de = () => {
    const Y = v.getRealmManager();
    return v.listPluginIds().map((le) => {
      const re = v.getPluginManifest(le);
      return {
        pluginId: le,
        displayName: (re == null ? void 0 : re.displayName) ?? le,
        ...(re == null ? void 0 : re.description) !== void 0 ? { description: re.description } : {},
        scope: (re == null ? void 0 : re.scope) ?? "global",
        criticality: (re == null ? void 0 : re.criticality) ?? "critical",
        extractionMode: (re == null ? void 0 : re.extractionMode) ?? "subapi",
        toggleable: (re == null ? void 0 : re.toggleable) ?? !0,
        enabled: Y.isModuleEnabledFlag(le)
      };
    });
  }, he = () => {
    const Y = L();
    return v.buildDeclarativePanels(Y.envelope);
  }, ye = (Y, le, re) => {
    const Ne = L(), Ie = v.dispatchAction({
      pluginId: Y,
      actionType: le,
      ...re !== void 0 ? { params: re } : {},
      baseEnvelope: Ne.envelope,
      baseTurnUid: Ne.baseTurnUid,
      baseSwipeUid: Ne.baseSwipeUid,
      nowMs: f.now(),
      persistToStagedDraft: !0
    });
    return Ie.ok && ee(), Ie;
  }, T = (Y) => F_({
    pluginId: Y.pluginId,
    slot: Y.slot,
    getSnapshot: () => {
      var re;
      const le = v.getStagedDraftManager().getDraft();
      return le ? le.draftNamespaces : ((re = L().envelope) == null ? void 0 : re.namespaces) ?? {};
    },
    dispatchAction: (le, re, Ne) => {
      const Ie = ye(le, re, Ne);
      return Ie.ok ? { ok: !0 } : { ok: !1, reason: Ie.reason ?? Ie.failureCode ?? "DISPATCH_FAILED" };
    }
  }), B = (Y = "normal", le) => {
    var Ke, Tt;
    const re = Tx(A, Y, A.length), Ne = v.getStagedDraftManager().getDraft() !== null;
    if (re.clearPrompt && !Ne || v.getActivePluginIds().length === 0)
      return null;
    const Ie = ((Ke = re.ancestorState) == null ? void 0 : Ke.meta.turnUid) ?? "turn_0", bt = ((Tt = re.ancestorState) == null ? void 0 : Tt.meta.swipeUid) ?? "swipe_turn_0_0", Pe = A.slice(-6).map((hn) => ({
      role: hn.role,
      content: hn.content
    }));
    return v.assembleContext({
      baseEnvelope: re.ancestorState,
      turnUid: Ie,
      swipeUid: bt,
      recentMessages: Pe,
      ...le !== void 0 ? { queryText: le } : {},
      includeDicePool: !0
    });
  };
  let ae = null;
  const ee = () => {
    var le;
    const Y = Q();
    S.dispatchFrame({
      world: g,
      summary: Y,
      cues: q,
      budgetWarning: M,
      walNotice: te
    }), ae == null || ae.update({
      messages: [...w],
      stageSummary: Y,
      stageCues: q,
      budgetWarning: M,
      syncStatus: G,
      pluginSummaries: ue(),
      circuitStates: K(),
      diagnostics: y.list(),
      walNotice: te,
      enableStructuredCards: !0,
      declarativePanels: he(),
      customViews: k.listAll(),
      createCustomViewBridge: T,
      modules: de(),
      realms: v.getRealmManager().listRealms(),
      activeRealmId: ((le = v.getActiveRealm()) == null ? void 0 : le.realmId) ?? null,
      stagedDraft: v.getStagedDraftManager().getDraft()
    });
  }, O = () => {
    w = A.map((Y, le) => ({
      id: `${Y.turnUid}-${Y.activeSwipeUid ?? le}`,
      role: Y.role,
      text: Y.content,
      turnUid: Y.turnUid,
      ...Y.role === "assistant" ? { status: Y.status } : {}
    }));
  }, me = () => {
    const Y = i(), le = Y.chatId ?? "default-chat", re = Array.isArray(Y.chat) ? Y.chat : [], Ne = MC(re, d, le);
    return A = [...Ne.floors], I = new Map(Ne.floorIndexToMessageIndex), w = [...Ne.shellMessages], { chatId: le, hostSnapshots: Ne.hostSnapshots };
  }, be = async () => {
    const Y = i();
    typeof Y.saveChat == "function" ? await Y.saveChat() : typeof Y.saveChatConditional == "function" && await Y.saveChatConditional();
  }, ie = (Y) => {
    v.registerPlugin(Y), E.set(Y.id, {
      id: Y.id,
      extractionSpec: Y.extractionSpec
    }), ee();
  }, pe = (Y) => {
    const le = v.unregisterPlugin(Y);
    return E.delete(Y), le && ee(), le;
  }, Ce = (Y) => {
    k.register(Y), ee();
  };
  s.registerDefaultPlugin !== !1 && ie(J1()), s.registerV2DefaultPack === !0 && (ie(CS()), ie(ZS()), ie(pE()), ie(HE()), ie(a_()), Ce(g_()));
  const at = async (Y, le = {}) => {
    if (C) return null;
    const re = i(), Ie = (Array.isArray(re.chat) ? re.chat : [])[Y];
    if (!Ie || Ie.is_user || Ie.is_system)
      return null;
    const bt = me(), Pe = A.findIndex((xt) => I.get(xt.turnUid) === Y);
    if (Pe < 0) return null;
    const Ke = A[Pe];
    if (!Ke || Ke.role !== "assistant") return null;
    const Tt = Ke.activeSwipeUid ?? `${Ke.turnUid}_s0`, hn = Ro(A, "regenerate", Pe), qt = Z(hn.ancestorState);
    A[Pe] = xs(Ke, Tt, "syncing_state", null), G = "syncing_state", O(), ee();
    const vn = p.issueToken({
      floorTurnUid: Ke.turnUid,
      swipeUid: Tt
    }), It = new Set(v.getSubApiExtractablePluginIds()), Fs = [...E.values()].filter((xt) => It.has(xt.id)), Po = {
      ancestorSummary: qt,
      latestStory: Ke.content,
      plugins: Fs,
      token: vn
    }, na = le.debounced ? await fe.scheduleDebounced(Po) : await fe.executeNow(Po);
    if (C || !p.validate(vn).valid)
      return {
        turnUid: Ke.turnUid,
        swipeUid: Tt,
        status: "stale",
        summary: Q(),
        cues: q,
        budgetWarning: M,
        subApiResult: na
      };
    if (!na.ok) {
      const xt = na.floorStatusSuggestion, Ta = A[Pe];
      return Ta && (A[Pe] = xs(Ta, Tt, xt, null)), G = xt, O(), ee(), {
        turnUid: Ke.turnUid,
        swipeUid: Tt,
        status: xt,
        summary: Q(),
        cues: q,
        budgetWarning: M,
        subApiResult: na
      };
    }
    const Zt = v.commitTurn({
      turnUid: Ke.turnUid,
      swipeUid: Tt,
      content: Ke.content,
      updatedAtMs: f.now(),
      ancestorState: hn.ancestorState,
      rawDeltas: na.deltas,
      token: vn
    });
    if (Zt.status !== "committed" || !Zt.envelope) {
      const xt = Zt.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", Ta = A[Pe];
      return Ta && (A[Pe] = xs(Ta, Tt, xt, null)), G = xt, O(), ee(), {
        turnUid: Ke.turnUid,
        swipeUid: Tt,
        status: xt,
        summary: Q(),
        cues: q,
        budgetWarning: M,
        subApiResult: na
      };
    }
    const aa = xs(
      A[Pe] ?? Ke,
      Tt,
      "committed",
      Zt.envelope
    );
    A[Pe] = aa, q = Zt.stageCues, M = Zt.budgetWarning, G = "committed";
    const ll = i(), Hn = Array.isArray(ll.chat) ? ll.chat[Y] : void 0;
    Hn && Ep(Hn, aa, d).ok && await be();
    const jl = Wx(
      bt.chatId,
      aa.sendDate ?? new Date(f.now()).toISOString(),
      aa.content,
      Zt.envelope,
      f.now()
    );
    return await x.append(jl), te = `WAL 已写入 (${x.getBackend()})`, O(), ee(), {
      turnUid: Ke.turnUid,
      swipeUid: Tt,
      status: "committed",
      summary: Q(),
      cues: Zt.stageCues,
      budgetWarning: Zt.budgetWarning,
      subApiResult: na
    };
  }, ft = async (Y) => {
    const le = I.get(Y);
    return le === void 0 ? null : at(le, { debounced: !1 });
  }, lt = async (Y, le) => {
    const re = await x.recoverForChat(Y, le);
    if (re.recoveries.length > 0) {
      const Ne = i(), Ie = Array.isArray(Ne.chat) ? Ne.chat : [];
      let bt = !1;
      for (const Pe of re.recoveries) {
        const Ke = Ie[Pe.messageIndex];
        if (!Ke) continue;
        const Tt = {
          turnUid: Pe.entry.envelope.meta.turnUid,
          content: typeof Ke.mes == "string" ? Ke.mes : "",
          state: Pe.entry.envelope,
          activeSwipeUid: Pe.entry.envelope.meta.swipeUid,
          sendDate: Pe.entry.sendDate
        };
        Ep(Ke, Tt, d).ok && (bt = !0);
      }
      bt && (await be(), me()), te = `WAL 已补写恢复 ${re.recoveries.length} 条状态`, ee();
    }
    return re;
  }, He = (...Y) => {
    const le = typeof Y[0] == "string" ? Y[0] : "normal", re = !!Y[2], Ne = OC(le), bt = Ax({
      dryRun: re,
      rawType: le,
      quietReentrancyDepth: J
    });
    if ($.push({
      timestampMs: Date.now(),
      rawType: le,
      dryRun: re,
      quietReentrancyDepth: J,
      skippedByGuard: bt,
      argTypes: Y.map((Ke) => Ke === null ? "null" : typeof Ke)
    }), bt)
      return;
    const Pe = B(Ne);
    !Pe || Pe.combinedPrompt.trim().length === 0 ? ce("") : ce(Pe.combinedPrompt), Ne !== "impersonate" && (G = "streaming", ee());
  }, Te = (...Y) => {
    const le = i(), re = Array.isArray(le.chat) ? le.chat : [], Ne = Ns(Y[0]) ?? re.length - 1;
    Ne < 0 || Ne >= re.length || at(Ne, { debounced: !1 });
  }, pt = (...Y) => {
    const le = i(), re = Array.isArray(le.chat) ? le.chat : [], Ne = Ns(Y[0]) ?? re.length - 1;
    if (Ne < 0 || Ne >= re.length) return;
    me();
    const Ie = A.find((bt) => I.get(bt.turnUid) === Ne);
    if (!(!Ie || Ie.role !== "assistant")) {
      if (Ie.status === "committed" && Ie.state) {
        G = "committed", O(), ee();
        return;
      }
      at(Ne, { debounced: !0 });
    }
  }, on = (...Y) => {
    const le = Ns(Y[0]);
    if (le !== null && le < A.length) {
      const re = A[le];
      re && (A = [...Mx(A, re.turnUid, f.now()).floors]);
    }
    me(), ee();
  }, Ut = (...Y) => {
    var Ie;
    const le = Ns(Y[0]), re = i(), Ne = Array.isArray(re.chat) ? re.chat : [];
    if (le !== null && le < A.length && Ne[le]) {
      const bt = A[le], Pe = typeof ((Ie = Ne[le]) == null ? void 0 : Ie.mes) == "string" ? Ne[le].mes : "";
      if (bt) {
        A = [...Nx(A, bt.turnUid, Pe, f.now()).floors], G = "stale", O(), ee();
        return;
      }
    }
    me(), ee();
  }, Tn = (Y, le) => {
    const re = Y.trim() || `动态副本-${v.getRealmManager().listRealms().length + 1}`, Ie = {
      realmId: Lo(
        "realm",
        `${re}|${f.now()}|${v.getRealmManager().listRealms().length}`
      ),
      name: re,
      kind: "realm",
      createdAtMs: f.now(),
      ...le !== void 0 ? { rulesPrompt: le } : {}
    }, bt = v.enterRealm(Ie);
    return ee(), bt;
  }, Ln = () => {
    ce(""), p.advanceChatEpoch("chat_changed"), fe.cancelPending(), v.getStagedDraftManager().discard(), v.exitRealm();
    const Y = i();
    g = Hf(Y), S.resetActive(), q = [], M = !1, G = "idle";
    const { chatId: le, hostSnapshots: re } = me();
    te = `切聊已清空注入 (${x.getBackend()})`, ee(), re.length > 0 && lt(le, re);
  }, Nn = oe(), Aa = Sp(m), _e = Nn.expandedByCharacter[Aa] ?? !1;
  s.mountTarget && (ae = xC(s.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V2)",
    initialExpanded: _e,
    messages: w,
    stageSummary: Q(),
    stageCues: q,
    pluginSummaries: ue(),
    circuitStates: K(),
    diagnostics: y.list(),
    syncStatus: G,
    walNotice: te,
    enableStructuredCards: !0,
    declarativePanels: he(),
    customViews: k.listAll(),
    createCustomViewBridge: T,
    modules: de(),
    realms: v.getRealmManager().listRealms(),
    activeRealmId: ((Fo = v.getActiveRealm()) == null ? void 0 : Fo.realmId) ?? null,
    stagedDraft: v.getStagedDraftManager().getDraft(),
    onSend: (Y) => {
      const le = i(), re = typeof document < "u" ? document.getElementById("send_textarea") : null;
      re instanceof HTMLTextAreaElement && (re.value = Y, re.dispatchEvent(new Event("input", { bubbles: !0 })));
      const Ne = typeof document < "u" ? document.getElementById("send_but") : null;
      Ne instanceof HTMLElement ? Ne.click() : typeof le.generate == "function" && le.generate("normal");
    },
    onSwipe: () => {
      var le;
      const Y = i();
      typeof ((le = Y.swipe) == null ? void 0 : le.right) == "function" ? Y.swipe.right() : typeof Y.generate == "function" && Y.generate("swipe");
    },
    onRetryFailed: (Y) => {
      if (Y) {
        ft(Y);
        return;
      }
      const le = [...A].reverse().find((re) => re.role === "assistant" && (re.status === "sync_failed" || re.status === "stale"));
      le && ft(le.turnUid);
    },
    onResetCircuit: (Y) => {
      v.resetPluginCircuit(Y), ee();
    },
    onClearDiagnostics: () => {
      y.clear(), ee();
    },
    onDispatchAction: (Y, le, re) => {
      ye(Y, le, re);
    },
    onToggleModule: (Y, le) => {
      v.setModuleEnabled(Y, le), ee();
    },
    onSwitchRealm: (Y) => {
      const le = v.getRealmManager().listRealms().find((re) => re.realmId === Y);
      le ? v.enterRealm(le) : v.exitRealm(), ee();
    },
    onCreateRealm: (Y) => {
      Tn(Y);
    },
    onDiscardStagedDraft: () => {
      v.getStagedDraftManager().discard(), ee();
    },
    onExpandChange: (Y) => {
      const le = i(), re = Sp(le), Ne = oe();
      X({
        expandedByCharacter: {
          ...Ne.expandedByCharacter,
          [re]: Y
        }
      });
    }
  }));
  const ze = wC(m), it = ze.GENERATION_STARTED ?? "generation_started", Ht = ze.MESSAGE_RECEIVED ?? "message_received", Bn = ze.MESSAGE_SWIPED ?? "message_swiped", ta = ze.MESSAGE_DELETED ?? "message_deleted", Qo = ze.MESSAGE_EDITED ?? "message_edited", Ri = ze.CHAT_CHANGED ?? "chat_id_changed", Lt = m.eventSource;
  Lt && (Lt.on(it, He), Lt.on(Ht, Te), Lt.on(Bn, pt), Lt.on(ta, on), Lt.on(Qo, Ut), Lt.on(Ri, Ln));
  const al = me();
  return ee(), al.hostSnapshots.length > 0 && lt(al.chatId, al.hostSnapshots), {
    promptKey: c,
    walStore: x,
    stageRendererRegistry: S,
    customViewRegistry: k,
    registerPlugin: ie,
    unregisterPlugin: pe,
    getRegisteredPluginIds: () => [...E.keys()],
    registerCustomView: Ce,
    registerStageRenderer: (Y) => S.register(Y),
    setActiveStageRenderer: (Y) => S.setActive(Y),
    mountLazyStagePack: async (Y) => {
      const le = await Y();
      return S.register(le.stageRenderer), S.setActive(le.stageRenderer.id), le.stageView ? Ce(le.stageView) : ee(), le.stageRenderer.id;
    },
    mountLazyCustomView: async (Y) => {
      const le = await Y();
      return Ce(le), le.id;
    },
    setModuleEnabled: (Y, le) => {
      const re = v.setModuleEnabled(Y, le);
      return re.ok && ee(), re;
    },
    getModuleToggleItems: de,
    enterRealm: (Y) => {
      const le = v.enterRealm(Y);
      return ee(), le;
    },
    createDynamicRealm: Tn,
    exitRealm: () => {
      v.exitRealm(), ee();
    },
    listRealms: () => v.getRealmManager().listRealms(),
    getActiveRealm: () => v.getActiveRealm(),
    dispatchAction: ye,
    getStagedDraft: () => v.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const Y = v.getStagedDraftManager().discard();
      return Y && ee(), Y;
    },
    buildDeclarativePanels: he,
    assemblePromptContext: B,
    getFloors: () => [...A],
    getActiveSummary: Q,
    getCircuitStates: K,
    getDiagnostics: () => y.list(),
    clearDiagnostics: () => {
      y.clear(), ee();
    },
    getSettings: oe,
    updateSettings: X,
    getWorldDomain: () => g,
    loadWorldDomain: (Y, le) => (g = Hf(i(), Y, le), ee(), g),
    getRecordedGenerations: () => [...$],
    setPromptContext: ce,
    runWithQuietReentrancyGuard: ne,
    syncAssistantFloor: at,
    retryFailedFloor: ft,
    recoverChatWal: lt,
    dispose: () => {
      if (!C) {
        if (C = !0, ce(""), p.dispose(), fe.dispose(), v.dispose(), Lt) {
          const Y = (le, re) => {
            typeof Lt.removeListener == "function" ? Lt.removeListener(le, re) : typeof Lt.off == "function" && Lt.off(le, re);
          };
          Y(it, He), Y(Ht, Te), Y(Bn, pt), Y(ta, on), Y(Qo, Ut), Y(Ri, Ln);
        }
        S.disposeAll(), x.dispose(), ae == null || ae.dispose();
      }
    }
  };
}
let Ms = null;
function zC() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const a = window.SillyTavern;
  return !a || typeof a.getContext != "function" ? null : (Ms && Ms.dispose(), Ms = jC(
    () => {
      var o, i;
      return ((i = (o = window.SillyTavern) == null ? void 0 : o.getContext) == null ? void 0 : i.call(o)) ?? {};
    },
    { mountTarget: document.body, registerV2DefaultPack: !0 }
  ), Ms);
}
if (typeof window < "u" && typeof document < "u") {
  const a = () => {
    zC();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : a();
}
export {
  CC as DEFAULT_HOST_ST_SETTINGS,
  zC as bootHostSt,
  jC as createHostStRuntime,
  xp as createNativeAbortControllerAdapter,
  Hf as extractWorldDomainFromStContext,
  MC as hydrateFloorsFromStChat,
  Ep as persistFloorToStMessage,
  Ay as readHostStSettings,
  TC as writeHostStSettings
};

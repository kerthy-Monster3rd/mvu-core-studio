const qu = "clock.tick";
function Ao() {
  let i = !1, o;
  const c = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return i;
      },
      get reason() {
        return o;
      },
      addEventListener(f, d) {
        if (i) {
          d();
          return;
        }
        c.add(d);
      },
      removeEventListener(f, d) {
        c.delete(d);
      }
    },
    abort(f) {
      if (i) return;
      i = !0, o = f;
      const d = [...c];
      c.clear();
      for (const v of d)
        v();
    }
  };
}
function Tl(i) {
  let o = 0;
  for (let c = 0; c < i.length; c++) {
    const s = i.charCodeAt(c);
    if (s <= 127)
      o += 1;
    else if (s <= 2047)
      o += 2;
    else if (s >= 55296 && s <= 56319) {
      const f = c + 1 < i.length ? i.charCodeAt(c + 1) : 0;
      f >= 56320 && f <= 57343 ? (o += 4, c++) : o += 3;
    } else s >= 56320 && s <= 57343, o += 3;
  }
  return o;
}
const T0 = 8 * 1024, _0 = 16 * 1024, Nc = "mvu_core_studio", A0 = 3, Mc = 600, xo = 3, po = 6, x0 = 1;
function hh(i, o = 2166136261) {
  let c = o >>> 0;
  for (let s = 0; s < i.length; s++)
    c ^= i.charCodeAt(s), c = Math.imul(c, 16777619);
  return c >>> 0;
}
function Vu(i, o = 2166136261) {
  return hh(i, o).toString(16).padStart(8, "0");
}
function C0(i) {
  return i.replace(/\r\n?/g, `
`).trim();
}
function Mn(i) {
  const o = C0(i), c = Vu(o, 2166136261), s = Vu(`${o.length}${o}`, 2654435769);
  return `${c}${s}`;
}
function N0(i) {
  let o = i >>> 0;
  return () => {
    o = o + 1831565813 >>> 0;
    let c = Math.imul(o ^ o >>> 15, 1 | o);
    return c = c + Math.imul(c ^ c >>> 7, 61 | c) ^ c, ((c ^ c >>> 14) >>> 0) / 4294967296;
  };
}
function Cc(i, o, c = 0) {
  const s = i.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", f = Mn(`${s}:${c}:${o}`);
  return `${s}-${f}`;
}
function Xe(i) {
  if (typeof i != "object" || i === null || Array.isArray(i))
    return !1;
  const o = Object.getPrototypeOf(i);
  return o === Object.prototype || o === null;
}
function dt(i, o = 32) {
  const c = /* @__PURE__ */ new Set(), s = (f, d, v) => {
    if (v > o)
      return {
        ok: !1,
        reason: "MAX_DEPTH_EXCEEDED",
        path: d,
        detail: `Nesting depth exceeded limit (${o})`
      };
    if (f === null)
      return { ok: !0 };
    const g = typeof f;
    if (g === "string" || g === "boolean")
      return { ok: !0 };
    if (g === "number")
      return Number.isFinite(f) ? { ok: !0 } : {
        ok: !1,
        reason: "NON_FINITE_NUMBER",
        path: d,
        detail: `Non-finite number (${String(f)}) is not allowed`
      };
    if (g === "bigint")
      return {
        ok: !1,
        reason: "BIGINT",
        path: d,
        detail: "BigInt values are not JSON-serializable"
      };
    if (g === "symbol")
      return {
        ok: !1,
        reason: "SYMBOL",
        path: d,
        detail: "Symbol values are not JSON-serializable"
      };
    if (g === "function")
      return {
        ok: !1,
        reason: "FUNCTION",
        path: d,
        detail: "Function values are not JSON-serializable"
      };
    if (g === "undefined")
      return {
        ok: !1,
        reason: "UNDEFINED_VALUE",
        path: d,
        detail: "Undefined values are not permitted in persisted state"
      };
    if (typeof f == "object" && f !== null) {
      if (c.has(f))
        return {
          ok: !1,
          reason: "CIRCULAR_REFERENCE",
          path: d,
          detail: "Circular reference detected"
        };
      if (Array.isArray(f)) {
        c.add(f);
        for (let A = 0; A < f.length; A++) {
          const S = s(f[A], `${d}[${A}]`, v + 1);
          if (!S.ok)
            return c.delete(f), S;
        }
        return c.delete(f), { ok: !0 };
      }
      if (!Xe(f))
        return {
          ok: !1,
          reason: "UNSUPPORTED_OBJECT",
          path: d,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      c.add(f);
      const p = Object.keys(f);
      for (const A of p) {
        const S = s(f[A], `${d}.${A}`, v + 1);
        if (!S.ok)
          return c.delete(f), S;
      }
      return c.delete(f), { ok: !0 };
    }
    return {
      ok: !1,
      reason: "UNSUPPORTED_OBJECT",
      path: d,
      detail: "Unsupported value type"
    };
  };
  return s(i, "$", 0);
}
function he(i) {
  const o = /* @__PURE__ */ new Set(), c = (s) => {
    if (!(typeof s != "object" || s === null) && !o.has(s)) {
      if (o.add(s), Array.isArray(s)) {
        for (const f of s)
          c(f);
        Object.freeze(s);
        return;
      }
      if (Xe(s)) {
        for (const f of Object.keys(s))
          c(s[f]);
        Object.freeze(s);
        return;
      }
      Object.freeze(s);
    }
  };
  return c(i), i;
}
function ze(i, o = 32) {
  const c = dt(i, o);
  if (!c.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${c.path}: ${c.detail}`);
  const s = (f) => {
    if (f === null || typeof f != "object")
      return f;
    if (Array.isArray(f))
      return f.map((d) => s(d));
    if (Xe(f)) {
      const d = {};
      for (const v of Object.keys(f))
        d[v] = s(f[v]);
      return d;
    }
    return f;
  };
  return s(i);
}
const M0 = "mvu-full-snapshot-v1";
function O0(i) {
  return i === "idle" || i === "streaming" || i === "syncing_state" || i === "committed" || i === "sync_failed" || i === "stale";
}
function D0(i) {
  if (!Xe(i))
    return null;
  const o = {};
  for (const c of Object.keys(i)) {
    if (c.length === 0)
      return null;
    const s = i[c];
    if (typeof s != "number" || !Number.isInteger(s) || s < 1)
      return null;
    o[c] = s;
  }
  return o;
}
function R0(i) {
  if (!Xe(i))
    return null;
  const o = i.turn, c = i.elapsedHours, s = i.elapsedMinutes;
  return typeof o != "number" || !Number.isInteger(o) || o < 0 || typeof c != "number" || !Number.isFinite(c) || c < 0 || typeof s != "number" || !Number.isFinite(s) || s < 0 ? null : { turn: o, elapsedHours: c, elapsedMinutes: s };
}
function z0(i) {
  if (!Xe(i))
    return null;
  const o = i.turnUid, c = i.swipeUid, s = i.contentFingerprint, f = i.status, d = i.updatedAtMs, v = D0(i.schemaVersions);
  if (typeof o != "string" || o.length === 0 || typeof c != "string" || c.length === 0 || typeof s != "string" || s.length === 0 || !O0(f) || typeof d != "number" || !Number.isFinite(d) || d < 0 || v === null)
    return null;
  let g;
  if (i.activeRealmId !== void 0) {
    if (typeof i.activeRealmId != "string" || i.activeRealmId.trim().length === 0)
      return null;
    g = i.activeRealmId;
  }
  let p;
  if (i.enabledModuleIds !== void 0) {
    if (!Array.isArray(i.enabledModuleIds) || !i.enabledModuleIds.every((S) => typeof S == "string" && S.trim().length > 0))
      return null;
    p = [...i.enabledModuleIds];
  }
  let A;
  if (i.logicalClock !== void 0) {
    const S = R0(i.logicalClock);
    if (S === null)
      return null;
    A = S;
  }
  return {
    turnUid: o,
    swipeUid: c,
    contentFingerprint: s,
    status: f,
    updatedAtMs: d,
    schemaVersions: v,
    ...g !== void 0 ? { activeRealmId: g } : {},
    ...p !== void 0 ? { enabledModuleIds: p } : {},
    ...A !== void 0 ? { logicalClock: A } : {}
  };
}
function uo(i) {
  if (!Xe(i))
    return null;
  const o = z0(i.meta);
  if (o === null)
    return null;
  const c = i.namespaces;
  if (!Xe(c) || !dt(c).ok)
    return null;
  const f = {};
  for (const d of Object.keys(c))
    f[d] = ze(c[d]);
  return he({
    meta: o,
    namespaces: f
  });
}
function Oc(i) {
  const o = T0, c = _0;
  if (!Number.isFinite(o) || o <= 0 || !Number.isFinite(c) || c < o)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: M0,
    encode(s) {
      const f = dt(s);
      if (!f.ok)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "NON_SERIALIZABLE",
          detail: `${f.path}: ${f.detail}`
        };
      const d = uo(s);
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
      const v = JSON.stringify(d), g = Tl(v);
      return g > c ? {
        ok: !1,
        payload: "",
        byteLength: g,
        warning: !0,
        exceededHardLimit: !0,
        reason: "EXCEEDED_HARD_LIMIT",
        detail: `Snapshot size ${g} bytes exceeds hard limit ${c} bytes`
      } : {
        ok: !0,
        payload: v,
        byteLength: g,
        warning: g > o,
        exceededHardLimit: !1
      };
    },
    decode(s) {
      if (typeof s == "string") {
        if (s.trim().length === 0)
          return null;
        try {
          const f = JSON.parse(s);
          return uo(f);
        } catch {
          return null;
        }
      }
      return uo(s);
    }
  };
}
function U0(i, o, c) {
  return c !== void 0 ? {
    mvu_turn_uid: i,
    mvu_swipe_uid: o,
    mvu_state_payload: c
  } : {
    mvu_turn_uid: i,
    mvu_swipe_uid: o
  };
}
function bc(i, o, c, s) {
  var p;
  const f = w0(i);
  let d = !1;
  const v = f.map((A) => A.swipeUid !== o ? A : (d = !0, {
    ...A,
    mirroredTurnUid: i.turnUid,
    status: c,
    state: s
  }));
  if (!d)
    throw new Error(`Swipe '${o}' does not exist on floor '${i.turnUid}'`);
  return (i.activeSwipeUid ?? ((p = v[0]) == null ? void 0 : p.swipeUid)) === o ? {
    ...i,
    status: c,
    state: s,
    swipes: v
  } : {
    ...i,
    swipes: v
  };
}
function w0(i) {
  var c, s;
  return i.swipes && i.swipes.length > 0 ? i.swipes : [
    {
      swipeUid: i.activeSwipeUid ?? ((c = i.state) == null ? void 0 : c.meta.swipeUid) ?? `${i.turnUid}-s0`,
      mirroredTurnUid: i.turnUid,
      sendDate: i.sendDate ?? "",
      content: i.content,
      contentFingerprint: ((s = i.state) == null ? void 0 : s.meta.contentFingerprint) ?? Mn(i.content),
      status: i.status,
      state: i.state
    }
  ];
}
function j0(i) {
  return i.dryRun || i.rawType === "quiet" || i.quietReentrancyDepth > 0;
}
function _c(i, o, c) {
  var d;
  let s = i.length - 1;
  if (o === "swipe" || o === "regenerate" || o === "continue")
    if (typeof c == "number")
      s = Math.min(c - 1, i.length - 1);
    else {
      let v = -1;
      for (let g = i.length - 1; g >= 0; g--)
        if (((d = i[g]) == null ? void 0 : d.role) === "assistant") {
          v = g;
          break;
        }
      s = v >= 0 ? v - 1 : i.length - 1;
    }
  let f = null;
  for (let v = s; v >= 0; v--) {
    const g = i[v];
    if (g && g.role === "assistant" && g.status === "committed" && g.state !== null) {
      f = g;
      break;
    }
  }
  return {
    mode: o,
    ancestorFloor: f,
    ancestorState: f ? f.state : null,
    shouldWriteBack: o !== "impersonate"
  };
}
function H0(i, o, c) {
  const s = _c(i, o, c);
  let f = null;
  for (let v = i.length - 1; v >= 0; v--) {
    const g = i[v];
    if (g && g.role === "assistant") {
      f = g;
      break;
    }
  }
  const d = (o === "normal" || o === "impersonate") && f !== null && f.status === "sync_failed";
  return {
    mode: o,
    ancestorFloor: s.ancestorFloor,
    ancestorState: s.ancestorState,
    shouldWriteBack: s.shouldWriteBack,
    clearPrompt: s.ancestorFloor === null,
    hasPendingRetryHint: d
  };
}
function gh(i, o) {
  var d;
  if (i.role !== "assistant" || i.status === "idle")
    return i;
  const c = i.state ? {
    meta: {
      ...i.state.meta,
      status: "stale",
      updatedAtMs: o
    },
    namespaces: i.state.namespaces
  } : null, s = i.activeSwipeUid, f = (d = i.swipes) == null ? void 0 : d.map((v) => {
    if (s !== void 0 && v.swipeUid !== s)
      return v;
    const g = v.state ? {
      meta: {
        ...v.state.meta,
        status: "stale",
        updatedAtMs: o
      },
      namespaces: v.state.namespaces
    } : null;
    return {
      ...v,
      status: "stale",
      state: g
    };
  });
  return {
    ...i,
    status: "stale",
    state: c,
    ...f ? { swipes: f } : {}
  };
}
function B0(i, o, c, s) {
  const f = i.findIndex((S) => S.turnUid === o);
  if (f < 0)
    return {
      floors: [...i],
      staleTurnUids: [],
      changed: !1
    };
  const d = i[f];
  if (!d)
    return {
      floors: [...i],
      staleTurnUids: [],
      changed: !1
    };
  const v = Mn(d.content), g = Mn(c);
  if (v === g)
    return {
      floors: [...i],
      staleTurnUids: [],
      changed: !1
    };
  const p = [];
  return {
    floors: i.map((S, y) => {
      var z;
      if (y < f)
        return S;
      if (y === f) {
        const w = (z = S.swipes) == null ? void 0 : z.map((G) => {
          if (S.activeSwipeUid !== void 0 && G.swipeUid !== S.activeSwipeUid)
            return G;
          const I = G.state ? {
            meta: {
              ...G.state.meta,
              contentFingerprint: g,
              status: S.role === "assistant" ? "stale" : G.state.meta.status,
              updatedAtMs: s
            },
            namespaces: G.state.namespaces
          } : null;
          return {
            ...G,
            content: c,
            contentFingerprint: g,
            status: S.role === "assistant" ? "stale" : G.status,
            state: I
          };
        });
        if (S.role === "assistant") {
          p.push(S.turnUid);
          const G = S.state ? {
            meta: {
              ...S.state.meta,
              contentFingerprint: g,
              status: "stale",
              updatedAtMs: s
            },
            namespaces: S.state.namespaces
          } : null;
          return {
            ...S,
            content: c,
            status: "stale",
            state: G,
            ...w ? { swipes: w } : {}
          };
        }
        return {
          ...S,
          content: c,
          ...w ? { swipes: w } : {}
        };
      }
      return S.role === "assistant" && S.status !== "idle" ? (p.push(S.turnUid), gh(S, s)) : S;
    }),
    staleTurnUids: p,
    changed: !0
  };
}
function L0(i, o, c) {
  const s = i.findIndex((v) => v.turnUid === o);
  if (s < 0)
    return {
      floors: [...i],
      staleTurnUids: [],
      changed: !1
    };
  const f = [], d = [];
  for (let v = 0; v < i.length; v++) {
    const g = i[v];
    !g || v === s || (v > s && g.role === "assistant" && g.status !== "idle" ? (f.push(g.turnUid), d.push(gh(g, c))) : d.push(g));
  }
  return {
    floors: d,
    staleTurnUids: f,
    changed: !0
  };
}
function yh(i) {
  const o = (i == null ? void 0 : i.createAbortController) ?? Ao, c = (i == null ? void 0 : i.swipeDebounceMs) ?? Mc;
  let s = 1, f = 0;
  const d = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), g = (p) => {
    const A = [...v.values()];
    v.clear();
    for (const S of A)
      S.controller.abort(p);
  };
  return {
    getChatEpoch() {
      return s;
    },
    getLatestGenerationToken() {
      return f;
    },
    getSwipeDebounceMs() {
      return c;
    },
    issueToken(p) {
      if (p.supersedePrior ?? !0)
        g("generation_superseded");
      else
        for (const [z, w] of v.entries())
          w.token.floorTurnUid === p.floorTurnUid && (v.delete(z), w.controller.abort("floor_superseded"));
      f += 1, d.set(p.floorTurnUid, f);
      const S = o(), y = {
        chatEpoch: s,
        generationToken: f,
        floorTurnUid: p.floorTurnUid,
        swipeUid: p.swipeUid,
        signal: S.signal
      };
      return v.set(f, { token: y, controller: S }), y;
    },
    validate(p) {
      if (p.chatEpoch !== s)
        return { valid: !1, reason: "CHAT_EPOCH_MISMATCH" };
      const A = d.get(p.floorTurnUid);
      return A === void 0 || p.generationToken !== A ? { valid: !1, reason: "GENERATION_SUPERSEDED" } : p.signal.aborted ? { valid: !1, reason: "SIGNAL_ABORTED" } : { valid: !0 };
    },
    invalidateFloor(p, A = "floor_invalidated") {
      d.delete(p);
      let S = 0;
      for (const [y, z] of v.entries())
        z.token.floorTurnUid === p && (v.delete(y), z.controller.abort(A), S++);
      return S;
    },
    advanceChatEpoch(p = "chat_changed") {
      return s += 1, f = 0, d.clear(), g(p), s;
    },
    completeToken(p) {
      const A = v.get(p.generationToken);
      A && A.token.chatEpoch === p.chatEpoch && v.delete(p.generationToken);
    },
    dispose() {
      d.clear(), g("disposed");
    }
  };
}
const Co = he([
  { tagName: "think", minDepth: 0, mode: "strip" },
  { tagName: "director_notes", minDepth: 2, mode: "strip" },
  { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" },
  { tagName: "character", minDepth: 4, mode: "collapse", placeholder: "[角色卡已折叠]" },
  { tagName: "time", minDepth: 4, mode: "strip" }
]);
function q0(i) {
  return i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function k0(i, o) {
  const c = q0(o.tagName.trim());
  if (!c)
    return i;
  const s = new RegExp(`<${c}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${c}>`, "gi"), f = o.mode === "collapse" ? o.placeholder ?? "" : "";
  return i.replace(s, f);
}
function G0(i, o, c = Co) {
  if (!i)
    return "";
  let s = i;
  for (const f of c)
    o >= f.minDepth && (s = k0(s, f));
  return s.replace(/\n{3,}/g, `

`).trim();
}
function Y0(i, o = Co) {
  const c = i.length - 1;
  return i.map((s, f) => {
    const d = c - f, v = G0(s.content, d, o);
    return v === s.content ? s : {
      role: s.role,
      content: v
    };
  });
}
const Iv = [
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
function ph(i, o, c = 0, s = "mvu-v2-rng") {
  const f = Number.isInteger(c) && c >= 0 ? c : 0, d = hh(`${s}${i}${o}${f}`), v = N0(d), g = () => v(), p = (y, z) => {
    const w = Math.ceil(Math.min(y, z)), G = Math.floor(Math.max(y, z));
    if (G <= w)
      return w;
    const I = G - w + 1;
    return w + Math.floor(v() * I);
  };
  return {
    nextFloat: g,
    nextInt: p,
    rollDice: (y, z) => {
      const w = Math.max(0, Math.min(64, Math.floor(y))), G = Math.max(2, Math.min(1e3, Math.floor(z))), I = [];
      for (let J = 0; J < w; J++)
        I.push(p(1, G));
      return I;
    },
    pick: (y) => {
      if (y.length === 0)
        throw new RangeError("Cannot pick from an empty array");
      const z = p(0, y.length - 1);
      return y[z];
    }
  };
}
function V0(i) {
  const o = i.salt ?? "mvu-v2-dice-pool", c = Math.max(0, Math.min(20, Math.floor(i.d20Count ?? 6))), s = Math.max(0, Math.min(20, Math.floor(i.d100Count ?? 3))), f = Math.max(0, Math.min(12, Math.floor(i.damageCountPerDie ?? 4))), d = Math.max(0, Math.min(Iv.length, Math.floor(i.mbtiCount ?? 3))), v = ph(i.turnUid, i.swipeUid, 0, o), g = v.rollDice(c, 20), p = v.rollDice(s, 100), A = {
    d4: v.rollDice(f, 4),
    d6: v.rollDice(f, 6),
    d8: v.rollDice(f, 8),
    d10: v.rollDice(f, 10),
    d12: v.rollDice(f, 12)
  }, S = [...Iv], y = [];
  for (let z = 0; z < d && S.length > 0; z++) {
    const w = v.nextInt(0, S.length - 1), G = S[w];
    G !== void 0 && (y.push(G), S.splice(w, 1));
  }
  return he({
    seedKey: `${i.turnUid}:${i.swipeUid}`,
    d20: g,
    d100: p,
    damageDice: A,
    mbtiCandidates: y
  });
}
function X0(i) {
  const o = ["[DETERMINISTIC_DICE_POOL]"];
  i.d20.length > 0 && o.push(`d20: [${i.d20.join(", ")}]`), i.d100.length > 0 && o.push(`d100: [${i.d100.join(", ")}]`);
  const c = [], s = ["d4", "d6", "d8", "d10", "d12"];
  for (const f of s) {
    const d = i.damageDice[f];
    d.length > 0 && c.push(`${f}=[${d.join(",")}]`);
  }
  return c.length > 0 && o.push(`damage: ${c.join(" ")}`), i.mbtiCandidates.length > 0 && o.push(`mbti: [${i.mbtiCandidates.join(", ")}]`), o.join(`
`);
}
const Q0 = 4096;
function Z0(i) {
  if (!i.enabled)
    return null;
  const o = i.content.trim();
  return o ? {
    id: `wb:${i.uid}`,
    keys: i.keys,
    alwaysOn: i.constant,
    priority: i.order,
    content: o
  } : null;
}
function K0(i, o) {
  return i.scope === "global" ? !0 : i.scope === "hub" ? o === null : !(o === null || i.realmId !== void 0 && i.realmId !== o.realmId);
}
function I0(i, o) {
  for (const c of o) {
    const s = c.trim().toLowerCase();
    if (s.length > 0 && i.includes(s))
      return !0;
  }
  return !1;
}
function J0(i) {
  const o = i.activeRealm ?? null, c = [...i.activeModulePrompts].filter((U) => U.gmPrompt.trim().length > 0).sort((U, Z) => U.order !== Z.order ? U.order - Z.order : U.pluginId < Z.pluginId ? -1 : U.pluginId > Z.pluginId ? 1 : 0), s = [], f = [];
  for (const U of c)
    f.push(U.pluginId), s.push(`[MODULE:${U.pluginId}]
${U.gmPrompt.trim()}`);
  o != null && o.rulesPrompt && o.rulesPrompt.trim().length > 0 && s.push(`[REALM:${o.realmId}]
${o.rulesPrompt.trim()}`);
  const d = s.join(`

`), v = Tl(d), g = i.recentMessages ?? [], p = Y0(
    g,
    i.denoiseRules ?? Co
  ), A = Math.max(1, Math.floor(i.codexScanWindow ?? 4)), y = p.slice(-A).map((U) => U.content);
  i.queryText && i.queryText.trim().length > 0 && y.push(i.queryText), o && y.push(o.name, o.realmId);
  const z = y.join(`
`).toLowerCase(), w = [];
  for (const U of i.dynamicCodexEntries ?? []) {
    if (!K0(U, o))
      continue;
    const Z = U.content.trim();
    Z && w.push({
      id: U.id,
      keys: U.keys,
      alwaysOn: !!U.alwaysOn,
      priority: U.priority,
      content: Z
    });
  }
  for (const U of i.staticWorldbookEntries ?? []) {
    const Z = Z0(U);
    Z !== null && w.push(Z);
  }
  w.sort((U, Z) => U.priority !== Z.priority ? Z.priority - U.priority : U.id < Z.id ? -1 : U.id > Z.id ? 1 : 0);
  const G = Math.max(0, Math.floor(i.maxCodexBytes ?? Q0)), I = [], J = [];
  let se = 0;
  for (const U of w) {
    if (!(U.alwaysOn || I0(z, U.keys)))
      continue;
    const re = `[CODEX:${U.id}]
${U.content}`, ge = J.length > 0 ? 2 : 0, L = Tl(re);
    se + ge + L > G || (J.push(re), I.push(U.id), se += ge + L);
  }
  const h = J.join(`

`), R = Tl(h), V = [];
  i.logicalClock && V.push(
    `[LOGICAL_CLOCK] Turn ${i.logicalClock.turn} | +${i.logicalClock.elapsedHours}h ${i.logicalClock.elapsedMinutes}m`
  );
  const le = Object.entries(i.activeSummaries ?? {}).filter(([, U]) => U.trim().length > 0).sort(([U], [Z]) => U < Z ? -1 : U > Z ? 1 : 0);
  if (le.length > 0) {
    const U = le.map(([Z, re]) => `- ${Z}: ${re.trim()}`);
    V.push(`[LIVE_STATE]
${U.join(`
`)}`);
  }
  const P = i.pendingFacts ?? [];
  if (P.length > 0) {
    const U = P.map(
      (Z) => `- (#${Z.seq} ${Z.pluginId}.${Z.actionType}) ${Z.summary}`
    );
    V.push(`[EXECUTED_ACTIONS]
${U.join(`
`)}`);
  }
  const k = i.dicePool ?? null;
  k !== null && V.push(X0(k));
  const Q = V.join(`

`), be = Tl(Q), j = [d, h, Q].filter((U) => U.length > 0).join(`

`);
  return he({
    layerA: {
      text: d,
      byteLength: v,
      includedPluginIds: f
    },
    layerB: {
      text: h,
      byteLength: R,
      denoisedMessages: p,
      recalledCodexIds: I
    },
    layerC: {
      text: Q,
      byteLength: be,
      pendingFactCount: P.length,
      dicePool: k
    },
    combinedPrompt: j,
    totalBytes: Tl(j)
  });
}
function $0(i) {
  const o = (i == null ? void 0 : i.scope) ?? "global", c = (i == null ? void 0 : i.criticality) ?? "critical", s = (i == null ? void 0 : i.extractionMode) ?? "subapi", f = (i == null ? void 0 : i.toggleable) ?? !0, d = (i == null ? void 0 : i.defaultEnabled) ?? !0, v = i == null ? void 0 : i.order, g = typeof v == "number" && Number.isFinite(v) ? Math.floor(v) : 100, p = i != null && i.customViewSlots ? [...i.customViewSlots] : [];
  return he({
    scope: o,
    criticality: c,
    extractionMode: s,
    toggleable: f,
    defaultEnabled: d,
    order: g,
    ...(i == null ? void 0 : i.displayName) !== void 0 ? { displayName: i.displayName } : {},
    ...(i == null ? void 0 : i.description) !== void 0 ? { description: i.description } : {},
    customViewSlots: p
  });
}
function F0(i) {
  if (!i.realmId || i.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const o = dt(i);
  if (!o.ok)
    throw new TypeError(`RealmStateSlot is not JSON-serializable at ${o.path}: ${o.detail}`);
  const c = ze(i);
  return he(c);
}
function W0() {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  let s = null;
  const f = (v) => {
    var S, y;
    const g = i.get(v);
    if (!g || !(o.get(v) ?? g.defaultEnabled))
      return !1;
    const A = s !== null ? c.get(s) ?? null : null;
    return A !== null ? (S = A.disabledModuleIds) != null && S.includes(v) ? !1 : (y = A.enabledModuleIds) != null && y.includes(v) ? !0 : g.scope === "global" || g.scope === "realm" : g.scope === "global" || g.scope === "hub";
  }, d = (v) => {
    const g = [];
    for (const [p, A] of i.entries())
      v != null && v.has(p) || f(p) && g.push({ id: p, order: A.order });
    return g.sort((p, A) => p.order !== A.order ? p.order - A.order : p.id < A.id ? -1 : p.id > A.id ? 1 : 0), g.map((p) => p.id);
  };
  return {
    registerModule(v, g) {
      const p = $0(g);
      return i.set(v, p), o.has(v) || o.set(v, p.defaultEnabled), p;
    },
    unregisterModule(v) {
      return o.delete(v), i.delete(v);
    },
    getManifest(v) {
      return i.get(v) ?? null;
    },
    setModuleEnabled(v, g) {
      const p = i.get(v);
      return p ? !g && !p.toggleable ? { ok: !1, reason: `Module '${v}' is non-toggleable and cannot be disabled` } : (o.set(v, g), { ok: !0 }) : { ok: !1, reason: `Module '${v}' is not registered` };
    },
    isModuleEnabledFlag(v) {
      const g = i.get(v);
      return g ? o.get(v) ?? g.defaultEnabled : !1;
    },
    isModuleActive: f,
    enterRealm(v) {
      const g = F0(v);
      return c.set(g.realmId, g), s = g.kind === "hub" ? null : g.realmId, g;
    },
    exitRealm() {
      s = null;
    },
    getActiveRealm() {
      return s === null ? null : c.get(s) ?? null;
    },
    listRealms() {
      return [...c.values()];
    },
    getOrderedActiveModuleIds: d,
    getSubApiExtractableModuleIds(v) {
      return d(v).filter((g) => {
        const p = i.get(g);
        return p !== void 0 && p.extractionMode !== "none";
      });
    },
    getToggleSnapshot() {
      var p;
      const v = {}, g = [...i.keys()].sort();
      for (const A of g)
        v[A] = o.get(A) ?? ((p = i.get(A)) == null ? void 0 : p.defaultEnabled) ?? !0;
      return he(v);
    },
    restoreToggles(v) {
      for (const [g, p] of Object.entries(v)) {
        const A = i.get(g);
        if (A) {
          if (!p && !A.toggleable) {
            o.set(g, !0);
            continue;
          }
          o.set(g, !!p);
        }
      }
    }
  };
}
const Jv = he({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function P0(i) {
  return Xe(i) ? typeof i.turn == "number" && Number.isInteger(i.turn) && i.turn >= 0 && typeof i.elapsedHours == "number" && Number.isFinite(i.elapsedHours) && i.elapsedHours >= 0 && typeof i.elapsedMinutes == "number" && Number.isFinite(i.elapsedMinutes) && i.elapsedMinutes >= 0 : !1;
}
function ep(i) {
  return !(!Xe(i) || typeof i.factId != "string" || i.factId.length === 0 || typeof i.seq != "number" || !Number.isInteger(i.seq) || i.seq < 1 || typeof i.pluginId != "string" || i.pluginId.length === 0 || typeof i.actionType != "string" || i.actionType.length === 0 || typeof i.summary != "string" || typeof i.createdAtMs != "number" || !Number.isFinite(i.createdAtMs) || i.createdAtMs < 0 || i.tags !== void 0 && (!Array.isArray(i.tags) || !i.tags.every((o) => typeof o == "string")) || i.payload !== void 0 && !Xe(i.payload));
}
function tp(i) {
  if (!Xe(i) || typeof i.baseTurnUid != "string" || typeof i.baseSwipeUid != "string" || typeof i.actionSeq != "number" || !Number.isInteger(i.actionSeq) || i.actionSeq < 0 || typeof i.updatedAtMs != "number" || !Number.isFinite(i.updatedAtMs) || i.updatedAtMs < 0 || i.activeRealmId !== null && typeof i.activeRealmId != "string" || !P0(i.logicalClock) || !Xe(i.draftNamespaces) || !Array.isArray(i.pendingFacts) || !i.pendingFacts.every(ep) || !dt(i).ok)
    return null;
  const c = ze(i);
  return he(c);
}
function np() {
  let i = null;
  const o = (c, s) => i !== null && i.baseTurnUid === c && i.baseSwipeUid === s;
  return {
    getDraft() {
      return i;
    },
    isCompatibleWith: o,
    commitDraftStep(c) {
      const s = dt(c.draftNamespaces);
      if (!s.ok)
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${s.path}: ${s.detail}`
        );
      const f = o(c.baseTurnUid, c.baseSwipeUid) ? i : null, d = ((f == null ? void 0 : f.actionSeq) ?? 0) + 1, v = [
        ...(f == null ? void 0 : f.pendingFacts) ?? [],
        ...c.appendedFacts
      ], g = he({
        baseTurnUid: c.baseTurnUid,
        baseSwipeUid: c.baseSwipeUid,
        actionSeq: d,
        updatedAtMs: c.updatedAtMs,
        activeRealmId: c.activeRealmId,
        logicalClock: {
          turn: c.logicalClock.turn,
          elapsedHours: c.logicalClock.elapsedHours,
          elapsedMinutes: c.logicalClock.elapsedMinutes
        },
        draftNamespaces: ze(c.draftNamespaces),
        pendingFacts: ze(v)
      });
      return i = g, g;
    },
    consumeIfCompatible(c, s) {
      if (!o(c, s))
        return i = null, null;
      const f = i;
      return i = null, f;
    },
    discard() {
      return i === null ? !1 : (i = null, !0);
    },
    serialize() {
      return i === null ? null : JSON.stringify(i);
    },
    restore(c) {
      let s = c;
      if (typeof c == "string") {
        if (c.trim().length === 0)
          return i = null, null;
        try {
          s = JSON.parse(c);
        } catch {
          return null;
        }
      }
      const f = tp(s);
      return f === null ? null : (i = f, f);
    }
  };
}
function Wl(i) {
  return i instanceof Error ? i.message || i.name : String(i);
}
function lp(i, o) {
  const c = typeof o.turnsDelta == "number" && Number.isFinite(o.turnsDelta) ? Math.max(0, Math.floor(o.turnsDelta)) : 0, s = typeof o.hoursDelta == "number" && Number.isFinite(o.hoursDelta) ? Math.max(0, Math.floor(o.hoursDelta)) : 0, f = typeof o.minutesDelta == "number" && Number.isFinite(o.minutesDelta) ? Math.max(0, Math.floor(o.minutesDelta)) : 0, d = i.elapsedMinutes + f, v = Math.floor(d / 60), g = d % 60;
  return {
    turn: i.turn + c,
    elapsedHours: i.elapsedHours + s + v,
    elapsedMinutes: g
  };
}
function $v(i) {
  return i.turn > 0 || i.elapsedHours > 0 || i.elapsedMinutes > 0;
}
function ap(i) {
  return Xe(i) ? !!(i.rejected === !0 && typeof i.reason == "string" || Object.prototype.hasOwnProperty.call(i, "nextState")) : !1;
}
function up(i) {
  const o = dt(i);
  if (!o.ok)
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${o.path}: ${o.detail}`);
  const c = i.metadata !== void 0 ? ze(i.metadata) : void 0, s = {
    worldId: i.worldId,
    characterId: i.characterId,
    loreEntries: [...i.loreEntries],
    ...c !== void 0 ? { metadata: c } : {}
  };
  return he(s);
}
function ip(i) {
  return i === "neutral" || i === "positive" || i === "warning" || i === "critical";
}
function Sc(i) {
  if (!Array.isArray(i))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const o = [];
  for (let c = 0; c < i.length; c++) {
    const s = i[c];
    if (!Xe(s))
      return { ok: !1, message: `StageCue[${c}] must be a plain object` };
    if (typeof s.type != "string" || s.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${c}].type must be a non-empty string` };
    if (!Array.isArray(s.actors) || !s.actors.every((p) => typeof p == "string"))
      return { ok: !1, message: `StageCue[${c}].actors must be a string array` };
    if (!ip(s.tone))
      return { ok: !1, message: `StageCue[${c}].tone is invalid` };
    if (!Xe(s.deltas))
      return { ok: !1, message: `StageCue[${c}].deltas must be a plain object` };
    const f = {};
    for (const p of Object.keys(s.deltas)) {
      const A = s.deltas[p];
      if (typeof A == "number") {
        if (!Number.isFinite(A))
          return { ok: !1, message: `StageCue[${c}].deltas.${p} must be finite` };
        f[p] = A;
      } else if (typeof A == "string" || typeof A == "boolean")
        f[p] = A;
      else
        return {
          ok: !1,
          message: `StageCue[${c}].deltas.${p} must be finite number, string, or boolean`
        };
    }
    let d;
    if (s.tags !== void 0) {
      if (!Array.isArray(s.tags) || !s.tags.every((p) => typeof p == "string"))
        return { ok: !1, message: `StageCue[${c}].tags must be a string array` };
      d = [...s.tags];
    }
    let v;
    if (s.payload !== void 0) {
      if (!Xe(s.payload))
        return { ok: !1, message: `StageCue[${c}].payload must be a plain object` };
      const p = dt(s.payload);
      if (!p.ok)
        return {
          ok: !1,
          message: `StageCue[${c}].payload is not serializable at ${p.path}: ${p.detail}`
        };
      const A = ze(s.payload);
      if (!Xe(A))
        return { ok: !1, message: `StageCue[${c}].payload failed clone validation` };
      v = A;
    }
    const g = {
      type: s.type,
      actors: [...s.actors],
      deltas: f,
      tone: s.tone,
      ...d !== void 0 ? { tags: d } : {},
      ...v !== void 0 ? { payload: v } : {}
    };
    o.push(he(g));
  }
  return { ok: !0, cues: he(o) };
}
function Fv(i, o, c, s, f, d, v, g) {
  if (!i || i.length === 0)
    return [];
  const p = [];
  for (let A = 0; A < i.length; A++) {
    const S = i[A];
    if (!S || typeof S.summary != "string")
      continue;
    let y;
    if (S.payload !== void 0 && dt(S.payload).ok) {
      const G = ze(S.payload);
      Xe(G) && (y = G);
    }
    const z = {
      factId: Cc(
        "fact",
        `${d}:${v}:${s}:${o}:${c}:${S.summary}`,
        g + A
      ),
      seq: s,
      pluginId: o,
      actionType: c,
      summary: S.summary,
      ...S.tags ? { tags: [...S.tags] } : {},
      ...y !== void 0 ? { payload: y } : {},
      createdAtMs: f
    };
    p.push(he(z));
  }
  return p;
}
function cp(i, o) {
  return {
    id: i.id,
    version: i.version,
    schemaVersion: i.schemaVersion,
    manifest: o,
    ...i.gmPrompt !== void 0 ? { gmPrompt: i.gmPrompt } : {},
    resolveBaseState(c, s) {
      if (s !== void 0 && Object.prototype.hasOwnProperty.call(s, i.id))
        return { ok: !0, state: s[i.id] };
      if (!(c !== null && Object.prototype.hasOwnProperty.call(c.namespaces, i.id)))
        try {
          return { ok: !0, state: i.initialState() };
        } catch (g) {
          return { ok: !1, phase: "initialState", message: Wl(g) };
        }
      const d = c.namespaces[i.id], v = c.meta.schemaVersions[i.id];
      if (v !== i.schemaVersion)
        try {
          const g = typeof v == "number" ? v : 0;
          return { ok: !0, state: i.migrate(d, g) };
        } catch (g) {
          return { ok: !1, phase: "migrate", message: Wl(g) };
        }
      return { ok: !0, state: d };
    },
    validateDelta(c) {
      const s = i.extractionSpec.validate(c);
      return s.ok ? { ok: !0, value: s.value } : { ok: !1, message: s.reason };
    },
    reduce(c, s, f) {
      const d = c, v = s;
      return i.reduce(d, v, f);
    },
    ...i.reduceV2 ? {
      reduceV2(c, s, f) {
        const d = c, v = s;
        return i.reduceV2(d, v, f);
      }
    } : {},
    ...i.handleAction ? {
      handleAction(c, s, f, d) {
        const v = c;
        return i.handleAction(v, s, f, d);
      }
    } : {},
    ...i.handleEvent ? {
      handleEvent(c, s, f) {
        const d = c;
        return i.handleEvent(d, s, f);
      }
    } : {},
    ...i.buildCodexEntries ? {
      buildCodexEntries(c, s) {
        const f = c;
        return i.buildCodexEntries(f, s);
      }
    } : {},
    ...i.buildDeclarativePanel ? {
      buildDeclarativePanel(c, s) {
        const f = c;
        return i.buildDeclarativePanel(f, s);
      }
    } : {},
    formatSummary(c) {
      const s = c;
      return i.formatSummary(s);
    },
    ...i.postCommit ? { postCommit: i.postCommit } : {}
  };
}
function sp(i) {
  const o = up(i.world), c = i.codec ?? Oc(), s = i.circuitBreakerThreshold ?? A0;
  if (!Number.isInteger(s) || s < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const f = i.tokenManager ?? yh(), d = i.realmManager ?? W0(), v = i.stagedDraftManager ?? np(), g = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), A = () => {
    const h = /* @__PURE__ */ new Set();
    for (const [R, V] of p.entries())
      V.status === "circuit_open" && h.add(R);
    return h;
  }, S = () => {
    const h = {};
    for (const [R, V] of p.entries())
      h[R] = he({
        pluginId: R,
        consecutiveFailures: V.consecutiveFailures,
        threshold: s,
        status: V.status,
        ...V.lastError !== void 0 ? { lastError: V.lastError } : {},
        ...V.trippedAtMs !== void 0 ? { trippedAtMs: V.trippedAtMs } : {}
      });
    return he(h);
  }, y = (h, R, V) => {
    const le = p.get(h);
    le && (le.consecutiveFailures += 1, le.lastError = R, le.consecutiveFailures >= s ? (le.status = "circuit_open", le.trippedAtMs = V) : le.status = "degraded");
  }, z = (h) => {
    const R = p.get(h);
    R && (R.consecutiveFailures = 0, R.status = "healthy", delete R.lastError, delete R.trippedAtMs);
  }, w = (h, R) => ({
    world: o,
    activeRealm: d.getActiveRealm(),
    logicalClock: he({ ...R }),
    readNamespace(V) {
      if (Object.prototype.hasOwnProperty.call(h, V))
        return h[V];
    }
  }), G = (h, R, V, le, P) => ({
    ...w(h, R),
    turnUid: V,
    swipeUid: le,
    actionSeq: P,
    rng: ph(V, le, P)
  }), I = (h, R, V, le, P, k, Q, be) => {
    const ue = [...h];
    let j = V;
    const U = [], Z = [], re = [];
    let ge = 0, L = be;
    for (; ue.length > 0; ) {
      const K = ue.shift();
      if (!K)
        break;
      if (K.hop > 8)
        return {
          ok: !1,
          failureCode: "MAX_EVENT_HOPS_EXCEEDED",
          reason: `DomainEvent '${K.input.type}' exceeded max hop limit (8)`,
          logicalClock: j,
          emittedEvents: U,
          emittedFacts: Z,
          stageCues: re
        };
      const te = dt(K.input.payload);
      if (!te.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${K.input.type}' payload not serializable at ${te.path}: ${te.detail}`,
          logicalClock: j,
          emittedEvents: U,
          emittedFacts: Z,
          stageCues: re
        };
      const ve = ze(K.input.payload);
      if (!Xe(ve))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${K.input.type}' payload must be a plain object`,
          logicalClock: j,
          emittedEvents: U,
          emittedFacts: Z,
          stageCues: re
        };
      const ee = he({
        eventId: Cc(
          "evt",
          `${le}:${P}:${k}:${K.sourcePluginId}:${K.input.type}:${K.hop}`,
          ge++
        ),
        sourcePluginId: K.sourcePluginId,
        hop: K.hop,
        type: K.input.type,
        ...K.input.targetPluginId !== void 0 ? { targetPluginId: K.input.targetPluginId } : {},
        payload: ve
      });
      U.push(ee), ee.type === qu && (j = lp(j, ee.payload));
      const Ue = [];
      if (ee.targetPluginId !== void 0) {
        const Te = g.get(ee.targetPluginId), He = p.get(ee.targetPluginId);
        Te && Te.handleEvent && (He == null ? void 0 : He.status) !== "circuit_open" && d.isModuleActive(Te.id) && Ue.push(Te.id);
      } else {
        const Te = [...g.keys()].sort();
        for (const He of Te) {
          if (He === ee.sourcePluginId)
            continue;
          const E = g.get(He), q = p.get(He);
          E && E.handleEvent && (q == null ? void 0 : q.status) !== "circuit_open" && d.isModuleActive(He) && Ue.push(He);
        }
      }
      for (const Te of Ue) {
        const He = g.get(Te);
        if (!He || !He.handleEvent)
          continue;
        const E = Object.prototype.hasOwnProperty.call(R, Te) ? he(ze(R[Te])) : he(ze(He.resolveBaseState(null).ok ? He.resolveBaseState(null).state : {})), q = G(
          R,
          j,
          le,
          P,
          k
        );
        let F;
        try {
          F = He.handleEvent(E, ee, q);
        } catch (x) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${Te}' threw in handleEvent('${ee.type}'): ${Wl(x)}`,
            logicalClock: j,
            emittedEvents: U,
            emittedFacts: Z,
            stageCues: re
          };
        }
        if (F.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: F.reason,
            logicalClock: j,
            emittedEvents: U,
            emittedFacts: Z,
            stageCues: re
          };
        const ne = dt(F.nextState);
        if (!ne.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${Te}' produced non-serializable state at ${ne.path}: ${ne.detail}`,
            logicalClock: j,
            emittedEvents: U,
            emittedFacts: Z,
            stageCues: re
          };
        if (R[Te] = he(ze(F.nextState)), F.cues && F.cues.length > 0) {
          const x = Sc(F.cues);
          if (!x.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${Te}' emitted invalid StageCue: ${x.message}`,
              logicalClock: j,
              emittedEvents: U,
              emittedFacts: Z,
              stageCues: re
            };
          re.push(...x.cues);
        }
        if (F.actionFacts && F.actionFacts.length > 0) {
          const x = Fv(
            F.actionFacts,
            Te,
            `event:${ee.type}`,
            k,
            Q,
            le,
            P,
            L
          );
          L += x.length, Z.push(...x);
        }
        if (F.events && F.events.length > 0)
          for (const x of F.events)
            ue.push({
              sourcePluginId: Te,
              hop: ee.hop + 1,
              input: x
            });
      }
    }
    return {
      ok: !0,
      logicalClock: j,
      emittedEvents: U,
      emittedFacts: Z,
      stageCues: re
    };
  }, J = (h, R, V) => {
    const le = R ?? (h == null ? void 0 : h.meta.turnUid) ?? "", P = V ?? (h == null ? void 0 : h.meta.swipeUid) ?? "", k = v.isCompatibleWith(le, P) ? v.getDraft() : null, Q = {};
    if (h)
      for (const ue of Object.keys(h.namespaces))
        Q[ue] = ze(h.namespaces[ue]);
    if (k)
      for (const ue of Object.keys(k.draftNamespaces))
        Q[ue] = ze(k.draftNamespaces[ue]);
    for (const [ue, j] of g.entries())
      if (!Object.prototype.hasOwnProperty.call(Q, ue)) {
        const U = j.resolveBaseState(h);
        U.ok && dt(U.state).ok && (Q[ue] = ze(U.state));
      }
    const be = k ? { ...k.logicalClock } : h != null && h.meta.logicalClock ? { ...h.meta.logicalClock } : { ...Jv };
    return { namespaces: Q, logicalClock: be, compatibleDraft: k };
  }, se = (h) => {
    var Te, He;
    const R = J(
      h.baseEnvelope,
      h.baseTurnUid,
      h.baseSwipeUid
    ), V = he(ze(R.namespaces)), le = he({ ...R.logicalClock }), P = (((Te = R.compatibleDraft) == null ? void 0 : Te.actionSeq) ?? 0) + 1, k = (E, q) => ({
      ok: !1,
      failureCode: E,
      reason: q,
      draftNamespaces: V,
      logicalClock: le,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: v.getDraft()
    }), Q = h.params ?? {}, be = dt(Q);
    if (!be.ok)
      return k(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${be.path}: ${be.detail}`
      );
    const ue = he(ze(Q)), j = ze(R.namespaces);
    let U = { ...R.logicalClock };
    const Z = [], re = [], ge = [];
    if (h.pluginId === "kernel" && h.actionType === qu)
      Z.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: qu,
          payload: ue
        }
      });
    else {
      const E = g.get(h.pluginId);
      if (!E)
        return k("PLUGIN_NOT_FOUND", `Plugin '${h.pluginId}' is not registered`);
      const q = p.get(h.pluginId);
      if ((q == null ? void 0 : q.status) === "circuit_open")
        return k("PLUGIN_CIRCUIT_OPEN", `Plugin '${h.pluginId}' circuit breaker is open`);
      if (!d.isModuleActive(h.pluginId))
        return k("PLUGIN_INACTIVE", `Plugin '${h.pluginId}' is currently inactive`);
      if (!E.handleAction)
        return k(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${h.pluginId}' does not implement handleAction`
        );
      const F = he(ze(j[h.pluginId])), ne = G(
        j,
        U,
        h.baseTurnUid,
        h.baseSwipeUid,
        P
      );
      let x;
      try {
        x = E.handleAction(F, h.actionType, ue, ne);
      } catch (fe) {
        return k("PLUGIN_EXCEPTION", Wl(fe));
      }
      if (x.rejected === !0)
        return k("TRANSACTION_REJECTED", x.reason);
      const me = dt(x.nextState);
      if (!me.ok)
        return k(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${me.path}: ${me.detail}`
        );
      if (j[h.pluginId] = he(ze(x.nextState)), x.cues && x.cues.length > 0) {
        const fe = Sc(x.cues);
        if (!fe.ok)
          return k("NON_SERIALIZABLE_STATE", fe.message);
        ge.push(...fe.cues);
      }
      if (x.actionFacts && x.actionFacts.length > 0 && re.push(
        ...Fv(
          x.actionFacts,
          h.pluginId,
          h.actionType,
          P,
          h.nowMs,
          h.baseTurnUid,
          h.baseSwipeUid,
          0
        )
      ), x.events && x.events.length > 0)
        for (const fe of x.events)
          Z.push({
            sourcePluginId: h.pluginId,
            hop: 1,
            input: fe
          });
    }
    const L = I(
      Z,
      j,
      U,
      h.baseTurnUid,
      h.baseSwipeUid,
      P,
      h.nowMs,
      re.length
    );
    if (!L.ok)
      return k(
        L.failureCode ?? "TRANSACTION_REJECTED",
        L.reason ?? "Event cascade rejected"
      );
    U = L.logicalClock;
    const K = he([...re, ...L.emittedFacts]), te = he([...ge, ...L.stageCues]), ve = he(
      ze(j)
    ), ee = he({ ...U });
    let Ue = v.getDraft();
    return h.persistToStagedDraft !== !1 && (Ue = v.commitDraftStep({
      baseTurnUid: h.baseTurnUid,
      baseSwipeUid: h.baseSwipeUid,
      updatedAtMs: h.nowMs,
      activeRealmId: ((He = d.getActiveRealm()) == null ? void 0 : He.realmId) ?? null,
      logicalClock: ee,
      draftNamespaces: ve,
      appendedFacts: K
    })), {
      ok: !0,
      draftNamespaces: ve,
      logicalClock: ee,
      emittedEvents: he(L.emittedEvents),
      emittedFacts: K,
      stageCues: te,
      stagedDraft: Ue
    };
  };
  return {
    getWorldDomain() {
      return o;
    },
    getTokenManager() {
      return f;
    },
    getCodec() {
      return c;
    },
    getRealmManager() {
      return d;
    },
    getStagedDraftManager() {
      return v;
    },
    registerPlugin(h) {
      if (!h.id || h.id.trim().length === 0)
        throw new Error("Plugin id must be a non-empty string");
      if (!Number.isInteger(h.schemaVersion) || h.schemaVersion < 1)
        throw new Error(`Plugin '${h.id}' schemaVersion must be a positive integer`);
      if (g.has(h.id))
        throw new Error(`Plugin '${h.id}' is already registered`);
      const R = d.registerModule(h.id, h.manifest);
      g.set(h.id, cp(h, R)), p.set(h.id, {
        consecutiveFailures: 0,
        status: "healthy"
      });
    },
    unregisterPlugin(h) {
      return p.delete(h), d.unregisterModule(h), g.delete(h);
    },
    listPluginIds() {
      return [...g.keys()];
    },
    getPluginManifest(h) {
      return d.getManifest(h);
    },
    setModuleEnabled(h, R) {
      return d.setModuleEnabled(h, R);
    },
    enterRealm(h) {
      return d.enterRealm(h);
    },
    exitRealm() {
      d.exitRealm();
    },
    getActiveRealm() {
      return d.getActiveRealm();
    },
    getActivePluginIds() {
      return d.getOrderedActiveModuleIds(A());
    },
    getSubApiExtractablePluginIds() {
      return d.getSubApiExtractableModuleIds(A());
    },
    getCircuitStates() {
      return S();
    },
    resetPluginCircuit(h) {
      const R = p.get(h);
      return R ? (R.consecutiveFailures = 0, R.status = "healthy", delete R.lastError, delete R.trippedAtMs, !0) : !1;
    },
    formatSummaries(h) {
      const R = {};
      if (!h)
        return R;
      for (const [V, le] of g.entries()) {
        const P = p.get(V);
        if ((P == null ? void 0 : P.status) !== "circuit_open" && d.isModuleActive(V) && Object.prototype.hasOwnProperty.call(h.namespaces, V))
          try {
            R[V] = le.formatSummary(h.namespaces[V]);
          } catch {
          }
      }
      return R;
    },
    dispatchAction: se,
    tickClock(h) {
      const R = {};
      return h.payload.turnsDelta !== void 0 && (R.turnsDelta = h.payload.turnsDelta), h.payload.hoursDelta !== void 0 && (R.hoursDelta = h.payload.hoursDelta), h.payload.minutesDelta !== void 0 && (R.minutesDelta = h.payload.minutesDelta), h.payload.reason !== void 0 && (R.reason = h.payload.reason), se({
        pluginId: "kernel",
        actionType: qu,
        params: R,
        baseEnvelope: h.baseEnvelope,
        baseTurnUid: h.baseTurnUid,
        baseSwipeUid: h.baseSwipeUid,
        nowMs: h.nowMs,
        ...h.persistToStagedDraft !== void 0 ? { persistToStagedDraft: h.persistToStagedDraft } : {}
      });
    },
    assembleContext(h) {
      var ue, j, U;
      const R = J(
        h.baseEnvelope,
        ((ue = h.baseEnvelope) == null ? void 0 : ue.meta.turnUid) ?? "",
        ((j = h.baseEnvelope) == null ? void 0 : j.meta.swipeUid) ?? ""
      ), V = d.getOrderedActiveModuleIds(A()), le = w(R.namespaces, R.logicalClock), P = [], k = [], Q = {};
      for (const Z of V) {
        const re = g.get(Z);
        if (re && (re.gmPrompt && re.gmPrompt.trim().length > 0 && P.push({
          pluginId: Z,
          order: re.manifest.order,
          gmPrompt: re.gmPrompt
        }), Object.prototype.hasOwnProperty.call(R.namespaces, Z))) {
          const ge = he(ze(R.namespaces[Z]));
          try {
            const L = re.formatSummary(ge);
            L.trim().length > 0 && (Q[Z] = L);
          } catch {
          }
          if (re.buildCodexEntries)
            try {
              const L = re.buildCodexEntries(ge, le);
              Array.isArray(L) && k.push(...L);
            } catch {
            }
        }
      }
      const be = h.includeDicePool ? V0({
        turnUid: h.turnUid,
        swipeUid: h.swipeUid
      }) : null;
      return J0({
        activeModulePrompts: P,
        activeRealm: d.getActiveRealm(),
        ...h.recentMessages ? { recentMessages: h.recentMessages } : {},
        ...h.queryText !== void 0 ? { queryText: h.queryText } : {},
        dynamicCodexEntries: k,
        ...h.staticWorldbookEntries ? { staticWorldbookEntries: h.staticWorldbookEntries } : {},
        activeSummaries: Q,
        pendingFacts: ((U = R.compatibleDraft) == null ? void 0 : U.pendingFacts) ?? [],
        logicalClock: $v(R.logicalClock) ? R.logicalClock : null,
        dicePool: be,
        ...h.denoiseRules ? { denoiseRules: h.denoiseRules } : {},
        ...h.maxCodexBytes !== void 0 ? { maxCodexBytes: h.maxCodexBytes } : {},
        ...h.codexScanWindow !== void 0 ? { codexScanWindow: h.codexScanWindow } : {}
      });
    },
    buildDeclarativePanels(h) {
      const R = J(
        h,
        (h == null ? void 0 : h.meta.turnUid) ?? "",
        (h == null ? void 0 : h.meta.swipeUid) ?? ""
      ), V = d.getOrderedActiveModuleIds(A()), le = w(R.namespaces, R.logicalClock), P = [];
      for (const k of V) {
        const Q = g.get(k);
        if (!(!Q || !Q.buildDeclarativePanel) && Object.prototype.hasOwnProperty.call(R.namespaces, k))
          try {
            const be = he(ze(R.namespaces[k])), ue = Q.buildDeclarativePanel(be, le);
            if (ue !== null && dt(ue).ok) {
              const U = he(ze(ue));
              P.push({
                spec: U,
                order: ue.order ?? Q.manifest.order
              });
            }
          } catch {
          }
      }
      return P.sort((k, Q) => k.order !== Q.order ? k.order - Q.order : k.spec.pluginId < Q.spec.pluginId ? -1 : k.spec.pluginId > Q.spec.pluginId ? 1 : 0), he(P.map((k) => k.spec));
    },
    commitTurn(h) {
      if (h.token !== void 0) {
        const x = f.validate(h.token);
        if (!x.valid)
          return {
            status: "sync_failed",
            failureReason: "TOKEN_INVALIDATED",
            tokenInvalidationReason: x.reason,
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: [],
            skippedCircuitOpenPlugins: [],
            circuitStates: S()
          };
      }
      const R = h.ancestorState ? he({
        meta: {
          ...h.ancestorState.meta,
          schemaVersions: { ...h.ancestorState.meta.schemaVersions }
        },
        namespaces: ze(h.ancestorState.namespaces)
      }) : null, V = (R == null ? void 0 : R.meta.turnUid) ?? "", le = (R == null ? void 0 : R.meta.swipeUid) ?? "", P = v.isCompatibleWith(V, le) ? v.getDraft() : null;
      let k = P ? { ...P.logicalClock } : R != null && R.meta.logicalClock ? { ...R.meta.logicalClock } : { ...Jv };
      const Q = [], be = [], ue = h.rawDeltas ?? {}, j = [], U = {}, Z = {}, re = [...g.values()];
      for (const x of re) {
        const me = p.get(x.id), fe = x.manifest.criticality === "optional";
        if ((me == null ? void 0 : me.status) === "circuit_open") {
          be.push(x.id), P && Object.prototype.hasOwnProperty.call(P.draftNamespaces, x.id) ? (U[x.id] = ze(P.draftNamespaces[x.id]), Z[x.id] = x.schemaVersion) : R && Object.prototype.hasOwnProperty.call(R.namespaces, x.id) && (U[x.id] = ze(R.namespaces[x.id]), Z[x.id] = R.meta.schemaVersions[x.id] ?? x.schemaVersion);
          continue;
        }
        if (!d.isModuleActive(x.id)) {
          P && Object.prototype.hasOwnProperty.call(P.draftNamespaces, x.id) ? (U[x.id] = ze(P.draftNamespaces[x.id]), Z[x.id] = x.schemaVersion) : R && Object.prototype.hasOwnProperty.call(R.namespaces, x.id) && (U[x.id] = ze(R.namespaces[x.id]), Z[x.id] = R.meta.schemaVersions[x.id] ?? x.schemaVersion);
          continue;
        }
        const $ = x.resolveBaseState(
          R,
          P == null ? void 0 : P.draftNamespaces
        );
        if (!$.ok) {
          Q.push({
            pluginId: x.id,
            phase: $.phase,
            message: $.message
          }), y(x.id, $.message, h.updatedAtMs), R && Object.prototype.hasOwnProperty.call(R.namespaces, x.id) && (U[x.id] = ze(R.namespaces[x.id]), Z[x.id] = R.meta.schemaVersions[x.id] ?? x.schemaVersion);
          continue;
        }
        const oe = dt($.state);
        if (!oe.ok) {
          const Se = `Non-serializable base state at ${oe.path}: ${oe.detail}`;
          Q.push({
            pluginId: x.id,
            phase: "serialize",
            message: Se
          }), y(x.id, Se, h.updatedAtMs);
          continue;
        }
        const we = he(ze($.state)), Ut = Object.prototype.hasOwnProperty.call(ue, x.id);
        if (x.manifest.extractionMode === "none" && !Ut) {
          U[x.id] = we, Z[x.id] = x.schemaVersion, j.push({
            entry: x,
            frozenBaseState: we,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const hn = Ut ? ue[x.id] : {};
        let Tt;
        try {
          const Se = x.validateDelta(hn);
          if (!Se.ok) {
            if (Q.push({
              pluginId: x.id,
              phase: "validate",
              message: Se.message
            }), fe) {
              y(x.id, Se.message, h.updatedAtMs), U[x.id] = we, Z[x.id] = x.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: Q,
              skippedCircuitOpenPlugins: be,
              circuitStates: S()
            };
          }
          Tt = Se.value;
        } catch (Se) {
          const _t = Wl(Se);
          Q.push({
            pluginId: x.id,
            phase: "validate",
            message: _t
          }), y(x.id, _t, h.updatedAtMs), U[x.id] = we, Z[x.id] = x.schemaVersion;
          continue;
        }
        const $e = dt(Tt);
        if (!$e.ok) {
          const Se = `Non-serializable validated delta at ${$e.path}: ${$e.detail}`;
          if (Q.push({
            pluginId: x.id,
            phase: "validate",
            message: Se
          }), fe) {
            y(x.id, Se, h.updatedAtMs), U[x.id] = we, Z[x.id] = x.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: Q,
            skippedCircuitOpenPlugins: be,
            circuitStates: S()
          };
        }
        j.push({
          entry: x,
          frozenBaseState: we,
          validatedDelta: he(ze(Tt)),
          skipReduce: !1
        });
      }
      const ge = /* @__PURE__ */ new Set(), L = [], K = [], te = {};
      for (const x of j)
        te[x.entry.id] = x.frozenBaseState;
      for (const x of j) {
        if (x.skipReduce) {
          ge.add(x.entry.id);
          continue;
        }
        const me = x.entry.manifest.criticality === "optional";
        try {
          let fe;
          if (x.entry.reduceV2) {
            const oe = G(
              te,
              k,
              h.turnUid,
              h.swipeUid,
              0
            ), we = x.entry.reduceV2(
              x.frozenBaseState,
              x.validatedDelta,
              oe
            );
            if (ap(we)) {
              if (we.rejected === !0) {
                if (Q.push({
                  pluginId: x.entry.id,
                  phase: "reduce",
                  message: we.reason
                }), me) {
                  y(x.entry.id, we.reason, h.updatedAtMs), U[x.entry.id] = x.frozenBaseState, Z[x.entry.id] = x.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: !1,
                  stageCues: [],
                  pluginErrors: Q,
                  skippedCircuitOpenPlugins: be,
                  circuitStates: S()
                };
              }
              if (fe = we.nextState, we.cues && we.cues.length > 0) {
                const Ut = Sc(we.cues);
                Ut.ok && K.push(...Ut.cues);
              }
              if (we.events && we.events.length > 0)
                for (const Ut of we.events)
                  L.push({
                    sourcePluginId: x.entry.id,
                    hop: 1,
                    input: Ut
                  });
            } else
              fe = we;
          } else
            fe = x.entry.reduce(
              x.frozenBaseState,
              x.validatedDelta,
              o
            );
          const $ = dt(fe);
          if (!$.ok) {
            const oe = `Non-serializable reduced state at ${$.path}: ${$.detail}`;
            Q.push({
              pluginId: x.entry.id,
              phase: "serialize",
              message: oe
            }), y(x.entry.id, oe, h.updatedAtMs), U[x.entry.id] = x.frozenBaseState, Z[x.entry.id] = x.entry.schemaVersion;
            continue;
          }
          U[x.entry.id] = he(ze(fe)), Z[x.entry.id] = x.entry.schemaVersion, ge.add(x.entry.id);
        } catch (fe) {
          const $ = Wl(fe);
          Q.push({
            pluginId: x.entry.id,
            phase: "reduce",
            message: $
          }), y(x.entry.id, $, h.updatedAtMs), U[x.entry.id] = x.frozenBaseState, Z[x.entry.id] = x.entry.schemaVersion;
        }
      }
      if (h.clockTick) {
        const x = {};
        h.clockTick.turnsDelta !== void 0 && (x.turnsDelta = h.clockTick.turnsDelta), h.clockTick.hoursDelta !== void 0 && (x.hoursDelta = h.clockTick.hoursDelta), h.clockTick.minutesDelta !== void 0 && (x.minutesDelta = h.clockTick.minutesDelta), h.clockTick.reason !== void 0 && (x.reason = h.clockTick.reason), L.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: qu,
            payload: x
          }
        });
      }
      if (L.length > 0) {
        const x = I(
          L,
          U,
          k,
          h.turnUid,
          h.swipeUid,
          0,
          h.updatedAtMs,
          0
        );
        if (!x.ok)
          return Q.push({
            pluginId: "kernel",
            phase: "handleEvent",
            message: x.reason ?? "DomainEvent cascade failed"
          }), {
            status: "sync_failed",
            failureReason: x.failureCode === "MAX_EVENT_HOPS_EXCEEDED" ? "MAX_EVENT_HOPS_EXCEEDED" : "TRANSACTION_REJECTED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: Q,
            skippedCircuitOpenPlugins: be,
            circuitStates: S()
          };
        k = x.logicalClock, K.push(...x.stageCues);
      }
      const ve = Object.keys(U).sort(), ee = {}, Ue = {};
      for (const x of ve) {
        ee[x] = U[x];
        const me = Z[x];
        me !== void 0 && (Ue[x] = me);
      }
      const Te = d.getActiveRealm(), He = [...g.keys()].some(
        (x) => !d.isModuleActive(x)
      ), E = d.getOrderedActiveModuleIds(A()), q = $v(k) || (R == null ? void 0 : R.meta.logicalClock) !== void 0, F = he({
        meta: {
          turnUid: h.turnUid,
          swipeUid: h.swipeUid,
          contentFingerprint: Mn(h.content),
          status: "committed",
          updatedAtMs: h.updatedAtMs,
          schemaVersions: Ue,
          ...Te !== null ? { activeRealmId: Te.realmId } : {},
          ...He || Te !== null ? { enabledModuleIds: E } : {},
          ...q ? { logicalClock: k } : {}
        },
        namespaces: ee
      }), ne = c.encode(F);
      if (!ne.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: ne,
          budgetWarning: ne.warning,
          stageCues: [],
          pluginErrors: Q,
          skippedCircuitOpenPlugins: be,
          circuitStates: S()
        };
      P !== null && v.consumeIfCompatible(V, le);
      for (const x of j) {
        const me = x.entry.id;
        if (ge.has(me)) {
          if (!x.entry.postCommit) {
            z(me);
            continue;
          }
          try {
            const fe = x.entry.postCommit(
              F.namespaces,
              o
            ), $ = Sc(fe);
            if (!$.ok) {
              Q.push({
                pluginId: me,
                phase: "postCommit",
                message: $.message
              }), y(me, $.message, h.updatedAtMs);
              continue;
            }
            K.push(...$.cues), z(me);
          } catch (fe) {
            const $ = Wl(fe);
            Q.push({
              pluginId: me,
              phase: "postCommit",
              message: $
            }), y(me, $, h.updatedAtMs);
          }
        }
      }
      return h.token !== void 0 && f.completeToken(h.token), {
        status: "committed",
        envelope: F,
        encodeResult: ne,
        budgetWarning: ne.warning,
        stageCues: he(K),
        pluginErrors: Q,
        skippedCircuitOpenPlugins: be,
        circuitStates: S()
      };
    },
    dispose() {
      v.discard(), f.dispose();
    }
  };
}
function rp(i, o, c, s, f) {
  return {
    chatId: i,
    sendDate: o,
    normalizedContentFingerprint: Mn(c),
    envelope: s,
    savedAtMs: f
  };
}
function bo(i, o, c = xo) {
  const s = Math.max(1, Math.floor(c)), f = i.filter((g) => g.chatId !== o.chatId), v = i.filter((g) => g.chatId === o.chatId).concat(o).sort((g, p) => g.savedAtMs - p.savedAtMs).slice(-s);
  return [...f, ...v];
}
function op(i, o, c = po, s = xo) {
  const f = bo(i, o, s), d = Math.max(1, Math.floor(c));
  return [...f].sort((g, p) => g.savedAtMs - p.savedAtMs).slice(-d);
}
function fp(i, o) {
  return i === null ? !0 : i.meta.updatedAtMs < o.meta.updatedAtMs;
}
function dp(i, o, c, s) {
  if (i.chatId !== o)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: i
    };
  const d = (s ?? Oc()).decode(i.envelope);
  if (d === null || d.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: i
    };
  let v = -1, g = -1, p = "active", A = null;
  for (const S of c) {
    if (S.role !== "assistant")
      continue;
    const y = S.swipes && S.activeSwipeIndex >= 0 && S.activeSwipeIndex < S.swipes.length ? S.swipes[S.activeSwipeIndex] : void 0, z = (y == null ? void 0 : y.sendDate) ?? S.sendDate, w = (y == null ? void 0 : y.content) ?? S.content, G = Mn(w);
    if (z === i.sendDate && G === i.normalizedContentFingerprint) {
      v = S.messageIndex, g = S.activeSwipeIndex, p = "active", A = y ? y.existingEnvelope : S.existingEnvelope;
      break;
    }
    if (S.swipes && S.swipes.length > 0) {
      for (let I = 0; I < S.swipes.length; I++) {
        if (I === S.activeSwipeIndex)
          continue;
        const J = S.swipes[I];
        if (!J)
          continue;
        const se = J.sendDate ?? S.sendDate, h = Mn(J.content);
        if (se === i.sendDate && h === i.normalizedContentFingerprint) {
          v = S.messageIndex, g = I, p = "swipe_scan", A = J.existingEnvelope;
          break;
        }
      }
      if (v >= 0)
        break;
    }
  }
  return v < 0 ? {
    action: "discard",
    reason: "NO_MATCHING_ASSISTANT_FLOOR",
    entry: i
  } : fp(A, d) ? {
    action: "recover",
    messageIndex: v,
    matchedSwipeIndex: g,
    matchedVia: p,
    entry: i
  } : {
    action: "discard",
    reason: "EXISTING_STATE_NEWER_OR_EQUAL",
    entry: i
  };
}
function mp(i, o, c, s) {
  const f = Oc(), d = [], v = /* @__PURE__ */ new Map();
  for (const g of i) {
    const p = dp(g, o, c, f);
    if (p.action === "discard") {
      d.push(p);
      continue;
    }
    const A = `${p.messageIndex}:${p.matchedSwipeIndex}`, S = v.get(A);
    S ? p.entry.envelope.meta.updatedAtMs > S.entry.envelope.meta.updatedAtMs ? (d.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: S.entry
    }), v.set(A, p)) : d.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: p.entry
    }) : v.set(A, p);
  }
  return {
    recoveries: [...v.values()],
    discards: d
  };
}
const vp = he({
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
    lockedSwipeDebounceMs: Mc
  }
}), hp = he({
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
}), gp = he({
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
}), yp = he({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), pp = he({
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
  promptStoreKey: Nc,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), bp = he({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
he({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: vp,
  probeB: hp,
  probeC: gp,
  probeD: yp,
  probeE: pp,
  probeF: bp
});
const So = 200, Sp = 2e3, Ep = 4e3;
function Qn(i, o, c = Ep) {
  const s = i[o];
  if (typeof s != "string") return "";
  const f = s.trim();
  return f.length <= c ? f : f.slice(0, c);
}
function Eo(i, o, c) {
  if (!Array.isArray(i)) return [];
  const s = [];
  for (const f of i) {
    if (s.length >= o) break;
    if (typeof f == "string") {
      const d = f.trim();
      d.length > 0 && s.push(d.length <= c ? d : d.slice(0, c));
    }
  }
  return s;
}
function bh(i) {
  if (typeof i == "string") {
    const o = i.trim();
    if (!o)
      return { ok: !1, reason: "Empty JSON input" };
    try {
      return { ok: !0, value: JSON.parse(o) };
    } catch (c) {
      return { ok: !1, reason: `JSON parse failed: ${c instanceof Error ? c.message : "Invalid JSON"}` };
    }
  }
  return typeof i == "object" && i !== null ? { ok: !0, value: i } : { ok: !1, reason: "Input must be a JSON string or object" };
}
function Sh(i, o) {
  let c = [];
  if (Array.isArray(i))
    c = i;
  else if (Xe(i))
    c = Object.values(i);
  else
    return [];
  const s = [];
  for (let f = 0; f < c.length; f++) {
    if (s.length >= So) {
      o.push(`Worldbook entries capped at ${So}`);
      break;
    }
    const d = c[f];
    if (!Xe(d)) continue;
    const v = Qn(d, "content", Sp);
    if (!v) continue;
    const g = Array.isArray(d.keys) ? Eo(d.keys, 32, 64) : Eo(d.key, 32, 64), p = Qn(d, "comment", 128) || Qn(d, "name", 128) || `entry_${f}`, A = d.uid ?? d.id, S = typeof A == "string" || typeof A == "number" ? String(A) : `wb_${Vu(`${p}:${v}`).slice(0, 8)}`, y = typeof d.enabled == "boolean" ? d.enabled : typeof d.disable == "boolean" ? !d.disable : !0, z = !!d.constant, w = d.order ?? d.insertion_order, G = typeof w == "number" && Number.isFinite(w) ? Math.floor(w) : f;
    s.push({
      uid: S,
      keys: g,
      comment: p,
      content: v,
      enabled: y,
      constant: z,
      order: G
    });
  }
  return s.sort((f, d) => f.order - d.order), s;
}
function Tp(i) {
  const o = bh(i);
  if (!o.ok) return o;
  if (!Xe(o.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const c = o.value, s = [];
  let f = "legacy_v1", d = c;
  c.spec === "chara_card_v3" && Xe(c.data) ? (f = "chara_card_v3", d = c.data) : (c.spec === "chara_card_v2" && Xe(c.data) || Xe(c.data) && typeof c.data.name == "string") && (f = "chara_card_v2", d = c.data);
  const v = Qn(d, "name", 128);
  if (!v)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const g = Qn(d, "description"), p = Qn(d, "personality"), A = Qn(d, "scenario"), S = Qn(d, "first_mes"), y = Eo(d.tags, 32, 48);
  let z = [];
  Xe(d.character_book) && (z = Sh(d.character_book.entries, s));
  const w = `char_${Vu(`${f}:${v}:${g.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: he({
      spec: f,
      characterId: w,
      name: v,
      description: g,
      personality: p,
      scenario: A,
      firstMessage: S,
      tags: y,
      embeddedLoreEntries: z
    }),
    warnings: s
  };
}
function _p(i) {
  const o = bh(i);
  if (!o.ok) return o;
  const c = [];
  let s = "Imported Worldbook", f = null;
  if (Array.isArray(o.value))
    f = o.value;
  else if (Xe(o.value)) {
    const p = Qn(o.value, "name", 128);
    p && (s = p), f = o.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const d = Sh(f, c);
  if (d.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const v = d.map((p) => `${p.uid}:${p.content.slice(0, 64)}`).join("|"), g = `world_${Vu(`${s}:${v}`)}`;
  return {
    ok: !0,
    data: he({
      worldId: g,
      name: s,
      entries: d
    }),
    warnings: c
  };
}
function Ap(i) {
  var p, A, S, y, z, w, G, I;
  const o = [], c = /* @__PURE__ */ new Set(), s = (J) => {
    if (J)
      for (const se of J)
        se.enabled && (c.has(se.uid) || (c.add(se.uid), o.push(se)));
  };
  s((p = i.worldbook) == null ? void 0 : p.entries), s((A = i.card) == null ? void 0 : A.embeddedLoreEntries), o.sort((J, se) => J.order - se.order);
  const f = o.slice(0, So).map((J) => `${J.keys.length > 0 ? `[${J.keys.join(", ")}] ` : ""}${J.comment}: ${J.content}`), d = i.worldIdOverride ?? ((S = i.worldbook) == null ? void 0 : S.worldId) ?? (i.card ? `world_from_${i.card.characterId}` : "world_default"), v = i.characterIdOverride ?? ((y = i.card) == null ? void 0 : y.characterId) ?? "char_default", g = {
    sourceSpec: ((z = i.card) == null ? void 0 : z.spec) ?? "worldbook_only",
    characterName: ((w = i.card) == null ? void 0 : w.name) ?? "",
    worldbookName: ((G = i.worldbook) == null ? void 0 : G.name) ?? "",
    scenario: ((I = i.card) == null ? void 0 : I.scenario) ?? "",
    tags: i.card ? [...i.card.tags] : [],
    activeLoreCount: f.length
  };
  return he({
    worldId: d,
    characterId: v,
    loreEntries: f,
    metadata: g
  });
}
const xp = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function Eh(i) {
  return xp;
}
let io;
// @__NO_SIDE_EFFECTS__
function Cp(i) {
  return io == null ? void 0 : io.get(i);
}
let co;
// @__NO_SIDE_EFFECTS__
function Np(i) {
  return co == null ? void 0 : co.get(i);
}
let so;
// @__NO_SIDE_EFFECTS__
function Mp(i, o) {
  var c;
  return (c = so == null ? void 0 : so.get(i)) == null ? void 0 : c.get(o);
}
// @__NO_SIDE_EFFECTS__
function Op(i) {
  var c, s;
  const o = typeof i;
  return o === "string" ? `"${i}"` : o === "number" || o === "bigint" || o === "boolean" ? `${i}` : o === "object" || o === "function" ? (i && ((s = (c = Object.getPrototypeOf(i)) == null ? void 0 : c.constructor) == null ? void 0 : s.name)) ?? "null" : o;
}
function Va(i, o, c, s, f) {
  const d = f && "input" in f ? f.input : c.value, v = (f == null ? void 0 : f.expected) ?? i.expects ?? null, g = (f == null ? void 0 : f.received) ?? /* @__PURE__ */ Op(d), p = {
    kind: i.kind,
    type: i.type,
    input: d,
    expected: v,
    received: g,
    message: `Invalid ${o}: ${v ? `Expected ${v} but r` : "R"}eceived ${g}`,
    requirement: i.requirement,
    path: f == null ? void 0 : f.path,
    issues: f == null ? void 0 : f.issues,
    lang: s.lang,
    abortEarly: s.abortEarly,
    abortPipeEarly: s.abortPipeEarly
  }, A = i.kind === "schema", S = (f == null ? void 0 : f.message) ?? i.message ?? /* @__PURE__ */ Mp(i.reference, p.lang) ?? (A ? /* @__PURE__ */ Np(p.lang) : null) ?? s.message ?? /* @__PURE__ */ Cp(p.lang);
  S !== void 0 && (p.message = typeof S == "function" ? S(p) : S), A && (c.typed = !1), c.issues ? c.issues.push(p) : c.issues = [p];
}
// @__NO_SIDE_EFFECTS__
function Dp(i, o) {
  return Object.prototype.hasOwnProperty.call(i, o) && o !== "__proto__" && o !== "prototype" && o !== "constructor";
}
function Xu(i) {
  return i["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (o) => i["~run"]({ value: o }, /* @__PURE__ */ Eh())
  }, i;
}
// @__NO_SIDE_EFFECTS__
function Th(i, o) {
  return {
    kind: "validation",
    type: "max_length",
    reference: Th,
    async: !1,
    expects: `<=${i}`,
    requirement: i,
    message: o,
    "~run"(c, s) {
      return c.typed && c.value.length > this.requirement && Va(this, "length", c, s, { received: `${c.value.length}` }), c;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function _h(i, o) {
  return {
    kind: "validation",
    type: "min_length",
    reference: _h,
    async: !1,
    expects: `>=${i}`,
    requirement: i,
    message: o,
    "~run"(c, s) {
      return c.typed && c.value.length < this.requirement && Va(this, "length", c, s, { received: `${c.value.length}` }), c;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Rp(i, o, c) {
  return typeof i.fallback == "function" ? i.fallback(o, c) : i.fallback;
}
// @__NO_SIDE_EFFECTS__
function zp(i, o, c) {
  return typeof i.default == "function" ? i.default(o, c) : i.default;
}
// @__NO_SIDE_EFFECTS__
function Ah(i, o) {
  return Xu({
    kind: "schema",
    type: "object",
    reference: Ah,
    expects: "Object",
    async: !1,
    entries: i,
    message: o,
    "~run"(c, s) {
      var d;
      const f = c.value;
      if (f && typeof f == "object") {
        c.typed = !0, c.value = {};
        for (const v in this.entries) {
          const g = this.entries[v], p = v in f;
          if (p || (g.type === "exact_optional" || g.type === "optional" || g.type === "nullish") && g.default !== void 0) {
            const A = p ? f[v] : /* @__PURE__ */ zp(g), S = g["~run"]({ value: A }, s);
            if (S.issues) {
              const y = {
                type: "object",
                origin: "value",
                input: f,
                key: v,
                value: A
              };
              for (const z of S.issues)
                z.path ? z.path.unshift(y) : z.path = [y], (d = c.issues) == null || d.push(z);
              if (c.issues || (c.issues = S.issues), s.abortEarly) {
                c.typed = !1;
                break;
              }
            }
            S.typed || (c.typed = !1), c.value[v] = S.value;
          } else if (g.fallback !== void 0) c.value[v] = /* @__PURE__ */ Rp(g);
          else if (g.type !== "exact_optional" && g.type !== "optional" && g.type !== "nullish" && (Va(this, "key", c, s, {
            input: void 0,
            expected: `"${v}"`,
            path: [{
              type: "object",
              origin: "key",
              input: f,
              key: v,
              value: f[v]
            }]
          }), s.abortEarly))
            break;
        }
      } else Va(this, "type", c, s);
      return c;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function xh(i, o, c) {
  return Xu({
    kind: "schema",
    type: "record",
    reference: xh,
    expects: "Object",
    async: !1,
    key: i,
    value: o,
    message: c,
    "~run"(s, f) {
      var v, g;
      const d = s.value;
      if (d && typeof d == "object") {
        s.typed = !0, s.value = {};
        for (const p in d) if (/* @__PURE__ */ Dp(d, p)) {
          const A = d[p], S = this.key["~run"]({ value: p }, f);
          if (S.issues) {
            const z = {
              type: "object",
              origin: "key",
              input: d,
              key: p,
              value: A
            };
            for (const w of S.issues)
              w.path = [z], (v = s.issues) == null || v.push(w);
            if (s.issues || (s.issues = S.issues), f.abortEarly) {
              s.typed = !1;
              break;
            }
          }
          const y = this.value["~run"]({ value: A }, f);
          if (y.issues) {
            const z = {
              type: "object",
              origin: "value",
              input: d,
              key: p,
              value: A
            };
            for (const w of y.issues)
              w.path ? w.path.unshift(z) : w.path = [z], (g = s.issues) == null || g.push(w);
            if (s.issues || (s.issues = y.issues), f.abortEarly) {
              s.typed = !1;
              break;
            }
          }
          (!S.typed || !y.typed) && (s.typed = !1), S.typed && (s.value[S.value] = y.value);
        }
      } else Va(this, "type", s, f);
      return s;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Ch(i) {
  return Xu({
    kind: "schema",
    type: "string",
    reference: Ch,
    expects: "string",
    async: !1,
    message: i,
    "~run"(o, c) {
      return typeof o.value == "string" ? o.typed = !0 : Va(this, "type", o, c), o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Nh() {
  return Xu({
    kind: "schema",
    type: "unknown",
    reference: Nh,
    expects: "unknown",
    async: !1,
    "~run"(i) {
      return i.typed = !0, i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Up(...i) {
  return Xu({
    ...i[0],
    pipe: i,
    "~run"(o, c) {
      for (const s of i) if (s.kind !== "metadata") {
        if (o.issues && (s.kind === "schema" || s.kind === "transformation")) {
          o.typed = !1;
          break;
        }
        (!o.issues || !c.abortEarly && !c.abortPipeEarly) && (o = s["~run"](o, c));
      }
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function wp(i, o, c) {
  const s = i["~run"]({ value: o }, /* @__PURE__ */ Eh());
  return {
    typed: s.typed,
    success: !s.issues,
    output: s.value,
    issues: s.issues
  };
}
function jp(i) {
  let o = i.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const c = /<\/think>/gi;
  let s = -1;
  for (let d = c.exec(o); d !== null; d = c.exec(o))
    s = d.index + d[0].length;
  s >= 0 && (o = o.slice(s));
  const f = o.search(/<think\b[^>]*>/i);
  return f >= 0 && (o = o.slice(0, f)), o.trim();
}
function Hp(i) {
  var s;
  const o = [], c = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let f = c.exec(i); f !== null; f = c.exec(i)) {
    const d = (s = f[1]) == null ? void 0 : s.trim();
    d && d.length > 0 && o.push(d);
  }
  return o;
}
function Bp(i) {
  const o = [];
  let c = !1, s = !1, f = 0, d = -1;
  for (let v = 0; v < i.length; v++) {
    const g = i.charAt(v);
    if (c) {
      s ? s = !1 : g === "\\" ? s = !0 : g === '"' && (c = !1);
      continue;
    }
    if (g === '"') {
      f > 0 && (c = !0);
      continue;
    }
    if (g === "{") {
      f === 0 && (d = v), f++;
      continue;
    }
    g === "}" && f > 0 && (f--, f === 0 && d >= 0 && (o.push(i.slice(d, v + 1)), d = -1));
  }
  return o;
}
const Lp = /* @__PURE__ */ Ah({
  deltas: /* @__PURE__ */ xh(
    /* @__PURE__ */ Up(/* @__PURE__ */ Ch(), /* @__PURE__ */ _h(1), /* @__PURE__ */ Th(64)),
    /* @__PURE__ */ Nh()
  )
});
function qp(i) {
  const o = /* @__PURE__ */ wp(Lp, i);
  return o.success ? { ok: !0, data: o.output } : { ok: !1, reason: o.issues.map((s) => s.message).join("; ") || "Invalid sub-API envelope" };
}
function kp(i, o) {
  let c;
  try {
    c = JSON.parse(i);
  } catch (d) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${d instanceof Error ? d.message : "JSON parse error"}` };
  }
  const s = qp(c);
  if (!s.ok)
    return { ok: !1, code: "ENVELOPE_INVALID", reason: s.reason };
  const f = {};
  for (const [d, v] of Object.entries(s.data.deltas)) {
    const g = o.get(d);
    if (!g)
      continue;
    const p = g.extractionSpec.validate(v);
    if (!p.ok)
      return {
        ok: !1,
        code: "PLUGIN_SCHEMA_INVALID",
        reason: `Plugin '${d}' delta invalid: ${p.reason}`
      };
    f[d] = p.value;
  }
  return { ok: !0, deltas: f };
}
function Gp(i, o) {
  var y;
  const c = jp(i);
  if (c.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: c,
      candidateCount: 0
    };
  const s = /* @__PURE__ */ new Map();
  for (const z of o)
    s.set(z.id, z);
  let f = 0;
  const d = (z, w) => {
    let G = null;
    for (let I = z.length - 1; I >= 0; I--) {
      const J = z[I];
      if (!J) continue;
      f++;
      const se = kp(J, s);
      if (se.ok)
        return {
          hit: {
            ok: !0,
            stage: w,
            matchedSlice: J,
            deltas: se.deltas,
            candidateCount: f
          }
        };
      (!G || se.code === "PLUGIN_SCHEMA_INVALID") && (G = { code: se.code, reason: se.reason });
    }
    return { hit: null, error: G };
  }, v = Hp(c), g = d(v, "fence");
  if (g.hit)
    return g.hit;
  const p = Bp(c), A = d(p, "balanced_brace");
  if (A.hit)
    return A.hit;
  if (f === 0)
    return {
      ok: !1,
      code: "NO_JSON_CANDIDATE",
      reason: "No fenced JSON block or balanced {...} object found in sub-API reply",
      strippedText: c,
      candidateCount: 0
    };
  const S = ((y = g.error) == null ? void 0 : y.code) === "PLUGIN_SCHEMA_INVALID" ? g.error : A.error ?? g.error;
  return {
    ok: !1,
    code: S ? S.code : "ENVELOPE_INVALID",
    reason: S ? S.reason : "All JSON candidates failed validation",
    strippedText: c,
    candidateCount: f
  };
}
const Yp = 2e3, Vp = 4e3;
function Wv(i, o, c) {
  const s = i.trim();
  if (s.length <= o)
    return { value: s, truncated: !1 };
  const f = "...[truncated]...", d = Math.max(0, o - f.length);
  return d === 0 ? { value: s.slice(0, o), truncated: !0 } : c ? {
    value: `${f}${s.slice(s.length - d)}`,
    truncated: !0
  } : {
    value: `${s.slice(0, d)}${f}`,
    truncated: !0
  };
}
function Xp(i) {
  const o = Math.max(128, i.maxAncestorSummaryChars ?? Yp), c = Math.max(256, i.maxStoryChars ?? Vp), s = Wv(i.ancestorSummary, o, !1), f = Wv(i.latestStory, c, !0), d = i.plugins.map((S) => S.id), g = [
    "You are a deterministic RPG state extractor.",
    'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
    "Do not include prose, explanations, or markdown outside the JSON object.",
    "Only emit finite numbers within declared bounds and respect collection caps.",
    "Active plugin extraction specs:",
    ...i.plugins.map((S) => {
      const y = Object.entries(S.extractionSpec.collectionCaps).map(([w, G]) => `${w}<=${G}`).join(", "), z = y.length > 0 ? ` [caps: ${y}]` : "";
      return `- "${S.id}": ${S.extractionSpec.promptHint}${z}`;
    })
  ].join(`
`), p = [
    "[ANCESTOR_STATE_SUMMARY]",
    s.value || "(initial state)",
    "",
    "[LATEST_STORY_FLOOR]",
    f.value || "(empty story)"
  ].join(`
`), A = Tl(g) + Tl(p);
  return {
    systemPrompt: g,
    userPrompt: p,
    estimatedBytes: A,
    activePluginIds: d,
    storyTruncated: f.truncated,
    summaryTruncated: s.truncated
  };
}
const Qp = 20, Zp = 600;
function Kp(i, o = Zp) {
  return i.length <= o ? i : `${i.slice(0, o)}...(truncated ${i.length - o} chars)`;
}
function Mh(i = Qp) {
  const o = Math.max(1, i), c = [];
  let s = 0;
  return {
    record(f) {
      s++;
      const d = {
        ...f,
        id: `diag_${s}`,
        rawReplyPreview: Kp(f.rawReplyPreview)
      };
      return c.push(d), c.length > o && c.splice(0, c.length - o), d;
    },
    list() {
      return [...c];
    },
    latest() {
      return c.length > 0 ? c[c.length - 1] ?? null : null;
    },
    clear() {
      c.length = 0;
    }
  };
}
const Ip = 35e3, Jp = 2, $p = 300;
function Fp(i) {
  if (typeof i != "object" || i === null) return null;
  if ("status" in i) {
    const o = i.status;
    if (typeof o == "number" && Number.isFinite(o))
      return o;
  }
  return null;
}
function Wp(i) {
  const o = i instanceof Error ? i.message : typeof i == "string" ? i : "Unknown sub-API error", c = o.toLowerCase(), s = Fp(i);
  return i instanceof Error && i.name === "AbortError" || c.includes("abort") ? { kind: "aborted", retryable: !1, message: o } : s === 429 || c.includes("429") || c.includes("rate limit") || c.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: o } : s !== null && s >= 500 && s <= 599 || c.includes("network") || c.includes("fetch") || c.includes("econnreset") || c.includes("econnrefused") || c.includes("socket") || c.includes("temporarily unavailable") || c.includes("502") || c.includes("503") || c.includes("504") ? { kind: "network", retryable: !0, message: o } : { kind: "unknown", retryable: !1, message: o };
}
function Pp(i, o, c) {
  return c.aborted ? Promise.resolve(!1) : new Promise((s) => {
    let f = !1;
    const d = () => {
      f || (f = !0, i.clearTimeout(v), c.removeEventListener("abort", d), s(!1));
    }, v = i.setTimeout(() => {
      f || (f = !0, c.removeEventListener("abort", d), s(!0));
    }, o);
    c.addEventListener("abort", d);
  });
}
function eb(i) {
  const { scheduler: o } = i, c = i.createAbortController ?? Ao, s = i.timeoutMs ?? Ip, f = i.debounceMs ?? Mc, d = Math.max(0, i.maxRetries ?? Jp), v = Math.max(10, i.retryBaseDelayMs ?? $p), g = i.diagnostics ?? Mh(), p = i.validateToken;
  let A = !1, S = null, y = null, z = null;
  function w(h) {
    if (A)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!h)
      return { valid: !0 };
    if (h.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (p) {
      const R = p(h);
      if (!R.valid)
        return {
          valid: !1,
          kind: R.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${R.reason}`
        };
    }
    return { valid: !0 };
  }
  function G(h, R, V, le, P, k) {
    return g.record({
      timestampMs: o.now(),
      ...h.token ? { floorTurnUid: h.token.floorTurnUid, swipeUid: h.token.swipeUid } : {},
      ...h.provider ? { provider: h.provider } : {},
      failureKind: R,
      reason: V,
      rawReplyPreview: le,
      attempts: P,
      elapsedMs: k
    });
  }
  async function I(h, R, V, le) {
    const P = c();
    let k = !1;
    const Q = () => {
      P.abort(le.reason ?? "Outer signal aborted");
    };
    le.aborted ? P.abort(le.reason ?? "Outer signal aborted") : le.addEventListener("abort", Q);
    let be = null;
    try {
      const ue = new Promise((Z) => {
        be = o.setTimeout(() => {
          k = !0, P.abort("SUBAPI_TIMEOUT"), Z({ timedOut: !0 });
        }, s);
      }), j = h({
        systemPrompt: R,
        userPrompt: V,
        signal: P.signal
      }).then((Z) => ({ timedOut: !1, response: Z })), U = await Promise.race([j, ue]);
      return U.timedOut || k ? (j.catch(() => {
      }), { timedOut: !0 }) : U;
    } finally {
      be !== null && o.clearTimeout(be), le.removeEventListener("abort", Q);
    }
  }
  async function J(h, R) {
    var U, Z;
    const V = o.now();
    if (h.plugins.length === 0)
      return {
        ok: !0,
        deltas: {},
        stage: "noop",
        attempts: 0,
        elapsedMs: 0,
        channel: "noop",
        skippedNoPlugins: !0
      };
    const le = i.requestSubApi;
    if (!le) {
      const re = "No requestSubApi transport configured", ge = G(h, "unknown", re, "", 0, o.now() - V);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: re,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        elapsedMs: o.now() - V,
        diagnostic: ge
      };
    }
    const P = w(h.token);
    if (!P.valid)
      return {
        ok: !1,
        failureKind: P.kind,
        reason: P.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        elapsedMs: o.now() - V
      };
    if (R != null && R.aborted)
      return {
        ok: !1,
        failureKind: "token_invalidated",
        reason: "Superseded by newer request",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        elapsedMs: o.now() - V
      };
    const k = c(), Q = () => k.abort("TOKEN_ABORTED"), be = () => k.abort("SUPERSEDED");
    (U = h.token) == null || U.signal.addEventListener("abort", Q), R == null || R.addEventListener("abort", be);
    const ue = Xp({
      ancestorSummary: h.ancestorSummary,
      latestStory: h.latestStory,
      plugins: h.plugins,
      ...h.provider ? { provider: h.provider } : {},
      ...h.maxAncestorSummaryChars !== void 0 ? { maxAncestorSummaryChars: h.maxAncestorSummaryChars } : {},
      ...h.maxStoryChars !== void 0 ? { maxStoryChars: h.maxStoryChars } : {}
    });
    let j = 0;
    try {
      for (; ; ) {
        const re = w(h.token);
        if (!re.valid)
          return {
            ok: !1,
            failureKind: re.kind,
            reason: re.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: j,
            elapsedMs: o.now() - V
          };
        if (R != null && R.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: j,
            elapsedMs: o.now() - V
          };
        j++;
        try {
          const ge = await I(
            le,
            ue.systemPrompt,
            ue.userPrompt,
            k.signal
          );
          if (ge.timedOut) {
            const ve = o.now() - V, ee = `Sub-API request timed out after ${s}ms`, Ue = G(h, "timeout", ee, "", j, ve);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: ee,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: j,
              elapsedMs: ve,
              diagnostic: Ue
            };
          }
          const L = w(h.token);
          if (!L.valid)
            return {
              ok: !1,
              failureKind: L.kind,
              reason: L.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              elapsedMs: o.now() - V
            };
          if (R != null && R.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              elapsedMs: o.now() - V
            };
          const K = Gp(ge.response.rawText, h.plugins), te = o.now() - V;
          if (!K.ok) {
            const ve = G(
              h,
              "schema_invalid",
              K.reason,
              ge.response.rawText,
              j,
              te
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: K.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: j,
              elapsedMs: te,
              diagnostic: ve
            };
          }
          return {
            ok: !0,
            deltas: K.deltas,
            stage: K.stage,
            attempts: j,
            elapsedMs: te,
            channel: ge.response.channel
          };
        } catch (ge) {
          const L = w(h.token);
          if (!L.valid)
            return {
              ok: !1,
              failureKind: L.kind,
              reason: L.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              elapsedMs: o.now() - V
            };
          if (R != null && R.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              elapsedMs: o.now() - V
            };
          const K = Wp(ge);
          if (K.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: K.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              elapsedMs: o.now() - V
            };
          if (K.retryable && j <= d) {
            const Ue = v * Math.pow(2, j - 1);
            if (!await Pp(o, Ue, k.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: j,
                elapsedMs: o.now() - V
              };
            continue;
          }
          const ve = o.now() - V, ee = G(
            h,
            K.kind,
            K.message,
            "",
            j,
            ve
          );
          return {
            ok: !1,
            failureKind: K.kind,
            reason: K.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: j,
            elapsedMs: ve,
            diagnostic: ee
          };
        }
      }
    } finally {
      (Z = h.token) == null || Z.signal.removeEventListener("abort", Q), R == null || R.removeEventListener("abort", be);
    }
  }
  function se(h = "Cancelled pending debounced sub-API request") {
    if (S !== null && (o.clearTimeout(S), S = null), y) {
      const R = y;
      y = null, R({
        ok: !1,
        failureKind: "token_invalidated",
        reason: h,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        elapsedMs: 0
      });
    }
    z && (z.abort(h), z = null);
  }
  return {
    executeNow(h) {
      return J(h);
    },
    scheduleDebounced(h) {
      return se("Superseded by newer debounced swipe/request"), A ? Promise.resolve({
        ok: !1,
        failureKind: "aborted",
        reason: "Sub-API orchestrator disposed",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        elapsedMs: 0
      }) : new Promise((R) => {
        y = R, S = o.setTimeout(() => {
          S = null, y = null;
          const V = c();
          z = V, J(h, V.signal).then((le) => {
            z === V && (z = null), R(le);
          });
        }, f);
      });
    },
    cancelPending: se,
    getDiagnostics() {
      return g.list();
    },
    clearDiagnostics() {
      g.clear();
    },
    dispose() {
      A = !0, se("Sub-API orchestrator disposed"), g.clear();
    }
  };
}
const Ac = 40, To = 20, tb = 2;
function _l(i) {
  return typeof i == "object" && i !== null && !Array.isArray(i);
}
function tt(i, o, c) {
  return typeof i == "number" && Number.isFinite(i) && i >= o && i <= c;
}
function Zn(i, o, c) {
  return typeof i == "string" && i.length >= o && i.length <= c;
}
function _o(i) {
  return i <= -25 ? "hostile" : i >= 70 ? "bonded" : i >= 25 ? "friendly" : "neutral";
}
function Pv(i, o, c, s, f) {
  const d = s > f, v = i <= Math.floor(o * 0.2), g = c <= 0, p = [];
  return d && p.push("ENCUMBERED"), v && p.push("CRITICAL_HP"), g && p.push("EXHAUSTED"), { encumbered: d, criticalHp: v, exhausted: g, derivedTags: p };
}
function nb(i) {
  if (!Array.isArray(i)) return [];
  const o = [];
  for (const c of i) {
    if (o.length >= Ac) break;
    if (!_l(c) || !Zn(c.id, 1, 64) || !Zn(c.name, 1, 64) || !tt(c.qty, 1, 9999))
      continue;
    const s = c.weight !== void 0 && tt(c.weight, 0, 500) ? c.weight : void 0;
    o.push({
      id: c.id,
      name: c.name,
      qty: Math.floor(c.qty),
      ...s !== void 0 ? { weight: s } : {}
    });
  }
  return o;
}
function lb(i) {
  if (!Array.isArray(i)) return [];
  const o = [];
  for (const c of i) {
    if (o.length >= To) break;
    if (!_l(c) || !Zn(c.actorId, 1, 64) || !Zn(c.name, 1, 64) || !tt(c.affinity, -100, 100))
      continue;
    const s = Math.round(c.affinity);
    o.push({
      actorId: c.actorId,
      name: c.name,
      affinity: s,
      tier: _o(s)
    });
  }
  return o;
}
function ab(i) {
  if (!Array.isArray(i))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (i.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const o = [];
  for (const c of i) {
    if (!_l(c))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!Zn(c.id, 1, 64) || !Zn(c.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!tt(c.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (c.weight !== void 0 && !tt(c.weight, 0, 500))
      return { ok: !1, reason: "inventoryAdd weight out of bounds (0..500)" };
    o.push({
      id: c.id,
      name: c.name,
      qty: Math.floor(c.qty),
      ...c.weight !== void 0 ? { weight: c.weight } : {}
    });
  }
  return { ok: !0, value: o };
}
function ub(i) {
  if (!Array.isArray(i))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (i.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const o = [];
  for (const c of i) {
    if (!_l(c))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!Zn(c.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!tt(c.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    o.push({ id: c.id, qty: Math.floor(c.qty) });
  }
  return { ok: !0, value: o };
}
function ib(i) {
  if (!Array.isArray(i))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (i.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const o = [];
  for (const c of i) {
    if (!_l(c))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!Zn(c.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (c.name !== void 0 && !Zn(c.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!tt(c.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    o.push({
      actorId: c.actorId,
      ...c.name !== void 0 ? { name: c.name } : {},
      affinityDelta: c.affinityDelta
    });
  }
  return { ok: !0, value: o };
}
function cb(i) {
  return _l(i) && typeof i.hp == "number" && typeof i.maxHp == "number" && typeof i.encumbered == "boolean" && typeof i.criticalHp == "boolean" && typeof i.exhausted == "boolean";
}
function sb() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: tb,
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
    migrate(i, o) {
      const c = this.initialState();
      if (!_l(i) || !tt(i.hp, 0, 9999) || !tt(i.maxHp, 1, 9999) || !tt(i.load, 0, 9999) || !tt(i.maxLoad, 1, 9999))
        return c;
      const s = Math.min(i.hp, i.maxHp), f = i.maxHp, d = tt(i.maxMp, 1, 9999) ? i.maxMp : c.maxMp, v = tt(i.mp, 0, d) ? i.mp : Math.min(c.mp, d), g = tt(i.maxStamina, 1, 9999) ? i.maxStamina : c.maxStamina, p = tt(i.stamina, 0, g) ? i.stamina : Math.min(c.stamina, g), A = tt(i.gold, 0, 9999999) ? Math.floor(i.gold) : c.gold, S = i.load, y = i.maxLoad, z = Pv(s, f, p, S, y);
      return {
        hp: s,
        maxHp: f,
        mp: v,
        maxMp: d,
        stamina: p,
        maxStamina: g,
        gold: A,
        load: S,
        maxLoad: y,
        ...z,
        inventory: nb(i.inventory),
        relationships: lb(i.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Ac,
        relationships: To
      },
      validate(i) {
        if (!_l(i))
          return { ok: !1, reason: "Delta must be an object" };
        const o = i.hpDelta, c = i.mpDelta, s = i.staminaDelta, f = i.goldDelta, d = i.loadDelta;
        if (o !== void 0 && !tt(o, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (c !== void 0 && !tt(c, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (s !== void 0 && !tt(s, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (f !== void 0 && !tt(f, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (d !== void 0 && !tt(d, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let v;
        if (i.inventoryAdd !== void 0) {
          const A = ab(i.inventoryAdd);
          if (!A.ok) return A;
          v = A.value;
        }
        let g;
        if (i.inventoryRemove !== void 0) {
          const A = ub(i.inventoryRemove);
          if (!A.ok) return A;
          g = A.value;
        }
        let p;
        if (i.relationshipDeltas !== void 0) {
          const A = ib(i.relationshipDeltas);
          if (!A.ok) return A;
          p = A.value;
        }
        return {
          ok: !0,
          value: {
            ...o !== void 0 ? { hpDelta: o } : {},
            ...c !== void 0 ? { mpDelta: c } : {},
            ...s !== void 0 ? { staminaDelta: s } : {},
            ...f !== void 0 ? { goldDelta: f } : {},
            ...d !== void 0 ? { loadDelta: d } : {},
            ...v !== void 0 ? { inventoryAdd: v } : {},
            ...g !== void 0 ? { inventoryRemove: g } : {},
            ...p !== void 0 ? { relationshipDeltas: p } : {}
          }
        };
      }
    },
    reduce(i, o, c) {
      const s = Math.max(0, Math.min(i.maxHp, i.hp + (o.hpDelta ?? 0))), f = Math.max(0, Math.min(i.maxMp, i.mp + (o.mpDelta ?? 0))), d = Math.max(
        0,
        Math.min(i.maxStamina, i.stamina + (o.staminaDelta ?? 0))
      ), v = Math.max(0, Math.floor(i.gold + (o.goldDelta ?? 0))), g = Math.max(0, i.load + (o.loadDelta ?? 0)), p = /* @__PURE__ */ new Map();
      for (const w of i.inventory)
        p.set(w.id, w);
      if (o.inventoryAdd)
        for (const w of o.inventoryAdd) {
          const G = p.get(w.id);
          G ? p.set(w.id, {
            ...G,
            name: w.name,
            qty: Math.min(9999, G.qty + w.qty),
            ...w.weight !== void 0 ? { weight: w.weight } : {}
          }) : p.size < Ac && p.set(w.id, {
            id: w.id,
            name: w.name,
            qty: w.qty,
            ...w.weight !== void 0 ? { weight: w.weight } : {}
          });
        }
      if (o.inventoryRemove)
        for (const w of o.inventoryRemove) {
          const G = p.get(w.id);
          if (!G) continue;
          const I = G.qty - w.qty;
          I <= 0 ? p.delete(w.id) : p.set(w.id, { ...G, qty: I });
        }
      const A = [...p.values()], S = /* @__PURE__ */ new Map();
      for (const w of i.relationships)
        S.set(w.actorId, w);
      if (o.relationshipDeltas)
        for (const w of o.relationshipDeltas) {
          const G = S.get(w.actorId);
          if (G) {
            const I = Math.max(-100, Math.min(100, Math.round(G.affinity + w.affinityDelta)));
            S.set(w.actorId, {
              actorId: G.actorId,
              name: w.name ?? G.name,
              affinity: I,
              tier: _o(I)
            });
          } else if (S.size < To) {
            const I = Math.max(-100, Math.min(100, Math.round(w.affinityDelta)));
            S.set(w.actorId, {
              actorId: w.actorId,
              name: w.name ?? w.actorId,
              affinity: I,
              tier: _o(I)
            });
          }
        }
      const y = [...S.values()], z = Pv(s, i.maxHp, d, g, i.maxLoad);
      return {
        ...i,
        hp: s,
        mp: f,
        stamina: d,
        gold: v,
        load: g,
        ...z,
        inventory: A,
        relationships: y
      };
    },
    formatSummary(i) {
      const o = i.derivedTags.map((d) => `[${d}]`).join(" "), c = o.length > 0 ? ` ${o}` : "", s = i.inventory.length > 0 ? ` | Bag ${i.inventory.length}/${Ac}` : "", f = i.relationships.length > 0 ? ` | Rel ${i.relationships.map((d) => `${d.name}:${d.affinity}(${d.tier})`).join(",")}` : "";
      return `HP ${i.hp}/${i.maxHp} | MP ${i.mp}/${i.maxMp} | STA ${i.stamina}/${i.maxStamina} | Gold ${i.gold} | Load ${i.load}/${i.maxLoad}${s}${f}${c}`;
    },
    postCommit(i, o) {
      const c = i["core-stats-ref"];
      if (!cb(c))
        return [];
      const s = [];
      return c.criticalHp && s.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { hp: c.hp, maxHp: c.maxHp },
        tone: "critical",
        tags: ["CRITICAL_HP"]
      }), c.encumbered && s.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { load: c.load, maxLoad: c.maxLoad },
        tone: "warning",
        tags: ["ENCUMBERED"]
      }), c.exhausted && s.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { stamina: c.stamina },
        tone: "warning",
        tags: ["EXHAUSTED"]
      }), s;
    }
  };
}
function rb(i) {
  return !(i.key !== "Enter" || i.shiftKey || i.isComposing || i.keyCode === 229 || i.isCoarsePointer && !i.externalKeyboardEnterSend);
}
function ob() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(pointer: coarse)").matches;
}
var ro = { exports: {} }, ku = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var eh;
function fb() {
  if (eh) return ku;
  eh = 1;
  var i = Symbol.for("react.transitional.element"), o = Symbol.for("react.fragment");
  function c(s, f, d) {
    var v = null;
    if (d !== void 0 && (v = "" + d), f.key !== void 0 && (v = "" + f.key), "key" in f) {
      d = {};
      for (var g in f)
        g !== "key" && (d[g] = f[g]);
    } else d = f;
    return f = d.ref, {
      $$typeof: i,
      type: s,
      key: v,
      ref: f !== void 0 ? f : null,
      props: d
    };
  }
  return ku.Fragment = o, ku.jsx = c, ku.jsxs = c, ku;
}
var th;
function db() {
  return th || (th = 1, ro.exports = fb()), ro.exports;
}
var Y = db(), oo = { exports: {} }, Ee = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nh;
function mb() {
  if (nh) return Ee;
  nh = 1;
  var i = Symbol.for("react.transitional.element"), o = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), v = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), A = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), z = Symbol.for("react.view_transition"), w = Symbol.iterator;
  function G(E) {
    return E === null || typeof E != "object" ? null : (E = w && E[w] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var I = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, J = Object.assign, se = {};
  function h(E, q, F) {
    this.props = E, this.context = q, this.refs = se, this.updater = F || I;
  }
  h.prototype.isReactComponent = {}, h.prototype.setState = function(E, q) {
    if (typeof E != "object" && typeof E != "function" && E != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, E, q, "setState");
  }, h.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function R() {
  }
  R.prototype = h.prototype;
  function V(E, q, F) {
    this.props = E, this.context = q, this.refs = se, this.updater = F || I;
  }
  var le = V.prototype = new R();
  le.constructor = V, J(le, h.prototype), le.isPureReactComponent = !0;
  var P = Array.isArray;
  function k() {
  }
  var Q = { H: null, A: null, T: null, S: null }, be = Object.prototype.hasOwnProperty;
  function ue(E, q, F) {
    var ne = F.ref;
    return {
      $$typeof: i,
      type: E,
      key: q,
      ref: ne !== void 0 ? ne : null,
      props: F
    };
  }
  function j(E, q) {
    return ue(E.type, q, E.props);
  }
  function U(E) {
    return typeof E == "object" && E !== null && E.$$typeof === i;
  }
  function Z(E) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(F) {
      return q[F];
    });
  }
  var re = /\/+/g;
  function ge(E, q) {
    return typeof E == "object" && E !== null && E.key != null ? Z("" + E.key) : q.toString(36);
  }
  function L(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (typeof E.status == "string" ? E.then(k, k) : (E.status = "pending", E.then(
          function(q) {
            E.status === "pending" && (E.status = "fulfilled", E.value = q);
          },
          function(q) {
            E.status === "pending" && (E.status = "rejected", E.reason = q);
          }
        )), E.status) {
          case "fulfilled":
            return E.value;
          case "rejected":
            throw E.reason;
        }
    }
    throw E;
  }
  function K(E, q, F, ne, x) {
    var me = typeof E;
    (me === "undefined" || me === "boolean") && (E = null);
    var fe = !1;
    if (E === null) fe = !0;
    else
      switch (me) {
        case "bigint":
        case "string":
        case "number":
          fe = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case i:
            case o:
              fe = !0;
              break;
            case S:
              return fe = E._init, K(
                fe(E._payload),
                q,
                F,
                ne,
                x
              );
          }
      }
    if (fe)
      return x = x(E), fe = ne === "" ? "." + ge(E, 0) : ne, P(x) ? (F = "", fe != null && (F = fe.replace(re, "$&/") + "/"), K(x, q, F, "", function(we) {
        return we;
      })) : x != null && (U(x) && (x = j(
        x,
        F + (x.key == null || E && E.key === x.key ? "" : ("" + x.key).replace(
          re,
          "$&/"
        ) + "/") + fe
      )), q.push(x)), 1;
    fe = 0;
    var $ = ne === "" ? "." : ne + ":";
    if (P(E))
      for (var oe = 0; oe < E.length; oe++)
        ne = E[oe], me = $ + ge(ne, oe), fe += K(
          ne,
          q,
          F,
          me,
          x
        );
    else if (oe = G(E), typeof oe == "function")
      for (E = oe.call(E), oe = 0; !(ne = E.next()).done; )
        ne = ne.value, me = $ + ge(ne, oe++), fe += K(
          ne,
          q,
          F,
          me,
          x
        );
    else if (me === "object") {
      if (typeof E.then == "function")
        return K(
          L(E),
          q,
          F,
          ne,
          x
        );
      throw q = String(E), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return fe;
  }
  function te(E, q, F) {
    if (E == null) return E;
    var ne = [], x = 0;
    return K(E, ne, "", "", function(me) {
      return q.call(F, me, x++);
    }), ne;
  }
  function ve(E) {
    if (E._status === -1) {
      var q = E._result, F = q();
      F.then(
        function(ne) {
          (E._status === 0 || E._status === -1) && (E._status = 1, E._result = ne, F.status === void 0 && (F.status = "fulfilled", F.value = ne));
        },
        function(ne) {
          (E._status === 0 || E._status === -1) && (E._status = 2, E._result = ne, F.status === void 0 && (F.status = "rejected", F.reason = ne));
        }
      ), E._status === -1 && (E._status = 0, E._result = F);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var ee = typeof reportError == "function" ? reportError : function(E) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof E == "object" && E !== null && typeof E.message == "string" ? String(E.message) : String(E),
        error: E
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", E);
      return;
    }
    console.error(E);
  };
  function Ue(E) {
    var q = Q.T, F = {};
    F.types = q !== null ? q.types : null, Q.T = F;
    try {
      var ne = E(), x = Q.S;
      x !== null && x(F, ne), typeof ne == "object" && ne !== null && typeof ne.then == "function" && ne.then(k, ee);
    } catch (me) {
      ee(me);
    } finally {
      q !== null && F.types !== null && (q.types = F.types), Q.T = q;
    }
  }
  function Te(E) {
    var q = Q.T;
    if (q !== null) {
      var F = q.types;
      F === null ? q.types = [E] : F.indexOf(E) === -1 && F.push(E);
    } else Ue(Te.bind(null, E));
  }
  var He = {
    map: te,
    forEach: function(E, q, F) {
      te(
        E,
        function() {
          q.apply(this, arguments);
        },
        F
      );
    },
    count: function(E) {
      var q = 0;
      return te(E, function() {
        q++;
      }), q;
    },
    toArray: function(E) {
      return te(E, function(q) {
        return q;
      }) || [];
    },
    only: function(E) {
      if (!U(E))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return E;
    }
  };
  return Ee.Activity = y, Ee.Children = He, Ee.Component = h, Ee.Fragment = c, Ee.Profiler = f, Ee.PureComponent = V, Ee.StrictMode = s, Ee.Suspense = p, Ee.ViewTransition = z, Ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Q, Ee.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(E) {
      return Q.H.useMemoCache(E);
    }
  }, Ee.addTransitionType = Te, Ee.cache = function(E) {
    return function() {
      return E.apply(null, arguments);
    };
  }, Ee.cacheSignal = function() {
    return null;
  }, Ee.cloneElement = function(E, q, F) {
    if (E == null)
      throw Error(
        "The argument must be a React element, but you passed " + E + "."
      );
    var ne = J({}, E.props), x = E.key;
    if (q != null)
      for (me in q.key !== void 0 && (x = "" + q.key), q)
        !be.call(q, me) || me === "key" || me === "__self" || me === "__source" || me === "ref" && q.ref === void 0 || (ne[me] = q[me]);
    var me = arguments.length - 2;
    if (me === 1) ne.children = F;
    else if (1 < me) {
      for (var fe = Array(me), $ = 0; $ < me; $++)
        fe[$] = arguments[$ + 2];
      ne.children = fe;
    }
    return ue(E.type, x, ne);
  }, Ee.createContext = function(E) {
    return E = {
      $$typeof: v,
      _currentValue: E,
      _currentValue2: E,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, E.Provider = E, E.Consumer = {
      $$typeof: d,
      _context: E
    }, E;
  }, Ee.createElement = function(E, q, F) {
    var ne, x = {}, me = null;
    if (q != null)
      for (ne in q.key !== void 0 && (me = "" + q.key), q)
        be.call(q, ne) && ne !== "key" && ne !== "__self" && ne !== "__source" && (x[ne] = q[ne]);
    var fe = arguments.length - 2;
    if (fe === 1) x.children = F;
    else if (1 < fe) {
      for (var $ = Array(fe), oe = 0; oe < fe; oe++)
        $[oe] = arguments[oe + 2];
      x.children = $;
    }
    if (E && E.defaultProps)
      for (ne in fe = E.defaultProps, fe)
        x[ne] === void 0 && (x[ne] = fe[ne]);
    return ue(E, me, x);
  }, Ee.createRef = function() {
    return { current: null };
  }, Ee.forwardRef = function(E) {
    return { $$typeof: g, render: E };
  }, Ee.isValidElement = U, Ee.lazy = function(E) {
    return {
      $$typeof: S,
      _payload: { _status: -1, _result: E },
      _init: ve
    };
  }, Ee.memo = function(E, q) {
    return {
      $$typeof: A,
      type: E,
      compare: q === void 0 ? null : q
    };
  }, Ee.startTransition = Ue, Ee.unstable_useCacheRefresh = function() {
    return Q.H.useCacheRefresh();
  }, Ee.use = function(E) {
    return Q.H.use(E);
  }, Ee.useActionState = function(E, q, F) {
    return Q.H.useActionState(E, q, F);
  }, Ee.useCallback = function(E, q) {
    return Q.H.useCallback(E, q);
  }, Ee.useContext = function(E) {
    return Q.H.useContext(E);
  }, Ee.useDebugValue = function() {
  }, Ee.useDeferredValue = function(E, q) {
    return Q.H.useDeferredValue(E, q);
  }, Ee.useEffect = function(E, q) {
    return Q.H.useEffect(E, q);
  }, Ee.useEffectEvent = function(E) {
    return Q.H.useEffectEvent(E);
  }, Ee.useId = function() {
    return Q.H.useId();
  }, Ee.useImperativeHandle = function(E, q, F) {
    return Q.H.useImperativeHandle(E, q, F);
  }, Ee.useInsertionEffect = function(E, q) {
    return Q.H.useInsertionEffect(E, q);
  }, Ee.useLayoutEffect = function(E, q) {
    return Q.H.useLayoutEffect(E, q);
  }, Ee.useMemo = function(E, q) {
    return Q.H.useMemo(E, q);
  }, Ee.useOptimistic = function(E, q) {
    return Q.H.useOptimistic(E, q);
  }, Ee.useReducer = function(E, q, F) {
    return Q.H.useReducer(E, q, F);
  }, Ee.useRef = function(E) {
    return Q.H.useRef(E);
  }, Ee.useState = function(E) {
    return Q.H.useState(E);
  }, Ee.useSyncExternalStore = function(E, q, F) {
    return Q.H.useSyncExternalStore(
      E,
      q,
      F
    );
  }, Ee.useTransition = function() {
    return Q.H.useTransition();
  }, Ee.version = "19.3.1", Ee;
}
var lh;
function No() {
  return lh || (lh = 1, oo.exports = mb()), oo.exports;
}
var cn = No();
const vb = 60;
function hb(i) {
  const o = i.trim();
  if (!o) return null;
  try {
    const c = new URL(o);
    return c.protocol === "http:" || c.protocol === "https:" ? c.toString() : null;
  } catch {
    return null;
  }
}
function Gu(i) {
  const o = [];
  let c = 0;
  const s = (f) => {
    if (!f) return;
    const d = o[o.length - 1];
    d && d.kind === "text" ? o[o.length - 1] = { kind: "text", value: d.value + f } : o.push({ kind: "text", value: f });
  };
  for (; c < i.length; ) {
    const f = i.charAt(c);
    if (f === "`") {
      const d = i.indexOf("`", c + 1);
      if (d > c + 1) {
        o.push({ kind: "code", value: i.slice(c + 1, d) }), c = d + 1;
        continue;
      }
    }
    if (f === "*" && i.charAt(c + 1) === "*") {
      const d = i.indexOf("**", c + 2);
      if (d > c + 2) {
        o.push({ kind: "strong", value: i.slice(c + 2, d) }), c = d + 2;
        continue;
      }
    }
    if (f === "*") {
      const d = i.indexOf("*", c + 1);
      if (d > c + 1) {
        o.push({ kind: "em", value: i.slice(c + 1, d) }), c = d + 1;
        continue;
      }
    }
    if (f === "[") {
      const d = i.indexOf("]", c + 1);
      if (d > c + 1 && i.charAt(d + 1) === "(") {
        const v = i.indexOf(")", d + 2);
        if (v > d + 2) {
          const g = i.slice(c + 1, d), p = i.slice(d + 2, v), A = hb(p);
          A ? o.push({ kind: "link", label: g, href: A }) : s(g), c = v + 1;
          continue;
        }
      }
    }
    s(f), c++;
  }
  return o;
}
function Oh(i) {
  var d;
  const c = i.replace(/\r\n?/g, `
`).split(`
`), s = [];
  let f = 0;
  for (; f < c.length; ) {
    const g = (c[f] ?? "").trim();
    if (g.length === 0) {
      f++;
      continue;
    }
    if (g.startsWith("```")) {
      const S = g.slice(3).trim().slice(0, 24), y = [];
      for (f++; f < c.length; ) {
        const z = c[f] ?? "";
        if (z.trim().startsWith("```")) {
          f++;
          break;
        }
        y.push(z), f++;
      }
      s.push({ kind: "code_block", lang: S, code: y.join(`
`) });
      continue;
    }
    const p = /^(#{1,3})\s+(.+)$/.exec(g);
    if (p) {
      const S = ((d = p[1]) == null ? void 0 : d.length) ?? 1, y = S === 1 ? 1 : S === 2 ? 2 : 3;
      s.push({
        kind: "heading",
        level: y,
        inlines: Gu(p[2] ?? "")
      }), f++;
      continue;
    }
    if (g.startsWith(">")) {
      const S = [];
      for (; f < c.length; ) {
        const y = (c[f] ?? "").trim();
        if (!y.startsWith(">")) break;
        S.push(Gu(y.replace(/^>\s?/, ""))), f++;
      }
      s.push({ kind: "blockquote", lines: S });
      continue;
    }
    if (/^[-*+]\s+/.test(g)) {
      const S = [];
      for (; f < c.length; ) {
        const y = (c[f] ?? "").trim();
        if (!/^[-*+]\s+/.test(y)) break;
        S.push(Gu(y.replace(/^[-*+]\s+/, ""))), f++;
      }
      s.push({ kind: "list", ordered: !1, items: S });
      continue;
    }
    if (/^\d+\.\s+/.test(g)) {
      const S = [];
      for (; f < c.length; ) {
        const y = (c[f] ?? "").trim();
        if (!/^\d+\.\s+/.test(y)) break;
        S.push(Gu(y.replace(/^\d+\.\s+/, ""))), f++;
      }
      s.push({ kind: "list", ordered: !0, items: S });
      continue;
    }
    const A = [];
    for (; f < c.length; ) {
      const S = c[f] ?? "", y = S.trim();
      if (y.length === 0 || y.startsWith("```") || y.startsWith(">") || /^(#{1,3})\s+/.test(y) || /^[-*+]\s+/.test(y) || /^\d+\.\s+/.test(y))
        break;
      A.push(Gu(S)), f++;
    }
    s.push({ kind: "paragraph", lines: A });
  }
  return s;
}
function gb(i = vb) {
  const o = Math.max(1, i), c = /* @__PURE__ */ new Map();
  return {
    parse(s) {
      const f = c.get(s);
      if (f)
        return c.delete(s), c.set(s, f), f;
      const d = Oh(s);
      if (c.set(s, d), c.size > o) {
        const v = c.keys().next().value;
        v !== void 0 && c.delete(v);
      }
      return d;
    },
    size() {
      return c.size;
    },
    clear() {
      c.clear();
    }
  };
}
function Fl(i, o) {
  return i.map((c, s) => {
    const f = `${o}-${s}`;
    switch (c.kind) {
      case "text":
        return /* @__PURE__ */ Y.jsx(cn.Fragment, { children: c.value }, f);
      case "strong":
        return /* @__PURE__ */ Y.jsx("strong", { children: c.value }, f);
      case "em":
        return /* @__PURE__ */ Y.jsx("em", { children: c.value }, f);
      case "code":
        return /* @__PURE__ */ Y.jsx("code", { className: "mvu-md-code", children: c.value }, f);
      case "link":
        return /* @__PURE__ */ Y.jsx(
          "a",
          {
            className: "mvu-md-link",
            href: c.href,
            target: "_blank",
            rel: "noopener noreferrer",
            children: c.label
          },
          f
        );
    }
  });
}
function yb(i) {
  const o = i.cache ? i.cache.parse(i.text) : Oh(i.text);
  return /* @__PURE__ */ Y.jsx("div", { className: "mvu-md", children: o.map((c, s) => {
    const f = `b-${s}`;
    switch (c.kind) {
      case "heading":
        return c.level === 1 ? /* @__PURE__ */ Y.jsx("h3", { className: "mvu-md-h1", children: Fl(c.inlines, f) }, f) : c.level === 2 ? /* @__PURE__ */ Y.jsx("h4", { className: "mvu-md-h2", children: Fl(c.inlines, f) }, f) : /* @__PURE__ */ Y.jsx("h5", { className: "mvu-md-h3", children: Fl(c.inlines, f) }, f);
      case "code_block":
        return /* @__PURE__ */ Y.jsx("pre", { className: "mvu-md-pre", children: /* @__PURE__ */ Y.jsx("code", { children: c.code }) }, f);
      case "blockquote":
        return /* @__PURE__ */ Y.jsx("blockquote", { className: "mvu-md-quote", children: c.lines.map((d, v) => /* @__PURE__ */ Y.jsx("p", { className: "mvu-md-p", children: Fl(d, `${f}-q-${v}`) }, `${f}-q-${v}`)) }, f);
      case "list":
        return c.ordered ? /* @__PURE__ */ Y.jsx("ol", { className: "mvu-md-list", children: c.items.map((d, v) => /* @__PURE__ */ Y.jsx("li", { children: Fl(d, `${f}-li-${v}`) }, `${f}-li-${v}`)) }, f) : /* @__PURE__ */ Y.jsx("ul", { className: "mvu-md-list", children: c.items.map((d, v) => /* @__PURE__ */ Y.jsx("li", { children: Fl(d, `${f}-li-${v}`) }, `${f}-li-${v}`)) }, f);
      case "paragraph":
        return /* @__PURE__ */ Y.jsx("p", { className: "mvu-md-p", children: c.lines.map((d, v) => /* @__PURE__ */ Y.jsxs(cn.Fragment, { children: [
          v > 0 ? /* @__PURE__ */ Y.jsx("br", {}) : null,
          Fl(d, `${f}-l-${v}`)
        ] }, `${f}-l-${v}`)) }, f);
    }
  }) });
}
function pb(i) {
  const o = i.cues ?? [], c = i.summary.split("|").map((s) => s.trim()).filter((s) => s.length > 0);
  return /* @__PURE__ */ Y.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ Y.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ Y.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      i.budgetWarning ? /* @__PURE__ */ Y.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      i.walNotice ? /* @__PURE__ */ Y.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: i.walNotice }) : null
    ] }),
    /* @__PURE__ */ Y.jsx("div", { className: "mvu-stage-chips", children: c.length > 0 ? c.map((s, f) => /* @__PURE__ */ Y.jsx("span", { className: "mvu-chip", children: s }, `chip-${f}`)) : /* @__PURE__ */ Y.jsx("span", { className: "mvu-chip", children: i.summary || "等待状态同步…" }) }),
    o.length > 0 ? /* @__PURE__ */ Y.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: o.slice(0, 4).map((s, f) => /* @__PURE__ */ Y.jsx("span", { className: `mvu-pill mvu-pill-${s.tone}`, children: s.tags && s.tags.length > 0 ? s.tags.join("/") : s.type }, `cue-${f}`)) }) : null
  ] });
}
function bb(i) {
  if (!i.open) return null;
  const o = Object.entries(i.pluginSummaries ?? {}), c = i.circuitStates ?? [], s = i.diagnostics ?? [];
  return /* @__PURE__ */ Y.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: i.onClose, children: /* @__PURE__ */ Y.jsxs(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与诊断抽屉",
      onClick: (f) => f.stopPropagation(),
      children: [
        /* @__PURE__ */ Y.jsxs("div", { className: "mvu-drawer-header", children: [
          /* @__PURE__ */ Y.jsx("h2", { className: "mvu-drawer-title", children: "状态与诊断" }),
          /* @__PURE__ */ Y.jsx(
            "button",
            {
              type: "button",
              className: "mvu-btn",
              "data-mvu-drawer-close": "true",
              onClick: i.onClose,
              children: "关闭"
            }
          )
        ] }),
        /* @__PURE__ */ Y.jsxs("div", { className: "mvu-drawer-body", children: [
          /* @__PURE__ */ Y.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ Y.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
            o.length === 0 ? /* @__PURE__ */ Y.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : o.map(([f, d]) => /* @__PURE__ */ Y.jsxs("div", { className: "mvu-drawer-item", children: [
              /* @__PURE__ */ Y.jsx("div", { className: "mvu-drawer-item-title", children: f }),
              /* @__PURE__ */ Y.jsx("div", { className: "mvu-drawer-item-text", children: d })
            ] }, f))
          ] }),
          /* @__PURE__ */ Y.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ Y.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
            c.length === 0 ? /* @__PURE__ */ Y.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : c.map((f) => /* @__PURE__ */ Y.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": f.pluginId, children: [
              /* @__PURE__ */ Y.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ Y.jsx("span", { className: "mvu-drawer-item-title", children: f.pluginId }),
                /* @__PURE__ */ Y.jsxs(
                  "span",
                  {
                    className: `mvu-pill ${f.status === "circuit_open" ? "mvu-pill-critical" : f.status === "degraded" ? "mvu-pill-warning" : "mvu-pill-positive"}`,
                    children: [
                      f.status,
                      " (",
                      f.consecutiveFailures,
                      "/",
                      f.threshold,
                      ")"
                    ]
                  }
                )
              ] }),
              f.lastError ? /* @__PURE__ */ Y.jsx("div", { className: "mvu-drawer-item-text", children: f.lastError }) : null,
              f.status === "circuit_open" && i.onResetCircuit ? /* @__PURE__ */ Y.jsx(
                "button",
                {
                  type: "button",
                  className: "mvu-btn mvu-btn-sm",
                  onClick: () => {
                    var d;
                    return (d = i.onResetCircuit) == null ? void 0 : d.call(i, f.pluginId);
                  },
                  children: "恢复插件"
                }
              ) : null
            ] }, f.pluginId))
          ] }),
          /* @__PURE__ */ Y.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ Y.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ Y.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
              s.length > 0 && i.onClearDiagnostics ? /* @__PURE__ */ Y.jsx(
                "button",
                {
                  type: "button",
                  className: "mvu-btn mvu-btn-sm",
                  "data-mvu-clear-diag": "true",
                  onClick: i.onClearDiagnostics,
                  children: "清空"
                }
              ) : null
            ] }),
            s.length === 0 ? /* @__PURE__ */ Y.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : s.slice().reverse().map((f) => /* @__PURE__ */ Y.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
              /* @__PURE__ */ Y.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ Y.jsx("span", { className: "mvu-pill mvu-pill-critical", children: f.failureKind }),
                /* @__PURE__ */ Y.jsxs("span", { className: "mvu-drawer-meta", children: [
                  "尝试 ",
                  f.attempts,
                  " 次 · ",
                  f.elapsedMs,
                  "ms"
                ] })
              ] }),
              /* @__PURE__ */ Y.jsx("div", { className: "mvu-drawer-item-text", children: f.reason }),
              f.rawReplyPreview ? /* @__PURE__ */ Y.jsx("pre", { className: "mvu-diag-pre", children: f.rawReplyPreview }) : null
            ] }, f.id))
          ] }),
          i.walNotice ? /* @__PURE__ */ Y.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ Y.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
            /* @__PURE__ */ Y.jsx("p", { className: "mvu-drawer-item-text", children: i.walNotice })
          ] }) : null,
          /* @__PURE__ */ Y.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ Y.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
            /* @__PURE__ */ Y.jsxs("label", { className: "mvu-toggle-row", children: [
              /* @__PURE__ */ Y.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: i.externalKeyboardEnterSend,
                  onChange: (f) => i.onToggleExternalKeyboardEnterSend(f.target.checked)
                }
              ),
              /* @__PURE__ */ Y.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
const Sb = "mvu_core_studio_wal", Al = "chat_entries", Eb = "mvu_core_studio_wal_v1";
function Tb(i) {
  return Array.isArray(i);
}
function fo(i) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const o = globalThis.localStorage.getItem(i);
    if (!o) return [];
    const c = JSON.parse(o);
    return Tb(c) ? c : [];
  } catch {
    return [];
  }
}
function ah(i, o) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(i, JSON.stringify(o)), !0);
  } catch {
    return !1;
  }
}
function _b(i) {
  return new Promise((o, c) => {
    if (typeof globalThis.indexedDB > "u") {
      c(new Error("IndexedDB unavailable"));
      return;
    }
    const s = globalThis.indexedDB.open(i, 1);
    s.onupgradeneeded = () => {
      const f = s.result;
      f.objectStoreNames.contains(Al) || f.createObjectStore(Al, { keyPath: "chatId" });
    }, s.onsuccess = () => o(s.result), s.onerror = () => c(s.error ?? new Error("IndexedDB open failed"));
  });
}
function uh(i, o) {
  return new Promise((c, s) => {
    const v = i.transaction(Al, "readonly").objectStore(Al).get(o);
    v.onsuccess = () => {
      const g = v.result;
      c(g && Array.isArray(g.entries) ? g.entries : []);
    }, v.onerror = () => s(v.error ?? new Error("IndexedDB get failed"));
  });
}
function Ab(i, o) {
  return new Promise((c, s) => {
    const v = i.transaction(Al, "readwrite").objectStore(Al).put(o);
    v.onsuccess = () => c(), v.onerror = () => s(v.error ?? new Error("IndexedDB put failed"));
  });
}
function xb(i, o) {
  return new Promise((c, s) => {
    const v = i.transaction(Al, "readwrite").objectStore(Al).delete(o);
    v.onsuccess = () => c(), v.onerror = () => s(v.error ?? new Error("IndexedDB delete failed"));
  });
}
function Cb(i = {}) {
  const o = i.dbName ?? Sb, c = i.localStorageKey ?? Eb, s = i.maxPerChat ?? xo, f = Math.min(
    po,
    i.globalLruCap ?? po
  );
  let d = !i.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", v = null, g = null;
  const p = /* @__PURE__ */ new Map();
  async function A() {
    if (d !== "indexeddb") return null;
    v || (v = _b(o).then((I) => (g = I, I)));
    try {
      return await v;
    } catch {
      return d = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", v = null, null;
    }
  }
  async function S(I) {
    const J = await A();
    if (J)
      try {
        const h = await uh(J, I.chatId), R = bo(h, I, s);
        await Ab(J, { chatId: I.chatId, entries: R });
        return;
      } catch {
        d = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (d === "localstorage") {
      const h = fo(c), R = op(h, I, f);
      if (ah(c, R)) return;
      d = "memory";
    }
    const se = p.get(I.chatId) ?? [];
    p.set(I.chatId, bo(se, I, s));
  }
  async function y(I) {
    const J = await A();
    if (J)
      try {
        return await uh(J, I);
      } catch {
        d = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return d === "localstorage" ? fo(c).filter((se) => se.chatId === I) : p.get(I) ?? [];
  }
  async function z(I) {
    const J = await A();
    if (J)
      try {
        await xb(J, I);
        return;
      } catch {
        d = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (d === "localstorage") {
      const se = fo(c).filter((h) => h.chatId !== I);
      ah(c, se);
      return;
    }
    p.delete(I);
  }
  async function w(I, J) {
    const se = await y(I), h = mp(se, I, J);
    return se.length > 0 && h.discards.length === se.length && await z(I), h;
  }
  function G() {
    g && (g.close(), g = null), v = null, p.clear();
  }
  return {
    getBackend: () => d,
    append: S,
    listForChat: y,
    clearChat: z,
    recoverForChat: w,
    dispose: G
  };
}
var mo = { exports: {} }, Yu = {}, vo = { exports: {} }, ho = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ih;
function Nb() {
  return ih || (ih = 1, (function(i) {
    function o(L, K) {
      var te = L.length;
      L.push(K);
      e: for (; 0 < te; ) {
        var ve = te - 1 >>> 1, ee = L[ve];
        if (0 < f(ee, K))
          L[ve] = K, L[te] = ee, te = ve;
        else break e;
      }
    }
    function c(L) {
      return L.length === 0 ? null : L[0];
    }
    function s(L) {
      if (L.length === 0) return null;
      var K = L[0], te = L.pop();
      if (te !== K) {
        L[0] = te;
        e: for (var ve = 0, ee = L.length, Ue = ee >>> 1; ve < Ue; ) {
          var Te = 2 * (ve + 1) - 1, He = L[Te], E = Te + 1, q = L[E];
          if (0 > f(He, te))
            E < ee && 0 > f(q, He) ? (L[ve] = q, L[E] = te, ve = E) : (L[ve] = He, L[Te] = te, ve = Te);
          else if (E < ee && 0 > f(q, te))
            L[ve] = q, L[E] = te, ve = E;
          else break e;
        }
      }
      return K;
    }
    function f(L, K) {
      var te = L.sortIndex - K.sortIndex;
      return te !== 0 ? te : L.id - K.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      i.unstable_now = function() {
        return d.now();
      };
    } else {
      var v = Date, g = v.now();
      i.unstable_now = function() {
        return v.now() - g;
      };
    }
    var p = [], A = [], S = 1, y = null, z = 3, w = !1, G = !1, I = !1, J = !1, se = typeof setTimeout == "function" ? setTimeout : null, h = typeof clearTimeout == "function" ? clearTimeout : null, R = typeof setImmediate < "u" ? setImmediate : null;
    function V(L) {
      for (var K = c(A); K !== null; ) {
        if (K.callback === null) s(A);
        else if (K.startTime <= L)
          s(A), K.sortIndex = K.expirationTime, o(p, K);
        else break;
        K = c(A);
      }
    }
    function le(L) {
      if (I = !1, V(L), !G)
        if (c(p) !== null)
          G = !0, P || (P = !0, U());
        else {
          var K = c(A);
          K !== null && ge(le, K.startTime - L);
        }
    }
    var P = !1, k = -1, Q = 5, be = -1;
    function ue() {
      return J ? !0 : !(i.unstable_now() - be < Q);
    }
    function j() {
      if (J = !1, P) {
        var L = i.unstable_now();
        be = L;
        var K = !0;
        try {
          e: {
            G = !1, I && (I = !1, h(k), k = -1), w = !0;
            var te = z;
            try {
              t: {
                for (V(L), y = c(p); y !== null && !(y.expirationTime > L && ue()); ) {
                  var ve = y.callback;
                  if (typeof ve == "function") {
                    y.callback = null, z = y.priorityLevel;
                    var ee = ve(
                      y.expirationTime <= L
                    );
                    if (L = i.unstable_now(), typeof ee == "function") {
                      y.callback = ee, V(L), K = !0;
                      break t;
                    }
                    y === c(p) && s(p), V(L);
                  } else s(p);
                  y = c(p);
                }
                if (y !== null) K = !0;
                else {
                  var Ue = c(A);
                  Ue !== null && ge(
                    le,
                    Ue.startTime - L
                  ), K = !1;
                }
              }
              break e;
            } finally {
              y = null, z = te, w = !1;
            }
            K = void 0;
          }
        } finally {
          K ? U() : P = !1;
        }
      }
    }
    var U;
    if (typeof R == "function")
      U = function() {
        R(j);
      };
    else if (typeof MessageChannel < "u") {
      var Z = new MessageChannel(), re = Z.port2;
      Z.port1.onmessage = j, U = function() {
        re.postMessage(null);
      };
    } else
      U = function() {
        se(j, 0);
      };
    function ge(L, K) {
      k = se(function() {
        L(i.unstable_now());
      }, K);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, i.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Q = 0 < L ? Math.floor(1e3 / L) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return z;
    }, i.unstable_next = function(L) {
      switch (z) {
        case 1:
        case 2:
        case 3:
          var K = 3;
          break;
        default:
          K = z;
      }
      var te = z;
      z = K;
      try {
        return L();
      } finally {
        z = te;
      }
    }, i.unstable_requestPaint = function() {
      J = !0;
    }, i.unstable_runWithPriority = function(L, K) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var te = z;
      z = L;
      try {
        return K();
      } finally {
        z = te;
      }
    }, i.unstable_scheduleCallback = function(L, K, te) {
      var ve = i.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? ve + te : ve) : te = ve, L) {
        case 1:
          var ee = -1;
          break;
        case 2:
          ee = 250;
          break;
        case 5:
          ee = 1073741823;
          break;
        case 4:
          ee = 1e4;
          break;
        default:
          ee = 5e3;
      }
      return ee = te + ee, L = {
        id: S++,
        callback: K,
        priorityLevel: L,
        startTime: te,
        expirationTime: ee,
        sortIndex: -1
      }, te > ve ? (L.sortIndex = te, o(A, L), c(p) === null && L === c(A) && (I ? (h(k), k = -1) : I = !0, ge(le, te - ve))) : (L.sortIndex = ee, o(p, L), G || w || (G = !0, P || (P = !0, U()))), L;
    }, i.unstable_shouldYield = ue, i.unstable_wrapCallback = function(L) {
      var K = z;
      return function() {
        var te = z;
        z = K;
        try {
          return L.apply(this, arguments);
        } finally {
          z = te;
        }
      };
    };
  })(ho)), ho;
}
var ch;
function Mb() {
  return ch || (ch = 1, vo.exports = Nb()), vo.exports;
}
var go = { exports: {} }, Et = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sh;
function Ob() {
  if (sh) return Et;
  sh = 1;
  var i = No();
  function o(S) {
    var y = "https://react.dev/errors/" + S;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var z = 2; z < arguments.length; z++)
        y += "&args[]=" + encodeURIComponent(arguments[z]);
    }
    return "Minified React error #" + S + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var s = {
    d: {
      f: c,
      r: function() {
        throw Error(o(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
    },
    p: 0,
    findDOMNode: null
  }, f = Symbol.for("react.portal"), d = Symbol.for("react.recoverable"), v = Symbol.for("react.optimistic_key");
  function g(S, y, z) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: w == null ? null : w === v ? v : "" + w,
      children: S,
      containerInfo: y,
      implementation: z
    };
  }
  var p = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function A(S, y) {
    if (S === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return Et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, Et.browser = function(S) {
    return { $$typeof: d, _reason: S };
  }, Et.createPortal = function(S, y) {
    var z = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(o(299));
    return g(S, y, null, z);
  }, Et.flushSync = function(S) {
    var y = p.T, z = s.p;
    try {
      if (p.T = null, s.p = 2, S) return S();
    } finally {
      p.T = y, s.p = z, s.d.f();
    }
  }, Et.preconnect = function(S, y) {
    typeof S == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, s.d.C(S, y));
  }, Et.prefetchDNS = function(S) {
    typeof S == "string" && s.d.D(S);
  }, Et.preinit = function(S, y) {
    if (typeof S == "string" && y && typeof y.as == "string") {
      var z = y.as, w = A(z, y.crossOrigin), G = typeof y.integrity == "string" ? y.integrity : void 0, I = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      z === "style" ? s.d.S(
        S,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: w,
          integrity: G,
          fetchPriority: I
        }
      ) : z === "script" && s.d.X(S, {
        crossOrigin: w,
        integrity: G,
        fetchPriority: I,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Et.preinitModule = function(S, y) {
    if (typeof S == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var z = A(
            y.as,
            y.crossOrigin
          );
          s.d.M(S, {
            crossOrigin: z,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && s.d.M(S);
  }, Et.preload = function(S, y) {
    if (typeof S == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var z = y.as, w = A(z, y.crossOrigin);
      s.d.L(S, z, {
        crossOrigin: w,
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
  }, Et.preloadModule = function(S, y) {
    if (typeof S == "string")
      if (y) {
        var z = A(y.as, y.crossOrigin);
        s.d.m(S, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: z,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else s.d.m(S);
  }, Et.requestFormReset = function(S) {
    s.d.r(S);
  }, Et.unstable_batchedUpdates = function(S, y) {
    return S(y);
  }, Et.useFormState = function(S, y, z) {
    return p.H.useFormState(S, y, z);
  }, Et.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, Et.version = "19.3.1", Et;
}
var rh;
function Db() {
  if (rh) return go.exports;
  rh = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return i(), go.exports = Ob(), go.exports;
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
var oh;
function Rb() {
  if (oh) return Yu;
  oh = 1;
  var i = Mb(), o = No(), c = Db();
  function s(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function d(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function v(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (d(e) !== e)
      throw Error(s(188));
  }
  function A(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, l = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var u = a.alternate;
      if (u === null) {
        if (l = a.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (a.child === u.child) {
        for (u = a.child; u; ) {
          if (u === n) return p(a), e;
          if (u === l) return p(a), t;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== l.return) n = a, l = u;
      else {
        for (var r = !1, m = a.child; m; ) {
          if (m === n) {
            r = !0, n = a, l = u;
            break;
          }
          if (m === l) {
            r = !0, l = a, n = u;
            break;
          }
          m = m.sibling;
        }
        if (!r) {
          for (m = u.child; m; ) {
            if (m === n) {
              r = !0, n = u, l = a;
              break;
            }
            if (m === l) {
              r = !0, l = u, n = a;
              break;
            }
            m = m.sibling;
          }
          if (!r) throw Error(s(189));
        }
      }
      if (n.alternate !== l) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function S(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = S(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function y(e, t, n, l, a, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, l, a, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        t,
        n,
        l,
        a,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function z(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function w(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function G(e) {
    var t = [null, null], n = z(e);
    return n === null || I(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function I(e, t, n, l) {
    for (; n !== null; ) {
      if (n === t) l.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (l.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && I(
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
  function J(e) {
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
  var se = null, h = null;
  function R(e, t, n) {
    return e === n ? !0 : e === t ? (se = e, !0) : !1;
  }
  function V(e, t, n) {
    return e === n ? (h = e, !1) : e === t ? (h !== null && (se = e), !0) : !1;
  }
  function le(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function P(e, t, n) {
    for (var l = 0, a = e; a; a = n(a)) l++;
    a = 0;
    for (var u = t; u; u = n(u)) a++;
    for (; 0 < l - a; ) e = n(e), l--;
    for (; 0 < a - l; ) t = n(t), a--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var k = Object.assign, Q = Symbol.for("react.element"), be = Symbol.for("react.transitional.element"), ue = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), U = Symbol.for("react.strict_mode"), Z = Symbol.for("react.profiler"), re = Symbol.for("react.consumer"), ge = Symbol.for("react.context"), L = Symbol.for("react.forward_ref"), K = Symbol.for("react.suspense"), te = Symbol.for("react.suspense_list"), ve = Symbol.for("react.memo"), ee = Symbol.for("react.lazy"), Ue = Symbol.for("react.activity"), Te = Symbol.for("react.legacy_hidden"), He = Symbol.for("react.memo_cache_sentinel"), E = Symbol.for("react.view_transition"), q = Symbol.for("react.recoverable"), F = Symbol.iterator;
  function ne(e) {
    return e === null || typeof e != "object" ? null : (e = F && e[F] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var x = Symbol.for("react.client.reference");
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === x ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case j:
        return "Fragment";
      case Z:
        return "Profiler";
      case U:
        return "StrictMode";
      case K:
        return "Suspense";
      case te:
        return "SuspenseList";
      case Ue:
        return "Activity";
      case E:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ue:
          return "Portal";
        case ge:
          return e.displayName || "Context";
        case re:
          return (e._context.displayName || "Context") + ".Consumer";
        case L:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ve:
          return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
        case ee:
          t = e._payload, e = e._init;
          try {
            return me(e(t));
          } catch {
          }
      }
    return null;
  }
  var fe = Array.isArray, $ = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, oe = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, we = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ut = [], hn = -1;
  function Tt(e) {
    return { current: e };
  }
  function $e(e) {
    0 > hn || (e.current = Ut[hn], Ut[hn] = null, hn--);
  }
  function Se(e, t) {
    hn++, Ut[hn] = e.current, e.current = t;
  }
  var _t = Tt(null), Kn = Tt(null), sn = Tt(null), xl = Tt(null);
  function Cl(e, t) {
    switch (Se(sn, t), Se(Kn, e), Se(_t, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? lv(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = lv(t), e = av(t, e);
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
    $e(_t), Se(_t, e);
  }
  function On() {
    $e(_t), $e(Kn), $e(sn);
  }
  function At(e) {
    var t = e.memoizedState;
    t !== null && (ka._currentValue = t.memoizedState, Se(xl, e)), t = _t.current;
    var n = av(t, e.type);
    t !== n && (Se(Kn, e), Se(_t, n));
  }
  function In(e) {
    Kn.current === e && ($e(_t), $e(Kn)), xl.current === e && ($e(xl), ka._currentValue = we);
  }
  var Qu, Dc;
  function X(e) {
    if (Qu === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Qu = t && t[1] || "", Dc = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qu + e + Dc;
  }
  var ce = !1;
  function pe(e, t) {
    if (!e || ce) return "";
    ce = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var B = function() {
                throw Error();
              };
              if (Object.defineProperty(B.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(B, []);
                } catch (W) {
                  var _ = W;
                }
                Reflect.construct(e, [], B);
              } else {
                try {
                  B.call();
                } catch (W) {
                  _ = W;
                }
                B = !1;
                try {
                  var O = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), B = !0, new e();
                } finally {
                  B && (O !== void 0 ? Object.defineProperty(e.prototype, "props", O) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (W) {
                _ = W;
              }
              (B = e()) && typeof B.catch == "function" && B.catch(function() {
              });
            }
          } catch (W) {
            if (W && _ && typeof W.stack == "string")
              return [W.stack, _.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = l.DetermineComponentFrameRoot(), r = u[0], m = u[1];
      if (r && m) {
        var b = r.split(`
`), N = m.split(`
`);
        for (a = l = 0; l < b.length && !b[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; a < N.length && !N[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (l === b.length || a === N.length)
          for (l = b.length - 1, a = N.length - 1; 1 <= l && 0 <= a && b[l] !== N[a]; )
            a--;
        for (; 1 <= l && 0 <= a; l--, a--)
          if (b[l] !== N[a]) {
            if (l !== 1 || a !== 1)
              do
                if (l--, a--, 0 > a || b[l] !== N[a]) {
                  var D = `
` + b[l].replace(" at new ", " at ");
                  return e.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", e.displayName)), D;
                }
              while (1 <= l && 0 <= a);
            break;
          }
      }
    } finally {
      ce = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? X(n) : "";
  }
  function De(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return X(e.type);
      case 16:
        return X("Lazy");
      case 13:
        return e.child !== t && t !== null ? X("Suspense Fallback") : X("Suspense");
      case 19:
        return X("SuspenseList");
      case 0:
      case 15:
        return pe(e.type, !1);
      case 11:
        return pe(e.type.render, !1);
      case 1:
        return pe(e.type, !0);
      case 31:
        return X("Activity");
      case 30:
        return X("ViewTransition");
      default:
        return "";
    }
  }
  function mt(e) {
    try {
      var t = "", n = null;
      do
        t += De(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var xt = Object.prototype.hasOwnProperty, Ie = i.unstable_scheduleCallback, qe = i.unstable_cancelCallback, Ct = i.unstable_shouldYield, Nl = i.unstable_requestPaint, vt = i.unstable_now, Xa = i.unstable_getCurrentPriorityLevel, Qa = i.unstable_ImmediatePriority, gn = i.unstable_UserBlockingPriority, wt = i.unstable_NormalPriority, Pl = i.unstable_LowPriority, Za = i.unstable_IdlePriority, Zu = i.log, Rc = i.unstable_setDisableYieldValue, Nt = null, it = null;
  function Jn(e) {
    if (typeof Zu == "function" && Rc(e), it && typeof it.setStrictMode == "function")
      try {
        it.setStrictMode(Nt, e);
      } catch {
      }
  }
  var Yt = Math.clz32 ? Math.clz32 : jh, Uh = Math.log, wh = Math.LN2;
  function jh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Uh(e) / wh | 0) | 0;
  }
  var Ku = 256, Iu = 262144, Ju = 4194304;
  function Ml(e) {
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
  function $u(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var a = 0, u = e.suspendedLanes, r = e.pingedLanes;
    e = e.warmLanes;
    var m = l & 134217727;
    return m !== 0 ? (l = m & ~u, l !== 0 ? a = Ml(l) : (r &= m, r !== 0 ? a = Ml(r) : n || (n = m & ~e, n !== 0 && (a = Ml(n))))) : (m = l & ~u, m !== 0 ? a = Ml(m) : r !== 0 ? a = Ml(r) : n || (n = l & ~e, n !== 0 && (a = Ml(n)))), a === 0 ? 0 : t !== 0 && t !== a && (t & u) === 0 && (u = a & -a, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : a;
  }
  function Ka(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Mo(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var l = 31 - Yt(n), a = 1 << l;
        t |= e[l], n &= ~a;
      }
    return t;
  }
  function Hh(e, t) {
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
  function Oo() {
    var e = Ju;
    return Ju <<= 1, (Ju & 62914560) === 0 && (Ju = 4194304), e;
  }
  function zc(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ia(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Bh(e, t, n, l, a, u) {
    var r = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var m = e.entanglements, b = e.expirationTimes, N = e.hiddenUpdates;
    for (n = r & ~n; 0 < n; ) {
      var D = 31 - Yt(n), B = 1 << D;
      m[D] = 0, b[D] = -1;
      var _ = N[D];
      if (_ !== null)
        for (N[D] = null, D = 0; D < _.length; D++) {
          var O = _[D];
          O !== null && (O.lane &= -536870913);
        }
      n &= ~B;
    }
    l !== 0 && Do(e, l, 0), u !== 0 && a === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(r & ~t));
  }
  function Do(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Yt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function Ro(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - Yt(n), a = 1 << l;
      a & t | e[l] & t && (e[l] |= t), n &= ~a;
    }
  }
  function zo(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Uc(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Uc(e) {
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
  function wc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Uo() {
    var e = oe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Gv(e.type));
  }
  function wo(e, t) {
    var n = oe.p;
    try {
      return oe.p = e, t();
    } finally {
      oe.p = n;
    }
  }
  var Dn = Math.random().toString(36).slice(2), ht = "__reactFiber$" + Dn, jt = "__reactProps$" + Dn, ea = "__reactContainer$" + Dn, jo = "__reactEvents$" + Dn, Lh = "__reactListeners$" + Dn, qh = "__reactHandles$" + Dn, Ho = "__reactResources$" + Dn, Ja = "__reactMarker$" + Dn, Fu = "__reactLoad$" + Dn;
  function Wu(e) {
    delete e[ht], delete e[jt], delete e[Lh], delete e[qh];
  }
  function Ol(e) {
    var t;
    if (t = e[ht]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[ea] || n[ht]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Ev(e); e !== null; ) {
            if (n = e[ht]) return n;
            e = Ev(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function ta(e) {
    if (e = e[ht] || e[ea]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function $a(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function na(e) {
    var t = e[Ho];
    return t || (t = e[Ho] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function st(e) {
    e[Ja] = !0;
  }
  function Bo(e) {
    e[Fu] = void 0;
  }
  var Lo = /* @__PURE__ */ new Set(), qo = {};
  function Dl(e, t) {
    la(e, t), la(e + "Capture", t);
  }
  function la(e, t) {
    for (qo[e] = t, e = 0; e < t.length; e++)
      Lo.add(t[e]);
  }
  var kh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ko = {}, Go = {};
  function Gh(e) {
    return xt.call(Go, e) ? !0 : xt.call(ko, e) ? !1 : kh.test(e) ? Go[e] = !0 : (ko[e] = !0, !1);
  }
  var je = !1;
  function Yo() {
    var e = je;
    return je = !1, e;
  }
  function Pu(e, t, n) {
    if (Gh(t))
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
  function ei(e, t, n) {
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
  function Rn(e, t, n, l) {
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
  function Vt(e) {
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
  function Vo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Yh(e, t, n) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var a = l.get, u = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(r) {
          n = "" + r, u.call(this, r);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(r) {
          n = "" + r;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function jc(e) {
    if (!e._valueTracker) {
      var t = Vo(e) ? "checked" : "value";
      e._valueTracker = Yh(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Xo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = Vo(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Vh = /[\n"\\]/g;
  function Ft(e) {
    return e.replace(
      Vh,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Hc(e, t, n, l, a, u, r, m) {
    e.name = "", r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.type = r : e.removeAttribute("type"), t != null ? r === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Vt(t)) : e.value !== "" + Vt(t) && (e.value = "" + Vt(t)) : r !== "submit" && r !== "reset" || e.removeAttribute("value"), t != null ? r === "number" && e.value == t ? Bc(e, Vt(e.value)) : Bc(e, Vt(t)) : n != null ? Bc(e, Vt(n)) : l != null && e.removeAttribute("value"), a == null && u != null && (e.defaultChecked = !!u), a != null && (e.checked = a && typeof a != "function" && typeof a != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.name = "" + Vt(m) : e.removeAttribute("name");
  }
  function Qo(e, t, n, l, a, u, r, m) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        jc(e);
        return;
      }
      n = n != null ? "" + Vt(n) : "", t = t != null ? "" + Vt(t) : n, m || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? a, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = m ? e.checked : !!l, e.defaultChecked = !!l, r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (e.name = r), jc(e);
  }
  function Bc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function aa(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++)
        t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++)
        a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Vt(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, l && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Zo(e, t, n) {
    if (t != null && (t = "" + Vt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Vt(n) : "";
  }
  function Ko(e, t, n, l) {
    if (t == null) {
      if (l != null) {
        if (n != null) throw Error(s(92));
        if (fe(l)) {
          if (1 < l.length) throw Error(s(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), t = n;
    }
    n = Vt(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), jc(e);
  }
  function ua(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Xh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Io(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Xh.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Jo(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", je = !0);
      for (var a in t)
        l = t[a], t.hasOwnProperty(a) && n[a] !== l && (Io(e, a, l), je = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Io(e, u, t[u]);
  }
  function Lc(e) {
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
  var Qh = /* @__PURE__ */ new Map([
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
  ]), Zh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ti(e) {
    return Zh.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function yn() {
  }
  var qc = null;
  function kc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ia = null, ca = null;
  function $o(e) {
    var t = ta(e);
    if (t && (e = t.stateNode)) {
      var n = e[jt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Hc(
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
              'input[name="' + Ft(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var a = l[jt] || null;
                if (!a) throw Error(s(90));
                Hc(
                  l,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              l = n[t], l.form === e.form && Xo(l);
          }
          break e;
        case "textarea":
          Zo(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && aa(e, !!n.multiple, t, !1);
      }
    }
  }
  var Gc = !1;
  function Fo(e, t, n) {
    if (Gc) return e(t, n);
    Gc = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Gc = !1, (ia !== null || ca !== null) && (tc(), ia && (t = ia, e = ca, ca = ia = null, $o(t), e)))
        for (t = 0; t < e.length; t++) $o(e[t]);
    }
  }
  function Fa(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = n[jt] || null;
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
  var zn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Yc = !1;
  if (zn)
    try {
      var Wa = {};
      Object.defineProperty(Wa, "passive", {
        get: function() {
          Yc = !0;
        }
      }), window.addEventListener("test", Wa, Wa), window.removeEventListener("test", Wa, Wa);
    } catch {
      Yc = !1;
    }
  var $n = null, Vc = null, ni = null;
  function Wo() {
    if (ni) return ni;
    var e, t = Vc, n = t.length, l, a = "value" in $n ? $n.value : $n.textContent, u = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var r = n - e;
    for (l = 1; l <= r && t[n - l] === a[u - l]; l++) ;
    return ni = a.slice(e, 1 < l ? 1 - l : void 0);
  }
  function li(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ai() {
    return !0;
  }
  function Po() {
    return !1;
  }
  function Ot(e) {
    function t(n, l, a, u, r) {
      this._reactName = n, this._targetInst = a, this.type = l, this.nativeEvent = u, this.target = r, this.currentTarget = null;
      for (var m in e)
        e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(u) : u[m]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ai : Po, this.isPropagationStopped = Po, this;
    }
    return k(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ai);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ai);
      },
      persist: function() {
      },
      isPersistent: ai
    }), t;
  }
  var Fn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, ui = Ot(Fn), Pa = k({}, Fn, { view: 0, detail: 0 }), Kh = Ot(Pa), Xc, Qc, eu, ii = k({}, Pa, {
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
    getModifierState: Kc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== eu && (eu && e.type === "mousemove" ? (Xc = e.screenX - eu.screenX, Qc = e.screenY - eu.screenY) : Qc = Xc = 0, eu = e), Xc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Qc;
    }
  }), ef = Ot(ii), Ih = k({}, ii, { dataTransfer: 0 }), Jh = Ot(Ih), $h = k({}, Pa, { relatedTarget: 0 }), Zc = Ot($h), Fh = k({}, Fn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wh = Ot(Fh), Ph = k({}, Fn, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), eg = Ot(Ph), tg = k({}, Fn, { data: 0 }), tf = Ot(tg), ng = {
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
  }, lg = {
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
  }, ag = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ug(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = ag[e]) ? !!t[e] : !1;
  }
  function Kc() {
    return ug;
  }
  var ig = k({}, Pa, {
    key: function(e) {
      if (e.key) {
        var t = ng[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = li(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? lg[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Kc,
    charCode: function(e) {
      return e.type === "keypress" ? li(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? li(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), cg = Ot(ig), sg = k({}, ii, {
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
  }), nf = Ot(sg), rg = k({}, Fn, { submitter: 0 }), og = Ot(rg), fg = k({}, Pa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Kc
  }), dg = Ot(fg), mg = k({}, Fn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), vg = Ot(mg), hg = k({}, ii, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), gg = Ot(hg), yg = k({}, Fn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), pg = Ot(yg), bg = [9, 13, 27, 32], Ic = zn && "CompositionEvent" in window, tu = null;
  zn && "documentMode" in document && (tu = document.documentMode);
  var Sg = zn && "TextEvent" in window && !tu, lf = zn && (!Ic || tu && 8 < tu && 11 >= tu), af = " ", uf = !1;
  function cf(e, t) {
    switch (e) {
      case "keyup":
        return bg.indexOf(t.keyCode) !== -1;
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
  function sf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var sa = !1;
  function Eg(e, t) {
    switch (e) {
      case "compositionend":
        return sf(t);
      case "keypress":
        return t.which !== 32 ? null : (uf = !0, af);
      case "textInput":
        return e = t.data, e === af && uf ? null : e;
      default:
        return null;
    }
  }
  function Tg(e, t) {
    if (sa)
      return e === "compositionend" || !Ic && cf(e, t) ? (e = Wo(), ni = Vc = $n = null, sa = !1, e) : null;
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
        return lf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var _g = {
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
  function rf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!_g[e.type] : t === "textarea";
  }
  function of(e, t, n, l) {
    ia ? ca ? ca.push(l) : ca = [l] : ia = l, t = cc(t, "onChange"), 0 < t.length && (n = new ui(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var nu = null, lu = null;
  function Ag(e) {
    Fm(e, 0);
  }
  function ci(e) {
    var t = $a(e);
    if (Xo(t)) return e;
  }
  function ff(e, t) {
    if (e === "change") return t;
  }
  var df = !1;
  if (zn) {
    var Jc;
    if (zn) {
      var $c = "oninput" in document;
      if (!$c) {
        var mf = document.createElement("div");
        mf.setAttribute("oninput", "return;"), $c = typeof mf.oninput == "function";
      }
      Jc = $c;
    } else Jc = !1;
    df = Jc && (!document.documentMode || 9 < document.documentMode);
  }
  function vf() {
    nu && (nu.detachEvent("onpropertychange", hf), lu = nu = null);
  }
  function hf(e) {
    if (e.propertyName === "value" && ci(lu)) {
      var t = [];
      of(
        t,
        lu,
        e,
        kc(e)
      ), Fo(Ag, t);
    }
  }
  function xg(e, t, n) {
    e === "focusin" ? (vf(), nu = t, lu = n, nu.attachEvent("onpropertychange", hf)) : e === "focusout" && vf();
  }
  function Cg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ci(lu);
  }
  function Ng(e, t) {
    if (e === "click") return ci(t);
  }
  function Mg(e, t) {
    if (e === "input" || e === "change")
      return ci(t);
  }
  function Og(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Xt = typeof Object.is == "function" ? Object.is : Og;
  function au(e, t) {
    if (Xt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var a = n[l];
      if (!xt.call(t, a) || !Xt(e[a], t[a]))
        return !1;
    }
    return !0;
  }
  function Fc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function gf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function yf(e, t) {
    var n = gf(e);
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
      n = gf(n);
    }
  }
  function pf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? pf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function bf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Fc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Fc(e.document);
    }
    return t;
  }
  function Wc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Dg = zn && "documentMode" in document && 11 >= document.documentMode, ra = null, Pc = null, uu = null, es = !1;
  function Sf(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    es || ra == null || ra !== Fc(l) || (l = ra, "selectionStart" in l && Wc(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), uu && au(uu, l) || (uu = l, l = cc(Pc, "onSelect"), 0 < l.length && (t = new ui(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: l }), t.target = ra)));
  }
  function Rl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var oa = {
    animationend: Rl("Animation", "AnimationEnd"),
    animationiteration: Rl("Animation", "AnimationIteration"),
    animationstart: Rl("Animation", "AnimationStart"),
    transitionrun: Rl("Transition", "TransitionRun"),
    transitionstart: Rl("Transition", "TransitionStart"),
    transitioncancel: Rl("Transition", "TransitionCancel"),
    transitionend: Rl("Transition", "TransitionEnd")
  }, ts = {}, Ef = {};
  zn && (Ef = document.createElement("div").style, "AnimationEvent" in window || (delete oa.animationend.animation, delete oa.animationiteration.animation, delete oa.animationstart.animation), "TransitionEvent" in window || delete oa.transitionend.transition);
  function zl(e) {
    if (ts[e]) return ts[e];
    if (!oa[e]) return e;
    var t = oa[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Ef)
        return ts[e] = t[n];
    return e;
  }
  var Tf = zl("animationend"), _f = zl("animationiteration"), Af = zl("animationstart"), Rg = zl("transitionrun"), zg = zl("transitionstart"), Ug = zl("transitioncancel"), xf = zl("transitionend"), Cf = /* @__PURE__ */ new Map(), ns = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ns.push("scrollEnd");
  function rn(e, t) {
    Cf.set(e, t), Dl(t, [e]);
  }
  var wg = 0;
  function Un(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = mn.identifierPrefix;
    var n = wg++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Nf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Da;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var a = e[n[l]];
        if (a != null) {
          if (a === "none") return "none";
          t = t == null ? a : t + (" " + a);
        }
      }
    return t ?? e.default;
  }
  function wn(e, t) {
    return e = Nf(e), t = Nf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var si = typeof reportError == "function" ? reportError : function(e) {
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
  }, Wt = [], fa = 0, ls = 0;
  function ri() {
    for (var e = fa, t = ls = fa = 0; t < e; ) {
      var n = Wt[t];
      Wt[t++] = null;
      var l = Wt[t];
      Wt[t++] = null;
      var a = Wt[t];
      Wt[t++] = null;
      var u = Wt[t];
      if (Wt[t++] = null, l !== null && a !== null) {
        var r = l.pending;
        r === null ? a.next = a : (a.next = r.next, r.next = a), l.pending = a;
      }
      u !== 0 && Mf(n, a, u);
    }
  }
  function oi(e, t, n, l) {
    Wt[fa++] = e, Wt[fa++] = t, Wt[fa++] = n, Wt[fa++] = l, ls |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function as(e, t, n, l) {
    return oi(e, t, n, l), fi(e);
  }
  function Ul(e, t) {
    return oi(e, null, null, t), fi(e);
  }
  function Mf(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var a = !1, u = e.return; u !== null; )
      u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (a = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, a && t !== null && (a = 31 - Yt(n), e = u.hiddenUpdates, l = e[a], l === null ? e[a] = [t] : l.push(t), t.lane = n | 536870912), u) : null;
  }
  function fi(e) {
    if (50 < Nu)
      throw Nu = 0, ec = null, Error(s(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var da = {};
  function jg(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ht(e, t, n, l) {
    return new jg(e, t, n, l);
  }
  function us(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function jn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ht(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Of(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function di(e, t, n, l, a, u) {
    var r = 0;
    if (l = e, typeof l == "function") us(l) && (r = 1);
    else if (typeof l == "string")
      r = r0(
        e,
        n,
        _t.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case Ue:
          return e = Ht(31, n, t, a), e.elementType = Ue, e.lanes = u, e;
        case j:
          return wl(n.children, a, u, t);
        case U:
          r = 8, a |= 24;
          break;
        case Z:
          return e = Ht(12, n, t, a | 2), e.elementType = Z, e.lanes = u, e;
        case K:
          return e = Ht(13, n, t, a), e.elementType = K, e.lanes = u, e;
        case te:
          return e = Ht(19, n, t, a), e.elementType = te, e.lanes = u, e;
        case Te:
        case E:
          return e = a | 32, e = Ht(30, n, t, e), e.elementType = E, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case ge:
                r = 10;
                break e;
              case re:
                r = 9;
                break e;
              case L:
                r = 11;
                break e;
              case ve:
                r = 14;
                break e;
              case ee:
                r = 16, l = null;
                break e;
            }
          r = 29, n = Error(
            s(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Ht(r, n, t, a), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function wl(e, t, n, l) {
    return e = Ht(7, e, l, t), e.lanes = n, e;
  }
  function is(e, t, n) {
    return e = Ht(6, e, null, t), e.lanes = n, e;
  }
  function Df(e) {
    var t = Ht(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function cs(e, t, n) {
    return t = Ht(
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
  var Rf = /* @__PURE__ */ new WeakMap();
  function Pt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Rf.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: mt(t)
      }, Rf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: mt(t)
    };
  }
  var ma = [], va = 0, mi = null, iu = 0, en = [], tn = 0, Wn = null, pn = 1, bn = "";
  function Hn(e, t) {
    ma[va++] = iu, ma[va++] = mi, mi = e, iu = t;
  }
  function zf(e, t, n) {
    en[tn++] = pn, en[tn++] = bn, en[tn++] = Wn, Wn = e;
    var l = pn;
    e = bn;
    var a = 32 - Yt(l) - 1;
    l &= ~(1 << a), n += 1;
    var u = 32 - Yt(t) + a;
    if (30 < u) {
      var r = a - a % 5;
      u = (l & (1 << r) - 1).toString(32), l >>= r, a -= r, pn = 1 << 32 - Yt(t) + a | n << a | l, bn = u + e;
    } else
      pn = 1 << u | n << a | l, bn = e;
  }
  function vi(e) {
    e.return !== null && (Hn(e, 1), zf(e, 1, 0));
  }
  function ss(e) {
    for (; e === mi; )
      mi = ma[--va], ma[va] = null, iu = ma[--va], ma[va] = null;
    for (; e === Wn; )
      Wn = en[--tn], en[tn] = null, bn = en[--tn], en[tn] = null, pn = en[--tn], en[tn] = null;
  }
  function Uf(e, t) {
    en[tn++] = pn, en[tn++] = bn, en[tn++] = Wn, pn = t.id, bn = t.overflow, Wn = e;
  }
  var rt = null, Ze = null, xe = !1, Pn = null, nn = !1, rs = Error(s(519));
  function el(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw cu(Pt(t, e)), rs;
  }
  function wf(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[ht] = e, t[jt] = l, n) {
      case "dialog":
        Ne("cancel", t), Ne("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ne("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Ou.length; n++)
          Ne(Ou[n], t);
        break;
      case "source":
        Ne("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ne("error", t), Ne("load", t);
        break;
      case "details":
        Ne("toggle", t);
        break;
      case "input":
        Ne("invalid", t), Qo(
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
        Ne("invalid", t);
        break;
      case "textarea":
        Ne("invalid", t), Ko(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || tv(t.textContent, n) ? (l.popover != null && (Ne("beforetoggle", t), Ne("toggle", t)), l.onScroll != null && Ne("scroll", t), l.onScrollEnd != null && Ne("scrollend", t), l.onClick != null && (t.onclick = yn), t = !0) : t = !1, t || el(e, !0);
  }
  function hi(e) {
    for (rt = e.return; rt; )
      switch (rt.tag) {
        case 5:
        case 31:
        case 13:
          nn = !1;
          return;
        case 27:
        case 3:
          nn = !0;
          return;
        default:
          rt = rt.return;
      }
  }
  function ha(e) {
    if (e !== rt) return !1;
    if (!xe) return hi(e), xe = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || qr(e.type, e.memoizedProps)), n = !n), n && Ze && el(e), hi(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      Ze = Sv(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      Ze = Sv(e);
    } else
      t === 27 ? (t = Ze, gl(e.type) ? (e = Ir, Ir = null, Ze = e) : Ze = t) : Ze = rt ? an(e.stateNode.nextSibling) : null;
    return !0;
  }
  function jl() {
    Ze = rt = null, xe = !1;
  }
  function os() {
    var e = Pn;
    return e !== null && (qt === null ? qt = e : qt.push.apply(
      qt,
      e
    ), Pn = null), e;
  }
  function cu(e) {
    Pn === null ? Pn = [e] : Pn.push(e);
  }
  var fs = Tt(null), Hl = null, Bn = null;
  function tl(e, t, n) {
    Se(fs, t._currentValue), t._currentValue = n;
  }
  function Ln(e) {
    e._currentValue = fs.current, $e(fs);
  }
  function gi(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ds(e, t, n, l) {
    var a = e.child;
    for (a !== null && (a.return = e); a !== null; ) {
      var u = a.dependencies;
      if (u !== null) {
        var r = a.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var m = u;
          u = a;
          for (var b = 0; b < t.length; b++)
            if (m.context === t[b]) {
              u.lanes |= n, m = u.alternate, m !== null && (m.lanes |= n), gi(
                u.return,
                n,
                e
              ), l || (r = null);
              break e;
            }
          u = m.next;
        }
      } else if (a.tag === 18) {
        if (r = a.return, r === null) throw Error(s(341));
        r.lanes |= n, u = r.alternate, u !== null && (u.lanes |= n), gi(r, n, e), r = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, r = a.alternate, r !== null && (r.lanes |= n), gi(
          a.return,
          n,
          e
        ), r = a.child, r = r !== null ? r.sibling : null) : r = a.child;
      if (r !== null) r.return = a;
      else
        for (r = a; r !== null; ) {
          if (r === e) {
            r = null;
            break;
          }
          if (a = r.sibling, a !== null) {
            a.return = r.return, r = a;
            break;
          }
          r = r.return;
        }
      a = r;
    }
  }
  function Bl(e, t, n, l) {
    e = null;
    for (var a = t, u = !1; a !== null; ) {
      if (!u) {
        if ((a.flags & 524288) !== 0) u = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var r = a.alternate;
        if (r === null) throw Error(s(387));
        if (r = r.memoizedProps, r !== null) {
          var m = a.type;
          Xt(a.pendingProps.value, r.value) || (e !== null ? e.push(m) : e = [m]);
        }
      } else if (a === xl.current) {
        if (r = a.alternate, r === null) throw Error(s(387));
        r.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e !== null ? e.push(ka) : e = [ka]);
      }
      a = a.return;
    }
    return e !== null && ds(
      t,
      e,
      n,
      l
    ), t.flags |= 262144, e !== null;
  }
  function yi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Xt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ll(e) {
    Hl = e, Bn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function gt(e) {
    return jf(Hl, e);
  }
  function pi(e, t) {
    return Hl === null && Ll(e), jf(e, t);
  }
  function jf(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Bn === null) {
      if (e === null) throw Error(s(308));
      Bn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Bn = Bn.next = t;
    return n;
  }
  var Hg = typeof AbortController < "u" ? AbortController : function() {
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
  }, Bg = i.unstable_scheduleCallback, Lg = i.unstable_NormalPriority, nt = {
    $$typeof: ge,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ms() {
    return {
      controller: new Hg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function su(e) {
    e.refCount--, e.refCount === 0 && Bg(Lg, function() {
      e.controller.abort();
    });
  }
  function Hf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        n.indexOf(l) === -1 && n.push(l);
      }
    }
  }
  var ru = null;
  function qg(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var ou = null, vs = 0, ql = 0, ga = null;
  function kg(e, t) {
    if (ou === null) {
      var n = ou = [];
      vs = 0, ql = Dr(), ga = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return vs++, t.then(Bf, Bf), t;
  }
  function Bf() {
    if (--vs === 0 && (ru = null, ou !== null)) {
      ga !== null && (ga.status = "fulfilled");
      var e = ou;
      ou = null, ql = 0, ga = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Gg(e, t) {
    var n = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        n.push(a);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var a = 0; a < n.length; a++) (0, n[a])(t);
      },
      function(a) {
        for (l.status = "rejected", l.reason = a, a = 0; a < n.length; a++)
          (0, n[a])(void 0);
      }
    ), l;
  }
  var Lf = $.S;
  $.S = function(e, t) {
    if (Dm = vt(), typeof t == "object" && t !== null && typeof t.then == "function" && kg(e, t), ru !== null)
      for (var n = wa; n !== null; )
        Hf(n, ru), n = n.next;
    if (n = e.types, n !== null) {
      for (var l = wa; l !== null; )
        Hf(l, n), l = l.next;
      if (ql !== 0) {
        l = ru, l === null && (l = ru = []);
        for (var a = 0; a < n.length; a++) {
          var u = n[a];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Lf !== null && Lf(e, t);
  };
  var kl = Tt(null);
  function hs() {
    var e = kl.current;
    return e !== null ? e : Qe.pooledCache;
  }
  function bi(e, t) {
    t === null ? Se(kl, kl.current) : Se(kl, t.pool);
  }
  function qf() {
    var e = hs();
    return e === null ? null : { parent: nt._currentValue, pool: e };
  }
  var ya = Error(s(460)), gs = Error(s(474)), Si = Error(s(542)), Ei = { then: function() {
  } };
  function kf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Gf(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(yn, yn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Vf(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
      default:
        if (typeof t.status == "string") t.then(yn, yn);
        else {
          if (e = Qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(s(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var a = t;
                a.status = "fulfilled", a.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var a = t;
                a.status = "rejected", a.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Vf(e), e;
        }
        throw Yl = t, ya;
    }
  }
  function Gl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Yl = n, ya) : n;
    }
  }
  var Yl = null;
  function Yf() {
    if (Yl === null) throw Error(s(459));
    var e = Yl;
    return Yl = null, e;
  }
  function Vf(e) {
    if (e === ya || e === Si)
      throw Error(s(483));
  }
  var pa = null, fu = 0;
  function Ti(e) {
    var t = fu;
    return fu += 1, pa === null && (pa = []), Gf(pa, e, t);
  }
  function nl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function _i(e, t) {
    throw t.$$typeof === Q ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(
      s(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Xf(e) {
    function t(C, T) {
      if (e) {
        var M = C.deletions;
        M === null ? (C.deletions = [T], C.flags |= 16) : M.push(T);
      }
    }
    function n(C, T) {
      if (!e) return null;
      for (; T !== null; )
        t(C, T), T = T.sibling;
      return null;
    }
    function l(C) {
      for (var T = /* @__PURE__ */ new Map(); C !== null; )
        C.key === null ? T.set(C.index, C) : T.set(C.key, C), C = C.sibling;
      return T;
    }
    function a(C, T) {
      return C = jn(C, T), C.index = 0, C.sibling = null, C;
    }
    function u(C, T, M) {
      return C.index = M, e ? (M = C.alternate, M !== null ? (M = M.index, M < T ? (C.flags |= 2, T) : M) : (C.flags |= 134217730, T)) : (C.flags |= 1048576, T);
    }
    function r(C) {
      return e && C.alternate === null && (C.flags |= 134217730), C;
    }
    function m(C, T, M, H) {
      return T === null || T.tag !== 6 ? (T = is(M, C.mode, H), T.return = C, T) : (T = a(T, M), T.return = C, T);
    }
    function b(C, T, M, H) {
      var ae = M.type;
      return ae === j ? (C = D(
        C,
        T,
        M.props.children,
        H,
        M.key
      ), nl(C, M), C) : T !== null && (T.elementType === ae || typeof ae == "object" && ae !== null && ae.$$typeof === ee && Gl(ae) === T.type) ? (T = a(T, M.props), nl(T, M), T.return = C, T) : (T = di(
        M.type,
        M.key,
        M.props,
        null,
        C.mode,
        H
      ), nl(T, M), T.return = C, T);
    }
    function N(C, T, M, H) {
      return T === null || T.tag !== 4 || T.stateNode.containerInfo !== M.containerInfo || T.stateNode.implementation !== M.implementation ? (T = cs(M, C.mode, H), T.return = C, T) : (T = a(T, M.children || []), T.return = C, T);
    }
    function D(C, T, M, H, ae) {
      return T === null || T.tag !== 7 ? (T = wl(
        M,
        C.mode,
        H,
        ae
      ), T.return = C, T) : (T = a(T, M), T.return = C, T);
    }
    function B(C, T, M) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return T = is(
          "" + T,
          C.mode,
          M
        ), T.return = C, T;
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case be:
            return M = di(
              T.type,
              T.key,
              T.props,
              null,
              C.mode,
              M
            ), nl(M, T), M.return = C, M;
          case ue:
            return T = cs(
              T,
              C.mode,
              M
            ), T.return = C, T;
          case ee:
            return T = Gl(T), B(C, T, M);
        }
        if (fe(T) || ne(T))
          return T = wl(
            T,
            C.mode,
            M,
            null
          ), T.return = C, T;
        if (typeof T.then == "function")
          return B(C, Ti(T), M);
        if (T.$$typeof === ge)
          return B(
            C,
            pi(C, T),
            M
          );
        _i(C, T);
      }
      return null;
    }
    function _(C, T, M, H) {
      var ae = T !== null ? T.key : null;
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return ae !== null ? null : m(C, T, "" + M, H);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case be:
            return M.key === ae ? b(C, T, M, H) : null;
          case ue:
            return M.key === ae ? N(C, T, M, H) : null;
          case ee:
            return M = Gl(M), _(C, T, M, H);
        }
        if (fe(M) || ne(M))
          return ae !== null ? null : D(C, T, M, H, null);
        if (typeof M.then == "function")
          return _(
            C,
            T,
            Ti(M),
            H
          );
        if (M.$$typeof === ge)
          return _(
            C,
            T,
            pi(C, M),
            H
          );
        _i(C, M);
      }
      return null;
    }
    function O(C, T, M, H, ae) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return C = C.get(M) || null, m(T, C, "" + H, ae);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case be:
            return C = C.get(
              H.key === null ? M : H.key
            ) || null, b(T, C, H, ae);
          case ue:
            return C = C.get(
              H.key === null ? M : H.key
            ) || null, N(T, C, H, ae);
          case ee:
            return H = Gl(H), O(
              C,
              T,
              M,
              H,
              ae
            );
        }
        if (fe(H) || ne(H))
          return C = C.get(M) || null, D(T, C, H, ae, null);
        if (typeof H.then == "function")
          return O(
            C,
            T,
            M,
            Ti(H),
            ae
          );
        if (H.$$typeof === ge)
          return O(
            C,
            T,
            M,
            pi(T, H),
            ae
          );
        _i(T, H);
      }
      return null;
    }
    function W(C, T, M, H) {
      for (var ae = null, Oe = null, de = T, ye = T = 0, ut = null; de !== null && ye < M.length; ye++) {
        de.index > ye ? (ut = de, de = null) : ut = de.sibling;
        var Re = _(
          C,
          de,
          M[ye],
          H
        );
        if (Re === null) {
          de === null && (de = ut);
          break;
        }
        e && de && Re.alternate === null && t(C, de), T = u(Re, T, ye), Oe === null ? ae = Re : Oe.sibling = Re, Oe = Re, de = ut;
      }
      if (ye === M.length)
        return n(C, de), xe && Hn(C, ye), ae;
      if (de === null) {
        for (; ye < M.length; ye++)
          de = B(C, M[ye], H), de !== null && (T = u(
            de,
            T,
            ye
          ), Oe === null ? ae = de : Oe.sibling = de, Oe = de);
        return xe && Hn(C, ye), ae;
      }
      for (de = l(de); ye < M.length; ye++)
        ut = O(
          de,
          C,
          ye,
          M[ye],
          H
        ), ut !== null && (e && (Re = ut.alternate, Re !== null && de.delete(Re.key === null ? ye : Re.key)), T = u(
          ut,
          T,
          ye
        ), Oe === null ? ae = ut : Oe.sibling = ut, Oe = ut);
      return e && de.forEach(function(El) {
        return t(C, El);
      }), xe && Hn(C, ye), ae;
    }
    function ie(C, T, M, H) {
      if (M == null) throw Error(s(151));
      for (var ae = null, Oe = null, de = T, ye = T = 0, ut = null, Re = M.next(); de !== null && !Re.done; ye++, Re = M.next()) {
        de.index > ye ? (ut = de, de = null) : ut = de.sibling;
        var El = _(C, de, Re.value, H);
        if (El === null) {
          de === null && (de = ut);
          break;
        }
        e && de && El.alternate === null && t(C, de), T = u(El, T, ye), Oe === null ? ae = El : Oe.sibling = El, Oe = El, de = ut;
      }
      if (Re.done)
        return n(C, de), xe && Hn(C, ye), ae;
      if (de === null) {
        for (; !Re.done; ye++, Re = M.next())
          Re = B(C, Re.value, H), Re !== null && (T = u(Re, T, ye), Oe === null ? ae = Re : Oe.sibling = Re, Oe = Re);
        return xe && Hn(C, ye), ae;
      }
      for (de = l(de); !Re.done; ye++, Re = M.next())
        Re = O(de, C, ye, Re.value, H), Re !== null && (e && (ut = Re.alternate, ut !== null && de.delete(
          ut.key === null ? ye : ut.key
        )), T = u(Re, T, ye), Oe === null ? ae = Re : Oe.sibling = Re, Oe = Re);
      return e && de.forEach(function(E0) {
        return t(C, E0);
      }), xe && Hn(C, ye), ae;
    }
    function Ae(C, T, M, H) {
      if (typeof M == "object" && M !== null && M.type === j && M.key === null && M.props.ref === void 0 && (M = M.props.children), typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case be:
            e: {
              for (var ae = M.key; T !== null; ) {
                if (T.key === ae) {
                  if (ae = M.type, ae === j) {
                    if (T.tag === 7) {
                      n(
                        C,
                        T.sibling
                      ), H = a(
                        T,
                        M.props.children
                      ), nl(H, M), H.return = C, C = H;
                      break e;
                    }
                  } else if (T.elementType === ae || typeof ae == "object" && ae !== null && ae.$$typeof === ee && Gl(ae) === T.type) {
                    n(
                      C,
                      T.sibling
                    ), H = a(T, M.props), nl(H, M), H.return = C, C = H;
                    break e;
                  }
                  n(C, T);
                  break;
                } else t(C, T);
                T = T.sibling;
              }
              M.type === j ? (H = wl(
                M.props.children,
                C.mode,
                H,
                M.key
              ), nl(H, M), H.return = C, C = H) : (H = di(
                M.type,
                M.key,
                M.props,
                null,
                C.mode,
                H
              ), nl(H, M), H.return = C, C = H);
            }
            return r(C);
          case ue:
            e: {
              for (ae = M.key; T !== null; ) {
                if (T.key === ae)
                  if (T.tag === 4 && T.stateNode.containerInfo === M.containerInfo && T.stateNode.implementation === M.implementation) {
                    n(
                      C,
                      T.sibling
                    ), H = a(T, M.children || []), H.return = C, C = H;
                    break e;
                  } else {
                    n(C, T);
                    break;
                  }
                else t(C, T);
                T = T.sibling;
              }
              H = cs(M, C.mode, H), H.return = C, C = H;
            }
            return r(C);
          case ee:
            return M = Gl(M), Ae(
              C,
              T,
              M,
              H
            );
        }
        if (fe(M))
          return W(
            C,
            T,
            M,
            H
          );
        if (ne(M)) {
          if (ae = ne(M), typeof ae != "function") throw Error(s(150));
          return M = ae.call(M), ie(
            C,
            T,
            M,
            H
          );
        }
        if (typeof M.then == "function")
          return Ae(
            C,
            T,
            Ti(M),
            H
          );
        if (M.$$typeof === ge)
          return Ae(
            C,
            T,
            pi(C, M),
            H
          );
        _i(C, M);
      }
      return typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint" ? (M = "" + M, T !== null && T.tag === 6 ? (n(C, T.sibling), H = a(T, M), H.return = C, C = H) : (n(C, T), H = is(M, C.mode, H), H.return = C, C = H), r(C)) : n(C, T);
    }
    return function(C, T, M, H) {
      try {
        fu = 0;
        var ae = Ae(
          C,
          T,
          M,
          H
        );
        return pa = null, ae;
      } catch (de) {
        if (de === ya || de === Si) throw de;
        var Oe = Ht(29, de, null, C.mode);
        return Oe.lanes = H, Oe.return = C, Oe;
      } finally {
      }
    };
  }
  var Vl = Xf(!0), Qf = Xf(!1), ll = !1;
  function ys(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ps(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function al(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ul(e, t, n) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Be & 2) !== 0) {
      var a = l.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), l.pending = t, t = fi(e), Mf(e, null, n), t;
    }
    return oi(e, l, t, n), fi(e);
  }
  function du(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Ro(e, n);
    }
  }
  function bs(e, t) {
    var n = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var a = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var r = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? a = u = r : u = u.next = r, n = n.next;
        } while (n !== null);
        u === null ? a = u = t : u = u.next = t;
      } else a = u = t;
      n = {
        baseState: l.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Ss = !1;
  function mu() {
    if (Ss) {
      var e = ga;
      if (e !== null) throw e;
    }
  }
  function vu(e, t, n, l) {
    Ss = !1;
    var a = e.updateQueue;
    ll = !1;
    var u = a.firstBaseUpdate, r = a.lastBaseUpdate, m = a.shared.pending;
    if (m !== null) {
      a.shared.pending = null;
      var b = m, N = b.next;
      b.next = null, r === null ? u = N : r.next = N, r = b;
      var D = e.alternate;
      D !== null && (D = D.updateQueue, m = D.lastBaseUpdate, m !== r && (m === null ? D.firstBaseUpdate = N : m.next = N, D.lastBaseUpdate = b));
    }
    if (u !== null) {
      var B = a.baseState;
      r = 0, D = N = b = null, m = u;
      do {
        var _ = m.lane & -536870913, O = _ !== m.lane;
        if (O ? (Me & _) === _ : (l & _) === _) {
          _ !== 0 && _ === ql && (Ss = !0), D !== null && (D = D.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          e: {
            var W = e, ie = m;
            _ = t;
            var Ae = n;
            switch (ie.tag) {
              case 1:
                if (W = ie.payload, typeof W == "function") {
                  B = W.call(Ae, B, _);
                  break e;
                }
                B = W;
                break e;
              case 3:
                W.flags = W.flags & -65537 | 128;
              case 0:
                if (W = ie.payload, _ = typeof W == "function" ? W.call(Ae, B, _) : W, _ == null) break e;
                B = k({}, B, _);
                break e;
              case 2:
                ll = !0;
            }
          }
          _ = m.callback, _ !== null && (e.flags |= 64, O && (e.flags |= 8192), O = a.callbacks, O === null ? a.callbacks = [_] : O.push(_));
        } else
          O = {
            lane: _,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, D === null ? (N = D = O, b = B) : D = D.next = O, r |= _;
        if (m = m.next, m === null) {
          if (m = a.shared.pending, m === null)
            break;
          O = m, m = O.next, O.next = null, a.lastBaseUpdate = O, a.shared.pending = null;
        }
      } while (!0);
      D === null && (b = B), a.baseState = b, a.firstBaseUpdate = N, a.lastBaseUpdate = D, u === null && (a.shared.lanes = 0), dl |= r, e.lanes = r, e.memoizedState = B;
    }
  }
  function Zf(e, t) {
    if (typeof e != "function")
      throw Error(s(191, e));
    e.call(t);
  }
  function Kf(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Zf(n[e], t);
  }
  var il = Tt(null), Ai = Tt(0);
  function If(e, t) {
    e = Vn, Se(Ai, e), Se(il, t), Vn = e | t.baseLanes;
  }
  function Es() {
    Se(Ai, Vn), Se(il, il.current);
  }
  function Ts() {
    Vn = Ai.current, $e(il), $e(Ai);
  }
  var yt = Tt(null), Mt = null;
  function cl(e) {
    var t = e.alternate;
    Se(pt, pt.current & 1), Se(yt, e), Mt === null && (t === null || il.current !== null || t.memoizedState !== null) && (Mt = e);
  }
  function _s(e) {
    Se(pt, pt.current), Se(yt, e), Mt === null && (Mt = e);
  }
  function Jf(e) {
    e.tag === 22 ? (Se(pt, pt.current), Se(yt, e), Mt === null && (Mt = e)) : sl();
  }
  function sl() {
    Se(pt, pt.current), Se(yt, yt.current);
  }
  function Qt(e) {
    $e(yt), Mt === e && (Mt = null), $e(pt);
  }
  var pt = Tt(0);
  function hu(e, t) {
    Se(yt, yt.current), Se(pt, t);
  }
  function As(e) {
    $e(pt), $e(yt), Mt === e && (Mt = null);
  }
  function xi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Zr(n) || Kr(n)))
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
  var qn = 0, _e = null, Ve = null, lt = null, Ci = !1, ba = !1, Xl = !1, Ni = 0, gu = 0, Sa = null, Yg = 0;
  function We() {
    throw Error(s(321));
  }
  function xs(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Xt(e[n], t[n])) return !1;
    return !0;
  }
  function Cs(e, t, n, l, a, u) {
    return qn = u, _e = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, $.H = e === null || e.memoizedState === null ? zd : Ud, Xl = !1, u = n(l, a), Xl = !1, ba && (u = Ff(
      t,
      n,
      l,
      a
    )), $f(e), u;
  }
  function $f(e) {
    $.H = wi;
    var t = Ve !== null && Ve.next !== null;
    if (qn = 0, lt = Ve = _e = null, Ci = !1, gu = 0, Sa = null, t) throw Error(s(300));
    e === null || at || (e = e.dependencies, e !== null && yi(e) && (at = !0));
  }
  function Ff(e, t, n, l) {
    _e = e;
    var a = 0;
    do {
      if (ba && (Sa = null), gu = 0, ba = !1, 25 <= a) throw Error(s(301));
      if (a += 1, lt = Ve = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      $.H = $g, u = t(n, l);
    } while (ba);
    return u;
  }
  function Vg() {
    var e = $.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? yu(t) : t, e = e.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== e && (_e.flags |= 1024), t;
  }
  function Ns() {
    var e = Ni !== 0;
    return Ni = 0, e;
  }
  function Ms(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Os(e) {
    if (Ci) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ci = !1;
    }
    qn = 0, lt = Ve = _e = null, ba = !1, gu = Ni = 0, Sa = null;
  }
  function Dt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return lt === null ? _e.memoizedState = lt = e : lt = lt.next = e, lt;
  }
  function et() {
    if (Ve === null) {
      var e = _e.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ve.next;
    var t = lt === null ? _e.memoizedState : lt.next;
    if (t !== null)
      lt = t, Ve = e;
    else {
      if (e === null)
        throw _e.alternate === null ? Error(s(467)) : Error(s(310));
      Ve = e, e = {
        memoizedState: Ve.memoizedState,
        baseState: Ve.baseState,
        baseQueue: Ve.baseQueue,
        queue: Ve.queue,
        next: null
      }, lt === null ? _e.memoizedState = lt = e : lt = lt.next = e;
    }
    return lt;
  }
  function Mi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function yu(e) {
    var t = gu;
    return gu += 1, Sa === null && (Sa = []), e = Gf(Sa, e, t), t = _e, (lt === null ? t.memoizedState : lt.next) === null && (t = t.alternate, $.H = t === null || t.memoizedState === null ? zd : Ud), e;
  }
  function Oi(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return yu(e);
      if (e.$$typeof === q) return;
      if (e.$$typeof === ge) return gt(e);
    }
    throw Error(s(438, String(e)));
  }
  function Ds(e) {
    var t = null, n = _e.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var l = _e.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Mi(), _e.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = He;
    return t.index++, n;
  }
  function kn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Di(e) {
    var t = et();
    return Rs(t, Ve, e);
  }
  function Rs(e, t, n) {
    var l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = n;
    var a = e.baseQueue, u = l.pending;
    if (u !== null) {
      if (a !== null) {
        var r = a.next;
        a.next = u.next, u.next = r;
      }
      t.baseQueue = a = u, l.pending = null;
    }
    if (u = e.baseState, a === null) e.memoizedState = u;
    else {
      t = a.next;
      var m = r = null, b = null, N = t, D = !1;
      do {
        var B = N.lane & -536870913;
        if (B !== N.lane ? (Me & B) === B : (qn & B) === B) {
          var _ = N.revertLane;
          if (_ === 0)
            b !== null && (b = b.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), B === ql && (D = !0);
          else if ((qn & _) === _) {
            N = N.next, _ === ql && (D = !0);
            continue;
          } else
            B = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, b === null ? (m = b = B, r = u) : b = b.next = B, _e.lanes |= _, dl |= _;
          B = N.action, Xl && n(u, B), u = N.hasEagerState ? N.eagerState : n(u, B);
        } else
          _ = {
            lane: B,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, b === null ? (m = b = _, r = u) : b = b.next = _, _e.lanes |= B, dl |= B;
        N = N.next;
      } while (N !== null && N !== t);
      if (b === null ? r = u : b.next = m, !Xt(u, e.memoizedState) && (at = !0, D && (n = ga, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = r, e.baseQueue = b, l.lastRenderedState = u;
    }
    return a === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function zs(e) {
    var t = et(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, a = n.pending, u = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var r = a = a.next;
      do
        u = e(u, r.action), r = r.next;
      while (r !== a);
      Xt(u, t.memoizedState) || (at = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function Wf(e, t, n) {
    var l = _e, a = et(), u = xe;
    if (u) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = t();
    var r = !Xt(
      (Ve || a).memoizedState,
      n
    );
    if (r && (a.memoizedState = n, at = !0), a = a.queue, js(td.bind(null, l, a, e), [
      e
    ]), e = a.getSnapshot !== t || r || lt !== null && (lt.memoizedState.tag & 1) !== 0, Ea(
      e ? 9 : 8,
      { destroy: void 0 },
      ed.bind(null, l, a, n, t),
      null
    ), e) {
      if (l.flags |= 2048, Qe === null) throw Error(s(349));
      u || (qn & 127) !== 0 || Pf(l, t, n);
    }
    return n;
  }
  function Pf(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = _e.updateQueue, t === null ? (t = Mi(), _e.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function ed(e, t, n, l) {
    t.value = n, t.getSnapshot = l, nd(t) && ld(e);
  }
  function td(e, t, n) {
    return n(function() {
      nd(t) && ld(e);
    });
  }
  function nd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Xt(e, n);
    } catch {
      return !0;
    }
  }
  function ld(e) {
    var t = Ul(e, 2);
    t !== null && kt(t, e, 2);
  }
  function Us(e) {
    var t = Dt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Xl) {
        Jn(!0);
        try {
          n();
        } finally {
          Jn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: kn,
      lastRenderedState: e
    }, t;
  }
  function ad(e, t, n, l) {
    return e.baseState = n, Rs(
      e,
      Ve,
      typeof l == "function" ? l : kn
    );
  }
  function Xg(e, t, n, l, a) {
    if (Ui(e)) throw Error(s(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: a,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(r) {
          u.listeners.push(r);
        }
      };
      $.T !== null ? n(!0) : u.isTransition = !1, l(u), n = t.pending, n === null ? (u.next = t.pending = u, ud(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function ud(e, t) {
    var n = t.action, l = t.payload, a = e.state;
    if (t.isTransition) {
      var u = $.T, r = {};
      r.types = u !== null ? u.types : null, $.T = r;
      try {
        var m = n(a, l), b = $.S;
        b !== null && b(r, m), id(e, t, m);
      } catch (N) {
        ws(e, t, N);
      } finally {
        u !== null && r.types !== null && (u.types = r.types), $.T = u;
      }
    } else
      try {
        u = n(a, l), id(e, t, u);
      } catch (N) {
        ws(e, t, N);
      }
  }
  function id(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        cd(e, t, l);
      },
      function(l) {
        return ws(e, t, l);
      }
    ) : cd(e, t, n);
  }
  function cd(e, t, n) {
    t.status = "fulfilled", t.value = n, sd(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ud(e, n)));
  }
  function ws(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, sd(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function sd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function rd(e, t) {
    return t;
  }
  function od(e, t) {
    if (xe) {
      var n = Qe.formState;
      if (n !== null) {
        e: {
          var l = _e;
          if (xe) {
            if (Ze) {
              t: {
                for (var a = Ze, u = nn; a.nodeType !== 8; ) {
                  if (!u) {
                    a = null;
                    break t;
                  }
                  if (a = an(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break t;
                  }
                }
                u = a.data, a = u === "F!" || u === "F" ? a : null;
              }
              if (a) {
                Ze = an(
                  a.nextSibling
                ), l = a.data === "F!";
                break e;
              }
            }
            el(l);
          }
          l = !1;
        }
        l && (t = n[0]);
      }
    }
    return n = Dt(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: rd,
      lastRenderedState: t
    }, n.queue = l, n = Od.bind(
      null,
      _e,
      l
    ), l.dispatch = n, l = Us(!1), u = ks.bind(
      null,
      _e,
      !1,
      l.queue
    ), l = Dt(), a = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = a, n = Xg.bind(
      null,
      _e,
      a,
      u,
      n
    ), a.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function fd(e) {
    var t = et();
    return dd(t, Ve, e);
  }
  function dd(e, t, n) {
    if (t = Rs(
      e,
      t,
      rd
    )[0], e = Di(kn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = yu(t);
      } catch (r) {
        throw r === ya ? Si : r;
      }
    else l = t;
    t = et();
    var a = t.queue, u = a.dispatch;
    return n !== t.memoizedState && (_e.flags |= 2048, Ea(
      9,
      { destroy: void 0 },
      Qg.bind(null, a, n),
      null
    )), [l, u, e];
  }
  function Qg(e, t) {
    e.action = t;
  }
  function md(e) {
    var t = et(), n = Ve;
    if (n !== null)
      return dd(t, n, e);
    et(), t = t.memoizedState, n = et();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function Ea(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = _e.updateQueue, t === null && (t = Mi(), _e.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function vd() {
    return et().memoizedState;
  }
  function Ri(e, t, n, l) {
    var a = Dt();
    _e.flags |= e, a.memoizedState = Ea(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function zi(e, t, n, l) {
    var a = et();
    l = l === void 0 ? null : l;
    var u = a.memoizedState.inst;
    Ve !== null && l !== null && xs(l, Ve.memoizedState.deps) ? a.memoizedState = Ea(t, u, n, l) : (_e.flags |= e, a.memoizedState = Ea(
      1 | t,
      u,
      n,
      l
    ));
  }
  function hd(e, t) {
    Ri(8390656, 8, e, t);
  }
  function js(e, t) {
    zi(2048, 8, e, t);
  }
  function Zg(e) {
    _e.flags |= 4;
    var t = _e.updateQueue;
    if (t === null)
      t = Mi(), _e.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function gd(e) {
    var t = et().memoizedState;
    return Zg({ ref: t, nextImpl: e }), function() {
      if ((Be & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function yd(e, t) {
    return zi(4, 2, e, t);
  }
  function pd(e, t) {
    return zi(4, 4, e, t);
  }
  function bd(e, t) {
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
  function Sd(e, t, n) {
    n = n != null ? n.concat([e]) : null, zi(4, 4, bd.bind(null, t, e), n);
  }
  function Hs() {
  }
  function Ed(e, t) {
    var n = et();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && xs(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function Td(e, t) {
    var n = et();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && xs(t, l[1]))
      return l[0];
    if (l = e(), Xl) {
      Jn(!0);
      try {
        e();
      } finally {
        Jn(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function Bs(e, t, n) {
    return n === void 0 || (qn & 1073741824) !== 0 && (Me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = zm(), _e.lanes |= e, dl |= e, n);
  }
  function _d(e, t, n, l) {
    return Xt(n, t) ? n : il.current !== null ? (e = Bs(e, n, l), Xt(e, t) || (at = !0), e) : (qn & 106) === 0 || (qn & 1073741824) !== 0 && (Me & 261930) === 0 ? (at = !0, e.memoizedState = n) : (e = zm(), _e.lanes |= e, dl |= e, t);
  }
  function Ad(e, t, n, l, a) {
    var u = oe.p;
    oe.p = u !== 0 && 8 > u ? u : 8;
    var r = $.T, m = {};
    m.types = r !== null ? r.types : null, $.T = m, ks(e, !1, t, n);
    try {
      var b = a(), N = $.S;
      if (N !== null && N(m, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var D = Gg(
          b,
          l
        );
        pu(
          e,
          t,
          D,
          Jt(e)
        );
      } else
        pu(
          e,
          t,
          l,
          Jt(e)
        );
    } catch (B) {
      pu(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: B },
        Jt()
      );
    } finally {
      oe.p = u, r !== null && m.types !== null && (r.types = m.types), $.T = r;
    }
  }
  function Kg() {
  }
  function Ls(e, t, n, l) {
    if (e.tag !== 5) throw Error(s(476));
    var a = xd(e).queue;
    Ad(
      e,
      a,
      t,
      we,
      n === null ? Kg : function() {
        return Cd(e), n(l);
      }
    );
  }
  function xd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: we,
      baseState: we,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: kn,
        lastRenderedState: we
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
        lastRenderedReducer: kn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Cd(e) {
    var t = xd(e);
    t.next === null && (t = e.alternate.memoizedState), pu(
      e,
      t.next.queue,
      {},
      Jt()
    );
  }
  function qs() {
    return gt(ka);
  }
  function Nd() {
    return et().memoizedState;
  }
  function Md() {
    return et().memoizedState;
  }
  function Ig(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Jt();
          e = al(n);
          var l = ul(t, e, n);
          l !== null && (kt(l, t, n), du(l, t, n)), t = { cache: ms() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Jg(e, t, n) {
    var l = Jt();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ui(e) ? Dd(t, n) : (n = as(e, t, n, l), n !== null && (kt(n, e, l), Rd(n, t, l)));
  }
  function Od(e, t, n) {
    var l = Jt();
    pu(e, t, n, l);
  }
  function pu(e, t, n, l) {
    var a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ui(e)) Dd(t, a);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var r = t.lastRenderedState, m = u(r, n);
          if (a.hasEagerState = !0, a.eagerState = m, Xt(m, r))
            return oi(e, t, a, 0), Qe === null && ri(), !1;
        } catch {
        } finally {
        }
      if (n = as(e, t, a, l), n !== null)
        return kt(n, e, l), Rd(n, t, l), !0;
    }
    return !1;
  }
  function ks(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: Dr(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ui(e)) {
      if (t) throw Error(s(479));
    } else
      t = as(
        e,
        n,
        l,
        2
      ), t !== null && kt(t, e, 2);
  }
  function Ui(e) {
    var t = e.alternate;
    return e === _e || t !== null && t === _e;
  }
  function Dd(e, t) {
    ba = Ci = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Rd(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, Ro(e, n);
    }
  }
  var wi = {
    readContext: gt,
    use: Oi,
    useCallback: We,
    useContext: We,
    useEffect: We,
    useImperativeHandle: We,
    useLayoutEffect: We,
    useInsertionEffect: We,
    useMemo: We,
    useReducer: We,
    useRef: We,
    useState: We,
    useDebugValue: We,
    useDeferredValue: We,
    useTransition: We,
    useSyncExternalStore: We,
    useId: We,
    useHostTransitionStatus: We,
    useFormState: We,
    useActionState: We,
    useOptimistic: We,
    useMemoCache: We,
    useCacheRefresh: We,
    useEffectEvent: We
  }, zd = {
    readContext: gt,
    use: Oi,
    useCallback: function(e, t) {
      return Dt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: gt,
    useEffect: hd,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Ri(
        4194308,
        4,
        bd.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Ri(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ri(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Dt();
      t = t === void 0 ? null : t;
      var l = e();
      if (Xl) {
        Jn(!0);
        try {
          e();
        } finally {
          Jn(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = Dt();
      if (n !== void 0) {
        var a = n(t);
        if (Xl) {
          Jn(!0);
          try {
            n(t);
          } finally {
            Jn(!1);
          }
        }
      } else a = t;
      return l.memoizedState = l.baseState = a, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: a
      }, l.queue = e, e = e.dispatch = Jg.bind(
        null,
        _e,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Dt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Us(e);
      var t = e.queue, n = Od.bind(null, _e, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Hs,
    useDeferredValue: function(e, t) {
      var n = Dt();
      return Bs(n, e, t);
    },
    useTransition: function() {
      var e = Us(!1);
      return e = Ad.bind(
        null,
        _e,
        e.queue,
        !0,
        !1
      ), Dt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = _e, a = Dt();
      if (xe) {
        if (n === void 0)
          throw Error(s(407));
        n = n();
      } else {
        if (n = t(), Qe === null)
          throw Error(s(349));
        (Me & 127) !== 0 || Pf(l, t, n);
      }
      a.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return a.queue = u, hd(td.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, Ea(
        9,
        { destroy: void 0 },
        ed.bind(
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
      var e = Dt(), t = Qe.identifierPrefix;
      if (xe) {
        var n = bn, l = pn;
        n = (l & ~(1 << 32 - Yt(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ni++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Yg++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: qs,
    useFormState: od,
    useActionState: od,
    useOptimistic: function(e) {
      var t = Dt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = ks.bind(
        null,
        _e,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Ds,
    useCacheRefresh: function() {
      return Dt().memoizedState = Ig.bind(
        null,
        _e
      );
    },
    useEffectEvent: function(e) {
      var t = Dt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Be & 2) !== 0)
          throw Error(s(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Ud = {
    readContext: gt,
    use: Oi,
    useCallback: Ed,
    useContext: gt,
    useEffect: js,
    useImperativeHandle: Sd,
    useInsertionEffect: yd,
    useLayoutEffect: pd,
    useMemo: Td,
    useReducer: Di,
    useRef: vd,
    useState: function() {
      return Di(kn);
    },
    useDebugValue: Hs,
    useDeferredValue: function(e, t) {
      var n = et();
      return _d(
        n,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Di(kn)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : yu(e),
        t
      ];
    },
    useSyncExternalStore: Wf,
    useId: Nd,
    useHostTransitionStatus: qs,
    useFormState: fd,
    useActionState: fd,
    useOptimistic: function(e, t) {
      var n = et();
      return ad(n, Ve, e, t);
    },
    useMemoCache: Ds,
    useCacheRefresh: Md,
    useEffectEvent: gd
  }, $g = {
    readContext: gt,
    use: Oi,
    useCallback: Ed,
    useContext: gt,
    useEffect: js,
    useImperativeHandle: Sd,
    useInsertionEffect: yd,
    useLayoutEffect: pd,
    useMemo: Td,
    useReducer: zs,
    useRef: vd,
    useState: function() {
      return zs(kn);
    },
    useDebugValue: Hs,
    useDeferredValue: function(e, t) {
      var n = et();
      return Ve === null ? Bs(n, e, t) : _d(
        n,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = zs(kn)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : yu(e),
        t
      ];
    },
    useSyncExternalStore: Wf,
    useId: Nd,
    useHostTransitionStatus: qs,
    useFormState: md,
    useActionState: md,
    useOptimistic: function(e, t) {
      var n = et();
      return Ve !== null ? ad(n, Ve, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Ds,
    useCacheRefresh: Md,
    useEffectEvent: gd
  };
  function Gs(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : k({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ys = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = Jt(), a = al(l);
      a.payload = t, n != null && (a.callback = n), t = ul(e, a, l), t !== null && (kt(t, e, l), du(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = Jt(), a = al(l);
      a.tag = 1, a.payload = t, n != null && (a.callback = n), t = ul(e, a, l), t !== null && (kt(t, e, l), du(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Jt(), l = al(n);
      l.tag = 2, t != null && (l.callback = t), t = ul(e, l, n), t !== null && (kt(t, e, n), du(t, e, n));
    }
  };
  function wd(e, t, n, l, a, u, r) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, r) : t.prototype && t.prototype.isPureReactComponent ? !au(n, l) || !au(a, u) : !0;
  }
  function jd(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && Ys.enqueueReplaceState(t, t.state, null);
  }
  function Ql(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var l in t)
        l !== "ref" && (n[l] = t[l]);
    }
    if (e = e.defaultProps) {
      n === t && (n = k({}, n));
      for (var a in e)
        n[a] === void 0 && (n[a] = e[a]);
    }
    return n;
  }
  function Hd(e) {
    si(e);
  }
  function Bd(e) {
    console.error(e);
  }
  function Ld(e) {
    si(e);
  }
  function ji(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function qd(e, t, n) {
    try {
      var l = e.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Vs(e, t, n) {
    return n = al(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      ji(e, t);
    }, n;
  }
  function kd(e) {
    return e = al(e), e.tag = 3, e;
  }
  function Gd(e, t, n, l) {
    var a = n.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = l.value;
      e.payload = function() {
        return a(u);
      }, e.callback = function() {
        qd(t, n, l);
      };
    }
    var r = n.stateNode;
    r !== null && typeof r.componentDidCatch == "function" && (e.callback = function() {
      qd(t, n, l), typeof a != "function" && (ml === null ? ml = /* @__PURE__ */ new Set([this]) : ml.add(this));
      var m = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function Fg(e, t, n, l, a) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && Bl(
        t,
        n,
        a,
        !0
      ), n = yt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Mt === null ? nc() : n.alternate === null && Pe === 0 && (Pe = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, l === Ei ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Nr(e, l, a)), !1;
          case 22:
            return n.flags |= 65536, l === Ei ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), Nr(e, l, a)), !1;
        }
        throw Error(s(435, n.tag));
      }
      return Nr(e, l, a), nc(), !1;
    }
    if (xe)
      return t = yt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = a, l !== rs && (e = Error(s(422), { cause: l }), cu(Pt(e, n)))) : (l !== rs && (t = Error(s(423), {
        cause: l
      }), cu(
        Pt(t, n)
      )), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, l = Pt(l, n), a = Vs(
        e.stateNode,
        l,
        a
      ), bs(e, a), Pe !== 4 && (Pe = 2)), !1;
    var u = Error(s(520), { cause: l });
    if (u = Pt(u, n), Cu === null ? Cu = [u] : Cu.push(u), Pe !== 4 && (Pe = 2), t === null) return !0;
    l = Pt(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Vs(n.stateNode, l, e), bs(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ml === null || !ml.has(u))))
            return n.flags |= 65536, a &= -a, n.lanes |= a, a = kd(a), Gd(
              a,
              e,
              n,
              l
            ), bs(n, a), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Xs = Error(s(461)), at = !1;
  function ct(e, t, n, l) {
    t.child = e === null ? Qf(t, null, n, l) : Vl(
      t,
      e.child,
      n,
      l
    );
  }
  function Yd(e, t, n, l, a) {
    n = n.render;
    var u = t.ref;
    if ("ref" in l) {
      var r = {};
      for (var m in l)
        m !== "ref" && (r[m] = l[m]);
    } else r = l;
    return Ll(t), l = Cs(
      e,
      t,
      n,
      r,
      u,
      a
    ), m = Ns(), e !== null && !at ? (Ms(e, t, a), Gn(e, t, a)) : (xe && m && vi(t), t.flags |= 1, ct(e, t, l, a), t.child);
  }
  function Vd(e, t, n, l, a) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !us(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, Xd(
        e,
        t,
        u,
        l,
        a
      )) : (e = di(
        n.type,
        null,
        l,
        t,
        t.mode,
        a
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Ws(e, a)) {
      var r = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : au, n(r, l) && e.ref === t.ref)
        return Gn(e, t, a);
    }
    return t.flags |= 1, e = jn(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Xd(e, t, n, l, a) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (au(u, l) && e.ref === t.ref)
        if (at = !1, t.pendingProps = l = u, Ws(e, a))
          (e.flags & 131072) !== 0 && (at = !0);
        else
          return t.lanes = e.lanes, Gn(e, t, a);
    }
    return Qs(
      e,
      t,
      n,
      l,
      a
    );
  }
  function Qd(e, t, n, l) {
    var a = l.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, e !== null) {
          for (l = t.child = e.child, a = 0; l !== null; )
            a = a | l.lanes | l.childLanes, l = l.sibling;
          l = a & ~u;
        } else l = 0, t.child = null;
        return Zd(
          e,
          t,
          u,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && bi(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? If(t, u) : Es(), Jf(t);
      else
        return l = t.lanes = 536870912, Zd(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          l
        );
    } else
      u !== null ? (bi(t, u.cachePool), If(t, u), sl(), t.memoizedState = null) : (e !== null && bi(t, null), Es(), sl());
    return ct(e, t, a, n), t.child;
  }
  function bu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Zd(e, t, n, l, a) {
    var u = hs();
    return u = u === null ? null : { parent: nt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && bi(t, null), Es(), Jf(t), e !== null && Bl(e, t, l, !0), t.childLanes = a, null;
  }
  function Hi(e, t) {
    return t = Bi(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Kd(e, t, n) {
    return Vl(t, e.child, null, n), e = Hi(t, t.pendingProps), e.flags |= 2, Qt(t), t.memoizedState = null, e;
  }
  function Wg(e, t, n) {
    var l = t.pendingProps, a = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (xe) {
        if (l.mode === "hidden")
          return e = Hi(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, bu(null, e);
        if (_s(t), (e = Ze) ? (e = bv(
          e,
          nn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Wn !== null ? { id: pn, overflow: bn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Df(e), n.return = t, t.child = n, rt = t, Ze = null)) : e = null, e === null) throw el(t);
        return t.lanes = 536870912, null;
      }
      return Hi(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var r = u.dehydrated;
      if (_s(t), a)
        if (t.flags & 256)
          t.flags &= -257, t = Kd(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (at || Bl(e, t, n, !1), a = (n & e.childLanes) !== 0, at || a) {
        if (il.current === null) {
          if (l = Qe, l !== null && (r = zo(l, n), r !== 0 && r !== u.retryLane))
            throw u.retryLane = r, Ul(e, r), kt(l, e, r), Xs;
          nc();
        }
        t = Kd(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, Ze = an(r.nextSibling), rt = t, xe = !0, Pn = null, nn = !1, e !== null && Uf(t, e), t = Hi(t, l), t.flags |= 134221824;
      return t;
    }
    return e = jn(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ta(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(s(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Qs(e, t, n, l, a) {
    return Ll(t), n = Cs(
      e,
      t,
      n,
      l,
      void 0,
      a
    ), l = Ns(), e !== null && !at ? (Ms(e, t, a), Gn(e, t, a)) : (xe && l && vi(t), t.flags |= 1, ct(e, t, n, a), t.child);
  }
  function Id(e, t, n, l, a, u) {
    return Ll(t), t.updateQueue = null, n = Ff(
      t,
      l,
      n,
      a
    ), $f(e), l = Ns(), e !== null && !at ? (Ms(e, t, u), Gn(e, t, u)) : (xe && l && vi(t), t.flags |= 1, ct(e, t, n, u), t.child);
  }
  function Jd(e, t, n, l, a) {
    if (Ll(t), t.stateNode === null) {
      var u = da, r = n.contextType;
      typeof r == "object" && r !== null && (u = gt(r)), u = new n(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Ys, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, ys(t), r = n.contextType, u.context = typeof r == "object" && r !== null ? gt(r) : da, u.state = t.memoizedState, r = n.getDerivedStateFromProps, typeof r == "function" && (Gs(
        t,
        n,
        r,
        l
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (r = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), r !== u.state && Ys.enqueueReplaceState(u, u.state, null), vu(t, l, u, a), mu(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var m = t.memoizedProps, b = Ql(n, m);
      u.props = b;
      var N = u.context, D = n.contextType;
      r = da, typeof D == "object" && D !== null && (r = gt(D));
      var B = n.getDerivedStateFromProps;
      D = typeof B == "function" || typeof u.getSnapshotBeforeUpdate == "function", m = t.pendingProps !== m, D || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (m || N !== r) && jd(
        t,
        u,
        l,
        r
      ), ll = !1;
      var _ = t.memoizedState;
      u.state = _, vu(t, l, u, a), mu(), N = t.memoizedState, m || _ !== N || ll ? (typeof B == "function" && (Gs(
        t,
        n,
        B,
        l
      ), N = t.memoizedState), (b = ll || wd(
        t,
        n,
        b,
        l,
        _,
        N,
        r
      )) ? (D || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = N), u.props = l, u.state = N, u.context = r, l = b) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, ps(e, t), r = t.memoizedProps, D = Ql(n, r), u.props = D, B = t.pendingProps, _ = u.context, N = n.contextType, b = da, typeof N == "object" && N !== null && (b = gt(N)), m = n.getDerivedStateFromProps, (N = typeof m == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (r !== B || _ !== b) && jd(
        t,
        u,
        l,
        b
      ), ll = !1, _ = t.memoizedState, u.state = _, vu(t, l, u, a), mu();
      var O = t.memoizedState;
      r !== B || _ !== O || ll || e !== null && e.dependencies !== null && yi(e.dependencies) ? (typeof m == "function" && (Gs(
        t,
        n,
        m,
        l
      ), O = t.memoizedState), (D = ll || wd(
        t,
        n,
        D,
        l,
        _,
        O,
        b
      ) || e !== null && e.dependencies !== null && yi(e.dependencies)) ? (N || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, O, b), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        O,
        b
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || r === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || r === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = O), u.props = l, u.state = O, u.context = b, l = D) : (typeof u.componentDidUpdate != "function" || r === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || r === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, Ta(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = Vl(
      t,
      e.child,
      null,
      a
    ), t.child = Vl(
      t,
      null,
      n,
      a
    )) : ct(e, t, n, a), t.memoizedState = u.state, e = t.child) : e = Gn(
      e,
      t,
      a
    ), e;
  }
  function $d(e, t, n, l) {
    return jl(), t.flags |= 256, ct(e, t, n, l), t.child;
  }
  var Zs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ks(e) {
    return { baseLanes: e, cachePool: qf() };
  }
  function Is(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= It), e;
  }
  function Fd(e, t, n) {
    var l = t.pendingProps, a = !1, u = (t.flags & 128) !== 0, r;
    if ((r = u) || (r = e !== null && e.memoizedState === null ? !1 : (pt.current & 2) !== 0), r && (a = !0, t.flags &= -129), r = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (xe) {
        if (a ? cl(t) : sl(), (e = Ze) ? (e = bv(
          e,
          nn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Wn !== null ? { id: pn, overflow: bn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Df(e), n.return = t, t.child = n, rt = t, Ze = null)) : e = null, e === null) throw el(t);
        return Kr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, a ? (sl(), a = t.mode, u = Bi(
        { mode: "hidden", children: u },
        a
      ), l = wl(
        l,
        a,
        n,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = Ks(n), l.childLanes = Is(
        e,
        r,
        n
      ), t.memoizedState = Zs, bu(null, l)) : (cl(t), Js(t, u));
    }
    var m = e.memoizedState;
    if (m !== null) {
      var b = m.dehydrated;
      if (b !== null)
        return Pg(
          e,
          t,
          u,
          r,
          l,
          b,
          m,
          n
        );
    }
    return a ? (sl(), a = l.fallback, u = t.mode, m = e.child, b = m.sibling, l = jn(m, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = m.subtreeFlags & 1206910976, b !== null ? a = jn(b, a) : (a = wl(
      a,
      u,
      n,
      null
    ), a.flags |= 2), a.return = t, l.return = t, l.sibling = a, t.child = l, bu(null, l), l = t.child, a = e.child.memoizedState, a === null ? a = Ks(n) : (u = a.cachePool, u !== null ? (m = nt._currentValue, u = u.parent !== m ? { parent: m, pool: m } : u) : u = qf(), a = {
      baseLanes: a.baseLanes | n,
      cachePool: u
    }), l.memoizedState = a, l.childLanes = Is(
      e,
      r,
      n
    ), t.memoizedState = Zs, bu(e.child, l)) : (cl(t), n = e.child, e = n.sibling, n = jn(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (r = t.deletions, r === null ? (t.deletions = [e], t.flags |= 16) : r.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function Js(e, t) {
    return t = Bi(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Bi(e, t) {
    return e = Ht(22, e, null, t), e.lanes = 0, e;
  }
  function Li(e, t, n) {
    return Vl(t, e.child, null, n), e = Js(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Pg(e, t, n, l, a, u, r, m) {
    if (n)
      return t.flags & 256 ? (cl(t), t.flags &= -257, Li(
        e,
        t,
        m
      )) : t.memoizedState !== null ? (sl(), t.child = e.child, t.flags |= 128, null) : (sl(), u = a.fallback, r = t.mode, a = Bi(
        { mode: "visible", children: a.children },
        r
      ), u = wl(
        u,
        r,
        m,
        null
      ), u.flags |= 2, a.return = t, u.return = t, a.sibling = u, t.child = a, Vl(t, e.child, null, m), a = t.child, a.memoizedState = Ks(m), a.childLanes = Is(
        e,
        l,
        m
      ), t.memoizedState = Zs, bu(null, a));
    if (cl(t), Kr(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var b = l.dgst;
      return l = b, l !== "" && (a = Error(s(419)), a.stack = "", a.digest = l, cu({ value: a, source: null, stack: null })), Li(
        e,
        t,
        m
      );
    }
    if (at || Bl(e, t, m, !1), l = (m & e.childLanes) !== 0, at || l) {
      if (il.current !== null)
        return Li(
          e,
          t,
          m
        );
      if (l = Qe, l !== null && (a = zo(
        l,
        m
      ), a !== 0 && a !== r.retryLane))
        throw r.retryLane = a, Ul(e, a), kt(l, e, a), Xs;
      return Zr(u) || nc(), Li(
        e,
        t,
        m
      );
    }
    return Zr(u) ? (t.flags |= 192, t.child = e.child, null) : (e = r.treeContext, Ze = an(u.nextSibling), rt = t, xe = !0, Pn = null, nn = !1, e !== null && Uf(t, e), t = Js(
      t,
      a.children
    ), t.flags |= 134221824, t);
  }
  function Wd(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), gi(e.return, t, n);
  }
  function Pd(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && xi(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function qi(e, t, n, l, a, u) {
    var r = e.memoizedState;
    r === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: n,
      tailMode: a,
      treeForkCount: u
    } : (r.isBackwards = t, r.rendering = null, r.renderingStartTime = 0, r.last = l, r.tail = n, r.tailMode = a, r.treeForkCount = u);
  }
  function $s(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Fs(e, t, n) {
    var l = t.pendingProps, a = l.revealOrder, u = l.tail;
    l = l.children;
    var r = pt.current;
    if (t.flags & 128)
      return hu(t, r), null;
    var m = (r & 2) !== 0;
    if (m ? (r = r & 1 | 2, t.flags |= 128) : r &= 1, hu(t, r), a === "backwards" && e !== null ? ($s(e), ct(e, t, l, n), $s(e)) : ct(e, t, l, n), l = xe ? iu : 0, !m && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Wd(e, n, t);
        else if (e.tag === 19)
          Wd(e, n, t);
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
    switch (a) {
      case "backwards":
        n = Pd(t.child), n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null, $s(t)), qi(
          t,
          !0,
          a,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && xi(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        qi(
          t,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "together":
        qi(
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
        n = Pd(t.child), n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), qi(
          t,
          !1,
          a,
          n,
          u,
          l
        );
    }
    return t.child;
  }
  function em(e, t, n) {
    var l = t.pendingProps;
    return tl(t, t.type, l.value), ct(e, t, l.children, n), t.child;
  }
  function Gn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), dl |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Bl(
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
      for (e = t.child, n = jn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = jn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Ws(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && yi(e)));
  }
  function ey(e, t, n) {
    switch (t.tag) {
      case 3:
        Cl(t, t.stateNode.containerInfo), tl(t, nt, e.memoizedState.cache), jl();
        break;
      case 27:
      case 5:
        At(t);
        break;
      case 4:
        Cl(t, t.stateNode.containerInfo);
        break;
      case 10:
        tl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, _s(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return cl(t), t.flags |= 128, null;
          l = Bl(
            e,
            t,
            n,
            !1
          );
          var a = t.child.childLanes;
          return l || (n & a) !== 0 ? Fd(e, t, n) : (cl(t), e = Gn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        cl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Fs(
            e,
            t,
            n
          );
        if (a = (e.flags & 128) !== 0, l = (n & t.childLanes) !== 0, l || (Bl(
          e,
          t,
          n,
          !1
        ), l = (n & t.childLanes) !== 0), a) {
          if (l)
            return Fs(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), hu(t, pt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Qd(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        tl(t, nt, e.memoizedState.cache);
    }
    return Gn(e, t, n);
  }
  function tm(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        at = !0;
      else {
        if (!Ws(e, n) && (t.flags & 128) === 0)
          return at = !1, ey(
            e,
            t,
            n
          );
        at = (e.flags & 131072) !== 0;
      }
    else
      at = !1, xe && (t.flags & 1048576) !== 0 && zf(t, iu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = Gl(t.elementType), t.type = e, typeof e == "function")
            us(e) ? (l = Ql(e, l), t.tag = 1, t = Jd(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = Qs(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var a = e.$$typeof;
              if (a === L) {
                t.tag = 11, t = Yd(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (a === ve) {
                t.tag = 14, t = Vd(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (a === ge) {
                t.tag = 10, t.type = e, t = em(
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
        return Qs(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return l = t.type, a = Ql(
          l,
          t.pendingProps
        ), Jd(
          e,
          t,
          l,
          a,
          n
        );
      case 3:
        e: {
          if (Cl(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(s(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          a = u.element, ps(e, t), vu(t, l, null, n);
          var r = t.memoizedState;
          if (l = r.cache, tl(t, nt, l), l !== u.cache && ds(
            t,
            [nt],
            n,
            !0
          ), mu(), l = r.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: r.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = $d(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== a) {
              a = Pt(
                Error(s(424)),
                t
              ), cu(a), t = $d(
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
              for (Ze = an(e.firstChild), rt = t, xe = !0, Pn = null, nn = !0, n = Qf(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (jl(), l === a) {
              t = Gn(
                e,
                t,
                n
              );
              break e;
            }
            ct(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ta(e, t), e === null ? (n = Cv(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : xe || (t.stateNode = uv(
          t.type,
          t.pendingProps,
          sn.current,
          t
        )) : t.memoizedState = Cv(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return At(t), e === null && xe && (l = t.stateNode = Tv(
          t.type,
          t.pendingProps,
          sn.current
        ), rt = t, nn = !0, a = Ze, gl(t.type) ? (Ir = a, Ze = an(l.firstChild)) : Ze = a), ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), Ta(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && xe && ((a = l = Ze) && (l = Iy(
          l,
          t.type,
          t.pendingProps,
          nn
        ), l !== null ? (t.stateNode = l, rt = t, Ze = an(l.firstChild), nn = !1, a = !0) : a = !1), a || el(t)), At(t), a = t.type, u = t.pendingProps, r = e !== null ? e.memoizedProps : null, l = u.children, qr(a, u) ? l = null : r !== null && qr(a, r) && (t.flags |= 32), t.memoizedState !== null && (a = Cs(
          e,
          t,
          Vg,
          null,
          null,
          n
        ), ka._currentValue = a), Ta(e, t), ct(e, t, l, n), t.child;
      case 6:
        return e === null && xe && ((e = n = Ze) && (n = Jy(
          n,
          t.pendingProps,
          nn
        ), n !== null ? (t.stateNode = n, rt = t, Ze = null, e = !0) : e = !1), e || el(t)), null;
      case 13:
        return Fd(e, t, n);
      case 4:
        return Cl(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = Vl(
          t,
          null,
          l,
          n
        ) : ct(e, t, l, n), t.child;
      case 11:
        return Yd(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return l = t.pendingProps, Ta(e, t), ct(e, t, l, n), t.child;
      case 8:
        return ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return em(e, t, n);
      case 9:
        return a = t.type._context, l = t.pendingProps.children, Ll(t), a = gt(a), l = l(a), t.flags |= 1, ct(e, t, l, n), t.child;
      case 14:
        return Vd(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Xd(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Fs(e, t, n);
      case 31:
        return Wg(e, t, n);
      case 22:
        return Qd(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Ll(t), l = gt(nt), e === null ? (a = hs(), a === null && (a = Qe, u = ms(), a.pooledCache = u, u.refCount++, u !== null && (a.pooledCacheLanes |= n), a = u), t.memoizedState = { parent: l, cache: a }, ys(t), tl(t, nt, a)) : ((e.lanes & n) !== 0 && (ps(e, t), vu(t, null, null, n), mu()), a = e.memoizedState, u = t.memoizedState, a.parent !== l ? (a = { parent: l, cache: l }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), tl(t, nt, l)) : (l = u.cache, tl(t, nt, l), l !== a.cache && ds(
          t,
          [nt],
          n,
          !0
        ))), ct(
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : xe && vi(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : Ta(e, t), ct(e, t, l.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function Yn(e) {
    e.flags |= 4;
  }
  function Ps(e, t, n, l, a) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? Dv(t, l) : Dv(t, l) && (l.src !== n.src || l.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (a & 335544128) === a)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Hm()) e.flags |= 8192;
        else
          throw Yl = Ei, gs;
    } else e.flags &= -16777217;
  }
  function nm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Rv(t))
      if (Hm()) e.flags |= 8192;
      else
        throw Yl = Ei, gs;
  }
  function ki(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Oo() : 536870912, e.lanes |= t, Na |= t);
  }
  function Su(e, t) {
    if (!xe)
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
  function Ke(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, l = 0;
    if (t)
      for (var a = e.child; a !== null; )
        n |= a.lanes | a.childLanes, l |= a.subtreeFlags & 1206910976, l |= a.flags & 1206910976, a.return = e, a = a.sibling;
    else
      for (a = e.child; a !== null; )
        n |= a.lanes | a.childLanes, l |= a.subtreeFlags, l |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function ty(e, t, n) {
    var l = t.pendingProps;
    switch (ss(t), t.tag) {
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
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Ln(nt), On(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ha(t) ? Yn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, os())), Ke(t), null;
      case 26:
        var a = t.type, u = t.memoizedState;
        return e === null ? (Yn(t), u !== null ? (Ke(t), nm(t, u)) : (Ke(t), Ps(
          t,
          a,
          null,
          l,
          n
        ))) : u ? u !== e.memoizedState ? (Yn(t), Ke(t), nm(t, u)) : (Ke(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Yn(t), Ke(t), Ps(
          t,
          a,
          e,
          l,
          n
        )), null;
      case 27:
        if (In(t), n = sn.current, a = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Yn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          e = _t.current, ha(t) ? wf(t) : (e = Tv(a, l, n), t.stateNode = e, Yn(t));
        }
        return Ke(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (In(t), a = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Yn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = _t.current, ha(t))
            wf(t);
          else {
            var r = Ru(
              sn.current
            );
            switch (u) {
              case 1:
                u = r.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                u = r.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    u = r.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    u = r.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    u = r.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? r.createElement("select", {
                      is: l.is
                    }) : r.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? r.createElement(a, { is: l.is }) : r.createElement(a);
                }
            }
            u[ht] = t, u[jt] = l;
            e: for (r = t.child; r !== null; ) {
              if (r.tag === 5 || r.tag === 6)
                u.appendChild(r.stateNode);
              else if (r.tag !== 4 && r.tag !== 27 && r.child !== null) {
                r.child.return = r, r = r.child;
                continue;
              }
              if (r === t) break e;
              for (; r.sibling === null; ) {
                if (r.return === null || r.return === t)
                  break e;
                r = r.return;
              }
              r.sibling.return = r.return, r = r.sibling;
            }
            t.stateNode = u;
            e: switch (St(u, a, l), a) {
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
            l && Yn(t);
          }
        }
        return Ke(t), t.subtreeFlags &= -33554433, Ps(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && Yn(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(s(166));
          if (e = sn.current, ha(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, a = rt, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  l = a.memoizedProps;
              }
            e[ht] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || tv(e.nodeValue, n)), e || el(t, !0);
          } else
            e = Ru(e).createTextNode(
              l
            ), e[ht] = t, t.stateNode = e;
        }
        return Ke(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = ha(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[ht] = t;
            } else
              jl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), e = !1;
          } else
            n = os(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return Ke(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (a = ha(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!a) throw Error(s(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(s(317));
              a[ht] = t;
            } else
              jl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), a = !1;
          } else
            a = os(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
        }
        return Qt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, a = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (a = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== a && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), ki(t, t.updateQueue), Ke(t), null);
      case 4:
        return On(), e === null && wr(t.stateNode.containerInfo), t.flags |= 67108864, Ke(t), null;
      case 10:
        return Ln(t.type), Ke(t), null;
      case 19:
        if (As(t), l = t.memoizedState, l === null) return Ke(t), null;
        if (a = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (a) Su(l, !1);
          else {
            if (Pe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = xi(e), u !== null) {
                  for (t.flags |= 128, Su(l, !1), e = u.updateQueue, t.updateQueue = e, ki(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Of(n, e), n = n.sibling;
                  return hu(
                    t,
                    pt.current & 1 | 2
                  ), xe && Hn(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && vt() > Wi && (t.flags |= 128, a = !0, Su(l, !1), t.lanes = 4194304);
          }
        else {
          if (!a)
            if (e = xi(u), e !== null) {
              if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, ki(t, e), Su(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !xe)
                return Ke(t), null;
            } else
              2 * vt() - l.renderingStartTime > Wi && n !== 536870912 && (t.flags |= 128, a = !0, Su(l, !1), t.lanes = 4194304);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = vt(), e.sibling = null, u = pt.current, u = a ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !n || xe ? hu(t, u) : (n = u, Se(yt, t), Se(pt, n), Mt === null && (Mt = t)), xe && Hn(t, l.treeForkCount), e;
        }
        return Ke(t), null;
      case 22:
      case 23:
        return Qt(t), Ts(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ke(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ke(t), n = t.updateQueue, n !== null && ki(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && $e(kl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Ln(nt), Ke(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ke(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function ny(e, t) {
    switch (ss(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ln(nt), On(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return In(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Qt(t), t.alternate === null)
            throw Error(s(340));
          jl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          jl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return As(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return On(), null;
      case 10:
        return Ln(t.type), null;
      case 22:
      case 23:
        return Qt(t), Ts(), e !== null && $e(kl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Ln(nt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function lm(e, t) {
    switch (ss(t), t.tag) {
      case 3:
        Ln(nt), On();
        break;
      case 26:
      case 27:
      case 5:
        In(t);
        break;
      case 4:
        On();
        break;
      case 31:
        t.memoizedState !== null && Qt(t);
        break;
      case 13:
        Qt(t);
        break;
      case 19:
        As(t);
        break;
      case 10:
        Ln(t.type);
        break;
      case 22:
      case 23:
        Qt(t), Ts(), e !== null && $e(kl);
        break;
      case 24:
        Ln(nt);
    }
  }
  function Eu(e, t) {
    try {
      var n = t.updateQueue, l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var a = l.next;
        n = a;
        do {
          if ((n.tag & e) === e) {
            l = void 0;
            var u = n.create, r = n.inst;
            l = u(), r.destroy = l;
          }
          n = n.next;
        } while (n !== a);
      }
    } catch (m) {
      Ge(t, t.return, m);
    }
  }
  function rl(e, t, n) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var r = l.inst, m = r.destroy;
            if (m !== void 0) {
              r.destroy = void 0, a = t;
              var b = n, N = m;
              try {
                N();
              } catch (D) {
                Ge(
                  a,
                  b,
                  D
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (D) {
      Ge(t, t.return, D);
    }
  }
  function am(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Kf(t, n);
      } catch (l) {
        Ge(e, e.return, l);
      }
    }
  }
  function um(e, t, n) {
    n.props = Ql(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      Ge(e, t, l);
    }
  }
  function Sn(e, t) {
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
            var a = e.stateNode, u = Un(e.memoizedProps, a);
            (a.ref === null || a.ref.name !== u) && (a.ref = dv(u)), l = a.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var r = new $t(e);
              y(
                e.child,
                !1,
                Zy,
                r,
                void 0,
                void 0
              ), e.stateNode = r;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(l) : n.current = l;
      }
    } catch (m) {
      Ge(e, t, m);
    }
  }
  function bt(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (a) {
          Ge(e, t, a);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (a) {
          Ge(e, t, a);
        }
      else n.current = null;
  }
  function Gi(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        pv(
          e.stateNode,
          t[n]
        );
  }
  function im(e) {
    for (var t = e.return; t !== null && (tr(t) && pv(e.stateNode, t.stateNode), !er(t)); )
      t = t.return;
  }
  function Tu(e) {
    for (var t = e.return; t !== null && (tr(t) && Ky(e.stateNode, t.stateNode), !er(t)); )
      t = t.return;
  }
  function er(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function tr(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function nr(e) {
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
    } catch (a) {
      Ge(e, e.return, a);
    }
  }
  function lr(e, t, n) {
    try {
      var l = e.stateNode;
      My(l, e.type, n, t), l[jt] = t;
    } catch (a) {
      Ge(e, e.return, a);
    }
  }
  function cm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && gl(e.type) || e.tag === 4;
  }
  function ar(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || cm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && gl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ur(e, t, n, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      a = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(a, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(a), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = yn)), Gi(e, l), je = !0;
    else if (a !== 4 && (a === 27 && (Gi(e, l), l = null, gl(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (ur(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        ur(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function Yi(e, t, n, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      a = e.stateNode, t ? n.insertBefore(a, t) : n.appendChild(a), Gi(e, l), je = !0;
    else if (a !== 4 && (a === 27 && (Gi(e, l), l = null, gl(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Yi(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        Yi(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function sm(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, a = t.attributes; a.length; )
        t.removeAttributeNode(a[0]);
      St(t, l, n), t[ht] = e, t[jt] = n;
    } catch (u) {
      Ge(e, e.return, u);
    }
  }
  var Vi = !1, Zt = null;
  function rm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Vi = !0);
  }
  var En = null;
  function om() {
    var e = En;
    return En = null, e;
  }
  var Bt = 0;
  function _a(e, t, n, l, a) {
    return Bt = 0, fm(
      e.child,
      t,
      n,
      l,
      a
    );
  }
  function fm(e, t, n, l, a) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var r = e.stateNode;
        if (l !== null) {
          var m = Yr(r);
          l.push(m), m.view && (u = !0);
        } else
          u || Yr(r).view && (u = !0);
        Vi = !0, ov(
          r,
          Bt === 0 ? t : t + "_" + Bt,
          n
        ), Bt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && a || fm(
        e.child,
        t,
        n,
        l,
        a
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Tn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? fv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Tn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Xi(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Xi(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(s(544));
          var n = t.name;
          t = wn(t.default, t.share), t !== "none" && (_a(
            e,
            n,
            t,
            null,
            !1
          ) || Tn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function ir(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, l = e.memoizedProps, a = Un(l, n), u = wn(
        l.default,
        n.paired ? l.share : l.enter
      );
      u !== "none" ? _a(e, a, u, null, !1) ? (Xi(e), n.paired || t || Ra(e, l.onEnter)) : Tn(e.child, !1) : Xi(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ir(e, t), e = e.sibling;
    else Xi(e);
  }
  function cr(e) {
    if (Zt !== null && Zt.size !== 0) {
      var t = Zt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, l = n.name;
              if (l != null && l !== "auto") {
                var a = t.get(l);
                if (a !== void 0) {
                  var u = wn(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (_a(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, a.paired = u, u.paired = a, Ra(e, n.onShare)) : Tn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            cr(e);
          }
          e = e.sibling;
        }
    }
  }
  function sr(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Un(t, e.stateNode), l = Zt !== null ? Zt.get(n) : void 0, a = wn(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      a !== "none" && (_a(e, n, a, null, !1) ? l !== void 0 ? (a = e.stateNode, l.paired = a, a.paired = l, Zt.delete(n), Ra(e, t.onShare)) : Ra(e, t.onExit) : Tn(e.child, !1)), Zt !== null && cr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        sr(e), e = e.sibling;
    else
      Zt !== null && cr(e);
  }
  function dm(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Un(t, e.stateNode);
        t = wn(t.default, t.update), e.flags &= -5, t !== "none" && _a(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && dm(e);
      e = e.sibling;
    }
  }
  function rr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Tn(e.child, !1));
          }
          rr(e);
        }
        e = e.sibling;
      }
  }
  function Qi(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Tn(e.child, !1), rr(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Qi(e), e = e.sibling;
    else rr(e);
  }
  function mm(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Tn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && mm(e), e = e.sibling;
  }
  function or(e, t, n, l, a, u, r) {
    for (var m = !1; t !== null; ) {
      if (t.tag === 5) {
        var b = t.stateNode;
        if (u !== null && Bt < u.length) {
          var N = u[Bt], D = Yr(b);
          (N.view || D.view) && (m = !0);
          var B;
          if (B = (e.flags & 4) === 0)
            if (D.clip) B = !0;
            else {
              B = N.rect;
              var _ = D.rect;
              B = B.y !== _.y || B.x !== _.x || B.height !== _.height || B.width !== _.width;
            }
          B && (e.flags |= 4), D.abs ? D = !N.abs : (N = N.rect, D = D.rect, D = N.height !== D.height || N.width !== D.width), D && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && ov(
          b,
          Bt === 0 ? n : n + "_" + Bt,
          a
        ), m && (e.flags & 4) !== 0 || (En === null && (En = []), En.push(
          b,
          Bt === 0 ? l : l + "_" + Bt,
          t.memoizedProps
        )), Bt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && r ? e.flags |= t.flags & 32 : or(
        e,
        t.child,
        n,
        l,
        a,
        u,
        r
      ) && (m = !0));
      t = t.sibling;
    }
    return m;
  }
  function vm(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, l = e.stateNode, a = Un(n, l), u = wn(n.default, n.update), r;
        r = e.memoizedState, e.memoizedState = null, l = e;
        var m = e.child;
        Bt = 0, a = or(
          l,
          m,
          a,
          a,
          u,
          r,
          !1
        ), (e.flags & 4) !== 0 && a && Ra(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && vm(e);
      e = e.sibling;
    }
  }
  var ot = !1, Le = !1, _n = !1, fr = !1, hm = typeof WeakSet == "function" ? WeakSet : Set, ft = null, An = !1, _u = !1, Zi = !1, dr = !1;
  function ly(e, t, n) {
    if (e = e.containerInfo, Br = Ga, e = bf(e), Wc(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var u = a.anchorOffset, r = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, r.nodeType;
            } catch {
              l = null;
              break e;
            }
            var m = 0, b = -1, N = -1, D = 0, B = 0, _ = e, O = null;
            t: for (; ; ) {
              for (var W; _ !== l || u !== 0 && _.nodeType !== 3 || (b = m + u), _ !== r || a !== 0 && _.nodeType !== 3 || (N = m + a), _.nodeType === 3 && (m += _.nodeValue.length), (W = _.firstChild) !== null; )
                O = _, _ = W;
              for (; ; ) {
                if (_ === e) break t;
                if (O === l && ++D === u && (b = m), O === r && ++B === a && (N = m), (W = _.nextSibling) !== null) break;
                _ = O, O = _.parentNode;
              }
              _ = W;
            }
            l = b === -1 || N === -1 ? null : { start: b, end: N };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Lr = { focusedElem: e, selectionRange: l }, Ga = !1, n = (n & 335544064) === n, ft = t, t = n ? 9270 : 1024; ft !== null; ) {
      if (e = ft, n && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          n && sr(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && rm(e), Ki(n);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && n && sr(l), Ki(n);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            n && rm(e), Ki(n);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, ft = l) : (n && dm(e), Ki(n));
      }
    }
    Zt = null;
  }
  function Ki(e) {
    for (; ft !== null; ) {
      var t = ft, n = e, l = t.alternate, a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && l !== null) {
            n = void 0, a = l.memoizedProps, l = l.memoizedState;
            var u = t.stateNode;
            try {
              var r = Ql(
                t.type,
                a
              );
              n = u.getSnapshotBeforeUpdate(
                r,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (m) {
              Ge(t, t.return, m);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, n = l.nodeType, n === 9)
              Qr(l);
            else if (n === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Qr(l);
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
          n && l !== null && (n = Un(
            l.memoizedProps,
            l.stateNode
          ), a = t.memoizedProps, a = wn(a.default, a.update), a !== "none" && _a(
            l,
            n,
            a,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(s(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, ft = l;
        break;
      }
      ft = t.return;
    }
  }
  function gm(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        xn(e, n), l & 4 && Eu(5, n);
        break;
      case 1:
        if (xn(e, n), l & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (r) {
              Ge(n, n.return, r);
            }
          else {
            var a = Ql(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                a,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (r) {
              Ge(
                n,
                n.return,
                r
              );
            }
          }
        l & 64 && am(n), l & 512 && Sn(n, n.return);
        break;
      case 3:
        if (xn(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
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
            Kf(e, t);
          } catch (r) {
            Ge(n, n.return, r);
          }
        }
        break;
      case 27:
        t === null && l & 4 && sm(n);
      case 26:
      case 5:
        xn(e, n), t === null && l & 4 && nr(n), l & 512 && Sn(n, n.return);
        break;
      case 12:
        xn(e, n);
        break;
      case 31:
        xn(e, n), l & 4 && Sm(e, n);
        break;
      case 13:
        xn(e, n), l & 4 && Em(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = hy.bind(
          null,
          n
        ), $y(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || ot, !l) {
          var u = t !== null && t.memoizedState !== null || Le;
          t = ot, a = Le, ot = l, (Le = u) && !a ? (l = 2, (n.subtreeFlags & 8772) !== 0 && (l |= 1), dn(
            e,
            n,
            l
          )) : xn(e, n), ot = t, Le = a;
        }
        break;
      case 30:
        xn(e, n), l & 512 && Sn(n, n.return);
        break;
      case 7:
        l & 512 && Sn(n, n.return);
      default:
        xn(e, n);
    }
  }
  function mr(e, t) {
    for (e = e.child; e !== null; )
      ym(e, t), e = e.sibling;
  }
  function ym(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var l = n.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var a = e.stateNode, u = e.memoizedProps.style, r = u != null && u.hasOwnProperty("display") ? u.display : null;
            a.style.display = r == null || typeof r == "boolean" ? "" : ("" + r).trim();
          }
        } catch (b) {
          Ge(e, e.return, b);
        }
        vr(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (b) {
          Ge(e, e.return, b);
        }
        break;
      case 18:
        try {
          var m = e.stateNode;
          t ? rv(m, !0) : rv(e.stateNode, !1);
        } catch (b) {
          Ge(e, e.return, b);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && mr(e, t);
        break;
      default:
        mr(e, t);
    }
  }
  function vr(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, l = t;
          switch (n.tag) {
            case 4:
              ym(n, l);
              break e;
            case 22:
              n.memoizedState === null && vr(n, l);
              break e;
            default:
              vr(n, l);
          }
        }
        e = e.sibling;
      }
  }
  function pm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, pm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Wu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Je = null, Lt = !1;
  function on(e, t, n) {
    for (n = n.child; n !== null; )
      bm(e, t, n), n = n.sibling;
  }
  function bm(e, t, n) {
    if (it && typeof it.onCommitFiberUnmount == "function")
      try {
        it.onCommitFiberUnmount(Nt, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Le || bt(n, t), on(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Le && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Le || bt(n, t), Tu(n);
        var l = Je, a = Lt;
        gl(n.type) && (Je = n.stateNode, Lt = !1), on(
          e,
          t,
          n
        ), _v(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Je = l, Lt = a;
        break;
      case 5:
        Le || bt(n, t), Tu(n);
      case 6:
        if (n.tag === 6 && Tu(n), l = Je, a = Lt, Je = null, on(
          e,
          t,
          n
        ), Je = l, Lt = a, Je !== null)
          if (Lt)
            try {
              (Je.nodeType === 9 ? Je.body : Je.nodeName === "HTML" ? Je.ownerDocument.body : Je).removeChild(n.stateNode), je = !0;
            } catch (u) {
              Ge(
                n,
                t,
                u
              );
            }
          else
            try {
              Je.removeChild(n.stateNode), je = !0;
            } catch (u) {
              Ge(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        Je !== null && (Lt ? (e = Je, sv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Ya(e)) : sv(Je, n.stateNode));
        break;
      case 4:
        l = Je, a = Lt, Je = n.stateNode.containerInfo, Lt = !0, on(
          e,
          t,
          n
        ), Je = l, Lt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        rl(2, n, t), Le || rl(4, n, t), on(
          e,
          t,
          n
        );
        break;
      case 1:
        Le || (bt(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && um(
          n,
          t,
          l
        )), on(
          e,
          t,
          n
        );
        break;
      case 21:
        on(
          e,
          t,
          n
        );
        break;
      case 22:
        Le = (l = Le) || n.memoizedState !== null, on(
          e,
          t,
          n
        ), Le = l;
        break;
      case 30:
        bt(n, t), on(
          e,
          t,
          n
        );
        break;
      case 7:
        Le || bt(n, t), on(
          e,
          t,
          n
        );
        break;
      default:
        on(
          e,
          t,
          n
        );
    }
  }
  function Sm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ya(e);
      } catch (n) {
        Ge(t, t.return, n);
      }
    }
  }
  function Em(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ya(e);
      } catch (n) {
        Ge(t, t.return, n);
      }
  }
  function ay(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new hm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new hm()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function Ii(e, t) {
    var n = ay(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var a = gy.bind(null, e, l);
        l.then(a, a);
      }
    });
  }
  function Rt(e, t, n) {
    var l = t.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var u = l[a], r = e, m = t, b = m;
        e: for (; b !== null; ) {
          switch (b.tag) {
            case 27:
              if (gl(b.type)) {
                Je = b.stateNode, Lt = !1;
                break e;
              }
              break;
            case 5:
              Je = b.stateNode, Lt = !1;
              break e;
            case 3:
            case 4:
              Je = b.stateNode.containerInfo, Lt = !0;
              break e;
          }
          b = b.return;
        }
        if (Je === null) throw Error(s(160));
        bm(r, m, u), Je = null, Lt = !1, r = u.alternate, r !== null && (r.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Tm(t, e, n), t = t.sibling;
  }
  var fn = null;
  function Tm(e, t, n) {
    var l = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var r = l[u];
            r.ref.impl = r.nextImpl;
          }
        Rt(t, e, n), zt(e), a & 4 && (rl(3, e, e.return), Eu(3, e), rl(5, e, e.return));
        break;
      case 1:
        Rt(t, e, n), zt(e), a & 512 && (Le || l === null || bt(l, l.return)), a & 64 && ot && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = fn, Rt(t, e, n), zt(e), a & 512 && (Le || l === null || bt(l, l.return)), a & 4)
          if (a = l !== null ? l.memoizedState : null, n = e.memoizedState, l === null)
            if (n === null)
              if (e.stateNode === null)
                if (ot)
                  e.stateNode = uv(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, a = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        l = a.getElementsByTagName("title")[0], (!l || l[Ja] || l[ht] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = a.createElement(t), a.head.insertBefore(
                          l,
                          a.querySelector("head > title")
                        )), St(l, t, n), l[ht] = e, st(l), t = l;
                        break e;
                      case "link":
                        if (u = Ov(
                          "link",
                          "href",
                          a
                        ).get(t + (n.href || ""))) {
                          for (r = 0; r < u.length; r++)
                            if (l = u[r], l.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && l.getAttribute("rel") === (n.rel == null ? null : n.rel) && l.getAttribute("title") === (n.title == null ? null : n.title) && l.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(r, 1);
                              break t;
                            }
                        }
                        l = a.createElement(t), St(l, t, n), a.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = Ov(
                          "meta",
                          "content",
                          a
                        ).get(t + (n.content || ""))) {
                          for (r = 0; r < u.length; r++)
                            if (l = u[r], l.getAttribute("content") === (n.content == null ? null : "" + n.content) && l.getAttribute("name") === (n.name == null ? null : n.name) && l.getAttribute("property") === (n.property == null ? null : n.property) && l.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && l.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(r, 1);
                              break t;
                            }
                        }
                        l = a.createElement(t), St(l, t, n), a.head.appendChild(l);
                        break;
                      default:
                        throw Error(s(468, t));
                    }
                    l[ht] = e, st(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                ot || Wr(u, e.type, e.stateNode);
            else
              e.stateNode = Mv(
                u,
                n,
                e.memoizedProps
              );
          else
            a !== n ? (a === null ? (t = l.stateNode, t === null || Le || t.parentNode.removeChild(t)) : a.count--, n === null ? ot || Wr(u, e.type, e.stateNode) : Mv(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && lr(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Rt(t, e, n), zt(e), a & 512 && (Le || l === null || bt(l, l.return)), l !== null && a & 4 && lr(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = _n, _n = !1, Rt(t, e, n), _n = u, zt(e), a & 512 && (Le || l === null || bt(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ua(t, ""), je = !0;
          } catch (D) {
            Ge(e, e.return, D);
          }
        }
        a & 4 && e.stateNode != null && (t = e.memoizedProps, lr(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), a & 1024 && (fr = !0);
        break;
      case 6:
        if (Rt(t, e, n), zt(e), a & 4) {
          if (e.stateNode === null)
            throw Error(s(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, je = !0;
          } catch (D) {
            Ge(e, e.return, D);
          }
        }
        break;
      case 3:
        if (je = !1, rc = null, u = fn, fn = zu(t.containerInfo), Rt(t, e, n), fn = u, zt(e), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Ya(t.containerInfo);
          } catch (D) {
            Ge(e, e.return, D);
          }
        fr && (fr = !1, _m(e)), je = !1;
        break;
      case 4:
        a = _n, _n = ot, l = Yo(), u = fn, fn = zu(
          e.stateNode.containerInfo
        ), Rt(t, e, n), zt(e), fn = u, je && _u && (Zi = !0), je = l, _n = a;
        break;
      case 12:
        Rt(t, e, n), zt(e);
        break;
      case 31:
        Rt(t, e, n), zt(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ii(e, t)));
        break;
      case 13:
        Rt(t, e, n), zt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Fi = vt()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ii(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, r = l !== null && l.memoizedState !== null;
        var m = ot, b = Le, N = _n;
        ot = m || u, _n = N || u, Le = b || r, Rt(t, e, n), Le = b, _n = N, ot = m, zt(e), a & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || r || ot || Le || (t = r || Le, n = ot, l = Le, ot = u || ot, Le = t, ol(e, 2), ot = n, Le = l), !u && _n || mr(e, u)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Ii(e, n))));
        break;
      case 19:
        Rt(t, e, n), zt(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ii(e, t)));
        break;
      case 30:
        a & 512 && (Le || l === null || bt(l, l.return)), a = Yo(), u = _u, r = (n & 335544064) === n, m = e.memoizedProps, _u = r && wn(
          m.default,
          m.update
        ) !== "none", Rt(t, e, n), zt(e), r && l !== null && je && (e.flags |= 4), _u = u, je = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (Le || l === null || bt(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Rt(t, e, n), zt(e);
    }
  }
  function zt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, l = e.return; l !== null; ) {
          if (cm(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var a = e.return; a !== null; ) {
          if (tr(a)) {
            var u = a.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (er(a)) break;
          a = a.return;
        }
        var r = l;
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var m = n.stateNode, b = ar(e);
            Yi(
              e,
              b,
              m,
              r
            );
            break;
          case 5:
            var N = n.stateNode;
            n.flags & 32 && (ua(N, ""), n.flags &= -33);
            var D = ar(e);
            Yi(
              e,
              D,
              N,
              r
            );
            break;
          case 3:
          case 4:
            var B = n.stateNode.containerInfo, _ = ar(e);
            ur(
              e,
              _,
              B,
              r
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (O) {
        Ge(e, e.return, O);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function _m(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        _m(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ga = !0, t.reset(), Ga = !1), e = e.sibling;
      }
  }
  function Aa(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Am(t, e), t = t.sibling;
    else vm(t);
  }
  function Am(e, t) {
    var n = e.alternate;
    if (n === null) ir(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (dr = An = !1, om(), Aa(t, e), !An && !Zi) {
            if (e = En, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                n = e[l];
                var a = e[l + 1];
                fv(n, e[l + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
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
            )), dr = !0;
          }
          En = null;
          break;
        case 5:
          Aa(t, e);
          break;
        case 4:
          l = An, An = !1, Aa(t, e), An && (Zi = !0), An = l;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? ir(e, !1) : Aa(t, e));
          break;
        case 30:
          l = An, a = om(), An = !1, Aa(t, e), An && (e.flags |= 4);
          var u = e.memoizedProps, r = e.stateNode;
          t = Un(u, r), r = Un(n.memoizedProps, r);
          var m = wn(u.default, u.update);
          m === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, Bt = 0, t = or(
            e,
            n,
            t,
            r,
            m,
            u,
            !0
          ), Bt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ra(
            e,
            e.memoizedProps.onUpdate
          ), En = a) : a !== null && (a.push.apply(a, En), En = a), An = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          Aa(t, e);
      }
  }
  function xn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        gm(e, t.alternate, t), t = t.sibling;
  }
  function ol(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, l = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          rl(4, n, n.return), ol(
            n,
            l
          );
          break;
        case 1:
          bt(n, n.return);
          var a = n.stateNode;
          typeof a.componentWillUnmount == "function" && um(
            n,
            n.return,
            a
          ), ol(
            n,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && _v(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          bt(n, n.return), n.tag !== 5 && n.tag !== 27 || Tu(n), ol(
            n,
            l
          );
          break;
        case 6:
          Tu(n);
          break;
        case 26:
          bt(n, n.return), a = n.stateNode, n.memoizedState !== null || a === null || Le || a.parentNode.removeChild(a), ol(
            n,
            l
          );
          break;
        case 22:
          n.memoizedState === null && ol(
            n,
            l
          );
          break;
        case 30:
          bt(n, n.return), ol(
            n,
            l
          );
          break;
        case 7:
          bt(n, n.return);
        default:
          ol(
            n,
            l
          );
      }
      e = e.sibling;
    }
  }
  function dn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var l = t.alternate, a = e, u = t, r = u.flags, m = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          dn(
            a,
            u,
            n
          ), Eu(4, u);
          break;
        case 1:
          if (dn(
            a,
            u,
            n
          ), l = u, a = l.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (D) {
              Ge(l, l.return, D);
            }
          if (l = u, a = l.updateQueue, a !== null) {
            var b = l.stateNode;
            try {
              var N = a.shared.hiddenCallbacks;
              if (N !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < N.length; a++)
                  Zf(N[a], b);
            } catch (D) {
              Ge(l, l.return, D);
            }
          }
          m && r & 64 && am(u), Sn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && sm(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || im(u), dn(
            a,
            u,
            n
          ), m && l === null && r & 4 && nr(u), Sn(u, u.return);
          break;
        case 6:
          im(u);
          break;
        case 26:
          b = u.stateNode, u.memoizedState !== null || b === null || ot || Wr(
            zu(b.ownerDocument),
            u.type,
            b
          ), dn(
            a,
            u,
            n
          ), m && l === null && r & 4 && nr(u), Sn(u, u.return);
          break;
        case 12:
          dn(
            a,
            u,
            n
          );
          break;
        case 31:
          dn(
            a,
            u,
            n
          ), m && r & 4 && Sm(a, u);
          break;
        case 13:
          dn(
            a,
            u,
            n
          ), m && r & 4 && Em(a, u);
          break;
        case 22:
          u.memoizedState === null && dn(
            a,
            u,
            n
          ), Sn(u, u.return);
          break;
        case 30:
          dn(
            a,
            u,
            n
          ), Sn(u, u.return);
          break;
        case 7:
          Sn(u, u.return);
        default:
          dn(
            a,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function hr(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && su(n));
  }
  function gr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && su(e));
  }
  function ln(e, t, n, l) {
    var a = (n & 335544064) === n;
    if (t.subtreeFlags & (a ? 10262 : 10256))
      for (t = t.child; t !== null; )
        xm(
          e,
          t,
          n,
          l
        ), t = t.sibling;
    else a && mm(t);
  }
  function xm(e, t, n, l) {
    var a = (n & 335544064) === n;
    a && t.alternate === null && t.return !== null && t.return.alternate !== null && Qi(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ln(
          e,
          t,
          n,
          l
        ), u & 2048 && Eu(9, t);
        break;
      case 1:
        ln(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        ln(
          e,
          t,
          n,
          l
        ), a && dr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && su(u)));
        break;
      case 12:
        if (u & 2048) {
          ln(
            e,
            t,
            n,
            l
          ), u = t.stateNode;
          try {
            var r = t.memoizedProps, m = r.id, b = r.onPostCommit;
            typeof b == "function" && b(
              m,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (N) {
            Ge(t, t.return, N);
          }
        } else
          ln(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        ln(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        ln(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        r = t.stateNode, m = t.alternate, t.memoizedState !== null ? (a && m !== null && m.memoizedState === null && Qi(m), r._visibility & 2 ? ln(
          e,
          t,
          n,
          l
        ) : Au(
          e,
          t
        )) : (a && m !== null && m.memoizedState !== null && Qi(t), r._visibility & 2 ? ln(
          e,
          t,
          n,
          l
        ) : (r._visibility |= 2, xa(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && hr(m, t);
        break;
      case 24:
        ln(
          e,
          t,
          n,
          l
        ), u & 2048 && gr(t.alternate, t);
        break;
      case 30:
        a && (u = t.alternate, u !== null && (Tn(u.child, !0), Tn(t.child, !0))), ln(
          e,
          t,
          n,
          l
        );
        break;
      default:
        ln(
          e,
          t,
          n,
          l
        );
    }
  }
  function xa(e, t, n, l, a) {
    for (a = a && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, r = t, m = n, b = l, N = r.flags;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          xa(
            u,
            r,
            m,
            b,
            a
          ), Eu(8, r);
          break;
        case 23:
          break;
        case 22:
          var D = r.stateNode;
          r.memoizedState !== null ? D._visibility & 2 ? xa(
            u,
            r,
            m,
            b,
            a
          ) : Au(
            u,
            r
          ) : (D._visibility |= 2, xa(
            u,
            r,
            m,
            b,
            a
          )), a && N & 2048 && hr(
            r.alternate,
            r
          );
          break;
        case 24:
          xa(
            u,
            r,
            m,
            b,
            a
          ), a && N & 2048 && gr(r.alternate, r);
          break;
        default:
          xa(
            u,
            r,
            m,
            b,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Au(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, l = t, a = l.flags;
        switch (l.tag) {
          case 22:
            Au(n, l), a & 2048 && hr(
              l.alternate,
              l
            );
            break;
          case 24:
            Au(n, l), a & 2048 && gr(l.alternate, l);
            break;
          default:
            Au(n, l);
        }
        t = t.sibling;
      }
  }
  var Zl = 8192;
  function Kl(e, t, n) {
    if (e.subtreeFlags & Zl)
      for (e = e.child; e !== null; )
        Cm(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function Cm(e, t, n) {
    switch (e.tag) {
      case 26:
        Kl(
          e,
          t,
          n
        ), e.flags & Zl && (e.memoizedState !== null ? o0(
          n,
          fn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Uv(n, e)));
        break;
      case 5:
        Kl(
          e,
          t,
          n
        ), e.flags & Zl && (e = e.stateNode, (t & 335544128) === t && Uv(n, e));
        break;
      case 3:
      case 4:
        var l = fn;
        fn = zu(e.stateNode.containerInfo), Kl(
          e,
          t,
          n
        ), fn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Zl, Zl = 16777216, Kl(
          e,
          t,
          n
        ), Zl = l) : Kl(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Zl) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var a = e.stateNode;
          a.paired = null, Zt === null && (Zt = /* @__PURE__ */ new Map()), Zt.set(l, a);
        }
        Kl(
          e,
          t,
          n
        );
        break;
      default:
        Kl(
          e,
          t,
          n
        );
    }
  }
  function Nm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function xu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          ft = l, Om(
            l,
            e
          );
        }
      Nm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Mm(e), e = e.sibling;
  }
  function Mm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        xu(e), e.flags & 2048 && rl(9, e, e.return);
        break;
      case 3:
        xu(e);
        break;
      case 12:
        xu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ji(e)) : xu(e);
        break;
      default:
        xu(e);
    }
  }
  function Ji(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          ft = l, Om(
            l,
            e
          );
        }
      Nm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          rl(8, t, t.return), Ji(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Ji(t));
          break;
        default:
          Ji(t);
      }
      e = e.sibling;
    }
  }
  function Om(e, t) {
    for (; ft !== null; ) {
      var n = ft;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          rl(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          su(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, ft = l;
      else
        e: for (n = e; ft !== null; ) {
          l = ft;
          var a = l.sibling, u = l.return;
          if (pm(l), l === n) {
            ft = null;
            break e;
          }
          if (a !== null) {
            a.return = u, ft = a;
            break e;
          }
          ft = u;
        }
    }
  }
  var uy = {
    getCacheForType: function(e) {
      var t = gt(nt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return gt(nt).controller.signal;
    }
  }, iy = typeof WeakMap == "function" ? WeakMap : Map, Be = 0, Qe = null, Ce = null, Me = 0, ke = 0, Kt = null, fl = !1, Ca = !1, yr = !1, Vn = 0, Pe = 0, dl = 0, Il = 0, $i = 0, It = 0, Na = 0, Cu = null, qt = null, pr = !1, Fi = 0, Dm = 0, Wi = 1 / 0, Pi = null, ml = null, Fe = 0, mn = null, Jl = null, Cn = 0, br = 0, Sr = null, Rm = null, Ma = null, Oa = null, Da = null, Nu = 0, ec = null;
  function Jt() {
    return (Be & 2) !== 0 && Me !== 0 ? Me & -Me : $.T !== null ? Dr() : Uo();
  }
  function zm() {
    if (It === 0)
      if ((Me & 536870912) === 0 || xe) {
        var e = Iu;
        Iu <<= 1, (Iu & 3932160) === 0 && (Iu = 262144), It = e;
      } else It = 536870912;
    return e = yt.current, e !== null && (e.flags |= 32), It;
  }
  function Ra(e, t) {
    if (t != null) {
      var n = e.stateNode, l = n.ref;
      l === null && (l = n.ref = dv(
        Un(e.memoizedProps, n)
      )), Oa === null && (Oa = []), Oa.push(t.bind(null, l));
    }
  }
  function kt(e, t, n) {
    (e === Qe && (ke === 2 || ke === 9) || e.cancelPendingCommit !== null) && (za(e, 0), vl(
      e,
      Me,
      It,
      !1
    )), Ia(e, n), ((Be & 2) === 0 || e !== Qe) && (e === Qe && ((Be & 2) === 0 && (Il |= n), Pe === 4 && vl(
      e,
      Me,
      It,
      !1
    )), Nn(e));
  }
  function Um(e, t, n) {
    if ((Be & 6) !== 0) throw Error(s(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ka(e, t), a = l ? ry(e, t) : Tr(e, t, !0), u = l;
    do {
      if (a === 0) {
        Ca && !l && vl(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !cy(n)) {
          a = Tr(e, t, !1), u = !1;
          continue;
        }
        if (a === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var r = 0;
          else
            r = e.pendingLanes & -536870913, r = r !== 0 ? r : r & 536870912 ? 536870912 : 0;
          if (r !== 0) {
            t = r;
            e: {
              var m = e;
              a = Cu;
              var b = m.current.memoizedState.isDehydrated;
              if (b && (za(m, r).flags |= 256), r = Tr(
                m,
                r,
                !1
              ), r !== 2 && r !== 6) {
                if (yr && !b) {
                  m.errorRecoveryDisabledLanes |= u, Il |= u, a = 4;
                  break e;
                }
                u = qt, qt = a, u !== null && (qt === null ? qt = u : qt.push.apply(
                  qt,
                  u
                ));
              }
              a = r;
            }
            if (u = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          za(e, 0), vl(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, u = a, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              vl(
                l,
                t,
                It,
                !fl
              );
              break e;
            case 2:
              qt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (a = Fi + 300 - vt(), 10 < a)) {
            if (vl(
              l,
              t,
              It,
              !fl
            ), $u(l, 0, !0) !== 0) break e;
            Cn = t, l.timeoutHandle = Gr(
              wm.bind(
                null,
                l,
                n,
                qt,
                Pi,
                pr,
                t,
                It,
                Il,
                Na,
                fl,
                u,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break e;
          }
          wm(
            l,
            n,
            qt,
            Pi,
            pr,
            t,
            It,
            Il,
            Na,
            fl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Nn(e);
  }
  function wm(e, t, n, l, a, u, r, m, b, N, D, B, _, O) {
    e.timeoutHandle = -1;
    var W = t.subtreeFlags, ie = (u & 335544064) === u;
    if (B = null, (ie || W & 8192 || (W & 16785408) === 16785408) && (B = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: yn
    }, Zt = null, Cm(
      t,
      u,
      B
    ), ie && (W = B, ie = e.containerInfo, ie = (ie.nodeType === 9 ? ie : ie.ownerDocument).__reactViewTransition, ie != null && (W.count++, W.waitingForViewTransition = !0, W = ju.bind(W), ie.finished.then(W, W))), W = (u & 62914560) === u ? Fi - vt() : (u & 4194048) === u ? Dm - vt() : 0, W = f0(
      B,
      W
    ), W !== null)) {
      Cn = u, e.cancelPendingCommit = W(
        Ym.bind(
          null,
          e,
          t,
          u,
          n,
          l,
          a,
          r,
          m,
          b,
          N,
          D,
          B,
          null,
          _,
          O
        )
      ), vl(e, u, r, !N);
      return;
    }
    Ym(
      e,
      t,
      u,
      n,
      l,
      a,
      r,
      m,
      b,
      N,
      D,
      B
    );
  }
  function cy(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var a = n[l], u = a.getSnapshot;
          a = a.value;
          try {
            if (!Xt(u(), a)) return !1;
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
  function vl(e, t, n, l) {
    t = Mo(e, t), t &= ~$i, t &= ~Il, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var a = t; 0 < a; ) {
      var u = 31 - Yt(a), r = 1 << u;
      l[u] = -1, a &= ~r;
    }
    n !== 0 && Do(e, n, t);
  }
  function tc() {
    return (Be & 6) === 0 ? (Mu(0), !1) : !0;
  }
  function Er() {
    if (Ce !== null) {
      if (ke === 0)
        var e = Ce.return;
      else
        e = Ce, Bn = Hl = null, Os(e), pa = null, fu = 0, e = Ce;
      for (; e !== null; )
        lm(e.alternate, e), e = e.return;
      Ce = null;
    }
  }
  function za(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, Ry(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Cn = 0, Er(), Qe = e, Ce = n = jn(e.current, null), Me = t, ke = 0, Kt = null, fl = !1, Ca = Ka(e, t), yr = !1, Na = It = $i = Il = dl = Pe = 0, qt = Cu = null, pr = !1, Vn = Mo(e, t), ri(), n;
  }
  function jm(e, t) {
    _e = null, $.H = wi, t === ya || t === Si ? (t = Yf(), ke = 3) : t === gs ? (t = Yf(), ke = 4) : ke = t === Xs ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Kt = t, Ce === null && (Pe = 1, ji(
      e,
      Pt(t, e.current)
    ));
  }
  function Hm() {
    var e = yt.current;
    return e === null ? !0 : (Me & 4194048) === Me ? Mt === null : (Me & 62914560) === Me || (Me & 536870912) !== 0 ? e === Mt : !1;
  }
  function Bm() {
    var e = $.H;
    return $.H = wi, e === null ? wi : e;
  }
  function Lm() {
    var e = $.A;
    return $.A = uy, e;
  }
  function nc() {
    Pe = 4, fl || (Me & 4194048) !== Me && yt.current !== null || (Ca = !0), (dl & 134217727) === 0 && (Il & 134217727) === 0 || Qe === null || vl(
      Qe,
      Me,
      It,
      !1
    );
  }
  function Tr(e, t, n) {
    var l = Be;
    Be |= 2;
    var a = Bm(), u = Lm();
    (Qe !== e || Me !== t) && (Pi = null, za(e, t)), t = !1;
    var r = Pe;
    e: do
      try {
        if (ke !== 0 && Ce !== null) {
          var m = Ce, b = Kt;
          switch (ke) {
            case 8:
              Er(), r = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              yt.current === null && (t = !0);
              var N = ke;
              if (ke = 0, Kt = null, Ua(e, m, b, N), n && Ca) {
                r = 0;
                break e;
              }
              break;
            default:
              N = ke, ke = 0, Kt = null, Ua(e, m, b, N);
          }
        }
        sy(), r = Pe;
        break;
      } catch (D) {
        jm(e, D);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Bn = Hl = null, Be = l, $.H = a, $.A = u, Ce === null && (Qe = null, Me = 0, ri()), r;
  }
  function sy() {
    for (; Ce !== null; ) qm(Ce);
  }
  function ry(e, t) {
    var n = Be;
    Be |= 2;
    var l = Bm(), a = Lm();
    Qe !== e || Me !== t ? (Pi = null, Wi = vt() + 500, za(e, t)) : Ca = Ka(
      e,
      t
    );
    e: do
      try {
        if (ke !== 0 && Ce !== null) {
          t = Ce;
          var u = Kt;
          t: switch (ke) {
            case 1:
              ke = 0, Kt = null, Ua(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (kf(u)) {
                ke = 0, Kt = null, km(t);
                break;
              }
              t = function() {
                ke !== 2 && ke !== 9 || Qe !== e || (ke = 7), Nn(e);
              }, u.then(t, t);
              break e;
            case 3:
              ke = 7;
              break e;
            case 4:
              ke = 5;
              break e;
            case 7:
              kf(u) ? (ke = 0, Kt = null, km(t)) : (ke = 0, Kt = null, Ua(e, t, u, 7));
              break;
            case 5:
              var r = null;
              switch (Ce.tag) {
                case 26:
                  r = Ce.memoizedState;
                case 5:
                case 27:
                  var m = Ce;
                  if (r ? Rv(r) : m.stateNode.complete) {
                    ke = 0, Kt = null;
                    var b = m.sibling;
                    if (b !== null) Ce = b;
                    else {
                      var N = m.return;
                      N !== null ? (Ce = N, lc(N)) : Ce = null;
                    }
                    break t;
                  }
              }
              ke = 0, Kt = null, Ua(e, t, u, 5);
              break;
            case 6:
              ke = 0, Kt = null, Ua(e, t, u, 6);
              break;
            case 8:
              Er(), Pe = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        oy();
        break;
      } catch (D) {
        jm(e, D);
      }
    while (!0);
    return Bn = Hl = null, $.H = l, $.A = a, Be = n, Ce !== null ? 0 : (Qe = null, Me = 0, ri(), Pe);
  }
  function oy() {
    for (; Ce !== null && !Ct(); )
      qm(Ce);
  }
  function qm(e) {
    var t = tm(e.alternate, e, Vn);
    e.memoizedProps = e.pendingProps, t === null ? lc(e) : Ce = t;
  }
  function km(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Id(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Me
        );
        break;
      case 11:
        t = Id(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Me
        );
        break;
      case 5:
        Os(t);
        var l = t;
        l === rt && (xe ? (hi(l), l.tag === 5 && l.stateNode != null && (Ze = l.stateNode)) : (hi(l), xe = !0));
      default:
        lm(n, t), t = Ce = Of(t, Vn), t = tm(n, t, Vn);
    }
    e.memoizedProps = e.pendingProps, t === null ? lc(e) : Ce = t;
  }
  function Ua(e, t, n, l) {
    Bn = Hl = null, Os(t), pa = null, fu = 0;
    var a = t.return;
    try {
      if (Fg(
        e,
        a,
        t,
        n,
        Me
      )) {
        Pe = 1, ji(
          e,
          Pt(n, e.current)
        ), Ce = null;
        return;
      }
    } catch (u) {
      if (a !== null) throw Ce = a, u;
      Pe = 1, ji(
        e,
        Pt(n, e.current)
      ), Ce = null;
      return;
    }
    t.flags & 32768 ? (xe || l === 1 ? e = !0 : Ca || (Me & 536870912) !== 0 ? e = !1 : (fl = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = yt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Gm(t, e)) : lc(t);
  }
  function lc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Gm(
          t,
          fl
        );
        return;
      }
      e = t.return;
      var n = ty(
        t.alternate,
        t,
        Vn
      );
      if (n !== null) {
        Ce = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ce = t;
        return;
      }
      Ce = t = e;
    } while (t !== null);
    Pe === 0 && (Pe = 5);
  }
  function Gm(e, t) {
    do {
      var n = ny(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Ce = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ce = e;
        return;
      }
      Ce = e = n;
    } while (e !== null);
    Pe = 6, Ce = null;
  }
  function Ym(e, t, n, l, a, u, r, m, b, N, D, B) {
    e.cancelPendingCommit = null;
    do
      ac();
    while (Fe !== 0);
    if ((Be & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      e === Qe && (Ce = Qe = null, Me = 0), Jl = t, mn = e, Cn = n, Sr = a, Rm = l, fy(
        e,
        t,
        n,
        r,
        m,
        b,
        B
      );
    }
  }
  function fy(e, t, n, l, a, u, r) {
    var m = t.lanes | t.childLanes;
    if (br = m, m |= ls, Bh(
      e,
      n,
      m,
      l,
      a,
      u
    ), Oa = null, (n & 335544064) === n ? (Da = qg(e), l = 10262) : (Da = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, yy(wt, function() {
      return Cr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Vi = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = $.T, $.T = null, a = oe.p, oe.p = 2, u = Be, Be |= 4;
      try {
        ly(e, t, n);
      } finally {
        Be = u, oe.p = a, $.T = l;
      }
    }
    Fe = 1, Vi ? Ma = By(
      r,
      e.containerInfo,
      Da,
      _r,
      Ar,
      my,
      xr,
      Cr,
      dy
    ) : (_r(), Ar(), xr());
  }
  function dy(e) {
    if (Fe !== 0) {
      var t = mn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function my() {
    Fe === 3 && (Fe = 0, Am(Jl, mn), Fe = 4);
  }
  function _r() {
    if (Fe === 1) {
      Fe = 0;
      var e = mn, t = Jl, n = Cn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = $.T, $.T = null;
        var a = oe.p;
        oe.p = 2;
        var u = Be;
        Be |= 4;
        try {
          _u = Zi = !1, Tm(t, e, n), n = Lr;
          var r = bf(e.containerInfo), m = n.focusedElem, b = n.selectionRange;
          if (r !== m && m && m.ownerDocument && pf(
            m.ownerDocument.documentElement,
            m
          )) {
            if (b !== null && Wc(m)) {
              var N = b.start, D = b.end;
              if (D === void 0 && (D = N), "selectionStart" in m)
                m.selectionStart = N, m.selectionEnd = Math.min(
                  D,
                  m.value.length
                );
              else {
                var B = m.ownerDocument || document, _ = B && B.defaultView || window;
                if (_.getSelection) {
                  var O = _.getSelection(), W = m.textContent.length, ie = Math.min(b.start, W), Ae = b.end === void 0 ? ie : Math.min(b.end, W);
                  !O.extend && ie > Ae && (r = Ae, Ae = ie, ie = r);
                  var C = yf(
                    m,
                    ie
                  ), T = yf(
                    m,
                    Ae
                  );
                  if (C && T && (O.rangeCount !== 1 || O.anchorNode !== C.node || O.anchorOffset !== C.offset || O.focusNode !== T.node || O.focusOffset !== T.offset)) {
                    var M = B.createRange();
                    M.setStart(C.node, C.offset), O.removeAllRanges(), ie > Ae ? (O.addRange(M), O.extend(T.node, T.offset)) : (M.setEnd(T.node, T.offset), O.addRange(M));
                  }
                }
              }
            }
            for (B = [], O = m; O = O.parentNode; )
              O.nodeType === 1 && B.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < B.length; m++) {
              var H = B[m];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          Ga = !!Br, Lr = Br = null;
        } finally {
          Be = u, oe.p = a, $.T = l;
        }
      }
      e.current = t, Fe = 2;
    }
  }
  function Ar() {
    if (Fe === 2) {
      Fe = 0;
      var e = mn, t = Jl, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = $.T, $.T = null;
        var l = oe.p;
        oe.p = 2;
        var a = Be;
        Be |= 4;
        try {
          gm(e, t.alternate, t);
        } finally {
          Be = a, oe.p = l, $.T = n;
        }
      }
      Fe = 3;
    }
  }
  function xr() {
    if (Fe === 4 || Fe === 3) {
      Fe = 0;
      var e = Ma;
      Ma = null, Nl();
      var t = mn, n = Jl, l = Cn, a = Rm, u = (l & 335544064) === l ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? Fe = 5 : (Fe = 0, Jl = mn = null, Vm(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (ml = null), wc(l), n = n.stateNode, it && typeof it.onCommitFiberRoot == "function")
        try {
          it.onCommitFiberRoot(
            Nt,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        n = $.T, u = oe.p, oe.p = 2, $.T = null;
        try {
          for (var r = t.onRecoverableError, m = 0; m < a.length; m++) {
            var b = a[m];
            r(b.value, {
              componentStack: b.stack
            });
          }
        } finally {
          $.T = n, oe.p = u;
        }
      }
      if (a = Oa, r = Da, Da = null, a !== null && (Oa = null, r === null && (r = []), e !== null))
        for (b = 0; b < a.length; b++)
          n = (0, a[b])(
            r
          ), n !== void 0 && e.finished.finally(n);
      (Cn & 3) !== 0 && ac(), Nn(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === ec ? Nu++ : (Nu = 0, ec = t) : (Nu = 0, ec = null), Mu(0);
    }
  }
  function Vm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, su(t)));
  }
  function ac() {
    return Ma !== null && (Ma.skipTransition(), Ma = null), _r(), Ar(), xr(), Cr();
  }
  function Cr() {
    if (Fe !== 5) return !1;
    var e = mn, t = br;
    br = 0;
    var n = wc(Cn), l = $.T, a = oe.p;
    try {
      oe.p = 32 > n ? 32 : n, $.T = null, n = Sr, Sr = null;
      var u = mn, r = Cn;
      if (Fe = 0, Jl = mn = null, Cn = 0, (Be & 6) !== 0) throw Error(s(331));
      var m = Be;
      if (Be |= 4, Mm(u.current), xm(
        u,
        u.current,
        r,
        n
      ), Be = m, Mu(0, !1), it && typeof it.onPostCommitFiberRoot == "function")
        try {
          it.onPostCommitFiberRoot(Nt, u);
        } catch {
        }
      return !0;
    } finally {
      oe.p = a, $.T = l, Vm(e, t);
    }
  }
  function Xm(e, t, n) {
    t = Pt(n, t), t = Vs(e.stateNode, t, 2), e = ul(e, t, 2), e !== null && (Ia(e, 2), Nn(e));
  }
  function Ge(e, t, n) {
    if (e.tag === 3)
      Xm(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Xm(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (ml === null || !ml.has(l))) {
            e = Pt(n, e), n = kd(2), l = ul(t, n, 2), l !== null && (Gd(
              n,
              l,
              t,
              e
            ), Ia(l, 2), Nn(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Nr(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new iy();
      var a = /* @__PURE__ */ new Set();
      l.set(t, a);
    } else
      a = l.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), l.set(t, a));
    a.has(n) || (yr = !0, a.add(n), e = vy.bind(null, e, t, n), t.then(e, e));
  }
  function vy(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Qe === e && (Me & n) === n && ((Pe === 4 || Pe === 3 && (Me & 62914560) === Me && 300 > vt() - Fi) && (Be & 2) === 0 ? za(e, 0) : $i |= n, Na === Me && (Na = 0)), Nn(e);
  }
  function Qm(e, t) {
    t === 0 && (t = Oo()), e = Ul(e, t), e !== null && (Ia(e, t), Nn(e));
  }
  function hy(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Qm(e, n);
  }
  function gy(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, a = e.memoizedState;
        a !== null && (n = a.retryLane);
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
    l !== null && l.delete(t), Qm(e, n);
  }
  function yy(e, t) {
    return Ie(e, t);
  }
  var wa = null, ja = null, Mr = !1, uc = !1, Or = !1, hl = 0;
  function Nn(e) {
    e !== ja && e.next === null && (ja === null ? wa = ja = e : ja = ja.next = e), uc = !0, Mr || (Mr = !0, by());
  }
  function Mu(e, t) {
    if (!Or && uc) {
      Or = !0;
      do
        for (var n = !1, l = wa; l !== null; ) {
          if (e !== 0) {
            var a = l.pendingLanes;
            if (a === 0) var u = 0;
            else {
              var r = l.suspendedLanes, m = l.pingedLanes;
              u = (1 << 31 - Yt(42 | e) + 1) - 1, u &= a & ~(r & ~m), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, Jm(l, u));
          } else
            u = Me, u = $u(
              l,
              l === Qe ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Ka(l, u) || (n = !0, Jm(l, u));
          l = l.next;
        }
      while (n);
      Or = !1;
    }
  }
  function py() {
    Zm();
  }
  function Zm() {
    uc = Mr = !1;
    var e = 0;
    hl !== 0 && Dy() && (e = hl);
    for (var t = vt(), n = null, l = wa; l !== null; ) {
      var a = l.next, u = Km(l, t);
      u === 0 ? (l.next = null, n === null ? wa = a : n.next = a, a === null && (ja = n)) : (n = l, (e !== 0 || (u & 3) !== 0) && (uc = !0)), l = a;
    }
    Fe !== 0 && Fe !== 5 || Mu(e), hl !== 0 && (hl = 0);
  }
  function Km(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, a = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var r = 31 - Yt(u), m = 1 << r, b = a[r];
      b === -1 ? ((m & n) === 0 || (m & l) !== 0) && (a[r] = Hh(m, t)) : b <= t && (e.expiredLanes |= m), u &= ~m;
    }
    if (t = Qe, n = Me, n = $u(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (ke === 2 || ke === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && qe(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Ka(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && qe(l), wc(n)) {
        case 2:
        case 8:
          n = gn;
          break;
        case 32:
          n = wt;
          break;
        case 268435456:
          n = Za;
          break;
        default:
          n = wt;
      }
      return l = Im.bind(null, e), n = Ie(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && qe(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Im(e, t) {
    if (Fe !== 0 && Fe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (ac() && e.callbackNode !== n)
      return null;
    var l = Me;
    return l = $u(
      e,
      e === Qe ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Um(e, l, t), Km(e, vt()), e.callbackNode != null && e.callbackNode === n ? Im.bind(null, e) : null);
  }
  function Jm(e, t) {
    if (ac()) return null;
    Um(e, t, !0);
  }
  function by() {
    zy(function() {
      (Be & 6) !== 0 ? Ie(
        Qa,
        py
      ) : Zm();
    });
  }
  function Dr() {
    if (hl === 0) {
      var e = ql;
      e === 0 && (e = Ku, Ku <<= 1, (Ku & 261888) === 0 && (Ku = 256)), hl = e;
    }
    return hl;
  }
  function $m(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ti(e);
  }
  function Sy(e, t, n, l, a) {
    if (t === "submit" && n && n.stateNode === a) {
      var u = $m(
        (a[jt] || null).action
      ), r = l.submitter;
      r && (t = (t = r[jt] || null) ? $m(t.formAction) : r.getAttribute("formAction"), t !== null && (u = t, r = null));
      var m = new ui(
        "action",
        "action",
        null,
        l,
        a
      );
      e.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (hl !== 0) {
                  var b = new FormData(a, r);
                  Ls(
                    n,
                    {
                      pending: !0,
                      data: b,
                      method: a.method,
                      action: u
                    },
                    null,
                    b
                  );
                }
              } else
                typeof u == "function" && (m.preventDefault(), b = new FormData(a, r), Ls(
                  n,
                  {
                    pending: !0,
                    data: b,
                    method: a.method,
                    action: u
                  },
                  u,
                  b
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var Rr = 0; Rr < ns.length; Rr++) {
    var zr = ns[Rr], Ey = zr.toLowerCase(), Ty = zr[0].toUpperCase() + zr.slice(1);
    rn(
      Ey,
      "on" + Ty
    );
  }
  rn(Tf, "onAnimationEnd"), rn(_f, "onAnimationIteration"), rn(Af, "onAnimationStart"), rn("dblclick", "onDoubleClick"), rn("focusin", "onFocus"), rn("focusout", "onBlur"), rn(Rg, "onTransitionRun"), rn(zg, "onTransitionStart"), rn(Ug, "onTransitionCancel"), rn(xf, "onTransitionEnd"), la("onMouseEnter", ["mouseout", "mouseover"]), la("onMouseLeave", ["mouseout", "mouseover"]), la("onPointerEnter", ["pointerout", "pointerover"]), la("onPointerLeave", ["pointerout", "pointerover"]), Dl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Dl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Dl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Dl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Dl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Dl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ou = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), _y = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ou)
  );
  function Fm(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], a = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var r = l.length - 1; 0 <= r; r--) {
            var m = l[r], b = m.instance, N = m.currentTarget;
            if (m = m.listener, b !== u && a.isPropagationStopped())
              break e;
            u = m, a.currentTarget = N;
            try {
              u(a);
            } catch (D) {
              si(D);
            }
            a.currentTarget = null, u = b;
          }
        else
          for (r = 0; r < l.length; r++) {
            if (m = l[r], b = m.instance, N = m.currentTarget, m = m.listener, b !== u && a.isPropagationStopped())
              break e;
            u = m, a.currentTarget = N;
            try {
              u(a);
            } catch (D) {
              si(D);
            }
            a.currentTarget = null, u = b;
          }
      }
    }
  }
  function Ne(e, t) {
    var n = t[jo];
    n === void 0 && (n = t[jo] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Wm(t, e, 2, !1), n.add(l));
  }
  function Ur(e, t, n) {
    var l = 0;
    t && (l |= 4), Wm(
      n,
      e,
      l,
      t
    );
  }
  var ic = "_reactListening" + Math.random().toString(36).slice(2);
  function wr(e) {
    if (!e[ic]) {
      e[ic] = !0, Lo.forEach(function(n) {
        n !== "selectionchange" && (_y.has(n) || Ur(n, !1, e), Ur(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ic] || (t[ic] = !0, Ur("selectionchange", !1, t));
    }
  }
  function Wm(e, t, n, l) {
    switch (Gv(t)) {
      case 2:
        var a = h0;
        break;
      case 8:
        a = g0;
        break;
      default:
        a = eo;
    }
    n = a.bind(
      null,
      t,
      n,
      e
    ), a = void 0, !Yc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), l ? a !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: a
    }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, {
      passive: a
    }) : e.addEventListener(t, n, !1);
  }
  function jr(e, t, n, l, a) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var r = l.tag;
        if (r === 3 || r === 4) {
          var m = l.stateNode.containerInfo;
          if (m === a) break;
          if (r === 4)
            for (r = l.return; r !== null; ) {
              var b = r.tag;
              if ((b === 3 || b === 4) && r.stateNode.containerInfo === a)
                return;
              r = r.return;
            }
          for (; m !== null; ) {
            if (r = Ol(m), r === null) return;
            if (b = r.tag, b === 5 || b === 6 || b === 26 || b === 27) {
              l = u = r;
              continue e;
            }
            m = m.parentNode;
          }
        }
        l = l.return;
      }
    Fo(function() {
      var N = u, D = kc(n), B = [];
      e: {
        var _ = Cf.get(e);
        if (_ !== void 0) {
          var O = ui, W = e;
          switch (e) {
            case "keypress":
              if (li(n) === 0) break e;
            case "keydown":
            case "keyup":
              O = cg;
              break;
            case "focusin":
              W = "focus", O = Zc;
              break;
            case "focusout":
              W = "blur", O = Zc;
              break;
            case "beforeblur":
            case "afterblur":
              O = Zc;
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
              O = ef;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = Jh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = dg;
              break;
            case Tf:
            case _f:
            case Af:
              O = Wh;
              break;
            case xf:
              O = vg;
              break;
            case "scroll":
            case "scrollend":
              O = Kh;
              break;
            case "wheel":
              O = gg;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = eg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = nf;
              break;
            case "submit":
              O = og;
              break;
            case "toggle":
            case "beforetoggle":
              O = pg;
          }
          var ie = (t & 4) !== 0, Ae = !ie && (e === "scroll" || e === "scrollend"), C = ie ? _ !== null ? _ + "Capture" : null : _;
          ie = [];
          for (var T = N, M; T !== null; ) {
            var H = T;
            if (M = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || M === null || C === null || (H = Fa(T, C), H != null && ie.push(
              Du(T, H, M)
            )), Ae) break;
            T = T.return;
          }
          0 < ie.length && (_ = new O(
            _,
            W,
            null,
            n,
            D
          ), B.push({ event: _, listeners: ie }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (O = e === "mouseover" || e === "pointerover", _ = e === "mouseout" || e === "pointerout", O && n !== qc && (W = n.relatedTarget || n.fromElement) && (Ol(W) || W[ea]))
            break e;
          (_ || O) && (W = D.window === D ? D : (O = D.ownerDocument) ? O.defaultView || O.parentWindow : window, _ ? (O = n.relatedTarget || n.toElement, _ = N, O = O ? Ol(O) : null, O !== null && (Ae = d(O), ie = O.tag, O !== Ae || ie !== 5 && ie !== 27 && ie !== 6) && (O = null)) : (_ = null, O = N), _ !== O && (ie = ef, H = "onMouseLeave", C = "onMouseEnter", T = "mouse", (e === "pointerout" || e === "pointerover") && (ie = nf, H = "onPointerLeave", C = "onPointerEnter", T = "pointer"), Ae = _ == null ? W : $a(_), M = O == null ? W : $a(O), W = new ie(
            H,
            T + "leave",
            _,
            n,
            D
          ), W.target = Ae, W.relatedTarget = M, H = null, Ol(D) === N && (ie = new ie(
            C,
            T + "enter",
            O,
            n,
            D
          ), ie.target = M, ie.relatedTarget = Ae, H = ie), Ae = H, ie = _ && O ? P(
            _,
            O,
            Ay
          ) : null, _ !== null && Pm(
            B,
            W,
            _,
            ie,
            !1
          ), O !== null && Ae !== null && Pm(
            B,
            Ae,
            O,
            ie,
            !0
          )));
        }
        e: {
          if (_ = N ? $a(N) : window, O = _.nodeName && _.nodeName.toLowerCase(), O === "select" || O === "input" && _.type === "file")
            var ae = ff;
          else if (rf(_))
            if (df)
              ae = Mg;
            else {
              ae = Cg;
              var Oe = xg;
            }
          else
            O = _.nodeName, !O || O.toLowerCase() !== "input" || _.type !== "checkbox" && _.type !== "radio" ? N && Lc(N.elementType) && (ae = ff) : ae = Ng;
          if (ae && (ae = ae(e, N))) {
            of(
              B,
              ae,
              n,
              D
            );
            break e;
          }
          Oe && Oe(e, _, N);
        }
        switch (Oe = N ? $a(N) : window, e) {
          case "focusin":
            (rf(Oe) || Oe.contentEditable === "true") && (ra = Oe, Pc = N, uu = null);
            break;
          case "focusout":
            uu = Pc = ra = null;
            break;
          case "mousedown":
            es = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            es = !1, Sf(B, n, D);
            break;
          case "selectionchange":
            if (Dg) break;
          case "keydown":
          case "keyup":
            Sf(B, n, D);
        }
        var de;
        if (Ic)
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
          sa ? cf(e, n) && (ye = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ye = "onCompositionStart");
        ye && (lf && n.locale !== "ko" && (sa || ye !== "onCompositionStart" ? ye === "onCompositionEnd" && sa && (de = Wo()) : ($n = D, Vc = "value" in $n ? $n.value : $n.textContent, sa = !0)), Oe = cc(N, ye), 0 < Oe.length && (ye = new tf(
          ye,
          e,
          null,
          n,
          D
        ), B.push({ event: ye, listeners: Oe }), de ? ye.data = de : (de = sf(n), de !== null && (ye.data = de)))), (de = Sg ? Eg(e, n) : Tg(e, n)) && (ye = cc(N, "onBeforeInput"), 0 < ye.length && (Oe = new tf(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          D
        ), B.push({
          event: Oe,
          listeners: ye
        }), Oe.data = de)), Sy(
          B,
          e,
          N,
          n,
          D
        );
      }
      Fm(B, t);
    });
  }
  function Du(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function cc(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var a = e, u = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || u === null || (a = Fa(e, n), a != null && l.unshift(
        Du(e, a, u)
      ), a = Fa(e, t), a != null && l.push(
        Du(e, a, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function Ay(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Pm(e, t, n, l, a) {
    for (var u = t._reactName, r = []; n !== null && n !== l; ) {
      var m = n, b = m.alternate, N = m.stateNode;
      if (m = m.tag, b !== null && b === l) break;
      m !== 5 && m !== 26 && m !== 27 || N === null || (b = N, a ? (N = Fa(n, u), N != null && r.unshift(
        Du(n, N, b)
      )) : a || (N = Fa(n, u), N != null && r.push(
        Du(n, N, b)
      ))), n = n.return;
    }
    r.length !== 0 && e.push({ event: t, listeners: r });
  }
  var xy = /\r\n?/g, Cy = /\u0000|\uFFFD/g;
  function ev(e) {
    return (typeof e == "string" ? e : "" + e).replace(xy, `
`).replace(Cy, "");
  }
  function tv(e, t) {
    return t = ev(t), ev(e) === t;
  }
  function Ye(e, t, n, l, a, u) {
    switch (n) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || ua(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && ua(e, "" + l);
        else return;
        break;
      case "className":
        ei(e, "class", l);
        break;
      case "tabIndex":
        ei(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ei(e, n, l);
        break;
      case "style":
        Jo(e, l, u);
        return;
      case "data":
        if (t !== "object") {
          ei(e, "data", l);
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
        l = ti(l), e.setAttribute(n, l);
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
          typeof u == "function" && (n === "formAction" ? (t !== "input" && Ye(e, t, "name", a.name, a, null), Ye(
            e,
            t,
            "formEncType",
            a.formEncType,
            a,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            a.formMethod,
            a,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (Ye(e, t, "encType", a.encType, a, null), Ye(e, t, "method", a.method, a, null), Ye(e, t, "target", a.target, a, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = ti(l), e.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (e.onclick = yn);
        return;
      case "onScroll":
        l != null && Ne("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Ne("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(s(61));
          if (n = l.__html, n != null) {
            if (a.children != null) throw Error(s(60));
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
        n = ti(l), e.setAttributeNS(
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
        Ne("beforetoggle", e), Ne("toggle", e), Pu(e, "popover", l);
        break;
      case "xlinkActuate":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Pu(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Qh.get(n) || n, Pu(e, n, l);
        else return;
    }
    je = !0;
  }
  function Hr(e, t, n, l, a, u) {
    switch (n) {
      case "style":
        Jo(e, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(s(61));
          if (n = l.__html, n != null) {
            if (a.children != null) throw Error(s(60));
            (u != null ? u.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof l == "string") ua(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          ua(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && Ne("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Ne("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = yn);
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
        if (!qo.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), u = n.slice(2, a ? n.length - 7 : void 0), t = e[jt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, a), typeof l == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, l, a);
              break e;
            }
            je = !0, n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : Pu(e, n, l);
          }
        return;
    }
    je = !0;
  }
  function St(e, t, n) {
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
        Ne("error", e), Ne("load", e);
        var l = !1, a = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var r = n[u];
            if (r != null)
              switch (u) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, t));
                default:
                  Ye(e, t, u, r, n, null);
              }
          }
        a && Ye(e, t, "srcSet", n.srcSet, n, null), l && Ye(e, t, "src", n.src, n, null);
        return;
      case "input":
        Ne("invalid", e);
        var m = u = r = a = null, b = null, N = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var D = n[l];
            if (D != null)
              switch (l) {
                case "name":
                  a = D;
                  break;
                case "type":
                  r = D;
                  break;
                case "checked":
                  b = D;
                  break;
                case "defaultChecked":
                  N = D;
                  break;
                case "value":
                  u = D;
                  break;
                case "defaultValue":
                  m = D;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (D != null)
                    throw Error(s(137, t));
                  break;
                default:
                  Ye(e, t, l, D, n, null);
              }
          }
        Qo(
          e,
          u,
          m,
          b,
          N,
          r,
          a,
          !1
        );
        return;
      case "select":
        Ne("invalid", e), l = r = u = null;
        for (a in n)
          if (n.hasOwnProperty(a) && (m = n[a], m != null))
            switch (a) {
              case "value":
                u = m;
                break;
              case "defaultValue":
                r = m;
                break;
              case "multiple":
                l = m;
              default:
                Ye(e, t, a, m, n, null);
            }
        t = u, n = r, e.multiple = !!l, t != null ? aa(e, !!l, t, !1) : n != null && aa(e, !!l, n, !0);
        return;
      case "textarea":
        Ne("invalid", e), u = a = l = null;
        for (r in n)
          if (n.hasOwnProperty(r) && (m = n[r], m != null))
            switch (r) {
              case "value":
                l = m;
                break;
              case "defaultValue":
                a = m;
                break;
              case "children":
                u = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(s(91));
                break;
              default:
                Ye(e, t, r, m, n, null);
            }
        Ko(e, l, a, u);
        return;
      case "option":
        for (b in n)
          if (n.hasOwnProperty(b) && (l = n[b], l != null))
            switch (b) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ye(e, t, b, l, n, null);
            }
        return;
      case "dialog":
        Ne("beforetoggle", e), Ne("toggle", e), Ne("cancel", e), Ne("close", e);
        break;
      case "iframe":
      case "object":
        Ne("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Ou.length; l++)
          Ne(Ou[l], e);
        break;
      case "image":
        Ne("error", e), Ne("load", e);
        break;
      case "details":
        Ne("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ne("error", e), Ne("load", e);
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
        for (N in n)
          if (n.hasOwnProperty(N) && (l = n[N], l != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                Ye(e, t, N, l, n, null);
            }
        return;
      default:
        if (Lc(t)) {
          for (D in n)
            n.hasOwnProperty(D) && (l = n[D], l !== void 0 && Hr(
              e,
              t,
              D,
              l,
              n,
              void 0
            ));
          return;
        }
    }
    for (m in n)
      n.hasOwnProperty(m) && (l = n[m], l != null && Ye(e, t, m, l, n, null));
  }
  var Ny = {};
  function My(e, t, n, l) {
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
        var a = null, u = null, r = null, m = null, b = null, N = null, D = null;
        for (O in n) {
          var B = n[O];
          if (n.hasOwnProperty(O) && B != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = B;
              default:
                l.hasOwnProperty(O) || Ye(e, t, O, null, l, B);
            }
        }
        for (var _ in l) {
          var O = l[_];
          if (B = n[_], l.hasOwnProperty(_) && (O != null || B != null))
            switch (_) {
              case "type":
                O !== B && (je = !0), u = O;
                break;
              case "name":
                O !== B && (je = !0), a = O;
                break;
              case "checked":
                O !== B && (je = !0), N = O;
                break;
              case "defaultChecked":
                O !== B && (je = !0), D = O;
                break;
              case "value":
                O !== B && (je = !0), r = O;
                break;
              case "defaultValue":
                O !== B && (je = !0), m = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(s(137, t));
                break;
              default:
                O !== B && Ye(
                  e,
                  t,
                  _,
                  O,
                  l,
                  B
                );
            }
        }
        Hc(
          e,
          r,
          m,
          b,
          N,
          D,
          u,
          a
        );
        return;
      case "select":
        O = r = m = _ = null;
        for (u in n)
          if (b = n[u], n.hasOwnProperty(u) && b != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                O = b;
              default:
                l.hasOwnProperty(u) || Ye(
                  e,
                  t,
                  u,
                  null,
                  l,
                  b
                );
            }
        for (a in l)
          if (u = l[a], b = n[a], l.hasOwnProperty(a) && (u != null || b != null))
            switch (a) {
              case "value":
                u !== b && (je = !0), _ = u;
                break;
              case "defaultValue":
                u !== b && (je = !0), m = u;
                break;
              case "multiple":
                u !== b && (je = !0), r = u;
              default:
                u !== b && Ye(
                  e,
                  t,
                  a,
                  u,
                  l,
                  b
                );
            }
        t = m, n = r, l = O, _ != null ? aa(e, !!n, _, !1) : !!l != !!n && (t != null ? aa(e, !!n, t, !0) : aa(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        O = _ = null;
        for (m in n)
          if (a = n[m], n.hasOwnProperty(m) && a != null && !l.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, m, null, l, a);
            }
        for (r in l)
          if (a = l[r], u = n[r], l.hasOwnProperty(r) && (a != null || u != null))
            switch (r) {
              case "value":
                a !== u && (je = !0), _ = a;
                break;
              case "defaultValue":
                a !== u && (je = !0), O = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(s(91));
                break;
              default:
                a !== u && Ye(e, t, r, a, l, u);
            }
        Zo(e, _, O);
        return;
      case "option":
        for (var W in n)
          if (_ = n[W], n.hasOwnProperty(W) && _ != null && !l.hasOwnProperty(W))
            switch (W) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ye(
                  e,
                  t,
                  W,
                  null,
                  l,
                  _
                );
            }
        for (b in l)
          if (_ = l[b], O = n[b], l.hasOwnProperty(b) && _ !== O && (_ != null || O != null))
            switch (b) {
              case "selected":
                _ !== O && (je = !0), e.selected = _ && typeof _ != "function" && typeof _ != "symbol";
                break;
              default:
                Ye(
                  e,
                  t,
                  b,
                  _,
                  l,
                  O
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
        for (var ie in n)
          _ = n[ie], n.hasOwnProperty(ie) && _ != null && !l.hasOwnProperty(ie) && Ye(e, t, ie, null, l, _);
        for (N in l)
          if (_ = l[N], O = n[N], l.hasOwnProperty(N) && _ !== O && (_ != null || O != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(s(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  N,
                  _,
                  l,
                  O
                );
            }
        return;
      default:
        if (Lc(t)) {
          for (var Ae in n)
            _ = n[Ae], n.hasOwnProperty(Ae) && _ !== void 0 && !l.hasOwnProperty(Ae) && Hr(
              e,
              t,
              Ae,
              void 0,
              l,
              _
            );
          for (D in l)
            _ = l[D], O = n[D], !l.hasOwnProperty(D) || _ === O || _ === void 0 && O === void 0 || Hr(
              e,
              t,
              D,
              _,
              l,
              O
            );
          return;
        }
    }
    for (var C in n)
      _ = n[C], n.hasOwnProperty(C) && _ != null && !l.hasOwnProperty(C) && Ye(e, t, C, null, l, _);
    for (B in l)
      _ = l[B], O = n[B], !l.hasOwnProperty(B) || _ === O || _ == null && O == null || Ye(e, t, B, _, l, O);
  }
  function nv(e) {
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
  function Oy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var a = n[l], u = a.transferSize, r = a.initiatorType, m = a.duration;
        if (u && m && nv(r)) {
          for (r = 0, m = a.responseEnd, l += 1; l < n.length; l++) {
            var b = n[l], N = b.startTime;
            if (N > m) break;
            var D = b.transferSize, B = b.initiatorType;
            D && nv(B) && (b = b.responseEnd, r += D * (b < m ? 1 : (m - N) / (b - N)));
          }
          if (--l, t += 8 * (u + r) / (a.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Br = null, Lr = null;
  function Ru(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function lv(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function av(e, t) {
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
  function uv(e, t, n, l) {
    return n = Ru(
      n
    ).createElement(e), n[ht] = l, n[jt] = t, St(n, e, t), st(n), n;
  }
  function qr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var kr = null;
  function Dy() {
    var e = window.event;
    return e && e.type === "popstate" ? e === kr ? !1 : (kr = e, !0) : (kr = null, !1);
  }
  var Gr = typeof setTimeout == "function" ? setTimeout : void 0, Ry = typeof clearTimeout == "function" ? clearTimeout : void 0, iv = typeof Promise == "function" ? Promise : void 0, cv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Gr, zy = typeof queueMicrotask == "function" ? queueMicrotask : typeof iv < "u" ? function(e) {
    return iv.resolve(null).then(e).catch(Uy);
  } : Gr;
  function Uy(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function gl(e) {
    return e === "head";
  }
  function sv(e, t) {
    var n = t, l = 0;
    do {
      var a = n.nextSibling;
      if (e.removeChild(n), a && a.nodeType === 8)
        if (n = a.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(a), Ya(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          Jr(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, Jr(n);
          for (var u = n.firstChild; u; ) {
            var r = u.nextSibling, m = u.nodeName;
            u[Ja] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = r;
          }
        } else
          n === "body" && Jr(e.ownerDocument.body);
      n = a;
    } while (n);
    Ya(t);
  }
  function rv(e, t) {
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
  function ov(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var a = l = 0; a < t.length; a++) {
          var u = t[a];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function fv(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function wy(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function Yr(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return wy(t, n, e);
  }
  function jy(e) {
    return e.documentElement.clientHeight;
  }
  function Hy(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function By(e, t, n, l, a, u, r, m, b) {
    var N = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var D = N.startViewTransition({
        update: function() {
          var _ = N.defaultView, O = _.navigation && _.navigation.transition, W = N.fonts.status;
          l();
          var ie = [];
          if (W === "loaded" && (jy(N), N.fonts.status === "loading" && ie.push(N.fonts.ready)), W = ie.length, e !== null)
            for (var Ae = e.suspenseyImages, C = 0, T = 0; T < Ae.length; T++) {
              var M = Ae[T];
              if (!M.complete) {
                var H = M.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < _.innerHeight && H.left < _.innerWidth) {
                  if (C += zv(M), C > oc) {
                    ie.length = W;
                    break;
                  }
                  M = new Promise(
                    Hy.bind(M)
                  ), ie.push(M);
                }
              }
            }
          if (0 < ie.length)
            return _ = Promise.race([
              Promise.all(ie),
              new Promise(function(ae) {
                return setTimeout(ae, 500);
              })
            ]).then(a, a), (O ? Promise.allSettled([O.finished, _]) : _).then(u, u);
          if (a(), O)
            return O.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      N.__reactViewTransition = D;
      var B = [];
      return D.ready.then(
        function() {
          for (var _ = N.documentElement.getAnimations({
            subtree: !0
          }), O = 0; O < _.length; O++) {
            var W = _[O], ie = W.effect, Ae = ie.pseudoElement;
            if (Ae != null && Ae.startsWith("::view-transition")) {
              B.push(W), W = ie.getKeyframes();
              for (var C = Ae = void 0, T = !0, M = 0; M < W.length; M++) {
                var H = W[M], ae = H.width;
                if (Ae === void 0) Ae = ae;
                else if (Ae !== ae) {
                  T = !1;
                  break;
                }
                if (ae = H.height, C === void 0) C = ae;
                else if (C !== ae) {
                  T = !1;
                  break;
                }
                delete H.width, delete H.height, H.transform === "none" && delete H.transform;
              }
              T && Ae !== void 0 && C !== void 0 && (ie.setKeyframes(W), T = getComputedStyle(
                ie.target,
                ie.pseudoElement
              ), T.width !== Ae || T.height !== C) && (T = W[0], T.width = Ae, T.height = C, T = W[W.length - 1], T.width = Ae, T.height = C, ie.setKeyframes(W));
            }
          }
          r();
        },
        function(_) {
          N.__reactViewTransition === D && (N.__reactViewTransition = null);
          try {
            if (typeof _ == "object" && _ !== null)
              switch (_.name) {
                case "InvalidStateError":
                  (_.message === "View transition was skipped because document visibility state is hidden." || _.message === "Skipping view transition because document visibility state has become hidden." || _.message === "Skipping view transition because viewport size changed." || _.message === "Transition was aborted because of invalid state") && (_ = null);
              }
            _ !== null && b(_);
          } finally {
            l(), a(), r();
          }
        }
      ), D.finished.finally(function() {
        for (var _ = 0; _ < B.length; _++)
          B[_].cancel();
        N.__reactViewTransition === D && (N.__reactViewTransition = null), m();
      }), D;
    } catch {
      return l(), a(), r(), null;
    }
  }
  function $l(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  $l.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : k({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, $l.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), l = [], a = 0; a < n.length; a++) {
      var u = n[a].effect;
      u !== null && u.target === e && u.pseudoElement === t && l.push(n[a]);
    }
    return l;
  }, $l.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function dv(e) {
    return {
      name: e,
      group: new $l("group", e),
      imagePair: new $l("image-pair", e),
      old: new $l("old", e),
      new: new $l("new", e)
    };
  }
  function $t(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  $t.prototype.addEventListener = function(e, t, n) {
    var l = null, a = null;
    if (!(n != null && typeof n != "boolean" && (l = n.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (vv(u, e, t, n) === -1) {
        var r = this, m = t;
        n != null && typeof n != "boolean" && n.once === !0 && (m = function(b) {
          r.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, b) : t.handleEvent(b);
        }), l !== null && (a = r.removeEventListener.bind(
          r,
          e,
          t,
          n
        ), l.addEventListener("abort", a, { once: !0 }), a = l.removeEventListener.bind(l, "abort", a)), l = Ha(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: m,
          cleanup: a
        }), y(
          this._fragmentFiber.child,
          !1,
          Ly,
          e,
          m,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Ly(e, t, n, l) {
    return J(e).addEventListener(
      t,
      n,
      l
    ), !1;
  }
  $t.prototype.removeEventListener = function(e, t, n) {
    var l = this._eventListeners;
    if (l !== null && (t = vv(
      l,
      e,
      t,
      n
    ), t !== -1)) {
      var a = l[t];
      n = a.attachedListener;
      var u = a.cleanup;
      a = Ha(a.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        qy,
        e,
        n,
        a
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function qy(e, t, n, l) {
    return J(e).removeEventListener(
      t,
      n,
      l
    ), !1;
  }
  function Ha(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function mv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function vv(e, t, n, l) {
    if (e.length === 0) return -1;
    l = mv(l);
    for (var a = 0; a < e.length; a++) {
      var u = e[a];
      if (u.type === t && u.listener === n && mv(u.optionsOrUseCapture) === l)
        return a;
    }
    return -1;
  }
  $t.prototype.dispatchEvent = function(e) {
    var t = z(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = J(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var a = 0; a < n.length; a++) {
          var u = n[a];
          l.addEventListener(
            u.type,
            u.attachedListener,
            Ha(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), n)
        for (a = 0; a < n.length; a++)
          u = n[a], l.removeEventListener(
            u.type,
            u.attachedListener,
            Ha(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, $t.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      hv,
      e,
      void 0,
      void 0
    );
  };
  function hv(e, t) {
    return e.tag === 6 ? !1 : (e = J(e), Fy(e, t));
  }
  $t.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      Vr,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !hv(t[n], e); n--) ;
  };
  function Vr(e, t) {
    return t.push(e), !1;
  }
  $t.prototype.blur = function() {
    var e = z(
      this._fragmentFiber
    );
    e !== null && (e = J(e), e = Ru(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      ky,
      e,
      void 0,
      void 0
    ));
  };
  function ky(e, t) {
    return e.tag === 6 ? !1 : (e = J(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  $t.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Gy,
      e,
      void 0,
      void 0
    );
  };
  function Gy(e, t) {
    return e.tag === 6 || (e = J(e), t.observe(e)), !1;
  }
  $t.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        Yy,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < vn.length; n++) {
        var l = vn[n];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : vn[t++] = l;
      }
      vn.length = t;
    }
  };
  function Yy(e, t) {
    return e.tag === 6 || (e = J(e), t.unobserve(e)), !1;
  }
  var vn = [], Xr = !1;
  function Vy(e, t, n) {
    vn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), Xr || (Xr = !0, Wy(function() {
      Xr = !1;
      var l = vn;
      vn = [];
      for (var a = 0; a < l.length; a++) {
        var u = l[a];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  $t.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      Xy,
      e,
      void 0,
      void 0
    ), e;
  };
  function Xy(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = J(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  $t.prototype.getRootNode = function(e) {
    var t = z(
      this._fragmentFiber
    );
    return t === null ? this : J(t).getRootNode(e);
  }, $t.prototype.compareDocumentPosition = function(e) {
    var t = z(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    y(
      this._fragmentFiber.child,
      !1,
      Vr,
      n,
      void 0,
      void 0
    );
    var l = J(t);
    if (n.length === 0) {
      if (n = l, w(this._fragmentFiber)) {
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
      var a = l = n.compareDocumentPosition(e);
      return n === e ? a = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = G(t)[1], n === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (e = J(n).compareDocumentPosition(
        e
      ), a = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = J(n[0]), a = J(n[n.length - 1]);
    var u = w(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var r = t.compareDocumentPosition(e), m = a.compareDocumentPosition(e), b = r & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = l && u && r & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && a === e || b || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && a === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : r, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Qy(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Qy(e, t, n, l, a) {
    var u = Ol(a);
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
        return u = a.ownerDocument, a === u || a === u.documentElement || a === u.body;
      e: {
        for (u = t, t = z(t); u !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === n) && (t = P(
      n,
      u,
      le
    ), t === null ? t = !1 : (y(
      t,
      !0,
      R,
      u,
      n
    ), u = se, se = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = P(
      l,
      u,
      le
    ), t === null ? t = !1 : (y(
      t,
      !0,
      V,
      u,
      l
    ), u = se, h = se = null, t = u !== null)), t) : !1;
  }
  function gv(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  $t.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(s(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      Vr,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var l = G(
        this._fragmentFiber
      );
      if (l = n ? l[1] || l[0] || z(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = J(l), gv(e, n);
        return;
      }
      if (l = J(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          n = "host" in l ? l.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = n ? t.length - 1 : 0; l !== (n ? -1 : t.length); ) {
      var a = t[l];
      a.tag === 6 ? (a = J(a), gv(a, n)) : J(a).scrollIntoView(e), l += n ? -1 : 1;
    }
  };
  function Zy(e, t) {
    return e = J(e), yv(e, t), !1;
  }
  function yv(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function pv(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var a = n[l];
        e.addEventListener(
          a.type,
          a.attachedListener,
          Ha(a.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var r = 0, m = 0; m < vn.length; m++) {
        var b = vn[m];
        (b.fragmentInstance !== t || b.observer !== u || b.instance !== e) && (vn[r++] = b);
      }
      vn.length = r, u.observe(e);
    }), yv(e, t));
  }
  function Ky(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var a = n[l];
        e.removeEventListener(
          a.type,
          a.attachedListener,
          Ha(a.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? Vy(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Qr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Qr(n), Wu(n);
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
  function Iy(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var a = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Ja])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== a.rel || e.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || e.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || e.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (a.src == null ? null : a.src) || e.getAttribute("type") !== (a.type == null ? null : a.type) || e.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = an(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Jy(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = an(e.nextSibling), e === null)) return null;
    return e;
  }
  function bv(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = an(e.nextSibling), e === null)) return null;
    return e;
  }
  function Zr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Kr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function $y(e, t) {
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
  function an(e) {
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
  var Ir = null;
  function Sv(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return an(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Ev(e) {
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
  function Fy(e, t) {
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
  function Wy(e) {
    cv(function() {
      cv(function(t) {
        return e(t);
      });
    });
  }
  function Tv(e, t, n) {
    switch (t = Ru(n), e) {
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
  function _v(e, t, n) {
    for (var l in n) {
      var a = n[l];
      n.hasOwnProperty(l) && a != null && Ye(e, t, l, null, Ny, a);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === yn && (e.onclick = null), Wu(e);
  }
  function Jr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Wu(e);
  }
  var un = /* @__PURE__ */ new Map(), Av = /* @__PURE__ */ new Set();
  function zu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Xn = oe.d;
  oe.d = {
    f: Py,
    r: e0,
    D: t0,
    C: n0,
    L: l0,
    m: a0,
    X: i0,
    S: u0,
    M: c0
  };
  function Py() {
    var e = Xn.f(), t = tc();
    return e || t;
  }
  function e0(e) {
    var t = ta(e);
    t !== null && t.tag === 5 && t.type === "form" ? Cd(t) : Xn.r(e);
  }
  var Ba = typeof document > "u" ? null : document;
  function xv(e, t, n) {
    var l = Ba;
    if (l && typeof t == "string" && t) {
      var a = Ft(t);
      a = 'link[rel="' + e + '"][href="' + a + '"]', typeof n == "string" && (a += '[crossorigin="' + n + '"]'), Av.has(a) || (Av.add(a), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(a) === null && (t = l.createElement("link"), St(t, "link", e), st(t), l.head.appendChild(t)));
    }
  }
  function t0(e) {
    Xn.D(e), xv("dns-prefetch", e, null);
  }
  function n0(e, t) {
    Xn.C(e, t), xv("preconnect", e, t);
  }
  function l0(e, t, n) {
    Xn.L(e, t, n);
    var l = Ba;
    if (l && e && t) {
      var a = 'link[rel="preload"][as="' + Ft(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (a += '[imagesrcset="' + Ft(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (a += '[imagesizes="' + Ft(
        n.imageSizes
      ) + '"]')) : a += '[href="' + Ft(e) + '"]';
      var u = a;
      switch (t) {
        case "style":
          u = La(e);
          break;
        case "script":
          u = qa(e);
      }
      if (!(un.has(u) || (e = k(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), un.set(u, e), l.querySelector(a) !== null || t === "style" && l.querySelector(Uu(u)) || t === "script" && l.querySelector(wu(u))))) {
        var r = l.createElement("link");
        St(r, "link", e), t === "style" && (r[Fu] = !0, r.onload = r.onerror = function() {
          Bo(r);
        }), st(r), l.head.appendChild(r);
      }
    }
  }
  function a0(e, t) {
    Xn.m(e, t);
    var n = Ba;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", a = 'link[rel="modulepreload"][as="' + Ft(l) + '"][href="' + Ft(e) + '"]', u = a;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = qa(e);
      }
      if (!un.has(u) && (e = k({ rel: "modulepreload", href: e }, t), un.set(u, e), n.querySelector(a) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(wu(u)))
              return;
        }
        l = n.createElement("link"), St(l, "link", e), st(l), n.head.appendChild(l);
      }
    }
  }
  function u0(e, t, n) {
    Xn.S(e, t, n);
    var l = Ba;
    if (l && e) {
      var a = na(l).hoistableStyles, u = La(e);
      t = t || "default";
      var r = a.get(u);
      if (!r) {
        var m = { loading: 0, preload: null };
        if (r = l.querySelector(
          Uu(u)
        ))
          m.loading = 5;
        else {
          e = k(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = un.get(u)) && $r(e, n);
          var b = r = l.createElement("link");
          st(b), St(b, "link", e), b._p = new Promise(function(N, D) {
            b.onload = N, b.onerror = D;
          }), b.addEventListener("load", function() {
            m.loading |= 1;
          }), b.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, sc(r, t, l);
        }
        r = {
          type: "stylesheet",
          instance: r,
          count: 1,
          state: m
        }, a.set(u, r);
      }
    }
  }
  function i0(e, t) {
    Xn.X(e, t);
    var n = Ba;
    if (n && e) {
      var l = na(n).hoistableScripts, a = qa(e), u = l.get(a);
      u || (u = n.querySelector(wu(a)), u || (e = k({ src: e, async: !0 }, t), (t = un.get(a)) && Fr(e, t), u = n.createElement("script"), st(u), St(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(a, u));
    }
  }
  function c0(e, t) {
    Xn.M(e, t);
    var n = Ba;
    if (n && e) {
      var l = na(n).hoistableScripts, a = qa(e), u = l.get(a);
      u || (u = n.querySelector(wu(a)), u || (e = k({ src: e, async: !0, type: "module" }, t), (t = un.get(a)) && Fr(e, t), u = n.createElement("script"), st(u), St(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(a, u));
    }
  }
  function Cv(e, t, n, l) {
    var a = (a = sn.current) ? zu(a) : null;
    if (!a) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = La(n.href), t = na(
          a
        ).hoistableStyles, l = t.get(n), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = La(n.href);
          var u = na(
            a
          ).hoistableStyles, r = u.get(e);
          if (r || (a = a.ownerDocument || a, r = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, r), (u = a.querySelector(
            Uu(e)
          )) ? u._p || (r.instance = u, r.state.loading = 5) : (u = un.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, un.set(e, u)), s0(
            a,
            e,
            u,
            r.state
          ))), t && l === null)
            throw Error(s(528, ""));
          return r;
        }
        if (t && l !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = qa(n), t = na(
          a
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
  function La(e) {
    return 'href="' + Ft(e) + '"';
  }
  function Uu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Nv(e) {
    return k({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function s0(e, t, n, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Fu] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Fu] = !0, t.onload = t.onerror = Bo.bind(null, t), St(t, "link", n), st(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function qa(e) {
    return '[src="' + Ft(e) + '"]';
  }
  function wu(e) {
    return "script[async]" + e;
  }
  function Mv(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + Ft(n.href) + '"]'
          );
          if (l)
            return t.instance = l, st(l), l;
          var a = k({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), st(l), St(l, "style", a), sc(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          a = La(n.href);
          var u = e.querySelector(
            Uu(a)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, st(u), u;
          l = Nv(n), (a = un.get(a)) && $r(l, a), u = (e.ownerDocument || e).createElement("link"), st(u);
          var r = u;
          return r._p = new Promise(function(m, b) {
            r.onload = m, r.onerror = b;
          }), St(u, "link", l), t.state.loading |= 4, sc(u, n.precedence, e), t.instance = u;
        case "script":
          return u = qa(n.src), (a = e.querySelector(
            wu(u)
          )) ? (t.instance = a, st(a), a) : (l = n, (a = un.get(u)) && (l = k({}, n), Fr(l, a)), e = e.ownerDocument || e, a = e.createElement("script"), st(a), St(a, "link", l), e.head.appendChild(a), t.instance = a);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, sc(l, n.precedence, e));
    return t.instance;
  }
  function sc(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = l.length ? l[l.length - 1] : null, u = a, r = 0; r < l.length; r++) {
      var m = l[r];
      if (m.dataset.precedence === t) u = m;
      else if (u !== a) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function $r(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Fr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var rc = null;
  function Ov(e, t, n) {
    if (rc === null) {
      var l = /* @__PURE__ */ new Map(), a = rc = /* @__PURE__ */ new Map();
      a.set(n, l);
    } else
      a = rc, l = a.get(n), l || (l = /* @__PURE__ */ new Map(), a.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), a = 0; a < n.length; a++) {
      var u = n[a];
      if (!(u[Ja] || u[ht] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var r = u.getAttribute(t) || "";
        r = e + r;
        var m = l.get(r);
        m ? m.push(u) : l.set(r, [u]);
      }
    }
    return l;
  }
  function Wr(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function r0(e, t, n) {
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
  function Dv(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Rv(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function zv(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Uv(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += zv(t), e.suspenseyImages.push(t)), e = d0.bind(e), t.decode().then(e, e));
  }
  function o0(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var a = La(l.href), u = t.querySelector(
          Uu(a)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = ju.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, st(u);
          return;
        }
        u = t.ownerDocument || t, l = Nv(l), (a = un.get(a)) && $r(l, a), u = u.createElement("link"), st(u);
        var r = u;
        r._p = new Promise(function(m, b) {
          r.onload = m, r.onerror = b;
        }), St(u, "link", l), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = ju.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var oc = 0;
  function f0(e, t) {
    return e.stylesheets && e.count === 0 && dc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && dc(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && oc === 0 && (oc = 62500 * Oy());
      var a = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && dc(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > oc ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(a);
      };
    } : null;
  }
  function wv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) dc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function ju() {
    this.count--, wv(this);
  }
  function d0() {
    this.imgCount--, wv(this);
  }
  var fc = null;
  function dc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, fc = /* @__PURE__ */ new Map(), t.forEach(m0, e), fc = null, ju.call(e));
  }
  function m0(e, t) {
    if (!(t.state.loading & 4)) {
      var n = fc.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), fc.set(e, n);
        for (var a = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < a.length; u++) {
          var r = a[u];
          (r.nodeName === "LINK" || r.getAttribute("media") !== "not all") && (n.set(r.dataset.precedence, r), l = r);
        }
        l && n.set(null, l);
      }
      a = t.instance, r = a.getAttribute("data-precedence"), u = n.get(r) || l, u === l && n.set(null, a), n.set(r, a), this.count++, l = ju.bind(this), a.addEventListener("load", l), a.addEventListener("error", l), u ? u.parentNode.insertBefore(a, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(a, e.firstChild)), t.state.loading |= 4;
    }
  }
  var ka = {
    $$typeof: ge,
    Provider: null,
    Consumer: null,
    _currentValue: we,
    _currentValue2: we,
    _threadCount: 0
  };
  function v0(e, t, n, l, a, u, r, m, b) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = zc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = zc(0), this.hiddenUpdates = zc(null), this.identifierPrefix = l, this.onUncaughtError = a, this.onCaughtError = u, this.onRecoverableError = r, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function jv(e, t, n, l, a, u, r, m, b, N, D, B) {
    return e = new v0(
      e,
      t,
      n,
      r,
      b,
      N,
      D,
      B,
      m
    ), t = 1, u === !0 && (t |= 24), u = Ht(3, null, null, t), e.current = u, u.stateNode = e, t = ms(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, ys(u), e;
  }
  function Hv(e) {
    return e ? (e = da, e) : da;
  }
  function Bv(e, t, n, l, a, u) {
    a = Hv(a), l.context === null ? l.context = a : l.pendingContext = a, l = al(t), l.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = ul(e, l, t), n !== null && (kt(n, e, t), du(n, e, t));
  }
  function Lv(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Pr(e, t) {
    Lv(e, t), (e = e.alternate) && Lv(e, t);
  }
  function qv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ul(e, 67108864);
      t !== null && kt(t, e, 67108864), Pr(e, 67108864);
    }
  }
  function kv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Jt();
      t = Uc(t);
      var n = Ul(e, t);
      n !== null && kt(n, e, t), Pr(e, t);
    }
  }
  var Ga = !0;
  function h0(e, t, n, l) {
    var a = $.T;
    $.T = null;
    var u = oe.p;
    try {
      oe.p = 2, eo(e, t, n, l);
    } finally {
      oe.p = u, $.T = a;
    }
  }
  function g0(e, t, n, l) {
    var a = $.T;
    $.T = null;
    var u = oe.p;
    try {
      oe.p = 8, eo(e, t, n, l);
    } finally {
      oe.p = u, $.T = a;
    }
  }
  function eo(e, t, n, l) {
    if (Ga) {
      var a = to(l);
      if (a === null)
        jr(
          e,
          t,
          l,
          mc,
          n
        ), Yv(e, l);
      else if (p0(
        a,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (Yv(e, l), t & 4 && -1 < y0.indexOf(e)) {
        for (; a !== null; ) {
          var u = ta(a);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var r = Ml(u.pendingLanes);
                  if (r !== 0) {
                    var m = u;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; r; ) {
                      var b = 1 << 31 - Yt(r);
                      m.entanglements[1] |= b, r &= ~b;
                    }
                    Nn(u), (Be & 6) === 0 && (Wi = vt() + 500, Mu(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = Ul(u, 2), m !== null && kt(m, u, 2), tc(), Pr(u, 2);
            }
          if (u = to(l), u === null && jr(
            e,
            t,
            l,
            mc,
            n
          ), u === a) break;
          a = u;
        }
        a !== null && l.stopPropagation();
      } else
        jr(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function to(e) {
    return e = kc(e), no(e);
  }
  var mc = null;
  function no(e) {
    if (mc = null, e = Ol(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = v(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return mc = e, null;
  }
  function Gv(e) {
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
        switch (Xa()) {
          case Qa:
            return 2;
          case gn:
            return 8;
          case wt:
          case Pl:
            return 32;
          case Za:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var lo = !1, yl = null, pl = null, bl = null, Hu = /* @__PURE__ */ new Map(), Bu = /* @__PURE__ */ new Map(), Sl = [], y0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Yv(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        yl = null;
        break;
      case "dragenter":
      case "dragleave":
        pl = null;
        break;
      case "mouseover":
      case "mouseout":
        bl = null;
        break;
      case "pointerover":
      case "pointerout":
        Hu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Bu.delete(t.pointerId);
    }
  }
  function Lu(e, t, n, l, a, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [a]
    }, t !== null && (t = ta(t), t !== null && qv(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function p0(e, t, n, l, a) {
    switch (t) {
      case "focusin":
        return yl = Lu(
          yl,
          e,
          t,
          n,
          l,
          a
        ), !0;
      case "dragenter":
        return pl = Lu(
          pl,
          e,
          t,
          n,
          l,
          a
        ), !0;
      case "mouseover":
        return bl = Lu(
          bl,
          e,
          t,
          n,
          l,
          a
        ), !0;
      case "pointerover":
        var u = a.pointerId;
        return Hu.set(
          u,
          Lu(
            Hu.get(u) || null,
            e,
            t,
            n,
            l,
            a
          )
        ), !0;
      case "gotpointercapture":
        return u = a.pointerId, Bu.set(
          u,
          Lu(
            Bu.get(u) || null,
            e,
            t,
            n,
            l,
            a
          )
        ), !0;
    }
    return !1;
  }
  function Vv(e) {
    var t = Ol(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = v(n), t !== null) {
            e.blockedOn = t, wo(e.priority, function() {
              kv(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = g(n), t !== null) {
            e.blockedOn = t, wo(e.priority, function() {
              kv(n);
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
  function vc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = to(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        qc = l, n.target.dispatchEvent(l), qc = null;
      } else
        return t = ta(n), t !== null && qv(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Xv(e, t, n) {
    vc(e) && n.delete(t);
  }
  function b0() {
    lo = !1, yl !== null && vc(yl) && (yl = null), pl !== null && vc(pl) && (pl = null), bl !== null && vc(bl) && (bl = null), Hu.forEach(Xv), Bu.forEach(Xv);
  }
  function hc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, lo || (lo = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      b0
    )));
  }
  var gc = null;
  function Qv(e) {
    gc !== e && (gc = e, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        gc === e && (gc = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], a = e[t + 2];
          if (typeof l != "function") {
            if (no(l || n) === null)
              continue;
            break;
          }
          var u = ta(n);
          u !== null && (e.splice(t, 3), t -= 3, Ls(
            u,
            {
              pending: !0,
              data: a,
              method: n.method,
              action: l
            },
            l,
            a
          ));
        }
      }
    ));
  }
  function Ya(e) {
    function t(b) {
      return hc(b, e);
    }
    yl !== null && hc(yl, e), pl !== null && hc(pl, e), bl !== null && hc(bl, e), Hu.forEach(t), Bu.forEach(t);
    for (var n = 0; n < Sl.length; n++) {
      var l = Sl[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Sl.length && (n = Sl[0], n.blockedOn === null); )
      Vv(n), n.blockedOn === null && Sl.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var a = n[l], u = n[l + 1], r = a[jt] || null;
        if (typeof u == "function")
          r || Qv(n);
        else if (r) {
          var m = null;
          if (u && u.hasAttribute("formAction")) {
            if (a = u, r = u[jt] || null)
              m = r.formAction;
            else if (no(a) !== null) continue;
          } else m = r.action;
          typeof m == "function" ? n[l + 1] = m : (n.splice(l, 3), l -= 3), Qv(n);
        }
      }
  }
  function Zv() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(r) {
            return a = r;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      a !== null && (a(), a = null), l || setTimeout(n, 20);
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
      var l = !1, a = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), a !== null && (a(), a = null);
      };
    }
  }
  function ao(e) {
    this._internalRoot = e;
  }
  yc.prototype.render = ao.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var n = t.current, l = Jt();
    Bv(n, l, e, t, null, null);
  }, yc.prototype.unmount = ao.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Bv(e.current, 2, null, e, null, null), tc(), t[ea] = null;
    }
  };
  function yc(e) {
    this._internalRoot = e;
  }
  yc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Uo();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Sl.length && t !== 0 && t < Sl[n].priority; n++) ;
      Sl.splice(n, 0, e), n === 0 && Vv(e);
    }
  };
  var Kv = o.version;
  if (Kv !== "19.3.1")
    throw Error(
      s(
        527,
        Kv,
        "19.3.1"
      )
    );
  oe.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = A(t), e = e !== null ? S(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var S0 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var pc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!pc.isDisabled && pc.supportsFiber)
      try {
        Nt = pc.inject(
          S0
        ), it = pc;
      } catch {
      }
  }
  return Yu.createRoot = function(e, t) {
    if (!f(e)) throw Error(s(299));
    var n = !1, l = "", a = Hd, u = Bd, r = Ld;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (r = t.onRecoverableError)), t = jv(
      e,
      1,
      !1,
      null,
      null,
      n,
      l,
      null,
      a,
      u,
      r,
      Zv
    ), e[ea] = t.current, wr(e), new ao(t);
  }, Yu.hydrateRoot = function(e, t, n) {
    if (!f(e)) throw Error(s(299));
    var l = !1, a = "", u = Hd, r = Bd, m = Ld, b = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (r = n.onCaughtError), n.onRecoverableError !== void 0 && (m = n.onRecoverableError), n.formState !== void 0 && (b = n.formState)), t = jv(
      e,
      1,
      !0,
      t,
      n ?? null,
      l,
      a,
      b,
      u,
      r,
      m,
      Zv
    ), t.context = Hv(null), n = t.current, l = Jt(), l = Uc(l), a = al(l), a.callback = null, ul(n, a, l), n = l, t.current.lanes = n, Ia(t, n), Nn(t), e[ea] = t.current, wr(e), new yc(t);
  }, Yu.version = "19.3.1", Yu;
}
var fh;
function zb() {
  if (fh) return mo.exports;
  fh = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return i(), mo.exports = Rb(), mo.exports;
}
var Ub = zb();
const wb = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}", jb = 24;
function Hb(i) {
  switch (i) {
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
function Bb(i) {
  var ue;
  const [o, c] = cn.useState(i.initialExpanded ?? !1), [s, f] = cn.useState(!1), [d, v] = cn.useState(!1), [g, p] = cn.useState(!1), [A, S] = cn.useState(""), [y, z] = cn.useState(
    i.initialMessages ?? [
      {
        id: "m3-boot",
        role: "system",
        text: "MVU Core Studio Shadow DOM Shell ready."
      }
    ]
  ), w = cn.useMemo(() => gb(), []), G = cn.useRef(null), I = i.messages ?? y, J = Math.max(4, i.visibleWindowSize ?? jb), se = d ? 0 : Math.max(0, I.length - J), h = se > 0 ? I.slice(I.length - J) : I, R = i.syncStatus ?? "idle", V = Hb(R), le = R === "sync_failed" || I.some((j) => j.role === "assistant" && j.status === "sync_failed"), P = (ue = [...I].reverse().find((j) => j.role === "assistant" && j.status === "sync_failed")) == null ? void 0 : ue.turnUid;
  cn.useEffect(() => {
    i.registerController({
      setExpanded: (j) => {
        var U;
        c(j), (U = i.onExpandChange) == null || U.call(i, j);
      },
      clearMarkdownCache: () => {
        w.clear();
      }
    });
  }, [i.registerController, i.onExpandChange, w]), cn.useEffect(() => {
    if (!o) return;
    const j = window.visualViewport;
    if (!j) return;
    let U = 0;
    const Z = () => {
      U = 0;
      const ge = G.current;
      ge && (ge.style.height = `${Math.round(j.height)}px`, ge.style.top = `${Math.round(j.offsetTop)}px`);
    }, re = () => {
      U === 0 && (U = window.requestAnimationFrame(Z));
    };
    return Z(), j.addEventListener("resize", re), j.addEventListener("scroll", re), () => {
      j.removeEventListener("resize", re), j.removeEventListener("scroll", re), U !== 0 && window.cancelAnimationFrame(U);
    };
  }, [o]);
  const k = (j) => {
    var U;
    c(j), j || f(!1), (U = i.onExpandChange) == null || U.call(i, j);
  }, Q = () => {
    var U;
    const j = A.trim();
    j && (i.messages || z((Z) => [
      ...Z,
      { id: `msg-${Date.now()}-${Z.length}`, role: "user", text: j }
    ]), S(""), (U = i.onSend) == null || U.call(i, j));
  }, be = (j) => {
    rb({
      key: j.key,
      shiftKey: j.shiftKey,
      isComposing: j.nativeEvent.isComposing,
      keyCode: j.keyCode,
      isCoarsePointer: ob(),
      externalKeyboardEnterSend: g
    }) && (j.preventDefault(), Q());
  };
  if (!o) {
    const j = R === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : R === "stale" || R === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ Y.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "aria-label": "Open MVU Core Studio",
        onClick: () => k(!0),
        children: [
          /* @__PURE__ */ Y.jsx("span", { className: j }),
          /* @__PURE__ */ Y.jsx("span", { children: "MVU" })
        ]
      }
    );
  }
  return /* @__PURE__ */ Y.jsxs("div", { ref: G, className: "mvu-overlay", "data-mvu-overlay": "true", children: [
    /* @__PURE__ */ Y.jsxs("header", { className: "mvu-header", children: [
      /* @__PURE__ */ Y.jsxs("div", { className: "mvu-title-group", children: [
        /* @__PURE__ */ Y.jsxs("div", { className: "mvu-title-row", children: [
          /* @__PURE__ */ Y.jsx("h1", { className: "mvu-title", children: "MVU Core Studio" }),
          /* @__PURE__ */ Y.jsx(
            "span",
            {
              className: `mvu-pill mvu-pill-${V.tone}`,
              "data-mvu-sync-badge": R,
              children: V.label
            }
          )
        ] }),
        /* @__PURE__ */ Y.jsx("p", { className: "mvu-subtitle", children: i.hostLabel })
      ] }),
      /* @__PURE__ */ Y.jsxs("div", { className: "mvu-header-actions", children: [
        le && i.onRetryFailed ? /* @__PURE__ */ Y.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm mvu-btn-danger",
            "data-mvu-retry-badge": "true",
            onClick: () => {
              var j;
              return (j = i.onRetryFailed) == null ? void 0 : j.call(i, P);
            },
            children: "重试"
          }
        ) : null,
        /* @__PURE__ */ Y.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm",
            "data-mvu-drawer-open": "true",
            onClick: () => f(!0),
            children: "抽屉"
          }
        ),
        /* @__PURE__ */ Y.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm",
            "data-mvu-collapse": "true",
            onClick: () => k(!1),
            children: "返回酒馆"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ Y.jsx(
      pb,
      {
        summary: i.stageSummary ?? "等待状态初始化…",
        ...i.stageCues ? { cues: i.stageCues } : {},
        ...i.budgetWarning !== void 0 ? { budgetWarning: i.budgetWarning } : {},
        ...i.walNotice !== void 0 ? { walNotice: i.walNotice } : {}
      }
    ),
    /* @__PURE__ */ Y.jsxs("main", { className: "mvu-feed", "data-mvu-feed": "true", children: [
      se > 0 ? /* @__PURE__ */ Y.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ Y.jsxs(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-sm",
          "data-mvu-expand-history": "true",
          onClick: () => v(!0),
          children: [
            "展开更早 ",
            se,
            " 条剧情"
          ]
        }
      ) }) : d && I.length > J ? /* @__PURE__ */ Y.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ Y.jsxs(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-sm",
          "data-mvu-collapse-history": "true",
          onClick: () => v(!1),
          children: [
            "收起历史剧情（仅看最近 ",
            J,
            " 条）"
          ]
        }
      ) }) : null,
      h.map((j) => {
        const U = j.role === "user" ? "mvu-card mvu-card-user" : j.status === "sync_failed" ? "mvu-card mvu-card-failed" : "mvu-card";
        return /* @__PURE__ */ Y.jsxs("article", { className: U, "data-mvu-msg-role": j.role, children: [
          /* @__PURE__ */ Y.jsxs("div", { className: "mvu-card-meta", children: [
            /* @__PURE__ */ Y.jsx("span", { children: j.role }),
            j.status && j.role === "assistant" ? /* @__PURE__ */ Y.jsx("span", { children: j.status === "sync_failed" && i.onRetryFailed ? /* @__PURE__ */ Y.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                onClick: () => {
                  var Z;
                  return (Z = i.onRetryFailed) == null ? void 0 : Z.call(i, j.turnUid);
                },
                children: "同步失败 · 重试"
              }
            ) : j.status }) : null
          ] }),
          /* @__PURE__ */ Y.jsx(yb, { text: j.text, cache: w })
        ] }, j.id);
      })
    ] }),
    /* @__PURE__ */ Y.jsxs("footer", { className: "mvu-composer", children: [
      i.onSwipe ? /* @__PURE__ */ Y.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn",
          "data-mvu-swipe": "true",
          onClick: i.onSwipe,
          children: "重刷"
        }
      ) : null,
      /* @__PURE__ */ Y.jsx(
        "textarea",
        {
          className: "mvu-textarea",
          "data-mvu-input": "true",
          rows: 2,
          value: A,
          placeholder: "输入行动指令…",
          onChange: (j) => S(j.target.value),
          onKeyDown: be
        }
      ),
      /* @__PURE__ */ Y.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-primary",
          "data-mvu-send": "true",
          onClick: Q,
          children: "发送"
        }
      )
    ] }),
    /* @__PURE__ */ Y.jsx(
      bb,
      {
        open: s,
        onClose: () => f(!1),
        ...i.pluginSummaries ? { pluginSummaries: i.pluginSummaries } : {},
        ...i.circuitStates ? { circuitStates: i.circuitStates } : {},
        ...i.onResetCircuit ? { onResetCircuit: i.onResetCircuit } : {},
        ...i.diagnostics ? { diagnostics: i.diagnostics } : {},
        ...i.onClearDiagnostics ? { onClearDiagnostics: i.onClearDiagnostics } : {},
        ...i.walNotice !== void 0 ? { walNotice: i.walNotice } : {},
        externalKeyboardEnterSend: g,
        onToggleExternalKeyboardEnterSend: p
      }
    )
  ] });
}
function Lb(i, o) {
  const c = document.createElement("div");
  c.id = "mvu-core-studio-shadow-host", c.setAttribute("data-mvu-shadow-host", "true"), i.appendChild(c);
  const s = c.attachShadow({ mode: "open" }), f = document.createElement("style");
  f.textContent = wb, s.appendChild(f);
  const d = document.createElement("div");
  d.setAttribute("data-mvu-root", "true"), s.appendChild(d);
  const v = (z) => {
    z.stopPropagation();
  };
  c.addEventListener("keydown", v, !1), c.addEventListener("keyup", v, !1), c.addEventListener("keypress", v, !1);
  let g = {
    setExpanded: () => {
    },
    clearMarkdownCache: () => {
    }
  }, p = { ...o };
  const A = Ub.createRoot(d), S = () => {
    A.render(
      /* @__PURE__ */ Y.jsx(
        Bb,
        {
          ...p,
          registerController: (z) => {
            g = z;
          }
        }
      )
    );
  };
  S();
  let y = !1;
  return {
    hostElement: c,
    shadowRoot: s,
    setExpanded(z) {
      y || g.setExpanded(z);
    },
    update(z) {
      y || (p = { ...p, ...z }, S());
    },
    dispose() {
      y || (y = !0, g.clearMarkdownCache(), c.removeEventListener("keydown", v, !1), c.removeEventListener("keyup", v, !1), c.removeEventListener("keypress", v, !1), A.unmount(), c.remove());
    }
  };
}
const qb = "neutral-card-stage-v1";
function kb(i) {
  const o = i.tags && i.tags.length > 0 ? `[${i.tags.join("/")}]` : `[${i.type}]`, c = i.actors.length > 0 ? i.actors.join(",") : "scene", s = Object.entries(i.deltas).map(([f, d]) => `${f}=${String(d)}`).join(" ");
  return `${o} ${c}${s ? ` (${s})` : ""}`;
}
function Dh(i = 12) {
  const o = Math.max(1, i);
  let c = null;
  const s = [];
  let f = 0;
  return {
    id: qb,
    name: "Neutral Card Stage (V1)",
    socketVersion: x0,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !1,
      supportsAnimatedTransitions: !1
    },
    onFrame(d) {
      c = d;
    },
    onCues(d, v) {
      for (const g of d)
        f++, s.push({
          seq: f,
          worldId: v.worldId,
          cue: g,
          headline: kb(g)
        });
      s.length > o && s.splice(0, s.length - o);
    },
    reset() {
      c = null, s.length = 0;
    },
    dispose() {
      c = null, s.length = 0;
    },
    getLatestFrame: () => c,
    getCueLog: () => [...s]
  };
}
function Gb(i = Dh()) {
  const o = /* @__PURE__ */ new Map();
  o.set(i.id, i);
  let c = i.id;
  const s = () => o.get(c) ?? i;
  return {
    register(f) {
      o.set(f.id, f);
    },
    setActive(f) {
      return o.has(f) ? (c = f, !0) : !1;
    },
    getActive: s,
    listIds() {
      return [...o.keys()];
    },
    dispatchFrame(f) {
      var d, v;
      try {
        (v = (d = s()).onFrame) == null || v.call(d, f);
      } catch {
      }
    },
    dispatchCues(f, d) {
      var v, g;
      if (f.length !== 0)
        try {
          (g = (v = s()).onCues) == null || g.call(v, f, d);
        } catch {
        }
    },
    resetActive() {
      var f, d;
      try {
        (d = (f = s()).reset) == null || d.call(f);
      } catch {
      }
    },
    disposeAll() {
      var f;
      for (const d of o.values())
        try {
          (f = d.dispose) == null || f.call(d);
        } catch {
        }
      o.clear();
    }
  };
}
const Yb = {
  subApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1
}, Rh = /* @__PURE__ */ new WeakMap();
function dh() {
  if (typeof globalThis.AbortController != "function")
    return Ao();
  const i = new globalThis.AbortController(), o = /* @__PURE__ */ new Map(), c = {
    get aborted() {
      return i.signal.aborted;
    },
    get reason() {
      return i.signal.reason;
    },
    addEventListener(s, f) {
      const d = () => f();
      o.set(f, d), i.signal.addEventListener("abort", d, { once: !0 });
    },
    removeEventListener(s, f) {
      const d = o.get(f);
      d && (i.signal.removeEventListener("abort", d), o.delete(f));
    }
  };
  return Rh.set(c, i.signal), {
    signal: c,
    abort(s) {
      i.abort(s);
    }
  };
}
function Vb(i) {
  return Rh.get(i);
}
function Gt(i) {
  return typeof i != "object" || i === null || Array.isArray(i) ? null : Object.prototype.toString.call(i) === "[object Object]" ? i : null;
}
function xc(i, o) {
  if (!i) return;
  const c = i[o];
  return typeof c == "string" && c.trim().length > 0 ? c.trim() : void 0;
}
function zh(i) {
  const o = Gt(i.extensionSettings), c = Gt(o == null ? void 0 : o[Nc]);
  if (!c) return Yb;
  const s = typeof c.subApiProfileId == "string" ? c.subApiProfileId.trim() : "", f = !!c.externalKeyboardEnterSend, d = Gt(c.expandedByCharacter), v = {};
  if (d)
    for (const [g, p] of Object.entries(d))
      typeof p == "boolean" && (v[g] = p);
  return {
    subApiProfileId: s,
    expandedByCharacter: v,
    externalKeyboardEnterSend: f
  };
}
function Xb(i, o) {
  const c = zh(i), s = {
    subApiProfileId: o.subApiProfileId ?? c.subApiProfileId,
    expandedByCharacter: o.expandedByCharacter ?? c.expandedByCharacter,
    externalKeyboardEnterSend: o.externalKeyboardEnterSend ?? c.externalKeyboardEnterSend
  }, f = Gt(i.extensionSettings);
  return f && (f[Nc] = {
    subApiProfileId: s.subApiProfileId,
    expandedByCharacter: { ...s.expandedByCharacter },
    externalKeyboardEnterSend: s.externalKeyboardEnterSend
  }), typeof i.saveSettingsDebounced == "function" && i.saveSettingsDebounced(), s;
}
function mh(i) {
  return typeof i.characterId == "number" || typeof i.characterId == "string" ? String(i.characterId) : "default";
}
function yo(i, o, c) {
  let s = o;
  if (s === void 0 && Array.isArray(i.characters) && i.characterId !== void 0) {
    const v = typeof i.characterId == "number" ? i.characterId : Number.parseInt(i.characterId, 10);
    Number.isInteger(v) && v >= 0 && v < i.characters.length && (s = i.characters[v]);
  }
  const f = s !== void 0 ? Tp(s) : null, d = c !== void 0 ? _p(c) : null;
  return Ap({
    ...f && f.ok ? { card: f.data } : {},
    ...d && d.ok ? { worldbook: d.data } : {}
  });
}
function Qb(i, o) {
  const c = xc(i, "mvu_state_payload");
  return c ? o.decode(c) : null;
}
function Zb(i, o, c) {
  const s = [], f = [], d = [], v = /* @__PURE__ */ new Map(), g = [];
  for (let p = 0; p < i.length; p++) {
    const A = i[p];
    if (!A) continue;
    const S = A.is_system ? "system" : A.is_user ? "user" : "assistant", y = typeof A.send_date == "string" ? A.send_date : "", z = typeof A.mes == "string" ? A.mes : "", w = Gt(A.extra);
    let G = xc(w, "mvu_turn_uid");
    if (!G && Array.isArray(A.swipe_info))
      for (const ue of A.swipe_info) {
        const j = Gt(ue == null ? void 0 : ue.extra), U = xc(j, "mvu_turn_uid");
        if (U) {
          G = U;
          break;
        }
      }
    if (G || (G = Cc("turn", `${c}|${p}|${y}`)), S !== "assistant") {
      const ue = {
        turnUid: G,
        role: S,
        status: "idle",
        content: z,
        state: null,
        sendDate: y
      };
      s.push(ue), v.set(G, p), d.push({
        id: `${G}-${p}`,
        role: S,
        text: z,
        turnUid: G
      });
      continue;
    }
    const I = Array.isArray(A.swipes) && A.swipes.length > 0 ? A.swipes : [z], J = typeof A.swipe_id == "number" && A.swipe_id >= 0 && A.swipe_id < I.length ? A.swipe_id : 0, se = /* @__PURE__ */ new Set(), h = [], R = [];
    for (let ue = 0; ue < I.length; ue++) {
      const j = I[ue] ?? "", U = Array.isArray(A.swipe_info) ? A.swipe_info[ue] : void 0, Z = Gt(U == null ? void 0 : U.extra) ?? (ue === J ? w : null), re = typeof (U == null ? void 0 : U.send_date) == "string" && U.send_date.length > 0 ? U.send_date : y;
      let L = xc(Z, "mvu_swipe_uid") ?? "", K = !1;
      (!L || se.has(L)) && (L && se.has(L) && (K = !0, g.push(p)), L = Cc(
        "swipe",
        `${G}|${ue}|${re}|${Mn(j)}`
      )), se.add(L);
      let te = K ? null : Qb(Z, o);
      const ve = Mn(j);
      let ee = "idle";
      te ? te.meta.contentFingerprint !== ve ? ee = "stale" : ee = te.meta.status : K && (ee = "syncing_state", te = null), h.push({
        swipeUid: L,
        mirroredTurnUid: G,
        sendDate: re,
        content: j,
        contentFingerprint: ve,
        status: ee,
        state: te
      }), R.push({
        swipeIndex: ue,
        sendDate: re,
        content: j,
        existingEnvelope: te
      });
    }
    const V = h[J] ?? h[0], le = V ? V.content : z, P = V ? V.state : null, k = V ? V.status : "idle", Q = V ? V.swipeUid : `${G}_s0`, be = {
      turnUid: G,
      role: "assistant",
      status: k,
      content: le,
      state: P,
      activeSwipeUid: Q,
      sendDate: (V == null ? void 0 : V.sendDate) ?? y,
      swipes: h
    };
    s.push(be), v.set(G, p), f.push({
      messageIndex: p,
      role: "assistant",
      sendDate: (V == null ? void 0 : V.sendDate) ?? y,
      content: le,
      activeSwipeIndex: J,
      swipes: R,
      existingEnvelope: P
    }), d.push({
      id: `${G}-${Q}`,
      role: "assistant",
      text: le,
      turnUid: G,
      status: k
    });
  }
  return {
    floors: s,
    hostSnapshots: f,
    shellMessages: d,
    floorIndexToMessageIndex: v,
    detectedShallowCopyIndices: g
  };
}
function vh(i, o, c) {
  var S;
  let s, f = 0;
  if (o.state) {
    const y = c.encode(o.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    s = y.payload, f = y.byteLength;
  }
  const d = o.activeSwipeUid ?? `${o.turnUid}_s0`, v = U0(o.turnUid, d, s);
  Gt(i.extra) || (i.extra = {});
  const g = Gt(i.extra);
  g && (g.mvu_turn_uid = v.mvu_turn_uid, g.mvu_swipe_uid = v.mvu_swipe_uid, v.mvu_state_payload !== void 0 ? g.mvu_state_payload = v.mvu_state_payload : delete g.mvu_state_payload);
  const p = Array.isArray(i.swipes) ? i.swipes.length : 0, A = typeof i.swipe_id == "number" && i.swipe_id >= 0 ? i.swipe_id : 0;
  if (p > 0 || Array.isArray(i.swipe_info)) {
    const y = Math.max(p, ((S = i.swipe_info) == null ? void 0 : S.length) ?? 0, A + 1);
    Array.isArray(i.swipe_info) || (i.swipe_info = []);
    for (let z = 0; z < y; z++) {
      i.swipe_info[z] || (i.swipe_info[z] = {});
      const w = i.swipe_info[z];
      if (!w) continue;
      Gt(w.extra) || (w.extra = {});
      const G = Gt(w.extra);
      G && (G.mvu_turn_uid = o.turnUid, z === A && (G.mvu_swipe_uid = v.mvu_swipe_uid, v.mvu_state_payload !== void 0 ? G.mvu_state_payload = v.mvu_state_payload : delete G.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: f };
}
function Kb(i) {
  if (typeof i == "string") return i;
  const o = Gt(i);
  if (!o) return "";
  if (typeof o.content == "string") return o.content;
  if (typeof o.text == "string") return o.text;
  if (Array.isArray(o.choices) && o.choices.length > 0) {
    const c = Gt(o.choices[0]), s = Gt(c == null ? void 0 : c.message);
    if (typeof (s == null ? void 0 : s.content) == "string") return s.content;
    if (typeof (c == null ? void 0 : c.text) == "string") return c.text;
  }
  return "";
}
function Ib(i) {
  return async (o) => {
    if (o.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const c = i.getFreshContext(), f = i.getSettings().subApiProfileId;
    if (f.length > 0 && c.ConnectionManagerRequestService && typeof c.ConnectionManagerRequestService.sendRequest == "function") {
      const v = Vb(o.signal), g = {
        stream: !1,
        extractData: !0,
        includePreset: !1,
        ...v ? { signal: v } : {}
      }, p = await c.ConnectionManagerRequestService.sendRequest(
        f,
        [
          { role: "system", content: o.systemPrompt },
          { role: "user", content: o.userPrompt }
        ],
        512,
        g
      );
      return {
        rawText: Kb(p),
        channel: "connection_manager"
      };
    }
    const d = c.generateQuietPrompt;
    if (typeof d == "function") {
      const v = await i.runWithQuietReentrancyGuard(
        () => d({
          quietPrompt: `${o.systemPrompt}

${o.userPrompt}`,
          quietToLoud: !1,
          skipWIAN: !0
        })
      );
      return {
        rawText: typeof v == "string" ? v : "",
        channel: "quiet_fallback"
      };
    }
    throw new Error("No SillyTavern sub-API transport available (ConnectionManagerRequestService / generateQuietPrompt missing)");
  };
}
function Jb(i) {
  return i === "swipe" || i === "regenerate" || i === "continue" || i === "impersonate" ? i : "normal";
}
function $b(i) {
  return i.eventTypes ?? i.event_types ?? {};
}
function Fb() {
  return {
    now: () => Date.now(),
    setTimeout: (i, o) => globalThis.setTimeout(i, o),
    clearTimeout: (i) => {
      typeof i == "number" && globalThis.clearTimeout(i);
    }
  };
}
function Ec(i) {
  return typeof i == "number" && Number.isInteger(i) && i >= 0 ? i : typeof i == "string" && /^\d+$/.test(i) ? Number.parseInt(i, 10) : null;
}
function Wb(i, o) {
  const c = typeof i == "function" ? i : () => i, s = o && typeof o == "object" && "nodeType" in o ? { mountTarget: o } : o ?? {}, f = Nc, d = s.scheduler ?? Fb(), v = Oc(), g = c();
  let p = yo(g);
  const A = yh({
    createAbortController: dh
  }), S = sp({
    world: p,
    codec: v,
    tokenManager: A
  }), y = Mh(), z = Cb(), w = Gb(Dh()), G = /* @__PURE__ */ new Map(), I = [];
  let J = 0, se = !1, h = [], R = /* @__PURE__ */ new Map(), V = [], le = [], P = !1, k = "idle", Q = `WAL 就绪 (${z.getBackend()})`;
  const be = async (X) => {
    J++;
    try {
      return await X();
    } finally {
      J--;
    }
  }, ue = () => zh(c()), j = (X) => Xb(c(), X), U = Ib({
    getFreshContext: c,
    getSettings: ue,
    runWithQuietReentrancyGuard: be
  }), Z = eb({
    scheduler: d,
    createAbortController: dh,
    requestSubApi: U,
    debounceMs: s.debounceMs ?? Mc,
    ...s.timeoutMs !== void 0 ? { timeoutMs: s.timeoutMs } : {},
    ...s.maxRetries !== void 0 ? { maxRetries: s.maxRetries } : {},
    diagnostics: y,
    validateToken: (X) => A.validate(X)
  }), re = (X) => {
    const ce = c();
    typeof ce.setExtensionPrompt == "function" && ce.setExtensionPrompt(f, X, 1, 0);
  }, ge = (X) => {
    if (S.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const ce = S.formatSummaries(X), pe = Object.values(ce).filter((De) => De.length > 0);
    return pe.length > 0 ? pe.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, L = () => {
    const X = _c(h, "normal", h.length);
    return ge(X.ancestorState);
  }, K = () => {
    const X = _c(h, "normal", h.length);
    return S.formatSummaries(X.ancestorState);
  }, te = () => Object.values(S.getCircuitStates());
  let ve = null;
  const ee = () => {
    const X = L();
    w.dispatchFrame({
      world: p,
      summary: X,
      cues: le,
      budgetWarning: P,
      walNotice: Q
    }), ve == null || ve.update({
      messages: [...V],
      stageSummary: X,
      stageCues: le,
      budgetWarning: P,
      syncStatus: k,
      pluginSummaries: K(),
      circuitStates: te(),
      diagnostics: y.list(),
      walNotice: Q
    });
  }, Ue = () => {
    V = h.map((X, ce) => ({
      id: `${X.turnUid}-${X.activeSwipeUid ?? ce}`,
      role: X.role,
      text: X.content,
      turnUid: X.turnUid,
      ...X.role === "assistant" ? { status: X.status } : {}
    }));
  }, Te = () => {
    const X = c(), ce = X.chatId ?? "default-chat", pe = Array.isArray(X.chat) ? X.chat : [], De = Zb(pe, v, ce);
    return h = [...De.floors], R = new Map(De.floorIndexToMessageIndex), V = [...De.shellMessages], { chatId: ce, hostSnapshots: De.hostSnapshots };
  }, He = async () => {
    const X = c();
    typeof X.saveChat == "function" ? await X.saveChat() : typeof X.saveChatConditional == "function" && await X.saveChatConditional();
  }, E = (X) => {
    S.registerPlugin(X), G.set(X.id, {
      id: X.id,
      extractionSpec: X.extractionSpec
    }), ee();
  }, q = (X) => {
    const ce = S.unregisterPlugin(X);
    return G.delete(X), ce && ee(), ce;
  };
  s.registerDefaultPlugin !== !1 && E(sb());
  const F = async (X, ce = {}) => {
    if (se) return null;
    const pe = c(), mt = (Array.isArray(pe.chat) ? pe.chat : [])[X];
    if (!mt || mt.is_user || mt.is_system)
      return null;
    const xt = Te(), Ie = h.findIndex((Nt) => R.get(Nt.turnUid) === X);
    if (Ie < 0) return null;
    const qe = h[Ie];
    if (!qe || qe.role !== "assistant") return null;
    const Ct = qe.activeSwipeUid ?? `${qe.turnUid}_s0`, Nl = _c(h, "regenerate", Ie), vt = ge(Nl.ancestorState);
    h[Ie] = bc(qe, Ct, "syncing_state", null), k = "syncing_state", Ue(), ee();
    const Xa = A.issueToken({
      floorTurnUid: qe.turnUid,
      swipeUid: Ct
    }), Qa = {
      ancestorSummary: vt,
      latestStory: qe.content,
      plugins: [...G.values()],
      token: Xa
    }, gn = ce.debounced ? await Z.scheduleDebounced(Qa) : await Z.executeNow(Qa);
    if (se || !A.validate(Xa).valid)
      return {
        turnUid: qe.turnUid,
        swipeUid: Ct,
        status: "stale",
        summary: L(),
        cues: le,
        budgetWarning: P,
        subApiResult: gn
      };
    if (!gn.ok) {
      const Nt = gn.floorStatusSuggestion, it = h[Ie];
      return it && (h[Ie] = bc(it, Ct, Nt, null)), k = Nt, Ue(), ee(), {
        turnUid: qe.turnUid,
        swipeUid: Ct,
        status: Nt,
        summary: L(),
        cues: le,
        budgetWarning: P,
        subApiResult: gn
      };
    }
    const wt = S.commitTurn({
      turnUid: qe.turnUid,
      swipeUid: Ct,
      content: qe.content,
      updatedAtMs: d.now(),
      ancestorState: Nl.ancestorState,
      rawDeltas: gn.deltas,
      token: Xa
    });
    if (wt.status !== "committed" || !wt.envelope) {
      const Nt = wt.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", it = h[Ie];
      return it && (h[Ie] = bc(it, Ct, Nt, null)), k = Nt, Ue(), ee(), {
        turnUid: qe.turnUid,
        swipeUid: Ct,
        status: Nt,
        summary: L(),
        cues: le,
        budgetWarning: P,
        subApiResult: gn
      };
    }
    const Pl = bc(
      h[Ie] ?? qe,
      Ct,
      "committed",
      wt.envelope
    );
    h[Ie] = Pl, le = wt.stageCues, P = wt.budgetWarning, k = "committed";
    const Za = c(), Zu = Array.isArray(Za.chat) ? Za.chat[X] : void 0;
    Zu && vh(Zu, Pl, v).ok && await He();
    const Rc = rp(
      xt.chatId,
      Pl.sendDate ?? new Date(d.now()).toISOString(),
      Pl.content,
      wt.envelope,
      d.now()
    );
    return await z.append(Rc), Q = `WAL 已写入 (${z.getBackend()})`, Ue(), ee(), {
      turnUid: qe.turnUid,
      swipeUid: Ct,
      status: "committed",
      summary: L(),
      cues: wt.stageCues,
      budgetWarning: wt.budgetWarning,
      subApiResult: gn
    };
  }, ne = async (X) => {
    const ce = R.get(X);
    return ce === void 0 ? null : F(ce, { debounced: !1 });
  }, x = async (X, ce) => {
    const pe = await z.recoverForChat(X, ce);
    if (pe.recoveries.length > 0) {
      const De = c(), mt = Array.isArray(De.chat) ? De.chat : [];
      let xt = !1;
      for (const Ie of pe.recoveries) {
        const qe = mt[Ie.messageIndex];
        if (!qe) continue;
        const Ct = {
          turnUid: Ie.entry.envelope.meta.turnUid,
          content: typeof qe.mes == "string" ? qe.mes : "",
          state: Ie.entry.envelope,
          activeSwipeUid: Ie.entry.envelope.meta.swipeUid,
          sendDate: Ie.entry.sendDate
        };
        vh(qe, Ct, v).ok && (xt = !0);
      }
      xt && (await He(), Te()), Q = `WAL 已补写恢复 ${pe.recoveries.length} 条状态`, ee();
    }
    return pe;
  }, me = (...X) => {
    const ce = typeof X[0] == "string" ? X[0] : "normal", pe = !!X[2], De = Jb(ce), xt = j0({
      dryRun: pe,
      rawType: ce,
      quietReentrancyDepth: J
    });
    if (I.push({
      timestampMs: Date.now(),
      rawType: ce,
      dryRun: pe,
      quietReentrancyDepth: J,
      skippedByGuard: xt,
      argTypes: X.map((qe) => qe === null ? "null" : typeof qe)
    }), xt)
      return;
    const Ie = H0(h, De, h.length);
    if (Ie.clearPrompt || S.listPluginIds().length === 0)
      re("");
    else {
      const qe = S.formatSummaries(Ie.ancestorState), Ct = Object.entries(qe).map(([Nl, vt]) => `[${Nl}] ${vt}`);
      re(Ct.join(`
`));
    }
    De !== "impersonate" && (k = "streaming", ee());
  }, fe = (...X) => {
    const ce = c(), pe = Array.isArray(ce.chat) ? ce.chat : [], De = Ec(X[0]) ?? pe.length - 1;
    De < 0 || De >= pe.length || F(De, { debounced: !1 });
  }, $ = (...X) => {
    const ce = c(), pe = Array.isArray(ce.chat) ? ce.chat : [], De = Ec(X[0]) ?? pe.length - 1;
    if (De < 0 || De >= pe.length) return;
    Te();
    const mt = h.find((xt) => R.get(xt.turnUid) === De);
    if (!(!mt || mt.role !== "assistant")) {
      if (mt.status === "committed" && mt.state) {
        k = "committed", Ue(), ee();
        return;
      }
      F(De, { debounced: !0 });
    }
  }, oe = (...X) => {
    const ce = Ec(X[0]);
    if (ce !== null && ce < h.length) {
      const pe = h[ce];
      pe && (h = [...L0(h, pe.turnUid, d.now()).floors]);
    }
    Te(), ee();
  }, we = (...X) => {
    var mt;
    const ce = Ec(X[0]), pe = c(), De = Array.isArray(pe.chat) ? pe.chat : [];
    if (ce !== null && ce < h.length && De[ce]) {
      const xt = h[ce], Ie = typeof ((mt = De[ce]) == null ? void 0 : mt.mes) == "string" ? De[ce].mes : "";
      if (xt) {
        h = [...B0(h, xt.turnUid, Ie, d.now()).floors], k = "stale", Ue(), ee();
        return;
      }
    }
    Te(), ee();
  }, Ut = () => {
    re(""), A.advanceChatEpoch("chat_changed"), Z.cancelPending();
    const X = c();
    p = yo(X), w.resetActive(), le = [], P = !1, k = "idle";
    const { chatId: ce, hostSnapshots: pe } = Te();
    Q = `切聊已清空注入 (${z.getBackend()})`, ee(), pe.length > 0 && x(ce, pe);
  }, hn = ue(), Tt = mh(g), $e = hn.expandedByCharacter[Tt] ?? !1;
  s.mountTarget && (ve = Lb(s.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V1)",
    initialExpanded: $e,
    messages: V,
    stageSummary: L(),
    stageCues: le,
    pluginSummaries: K(),
    circuitStates: te(),
    diagnostics: y.list(),
    syncStatus: k,
    walNotice: Q,
    onSend: (X) => {
      const ce = c(), pe = typeof document < "u" ? document.getElementById("send_textarea") : null;
      pe instanceof HTMLTextAreaElement && (pe.value = X, pe.dispatchEvent(new Event("input", { bubbles: !0 })));
      const De = typeof document < "u" ? document.getElementById("send_but") : null;
      De instanceof HTMLElement ? De.click() : typeof ce.generate == "function" && ce.generate("normal");
    },
    onSwipe: () => {
      var ce;
      const X = c();
      typeof ((ce = X.swipe) == null ? void 0 : ce.right) == "function" ? X.swipe.right() : typeof X.generate == "function" && X.generate("swipe");
    },
    onRetryFailed: (X) => {
      if (X) {
        ne(X);
        return;
      }
      const ce = [...h].reverse().find((pe) => pe.role === "assistant" && (pe.status === "sync_failed" || pe.status === "stale"));
      ce && ne(ce.turnUid);
    },
    onResetCircuit: (X) => {
      S.resetPluginCircuit(X), ee();
    },
    onClearDiagnostics: () => {
      y.clear(), ee();
    },
    onExpandChange: (X) => {
      const ce = c(), pe = mh(ce), De = ue();
      j({
        expandedByCharacter: {
          ...De.expandedByCharacter,
          [pe]: X
        }
      });
    }
  }));
  const Se = $b(g), _t = Se.GENERATION_STARTED ?? "generation_started", Kn = Se.MESSAGE_RECEIVED ?? "message_received", sn = Se.MESSAGE_SWIPED ?? "message_swiped", xl = Se.MESSAGE_DELETED ?? "message_deleted", Cl = Se.MESSAGE_EDITED ?? "message_edited", On = Se.CHAT_CHANGED ?? "chat_id_changed", At = g.eventSource;
  At && (At.on(_t, me), At.on(Kn, fe), At.on(sn, $), At.on(xl, oe), At.on(Cl, we), At.on(On, Ut));
  const In = Te();
  return ee(), In.hostSnapshots.length > 0 && x(In.chatId, In.hostSnapshots), {
    promptKey: f,
    walStore: z,
    stageRendererRegistry: w,
    registerPlugin: E,
    unregisterPlugin: q,
    getRegisteredPluginIds: () => [...G.keys()],
    registerStageRenderer: (X) => w.register(X),
    setActiveStageRenderer: (X) => w.setActive(X),
    getFloors: () => [...h],
    getActiveSummary: L,
    getCircuitStates: te,
    getDiagnostics: () => y.list(),
    clearDiagnostics: () => {
      y.clear(), ee();
    },
    getSettings: ue,
    updateSettings: j,
    getWorldDomain: () => p,
    loadWorldDomain: (X, ce) => (p = yo(c(), X, ce), ee(), p),
    getRecordedGenerations: () => [...I],
    setPromptContext: re,
    runWithQuietReentrancyGuard: be,
    syncAssistantFloor: F,
    retryFailedFloor: ne,
    recoverChatWal: x,
    dispose: () => {
      if (!se) {
        if (se = !0, re(""), A.dispose(), Z.dispose(), S.dispose(), At) {
          const X = (ce, pe) => {
            typeof At.removeListener == "function" ? At.removeListener(ce, pe) : typeof At.off == "function" && At.off(ce, pe);
          };
          X(_t, me), X(Kn, fe), X(sn, $), X(xl, oe), X(Cl, we), X(On, Ut);
        }
        w.disposeAll(), z.dispose(), ve == null || ve.dispose();
      }
    }
  };
}
let Tc = null;
function Pb() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const i = window.SillyTavern;
  return !i || typeof i.getContext != "function" ? null : (Tc && Tc.dispose(), Tc = Wb(
    () => {
      var o, c;
      return ((c = (o = window.SillyTavern) == null ? void 0 : o.getContext) == null ? void 0 : c.call(o)) ?? {};
    },
    { mountTarget: document.body }
  ), Tc);
}
if (typeof window < "u" && typeof document < "u") {
  const i = () => {
    Pb();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", i) : i();
}
export {
  Yb as DEFAULT_HOST_ST_SETTINGS,
  Pb as bootHostSt,
  Wb as createHostStRuntime,
  dh as createNativeAbortControllerAdapter,
  yo as extractWorldDomainFromStContext,
  Zb as hydrateFloorsFromStChat,
  vh as persistFloorToStMessage,
  zh as readHostStSettings,
  Xb as writeHostStSettings
};

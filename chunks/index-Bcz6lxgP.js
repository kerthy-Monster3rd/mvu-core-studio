const jo = "clock.tick";
const aA = 1;
function Rv(a, i) {
  const o = i == null ? void 0 : i[a.id], r = (o == null ? void 0 : o.enabled) !== void 0 ? o.enabled : a.defaultEnabled, c = typeof (o == null ? void 0 : o.content) == "string", f = c ? o.content : a.content, d = (o == null ? void 0 : o.enabled) !== void 0 && o.enabled !== a.defaultEnabled || c && o.content !== a.content;
  return { section: a, enabled: r, content: f, isCustomized: d };
}
function sd() {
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
    const r = a.charCodeAt(o);
    if (r <= 127)
      i += 1;
    else if (r <= 2047)
      i += 2;
    else if (r >= 55296 && r <= 56319) {
      const c = o + 1 < a.length ? a.charCodeAt(o + 1) : 0;
      c >= 56320 && c <= 57343 ? (i += 4, o++) : i += 3;
    } else r >= 56320 && r <= 57343, i += 3;
  }
  return i;
}
const Sx = 8 * 1024, Ex = 16 * 1024, Ws = "mvu_core_studio", Cx = 3, eu = 600, ud = 3, Wf = 6, _x = 1;
function jv(a, i = 2166136261) {
  let o = i >>> 0;
  for (let r = 0; r < a.length; r++)
    o ^= a.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
}
function Go(a, i = 2166136261) {
  return jv(a, i).toString(16).padStart(8, "0");
}
function Ax(a) {
  return a.replace(/\r\n?/g, `
`).trim();
}
function xn(a) {
  const i = Ax(a), o = Go(i, 2166136261), r = Go(`${i.length}${i}`, 2654435769);
  return `${o}${r}`;
}
function Tx(a) {
  let i = a >>> 0;
  return () => {
    i = i + 1831565813 >>> 0;
    let o = Math.imul(i ^ i >>> 15, 1 | i);
    return o = o + Math.imul(o ^ o >>> 7, 61 | o) ^ o, ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function Yo(a, i, o = 0) {
  const r = a.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", c = xn(`${r}:${o}:${i}`);
  return `${r}-${c}`;
}
function et(a) {
  if (typeof a != "object" || a === null || Array.isArray(a))
    return !1;
  const i = Object.getPrototypeOf(a);
  return i === Object.prototype || i === null;
}
function wt(a, i = 32) {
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
        for (let v = 0; v < c.length; v++) {
          const h = r(c[v], `${f}[${v}]`, d + 1);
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
      for (const v of g) {
        const h = r(c[v], `${f}.${v}`, d + 1);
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
  return r(a, "$", 0);
}
function Ee(a) {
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
  return o(a), a;
}
function Ve(a, i = 32) {
  const o = wt(a, i);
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
  return r(a);
}
const Nx = "mvu-full-snapshot-v1";
function Mx(a) {
  return a === "idle" || a === "streaming" || a === "syncing_state" || a === "committed" || a === "sync_failed" || a === "stale";
}
function kx(a) {
  if (!et(a))
    return null;
  const i = {};
  for (const o of Object.keys(a)) {
    if (o.length === 0)
      return null;
    const r = a[o];
    if (typeof r != "number" || !Number.isInteger(r) || r < 1)
      return null;
    i[o] = r;
  }
  return i;
}
function Dx(a) {
  if (!et(a))
    return null;
  const i = a.turn, o = a.elapsedHours, r = a.elapsedMinutes;
  return typeof i != "number" || !Number.isInteger(i) || i < 0 || typeof o != "number" || !Number.isFinite(o) || o < 0 || typeof r != "number" || !Number.isFinite(r) || r < 0 ? null : { turn: i, elapsedHours: o, elapsedMinutes: r };
}
function Ox(a) {
  if (!et(a))
    return null;
  const i = a.turnUid, o = a.swipeUid, r = a.contentFingerprint, c = a.status, f = a.updatedAtMs, d = kx(a.schemaVersions);
  if (typeof i != "string" || i.length === 0 || typeof o != "string" || o.length === 0 || typeof r != "string" || r.length === 0 || !Mx(c) || typeof f != "number" || !Number.isFinite(f) || f < 0 || d === null)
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
  let v;
  if (a.logicalClock !== void 0) {
    const h = Dx(a.logicalClock);
    if (h === null)
      return null;
    v = h;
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
    ...v !== void 0 ? { logicalClock: v } : {}
  };
}
function $f(a) {
  if (!et(a))
    return null;
  const i = Ox(a.meta);
  if (i === null)
    return null;
  const o = a.namespaces;
  if (!et(o) || !wt(o).ok)
    return null;
  const c = {};
  for (const f of Object.keys(o))
    c[f] = Ve(o[f]);
  return Ee({
    meta: i,
    namespaces: c
  });
}
function tu(a) {
  const i = Sx, o = Ex;
  if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o < i)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: Nx,
    encode(r) {
      const c = wt(r);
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
      const f = $f(r);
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
    decode(r) {
      if (typeof r == "string") {
        if (r.trim().length === 0)
          return null;
        try {
          const c = JSON.parse(r);
          return $f(c);
        } catch {
          return null;
        }
      }
      return $f(r);
    }
  };
}
function wx(a, i, o) {
  return o !== void 0 ? {
    mvu_turn_uid: a,
    mvu_swipe_uid: i,
    mvu_state_payload: o
  } : {
    mvu_turn_uid: a,
    mvu_swipe_uid: i
  };
}
function zo(a, i, o, r) {
  var g;
  const c = Rx(a);
  let f = !1;
  const d = c.map((v) => v.swipeUid !== i ? v : (f = !0, {
    ...v,
    mirroredTurnUid: a.turnUid,
    status: o,
    state: r
  }));
  if (!f)
    throw new Error(`Swipe '${i}' does not exist on floor '${a.turnUid}'`);
  return (a.activeSwipeUid ?? ((g = d[0]) == null ? void 0 : g.swipeUid)) === i ? {
    ...a,
    status: o,
    state: r,
    swipes: d
  } : {
    ...a,
    swipes: d
  };
}
function Rx(a) {
  var o, r;
  return a.swipes && a.swipes.length > 0 ? a.swipes : [
    {
      swipeUid: a.activeSwipeUid ?? ((o = a.state) == null ? void 0 : o.meta.swipeUid) ?? `${a.turnUid}-s0`,
      mirroredTurnUid: a.turnUid,
      sendDate: a.sendDate ?? "",
      content: a.content,
      contentFingerprint: ((r = a.state) == null ? void 0 : r.meta.contentFingerprint) ?? xn(a.content),
      status: a.status,
      state: a.state
    }
  ];
}
function jx(a) {
  return a.dryRun || a.rawType === "quiet" || a.quietReentrancyDepth > 0;
}
function Mi(a, i, o) {
  var f;
  let r = a.length - 1;
  if (i === "swipe" || i === "regenerate" || i === "continue")
    if (typeof o == "number")
      r = Math.min(o - 1, a.length - 1);
    else {
      let d = -1;
      for (let m = a.length - 1; m >= 0; m--)
        if (((f = a[m]) == null ? void 0 : f.role) === "assistant") {
          d = m;
          break;
        }
      r = d >= 0 ? d - 1 : a.length - 1;
    }
  let c = null;
  for (let d = r; d >= 0; d--) {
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
function zx(a, i, o) {
  const r = Mi(a, i, o);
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
    ancestorFloor: r.ancestorFloor,
    ancestorState: r.ancestorState,
    shouldWriteBack: r.shouldWriteBack,
    clearPrompt: r.ancestorFloor === null,
    hasPendingRetryHint: f
  };
}
function zv(a, i) {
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
  } : null, r = a.activeSwipeUid, c = (f = a.swipes) == null ? void 0 : f.map((d) => {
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
    ...a,
    status: "stale",
    state: o,
    ...c ? { swipes: c } : {}
  };
}
function $x(a, i, o, r) {
  const c = a.findIndex((h) => h.turnUid === i);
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
  const d = xn(f.content), m = xn(o);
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
        const S = (b = h.swipes) == null ? void 0 : b.map((k) => {
          if (h.activeSwipeUid !== void 0 && k.swipeUid !== h.activeSwipeUid)
            return k;
          const E = k.state ? {
            meta: {
              ...k.state.meta,
              contentFingerprint: m,
              status: h.role === "assistant" ? "stale" : k.state.meta.status,
              updatedAtMs: r
            },
            namespaces: k.state.namespaces
          } : null;
          return {
            ...k,
            content: o,
            contentFingerprint: m,
            status: h.role === "assistant" ? "stale" : k.status,
            state: E
          };
        });
        if (h.role === "assistant") {
          g.push(h.turnUid);
          const k = h.state ? {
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
            state: k,
            ...S ? { swipes: S } : {}
          };
        }
        return {
          ...h,
          content: o,
          ...S ? { swipes: S } : {}
        };
      }
      return h.role === "assistant" && h.status !== "idle" ? (g.push(h.turnUid), zv(h, r)) : h;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function Ux(a, i, o) {
  const r = a.findIndex((d) => d.turnUid === i);
  if (r < 0)
    return {
      floors: [...a],
      staleTurnUids: [],
      changed: !1
    };
  const c = [], f = [];
  for (let d = 0; d < a.length; d++) {
    const m = a[d];
    !m || d === r || (d > r && m.role === "assistant" && m.status !== "idle" ? (c.push(m.turnUid), f.push(zv(m, o))) : f.push(m));
  }
  return {
    floors: f,
    staleTurnUids: c,
    changed: !0
  };
}
function $v(a) {
  const i = (a == null ? void 0 : a.createAbortController) ?? sd, o = (a == null ? void 0 : a.swipeDebounceMs) ?? eu;
  let r = 1, c = 0;
  const f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), m = (g) => {
    const v = [...d.values()];
    d.clear();
    for (const h of v)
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
        for (const [b, S] of d.entries())
          S.token.floorTurnUid === g.floorTurnUid && (d.delete(b), S.controller.abort("floor_superseded"));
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
      const v = f.get(g.floorTurnUid);
      return v === void 0 || g.generationToken !== v ? { valid: !1, reason: "GENERATION_SUPERSEDED" } : g.signal.aborted ? { valid: !1, reason: "SIGNAL_ABORTED" } : { valid: !0 };
    },
    invalidateFloor(g, v = "floor_invalidated") {
      f.delete(g);
      let h = 0;
      for (const [y, b] of d.entries())
        b.token.floorTurnUid === g && (d.delete(y), b.controller.abort(v), h++);
      return h;
    },
    advanceChatEpoch(g = "chat_changed") {
      return r += 1, c = 0, f.clear(), m(g), r;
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
const cd = Ee([
  { tagName: "think", minDepth: 0, mode: "strip" },
  { tagName: "director_notes", minDepth: 2, mode: "strip" },
  { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" },
  { tagName: "character", minDepth: 4, mode: "collapse", placeholder: "[角色卡已折叠]" },
  { tagName: "time", minDepth: 4, mode: "strip" }
]);
function Lx(a) {
  return a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Bx(a, i) {
  const o = Lx(i.tagName.trim());
  if (!o)
    return a;
  const r = new RegExp(`<${o}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${o}>`, "gi"), c = i.mode === "collapse" ? i.placeholder ?? "" : "";
  return a.replace(r, c);
}
function Hx(a, i, o = cd) {
  if (!a)
    return "";
  let r = a;
  for (const c of o)
    i >= c.minDepth && (r = Bx(r, c));
  return r.replace(/\n{3,}/g, `

`).trim();
}
function qx(a, i = cd) {
  const o = a.length - 1;
  return a.map((r, c) => {
    const f = o - c, d = Hx(r.content, f, i);
    return d === r.content ? r : {
      role: r.role,
      content: d
    };
  });
}
const Ip = [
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
function Uv(a, i, o = 0, r = "mvu-v2-rng") {
  const c = Number.isInteger(o) && o >= 0 ? o : 0, f = jv(`${r}${a}${i}${c}`), d = Tx(f), m = () => d(), g = (y, b) => {
    const S = Math.ceil(Math.min(y, b)), k = Math.floor(Math.max(y, b));
    if (k <= S)
      return S;
    const E = k - S + 1;
    return S + Math.floor(d() * E);
  };
  return {
    nextFloat: m,
    nextInt: g,
    rollDice: (y, b) => {
      const S = Math.max(0, Math.min(64, Math.floor(y))), k = Math.max(2, Math.min(1e3, Math.floor(b))), E = [];
      for (let $ = 0; $ < S; $++)
        E.push(g(1, k));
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
function Ix(a) {
  const i = a.salt ?? "mvu-v2-dice-pool", o = Math.max(0, Math.min(20, Math.floor(a.d20Count ?? 6))), r = Math.max(0, Math.min(20, Math.floor(a.d100Count ?? 3))), c = Math.max(0, Math.min(12, Math.floor(a.damageCountPerDie ?? 4))), f = Math.max(0, Math.min(Ip.length, Math.floor(a.mbtiCount ?? 3))), d = Uv(a.turnUid, a.swipeUid, 0, i), m = d.rollDice(o, 20), g = d.rollDice(r, 100), v = {
    d4: d.rollDice(c, 4),
    d6: d.rollDice(c, 6),
    d8: d.rollDice(c, 8),
    d10: d.rollDice(c, 10),
    d12: d.rollDice(c, 12)
  }, h = [...Ip], y = [];
  for (let b = 0; b < f && h.length > 0; b++) {
    const S = d.nextInt(0, h.length - 1), k = h[S];
    k !== void 0 && (y.push(k), h.splice(S, 1));
  }
  return Ee({
    seedKey: `${a.turnUid}:${a.swipeUid}`,
    d20: m,
    d100: g,
    damageDice: v,
    mbtiCandidates: y
  });
}
function Vx(a) {
  const i = ["[DETERMINISTIC_DICE_POOL]"];
  a.d20.length > 0 && i.push(`d20: [${a.d20.join(", ")}]`), a.d100.length > 0 && i.push(`d100: [${a.d100.join(", ")}]`);
  const o = [], r = ["d4", "d6", "d8", "d10", "d12"];
  for (const c of r) {
    const f = a.damageDice[c];
    f.length > 0 && o.push(`${c}=[${f.join(",")}]`);
  }
  return o.length > 0 && i.push(`damage: ${o.join(" ")}`), a.mbtiCandidates.length > 0 && i.push(`mbti: [${a.mbtiCandidates.join(", ")}]`), i.join(`
`);
}
const Gx = 4096;
function Yx(a) {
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
function Xx(a, i) {
  return a.scope === "global" ? !0 : a.scope === "hub" ? i === null : !(i === null || a.realmId !== void 0 && a.realmId !== i.realmId);
}
function Px(a, i) {
  for (const o of i) {
    const r = o.trim().toLowerCase();
    if (r.length > 0 && a.includes(r))
      return !0;
  }
  return !1;
}
function Qx(a) {
  const i = a.activeRealm ?? null, o = a.includePluginGmPrompts !== !1, r = a.includeDynamicCodex !== !1, c = [], f = [];
  if (o) {
    const W = new Set(a.activeModulePrompts.map((X) => X.pluginId)), ie = /* @__PURE__ */ new Set(), ue = [];
    for (const X of a.promptPacks ?? [])
      for (const P of X.sections) {
        if (P.target !== "main_gm" || P.linkedPluginId && (ie.add(P.linkedPluginId), !W.has(P.linkedPluginId)))
          continue;
        const fe = Rv(P, a.promptOverrides);
        if (!fe.enabled) continue;
        const Y = fe.content.trim();
        Y && ue.push({
          order: P.order,
          id: P.linkedPluginId ?? P.id,
          content: Y
        });
      }
    const F = [
      ...ue.map((X) => ({ ...X, raw: !0 })),
      ...a.activeModulePrompts.filter((X) => !ie.has(X.pluginId) && X.gmPrompt.trim().length > 0).map((X) => ({
        order: X.order,
        id: X.pluginId,
        content: X.gmPrompt.trim(),
        raw: !1
      }))
    ].sort((X, P) => X.order !== P.order ? X.order - P.order : X.id < P.id ? -1 : X.id > P.id ? 1 : 0);
    for (const X of F)
      f.push(X.id), c.push(X.raw ? X.content : `[MODULE:${X.id}]
${X.content}`);
  }
  i != null && i.rulesPrompt && i.rulesPrompt.trim().length > 0 && c.push(`[REALM:${i.realmId}]
${i.rulesPrompt.trim()}`);
  const d = c.join(`

`), m = el(d), g = a.recentMessages ?? [], v = qx(
    g,
    a.denoiseRules ?? cd
  ), h = Math.max(1, Math.floor(a.codexScanWindow ?? 4)), b = v.slice(-h).map((W) => W.content);
  a.queryText && a.queryText.trim().length > 0 && b.push(a.queryText), i && b.push(i.name, i.realmId);
  const S = b.join(`
`).toLowerCase(), k = [];
  if (r)
    for (const W of a.dynamicCodexEntries ?? []) {
      if (!Xx(W, i))
        continue;
      const ie = W.content.trim();
      ie && k.push({
        id: W.id,
        keys: W.keys,
        alwaysOn: !!W.alwaysOn,
        priority: W.priority,
        content: ie
      });
    }
  for (const W of a.staticWorldbookEntries ?? []) {
    const ie = Yx(W);
    ie !== null && k.push(ie);
  }
  k.sort((W, ie) => W.priority !== ie.priority ? ie.priority - W.priority : W.id < ie.id ? -1 : W.id > ie.id ? 1 : 0);
  const E = Math.max(0, Math.floor(a.maxCodexBytes ?? Gx)), $ = [], Q = [];
  let _ = 0;
  for (const W of k) {
    if (!(W.alwaysOn || Px(S, W.keys)))
      continue;
    const ue = `[CODEX:${W.id}]
${W.content}`, F = Q.length > 0 ? 2 : 0, X = el(ue);
    _ + F + X > E || (Q.push(ue), $.push(W.id), _ += F + X);
  }
  const C = Q.join(`

`), B = el(C), T = [];
  a.logicalClock && T.push(
    `[LOGICAL_CLOCK] Turn ${a.logicalClock.turn} | +${a.logicalClock.elapsedHours}h ${a.logicalClock.elapsedMinutes}m`
  );
  const O = Object.entries(a.activeSummaries ?? {}).filter(([, W]) => W.trim().length > 0).sort(([W], [ie]) => W < ie ? -1 : W > ie ? 1 : 0);
  if (O.length > 0) {
    const W = O.map(([ie, ue]) => `- ${ie}: ${ue.trim()}`);
    T.push(`[LIVE_STATE]
${W.join(`
`)}`);
  }
  const R = a.pendingFacts ?? [];
  if (R.length > 0) {
    const W = R.map(
      (ie) => `- (#${ie.seq} ${ie.pluginId}.${ie.actionType}) ${ie.summary}`
    );
    T.push(`[EXECUTED_ACTIONS]
${W.join(`
`)}`);
  }
  const D = a.dicePool ?? null;
  D !== null && T.push(Vx(D));
  const te = T.join(`

`), ee = el(te), le = [d, C, te].filter((W) => W.length > 0).join(`

`);
  return Ee({
    layerA: {
      text: d,
      byteLength: m,
      includedPluginIds: f
    },
    layerB: {
      text: C,
      byteLength: B,
      denoisedMessages: v,
      recalledCodexIds: $
    },
    layerC: {
      text: te,
      byteLength: ee,
      pendingFactCount: R.length,
      dicePool: D
    },
    combinedPrompt: le,
    totalBytes: el(le)
  });
}
function Kx(a) {
  const i = (a == null ? void 0 : a.scope) ?? "global", o = (a == null ? void 0 : a.criticality) ?? "critical", r = (a == null ? void 0 : a.extractionMode) ?? "subapi", c = (a == null ? void 0 : a.toggleable) ?? !0, f = (a == null ? void 0 : a.defaultEnabled) ?? !0, d = a == null ? void 0 : a.order, m = typeof d == "number" && Number.isFinite(d) ? Math.floor(d) : 100, g = a != null && a.customViewSlots ? [...a.customViewSlots] : [];
  return Ee({
    scope: i,
    criticality: o,
    extractionMode: r,
    toggleable: c,
    defaultEnabled: f,
    order: m,
    ...(a == null ? void 0 : a.displayName) !== void 0 ? { displayName: a.displayName } : {},
    ...(a == null ? void 0 : a.description) !== void 0 ? { description: a.description } : {},
    customViewSlots: g
  });
}
function Fx(a) {
  if (!a.realmId || a.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const i = wt(a);
  if (!i.ok)
    throw new TypeError(`RealmStateSlot is not JSON-serializable at ${i.path}: ${i.detail}`);
  const o = Ve(a);
  return Ee(o);
}
function Zx() {
  const a = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  let r = null;
  const c = (d) => {
    var h, y;
    const m = a.get(d);
    if (!m || !(i.get(d) ?? m.defaultEnabled))
      return !1;
    const v = r !== null ? o.get(r) ?? null : null;
    return v !== null ? (h = v.disabledModuleIds) != null && h.includes(d) ? !1 : (y = v.enabledModuleIds) != null && y.includes(d) ? !0 : m.scope === "global" || m.scope === "realm" : m.scope === "global" || m.scope === "hub";
  }, f = (d) => {
    const m = [];
    for (const [g, v] of a.entries())
      d != null && d.has(g) || c(g) && m.push({ id: g, order: v.order });
    return m.sort((g, v) => g.order !== v.order ? g.order - v.order : g.id < v.id ? -1 : g.id > v.id ? 1 : 0), m.map((g) => g.id);
  };
  return {
    registerModule(d, m) {
      const g = Kx(m);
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
      const m = Fx(d);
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
        const g = a.get(m);
        return g !== void 0 && g.extractionMode !== "none";
      });
    },
    getToggleSnapshot() {
      var g;
      const d = {}, m = [...a.keys()].sort();
      for (const v of m)
        d[v] = i.get(v) ?? ((g = a.get(v)) == null ? void 0 : g.defaultEnabled) ?? !0;
      return Ee(d);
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
const Vp = Ee({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function Jx(a) {
  return et(a) ? typeof a.turn == "number" && Number.isInteger(a.turn) && a.turn >= 0 && typeof a.elapsedHours == "number" && Number.isFinite(a.elapsedHours) && a.elapsedHours >= 0 && typeof a.elapsedMinutes == "number" && Number.isFinite(a.elapsedMinutes) && a.elapsedMinutes >= 0 : !1;
}
function Wx(a) {
  return !(!et(a) || typeof a.factId != "string" || a.factId.length === 0 || typeof a.seq != "number" || !Number.isInteger(a.seq) || a.seq < 1 || typeof a.pluginId != "string" || a.pluginId.length === 0 || typeof a.actionType != "string" || a.actionType.length === 0 || typeof a.summary != "string" || typeof a.createdAtMs != "number" || !Number.isFinite(a.createdAtMs) || a.createdAtMs < 0 || a.tags !== void 0 && (!Array.isArray(a.tags) || !a.tags.every((i) => typeof i == "string")) || a.payload !== void 0 && !et(a.payload));
}
function e1(a) {
  if (!et(a) || typeof a.baseTurnUid != "string" || typeof a.baseSwipeUid != "string" || typeof a.actionSeq != "number" || !Number.isInteger(a.actionSeq) || a.actionSeq < 0 || typeof a.updatedAtMs != "number" || !Number.isFinite(a.updatedAtMs) || a.updatedAtMs < 0 || a.activeRealmId !== null && typeof a.activeRealmId != "string" || !Jx(a.logicalClock) || !et(a.draftNamespaces) || !Array.isArray(a.pendingFacts) || !a.pendingFacts.every(Wx) || !wt(a).ok)
    return null;
  const o = Ve(a);
  return Ee(o);
}
function t1() {
  let a = null;
  const i = (o, r) => a !== null && a.baseTurnUid === o && a.baseSwipeUid === r;
  return {
    getDraft() {
      return a;
    },
    isCompatibleWith: i,
    commitDraftStep(o) {
      const r = wt(o.draftNamespaces);
      if (!r.ok)
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${r.path}: ${r.detail}`
        );
      const c = i(o.baseTurnUid, o.baseSwipeUid) ? a : null, f = ((c == null ? void 0 : c.actionSeq) ?? 0) + 1, d = [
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
        draftNamespaces: Ve(o.draftNamespaces),
        pendingFacts: Ve(d)
      });
      return a = m, m;
    },
    consumeIfCompatible(o, r) {
      if (!i(o, r))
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
      let r = o;
      if (typeof o == "string") {
        if (o.trim().length === 0)
          return a = null, null;
        try {
          r = JSON.parse(o);
        } catch {
          return null;
        }
      }
      const c = e1(r);
      return c === null ? null : (a = c, c);
    }
  };
}
function Ml(a) {
  return a instanceof Error ? a.message || a.name : String(a);
}
function n1(a, i) {
  const o = typeof i.turnsDelta == "number" && Number.isFinite(i.turnsDelta) ? Math.max(0, Math.floor(i.turnsDelta)) : 0, r = typeof i.hoursDelta == "number" && Number.isFinite(i.hoursDelta) ? Math.max(0, Math.floor(i.hoursDelta)) : 0, c = typeof i.minutesDelta == "number" && Number.isFinite(i.minutesDelta) ? Math.max(0, Math.floor(i.minutesDelta)) : 0, f = a.elapsedMinutes + c, d = Math.floor(f / 60), m = f % 60;
  return {
    turn: a.turn + o,
    elapsedHours: a.elapsedHours + r + d,
    elapsedMinutes: m
  };
}
function Gp(a) {
  return a.turn > 0 || a.elapsedHours > 0 || a.elapsedMinutes > 0;
}
function a1(a) {
  return et(a) ? !!(a.rejected === !0 && typeof a.reason == "string" || Object.prototype.hasOwnProperty.call(a, "nextState")) : !1;
}
function l1(a) {
  const i = wt(a);
  if (!i.ok)
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${i.path}: ${i.detail}`);
  const o = a.metadata !== void 0 ? Ve(a.metadata) : void 0, r = {
    worldId: a.worldId,
    characterId: a.characterId,
    loreEntries: [...a.loreEntries],
    ...o !== void 0 ? { metadata: o } : {}
  };
  return Ee(r);
}
function i1(a) {
  return a === "neutral" || a === "positive" || a === "warning" || a === "critical";
}
function js(a) {
  if (!Array.isArray(a))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const i = [];
  for (let o = 0; o < a.length; o++) {
    const r = a[o];
    if (!et(r))
      return { ok: !1, message: `StageCue[${o}] must be a plain object` };
    if (typeof r.type != "string" || r.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${o}].type must be a non-empty string` };
    if (!Array.isArray(r.actors) || !r.actors.every((g) => typeof g == "string"))
      return { ok: !1, message: `StageCue[${o}].actors must be a string array` };
    if (!i1(r.tone))
      return { ok: !1, message: `StageCue[${o}].tone is invalid` };
    if (!et(r.deltas))
      return { ok: !1, message: `StageCue[${o}].deltas must be a plain object` };
    const c = {};
    for (const g of Object.keys(r.deltas)) {
      const v = r.deltas[g];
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
    if (r.tags !== void 0) {
      if (!Array.isArray(r.tags) || !r.tags.every((g) => typeof g == "string"))
        return { ok: !1, message: `StageCue[${o}].tags must be a string array` };
      f = [...r.tags];
    }
    let d;
    if (r.payload !== void 0) {
      if (!et(r.payload))
        return { ok: !1, message: `StageCue[${o}].payload must be a plain object` };
      const g = wt(r.payload);
      if (!g.ok)
        return {
          ok: !1,
          message: `StageCue[${o}].payload is not serializable at ${g.path}: ${g.detail}`
        };
      const v = Ve(r.payload);
      if (!et(v))
        return { ok: !1, message: `StageCue[${o}].payload failed clone validation` };
      d = v;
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
function Yp(a, i, o, r, c, f, d, m) {
  if (!a || a.length === 0)
    return [];
  const g = [];
  for (let v = 0; v < a.length; v++) {
    const h = a[v];
    if (!h || typeof h.summary != "string")
      continue;
    let y;
    if (h.payload !== void 0 && wt(h.payload).ok) {
      const k = Ve(h.payload);
      et(k) && (y = k);
    }
    const b = {
      factId: Yo(
        "fact",
        `${f}:${d}:${r}:${i}:${o}:${h.summary}`,
        m + v
      ),
      seq: r,
      pluginId: i,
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
function o1(a, i) {
  return {
    id: a.id,
    version: a.version,
    schemaVersion: a.schemaVersion,
    manifest: i,
    ...a.gmPrompt !== void 0 ? { gmPrompt: a.gmPrompt } : {},
    resolveBaseState(o, r) {
      if (r !== void 0 && Object.prototype.hasOwnProperty.call(r, a.id))
        return { ok: !0, state: r[a.id] };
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
      const r = a.extractionSpec.validate(o);
      return r.ok ? { ok: !0, value: r.value } : { ok: !1, message: r.reason };
    },
    reduce(o, r, c) {
      const f = o, d = r;
      return a.reduce(f, d, c);
    },
    ...a.reduceV2 ? {
      reduceV2(o, r, c) {
        const f = o, d = r;
        return a.reduceV2(f, d, c);
      }
    } : {},
    ...a.handleAction ? {
      handleAction(o, r, c, f) {
        const d = o;
        return a.handleAction(d, r, c, f);
      }
    } : {},
    ...a.handleEvent ? {
      handleEvent(o, r, c) {
        const f = o;
        return a.handleEvent(f, r, c);
      }
    } : {},
    ...a.buildCodexEntries ? {
      buildCodexEntries(o, r) {
        const c = o;
        return a.buildCodexEntries(c, r);
      }
    } : {},
    ...a.buildDeclarativePanel ? {
      buildDeclarativePanel(o, r) {
        const c = o;
        return a.buildDeclarativePanel(c, r);
      }
    } : {},
    formatSummary(o) {
      const r = o;
      return a.formatSummary(r);
    },
    ...a.postCommit ? { postCommit: a.postCommit } : {}
  };
}
function r1(a) {
  const i = l1(a.world), o = a.codec ?? tu(), r = a.circuitBreakerThreshold ?? Cx;
  if (!Number.isInteger(r) || r < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const c = a.tokenManager ?? $v(), f = a.realmManager ?? Zx(), d = a.stagedDraftManager ?? t1(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), v = () => {
    const _ = /* @__PURE__ */ new Set();
    for (const [C, B] of g.entries())
      B.status === "circuit_open" && _.add(C);
    return _;
  }, h = () => {
    const _ = {};
    for (const [C, B] of g.entries())
      _[C] = Ee({
        pluginId: C,
        consecutiveFailures: B.consecutiveFailures,
        threshold: r,
        status: B.status,
        ...B.lastError !== void 0 ? { lastError: B.lastError } : {},
        ...B.trippedAtMs !== void 0 ? { trippedAtMs: B.trippedAtMs } : {}
      });
    return Ee(_);
  }, y = (_, C, B) => {
    const T = g.get(_);
    T && (T.consecutiveFailures += 1, T.lastError = C, T.consecutiveFailures >= r ? (T.status = "circuit_open", T.trippedAtMs = B) : T.status = "degraded");
  }, b = (_) => {
    const C = g.get(_);
    C && (C.consecutiveFailures = 0, C.status = "healthy", delete C.lastError, delete C.trippedAtMs);
  }, S = (_, C) => ({
    world: i,
    activeRealm: f.getActiveRealm(),
    logicalClock: Ee({ ...C }),
    readNamespace(B) {
      if (Object.prototype.hasOwnProperty.call(_, B))
        return _[B];
    }
  }), k = (_, C, B, T, O) => ({
    ...S(_, C),
    turnUid: B,
    swipeUid: T,
    actionSeq: O,
    rng: Uv(B, T, O)
  }), E = (_, C, B, T, O, R, D, te) => {
    const ee = [..._];
    let se = B;
    const le = [], W = [], ie = [];
    let ue = 0, F = te;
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
          emittedEvents: le,
          emittedFacts: W,
          stageCues: ie
        };
      const P = wt(X.input.payload);
      if (!P.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${X.input.type}' payload not serializable at ${P.path}: ${P.detail}`,
          logicalClock: se,
          emittedEvents: le,
          emittedFacts: W,
          stageCues: ie
        };
      const fe = Ve(X.input.payload);
      if (!et(fe))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${X.input.type}' payload must be a plain object`,
          logicalClock: se,
          emittedEvents: le,
          emittedFacts: W,
          stageCues: ie
        };
      const Y = Ee({
        eventId: Yo(
          "evt",
          `${T}:${O}:${R}:${X.sourcePluginId}:${X.input.type}:${X.hop}`,
          ue++
        ),
        sourcePluginId: X.sourcePluginId,
        hop: X.hop,
        type: X.input.type,
        ...X.input.targetPluginId !== void 0 ? { targetPluginId: X.input.targetPluginId } : {},
        payload: fe
      });
      le.push(Y), Y.type === jo && (se = n1(se, Y.payload));
      const de = [];
      if (Y.targetPluginId !== void 0) {
        const he = m.get(Y.targetPluginId), xe = g.get(Y.targetPluginId);
        he && he.handleEvent && (xe == null ? void 0 : xe.status) !== "circuit_open" && f.isModuleActive(he.id) && de.push(he.id);
      } else {
        const he = [...m.keys()].sort();
        for (const xe of he) {
          if (xe === Y.sourcePluginId)
            continue;
          const N = m.get(xe), q = g.get(xe);
          N && N.handleEvent && (q == null ? void 0 : q.status) !== "circuit_open" && f.isModuleActive(xe) && de.push(xe);
        }
      }
      for (const he of de) {
        const xe = m.get(he);
        if (!xe || !xe.handleEvent)
          continue;
        const N = Object.prototype.hasOwnProperty.call(C, he) ? Ee(Ve(C[he])) : Ee(Ve(xe.resolveBaseState(null).ok ? xe.resolveBaseState(null).state : {})), q = k(
          C,
          se,
          T,
          O,
          R
        );
        let ae;
        try {
          ae = xe.handleEvent(N, Y, q);
        } catch (j) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${he}' threw in handleEvent('${Y.type}'): ${Ml(j)}`,
            logicalClock: se,
            emittedEvents: le,
            emittedFacts: W,
            stageCues: ie
          };
        }
        if (ae.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: ae.reason,
            logicalClock: se,
            emittedEvents: le,
            emittedFacts: W,
            stageCues: ie
          };
        const re = wt(ae.nextState);
        if (!re.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${he}' produced non-serializable state at ${re.path}: ${re.detail}`,
            logicalClock: se,
            emittedEvents: le,
            emittedFacts: W,
            stageCues: ie
          };
        if (C[he] = Ee(Ve(ae.nextState)), ae.cues && ae.cues.length > 0) {
          const j = js(ae.cues);
          if (!j.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${he}' emitted invalid StageCue: ${j.message}`,
              logicalClock: se,
              emittedEvents: le,
              emittedFacts: W,
              stageCues: ie
            };
          ie.push(...j.cues);
        }
        if (ae.actionFacts && ae.actionFacts.length > 0) {
          const j = Yp(
            ae.actionFacts,
            he,
            `event:${Y.type}`,
            R,
            D,
            T,
            O,
            F
          );
          F += j.length, W.push(...j);
        }
        if (ae.events && ae.events.length > 0)
          for (const j of ae.events)
            ee.push({
              sourcePluginId: he,
              hop: Y.hop + 1,
              input: j
            });
      }
    }
    return {
      ok: !0,
      logicalClock: se,
      emittedEvents: le,
      emittedFacts: W,
      stageCues: ie
    };
  }, $ = (_, C, B) => {
    const T = C ?? (_ == null ? void 0 : _.meta.turnUid) ?? "", O = B ?? (_ == null ? void 0 : _.meta.swipeUid) ?? "", R = d.isCompatibleWith(T, O) ? d.getDraft() : null, D = {};
    if (_)
      for (const ee of Object.keys(_.namespaces))
        D[ee] = Ve(_.namespaces[ee]);
    if (R)
      for (const ee of Object.keys(R.draftNamespaces))
        D[ee] = Ve(R.draftNamespaces[ee]);
    for (const [ee, se] of m.entries())
      if (!Object.prototype.hasOwnProperty.call(D, ee)) {
        const le = se.resolveBaseState(_);
        le.ok && wt(le.state).ok && (D[ee] = Ve(le.state));
      }
    const te = R ? { ...R.logicalClock } : _ != null && _.meta.logicalClock ? { ..._.meta.logicalClock } : { ...Vp };
    return { namespaces: D, logicalClock: te, compatibleDraft: R };
  }, Q = (_) => {
    var he, xe;
    const C = $(
      _.baseEnvelope,
      _.baseTurnUid,
      _.baseSwipeUid
    ), B = Ee(Ve(C.namespaces)), T = Ee({ ...C.logicalClock }), O = (((he = C.compatibleDraft) == null ? void 0 : he.actionSeq) ?? 0) + 1, R = (N, q) => ({
      ok: !1,
      failureCode: N,
      reason: q,
      draftNamespaces: B,
      logicalClock: T,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: d.getDraft()
    }), D = _.params ?? {}, te = wt(D);
    if (!te.ok)
      return R(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${te.path}: ${te.detail}`
      );
    const ee = Ee(Ve(D)), se = Ve(C.namespaces);
    let le = { ...C.logicalClock };
    const W = [], ie = [], ue = [];
    if (_.pluginId === "kernel" && _.actionType === jo)
      W.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: jo,
          payload: ee
        }
      });
    else {
      const N = m.get(_.pluginId);
      if (!N)
        return R("PLUGIN_NOT_FOUND", `Plugin '${_.pluginId}' is not registered`);
      const q = g.get(_.pluginId);
      if ((q == null ? void 0 : q.status) === "circuit_open")
        return R("PLUGIN_CIRCUIT_OPEN", `Plugin '${_.pluginId}' circuit breaker is open`);
      if (!f.isModuleActive(_.pluginId))
        return R("PLUGIN_INACTIVE", `Plugin '${_.pluginId}' is currently inactive`);
      if (!N.handleAction)
        return R(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${_.pluginId}' does not implement handleAction`
        );
      const ae = Ee(Ve(se[_.pluginId])), re = k(
        se,
        le,
        _.baseTurnUid,
        _.baseSwipeUid,
        O
      );
      let j;
      try {
        j = N.handleAction(ae, _.actionType, ee, re);
      } catch (pe) {
        return R("PLUGIN_EXCEPTION", Ml(pe));
      }
      if (j.rejected === !0)
        return R("TRANSACTION_REJECTED", j.reason);
      const me = wt(j.nextState);
      if (!me.ok)
        return R(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${me.path}: ${me.detail}`
        );
      if (se[_.pluginId] = Ee(Ve(j.nextState)), j.cues && j.cues.length > 0) {
        const pe = js(j.cues);
        if (!pe.ok)
          return R("NON_SERIALIZABLE_STATE", pe.message);
        ue.push(...pe.cues);
      }
      if (j.actionFacts && j.actionFacts.length > 0 && ie.push(
        ...Yp(
          j.actionFacts,
          _.pluginId,
          _.actionType,
          O,
          _.nowMs,
          _.baseTurnUid,
          _.baseSwipeUid,
          0
        )
      ), j.events && j.events.length > 0)
        for (const pe of j.events)
          W.push({
            sourcePluginId: _.pluginId,
            hop: 1,
            input: pe
          });
    }
    const F = E(
      W,
      se,
      le,
      _.baseTurnUid,
      _.baseSwipeUid,
      O,
      _.nowMs,
      ie.length
    );
    if (!F.ok)
      return R(
        F.failureCode ?? "TRANSACTION_REJECTED",
        F.reason ?? "Event cascade rejected"
      );
    le = F.logicalClock;
    const X = Ee([...ie, ...F.emittedFacts]), P = Ee([...ue, ...F.stageCues]), fe = Ee(
      Ve(se)
    ), Y = Ee({ ...le });
    let de = d.getDraft();
    return _.persistToStagedDraft !== !1 && (de = d.commitDraftStep({
      baseTurnUid: _.baseTurnUid,
      baseSwipeUid: _.baseSwipeUid,
      updatedAtMs: _.nowMs,
      activeRealmId: ((xe = f.getActiveRealm()) == null ? void 0 : xe.realmId) ?? null,
      logicalClock: Y,
      draftNamespaces: fe,
      appendedFacts: X
    })), {
      ok: !0,
      draftNamespaces: fe,
      logicalClock: Y,
      emittedEvents: Ee(F.emittedEvents),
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
    registerPlugin(_) {
      if (!_.id || _.id.trim().length === 0)
        throw new Error("Plugin id must be a non-empty string");
      if (!Number.isInteger(_.schemaVersion) || _.schemaVersion < 1)
        throw new Error(`Plugin '${_.id}' schemaVersion must be a positive integer`);
      if (m.has(_.id))
        throw new Error(`Plugin '${_.id}' is already registered`);
      const C = f.registerModule(_.id, _.manifest);
      m.set(_.id, o1(_, C)), g.set(_.id, {
        consecutiveFailures: 0,
        status: "healthy"
      });
    },
    unregisterPlugin(_) {
      return g.delete(_), f.unregisterModule(_), m.delete(_);
    },
    listPluginIds() {
      return [...m.keys()];
    },
    getPluginManifest(_) {
      return f.getManifest(_);
    },
    setModuleEnabled(_, C) {
      return f.setModuleEnabled(_, C);
    },
    enterRealm(_) {
      return f.enterRealm(_);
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
      return h();
    },
    resetPluginCircuit(_) {
      const C = g.get(_);
      return C ? (C.consecutiveFailures = 0, C.status = "healthy", delete C.lastError, delete C.trippedAtMs, !0) : !1;
    },
    formatSummaries(_) {
      const C = {};
      if (!_)
        return C;
      for (const [B, T] of m.entries()) {
        const O = g.get(B);
        if ((O == null ? void 0 : O.status) !== "circuit_open" && f.isModuleActive(B) && Object.prototype.hasOwnProperty.call(_.namespaces, B))
          try {
            C[B] = T.formatSummary(_.namespaces[B]);
          } catch {
          }
      }
      return C;
    },
    dispatchAction: Q,
    tickClock(_) {
      const C = {};
      return _.payload.turnsDelta !== void 0 && (C.turnsDelta = _.payload.turnsDelta), _.payload.hoursDelta !== void 0 && (C.hoursDelta = _.payload.hoursDelta), _.payload.minutesDelta !== void 0 && (C.minutesDelta = _.payload.minutesDelta), _.payload.reason !== void 0 && (C.reason = _.payload.reason), Q({
        pluginId: "kernel",
        actionType: jo,
        params: C,
        baseEnvelope: _.baseEnvelope,
        baseTurnUid: _.baseTurnUid,
        baseSwipeUid: _.baseSwipeUid,
        nowMs: _.nowMs,
        ..._.persistToStagedDraft !== void 0 ? { persistToStagedDraft: _.persistToStagedDraft } : {}
      });
    },
    assembleContext(_) {
      var ee, se, le;
      const C = $(
        _.baseEnvelope,
        ((ee = _.baseEnvelope) == null ? void 0 : ee.meta.turnUid) ?? "",
        ((se = _.baseEnvelope) == null ? void 0 : se.meta.swipeUid) ?? ""
      ), B = f.getOrderedActiveModuleIds(v()), T = S(C.namespaces, C.logicalClock), O = [], R = [], D = {};
      for (const W of B) {
        const ie = m.get(W);
        if (ie && (ie.gmPrompt && ie.gmPrompt.trim().length > 0 && O.push({
          pluginId: W,
          order: ie.manifest.order,
          gmPrompt: ie.gmPrompt
        }), Object.prototype.hasOwnProperty.call(C.namespaces, W))) {
          const ue = Ee(Ve(C.namespaces[W]));
          try {
            const F = ie.formatSummary(ue);
            F.trim().length > 0 && (D[W] = F);
          } catch {
          }
          if (ie.buildCodexEntries)
            try {
              const F = ie.buildCodexEntries(ue, T);
              Array.isArray(F) && R.push(...F);
            } catch {
            }
        }
      }
      const te = _.includeDicePool ? Ix({
        turnUid: _.turnUid,
        swipeUid: _.swipeUid
      }) : null;
      return Qx({
        activeModulePrompts: O,
        activeRealm: f.getActiveRealm(),
        ..._.recentMessages ? { recentMessages: _.recentMessages } : {},
        ..._.queryText !== void 0 ? { queryText: _.queryText } : {},
        dynamicCodexEntries: R,
        ..._.staticWorldbookEntries ? { staticWorldbookEntries: _.staticWorldbookEntries } : {},
        activeSummaries: D,
        pendingFacts: ((le = C.compatibleDraft) == null ? void 0 : le.pendingFacts) ?? [],
        logicalClock: Gp(C.logicalClock) ? C.logicalClock : null,
        dicePool: te,
        ..._.denoiseRules ? { denoiseRules: _.denoiseRules } : {},
        ..._.maxCodexBytes !== void 0 ? { maxCodexBytes: _.maxCodexBytes } : {},
        ..._.codexScanWindow !== void 0 ? { codexScanWindow: _.codexScanWindow } : {},
        ..._.promptPacks ? { promptPacks: _.promptPacks } : {},
        ..._.promptOverrides ? { promptOverrides: _.promptOverrides } : {},
        ..._.includePluginGmPrompts !== void 0 ? { includePluginGmPrompts: _.includePluginGmPrompts } : {},
        ..._.includeDynamicCodex !== void 0 ? { includeDynamicCodex: _.includeDynamicCodex } : {}
      });
    },
    buildDeclarativePanels(_) {
      const C = $(
        _,
        (_ == null ? void 0 : _.meta.turnUid) ?? "",
        (_ == null ? void 0 : _.meta.swipeUid) ?? ""
      ), B = f.getOrderedActiveModuleIds(v()), T = S(C.namespaces, C.logicalClock), O = [];
      for (const R of B) {
        const D = m.get(R);
        if (!(!D || !D.buildDeclarativePanel) && Object.prototype.hasOwnProperty.call(C.namespaces, R))
          try {
            const te = Ee(Ve(C.namespaces[R])), ee = D.buildDeclarativePanel(te, T);
            if (ee !== null && wt(ee).ok) {
              const le = Ee(Ve(ee));
              O.push({
                spec: le,
                order: ee.order ?? D.manifest.order
              });
            }
          } catch {
          }
      }
      return O.sort((R, D) => R.order !== D.order ? R.order - D.order : R.spec.pluginId < D.spec.pluginId ? -1 : R.spec.pluginId > D.spec.pluginId ? 1 : 0), Ee(O.map((R) => R.spec));
    },
    commitTurn(_) {
      if (_.token !== void 0) {
        const j = c.validate(_.token);
        if (!j.valid)
          return {
            status: "sync_failed",
            failureReason: "TOKEN_INVALIDATED",
            tokenInvalidationReason: j.reason,
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: [],
            skippedCircuitOpenPlugins: [],
            circuitStates: h()
          };
      }
      const C = _.ancestorState ? Ee({
        meta: {
          ..._.ancestorState.meta,
          schemaVersions: { ..._.ancestorState.meta.schemaVersions }
        },
        namespaces: Ve(_.ancestorState.namespaces)
      }) : null, B = (C == null ? void 0 : C.meta.turnUid) ?? "", T = (C == null ? void 0 : C.meta.swipeUid) ?? "", O = d.isCompatibleWith(B, T) ? d.getDraft() : null;
      let R = O ? { ...O.logicalClock } : C != null && C.meta.logicalClock ? { ...C.meta.logicalClock } : { ...Vp };
      const D = [], te = [], ee = _.rawDeltas ?? {}, se = [], le = {}, W = {}, ie = [...m.values()];
      for (const j of ie) {
        const me = g.get(j.id), pe = j.manifest.criticality === "optional";
        if ((me == null ? void 0 : me.status) === "circuit_open") {
          te.push(j.id), O && Object.prototype.hasOwnProperty.call(O.draftNamespaces, j.id) ? (le[j.id] = Ve(O.draftNamespaces[j.id]), W[j.id] = j.schemaVersion) : C && Object.prototype.hasOwnProperty.call(C.namespaces, j.id) && (le[j.id] = Ve(C.namespaces[j.id]), W[j.id] = C.meta.schemaVersions[j.id] ?? j.schemaVersion);
          continue;
        }
        if (!f.isModuleActive(j.id)) {
          O && Object.prototype.hasOwnProperty.call(O.draftNamespaces, j.id) ? (le[j.id] = Ve(O.draftNamespaces[j.id]), W[j.id] = j.schemaVersion) : C && Object.prototype.hasOwnProperty.call(C.namespaces, j.id) && (le[j.id] = Ve(C.namespaces[j.id]), W[j.id] = C.meta.schemaVersions[j.id] ?? j.schemaVersion);
          continue;
        }
        const oe = j.resolveBaseState(
          C,
          O == null ? void 0 : O.draftNamespaces
        );
        if (!oe.ok) {
          D.push({
            pluginId: j.id,
            phase: oe.phase,
            message: oe.message
          }), y(j.id, oe.message, _.updatedAtMs), C && Object.prototype.hasOwnProperty.call(C.namespaces, j.id) && (le[j.id] = Ve(C.namespaces[j.id]), W[j.id] = C.meta.schemaVersions[j.id] ?? j.schemaVersion);
          continue;
        }
        const ve = wt(oe.state);
        if (!ve.ok) {
          const Me = `Non-serializable base state at ${ve.path}: ${ve.detail}`;
          D.push({
            pluginId: j.id,
            phase: "serialize",
            message: Me
          }), y(j.id, Me, _.updatedAtMs);
          continue;
        }
        const Ae = Ee(Ve(oe.state)), ut = Object.prototype.hasOwnProperty.call(ee, j.id);
        if (j.manifest.extractionMode === "none" && !ut) {
          le[j.id] = Ae, W[j.id] = j.schemaVersion, se.push({
            entry: j,
            frozenBaseState: Ae,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const bt = ut ? ee[j.id] : {};
        let it;
        try {
          const Me = j.validateDelta(bt);
          if (!Me.ok) {
            if (D.push({
              pluginId: j.id,
              phase: "validate",
              message: Me.message
            }), pe) {
              y(j.id, Me.message, _.updatedAtMs), le[j.id] = Ae, W[j.id] = j.schemaVersion;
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
              skippedCircuitOpenPlugins: te,
              circuitStates: h()
            };
          }
          it = Me.value;
        } catch (Me) {
          const Nt = Ml(Me);
          D.push({
            pluginId: j.id,
            phase: "validate",
            message: Nt
          }), y(j.id, Nt, _.updatedAtMs), le[j.id] = Ae, W[j.id] = j.schemaVersion;
          continue;
        }
        const Pe = wt(it);
        if (!Pe.ok) {
          const Me = `Non-serializable validated delta at ${Pe.path}: ${Pe.detail}`;
          if (D.push({
            pluginId: j.id,
            phase: "validate",
            message: Me
          }), pe) {
            y(j.id, Me, _.updatedAtMs), le[j.id] = Ae, W[j.id] = j.schemaVersion;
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
            skippedCircuitOpenPlugins: te,
            circuitStates: h()
          };
        }
        se.push({
          entry: j,
          frozenBaseState: Ae,
          validatedDelta: Ee(Ve(it)),
          skipReduce: !1
        });
      }
      const ue = /* @__PURE__ */ new Set(), F = [], X = [], P = {};
      for (const j of se)
        P[j.entry.id] = j.frozenBaseState;
      for (const j of se) {
        if (j.skipReduce) {
          ue.add(j.entry.id);
          continue;
        }
        const me = j.entry.manifest.criticality === "optional";
        try {
          let pe;
          if (j.entry.reduceV2) {
            const ve = k(
              P,
              R,
              _.turnUid,
              _.swipeUid,
              0
            ), Ae = j.entry.reduceV2(
              j.frozenBaseState,
              j.validatedDelta,
              ve
            );
            if (a1(Ae)) {
              if (Ae.rejected === !0) {
                if (D.push({
                  pluginId: j.entry.id,
                  phase: "reduce",
                  message: Ae.reason
                }), me) {
                  y(j.entry.id, Ae.reason, _.updatedAtMs), le[j.entry.id] = j.frozenBaseState, W[j.entry.id] = j.entry.schemaVersion;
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
                  skippedCircuitOpenPlugins: te,
                  circuitStates: h()
                };
              }
              if (pe = Ae.nextState, Ae.cues && Ae.cues.length > 0) {
                const ut = js(Ae.cues);
                ut.ok && X.push(...ut.cues);
              }
              if (Ae.events && Ae.events.length > 0)
                for (const ut of Ae.events)
                  F.push({
                    sourcePluginId: j.entry.id,
                    hop: 1,
                    input: ut
                  });
            } else
              pe = Ae;
          } else
            pe = j.entry.reduce(
              j.frozenBaseState,
              j.validatedDelta,
              i
            );
          const oe = wt(pe);
          if (!oe.ok) {
            const ve = `Non-serializable reduced state at ${oe.path}: ${oe.detail}`;
            D.push({
              pluginId: j.entry.id,
              phase: "serialize",
              message: ve
            }), y(j.entry.id, ve, _.updatedAtMs), le[j.entry.id] = j.frozenBaseState, W[j.entry.id] = j.entry.schemaVersion;
            continue;
          }
          le[j.entry.id] = Ee(Ve(pe)), W[j.entry.id] = j.entry.schemaVersion, ue.add(j.entry.id);
        } catch (pe) {
          const oe = Ml(pe);
          D.push({
            pluginId: j.entry.id,
            phase: "reduce",
            message: oe
          }), y(j.entry.id, oe, _.updatedAtMs), le[j.entry.id] = j.frozenBaseState, W[j.entry.id] = j.entry.schemaVersion;
        }
      }
      if (_.clockTick) {
        const j = {};
        _.clockTick.turnsDelta !== void 0 && (j.turnsDelta = _.clockTick.turnsDelta), _.clockTick.hoursDelta !== void 0 && (j.hoursDelta = _.clockTick.hoursDelta), _.clockTick.minutesDelta !== void 0 && (j.minutesDelta = _.clockTick.minutesDelta), _.clockTick.reason !== void 0 && (j.reason = _.clockTick.reason), F.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: jo,
            payload: j
          }
        });
      }
      if (F.length > 0) {
        const j = E(
          F,
          le,
          R,
          _.turnUid,
          _.swipeUid,
          0,
          _.updatedAtMs,
          0
        );
        if (!j.ok)
          return D.push({
            pluginId: "kernel",
            phase: "handleEvent",
            message: j.reason ?? "DomainEvent cascade failed"
          }), {
            status: "sync_failed",
            failureReason: j.failureCode === "MAX_EVENT_HOPS_EXCEEDED" ? "MAX_EVENT_HOPS_EXCEEDED" : "TRANSACTION_REJECTED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: D,
            skippedCircuitOpenPlugins: te,
            circuitStates: h()
          };
        R = j.logicalClock, X.push(...j.stageCues);
      }
      const fe = Object.keys(le).sort(), Y = {}, de = {};
      for (const j of fe) {
        Y[j] = le[j];
        const me = W[j];
        me !== void 0 && (de[j] = me);
      }
      const he = f.getActiveRealm(), xe = [...m.keys()].some(
        (j) => !f.isModuleActive(j)
      ), N = f.getOrderedActiveModuleIds(v()), q = Gp(R) || (C == null ? void 0 : C.meta.logicalClock) !== void 0, ae = Ee({
        meta: {
          turnUid: _.turnUid,
          swipeUid: _.swipeUid,
          contentFingerprint: xn(_.content),
          status: "committed",
          updatedAtMs: _.updatedAtMs,
          schemaVersions: de,
          ...he !== null ? { activeRealmId: he.realmId } : {},
          ...xe || he !== null ? { enabledModuleIds: N } : {},
          ...q ? { logicalClock: R } : {}
        },
        namespaces: Y
      }), re = o.encode(ae);
      if (!re.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: re,
          budgetWarning: re.warning,
          stageCues: [],
          pluginErrors: D,
          skippedCircuitOpenPlugins: te,
          circuitStates: h()
        };
      O !== null && d.consumeIfCompatible(B, T);
      for (const j of se) {
        const me = j.entry.id;
        if (ue.has(me)) {
          if (!j.entry.postCommit) {
            b(me);
            continue;
          }
          try {
            const pe = j.entry.postCommit(
              ae.namespaces,
              i
            ), oe = js(pe);
            if (!oe.ok) {
              D.push({
                pluginId: me,
                phase: "postCommit",
                message: oe.message
              }), y(me, oe.message, _.updatedAtMs);
              continue;
            }
            X.push(...oe.cues), b(me);
          } catch (pe) {
            const oe = Ml(pe);
            D.push({
              pluginId: me,
              phase: "postCommit",
              message: oe
            }), y(me, oe, _.updatedAtMs);
          }
        }
      }
      return _.token !== void 0 && c.completeToken(_.token), {
        status: "committed",
        envelope: ae,
        encodeResult: re,
        budgetWarning: re.warning,
        stageCues: Ee(X),
        pluginErrors: D,
        skippedCircuitOpenPlugins: te,
        circuitStates: h()
      };
    },
    dispose() {
      d.discard(), c.dispose();
    }
  };
}
function s1(a, i, o, r, c) {
  return {
    chatId: a,
    sendDate: i,
    normalizedContentFingerprint: xn(o),
    envelope: r,
    savedAtMs: c
  };
}
function ed(a, i, o = ud) {
  const r = Math.max(1, Math.floor(o)), c = a.filter((m) => m.chatId !== i.chatId), d = a.filter((m) => m.chatId === i.chatId).concat(i).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-r);
  return [...c, ...d];
}
function u1(a, i, o = Wf, r = ud) {
  const c = ed(a, i, r), f = Math.max(1, Math.floor(o));
  return [...c].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-f);
}
function c1(a, i) {
  return a === null ? !0 : a.meta.updatedAtMs < i.meta.updatedAtMs;
}
function f1(a, i, o, r) {
  if (a.chatId !== i)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: a
    };
  const f = (r ?? tu()).decode(a.envelope);
  if (f === null || f.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: a
    };
  let d = -1, m = -1, g = "active", v = null;
  for (const h of o) {
    if (h.role !== "assistant")
      continue;
    const y = h.swipes && h.activeSwipeIndex >= 0 && h.activeSwipeIndex < h.swipes.length ? h.swipes[h.activeSwipeIndex] : void 0, b = (y == null ? void 0 : y.sendDate) ?? h.sendDate, S = (y == null ? void 0 : y.content) ?? h.content, k = xn(S);
    if (b === a.sendDate && k === a.normalizedContentFingerprint) {
      d = h.messageIndex, m = h.activeSwipeIndex, g = "active", v = y ? y.existingEnvelope : h.existingEnvelope;
      break;
    }
    if (h.swipes && h.swipes.length > 0) {
      for (let E = 0; E < h.swipes.length; E++) {
        if (E === h.activeSwipeIndex)
          continue;
        const $ = h.swipes[E];
        if (!$)
          continue;
        const Q = $.sendDate ?? h.sendDate, _ = xn($.content);
        if (Q === a.sendDate && _ === a.normalizedContentFingerprint) {
          d = h.messageIndex, m = E, g = "swipe_scan", v = $.existingEnvelope;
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
  } : c1(v, f) ? {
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
function d1(a, i, o, r) {
  const c = tu(), f = [], d = /* @__PURE__ */ new Map();
  for (const m of a) {
    const g = f1(m, i, o, c);
    if (g.action === "discard") {
      f.push(g);
      continue;
    }
    const v = `${g.messageIndex}:${g.matchedSwipeIndex}`, h = d.get(v);
    h ? g.entry.envelope.meta.updatedAtMs > h.entry.envelope.meta.updatedAtMs ? (f.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: h.entry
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
const m1 = Ee({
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
    lockedSwipeDebounceMs: eu
  }
}), g1 = Ee({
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
}), h1 = Ee({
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
}), p1 = Ee({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), v1 = Ee({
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
  promptStoreKey: Ws,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), y1 = Ee({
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
  probeA: m1,
  probeB: g1,
  probeC: h1,
  probeD: p1,
  probeE: v1,
  probeF: y1
});
const td = 200, b1 = 2e3, x1 = 4e3;
function _a(a, i, o = x1) {
  const r = a[i];
  if (typeof r != "string") return "";
  const c = r.trim();
  return c.length <= o ? c : c.slice(0, o);
}
function nd(a, i, o) {
  if (!Array.isArray(a)) return [];
  const r = [];
  for (const c of a) {
    if (r.length >= i) break;
    if (typeof c == "string") {
      const f = c.trim();
      f.length > 0 && r.push(f.length <= o ? f : f.slice(0, o));
    }
  }
  return r;
}
function Lv(a) {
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
function Bv(a, i) {
  let o = [];
  if (Array.isArray(a))
    o = a;
  else if (et(a))
    o = Object.values(a);
  else
    return [];
  const r = [];
  for (let c = 0; c < o.length; c++) {
    if (r.length >= td) {
      i.push(`Worldbook entries capped at ${td}`);
      break;
    }
    const f = o[c];
    if (!et(f)) continue;
    const d = _a(f, "content", b1);
    if (!d) continue;
    const m = Array.isArray(f.keys) ? nd(f.keys, 32, 64) : nd(f.key, 32, 64), g = _a(f, "comment", 128) || _a(f, "name", 128) || `entry_${c}`, v = f.uid ?? f.id, h = typeof v == "string" || typeof v == "number" ? String(v) : `wb_${Go(`${g}:${d}`).slice(0, 8)}`, y = typeof f.enabled == "boolean" ? f.enabled : typeof f.disable == "boolean" ? !f.disable : !0, b = !!f.constant, S = f.order ?? f.insertion_order, k = typeof S == "number" && Number.isFinite(S) ? Math.floor(S) : c;
    r.push({
      uid: h,
      keys: m,
      comment: g,
      content: d,
      enabled: y,
      constant: b,
      order: k
    });
  }
  return r.sort((c, f) => c.order - f.order), r;
}
function S1(a) {
  const i = Lv(a);
  if (!i.ok) return i;
  if (!et(i.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const o = i.value, r = [];
  let c = "legacy_v1", f = o;
  o.spec === "chara_card_v3" && et(o.data) ? (c = "chara_card_v3", f = o.data) : (o.spec === "chara_card_v2" && et(o.data) || et(o.data) && typeof o.data.name == "string") && (c = "chara_card_v2", f = o.data);
  const d = _a(f, "name", 128);
  if (!d)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = _a(f, "description"), g = _a(f, "personality"), v = _a(f, "scenario"), h = _a(f, "first_mes"), y = nd(f.tags, 32, 48);
  let b = [];
  et(f.character_book) && (b = Bv(f.character_book.entries, r));
  const S = `char_${Go(`${c}:${d}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: Ee({
      spec: c,
      characterId: S,
      name: d,
      description: m,
      personality: g,
      scenario: v,
      firstMessage: h,
      tags: y,
      embeddedLoreEntries: b
    }),
    warnings: r
  };
}
function E1(a) {
  const i = Lv(a);
  if (!i.ok) return i;
  const o = [];
  let r = "Imported Worldbook", c = null;
  if (Array.isArray(i.value))
    c = i.value;
  else if (et(i.value)) {
    const g = _a(i.value, "name", 128);
    g && (r = g), c = i.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const f = Bv(c, o);
  if (f.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const d = f.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Go(`${r}:${d}`)}`;
  return {
    ok: !0,
    data: Ee({
      worldId: m,
      name: r,
      entries: f
    }),
    warnings: o
  };
}
function C1(a) {
  var g, v, h, y, b, S, k, E;
  const i = [], o = /* @__PURE__ */ new Set(), r = ($) => {
    if ($)
      for (const Q of $)
        Q.enabled && (o.has(Q.uid) || (o.add(Q.uid), i.push(Q)));
  };
  r((g = a.worldbook) == null ? void 0 : g.entries), r((v = a.card) == null ? void 0 : v.embeddedLoreEntries), i.sort(($, Q) => $.order - Q.order);
  const c = i.slice(0, td).map(($) => `${$.keys.length > 0 ? `[${$.keys.join(", ")}] ` : ""}${$.comment}: ${$.content}`), f = a.worldIdOverride ?? ((h = a.worldbook) == null ? void 0 : h.worldId) ?? (a.card ? `world_from_${a.card.characterId}` : "world_default"), d = a.characterIdOverride ?? ((y = a.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((b = a.card) == null ? void 0 : b.spec) ?? "worldbook_only",
    characterName: ((S = a.card) == null ? void 0 : S.name) ?? "",
    worldbookName: ((k = a.worldbook) == null ? void 0 : k.name) ?? "",
    scenario: ((E = a.card) == null ? void 0 : E.scenario) ?? "",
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
const _1 = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function Hv(a) {
  return _1;
}
let Uf;
// @__NO_SIDE_EFFECTS__
function A1(a) {
  return Uf == null ? void 0 : Uf.get(a);
}
let Lf;
// @__NO_SIDE_EFFECTS__
function T1(a) {
  return Lf == null ? void 0 : Lf.get(a);
}
let Bf;
// @__NO_SIDE_EFFECTS__
function N1(a, i) {
  var o;
  return (o = Bf == null ? void 0 : Bf.get(a)) == null ? void 0 : o.get(i);
}
// @__NO_SIDE_EFFECTS__
function M1(a) {
  var o, r;
  const i = typeof a;
  return i === "string" ? `"${a}"` : i === "number" || i === "bigint" || i === "boolean" ? `${a}` : i === "object" || i === "function" ? (a && ((r = (o = Object.getPrototypeOf(a)) == null ? void 0 : o.constructor) == null ? void 0 : r.name)) ?? "null" : i;
}
function ji(a, i, o, r, c) {
  const f = c && "input" in c ? c.input : o.value, d = (c == null ? void 0 : c.expected) ?? a.expects ?? null, m = (c == null ? void 0 : c.received) ?? /* @__PURE__ */ M1(f), g = {
    kind: a.kind,
    type: a.type,
    input: f,
    expected: d,
    received: m,
    message: `Invalid ${i}: ${d ? `Expected ${d} but r` : "R"}eceived ${m}`,
    requirement: a.requirement,
    path: c == null ? void 0 : c.path,
    issues: c == null ? void 0 : c.issues,
    lang: r.lang,
    abortEarly: r.abortEarly,
    abortPipeEarly: r.abortPipeEarly
  }, v = a.kind === "schema", h = (c == null ? void 0 : c.message) ?? a.message ?? /* @__PURE__ */ N1(a.reference, g.lang) ?? (v ? /* @__PURE__ */ T1(g.lang) : null) ?? r.message ?? /* @__PURE__ */ A1(g.lang);
  h !== void 0 && (g.message = typeof h == "function" ? h(g) : h), v && (o.typed = !1), o.issues ? o.issues.push(g) : o.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function k1(a, i) {
  return Object.prototype.hasOwnProperty.call(a, i) && i !== "__proto__" && i !== "prototype" && i !== "constructor";
}
function er(a) {
  return a["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (i) => a["~run"]({ value: i }, /* @__PURE__ */ Hv())
  }, a;
}
// @__NO_SIDE_EFFECTS__
function qv(a, i) {
  return {
    kind: "validation",
    type: "max_length",
    reference: qv,
    async: !1,
    expects: `<=${a}`,
    requirement: a,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length > this.requirement && ji(this, "length", o, r, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Iv(a, i) {
  return {
    kind: "validation",
    type: "min_length",
    reference: Iv,
    async: !1,
    expects: `>=${a}`,
    requirement: a,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length < this.requirement && ji(this, "length", o, r, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function D1(a, i, o) {
  return typeof a.fallback == "function" ? a.fallback(i, o) : a.fallback;
}
// @__NO_SIDE_EFFECTS__
function O1(a, i, o) {
  return typeof a.default == "function" ? a.default(i, o) : a.default;
}
// @__NO_SIDE_EFFECTS__
function Vv(a, i) {
  return er({
    kind: "schema",
    type: "object",
    reference: Vv,
    expects: "Object",
    async: !1,
    entries: a,
    message: i,
    "~run"(o, r) {
      var f;
      const c = o.value;
      if (c && typeof c == "object") {
        o.typed = !0, o.value = {};
        for (const d in this.entries) {
          const m = this.entries[d], g = d in c;
          if (g || (m.type === "exact_optional" || m.type === "optional" || m.type === "nullish") && m.default !== void 0) {
            const v = g ? c[d] : /* @__PURE__ */ O1(m), h = m["~run"]({ value: v }, r);
            if (h.issues) {
              const y = {
                type: "object",
                origin: "value",
                input: c,
                key: d,
                value: v
              };
              for (const b of h.issues)
                b.path ? b.path.unshift(y) : b.path = [y], (f = o.issues) == null || f.push(b);
              if (o.issues || (o.issues = h.issues), r.abortEarly) {
                o.typed = !1;
                break;
              }
            }
            h.typed || (o.typed = !1), o.value[d] = h.value;
          } else if (m.fallback !== void 0) o.value[d] = /* @__PURE__ */ D1(m);
          else if (m.type !== "exact_optional" && m.type !== "optional" && m.type !== "nullish" && (ji(this, "key", o, r, {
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
      } else ji(this, "type", o, r);
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Gv(a, i, o) {
  return er({
    kind: "schema",
    type: "record",
    reference: Gv,
    expects: "Object",
    async: !1,
    key: a,
    value: i,
    message: o,
    "~run"(r, c) {
      var d, m;
      const f = r.value;
      if (f && typeof f == "object") {
        r.typed = !0, r.value = {};
        for (const g in f) if (/* @__PURE__ */ k1(f, g)) {
          const v = f[g], h = this.key["~run"]({ value: g }, c);
          if (h.issues) {
            const b = {
              type: "object",
              origin: "key",
              input: f,
              key: g,
              value: v
            };
            for (const S of h.issues)
              S.path = [b], (d = r.issues) == null || d.push(S);
            if (r.issues || (r.issues = h.issues), c.abortEarly) {
              r.typed = !1;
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
              S.path ? S.path.unshift(b) : S.path = [b], (m = r.issues) == null || m.push(S);
            if (r.issues || (r.issues = y.issues), c.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          (!h.typed || !y.typed) && (r.typed = !1), h.typed && (r.value[h.value] = y.value);
        }
      } else ji(this, "type", r, c);
      return r;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Yv(a) {
  return er({
    kind: "schema",
    type: "string",
    reference: Yv,
    expects: "string",
    async: !1,
    message: a,
    "~run"(i, o) {
      return typeof i.value == "string" ? i.typed = !0 : ji(this, "type", i, o), i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function Xv() {
  return er({
    kind: "schema",
    type: "unknown",
    reference: Xv,
    expects: "unknown",
    async: !1,
    "~run"(a) {
      return a.typed = !0, a;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function w1(...a) {
  return er({
    ...a[0],
    pipe: a,
    "~run"(i, o) {
      for (const r of a) if (r.kind !== "metadata") {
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
function R1(a, i, o) {
  const r = a["~run"]({ value: i }, /* @__PURE__ */ Hv());
  return {
    typed: r.typed,
    success: !r.issues,
    output: r.value,
    issues: r.issues
  };
}
const zs = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi, j1 = /* @__PURE__ */ new Set(["普通", "精良", "稀有", "史诗", "传说", "唯一"]);
function z1(a) {
  zs.lastIndex = 0;
  let i = null, o = zs.exec(a);
  for (; o !== null; )
    i = o[1] ?? "", o = zs.exec(a);
  return zs.lastIndex = 0, i === null ? { found: !1, block: "" } : { found: !0, block: i.trim() };
}
function Nl(a) {
  const i = a.trim();
  if (i.length < 2) return null;
  const o = i[0];
  return o !== "'" && o !== '"' || i[i.length - 1] !== o ? null : i.slice(1, -1);
}
function $1(a) {
  const i = [];
  let o = "", r = null, c = 0;
  for (let f = 0; f < a.length; f++) {
    const d = a[f] ?? "";
    if (r !== null) {
      o += d, d === "\\" && f + 1 < a.length ? (f++, o += a[f] ?? "") : d === r && (r = null);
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
function U1(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function L1(a) {
  const i = a.trim();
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
    if (U1(c))
      return c;
  } catch {
    return null;
  }
  return null;
}
function B1(a) {
  const i = [], o = /_\.(set|add|unset|dmg|heal|rest|lore)\s*\(/g;
  let r = 0;
  for (; r < a.length; ) {
    o.lastIndex = r;
    const c = o.exec(a);
    if (!c) break;
    const f = c[1] ?? "", d = o.lastIndex;
    let m = d, g = 1, v = null;
    for (; m < a.length && g > 0; ) {
      const h = a[m] ?? "";
      if (v !== null) {
        if (h === "\\" && m + 1 < a.length) {
          m += 2;
          continue;
        }
        h === v && (v = null);
      } else h === "'" || h === '"' ? v = h : h === "(" ? g++ : h === ")" && g--;
      m++;
    }
    if (g === 0)
      i.push({ method: f, argStr: a.slice(d, m - 1) }), r = m;
    else
      break;
  }
  return i;
}
function H1(a) {
  const { found: i, block: o } = z1(a);
  if (!i)
    return { found: !1, rawBlock: "", calls: [] };
  if (o.length === 0)
    return { found: !0, rawBlock: "", calls: [] };
  const r = [];
  for (const { method: c, argStr: f } of B1(o)) {
    const d = $1(f);
    if (c === "set" && d.length >= 2) {
      const m = Nl(d[0] ?? ""), g = (d[1] ?? "").trim();
      if (m)
        if (g.startsWith("{") && g.endsWith("}")) {
          const v = L1(g);
          v && r.push({ method: "set", path: m, value: v });
        } else {
          const v = Nl(g);
          if (v !== null)
            r.push({ method: "set", path: m, value: v });
          else {
            const h = Number(g);
            Number.isFinite(h) && r.push({ method: "set", path: m, value: h });
          }
        }
    } else if (c === "add" && d.length >= 2) {
      const m = Nl(d[0] ?? ""), g = Number(d[1] ?? "");
      m && Number.isFinite(g) && r.push({ method: "add", path: m, delta: g });
    } else if (c === "unset" && d.length >= 1) {
      const m = Nl(d[0] ?? "");
      m && r.push({ method: "unset", path: m });
    } else if (c === "dmg" && d.length >= 1) {
      const m = Number(d[0] ?? ""), g = (d[1] ?? "").trim() === "true";
      Number.isFinite(m) && m >= 0 && r.push({ method: "dmg", amount: m, bypassShield: g });
    } else if (c === "heal" && d.length >= 1) {
      const m = Number(d[0] ?? "");
      Number.isFinite(m) && m >= 0 && r.push({ method: "heal", amount: m });
    } else if (c === "rest" && d.length >= 1) {
      const m = Nl(d[0] ?? "");
      if (m === "short" || m === "long") {
        const g = d[1] !== void 0 ? Number(d[1]) : Number.NaN;
        r.push({
          method: "rest",
          mode: m,
          ...Number.isFinite(g) ? { roll: g } : {}
        });
      }
    } else if (c === "lore" && d.length >= 2) {
      const m = Nl(d[0] ?? ""), g = Nl(d[1] ?? "");
      m && g && r.push({ method: "lore", name: m, text: g });
    }
  }
  return { found: !0, rawBlock: o, calls: r };
}
function q1(a) {
  const i = {}, o = /进度[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(a);
  o && (i.progress = Number.parseInt(o[1] ?? "0", 10), i.maxProgress = Math.max(1, Number.parseInt(o[2] ?? "3", 10)));
  const r = /风险[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(a);
  r && (i.risk = Number.parseInt(r[1] ?? "0", 10), i.maxRisk = Math.max(1, Number.parseInt(r[2] ?? "3", 10)));
  const c = a.split("|").map((f) => f.trim()).filter((f) => f.length > 0 && !/^(?:进度|风险)[:：]/.test(f));
  return c.length > 0 && (i.note = c.join(" | ").slice(0, 160)), i;
}
function I1(a) {
  const i = {}, o = a.split("|").map((r) => r.trim()).filter((r) => r.length > 0);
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
function V1(a) {
  const i = {}, o = a.split("|").map((f) => f.trim()).filter((f) => f.length > 0), r = [];
  for (const f of o) {
    if (j1.has(f)) {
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
      const v = d[1].split(/[/、,]/).map((h) => h.trim()).filter((h) => h.length > 0).slice(0, 6);
      v.length > 0 && (i.orthogonalTags = v);
    }
    const g = c.replace(/\[[^\]]+\]/g, "").trim();
    i.effect = (g.length > 0 ? g : c).slice(0, 200);
  }
  return i;
}
function Xs(a) {
  const i = {}, o = /数量[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(a);
  o && (i.count = Number.parseInt(o[1] ?? "1", 10), i.maxCount = Math.max(1, Number.parseInt(o[2] ?? "1", 10)));
  const r = /HP[:：]?\s*(\d+)\s*\/\s*(\d+)/i.exec(a);
  r && (i.hp = Number.parseInt(r[1] ?? "0", 10), i.maxHp = Math.max(1, Number.parseInt(r[2] ?? "1", 10)));
  const c = /AC[:：]?\s*(\d+)/i.exec(a);
  c && (i.ac = Number.parseInt(c[1] ?? "10", 10));
  const f = /(?:异常)?DC[:：]?\s*(\d+)/i.exec(a);
  f && (i.dc = Number.parseInt(f[1] ?? "10", 10));
  const d = /动作[:：]\s*([^|]+)/.exec(a);
  d && d[1] && (i.action = d[1].trim().slice(0, 140));
  const m = /状态[:：]\s*([^|]+)/.exec(a);
  if (m && m[1]) {
    const g = m[1].trim().slice(0, 100);
    i.status = g, (g.includes("造物") || g.includes("召唤")) && (i.isConstruct = !0);
  }
  return i;
}
function G1(a) {
  if (Object.keys(a).length === 0)
    return { clear: !0 };
  const o = { active: !0 }, r = a.回合;
  if (typeof r == "string") {
    const d = /R?(\d+)/i.exec(r);
    d && (o.round = Number.parseInt(d[1] ?? "1", 10)), r.includes("我方") ? o.initiativeOwner = "player" : r.includes("敌方") && (o.initiativeOwner = "enemy");
  } else typeof r == "number" && Number.isFinite(r) && (o.round = Math.max(0, Math.round(r)));
  const c = a.友方;
  if (typeof c == "object" && c !== null && !Array.isArray(c)) {
    const d = {};
    for (const [m, g] of Object.entries(c))
      typeof g == "string" && (d[m] = Xs(g));
    Object.keys(d).length > 0 && (o.alliesSet = d);
  }
  const f = a.敌方;
  if (typeof f == "object" && f !== null && !Array.isArray(f)) {
    const d = {};
    for (const [m, g] of Object.entries(f))
      typeof g == "string" && (d[m] = Xs(g));
    Object.keys(d).length > 0 && (o.enemiesSet = d);
  }
  return o;
}
function Y1(a) {
  var B;
  const i = H1(a);
  if (!i.found)
    return { found: !1, rawBlock: "", deltas: {} };
  const o = {}, r = {}, c = {}, f = {}, d = {}, m = {}, g = {}, v = [], h = {}, y = {}, b = {};
  let S = null;
  const k = {}, E = {}, $ = {}, Q = {}, _ = () => (S || (S = {}), S);
  for (const T of i.calls) {
    if (T.method === "dmg") {
      const R = typeof h.damage == "number" ? h.damage : 0;
      h.damage = R + T.amount, T.bypassShield && (h.bypassShield = !0);
      continue;
    }
    if (T.method === "heal") {
      const R = typeof h.heal == "number" ? h.heal : 0;
      h.heal = R + T.amount;
      continue;
    }
    if (T.method === "rest") {
      h.rest = {
        mode: T.mode,
        ...T.roll !== void 0 ? { explicitRoll: T.roll } : {}
      };
      continue;
    }
    if (T.method === "lore") {
      v.push({ name: T.name, text: T.text });
      continue;
    }
    const O = T.path;
    if (T.method === "set") {
      if (O === "环境.时间" && typeof T.value == "string")
        r.time = T.value, Q.time = T.value;
      else if (O === "环境.地点" && typeof T.value == "string")
        r.location = T.value, Q.location = T.value;
      else if (O === "环境.当前目标" && typeof T.value == "string")
        r.currentGoal = T.value;
      else if (O === "环境.地点简记" && typeof T.value == "string")
        r.locationNote = T.value, Q.locationSummary = T.value;
      else if (O === "主角.金钱" && typeof T.value == "number")
        o.goldSet = Math.max(0, Math.floor(T.value));
      else if ((O === "主角.精力或法力" || O === "主角.精力" || O === "主角.法力") && typeof T.value == "number")
        h.mpSet = Math.max(0, Math.floor(T.value));
      else if (O.startsWith("主角.") && O.endsWith("(底线)") && typeof T.value == "number") {
        const R = O.slice(3);
        c[R] = {
          ...c[R] ?? {},
          current: Math.max(0, Math.round(T.value))
        };
      } else if (O === "主角.当前武器" && typeof T.value == "string")
        k.equippedWeapon = T.value, h.weapon = T.value;
      else if (O === "主角.当前防具" && typeof T.value == "string")
        k.equippedArmor = T.value, h.armor = T.value;
      else if (O.startsWith("状态Buff.") && typeof T.value == "string")
        f[O.slice(7)] = T.value;
      else if (O.startsWith("任务.") && typeof T.value == "string")
        d[O.slice(3)] = q1(T.value);
      else if (O.startsWith("角色.") && typeof T.value == "string")
        m[O.slice(3)] = I1(T.value);
      else if (O.startsWith("技能.") && typeof T.value == "string")
        g[O.slice(3)] = T.value;
      else if (O.startsWith("器物志.") && typeof T.value == "string")
        $[O.slice(4)] = V1(T.value);
      else if (O === "战斗" && typeof T.value == "object") {
        const R = G1(T.value);
        S = { ...S ?? {}, ...R };
      } else if (O.startsWith("战斗.敌方.") && typeof T.value == "string") {
        const R = O.slice(6);
        R && (b[R] = Xs(T.value));
      } else if (O.startsWith("战斗.友方.") && typeof T.value == "string") {
        const R = O.slice(6);
        R && (y[R] = Xs(T.value));
      }
    } else if (T.method === "add") {
      if (O === "主角.金钱") {
        const R = typeof o.goldDelta == "number" ? o.goldDelta : 0;
        o.goldDelta = R + T.delta;
      } else if (O === "主角.精力或法力" || O === "主角.精力" || O === "主角.法力") {
        const R = typeof h.mpDelta == "number" ? h.mpDelta : 0;
        h.mpDelta = R + T.delta;
      } else if (O === "主角.经验值" || O === "主角.经验") {
        const R = typeof h.expDelta == "number" ? h.expDelta : 0;
        h.expDelta = Math.max(0, R + T.delta);
      } else if (O.startsWith("主角.") && O.endsWith("(底线)")) {
        const R = O.slice(3), D = ((B = c[R]) == null ? void 0 : B.delta) ?? 0;
        c[R] = {
          ...c[R] ?? {},
          delta: D + Math.round(T.delta)
        };
      } else if (O.startsWith("道具.")) {
        const R = O.slice(3);
        E[R] = (E[R] ?? 0) + T.delta;
      }
    } else if (T.method === "unset") {
      if (O.startsWith("状态Buff."))
        f[O.slice(7)] = null;
      else if (O.startsWith("任务."))
        d[O.slice(3)] = null;
      else if (O.startsWith("角色."))
        m[O.slice(3)] = null;
      else if (O.startsWith("技能."))
        g[O.slice(3)] = null;
      else if (O.startsWith("器物志."))
        $[O.slice(4)] = null;
      else if (O.startsWith("战斗.友方.")) {
        const R = O.slice(6);
        R && (y[R] = null);
      } else if (O.startsWith("战斗.敌方.")) {
        const R = O.slice(6);
        R && (b[R] = null);
      }
    }
  }
  if (Object.keys(r).length > 0 && (o.env = r), Object.keys(c).length > 0 && (o.baselineMeters = c), Object.keys(f).length > 0 && (o.buffsSet = f), Object.keys(d).length > 0 && (o.tasksSet = d), Object.keys(m).length > 0 && (o.rolesSet = m), Object.keys(g).length > 0 && (o.skillsSet = g), v.length > 0 && (o.loreAdd = v), Object.keys(y).length > 0) {
    const T = _(), O = typeof T.alliesSet == "object" && T.alliesSet !== null && !Array.isArray(T.alliesSet) ? T.alliesSet : {};
    T.alliesSet = { ...O, ...y };
  }
  if (Object.keys(b).length > 0) {
    const T = _(), O = typeof T.enemiesSet == "object" && T.enemiesSet !== null && !Array.isArray(T.enemiesSet) ? T.enemiesSet : {};
    T.enemiesSet = { ...O, ...b };
  }
  S && (h.encounter = S), Object.keys(E).length > 0 && (k.inventoryAdd = E), Object.keys($).length > 0 && (k.artifactCodexSet = $);
  const C = {};
  return Object.keys(o).length > 0 && (C["mvu-base"] = o), Object.keys(h).length > 0 && (C["d20-combat"] = h), Object.keys(k).length > 0 && (C["items-economy"] = k), Object.keys(Q).length > 0 && (C.atlas = Q), { found: !0, rawBlock: i.rawBlock, deltas: C };
}
function X1(a) {
  let i = a.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const o = /<\/think>/gi;
  let r = -1;
  for (let f = o.exec(i); f !== null; f = o.exec(i))
    r = f.index + f[0].length;
  r >= 0 && (i = i.slice(r));
  const c = i.search(/<think\b[^>]*>/i);
  return c >= 0 && (i = i.slice(0, c)), i.trim();
}
function P1(a) {
  var r;
  const i = [], o = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let c = o.exec(a); c !== null; c = o.exec(a)) {
    const f = (r = c[1]) == null ? void 0 : r.trim();
    f && f.length > 0 && i.push(f);
  }
  return i;
}
function Q1(a) {
  const i = [];
  let o = !1, r = !1, c = 0, f = -1;
  for (let d = 0; d < a.length; d++) {
    const m = a.charAt(d);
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
    m === "}" && c > 0 && (c--, c === 0 && f >= 0 && (i.push(a.slice(f, d + 1)), f = -1));
  }
  return i;
}
const K1 = /* @__PURE__ */ Vv({
  deltas: /* @__PURE__ */ Gv(
    /* @__PURE__ */ w1(/* @__PURE__ */ Yv(), /* @__PURE__ */ Iv(1), /* @__PURE__ */ qv(64)),
    /* @__PURE__ */ Xv()
  )
});
function F1(a) {
  const i = /* @__PURE__ */ R1(K1, a);
  return i.success ? { ok: !0, data: i.output } : { ok: !1, reason: i.issues.map((r) => r.message).join("; ") || "Invalid sub-API envelope" };
}
function Xp(a, i) {
  var d;
  let o;
  try {
    o = JSON.parse(a);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const r = F1(o);
  if (!r.ok)
    return { ok: !1, code: "ENVELOPE_INVALID", reason: r.reason };
  const c = {}, f = [];
  for (const [m, g] of Object.entries(r.data.deltas)) {
    const v = i.get(m);
    if (!v)
      continue;
    const h = v.extractionSpec.validate(g);
    if (!h.ok) {
      if (((d = v.manifest) == null ? void 0 : d.criticality) === "optional") {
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
function Z1(a, i) {
  var b;
  const o = X1(a);
  if (o.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: o,
      candidateCount: 0
    };
  const r = /* @__PURE__ */ new Map();
  for (const S of i)
    r.set(S.id, S);
  let c = 0;
  const f = (S, k) => {
    let E = null;
    for (let $ = S.length - 1; $ >= 0; $--) {
      const Q = S[$];
      if (!Q) continue;
      c++;
      const _ = Xp(Q, r);
      if (_.ok)
        return {
          hit: {
            ok: !0,
            stage: k,
            matchedSlice: Q,
            deltas: _.deltas,
            candidateCount: c,
            optionalPluginErrors: _.optionalPluginErrors
          }
        };
      (!E || _.code === "PLUGIN_SCHEMA_INVALID") && (E = { code: _.code, reason: _.reason });
    }
    return { hit: null, error: E };
  }, d = P1(o), m = f(d, "fence");
  if (m.hit)
    return m.hit;
  const g = Q1(o), v = f(g, "balanced_brace");
  if (v.hit)
    return v.hit;
  const h = Y1(o);
  if (h.found) {
    c++;
    const S = JSON.stringify({ deltas: h.deltas }), k = Xp(S, r);
    return k.ok ? {
      ok: !0,
      stage: "update_variable_dsl",
      matchedSlice: h.rawBlock,
      deltas: k.deltas,
      candidateCount: c,
      optionalPluginErrors: k.optionalPluginErrors
    } : {
      ok: !1,
      code: k.code,
      reason: k.reason,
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
const J1 = 2e3, W1 = 4e3;
function Pv(a) {
  var r, c;
  const i = [], o = [];
  for (const f of a) {
    const d = f.enabled !== !1 && ((r = f.manifest) == null ? void 0 : r.defaultEnabled) !== !1 ? !0 : f.enabled === !0, m = ((c = f.manifest) == null ? void 0 : c.extractionMode) === "none";
    if (!d || m) {
      o.push(f.id);
      continue;
    }
    i.push(f);
  }
  return i.sort((f, d) => {
    var v, h;
    const m = typeof ((v = f.manifest) == null ? void 0 : v.order) == "number" && Number.isFinite(f.manifest.order) ? Math.floor(f.manifest.order) : 100, g = typeof ((h = d.manifest) == null ? void 0 : h.order) == "number" && Number.isFinite(d.manifest.order) ? Math.floor(d.manifest.order) : 100;
    return m !== g ? m - g : f.id < d.id ? -1 : f.id > d.id ? 1 : 0;
  }), { extractable: i, skippedIds: o };
}
function Pp(a, i, o) {
  const r = a.trim();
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
function $s(a, i) {
  if (!a || a.length === 0)
    return [];
  const o = [];
  for (const r of a)
    if (r.enabled && r.slot === i) {
      const c = r.content.trim();
      c.length > 0 && o.push(c);
    }
  return o;
}
function Us(a, i, o, r) {
  if (!a || a.length === 0)
    return { texts: [], hasCharter: !1 };
  const c = [];
  for (const f of a)
    for (const d of f.sections) {
      if (d.target !== "sub_api" || (d.slot ?? "slot1_head") !== r || d.linkedPluginId && !o.has(d.linkedPluginId))
        continue;
      const g = Rv(d, i);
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
function eS(a) {
  var se, le, W, ie, ue, F, X;
  const i = Math.max(128, a.maxAncestorSummaryChars ?? J1), o = Math.max(256, a.maxStoryChars ?? W1), r = Pp(a.ancestorSummary, i, !1), c = Pp(a.latestStory, o, !0), { extractable: f, skippedIds: d } = Pv(a.plugins), m = f.map((P) => P.id), g = new Set(m), v = f.map((P) => {
    var he;
    const fe = Object.entries(P.extractionSpec.collectionCaps).map(([xe, N]) => `${xe}<=${N}`).join(", "), Y = fe.length > 0 ? ` [caps: ${fe}]` : "", de = ((he = P.manifest) == null ? void 0 : he.criticality) === "optional" ? " (optional)" : "";
    return `- "${P.id}"${de}: ${P.extractionSpec.promptHint}${Y}`;
  }), h = Us(a.promptPacks, a.promptOverrides, g, "slot1_head"), y = Us(a.promptPacks, a.promptOverrides, g, "slot2_after_dsl"), b = Us(a.promptPacks, a.promptOverrides, g, "slot3_before_scene"), S = Us(a.promptPacks, a.promptOverrides, g, "slot4_tail"), k = [];
  k.push(...$s(a.customPrompts, "slot1_head"));
  const E = ((se = a.charterPrompt) == null ? void 0 : se.trim()) ?? "";
  E.length > 0 && k.push(E), k.push(...h.texts), E.length === 0 && !h.hasCharter ? k.push(
    [
      "You are a deterministic RPG state extractor.",
      'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
      "Do not include prose, explanations, or markdown outside the JSON object.",
      "Only emit finite numbers within declared bounds and respect collection caps.",
      "Active plugin extraction specs:",
      ...v
    ].join(`
`)
  ) : v.length > 0 && k.push(["Active plugin extraction specs:", ...v].join(`
`));
  const $ = ((le = a.anomalyPatchPrompt) == null ? void 0 : le.trim()) ?? "";
  $.length > 0 && k.push($), k.push(...y.texts);
  const Q = ((W = a.extraNote) == null ? void 0 : W.trim()) ?? "";
  Q.length > 0 && k.push(`<user_custom_compiler_note>
${Q}
</user_custom_compiler_note>`), k.push(...$s(a.customPrompts, "slot2_after_dsl"));
  const _ = k.join(`

`), C = [];
  C.push(...b.texts), C.push(...$s(a.customPrompts, "slot3_before_scene"));
  const B = [
    "[ANCESTOR_STATE_SUMMARY]",
    r.value || "(initial state)"
  ], T = ((ie = a.userInput) == null ? void 0 : ie.trim()) ?? "";
  T.length > 0 && B.push("", "[USER_INPUT]", T), B.push("", "[LATEST_STORY_FLOOR]", c.value || "(empty story)"), C.push(B.join(`
`));
  const O = ((ue = a.overrideHint) == null ? void 0 : ue.trim()) ?? "";
  O.length > 0 && C.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${O}
</override_hint>`
  ), C.push(...S.texts);
  const R = ((F = a.tailLockPrompt) == null ? void 0 : F.trim()) ?? "";
  R.length > 0 && C.push(R), C.push(...$s(a.customPrompts, "slot4_tail"));
  const D = ((X = a.repairFeedback) == null ? void 0 : X.trim()) ?? "";
  D.length > 0 && C.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${D}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。
</syntax_repair_feedback>`
  );
  const te = C.join(`

`), ee = el(_) + el(te);
  return {
    systemPrompt: _,
    userPrompt: te,
    estimatedBytes: ee,
    activePluginIds: m,
    skippedPluginIds: d,
    storyTruncated: c.truncated,
    summaryTruncated: r.truncated,
    hasOverrideHint: O.length > 0,
    hasRepairFeedback: D.length > 0
  };
}
const tS = 20, nS = 600;
function aS(a, i = nS) {
  return a.length <= i ? a : `${a.slice(0, i)}...(truncated ${a.length - i} chars)`;
}
function Qv(a = tS) {
  const i = Math.max(1, a), o = [];
  let r = 0;
  return {
    record(c) {
      r++;
      const f = {
        ...c,
        id: `diag_${r}`,
        rawReplyPreview: aS(c.rawReplyPreview)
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
const lS = 35e3, iS = 2, oS = 300;
function rS(a) {
  if (typeof a != "object" || a === null) return null;
  if ("status" in a) {
    const i = a.status;
    if (typeof i == "number" && Number.isFinite(i))
      return i;
  }
  return null;
}
function sS(a) {
  const i = a instanceof Error ? a.message : typeof a == "string" ? a : "Unknown sub-API error", o = i.toLowerCase(), r = rS(a);
  return a instanceof Error && a.name === "AbortError" || o.includes("abort") ? { kind: "aborted", retryable: !1, message: i } : r === 429 || o.includes("429") || o.includes("rate limit") || o.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: i } : r !== null && r >= 500 && r <= 599 || o.includes("network") || o.includes("fetch") || o.includes("econnreset") || o.includes("econnrefused") || o.includes("socket") || o.includes("temporarily unavailable") || o.includes("502") || o.includes("503") || o.includes("504") ? { kind: "network", retryable: !0, message: i } : { kind: "unknown", retryable: !1, message: i };
}
function uS(a, i, o) {
  return o.aborted ? Promise.resolve(!1) : new Promise((r) => {
    let c = !1;
    const f = () => {
      c || (c = !0, a.clearTimeout(d), o.removeEventListener("abort", f), r(!1));
    }, d = a.setTimeout(() => {
      c || (c = !0, o.removeEventListener("abort", f), r(!0));
    }, i);
    o.addEventListener("abort", f);
  });
}
function cS(a) {
  const { scheduler: i } = a, o = a.createAbortController ?? sd, r = a.timeoutMs ?? lS, c = a.debounceMs ?? eu, f = Math.max(0, a.maxRetries ?? iS), d = Math.max(10, a.retryBaseDelayMs ?? oS), m = Math.max(0, Math.min(2, a.maxRepairAttempts ?? 0)), g = a.diagnostics ?? Qv(), v = a.validateToken;
  let h = !1, y = null, b = null, S = null;
  function k(C) {
    if (h)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!C)
      return { valid: !0 };
    if (C.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (v) {
      const B = v(C);
      if (!B.valid)
        return {
          valid: !1,
          kind: B.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${B.reason}`
        };
    }
    return { valid: !0 };
  }
  function E(C, B, T, O, R, D) {
    return g.record({
      timestampMs: i.now(),
      ...C.token ? { floorTurnUid: C.token.floorTurnUid, swipeUid: C.token.swipeUid } : {},
      ...C.provider ? { provider: C.provider } : {},
      failureKind: B,
      reason: T,
      rawReplyPreview: O,
      attempts: R,
      elapsedMs: D
    });
  }
  async function $(C, B, T, O) {
    const R = o();
    let D = !1;
    const te = () => {
      R.abort(O.reason ?? "Outer signal aborted");
    };
    O.aborted ? R.abort(O.reason ?? "Outer signal aborted") : O.addEventListener("abort", te);
    let ee = null;
    try {
      const se = new Promise((ie) => {
        ee = i.setTimeout(() => {
          D = !0, R.abort("SUBAPI_TIMEOUT"), ie({ timedOut: !0 });
        }, r);
      }), le = C({
        systemPrompt: B,
        userPrompt: T,
        signal: R.signal
      }).then((ie) => ({ timedOut: !1, response: ie })), W = await Promise.race([le, se]);
      return W.timedOut || D ? (le.catch(() => {
      }), { timedOut: !0 }) : W;
    } finally {
      ee !== null && i.clearTimeout(ee), O.removeEventListener("abort", te);
    }
  }
  async function Q(C, B) {
    var P, fe;
    const T = i.now(), { extractable: O } = Pv(C.plugins);
    if (O.length === 0)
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
    const R = a.requestSubApi;
    if (!R) {
      const Y = "No requestSubApi transport configured", de = E(C, "unknown", Y, "", 0, i.now() - T);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: Y,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - T,
        diagnostic: de
      };
    }
    const D = k(C.token);
    if (!D.valid)
      return {
        ok: !1,
        failureKind: D.kind,
        reason: D.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - T
      };
    if (B != null && B.aborted)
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
    const te = o(), ee = () => te.abort("TOKEN_ABORTED"), se = () => te.abort("SUPERSEDED");
    (P = C.token) == null || P.signal.addEventListener("abort", ee), B == null || B.addEventListener("abort", se);
    const le = Math.max(
      0,
      Math.min(2, C.maxRepairAttempts ?? m)
    ), W = (Y) => eS({
      ancestorSummary: C.ancestorSummary,
      latestStory: C.latestStory,
      plugins: O,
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
      ...Y !== void 0 ? { repairFeedback: Y } : {}
    });
    let ie = W(), ue = 0, F = 0, X = 0;
    try {
      for (; ; ) {
        const Y = k(C.token);
        if (!Y.valid)
          return {
            ok: !1,
            failureKind: Y.kind,
            reason: Y.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ue,
            repairAttemptsUsed: X,
            elapsedMs: i.now() - T
          };
        if (B != null && B.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ue,
            repairAttemptsUsed: X,
            elapsedMs: i.now() - T
          };
        ue++;
        try {
          const de = await $(
            R,
            ie.systemPrompt,
            ie.userPrompt,
            te.signal
          );
          if (de.timedOut) {
            const q = i.now() - T, ae = `Sub-API request timed out after ${r}ms`, re = E(C, "timeout", ae, "", ue, q);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: ae,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: q,
              diagnostic: re
            };
          }
          const he = k(C.token);
          if (!he.valid)
            return {
              ok: !1,
              failureKind: he.kind,
              reason: he.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - T
            };
          if (B != null && B.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - T
            };
          const xe = Z1(de.response.rawText, O), N = i.now() - T;
          if (!xe.ok) {
            if (X < le) {
              X++, ie = W(xe.reason);
              continue;
            }
            const q = E(
              C,
              "schema_invalid",
              xe.reason,
              de.response.rawText,
              ue,
              N
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: xe.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: N,
              diagnostic: q
            };
          }
          return {
            ok: !0,
            deltas: xe.deltas,
            stage: xe.stage,
            attempts: ue,
            repairAttemptsUsed: X,
            elapsedMs: N,
            channel: de.response.channel,
            optionalPluginErrors: xe.optionalPluginErrors
          };
        } catch (de) {
          const he = k(C.token);
          if (!he.valid)
            return {
              ok: !1,
              failureKind: he.kind,
              reason: he.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - T
            };
          if (B != null && B.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - T
            };
          const xe = sS(de);
          if (xe.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: xe.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ue,
              repairAttemptsUsed: X,
              elapsedMs: i.now() - T
            };
          if (xe.retryable && F < f) {
            F++;
            const re = d * Math.pow(2, F - 1);
            if (!await uS(i, re, te.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: ue,
                repairAttemptsUsed: X,
                elapsedMs: i.now() - T
              };
            continue;
          }
          const q = i.now() - T, ae = E(
            C,
            xe.kind,
            xe.message,
            "",
            ue,
            q
          );
          return {
            ok: !1,
            failureKind: xe.kind,
            reason: xe.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: ue,
            repairAttemptsUsed: X,
            elapsedMs: q,
            diagnostic: ae
          };
        }
      }
    } finally {
      (fe = C.token) == null || fe.signal.removeEventListener("abort", ee), B == null || B.removeEventListener("abort", se);
    }
  }
  function _(C = "Cancelled pending debounced sub-API request") {
    if (y !== null && (i.clearTimeout(y), y = null), b) {
      const B = b;
      b = null, B({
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
    S && (S.abort(C), S = null);
  }
  return {
    executeNow(C) {
      return Q(C);
    },
    scheduleDebounced(C) {
      return _("Superseded by newer debounced swipe/request"), h ? Promise.resolve({
        ok: !1,
        failureKind: "aborted",
        reason: "Sub-API orchestrator disposed",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      }) : new Promise((B) => {
        b = B, y = i.setTimeout(() => {
          y = null, b = null;
          const T = o();
          S = T, Q(C, T.signal).then((O) => {
            S === T && (S = null), B(O);
          });
        }, c);
      });
    },
    cancelPending: _,
    getDiagnostics() {
      return g.list();
    },
    clearDiagnostics() {
      g.clear();
    },
    dispose() {
      h = !0, _("Sub-API orchestrator disposed"), g.clear();
    }
  };
}
const Gs = 40, ad = 20, fS = 2;
function nl(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function yt(a, i, o) {
  return typeof a == "number" && Number.isFinite(a) && a >= i && a <= o;
}
function Ta(a, i, o) {
  return typeof a == "string" && a.length >= i && a.length <= o;
}
function ld(a) {
  return a <= -25 ? "hostile" : a >= 70 ? "bonded" : a >= 25 ? "friendly" : "neutral";
}
function Qp(a, i, o, r, c) {
  const f = r > c, d = a <= Math.floor(i * 0.2), m = o <= 0, g = [];
  return f && g.push("ENCUMBERED"), d && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: f, criticalHp: d, exhausted: m, derivedTags: g };
}
function dS(a) {
  if (!Array.isArray(a)) return [];
  const i = [];
  for (const o of a) {
    if (i.length >= Gs) break;
    if (!nl(o) || !Ta(o.id, 1, 64) || !Ta(o.name, 1, 64) || !yt(o.qty, 1, 9999))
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
function mS(a) {
  if (!Array.isArray(a)) return [];
  const i = [];
  for (const o of a) {
    if (i.length >= ad) break;
    if (!nl(o) || !Ta(o.actorId, 1, 64) || !Ta(o.name, 1, 64) || !yt(o.affinity, -100, 100))
      continue;
    const r = Math.round(o.affinity);
    i.push({
      actorId: o.actorId,
      name: o.name,
      affinity: r,
      tier: ld(r)
    });
  }
  return i;
}
function gS(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const i = [];
  for (const o of a) {
    if (!nl(o))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!Ta(o.id, 1, 64) || !Ta(o.name, 1, 64))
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
function hS(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const i = [];
  for (const o of a) {
    if (!nl(o))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!Ta(o.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!yt(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    i.push({ id: o.id, qty: Math.floor(o.qty) });
  }
  return { ok: !0, value: i };
}
function pS(a) {
  if (!Array.isArray(a))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (a.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const i = [];
  for (const o of a) {
    if (!nl(o))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!Ta(o.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (o.name !== void 0 && !Ta(o.name, 1, 64))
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
function vS(a) {
  return nl(a) && typeof a.hp == "number" && typeof a.maxHp == "number" && typeof a.encumbered == "boolean" && typeof a.criticalHp == "boolean" && typeof a.exhausted == "boolean";
}
function yS() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: fS,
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
      if (!nl(a) || !yt(a.hp, 0, 9999) || !yt(a.maxHp, 1, 9999) || !yt(a.load, 0, 9999) || !yt(a.maxLoad, 1, 9999))
        return o;
      const r = Math.min(a.hp, a.maxHp), c = a.maxHp, f = yt(a.maxMp, 1, 9999) ? a.maxMp : o.maxMp, d = yt(a.mp, 0, f) ? a.mp : Math.min(o.mp, f), m = yt(a.maxStamina, 1, 9999) ? a.maxStamina : o.maxStamina, g = yt(a.stamina, 0, m) ? a.stamina : Math.min(o.stamina, m), v = yt(a.gold, 0, 9999999) ? Math.floor(a.gold) : o.gold, h = a.load, y = a.maxLoad, b = Qp(r, c, g, h, y);
      return {
        hp: r,
        maxHp: c,
        mp: d,
        maxMp: f,
        stamina: g,
        maxStamina: m,
        gold: v,
        load: h,
        maxLoad: y,
        ...b,
        inventory: dS(a.inventory),
        relationships: mS(a.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Gs,
        relationships: ad
      },
      validate(a) {
        if (!nl(a))
          return { ok: !1, reason: "Delta must be an object" };
        const i = a.hpDelta, o = a.mpDelta, r = a.staminaDelta, c = a.goldDelta, f = a.loadDelta;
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
        if (a.inventoryAdd !== void 0) {
          const v = gS(a.inventoryAdd);
          if (!v.ok) return v;
          d = v.value;
        }
        let m;
        if (a.inventoryRemove !== void 0) {
          const v = hS(a.inventoryRemove);
          if (!v.ok) return v;
          m = v.value;
        }
        let g;
        if (a.relationshipDeltas !== void 0) {
          const v = pS(a.relationshipDeltas);
          if (!v.ok) return v;
          g = v.value;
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
    reduce(a, i, o) {
      const r = Math.max(0, Math.min(a.maxHp, a.hp + (i.hpDelta ?? 0))), c = Math.max(0, Math.min(a.maxMp, a.mp + (i.mpDelta ?? 0))), f = Math.max(
        0,
        Math.min(a.maxStamina, a.stamina + (i.staminaDelta ?? 0))
      ), d = Math.max(0, Math.floor(a.gold + (i.goldDelta ?? 0))), m = Math.max(0, a.load + (i.loadDelta ?? 0)), g = /* @__PURE__ */ new Map();
      for (const S of a.inventory)
        g.set(S.id, S);
      if (i.inventoryAdd)
        for (const S of i.inventoryAdd) {
          const k = g.get(S.id);
          k ? g.set(S.id, {
            ...k,
            name: S.name,
            qty: Math.min(9999, k.qty + S.qty),
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          }) : g.size < Gs && g.set(S.id, {
            id: S.id,
            name: S.name,
            qty: S.qty,
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          });
        }
      if (i.inventoryRemove)
        for (const S of i.inventoryRemove) {
          const k = g.get(S.id);
          if (!k) continue;
          const E = k.qty - S.qty;
          E <= 0 ? g.delete(S.id) : g.set(S.id, { ...k, qty: E });
        }
      const v = [...g.values()], h = /* @__PURE__ */ new Map();
      for (const S of a.relationships)
        h.set(S.actorId, S);
      if (i.relationshipDeltas)
        for (const S of i.relationshipDeltas) {
          const k = h.get(S.actorId);
          if (k) {
            const E = Math.max(-100, Math.min(100, Math.round(k.affinity + S.affinityDelta)));
            h.set(S.actorId, {
              actorId: k.actorId,
              name: S.name ?? k.name,
              affinity: E,
              tier: ld(E)
            });
          } else if (h.size < ad) {
            const E = Math.max(-100, Math.min(100, Math.round(S.affinityDelta)));
            h.set(S.actorId, {
              actorId: S.actorId,
              name: S.name ?? S.actorId,
              affinity: E,
              tier: ld(E)
            });
          }
        }
      const y = [...h.values()], b = Qp(r, a.maxHp, f, m, a.maxLoad);
      return {
        ...a,
        hp: r,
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
      const i = a.derivedTags.map((f) => `[${f}]`).join(" "), o = i.length > 0 ? ` ${i}` : "", r = a.inventory.length > 0 ? ` | Bag ${a.inventory.length}/${Gs}` : "", c = a.relationships.length > 0 ? ` | Rel ${a.relationships.map((f) => `${f.name}:${f.affinity}(${f.tier})`).join(",")}` : "";
      return `HP ${a.hp}/${a.maxHp} | MP ${a.mp}/${a.maxMp} | STA ${a.stamina}/${a.maxStamina} | Gold ${a.gold} | Load ${a.load}/${a.maxLoad}${r}${c}${o}`;
    },
    postCommit(a, i) {
      const o = a["core-stats-ref"];
      if (!vS(o))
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
const Xo = "mvu-base", bS = "1.0.0", xS = 1, SS = {
  scope: "global",
  criticality: "critical",
  extractionMode: "subapi",
  toggleable: !1,
  defaultEnabled: !0,
  order: 10,
  displayName: "MVU Base Core",
  description: "Universal Masic v8.1.0 core ruleset: fixed/flat containers, 5-atom collapse, dual-track task clocks, baseline collapse loop, hard tail-tags, and NPC roster/lore."
};
function ES(a, i) {
  const o = [];
  for (const [r, c] of Object.entries(a.roles)) {
    const f = c.hpCurrent !== void 0 && c.hpMax !== void 0 ? ` | HP:${c.hpCurrent}/${c.hpMax}` : "", d = a.loreLog.filter((g) => g.name === r).slice(-3).map((g) => `[${g.time}] ${g.text}`).join("；"), m = [
      `角色 ${r}：${c.camp} | ${c.panel}${f} | 好感:${c.affinity} | 状态:${c.status}`,
      ...d ? [`近期履历：${d}`] : []
    ].join(`
`);
    o.push({
      id: `${Xo}:role:${r}`,
      pluginId: Xo,
      scope: "global",
      keys: [r],
      priority: 40,
      content: m,
      tags: ["role", c.camp]
    });
  }
  return o;
}
const CS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), _S = /* @__PURE__ */ new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]), Kp = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), Kv = /[（(]\s*护盾\s*[）)]/, AS = /[（(]\s*载具\s*[）)]/, Fv = /[（(]\s*战时\s*[）)]/, Zv = /[（(]\s*负面\s*[）)]/, TS = /[（(]\s*永久\s*[）)]/, NS = /[（(]\s*底线\s*[）)]/, MS = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, Jv = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, Wv = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, ey = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function fn(a) {
  return CS.has(a);
}
function fd(a) {
  return TS.test(a);
}
function ty(a) {
  return Kv.test(a);
}
function ny(a) {
  return AS.test(a);
}
function kS(a) {
  return !fd(a) && (Kv.test(a) || Fv.test(a));
}
function DS(a) {
  return !fd(a) && (Zv.test(a) || Fv.test(a));
}
function OS(a) {
  return Zv.test(a);
}
function Ps(a) {
  const i = a.replace(NS, "").trim();
  return i.length > 0 ? i : a.trim();
}
function id(a) {
  return a.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function ay(a) {
  const i = a.match(Jv);
  if (i && i[2] !== void 0)
    return { value: Number(i[2]), kind: "named" };
  const o = a.match(Wv);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "lead" };
  const r = a.match(ey);
  return r && r[2] !== void 0 ? { value: Number(r[2]), kind: "unit" } : null;
}
function wS(a, i, o) {
  const r = Math.max(0, Math.floor(o)), c = i.kind === "named" ? Jv : i.kind === "lead" ? Wv : ey;
  return a.replace(c, (f, d) => `${d}${String(r)}`);
}
function Qs(a) {
  const i = a.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function Vn(a, i, o = !1) {
  if (!i)
    return null;
  if (Object.prototype.hasOwnProperty.call(a, i))
    return i;
  const r = Qs(i);
  if (!r.core)
    return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = Qs(f);
    d.core === r.core && (r.quality && d.quality && r.quality !== d.quality || o && r.note && d.note && r.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function ly(a) {
  const i = a.trim();
  if (_S.has(i.toLowerCase()) || MS.test(i))
    return !0;
  if (ty(i) || ny(i)) {
    const o = ay(i);
    if (!o || !Number.isFinite(o.value) || o.value <= 0)
      return !0;
  }
  return !1;
}
function RS(a, i) {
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
  const r = [
    {
      id: "core_env",
      title: `${a.protagonistName} · 环境与资产`,
      widgets: o
    }
  ], c = Object.entries(a.buffs);
  c.length > 0 && r.push({
    id: "buffs",
    title: "状态 Buff",
    widgets: [
      {
        kind: "tag_list",
        tags: c.map(([d, m]) => `${OS(m) ? "⚠ " : ""}${d}: ${m}`)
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
  return f.length > 0 && r.push({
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
    sections: r
  };
}
const jS = [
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
`), zS = [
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
`), nu = 32, au = 20, lu = 24, iu = 32, ou = 8, ru = 20;
function In(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function en(a, i, o, r) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(a);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Sa(a, i, o) {
  return typeof a != "string" ? { ok: !1, reason: `${o} must be a string` } : a.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: a };
}
function $o(a, i, o) {
  const r = Object.keys(a);
  if (r.length > i)
    return `${o} exceeds max entries (${i})`;
  for (const c of r)
    if (fn(c) || c.trim().length === 0 || c.length > 80)
      return `${o} contains invalid or forbidden key '${c}'`;
  return null;
}
function $S(a) {
  if (!In(a))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let i;
  if (a.env !== void 0) {
    if (!In(a.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const b of ["time", "location", "currentGoal", "locationNote"])
      if (a.env[b] !== void 0) {
        const S = Sa(a.env[b], 160, `env.${b}`);
        if (!S.ok) return S;
        y[b] = S.value;
      }
    i = y;
  }
  let o;
  if (a.protagonistName !== void 0) {
    const y = Sa(a.protagonistName, 60, "protagonistName");
    if (!y.ok) return y;
    o = y.value;
  }
  let r;
  if (a.goldDelta !== void 0) {
    const y = en(a.goldDelta, -1e6, 1e6, "goldDelta");
    if (!y.ok) return y;
    r = y.value;
  }
  let c;
  if (a.goldSet !== void 0) {
    const y = en(a.goldSet, 0, 1e8, "goldSet");
    if (!y.ok) return y;
    c = y.value;
  }
  let f;
  if (a.baselineMeters !== void 0) {
    if (!In(a.baselineMeters))
      return { ok: !1, reason: "baselineMeters must be a plain object" };
    const y = $o(a.baselineMeters, ou, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [b, S] of Object.entries(a.baselineMeters)) {
      if (!In(S))
        return { ok: !1, reason: `baselineMeters.${b} must be an object` };
      const k = {};
      if (S.current !== void 0) {
        const E = en(S.current, 0, 1e4, `baselineMeters.${b}.current`);
        if (!E.ok) return E;
        k.current = E.value;
      }
      if (S.delta !== void 0) {
        const E = en(S.delta, -1e4, 1e4, `baselineMeters.${b}.delta`);
        if (!E.ok) return E;
        k.delta = E.value;
      }
      if (S.max !== void 0) {
        const E = en(S.max, 1, 1e4, `baselineMeters.${b}.max`);
        if (!E.ok) return E;
        k.max = E.value;
      }
      f[b] = k;
    }
  }
  let d;
  if (a.buffsSet !== void 0) {
    if (!In(a.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = $o(a.buffsSet, nu, "buffsSet");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [b, S] of Object.entries(a.buffsSet))
      if (S === null)
        d[b] = null;
      else {
        const k = Sa(S, 180, `buffsSet.${b}`);
        if (!k.ok) return k;
        d[b] = k.value;
      }
  }
  let m;
  if (a.tasksSet !== void 0) {
    if (!In(a.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = $o(a.tasksSet, au, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [b, S] of Object.entries(a.tasksSet)) {
      if (S === null) {
        m[b] = null;
        continue;
      }
      if (!In(S))
        return { ok: !1, reason: `tasksSet.${b} must be an object or null` };
      const k = {};
      if (S.progress !== void 0) {
        const E = en(S.progress, 0, 100, `tasksSet.${b}.progress`);
        if (!E.ok) return E;
        k.progress = E.value;
      }
      if (S.progressDelta !== void 0) {
        const E = en(S.progressDelta, -100, 100, `tasksSet.${b}.progressDelta`);
        if (!E.ok) return E;
        k.progressDelta = E.value;
      }
      if (S.maxProgress !== void 0) {
        const E = en(S.maxProgress, 1, 100, `tasksSet.${b}.maxProgress`);
        if (!E.ok) return E;
        k.maxProgress = E.value;
      }
      if (S.risk !== void 0) {
        const E = en(S.risk, 0, 100, `tasksSet.${b}.risk`);
        if (!E.ok) return E;
        k.risk = E.value;
      }
      if (S.riskDelta !== void 0) {
        const E = en(S.riskDelta, -100, 100, `tasksSet.${b}.riskDelta`);
        if (!E.ok) return E;
        k.riskDelta = E.value;
      }
      if (S.maxRisk !== void 0) {
        const E = en(S.maxRisk, 1, 100, `tasksSet.${b}.maxRisk`);
        if (!E.ok) return E;
        k.maxRisk = E.value;
      }
      if (S.note !== void 0) {
        const E = Sa(S.note, 160, `tasksSet.${b}.note`);
        if (!E.ok) return E;
        k.note = E.value;
      }
      m[b] = k;
    }
  }
  let g;
  if (a.rolesSet !== void 0) {
    if (!In(a.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = $o(a.rolesSet, lu, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [b, S] of Object.entries(a.rolesSet)) {
      if (S === null) {
        g[b] = null;
        continue;
      }
      if (!In(S))
        return { ok: !1, reason: `rolesSet.${b} must be an object or null` };
      const k = {};
      if (S.camp !== void 0) {
        if (S.camp !== "友方" && S.camp !== "敌方" && S.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${b}.camp must be 友方|敌方|中立` };
        k.camp = S.camp;
      }
      if (S.panel !== void 0) {
        const E = Sa(S.panel, 80, `rolesSet.${b}.panel`);
        if (!E.ok) return E;
        k.panel = E.value;
      }
      if (S.hpCurrent !== void 0) {
        const E = en(S.hpCurrent, 0, 1e5, `rolesSet.${b}.hpCurrent`);
        if (!E.ok) return E;
        k.hpCurrent = E.value;
      }
      if (S.hpMax !== void 0) {
        const E = en(S.hpMax, 1, 1e5, `rolesSet.${b}.hpMax`);
        if (!E.ok) return E;
        k.hpMax = E.value;
      }
      if (S.affinity !== void 0) {
        const E = en(S.affinity, -100, 100, `rolesSet.${b}.affinity`);
        if (!E.ok) return E;
        k.affinity = E.value;
      }
      if (S.affinityDelta !== void 0) {
        const E = en(S.affinityDelta, -100, 100, `rolesSet.${b}.affinityDelta`);
        if (!E.ok) return E;
        k.affinityDelta = E.value;
      }
      if (S.status !== void 0) {
        const E = Sa(S.status, 120, `rolesSet.${b}.status`);
        if (!E.ok) return E;
        k.status = E.value;
      }
      g[b] = k;
    }
  }
  let v;
  if (a.skillsSet !== void 0) {
    if (!In(a.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = $o(a.skillsSet, iu, "skillsSet");
    if (y) return { ok: !1, reason: y };
    v = {};
    for (const [b, S] of Object.entries(a.skillsSet))
      if (S === null)
        v[b] = null;
      else {
        const k = Sa(S, 180, `skillsSet.${b}`);
        if (!k.ok) return k;
        v[b] = k.value;
      }
  }
  let h;
  if (a.loreAdd !== void 0) {
    if (!Array.isArray(a.loreAdd) || a.loreAdd.length > 8)
      return { ok: !1, reason: "loreAdd must be an array of at most 8 entries" };
    h = [];
    for (let y = 0; y < a.loreAdd.length; y++) {
      const b = a.loreAdd[y];
      if (!In(b))
        return { ok: !1, reason: `loreAdd[${y}] must be an object` };
      const S = Sa(b.name, 60, `loreAdd[${y}].name`);
      if (!S.ok || S.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const k = Sa(b.text, 120, `loreAdd[${y}].text`);
      if (!k.ok || k.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].text must be a non-empty string` };
      h.push({ name: S.value.trim(), text: k.value.trim() });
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
      ...v !== void 0 ? { skillsSet: v } : {},
      ...h !== void 0 ? { loreAdd: h } : {}
    }
  };
}
const Fp = /倒地|濒死/, US = /倒地|濒死|战后负伤/;
function iy() {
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
function cn(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Ye(a, i, o) {
  return Number.isFinite(a) ? Math.max(i, Math.min(o, Math.round(a))) : i;
}
function la(a, i) {
  const o = Object.keys(a);
  if (o.length <= i)
    return a;
  const r = {};
  for (const c of o.slice(o.length - i)) {
    const f = a[c];
    f !== void 0 && (r[c] = f);
  }
  return r;
}
function LS(a) {
  const i = iy();
  if (!cn(a))
    return i;
  let o = i.env;
  cn(a.env) && (o = {
    time: typeof a.env.time == "string" && a.env.time.trim().length > 0 ? a.env.time.slice(0, 160) : i.env.time,
    location: typeof a.env.location == "string" && a.env.location.trim().length > 0 ? id(a.env.location.slice(0, 160)) : i.env.location,
    currentGoal: typeof a.env.currentGoal == "string" ? a.env.currentGoal.slice(0, 160) : i.env.currentGoal,
    locationNote: typeof a.env.locationNote == "string" ? a.env.locationNote.slice(0, 160) : i.env.locationNote
  });
  const r = typeof a.protagonistName == "string" && a.protagonistName.trim().length > 0 ? a.protagonistName.trim().slice(0, 60) : i.protagonistName, c = typeof a.gold == "number" && Number.isFinite(a.gold) ? Ye(a.gold, 0, 1e8) : i.gold, f = {};
  if (cn(a.baselineMeters))
    for (const [b, S] of Object.entries(a.baselineMeters)) {
      if (fn(b) || !cn(S)) continue;
      const k = typeof S.max == "number" && Number.isFinite(S.max) ? Ye(S.max, 1, 1e4) : 10, E = typeof S.current == "number" && Number.isFinite(S.current) ? Ye(S.current, 0, k) : k;
      f[b] = {
        key: b,
        displayName: typeof S.displayName == "string" && S.displayName.trim().length > 0 ? S.displayName.trim() : Ps(b),
        current: E,
        max: k
      };
    }
  const d = {};
  if (cn(a.buffs))
    for (const [b, S] of Object.entries(a.buffs))
      fn(b) || typeof S != "string" || ly(S) || (d[b] = S.slice(0, 180));
  const m = {};
  if (cn(a.tasks))
    for (const [b, S] of Object.entries(a.tasks)) {
      if (fn(b) || !cn(S)) continue;
      const k = typeof S.maxProgress == "number" ? Ye(S.maxProgress, 1, 100) : 3, E = typeof S.maxRisk == "number" ? Ye(S.maxRisk, 1, 100) : 3;
      m[b] = {
        progress: typeof S.progress == "number" ? Ye(S.progress, 0, k) : 0,
        maxProgress: k,
        risk: typeof S.risk == "number" ? Ye(S.risk, 0, E) : 0,
        maxRisk: E,
        note: typeof S.note == "string" ? S.note.slice(0, 160) : ""
      };
    }
  const g = {};
  if (cn(a.roles))
    for (const [b, S] of Object.entries(a.roles)) {
      if (fn(b) || !cn(S)) continue;
      const k = S.camp === "友方" || S.camp === "敌方" || S.camp === "中立" ? S.camp : "中立", E = typeof S.hpMax == "number" && Number.isFinite(S.hpMax) ? Ye(S.hpMax, 1, 1e5) : void 0, $ = typeof S.hpCurrent == "number" && Number.isFinite(S.hpCurrent) ? Ye(S.hpCurrent, 0, E ?? 1e5) : void 0;
      g[b] = {
        camp: k,
        panel: typeof S.panel == "string" ? S.panel.slice(0, 80) : "平民",
        ...$ !== void 0 ? { hpCurrent: $ } : {},
        ...E !== void 0 ? { hpMax: E } : {},
        affinity: typeof S.affinity == "number" ? Ye(S.affinity, -100, 100) : 0,
        status: typeof S.status == "string" ? S.status.slice(0, 120) : "在场"
      };
    }
  const v = {};
  if (cn(a.skills))
    for (const [b, S] of Object.entries(a.skills))
      fn(b) || typeof S != "string" || S.trim().length === 0 || (v[b] = S.slice(0, 180));
  const h = [];
  if (Array.isArray(a.loreLog))
    for (const b of a.loreLog.slice(-ru))
      cn(b) && typeof b.name == "string" && typeof b.text == "string" && h.push({
        name: b.name.slice(0, 60),
        text: b.text.slice(0, 120),
        time: typeof b.time == "string" ? b.time.slice(0, 60) : ""
      });
  const y = cn(a.config) && typeof a.config.autoBaselineCollapse == "boolean" ? a.config.autoBaselineCollapse : i.config.autoBaselineCollapse;
  return {
    env: o,
    protagonistName: r,
    gold: c,
    baselineMeters: la(f, ou),
    buffs: la(d, nu),
    tasks: la(m, au),
    roles: la(g, lu),
    skills: la(v, iu),
    loreLog: h,
    config: { autoBaselineCollapse: y }
  };
}
function oy(a, i) {
  if (Object.prototype.hasOwnProperty.call(a, i))
    return i;
  const o = Ps(i), r = Object.keys(a).filter((c) => Ps(c) === o);
  return r.length === 1 && r[0] !== void 0 ? r[0] : i;
}
function ry(a, i, o, r) {
  if (!r)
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
  for (const [o, r] of Object.entries(a))
    fn(o) || ly(r) || (i[o] = r);
  return la(i, nu);
}
function BS(a, i) {
  const o = a.trim();
  if (o === "主角") return !0;
  const r = Qs(o).core, c = Qs(i).core;
  return !!(c && (o === i || r === c));
}
function sy(a, i, o) {
  var k, E, $, Q;
  const r = {
    time: ((k = i.env) == null ? void 0 : k.time) !== void 0 && !Kp.has(i.env.time.trim()) ? i.env.time.trim() : a.env.time,
    location: ((E = i.env) == null ? void 0 : E.location) !== void 0 && !Kp.has(i.env.location.trim()) ? id(i.env.location) : id(a.env.location),
    currentGoal: (($ = i.env) == null ? void 0 : $.currentGoal) !== void 0 ? i.env.currentGoal.trim() : a.env.currentGoal,
    locationNote: ((Q = i.env) == null ? void 0 : Q.locationNote) !== void 0 ? i.env.locationNote.trim() : a.env.locationNote
  }, c = i.protagonistName !== void 0 && i.protagonistName.trim().length > 0 ? i.protagonistName.trim() : a.protagonistName;
  let f = a.gold;
  i.goldSet !== void 0 ? f = Ye(i.goldSet, 0, 1e8) : i.goldDelta !== void 0 && (f = Ye(a.gold + i.goldDelta, 0, 1e8));
  const d = { ...a.baselineMeters };
  if (i.baselineMeters)
    for (const [_, C] of Object.entries(i.baselineMeters)) {
      if (fn(_)) continue;
      const B = oy(d, _), T = d[B], O = C.max !== void 0 ? Ye(C.max, 1, 1e4) : (T == null ? void 0 : T.max) ?? 10;
      let R = (T == null ? void 0 : T.current) ?? O;
      C.current !== void 0 ? R = Ye(C.current, 0, O) : C.delta !== void 0 ? R = Ye(R + C.delta, 0, O) : R = Ye(R, 0, O), d[B] = {
        key: B,
        displayName: (T == null ? void 0 : T.displayName) ?? Ps(B),
        current: R,
        max: O
      };
    }
  const m = { ...a.buffs };
  if (i.buffsSet) {
    for (const [_, C] of Object.entries(i.buffsSet))
      if (!fn(_))
        if (C === null) {
          const B = Vn(m, _, !1);
          B && delete m[B];
        } else {
          const B = Vn(m, _, !0);
          m[B ?? _] = C;
        }
  }
  const g = ry(
    a.baselineMeters,
    d,
    m,
    a.config.autoBaselineCollapse
  ), v = { ...a.tasks };
  if (i.tasksSet)
    for (const [_, C] of Object.entries(i.tasksSet)) {
      if (fn(_)) continue;
      if (C === null) {
        const ee = Vn(v, _, !1);
        ee && delete v[ee];
        continue;
      }
      const B = Vn(v, _, !0) ?? _, T = v[B], O = C.maxProgress !== void 0 ? Ye(C.maxProgress, 1, 100) : (T == null ? void 0 : T.maxProgress) ?? 3, R = C.maxRisk !== void 0 ? Ye(C.maxRisk, 1, 100) : (T == null ? void 0 : T.maxRisk) ?? 3, D = C.progress !== void 0 ? Ye(C.progress, 0, O) : Ye(((T == null ? void 0 : T.progress) ?? 0) + (C.progressDelta ?? 0), 0, O), te = C.risk !== void 0 ? Ye(C.risk, 0, R) : Ye(((T == null ? void 0 : T.risk) ?? 0) + (C.riskDelta ?? 0), 0, R);
      v[B] = {
        progress: D,
        maxProgress: O,
        risk: te,
        maxRisk: R,
        note: C.note !== void 0 ? C.note : (T == null ? void 0 : T.note) ?? ""
      };
    }
  const h = { ...a.roles };
  if (i.rolesSet)
    for (const [_, C] of Object.entries(i.rolesSet)) {
      if (fn(_) || BS(_, c)) continue;
      if (C === null) {
        const te = Vn(h, _, !1);
        te && delete h[te];
        continue;
      }
      const B = Vn(h, _, !0) ?? _, T = h[B], O = C.hpMax !== void 0 ? Ye(C.hpMax, 1, 1e5) : T == null ? void 0 : T.hpMax, R = C.hpCurrent !== void 0 ? Ye(C.hpCurrent, 0, O ?? 1e5) : (T == null ? void 0 : T.hpCurrent) !== void 0 && O !== void 0 ? Ye(T.hpCurrent, 0, O) : T == null ? void 0 : T.hpCurrent, D = C.affinity !== void 0 ? Ye(C.affinity, -100, 100) : Ye(((T == null ? void 0 : T.affinity) ?? 0) + (C.affinityDelta ?? 0), -100, 100);
      h[B] = {
        camp: C.camp ?? (T == null ? void 0 : T.camp) ?? "中立",
        panel: C.panel ?? (T == null ? void 0 : T.panel) ?? "平民",
        ...R !== void 0 ? { hpCurrent: R } : {},
        ...O !== void 0 ? { hpMax: O } : {},
        affinity: D,
        status: C.status ?? (T == null ? void 0 : T.status) ?? "在场"
      };
    }
  const y = { ...a.skills };
  if (i.skillsSet) {
    for (const [_, C] of Object.entries(i.skillsSet))
      if (!fn(_))
        if (C === null || C.trim().length === 0) {
          const B = Vn(y, _, !1);
          B && delete y[B];
        } else {
          const B = Vn(y, _, !0);
          y[B ?? _] = C;
        }
  }
  const b = [...a.loreLog];
  if (i.loreAdd && i.loreAdd.length > 0)
    for (const _ of i.loreAdd)
      b.push({
        name: _.name,
        text: _.text,
        time: r.time
      });
  return {
    nextState: {
      env: r,
      protagonistName: c,
      gold: f,
      baselineMeters: la(d, ou),
      buffs: kl(m),
      tasks: la(v, au),
      roles: la(h, lu),
      skills: la(y, iu),
      loreLog: b.slice(-ru),
      config: a.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function HS(a, i, o) {
  const r = sy(a, i);
  return r.rejected ? a : r.nextState;
}
function qS(a, i, o, r) {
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
      nextState: { ...a, gold: Ye(f, 0, 1e8) },
      actionFacts: [m]
    };
  }
  if (i === "advance_task_clock") {
    const c = typeof o.taskId == "string" ? o.taskId.trim() : "";
    if (!c || fn(c))
      return { rejected: !0, reason: "advance_task_clock requires a valid taskId" };
    const f = a.tasks[c];
    if (!f)
      return { rejected: !0, reason: `Task clock not found: ${c}` };
    const d = typeof o.progressDelta == "number" && Number.isFinite(o.progressDelta) ? Math.round(o.progressDelta) : 0, m = typeof o.riskDelta == "number" && Number.isFinite(o.riskDelta) ? Math.round(o.riskDelta) : 0, g = {
      ...f,
      progress: Ye(f.progress + d, 0, f.maxProgress),
      risk: Ye(f.risk + m, 0, f.maxRisk),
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
    if (!c || fn(c) || typeof f != "number" || !Number.isFinite(f))
      return { rejected: !0, reason: "adjust_baseline requires valid key and finite delta" };
    const d = oy(a.baselineMeters, c), m = a.baselineMeters[d];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${c}` };
    const g = Ye(m.current + f, 0, m.max), v = {
      ...a.baselineMeters,
      [d]: { ...m, current: g }
    }, h = { ...a.buffs }, y = ry(
      a.baselineMeters,
      v,
      h,
      a.config.autoBaselineCollapse
    );
    return {
      nextState: {
        ...a,
        baselineMeters: v,
        buffs: kl(h)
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
    const d = [...a.loreLog, { name: c, text: f, time: a.env.time }].slice(-ru);
    return {
      nextState: { ...a, loreLog: d },
      actionFacts: [{ summary: `Lore(${c}): ${f}`, tags: ["lore"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported mvu-base action: ${i}` };
}
function IS(a, i, o) {
  if (i.type === "mvu.gold.delta") {
    const r = i.payload.delta;
    if (typeof r != "number" || !Number.isFinite(r))
      return { rejected: !0, reason: "mvu.gold.delta requires finite numeric delta" };
    const c = Math.round(a.gold + r);
    return c < 0 ? {
      rejected: !0,
      reason: `Insufficient gold for transaction: have ${a.gold}, delta ${Math.round(r)}`
    } : {
      nextState: { ...a, gold: Ye(c, 0, 1e8) }
    };
  }
  if (i.type === "mvu.buffs.absorb_damage") {
    const r = i.payload.amount;
    if (typeof r != "number" || !Number.isFinite(r) || r <= 0)
      return { nextState: a };
    let c = Math.round(r);
    const f = { ...a.buffs }, d = [], m = (v, h) => {
      for (const [y, b] of Object.entries(f)) {
        if (c <= 0) break;
        if (!v(b)) continue;
        const S = ay(b);
        !S || !Number.isFinite(S.value) || S.value <= 0 || (S.value > c ? (f[y] = wS(b, S, S.value - c), c = 0) : (c -= S.value, delete f[y], h && d.push(y)));
      }
    };
    m(ty, !1), c > 0 && m(ny, !0);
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
    const r = {};
    for (const [d, m] of Object.entries(a.buffs))
      kS(m) || (r[d] = m);
    const c = { ...a.roles }, f = i.payload.allies;
    if (cn(f))
      for (const [d, m] of Object.entries(f)) {
        if (!cn(m)) continue;
        const g = Vn(c, d, !1);
        if (!g) continue;
        const v = c[g];
        if (!v) continue;
        const h = typeof m.hp == "number" && Number.isFinite(m.hp) ? Math.max(0, Math.round(m.hp)) : void 0, y = typeof m.maxHp == "number" && Number.isFinite(m.maxHp) ? Math.max(1, Math.round(m.maxHp)) : v.hpMax;
        if (h === void 0) continue;
        let b = v.status;
        h <= 0 && !Fp.test(b) ? b = "倒地濒死" : h > 0 && Fp.test(b) && (b = "战后负伤"), c[g] = {
          ...v,
          hpCurrent: h,
          ...y !== void 0 ? { hpMax: y } : {},
          status: b
        };
      }
    return {
      nextState: {
        ...a,
        buffs: kl(r),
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
    const r = {};
    for (const [f, d] of Object.entries(a.buffs))
      DS(d) || (r[f] = d);
    const c = { ...a.roles };
    for (const [f, d] of Object.entries(c)) {
      if (d.camp !== "友方" || d.hpMax === void 0) continue;
      const m = US.test(d.status) ? "休整完毕" : d.status;
      c[f] = {
        ...d,
        hpCurrent: d.hpMax,
        status: m
      };
    }
    return {
      nextState: {
        ...a,
        buffs: kl(r),
        roles: c
      }
    };
  }
  if (i.type === "items.carrier.depleted") {
    const r = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!r)
      return { nextState: a };
    const c = { ...a.skills }, f = Vn(c, r, !1);
    f && delete c[f];
    const d = { ...a.buffs }, m = Vn(d, r, !1);
    return m && d[m] !== void 0 && fd(d[m]) && delete d[m], {
      nextState: {
        ...a,
        skills: c,
        buffs: kl(d)
      }
    };
  }
  return { nextState: a };
}
function VS(a) {
  const i = [
    `${a.env.time} | ${a.env.location}`,
    `目标:${a.env.currentGoal}`,
    `金钱:${a.gold}`
  ], o = Object.values(a.baselineMeters);
  o.length > 0 && i.push(
    `底线:${o.map((f) => `${f.displayName}${f.current}/${f.max}`).join(",")}`
  );
  const r = Object.keys(a.buffs);
  r.length > 0 && i.push(`Buff:${r.slice(0, 6).join(",")}`);
  const c = Object.entries(a.tasks);
  return c.length > 0 && i.push(
    `任务:${c.slice(0, 4).map(([f, d]) => `${f}(${d.progress}/${d.maxProgress}|险${d.risk}/${d.maxRisk})`).join(",")}`
  ), i.join(" | ");
}
function GS() {
  return {
    id: Xo,
    version: bS,
    schemaVersion: xS,
    manifest: SS,
    gmPrompt: jS,
    initialState: iy,
    migrate: (a) => LS(a),
    extractionSpec: {
      promptHint: zS,
      collectionCaps: {
        buffs: nu,
        tasks: au,
        roles: lu,
        skills: iu,
        baselineMeters: ou,
        loreLog: ru
      },
      validate: $S
    },
    reduce: HS,
    reduceV2: sy,
    handleAction: qS,
    handleEvent: IS,
    buildCodexEntries: ES,
    buildDeclarativePanel: RS,
    formatSummary: VS
  };
}
const Po = "d20-combat", YS = "1.0.0", XS = 1, PS = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 20,
  displayName: "D20 Combat & Progression",
  description: "Masic v8.1.0 D20 combat, AC/DC derivation, shield/vehicle absorption, 20-level EXP progression, swarm collapse, and short/long rest mechanics."
};
function QS(a, i) {
  if (!a.encounter.active)
    return [];
  const o = Object.values(a.encounter.enemies).map(
    (f) => `${f.name}: HP${f.hp}/${f.maxHp} | AC:${f.ac}/DC:${f.dc} | ${f.action} | ${f.status}`
  ), r = Object.values(a.encounter.allies).map(
    (f) => `${f.name}: HP${f.hp}/${f.maxHp} | AC:${f.ac}/DC:${f.dc} | ${f.action} | ${f.status}`
  ), c = [
    `当前战场 R${String(a.encounter.round).padStart(2, "0")} (${a.encounter.initiativeOwner === "player" ? "我方先攻" : a.encounter.initiativeOwner === "enemy" ? "敌方先攻" : "未定先攻"})`,
    ...r.length > 0 ? [`友方：${r.join("；")}`] : [],
    ...o.length > 0 ? [`敌方：${o.join("；")}`] : []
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
const dd = 2, md = 12, uy = "无(徒手1d4钝击|力或敏)", Ks = "无(基础AC10+敏调)", KS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Di(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function qt(a, i, o, r) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(a);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Vo(a, i, o) {
  return typeof a != "string" ? { ok: !1, reason: `${o} must be a string` } : a.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: a };
}
function Zp(a, i, o) {
  if (!Di(a))
    return { ok: !1, reason: `${o} must be a plain object` };
  const r = Object.keys(a);
  if (r.length > i)
    return { ok: !1, reason: `${o} exceeds cap (${i})` };
  const c = {};
  for (const f of r) {
    if (KS.has(f) || f.trim().length === 0 || f.length > 60)
      return { ok: !1, reason: `${o} has invalid key '${f}'` };
    const d = a[f];
    if (d === null) {
      c[f] = null;
      continue;
    }
    if (!Di(d))
      return { ok: !1, reason: `${o}.${f} must be an object or null` };
    const m = {};
    if (d.hp !== void 0) {
      const g = qt(d.hp, 0, 1e5, `${o}.${f}.hp`);
      if (!g.ok) return g;
      m.hp = g.value;
    }
    if (d.hpDelta !== void 0) {
      const g = qt(d.hpDelta, -1e5, 1e5, `${o}.${f}.hpDelta`);
      if (!g.ok) return g;
      m.hpDelta = g.value;
    }
    if (d.maxHp !== void 0) {
      const g = qt(d.maxHp, 1, 1e5, `${o}.${f}.maxHp`);
      if (!g.ok) return g;
      m.maxHp = g.value;
    }
    if (d.ac !== void 0) {
      const g = qt(d.ac, 0, 60, `${o}.${f}.ac`);
      if (!g.ok) return g;
      m.ac = g.value;
    }
    if (d.dc !== void 0) {
      const g = qt(d.dc, 0, 60, `${o}.${f}.dc`);
      if (!g.ok) return g;
      m.dc = g.value;
    }
    if (d.action !== void 0) {
      const g = Vo(d.action, 140, `${o}.${f}.action`);
      if (!g.ok) return g;
      m.action = g.value;
    }
    if (d.status !== void 0) {
      const g = Vo(d.status, 100, `${o}.${f}.status`);
      if (!g.ok) return g;
      m.status = g.value;
    }
    if (d.count !== void 0) {
      const g = qt(d.count, 0, 999, `${o}.${f}.count`);
      if (!g.ok) return g;
      m.count = g.value;
    }
    if (d.maxCount !== void 0) {
      const g = qt(d.maxCount, 1, 999, `${o}.${f}.maxCount`);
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
function FS(a) {
  if (!Di(a))
    return { ok: !1, reason: "d20-combat delta must be a plain object" };
  let i;
  if (a.damage !== void 0) {
    const E = qt(a.damage, 0, 1e5, "damage");
    if (!E.ok) return E;
    i = E.value;
  }
  let o;
  if (a.bypassShield !== void 0) {
    if (typeof a.bypassShield != "boolean")
      return { ok: !1, reason: "bypassShield must be a boolean" };
    o = a.bypassShield;
  }
  let r;
  if (a.heal !== void 0) {
    const E = qt(a.heal, 0, 1e5, "heal");
    if (!E.ok) return E;
    r = E.value;
  }
  let c;
  if (a.hpDelta !== void 0) {
    const E = qt(a.hpDelta, -1e5, 1e5, "hpDelta");
    if (!E.ok) return E;
    c = E.value;
  }
  let f;
  if (a.mpDelta !== void 0) {
    const E = qt(a.mpDelta, -1e4, 1e4, "mpDelta");
    if (!E.ok) return E;
    f = E.value;
  }
  let d;
  if (a.mpSet !== void 0) {
    const E = qt(a.mpSet, 0, 1e4, "mpSet");
    if (!E.ok) return E;
    d = E.value;
  }
  let m;
  if (a.expDelta !== void 0) {
    const E = qt(a.expDelta, 0, 5e5, "expDelta");
    if (!E.ok) return E;
    m = E.value;
  }
  let g;
  if (a.pbSet !== void 0) {
    const E = qt(a.pbSet, 0, 20, "pbSet");
    if (!E.ok) return E;
    g = E.value;
  }
  let v;
  if (a.roleTitle !== void 0) {
    const E = Vo(a.roleTitle, 60, "roleTitle");
    if (!E.ok) return E;
    v = E.value;
  }
  let h;
  if (a.weapon !== void 0) {
    const E = Vo(a.weapon, 120, "weapon");
    if (!E.ok) return E;
    h = E.value;
  }
  let y;
  if (a.armor !== void 0) {
    const E = Vo(a.armor, 120, "armor");
    if (!E.ok) return E;
    y = E.value;
  }
  let b;
  if (a.attributes !== void 0) {
    if (!Di(a.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const E = {};
    for (const $ of ["str", "dex", "con", "int", "wis", "cha"])
      if (a.attributes[$] !== void 0) {
        const Q = qt(a.attributes[$], 1, 30, `attributes.${$}`);
        if (!Q.ok) return Q;
        E[$] = Q.value;
      }
    b = E;
  }
  let S;
  if (a.rest !== void 0) {
    if (!Di(a.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (a.rest.mode !== "short" && a.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let E;
    if (a.rest.explicitRoll !== void 0) {
      const $ = qt(a.rest.explicitRoll, 1, 6, "rest.explicitRoll");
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
    if (!Di(a.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const E = {};
    if (a.encounter.active !== void 0) {
      if (typeof a.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      E.active = a.encounter.active;
    }
    if (a.encounter.round !== void 0) {
      const $ = qt(a.encounter.round, 0, 999, "encounter.round");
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
      const $ = Zp(a.encounter.alliesSet, dd, "encounter.alliesSet");
      if (!$.ok) return $;
      E.alliesSet = $.value;
    }
    if (a.encounter.enemiesSet !== void 0) {
      const $ = Zp(
        a.encounter.enemiesSet,
        md,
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
      ...i !== void 0 ? { damage: i } : {},
      ...o !== void 0 ? { bypassShield: o } : {},
      ...r !== void 0 ? { heal: r } : {},
      ...c !== void 0 ? { hpDelta: c } : {},
      ...f !== void 0 ? { mpDelta: f } : {},
      ...d !== void 0 ? { mpSet: d } : {},
      ...m !== void 0 ? { expDelta: m } : {},
      ...g !== void 0 ? { pbSet: g } : {},
      ...v !== void 0 ? { roleTitle: v } : {},
      ...h !== void 0 ? { weapon: h } : {},
      ...y !== void 0 ? { armor: y } : {},
      ...b !== void 0 ? { attributes: b } : {},
      ...S !== void 0 ? { rest: S } : {},
      ...k !== void 0 ? { encounter: k } : {}
    }
  };
}
const cy = [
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
function tn(a) {
  return Math.floor((a - 10) / 2);
}
function fy(a, i, o) {
  return Math.max(0, 8 + Math.max(0, a) + Math.max(tn(i), tn(o)));
}
function ZS(a, i = cy) {
  let o = i[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const r of i)
    a >= r.exp && (o = r);
  return o;
}
const Jp = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Hf(a, i, o = null, r = null) {
  const c = a.trim();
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
  ), v = c.match(
    /(?:力调|体调|智调|感调|魅调|属性调|调整值|STR|CON|INT|WIS|CHA)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), h = g && g[1] !== void 0 ? Number(g[1]) : null, y = v && v[1] !== void 0 ? Number(v[1]) : null, b = /中甲|中护/.test(c), S = /重甲|重护/.test(c), k = h !== null ? h : S ? 0 : b ? 2 : Number.POSITIVE_INFINITY;
  let E = 0, $ = !1, Q = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(c) && (!S || h !== null) && (E += Math.min(m, k), $ = !0);
  const _ = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: tn(i.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: tn(i.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: tn(i.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: tn(i.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: tn(i.cha) }
  ];
  for (const B of _)
    B.re.test(c) && (E += B.mod, Q = !0);
  !$ && Q && y !== null && (E = Math.min(E, y));
  let C = 0;
  if (o) {
    const B = (T) => {
      if (!T || !r || r.length === 0) return !1;
      for (const O of r)
        if (O.length >= 2 && T.includes(O)) return !0;
      return !1;
    };
    for (const [T, O] of Object.entries(o)) {
      if (Jp.test(T) || !O.trim()) continue;
      const R = B(T);
      for (const D of O.split(/[|｜,，;；\n]+/)) {
        if (!D || Jp.test(D)) continue;
        const te = R || B(D);
        for (const ee of D.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const se = ee[1] === "-";
          if (se && te) continue;
          const le = Number(ee[2]) || 0;
          C += se ? -le : le;
        }
      }
    }
  }
  return Math.max(0, d + E + C);
}
function dy(a, i, o, r, c = Ks) {
  const f = Hf(a, i, o, r);
  return f !== null ? f : Hf(c, i, o, r) ?? Hf(Ks, i, o, r) ?? Math.max(0, 10 + tn(i.dex));
}
const JS = /[（(]\s*护盾\s*[）)]/, WS = /[（(]\s*载具\s*[）)]/, eE = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, tE = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, nE = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function Wp(a) {
  const i = a.match(eE);
  if (i && i[2] !== void 0) return Number(i[2]);
  const o = a.match(tE);
  if (o && o[2] !== void 0) return Number(o[2]);
  const r = a.match(nE);
  return r && r[2] !== void 0 ? Number(r[2]) : 0;
}
function aE(a, i) {
  const o = Math.max(0, Math.round(a));
  if (o <= 0 || !i)
    return {
      absorbedByShield: 0,
      absorbedByVehicle: 0,
      overflowToHp: o
    };
  let r = o, c = 0, f = 0;
  for (const d of Object.values(i)) {
    if (r <= 0) break;
    if (!JS.test(d)) continue;
    const m = Wp(d);
    if (m <= 0) continue;
    const g = Math.min(m, r);
    c += g, r -= g;
  }
  for (const d of Object.values(i)) {
    if (r <= 0) break;
    if (!WS.test(d)) continue;
    const m = Wp(d);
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
function ev(a, i) {
  if (!i || a.maxHp <= 0 || a.hp <= 0)
    return a;
  const o = a.hp <= a.maxHp * 0.5;
  return o && a.status.includes("围攻") ? { ...a, status: a.status.replace("围攻", "崩溃") } : !o && a.status.includes("崩溃") ? { ...a, status: a.status.replace("崩溃", "围攻") } : a;
}
function Ni(a, i) {
  const o = tn(i);
  return `${a} ${i}(${o >= 0 ? "+" : ""}${o})`;
}
function lE(a, i) {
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
    const r = Object.values(a.encounter.enemies).map((c) => ({
      id: c.name,
      label: `${c.name} (HP ${c.hp}/${c.maxHp})`,
      detail: `AC:${c.ac} | DC:${c.dc} | ${c.status}`
    }));
    o.push({
      id: "encounter",
      title: `战场 R${String(a.encounter.round).padStart(2, "0")}`,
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
    panelId: `${Po}-panel`,
    pluginId: Po,
    title: "D20 战斗与成长",
    subtitle: a.encounter.active ? `战中 R${a.encounter.round}` : "非战态",
    order: 20,
    badge: `LV.${a.level} AC${a.ac}`,
    sections: o
  };
}
const iE = [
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
`), oE = [
  "仅抽取战斗与成长源变动（禁手写 AC/DC/升级/脱战清盘善后）：",
  "- damage / bypassShield（常规受击走护盾→载具→HP，穿盾真伤设 bypassShield: true）",
  "- heal / mpDelta / expDelta / pbSet / weapon / armor / attributes",
  "- rest: { mode: 'short'|'long', explicitRoll?: 1..6 }",
  "- encounter: { active?, round?, initiativeOwner?, alliesSet?, enemiesSet?, clear? }（敌方 0HP 自动剔除，全灭自动清盘）"
].join(`
`), Ht = {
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
  defaultWeapon: uy,
  defaultArmor: Ks,
  defaultRoleTitle: "冒险者"
}, Ri = {
  active: !1,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};
function my() {
  const a = {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10
  };
  return {
    roleTitle: Ht.defaultRoleTitle,
    level: 1,
    pb: 2,
    exp: 0,
    hp: 12,
    maxHp: 12,
    mp: 10,
    maxMp: 10,
    ac: 10,
    dc: 10,
    weapon: uy,
    armor: Ks,
    attributes: a,
    encounter: Ri,
    config: Ht
  };
}
function Dl(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function We(a, i, o) {
  return Number.isFinite(a) ? Math.max(i, Math.min(o, Math.round(a))) : i;
}
function rE(a) {
  if (!a) return null;
  const i = a.readNamespace("mvu-base");
  if (!Dl(i) || !Dl(i.buffs)) return null;
  const o = {};
  for (const [r, c] of Object.entries(i.buffs))
    typeof c == "string" && (o[r] = c);
  return o;
}
function sE(a) {
  if (!a) return null;
  const i = a.readNamespace("mvu-base");
  return !Dl(i) || !Dl(i.roles) ? null : new Set(Object.keys(i.roles));
}
function uE(a) {
  const i = [];
  for (const o of Object.keys(a)) {
    const r = o.trim();
    r.length >= 2 && i.push(r);
  }
  return i;
}
function gy(a) {
  const i = {};
  for (const [o, r] of Object.entries(a))
    i[o] = { hp: r.hp, maxHp: r.maxHp };
  return i;
}
function tv(a, i, o) {
  const r = o.maxHp !== void 0 ? We(o.maxHp, 1, 1e5) : (i == null ? void 0 : i.maxHp) ?? 10, c = o.hp !== void 0 ? o.hp : i !== void 0 ? i.hp + (o.hpDelta ?? 0) : r, f = We(c, 0, r), d = o.count !== void 0 ? We(o.count, 0, 999) : i == null ? void 0 : i.count, m = o.maxCount !== void 0 ? We(o.maxCount, 1, 999) : i == null ? void 0 : i.maxCount, g = o.isConstruct !== void 0 ? o.isConstruct : i == null ? void 0 : i.isConstruct;
  return {
    name: a,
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
function cE(a) {
  const i = my();
  if (!Dl(a))
    return i;
  const o = Dl(a.attributes) ? a.attributes : {}, r = {
    str: typeof o.str == "number" ? We(o.str, 1, 30) : i.attributes.str,
    dex: typeof o.dex == "number" ? We(o.dex, 1, 30) : i.attributes.dex,
    con: typeof o.con == "number" ? We(o.con, 1, 30) : i.attributes.con,
    int: typeof o.int == "number" ? We(o.int, 1, 30) : i.attributes.int,
    wis: typeof o.wis == "number" ? We(o.wis, 1, 30) : i.attributes.wis,
    cha: typeof o.cha == "number" ? We(o.cha, 1, 30) : i.attributes.cha
  }, c = typeof a.maxHp == "number" ? We(a.maxHp, 1, 1e5) : i.maxHp, f = typeof a.hp == "number" ? We(a.hp, 0, c) : c, d = typeof a.maxMp == "number" ? We(a.maxMp, 0, 1e5) : i.maxMp, m = typeof a.mp == "number" ? We(a.mp, 0, d) : d, g = typeof a.level == "number" ? We(a.level, 1, 20) : i.level, v = typeof a.pb == "number" ? We(a.pb, 0, 20) : i.pb, h = typeof a.exp == "number" ? We(a.exp, 0, 1e7) : i.exp, y = typeof a.weapon == "string" && a.weapon.trim().length > 0 ? a.weapon.slice(0, 120) : i.weapon, b = typeof a.armor == "string" && a.armor.trim().length > 0 ? a.armor.slice(0, 120) : i.armor, S = typeof a.ac == "number" ? We(a.ac, 0, 60) : dy(b, r, null, null), k = typeof a.dc == "number" ? We(a.dc, 0, 60) : fy(v, r.wis, r.con), E = Dl(a.config) ? a.config : {}, $ = {
    autoCalcAC: typeof E.autoCalcAC == "boolean" ? E.autoCalcAC : Ht.autoCalcAC,
    autoCalcDC: typeof E.autoCalcDC == "boolean" ? E.autoCalcDC : Ht.autoCalcDC,
    autoCalcConHp: typeof E.autoCalcConHp == "boolean" ? E.autoCalcConHp : Ht.autoCalcConHp,
    autoLevelUp: typeof E.autoLevelUp == "boolean" ? E.autoLevelUp : Ht.autoLevelUp,
    autoCombatClose: typeof E.autoCombatClose == "boolean" ? E.autoCombatClose : Ht.autoCombatClose,
    autoSwarmState: typeof E.autoSwarmState == "boolean" ? E.autoSwarmState : Ht.autoSwarmState,
    autoSyncPB: typeof E.autoSyncPB == "boolean" ? E.autoSyncPB : Ht.autoSyncPB,
    autoDefaultEquipFill: typeof E.autoDefaultEquipFill == "boolean" ? E.autoDefaultEquipFill : Ht.autoDefaultEquipFill,
    autoEnemyZeroPrune: typeof E.autoEnemyZeroPrune == "boolean" ? E.autoEnemyZeroPrune : Ht.autoEnemyZeroPrune,
    autoProtagonistZeroDown: typeof E.autoProtagonistZeroDown == "boolean" ? E.autoProtagonistZeroDown : Ht.autoProtagonistZeroDown,
    autoRestFormula: typeof E.autoRestFormula == "boolean" ? E.autoRestFormula : Ht.autoRestFormula,
    protagonistMinHP: typeof E.protagonistMinHP == "number" ? We(E.protagonistMinHP, 0, 100) : Ht.protagonistMinHP,
    defaultWeapon: typeof E.defaultWeapon == "string" && E.defaultWeapon.trim().length > 0 ? E.defaultWeapon.slice(0, 120) : Ht.defaultWeapon,
    defaultArmor: typeof E.defaultArmor == "string" && E.defaultArmor.trim().length > 0 ? E.defaultArmor.slice(0, 120) : Ht.defaultArmor,
    defaultRoleTitle: typeof E.defaultRoleTitle == "string" && E.defaultRoleTitle.trim().length > 0 ? E.defaultRoleTitle.slice(0, 60) : Ht.defaultRoleTitle
  };
  return {
    roleTitle: typeof a.roleTitle == "string" && a.roleTitle.trim().length > 0 ? a.roleTitle.slice(0, 60) : i.roleTitle,
    level: g,
    pb: v,
    exp: h,
    hp: f,
    maxHp: c,
    mp: m,
    maxMp: d,
    ac: S,
    dc: k,
    weapon: y,
    armor: b,
    attributes: r,
    encounter: Ri,
    config: $
  };
}
function Gn(a, i, o) {
  var ie, ue, F, X, P, fe;
  const r = [], c = [], f = a.config, d = rE(o), m = sE(o), g = {
    str: ((ie = i.attributes) == null ? void 0 : ie.str) ?? a.attributes.str,
    dex: ((ue = i.attributes) == null ? void 0 : ue.dex) ?? a.attributes.dex,
    con: ((F = i.attributes) == null ? void 0 : F.con) ?? a.attributes.con,
    int: ((X = i.attributes) == null ? void 0 : X.int) ?? a.attributes.int,
    wis: ((P = i.attributes) == null ? void 0 : P.wis) ?? a.attributes.wis,
    cha: ((fe = i.attributes) == null ? void 0 : fe.cha) ?? a.attributes.cha
  };
  let v = a.maxHp, h = a.hp, y = a.maxMp, b = a.mp, S = a.level, k = i.pbSet !== void 0 ? We(i.pbSet, 0, 20) : a.pb;
  const E = We(a.exp + (i.expDelta ?? 0), 0, 1e7), $ = i.roleTitle !== void 0 && i.roleTitle.trim().length > 0 ? i.roleTitle.trim() : a.roleTitle;
  if (f.autoCalcConHp) {
    const Y = tn(g.con) - tn(a.attributes.con);
    Y !== 0 && (v = Math.max(1, v + Y * S), Y > 0 ? h = Math.min(v, h + Y * S) : h = Math.min(v, h));
  }
  let Q = i.weapon !== void 0 ? i.weapon.trim() : a.weapon, _ = i.armor !== void 0 ? i.armor.trim() : a.armor;
  f.autoDefaultEquipFill && ((!Q || Q === "无") && (Q = f.defaultWeapon), (!_ || _ === "无") && (_ = f.defaultArmor));
  let C = i.damage ?? 0, B = !!i.bypassShield;
  if (i.hpDelta !== void 0 && i.hpDelta < 0 && (C += Math.abs(i.hpDelta)), C > 0) {
    if (B)
      h = Math.max(0, h - C);
    else {
      const Y = aE(C, d);
      Y.absorbedByShield + Y.absorbedByVehicle > 0 && r.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: C }
      }), h = Math.max(0, h - Y.overflowToHp);
    }
    c.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: h - a.hp },
      tone: h <= 0 ? "critical" : "warning"
    });
  }
  i.hpDelta !== void 0 && i.hpDelta > 0 && (h = Math.min(v, h + i.hpDelta)), i.heal !== void 0 && i.heal > 0 && (h = Math.min(v, h + i.heal)), i.mpSet !== void 0 ? b = We(i.mpSet, 0, y) : i.mpDelta !== void 0 && (b = We(b + i.mpDelta, 0, y));
  const T = a.encounter.active;
  let O = a.encounter, R = a.encounter.allies, D = !1;
  if (i.encounter)
    if (i.encounter.clear)
      O = Ri, T && (D = !0);
    else {
      const Y = { ...a.encounter.enemies };
      if (i.encounter.enemiesSet)
        for (const [N, q] of Object.entries(i.encounter.enemiesSet))
          q === null ? delete Y[N] : Y[N] = tv(N, Y[N], q);
      const de = { ...a.encounter.allies };
      if (i.encounter.alliesSet)
        for (const [N, q] of Object.entries(i.encounter.alliesSet))
          q === null ? delete de[N] : (Object.keys(de).length < dd || N in de) && (de[N] = tv(N, de[N], q));
      for (const [N, q] of Object.entries(Y)) {
        if (q.hp <= 0) {
          f.autoEnemyZeroPrune && delete Y[N];
          continue;
        }
        Y[N] = ev(q, f.autoSwarmState);
      }
      for (const [N, q] of Object.entries(de)) {
        if (q.hp <= 0) {
          if (f.autoEnemyZeroPrune) {
            const ae = m !== null ? m.has(N) : !1, re = q.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${N} ${q.status}`);
            if (!ae && re && !/倒地|濒死/.test(q.status)) {
              delete de[N];
              continue;
            }
            /倒地|濒死/.test(q.status) || (de[N] = { ...q, status: "倒地濒死" });
          }
          continue;
        }
        de[N] = ev(q, f.autoSwarmState);
      }
      R = de;
      const he = Object.keys(Y).length, xe = i.encounter.active !== void 0 ? i.encounter.active : he > 0;
      if (f.autoCombatClose && he === 0 && (T || i.encounter.enemiesSet))
        O = Ri, D = !0;
      else {
        const N = {};
        for (const q of Object.keys(Y).slice(0, md)) {
          const ae = Y[q];
          ae && (N[q] = ae);
        }
        O = {
          active: xe,
          round: i.encounter.round ?? (T ? a.encounter.round : 1),
          initiativeOwner: i.encounter.initiativeOwner ?? a.encounter.initiativeOwner,
          allies: de,
          enemies: N
        };
      }
    }
  let te = !1;
  if (f.autoProtagonistZeroDown && h <= 0 && (te = !0, f.protagonistMinHP > 0 && v >= f.protagonistMinHP && (h = f.protagonistMinHP), (a.hp > 0 || O.active) && (f.autoCombatClose && O.active && (R = O.allies, O = Ri, D = !0), r.push({ type: "combat.downed", payload: { hp: h } }))), D && r.push({
    type: "combat.closed",
    payload: {
      allies: gy(R)
    }
  }), i.rest && f.autoRestFormula) {
    const Y = f.autoCalcConHp ? tn(g.con) : 0;
    if (i.rest.mode === "long")
      h = v, b = y, r.push({ type: "combat.rest.long", payload: {} });
    else {
      const de = i.rest.explicitRoll ?? (o ? o.rng.rollDice(1, 6)[0] ?? 4 : 4), he = Math.max(1, de + Y), xe = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      h = Math.min(v, h + he), b = Math.min(y, b + xe);
    }
  }
  if (f.autoLevelUp) {
    const Y = ZS(E, cy);
    if (Y.lvl > S) {
      const de = S, he = Y.lvl - de, xe = f.autoCalcConHp ? tn(g.con) : 0, N = Math.max(1, 5 + xe) * he, q = 4 * he;
      S = Y.lvl, f.autoSyncPB && (k = Y.pb), v += N, y += q, te || (h = v, b = y);
      let ae = 0;
      for (let re = de + 1; re <= Y.lvl; re++)
        re % 2 === 0 && ae++;
      r.push({
        type: "combat.level_up",
        payload: {
          fromLvl: de,
          toLvl: Y.lvl,
          pb: k,
          gained: he,
          evenLevels: ae,
          hpGain: N,
          mpGain: q
        }
      }), c.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: he, maxHp: N, maxMp: q },
        tone: "positive"
      });
    }
  }
  const ee = uE(O.enemies), se = f.autoCalcAC ? dy(_, g, d, ee, f.defaultArmor) : a.ac, le = f.autoCalcDC ? fy(k, g.wis, g.con) : a.dc;
  return f.protagonistMinHP > 0 && v >= f.protagonistMinHP && h < f.protagonistMinHP && (h = f.protagonistMinHP), {
    nextState: {
      roleTitle: $,
      level: S,
      pb: k,
      exp: E,
      hp: We(h, 0, v),
      maxHp: v,
      mp: We(b, 0, y),
      maxMp: y,
      ac: se,
      dc: le,
      weapon: Q,
      armor: _,
      attributes: g,
      encounter: O,
      config: f
    },
    ...r.length > 0 ? { events: r } : {},
    ...c.length > 0 ? { cues: c } : {}
  };
}
function fE(a, i, o) {
  const r = Gn(a, i);
  return r.rejected ? a : r.nextState;
}
function dE(a, i, o, r) {
  if (i === "apply_damage") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "apply_damage requires positive finite amount" };
    const f = o.bypassShield === !0, d = Gn(a, { damage: Math.round(c), bypassShield: f }, r);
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
    const f = Gn(a, { heal: Math.round(c) }, r);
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
      a,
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
    if (a.encounter.active)
      return { rejected: !0, reason: "Cannot take long rest while combat encounter is active" };
    const c = Gn(a, { rest: { mode: "long" } }, r);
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
    const f = Gn(a, { expDelta: Math.round(c) }, r);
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
    const c = Object.values(a.encounter.enemies).map((h) => h.dc), f = c.length > 0 ? Math.max(...c) : 10, d = r.rng.rollDice(1, 20)[0] ?? 10, m = tn(a.attributes.dex), g = d + m, v = g >= f ? "player" : "enemy";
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
    const c = Gn(a, { encounter: { clear: !0 } }, r);
    return c.rejected ? c : {
      ...c,
      actionFacts: [{ summary: "战斗已脱战收束", tags: ["combat"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported d20-combat action: ${i}` };
}
function mE(a, i, o) {
  if (i.type === "mvu.baseline.collapsed") {
    if (!a.encounter.active || !a.config.autoCombatClose)
      return { nextState: a };
    const r = gy(a.encounter.allies);
    return {
      nextState: {
        ...a,
        encounter: Ri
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
    return r === "weapon" ? Gn(a, { weapon: c || "无" }, o) : r === "armor" ? Gn(a, { armor: c || "无" }, o) : { nextState: a };
  }
  if (i.type === "items.carrier.depleted") {
    const r = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!r || !a.config.autoDefaultEquipFill)
      return { nextState: a };
    const c = a.weapon.includes(r), f = a.armor.includes(r);
    return !c && !f ? { nextState: a } : Gn(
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
function gE(a) {
  const i = `LV.${a.level} ${a.roleTitle}(PB+${a.pb}) | HP:${a.hp}/${a.maxHp} | MP:${a.mp}/${a.maxMp} | AC:${a.ac} | DC:${a.dc} | EXP:${a.exp}`;
  if (!a.encounter.active)
    return i;
  const o = Object.values(a.encounter.enemies).map((r) => `${r.name}(${r.hp}/${r.maxHp})`).join(",");
  return `${i} | 战中R${a.encounter.round}[${o || "无敌"}]`;
}
function hE() {
  return {
    id: Po,
    version: YS,
    schemaVersion: XS,
    manifest: PS,
    gmPrompt: iE,
    initialState: my,
    migrate: (a) => cE(a),
    extractionSpec: {
      promptHint: oE,
      collectionCaps: {
        allies: dd,
        enemies: md
      },
      validate: FS
    },
    reduce: fE,
    reduceV2: Gn,
    handleAction: dE,
    handleEvent: mE,
    buildCodexEntries: QS,
    buildDeclarativePanel: lE,
    formatSummary: gE
  };
}
const Qo = "items-economy", pE = "1.0.0", vE = 1, yE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description: "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting."
};
function bE(a, i) {
  const o = [];
  for (const [r, c] of Object.entries(a.artifactCodex)) {
    const f = c.orthogonalTags.length > 0 ? `[${c.orthogonalTags.join("/")}]` : "", d = `器物志「${r}」：${c.quality} | 充能:${c.charges}/${c.maxCharges} | ${c.actionCost}${f} ${c.effect}`;
    o.push({
      id: `${Qo}:artifact:${r}`,
      pluginId: Qo,
      scope: "global",
      keys: [r],
      priority: 60,
      content: d,
      tags: ["artifact", c.quality]
    });
  }
  return o;
}
function xE(a, i) {
  const o = Object.entries(a.inventory).map(([f, d]) => ({
    id: f,
    label: `${f} ×${d}`,
    action: {
      label: "使用-1",
      actionType: "consume_item",
      params: { itemName: f, qty: 1 },
      tone: "default"
    }
  })), r = Object.entries(a.artifactCodex).map(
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
  return r.length > 0 && c.push({
    id: "artifact_codex",
    title: `器物志 (${r.length})`,
    widgets: [{ kind: "item_list", items: r }]
  }), {
    panelId: `${Qo}-panel`,
    pluginId: Qo,
    title: "背包与器物志",
    subtitle: `${o.length} 件道具 / ${r.length} 件奇物`,
    order: 30,
    badge: `🎒${o.length}`,
    sections: c
  };
}
const SE = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>"
].join(`
`), EE = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）"
].join(`
`), CE = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3e3, maxPrice: 1e4, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15e3, maxPrice: 1e5, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 1e5, maxPermanentBonus: 2 }
};
function _E(a) {
  return !Number.isFinite(a) || a <= 0 ? 0 : Math.max(1, Math.floor(a * 0.5));
}
function Rl(a) {
  const i = a.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  ), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function nv(a) {
  const i = Rl(a);
  return i.core.length > 0 && /详见/.test(i.note);
}
function It(a, i, o = !0) {
  if (!i) return null;
  if (Object.prototype.hasOwnProperty.call(a, i))
    return i;
  const r = Rl(i);
  if (!r.core) return null;
  const c = [];
  for (const f of Object.keys(a)) {
    const d = Rl(f);
    d.core === r.core && (r.quality && d.quality && r.quality !== d.quality || o && r.note && d.note && r.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function AE(a, i, o, r) {
  const c = CE[a].dc, f = Math.max(1, Math.floor(r)), d = i + o;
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
const Aa = 64, Ko = 24, hy = "无(徒手1d4钝击|力或敏)", py = "无(基础AC10+敏调)", TE = "【精良】技能领悟卷轴(领悟或强化1技能)", NE = "【稀有】属性潜能结晶(任意属性+1)", ME = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), qf = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function Uo(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Lo(a, i, o, r) {
  if (typeof a != "number" || !Number.isFinite(a))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(a);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Ls(a, i, o) {
  return typeof a != "string" ? { ok: !1, reason: `${o} must be a string` } : a.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: a };
}
function gd(a) {
  return typeof a == "string" && ME.has(a);
}
function kE(a) {
  if (!Uo(a))
    return { ok: !1, reason: "items-economy delta must be a plain object" };
  let i;
  if (a.inventoryAdd !== void 0) {
    if (!Uo(a.inventoryAdd))
      return { ok: !1, reason: "inventoryAdd must be a plain object" };
    const d = Object.keys(a.inventoryAdd);
    if (d.length > Aa)
      return { ok: !1, reason: `inventoryAdd exceeds cap (${Aa})` };
    i = {};
    for (const m of d) {
      if (qf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventoryAdd has invalid key '${m}'` };
      const g = Lo(a.inventoryAdd[m], -9999, 9999, `inventoryAdd.${m}`);
      if (!g.ok) return g;
      i[m] = g.value;
    }
  }
  let o;
  if (a.inventorySet !== void 0) {
    if (!Uo(a.inventorySet))
      return { ok: !1, reason: "inventorySet must be a plain object" };
    const d = Object.keys(a.inventorySet);
    if (d.length > Aa)
      return { ok: !1, reason: `inventorySet exceeds cap (${Aa})` };
    o = {};
    for (const m of d) {
      if (qf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventorySet has invalid key '${m}'` };
      const g = a.inventorySet[m];
      if (g === null)
        o[m] = null;
      else {
        const v = Lo(g, 0, 99999, `inventorySet.${m}`);
        if (!v.ok) return v;
        o[m] = v.value;
      }
    }
  }
  let r;
  if (a.artifactCodexSet !== void 0) {
    if (!Uo(a.artifactCodexSet))
      return { ok: !1, reason: "artifactCodexSet must be a plain object" };
    const d = Object.keys(a.artifactCodexSet);
    if (d.length > Ko)
      return { ok: !1, reason: `artifactCodexSet exceeds cap (${Ko})` };
    r = {};
    for (const m of d) {
      if (qf.has(m) || m.trim().length === 0 || m.length > 80)
        return { ok: !1, reason: `artifactCodexSet has invalid key '${m}'` };
      const g = a.artifactCodexSet[m];
      if (g === null) {
        r[m] = null;
        continue;
      }
      if (!Uo(g))
        return { ok: !1, reason: `artifactCodexSet.${m} must be an object or null` };
      const v = {};
      if (g.quality !== void 0) {
        if (!gd(g.quality))
          return { ok: !1, reason: `artifactCodexSet.${m}.quality is invalid` };
        v.quality = g.quality;
      }
      if (g.charges !== void 0) {
        const h = Lo(g.charges, 0, 999, `artifactCodexSet.${m}.charges`);
        if (!h.ok) return h;
        v.charges = h.value;
      }
      if (g.chargesDelta !== void 0) {
        const h = Lo(g.chargesDelta, -999, 999, `artifactCodexSet.${m}.chargesDelta`);
        if (!h.ok) return h;
        v.chargesDelta = h.value;
      }
      if (g.maxCharges !== void 0) {
        const h = Lo(g.maxCharges, 0, 999, `artifactCodexSet.${m}.maxCharges`);
        if (!h.ok) return h;
        v.maxCharges = h.value;
      }
      if (g.actionCost !== void 0) {
        const h = Ls(g.actionCost, 60, `artifactCodexSet.${m}.actionCost`);
        if (!h.ok) return h;
        v.actionCost = h.value;
      }
      if (g.orthogonalTags !== void 0) {
        if (!Array.isArray(g.orthogonalTags) || g.orthogonalTags.length > 6 || !g.orthogonalTags.every((h) => typeof h == "string" && h.length <= 20))
          return { ok: !1, reason: `artifactCodexSet.${m}.orthogonalTags is invalid` };
        v.orthogonalTags = [...g.orthogonalTags];
      }
      if (g.effect !== void 0) {
        const h = Ls(g.effect, 200, `artifactCodexSet.${m}.effect`);
        if (!h.ok) return h;
        v.effect = h.value;
      }
      r[m] = v;
    }
  }
  let c;
  if (a.equippedWeapon !== void 0) {
    const d = Ls(a.equippedWeapon, 120, "equippedWeapon");
    if (!d.ok) return d;
    c = d.value;
  }
  let f;
  if (a.equippedArmor !== void 0) {
    const d = Ls(a.equippedArmor, 120, "equippedArmor");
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
const DE = {
  defaultWeapon: hy,
  defaultArmor: py,
  levelUpSkillItem: TE,
  levelUpStatItem: NE
};
function vy() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: hy,
    equippedArmor: py,
    fallbackWalletGold: 20,
    config: DE
  };
}
function qo(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function ia(a, i, o) {
  return Number.isFinite(a) ? Math.max(i, Math.min(o, Math.round(a))) : i;
}
function zi(a, i) {
  const o = Object.keys(a);
  if (o.length <= i) return a;
  const r = {};
  for (const c of o.slice(o.length - i)) {
    const f = a[c];
    f !== void 0 && (r[c] = f);
  }
  return r;
}
function av(a, i) {
  if (i) {
    const o = i.readNamespace("mvu-base");
    if (qo(o) && typeof o.gold == "number" && Number.isFinite(o.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(o.gold)) };
  }
  return { hasMvuBase: !1, gold: a.fallbackWalletGold };
}
function OE(a) {
  const i = vy();
  if (!qo(a))
    return i;
  const o = {};
  if (qo(a.inventory))
    for (const [m, g] of Object.entries(a.inventory))
      typeof g == "number" && Number.isFinite(g) && g > 0 && (o[m.slice(0, 100)] = ia(g, 1, 99999));
  const r = {};
  if (qo(a.artifactCodex))
    for (const [m, g] of Object.entries(a.artifactCodex)) {
      if (!qo(g)) continue;
      const v = gd(g.quality) ? g.quality : "普通", h = typeof g.maxCharges == "number" ? ia(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? ia(g.charges, 0, h) : h;
      r[m.slice(0, 80)] = {
        name: typeof g.name == "string" && g.name.trim().length > 0 ? g.name.slice(0, 80) : m,
        quality: v,
        charges: y,
        maxCharges: h,
        actionCost: typeof g.actionCost == "string" ? g.actionCost.slice(0, 60) : "[附赠]",
        orthogonalTags: Array.isArray(g.orthogonalTags) ? g.orthogonalTags.filter((b) => typeof b == "string").slice(0, 6) : [],
        effect: typeof g.effect == "string" ? g.effect.slice(0, 200) : ""
      };
    }
  const c = typeof a.equippedWeapon == "string" && a.equippedWeapon.trim().length > 0 ? a.equippedWeapon.slice(0, 120) : i.equippedWeapon, f = typeof a.equippedArmor == "string" && a.equippedArmor.trim().length > 0 ? a.equippedArmor.slice(0, 120) : i.equippedArmor, d = typeof a.fallbackWalletGold == "number" && Number.isFinite(a.fallbackWalletGold) ? ia(a.fallbackWalletGold, 0, 1e8) : i.fallbackWalletGold;
  return {
    inventory: zi(o, Aa),
    artifactCodex: zi(r, Ko),
    equippedWeapon: c,
    equippedArmor: f,
    fallbackWalletGold: d,
    config: i.config
  };
}
function wE(a, i) {
  const o = /* @__PURE__ */ new Set();
  for (const [c, f] of Object.entries(i))
    f <= 0 || nv(c) && o.add(Rl(c).core);
  const r = [];
  for (const [c, f] of Object.entries(a)) {
    if (f <= 0 || c in i && (i[c] ?? 0) > 0 || !nv(c)) continue;
    const d = Rl(c).core;
    d && !o.has(d) && !r.includes(d) && r.push(d);
  }
  return r;
}
function od(a, i, o, r, c, f) {
  const d = [], m = {};
  for (const [b, S] of Object.entries(i))
    Number.isFinite(S) && S > 0 && (m[b] = ia(S, 1, 99999));
  const g = { ...o }, v = wE(a.inventory, m);
  for (const b of v) {
    const S = It(g, b, !1);
    S && !f.has(S) && delete g[S], d.push({
      type: "items.carrier.depleted",
      payload: { coreName: b }
    });
  }
  let h = r.trim(), y = c.trim();
  if ((!h || h === "无") && (h = a.config.defaultWeapon), (!y || y === "无") && (y = a.config.defaultArmor), !h.startsWith("无(")) {
    const b = It(m, h, !1);
    if (b)
      h = b;
    else if (It(a.inventory, h, !1)) {
      const S = Rl(h).core;
      h = a.config.defaultWeapon, S && !v.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  if (!y.startsWith("无(")) {
    const b = It(m, y, !1);
    if (b)
      y = b;
    else if (It(a.inventory, y, !1)) {
      const S = Rl(y).core;
      y = a.config.defaultArmor, S && !v.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  return h !== a.equippedWeapon && d.push({
    type: "items.equip.changed",
    payload: { slot: "weapon", itemName: h }
  }), y !== a.equippedArmor && d.push({
    type: "items.equip.changed",
    payload: { slot: "armor", itemName: y }
  }), {
    inventory: zi(m, Aa),
    artifactCodex: zi(g, Ko),
    equippedWeapon: h,
    equippedArmor: y,
    events: d
  };
}
function hd(a, i, o) {
  const r = { ...a.inventory };
  if (i.inventorySet)
    for (const [m, g] of Object.entries(i.inventorySet))
      if (g === null || g <= 0) {
        const v = It(r, m, !1);
        v && delete r[v];
      } else {
        const v = It(r, m, !0);
        r[v ?? m] = ia(g, 1, 99999);
      }
  if (i.inventoryAdd)
    for (const [m, g] of Object.entries(i.inventoryAdd)) {
      if (g === 0) continue;
      const v = It(r, m, g > 0);
      if (g < 0 && !v)
        continue;
      const h = v ?? m, b = (r[h] ?? 0) + g;
      b <= 0 ? delete r[h] : r[h] = ia(b, 1, 99999);
    }
  const c = { ...a.artifactCodex }, f = /* @__PURE__ */ new Set();
  if (i.artifactCodexSet)
    for (const [m, g] of Object.entries(i.artifactCodexSet)) {
      if (g === null) {
        const S = It(c, m, !1);
        S && delete c[S];
        continue;
      }
      const v = It(c, m, !0) ?? m, h = c[v], y = g.maxCharges !== void 0 ? ia(g.maxCharges, 0, 999) : (h == null ? void 0 : h.maxCharges) ?? 1, b = g.charges !== void 0 ? ia(g.charges, 0, y) : ia(((h == null ? void 0 : h.charges) ?? y) + (g.chargesDelta ?? 0), 0, y);
      c[v] = {
        name: v,
        quality: g.quality ?? (h == null ? void 0 : h.quality) ?? "普通",
        charges: b,
        maxCharges: y,
        actionCost: g.actionCost ?? (h == null ? void 0 : h.actionCost) ?? "[附赠]",
        orthogonalTags: g.orthogonalTags ?? (h == null ? void 0 : h.orthogonalTags) ?? [],
        effect: g.effect ?? (h == null ? void 0 : h.effect) ?? ""
      }, f.add(v);
    }
  const d = od(
    a,
    r,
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
function RE(a, i, o) {
  const r = hd(a, i);
  return r.rejected ? a : r.nextState;
}
function jE(a, i, o, r) {
  if (i === "buy_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.unitPrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return { rejected: !0, reason: "buy_item requires valid itemName, positive unitPrice, and qty" };
    const m = Math.round(f) * d, g = av(a, r);
    if (g.gold < m)
      return {
        rejected: !0,
        reason: `Insufficient gold to buy ${c}: need ${m}, have ${g.gold}`
      };
    const v = { ...a.inventory }, h = It(v, c, !0) ?? c;
    v[h] = (v[h] ?? 0) + d;
    const y = g.hasMvuBase ? [{ type: "mvu.gold.delta", payload: { delta: -m, reason: `购买 ${c}×${d}` } }] : [], b = {
      summary: `购入 ${c}×${d}，花费 ${m} 金币`,
      tags: ["economy", "buy"]
    };
    return {
      nextState: {
        ...a,
        inventory: zi(v, Aa),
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
    const m = It(a.inventory, c, !1), g = m ? a.inventory[m] ?? 0 : 0;
    if (!m || g < d)
      return { rejected: !0, reason: `Cannot sell ${c}×${d}: only hold ${g}` };
    const v = _E(f) * d, h = { ...a.inventory };
    g - d <= 0 ? delete h[m] : h[m] = g - d;
    const y = od(
      a,
      h,
      { ...a.artifactCodex },
      a.equippedWeapon,
      a.equippedArmor,
      /* @__PURE__ */ new Set()
    ), b = av(a, r), S = [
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
    const d = It(a.inventory, f, !1);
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
    const d = It(a.inventory, c, !1), m = d ? a.inventory[d] ?? 0 : 0;
    if (!d || m < f)
      return { rejected: !0, reason: `Insufficient quantity for ${c}: have ${m}, need ${f}` };
    const g = hd(a, { inventoryAdd: { [d]: -f } });
    return g.rejected ? g : {
      ...g,
      actionFacts: [{ summary: `消耗道具 ${d}×${f}`, tags: ["consume"] }]
    };
  }
  if (i === "use_artifact_charge") {
    const c = typeof o.artifactName == "string" ? o.artifactName.trim() : "", f = typeof o.cost == "number" && Number.isFinite(o.cost) ? Math.floor(o.cost) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "use_artifact_charge requires artifactName and positive cost" };
    const d = It(a.artifactCodex, c, !1), m = d ? a.artifactCodex[d] : void 0;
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
    const c = typeof o.materialKey == "string" ? o.materialKey.trim() : "", f = typeof o.materialQty == "number" && Number.isFinite(o.materialQty) ? Math.floor(o.materialQty) : 1, d = typeof o.outputItemName == "string" ? o.outputItemName.trim() : "", m = gd(o.quality) ? o.quality : "普通", g = typeof o.modifier == "number" && Number.isFinite(o.modifier) ? Math.round(o.modifier) : 0;
    if (!c || f <= 0 || !d)
      return { rejected: !0, reason: "craft_item requires materialKey, positive materialQty, and outputItemName" };
    const v = It(a.inventory, c, !1), h = v ? a.inventory[v] ?? 0 : 0;
    if (!v || h < f)
      return { rejected: !0, reason: `Insufficient material ${c}: have ${h}, need ${f}` };
    const y = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 20 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 20)[0] ?? 10, b = AE(m, y, g, f), S = { ...a.inventory }, k = h - b.materialsConsumed;
    if (k <= 0 ? delete S[v] : S[v] = k, b.craftedQty > 0) {
      const $ = It(S, d, !0) ?? d;
      S[$] = (S[$] ?? 0) + b.craftedQty;
    }
    const E = od(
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
function zE(a, i, o) {
  if (i.type === "combat.level_up") {
    const r = typeof i.payload.gained == "number" && Number.isFinite(i.payload.gained) ? Math.max(0, Math.floor(i.payload.gained)) : 0, c = typeof i.payload.evenLevels == "number" && Number.isFinite(i.payload.evenLevels) ? Math.max(0, Math.floor(i.payload.evenLevels)) : 0;
    if (r <= 0 && c <= 0)
      return { nextState: a };
    const f = { ...a.inventory };
    if (r > 0 && a.config.levelUpSkillItem) {
      const d = a.config.levelUpSkillItem;
      f[d] = (f[d] ?? 0) + r;
    }
    if (c > 0 && a.config.levelUpStatItem) {
      const d = a.config.levelUpStatItem;
      f[d] = (f[d] ?? 0) + c;
    }
    return {
      nextState: {
        ...a,
        inventory: zi(f, Aa)
      }
    };
  }
  return { nextState: a };
}
function $E(a) {
  const i = Object.entries(a.inventory).slice(0, 6).map(([r, c]) => `${r}×${c}`).join(","), o = Object.entries(a.artifactCodex).slice(0, 4).map(([r, c]) => `${r}(${c.charges}/${c.maxCharges})`).join(",");
  return [
    `武器:${a.equippedWeapon}`,
    `防具:${a.equippedArmor}`,
    ...i ? [`道具:${i}`] : ["道具:空"],
    ...o ? [`器物志:${o}`] : []
  ].join(" | ");
}
function UE() {
  return {
    id: Qo,
    version: pE,
    schemaVersion: vE,
    manifest: yE,
    gmPrompt: SE,
    initialState: vy,
    migrate: (a) => OE(a),
    extractionSpec: {
      promptHint: EE,
      collectionCaps: {
        inventory: Aa,
        artifactCodex: Ko
      },
      validate: kE
    },
    reduce: RE,
    reduceV2: hd,
    handleAction: jE,
    handleEvent: zE,
    buildCodexEntries: bE,
    buildDeclarativePanel: xE,
    formatSummary: $E
  };
}
const Oi = "atlas", LE = "1.0.0", BE = 1, HE = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, pd = 64, vd = 128, yd = 48, jl = 6, bd = 32, yy = 8, lv = 1200, Ol = 240, qE = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], iv = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function xd(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Yn(a, i) {
  return typeof a == "string" && a.length <= i;
}
function IE(a) {
  return typeof a == "string" && qE.includes(a);
}
function Sd(a) {
  return a === "normal" || a === "danger";
}
function VE(a) {
  if (!xd(a) || a.name !== void 0 && !Yn(a.name, Ol) || a.dossier !== void 0 && !Yn(a.dossier, lv) || a.rawCard !== void 0 && !Yn(a.rawCard, lv) || a.locked !== void 0 && typeof a.locked != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > Ol)
        return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > yy * 2)
        return !1;
      for (const i of a.keywords)
        if (!Yn(i, 64))
          return !1;
    } else
      return !1;
  return typeof a.name == "string" && a.name.trim().length > 0 || typeof a.rawCard == "string" && a.rawCard.trim().length > 0;
}
function GE(a) {
  return !(!xd(a) || !Yn(a.name, Ol) || a.name.trim().length === 0 || !Yn(a.text, Ol) || a.text.trim().length === 0 || a.time !== void 0 && !Yn(a.time, 64));
}
function YE(a) {
  if (!xd(a))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (a.location !== void 0 && !Yn(a.location, Ol))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (a.locationSummary !== void 0 && !Yn(a.locationSummary, Ol))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (a.time !== void 0 && !Yn(a.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (a.inCombat !== void 0 && typeof a.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (a.danger !== void 0 && !Sd(a.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (a.connectedFrom !== void 0 && !Yn(a.connectedFrom, Ol))
    return { ok: !1, reason: "atlas.connectedFrom must be a bounded string." };
  let i;
  if (a.characters !== void 0) {
    if (!Array.isArray(a.characters) || a.characters.length > 16)
      return { ok: !1, reason: "atlas.characters must be an array of <= 16 items." };
    i = [];
    for (const r of a.characters) {
      if (!VE(r))
        return { ok: !1, reason: "atlas.characters contains an invalid character entry." };
      i.push(r);
    }
  }
  let o;
  if (a.loreEvents !== void 0) {
    if (!Array.isArray(a.loreEvents) || a.loreEvents.length > 16)
      return { ok: !1, reason: "atlas.loreEvents must be an array of <= 16 items." };
    o = [];
    for (const r of a.loreEvents) {
      if (!GE(r))
        return { ok: !1, reason: "atlas.loreEvents contains an invalid lore entry." };
      o.push(r);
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
const XE = /* @__PURE__ */ new Set([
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
]), ov = /* @__PURE__ */ new Set([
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
function by(a) {
  let i = 2166136261;
  for (let o = 0; o < a.length; o++)
    i ^= a.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function tl(a) {
  const i = a.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.replace(/(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: i, quality: r, core: f || c.trim() };
}
function PE(a) {
  return a.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function xy(a) {
  const i = a.trim();
  return /地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(i) ? "metro" : /城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(i) ? "castle" : /森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(i) ? "forest" : /港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(i) ? "port" : /遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(i) ? "ruin" : /雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(i) ? "mountain" : /据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(i) ? "town" : "landmark";
}
const Bs = [
  [1, 0],
  [0, -1],
  [-1, 0],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1]
];
function QE(a, i, o) {
  const r = a ? Math.round(a.x) : 0, c = a ? Math.round(a.y) : 0, f = new Set(
    Object.values(o).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`)
  );
  if (!a && !f.has("0,0"))
    return { x: 0, y: 0 };
  const d = i ? parseInt(by(i), 36) % Bs.length : 0, m = d > 0 ? [...Bs.slice(d), ...Bs.slice(0, d)] : Bs;
  for (const [g, v] of m) {
    const h = r + g, y = c + v;
    if (!f.has(`${h},${y}`))
      return { x: h, y };
  }
  for (let g = 2; g <= 64; g++) {
    for (const [v, h] of m) {
      const y = r + v * g, b = c + h * g;
      if (!f.has(`${y},${b}`))
        return { x: y, y: b };
    }
    for (let v = -g + 1; v <= g - 1; v++) {
      if (v === 0) continue;
      const h = [
        [r + g, c + v],
        [r - g, c + v],
        [r + v, c - g],
        [r + v, c + g]
      ];
      for (const [y, b] of h)
        if (!f.has(`${y},${b}`))
          return { x: y, y: b };
    }
  }
  return { x: r + 65, y: c };
}
function KE(a) {
  const i = a.trim();
  if (!i) return [];
  const o = /* @__PURE__ */ new Set(), r = i.split(/[·•]+/).map((f) => f.trim()).filter(Boolean), c = r.length >= 2 ? r.slice(1).join("·") : i;
  (r.length >= 2 || i.length >= 2 && !ov.has(i)) && o.add(i);
  for (const f of c.split(/[·•\-/\\|\s、，,：:]+/).map((d) => d.trim()).filter(Boolean))
    f.length >= 2 && !ov.has(f) && o.add(f);
  return o.size === 0 && (i.length >= 3 || r.length >= 2) && o.add(i), [...o];
}
function su(a, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = tl(i).core, f = (m, g = !1) => {
    const v = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    v && (!g && (v.length < 2 || XE.has(v)) || r.has(v) || (r.add(v), o.push(v)));
  };
  c.length >= 2 && f(c, !0);
  const d = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const m of d)
    f(m, !1);
  return o.length === 0 && c.length > 0 && f(c, !0), o.slice(0, yy);
}
function FE(a, i = "") {
  const o = a.split(/\r?\n/).map((d) => PE(d.trim())).filter(Boolean);
  let r = "", c = "";
  for (const d of o) {
    if (!r) {
      const g = d.match(/^目标[:：]\s*(.+)$/);
      if (g && g[1]) {
        const v = g[1].replace(/\*\*|__|`/g, "").trim(), h = v.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
        h ? r = h : r = [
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
  const f = tl(r || i).core || r || i || `角色_${by(a)}`;
  return {
    name: f,
    keywords: su(c, f),
    dossier: o.join(`
`)
  };
}
function $i(a, i, o = jl) {
  const r = a ? [...a] : [];
  for (const c of i ?? []) {
    const f = c.text.trim();
    if (!f) continue;
    const d = c.time.trim() || "近期";
    r.some((m) => m.time === d && m.text === f) || r.push({ time: d, text: f });
  }
  return r.length > o ? r.slice(-o) : r;
}
function Fs(a, i, o = !0) {
  const r = i.trim(), c = tl(r).core;
  if (!c) return null;
  if (Object.prototype.hasOwnProperty.call(a, r)) return r;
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
function ZE(a, i) {
  const o = [];
  for (const r of Object.values(a.nodes)) {
    const c = KE(r.name);
    if (c.length === 0)
      continue;
    const f = r.summary ? ` ${r.summary}` : " 已探索地标", d = r.danger === "danger" ? " [曾发生交锋]" : "";
    o.push({
      id: `${Oi}:loc:${r.name}`,
      pluginId: Oi,
      scope: "global",
      keys: c,
      priority: 50,
      content: `[LOC_DOSSIER // ${r.name}]${f}${d}`,
      tags: ["atlas", "location", r.biome, r.danger]
    });
  }
  for (const r of Object.values(a.roster)) {
    const c = su(r.keywords, r.name);
    if (c.length === 0)
      continue;
    const f = r.chronicle.length > 0 ? `
【近期经历】
${r.chronicle.map((d) => `- [${d.time || "近期"}] ${d.text}`).join(`
`)}` : "";
    o.push({
      id: `${Oi}:char:${r.name}`,
      pluginId: Oi,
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
function JE(a, i) {
  const o = Object.values(a.nodes), r = Object.values(a.roster), c = Object.keys(a.pendingLore).length, f = a.currentLocation ? a.nodes[a.currentLocation] : void 0, d = f ? iv[f.biome].label : "未记录", m = o.slice(0, 12).map((v) => ({
    id: v.name,
    label: `${v.name === a.currentLocation ? "★ " : ""}${v.name}`,
    detail: `${iv[v.biome].label}${v.danger === "danger" ? " · ⚠曾交锋" : ""}${v.summary ? ` · ${v.summary.slice(0, 32)}` : ""}`,
    action: {
      label: v.name === a.currentLocation ? "当前" : "前往",
      actionType: "travel_to",
      params: { location: v.name },
      disabled: v.name === a.currentLocation,
      tone: v.name === a.currentLocation ? "default" : "primary"
    }
  })), g = r.slice(0, 12).map((v) => ({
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
    pluginId: Oi,
    title: "🗺️ 地图与角色志",
    subtitle: a.currentLocation ? `当前位置：${a.currentLocation}（${d}）` : "尚未记录已探索地标",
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
const WE = [
  "【地图与角色志规范】",
  "- 地点命名采用「大区域·具体场所」（如「灰烬港·锈锚酒馆」），避免仅写泛词（如「大厅」「森林」）。",
  "- 重要人物首次正式登场或身份蜕变时，使用 <character> 块记录「目标」「触发词」与核心微雕设定。",
  "- 角色关键经历与阵营变化在剧情中自然呈现，由副通道沉淀入编年史。"
].join(`
`), eC = [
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
function Ea(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function uu(a) {
  const i = a.trim();
  return i.length === 0 || i === "无" || i === "未知";
}
function Sy(a, i, o) {
  return a.some(
    (r) => r.from === i && r.to === o || r.from === o && r.to === i
  );
}
function Ey(a) {
  var o;
  const i = Object.values(a);
  return i.length === 0 ? "" : (i.sort((r, c) => c.visitCount !== r.visitCount ? c.visitCount - r.visitCount : r.name < c.name ? -1 : r.name > c.name ? 1 : 0), ((o = i[0]) == null ? void 0 : o.name) ?? "");
}
function Ed(a, i, o) {
  var b, S;
  const r = i.trim();
  if (uu(r))
    return { state: a, locationChanged: !1 };
  const c = ((b = o.time) == null ? void 0 : b.trim()) || "未知", f = ((S = o.summary) == null ? void 0 : S.trim()) ?? "", d = o.inCombat === !0 || o.danger === "danger", m = { ...a.nodes };
  let g = [...a.edges];
  const v = o.connectedFrom && m[o.connectedFrom.trim()] ? o.connectedFrom.trim() : a.currentLocation && m[a.currentLocation] ? a.currentLocation : null, h = m[r];
  if (h)
    m[r] = {
      ...h,
      danger: d ? "danger" : o.danger ?? h.danger,
      summary: f.length > 0 ? f : h.summary,
      lastTime: c !== "未知" ? c : h.lastTime,
      visitCount: h.visitCount + 1
    };
  else {
    if (Object.keys(m).length >= pd)
      return { state: a, locationChanged: !1 };
    const k = v ? m[v] ?? null : null, E = QE(k, r, m);
    m[r] = {
      name: r,
      x: E.x,
      y: E.y,
      biome: xy(r),
      danger: d ? "danger" : "normal",
      summary: f,
      firstTime: c,
      lastTime: c,
      visitCount: 1,
      locked: !1
    };
  }
  v && v !== r && m[v] && g.length < vd && !Sy(g, v, r) && (g = [...g, { from: v, to: r }]);
  const y = a.currentLocation !== r;
  return {
    state: {
      ...a,
      currentLocation: r,
      nodes: m,
      edges: g
    },
    locationChanged: y
  };
}
function Cy(a, i) {
  const o = typeof i.rawCard == "string" && i.rawCard.trim().length > 0 ? FE(i.rawCard, i.name ?? "") : null, r = (i.name ?? (o == null ? void 0 : o.name) ?? "").trim();
  if (!r)
    return { state: a, charName: null };
  const c = tl(r).core || r, d = Fs(a.roster, r, !1) ?? c, m = a.roster[d];
  if (!m && Object.keys(a.roster).length >= yd)
    return { state: a, charName: null };
  const g = su(
    i.keywords ?? (o == null ? void 0 : o.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    d
  ), v = (i.dossier ?? (o == null ? void 0 : o.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), h = typeof i.locked == "boolean" ? i.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...a.pendingLore
  };
  let b = [];
  const S = Object.keys(a.roster).filter(($) => $ !== d).map(($) => tl($).core);
  for (const $ of Object.keys(y)) {
    const Q = $ === c || $ === d, _ = !Q && c.length >= 2 && $.length >= 2 && (c.includes($) || $.includes(c)) && !S.some(
      (C) => C.length > 0 && (C === $ || C.includes($) || $.includes(C))
    );
    (Q || _) && (b = $i(
      b,
      y[$],
      jl
    ), delete y[$]);
  }
  const k = $i(
    m == null ? void 0 : m.chronicle,
    b,
    jl
  ), E = {
    ...a.roster,
    [d]: {
      name: d,
      keywords: g,
      dossier: v,
      chronicle: k,
      locked: h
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
function Cd(a, i) {
  var m;
  const o = i.text.trim(), r = tl(i.name).core;
  if (!r || !o)
    return a;
  const c = ((m = i.time) == null ? void 0 : m.trim()) || "近期", f = Fs(a.roster, i.name, !0);
  if (f) {
    const g = a.roster[f];
    if (!g) return a;
    const v = $i(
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
  return !Object.prototype.hasOwnProperty.call(d, r) && Object.keys(d).length >= bd ? a : (d[r] = $i(
    d[r],
    [{ time: c, text: o }],
    jl
  ), {
    ...a,
    pendingLore: d
  });
}
function _y() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function tC(a) {
  if (!Ea(a))
    return _y();
  const i = {};
  if (Ea(a.nodes))
    for (const [m, g] of Object.entries(a.nodes).slice(0, pd)) {
      if (!Ea(g)) continue;
      const v = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!v) continue;
      const h = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      i[v] = {
        name: v,
        x: h,
        y,
        biome: IE(g.biome) ? g.biome : xy(v),
        danger: Sd(g.danger) ? g.danger : "normal",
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
      if (o.length >= vd) break;
      if (!Ea(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", v = typeof m.to == "string" ? m.to.trim() : "";
      !g || !v || g === v || !i[g] || !i[v] || Sy(o, g, v) || o.push({ from: g, to: v });
    }
  const r = {};
  if (Ea(a.roster))
    for (const [m, g] of Object.entries(a.roster).slice(0, yd)) {
      if (!Ea(g)) continue;
      const v = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!v) continue;
      const h = Array.isArray(g.keywords) ? g.keywords.filter((b) => typeof b == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(Ea).map((b) => ({
        time: typeof b.time == "string" ? b.time : "近期",
        text: typeof b.text == "string" ? b.text : ""
      })).filter((b) => b.text.trim().length > 0) : [];
      r[v] = {
        name: v,
        keywords: su(h, v),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: $i([], y, jl),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const c = {};
  if (Ea(a.pendingLore))
    for (const [m, g] of Object.entries(a.pendingLore).slice(
      0,
      bd
    )) {
      if (!Array.isArray(g)) continue;
      const v = g.filter(Ea).map((h) => ({
        time: typeof h.time == "string" ? h.time : "近期",
        text: typeof h.text == "string" ? h.text : ""
      })).filter((h) => h.text.trim().length > 0);
      v.length > 0 && (c[m] = $i([], v, jl));
    }
  const f = typeof a.currentLocation == "string" ? a.currentLocation.trim() : "";
  return {
    currentLocation: f && i[f] ? f : Ey(i),
    nodes: i,
    edges: o,
    roster: r,
    pendingLore: c
  };
}
function Ay(a, i) {
  let o = a;
  if (typeof i.location == "string" && !uu(i.location))
    o = Ed(o, i.location, {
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
      o = Cy(o, r).state;
  if (i.loreEvents)
    for (const r of i.loreEvents)
      o = Cd(o, r);
  return o;
}
function nC(a, i, o) {
  const r = Ay(a, i), c = [];
  return r.currentLocation && r.currentLocation !== a.currentLocation && c.push({
    type: "atlas.location.changed",
    payload: {
      from: a.currentLocation,
      to: r.currentLocation
    }
  }), {
    nextState: r,
    ...c.length > 0 ? { events: c } : {}
  };
}
function aC(a, i, o, r) {
  switch (i) {
    case "travel_to":
    case "select_location": {
      const c = typeof o.location == "string" ? o.location.trim() : "";
      if (uu(c))
        return { rejected: !0, reason: "地点名称不能为空或无效。" };
      const f = typeof o.summary == "string" ? o.summary : void 0, d = typeof o.time == "string" ? o.time : void 0, m = Sd(o.danger) ? o.danger : void 0, g = typeof o.connectedFrom == "string" ? o.connectedFrom : void 0, { state: v, locationChanged: h } = Ed(a, c, {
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
      ), g = a.currentLocation === c ? Ey(d) : a.currentLocation;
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
      const c = typeof o.rawCard == "string" ? o.rawCard : void 0, f = typeof o.name == "string" ? o.name : void 0, d = typeof o.dossier == "string" ? o.dossier : void 0, m = typeof o.locked == "boolean" ? o.locked : void 0, g = Array.isArray(o.keywords) ? o.keywords.filter((y) => typeof y == "string") : typeof o.keywords == "string" ? o.keywords : void 0, { state: v, charName: h } = Cy(a, {
        ...c !== void 0 ? { rawCard: c } : {},
        ...f !== void 0 ? { name: f } : {},
        ...d !== void 0 ? { dossier: d } : {},
        ...m !== void 0 ? { locked: m } : {},
        ...g !== void 0 ? { keywords: g } : {}
      });
      return h ? {
        nextState: v,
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
        nextState: Cd(a, {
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = Fs(a.roster, c, !1);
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = Fs(a.roster, c, !1);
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
function lC(a, i, o) {
  if (i.type === "mvu.location.changed" || i.type === "atlas.record_location") {
    const r = typeof i.payload.location == "string" ? i.payload.location : typeof i.payload.to == "string" ? i.payload.to : "";
    if (uu(r))
      return { nextState: a };
    const c = typeof i.payload.summary == "string" ? i.payload.summary : void 0, f = typeof i.payload.time == "string" ? i.payload.time : void 0, d = i.payload.inCombat === !0, { state: m } = Ed(a, r, {
      ...c !== void 0 ? { summary: c } : {},
      ...f !== void 0 ? { time: f } : {},
      ...d ? { inCombat: !0 } : {}
    });
    return { nextState: m };
  }
  if (i.type === "combat.started" || i.type === "combat.closed" || i.type === "damage_taken") {
    const r = a.currentLocation ? a.nodes[a.currentLocation] : void 0;
    return !r || r.danger === "danger" ? { nextState: a } : {
      nextState: {
        ...a,
        nodes: {
          ...a.nodes,
          [r.name]: { ...r, danger: "danger" }
        }
      }
    };
  }
  if (i.type === "mvu.lore.emitted" || i.type === "atlas.append_lore") {
    const r = typeof i.payload.name == "string" ? i.payload.name : "", c = typeof i.payload.text == "string" ? i.payload.text : "", f = typeof i.payload.time == "string" ? i.payload.time : void 0;
    return !r.trim() || !c.trim() ? { nextState: a } : {
      nextState: Cd(a, {
        name: r,
        text: c,
        ...f !== void 0 ? { time: f } : {}
      })
    };
  }
  return { nextState: a };
}
function iC(a) {
  const i = Object.keys(a.nodes).length, o = Object.keys(a.roster).length, r = a.currentLocation || "未记录", c = a.currentLocation ? a.nodes[a.currentLocation] : void 0, f = (c == null ? void 0 : c.danger) === "danger" ? "(交锋区)" : "";
  return `位置:${r}${f} | 已探:${i}点/${a.edges.length}路 | 角色志:${o}人`;
}
function oC() {
  return {
    id: Oi,
    version: LE,
    schemaVersion: BE,
    manifest: HE,
    gmPrompt: WE,
    initialState: _y,
    migrate: (a) => tC(a),
    extractionSpec: {
      promptHint: eC,
      collectionCaps: {
        nodes: pd,
        edges: vd,
        roster: yd,
        pendingLore: bd
      },
      validate: YE
    },
    reduce: Ay,
    reduceV2: nC,
    handleAction: aC,
    handleEvent: lC,
    buildCodexEntries: ZE,
    buildDeclarativePanel: JE,
    formatSummary: iC
  };
}
const wi = "memory-codex", rC = "1.0.0", sC = 1, uC = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description: "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。"
};
function cC(a, i) {
  return a.realmId ? i !== null && a.realmId === i : !0;
}
function fC(a, i) {
  var m;
  const o = ((m = i.activeRealm) == null ? void 0 : m.realmId) ?? null, r = a.records.filter(
    (g) => cC(g, o)
  );
  if (r.length === 0)
    return [];
  const c = [], f = r.slice(-a.recentWindow), d = new Set(f.map((g) => g.id));
  if (f.length > 0) {
    const g = f.map(
      (v) => `- [${v.time}] ${v.title}：${v.summary}`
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
  for (const g of r)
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
const Ui = 80, Ty = 8, _d = 4, Fo = 1, Zo = 10, Ad = 80, Td = 360;
function Ny(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function tr(a) {
  return a === 1 || a === 2 || a === 3;
}
function cu(a) {
  return Number.isFinite(a) ? Math.max(
    Fo,
    Math.min(Zo, Math.floor(a))
  ) : _d;
}
function rd(a, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = (d) => {
    const m = d.trim();
    m.length < 2 || m.length > 48 || r.has(m) || (r.add(m), o.push(m));
  }, f = Array.isArray(a) ? a : typeof a == "string" ? a.split(/[,，、/|;；\n]+/) : [];
  for (const d of f)
    c(d);
  return o.length === 0 && c(i), o.slice(0, Ty);
}
function dC(a) {
  if (!Ny(a) || typeof a.title != "string" || a.title.trim().length === 0 || a.title.length > Ad || typeof a.summary != "string" || a.summary.trim().length === 0 || a.summary.length > Td || a.id !== void 0 && (typeof a.id != "string" || a.id.trim().length === 0 || a.id.length > 64) || a.importance !== void 0 && !tr(a.importance) || a.pinned !== void 0 && typeof a.pinned != "boolean" || a.time !== void 0 && (typeof a.time != "string" || a.time.length > 64) || a.realmScoped !== void 0 && typeof a.realmScoped != "boolean")
    return !1;
  if (a.keywords !== void 0)
    if (typeof a.keywords == "string") {
      if (a.keywords.length > 240) return !1;
    } else if (Array.isArray(a.keywords)) {
      if (a.keywords.length > Ty * 2) return !1;
      for (const i of a.keywords)
        if (typeof i != "string" || i.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function mC(a) {
  if (!Ny(a))
    return { ok: !1, reason: "memory-codex delta must be a plain object." };
  let i;
  if (a.entries !== void 0) {
    if (!Array.isArray(a.entries) || a.entries.length > 12)
      return { ok: !1, reason: "memory-codex.entries must be an array of <= 12 items." };
    i = [];
    for (const r of a.entries) {
      if (!dC(r))
        return { ok: !1, reason: "memory-codex.entries contains an invalid entry." };
      i.push(r);
    }
  }
  let o;
  if (a.recentWindow !== void 0) {
    if (typeof a.recentWindow != "number" || !Number.isFinite(a.recentWindow) || a.recentWindow < Fo || a.recentWindow > Zo)
      return {
        ok: !1,
        reason: `memory-codex.recentWindow must be between ${Fo} and ${Zo}.`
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
function gC(a, i) {
  const o = a.records.filter((c) => c.pinned).length, r = [...a.records].reverse().slice(0, 12).map((c) => ({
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
    subtitle: `已沉淀 ${a.records.length}/${Ui} 条 · 置顶 ${o} 条`,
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
            max: Ui,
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
                params: { recentWindow: Math.max(Fo, a.recentWindow - 1) },
                disabled: a.recentWindow <= Fo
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
const hC = [
  "【剧情记忆与连续性规范】",
  "- 引用已召回的 [RECENT_MEMORY] 与 [MEMORY // ...] 关键事实，保持承诺、因果与伏笔前后一致。",
  "- 无需在正文输出记忆归档标签，关键事件摘要由副通道自动沉淀。"
].join(`
`), pC = [
  "memory-codex 插件增量 JSON 字段：",
  "- entries?: Array<{ title: string; summary: string; keywords?: string[]; importance?: 1 | 2 | 3; pinned?: boolean; time?: string; realmScoped?: boolean }>",
  "- recentWindow?: number（最近常驻召回窗口 1..10）"
].join(`
`);
function rv(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function My(a) {
  if (a.length <= Ui)
    return a;
  const i = [...a];
  for (; i.length > Ui; ) {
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
function Jo(a, i, o, r) {
  var k, E;
  const c = i.title.trim().slice(0, Ad), f = i.summary.trim().slice(0, Td);
  if (!c || !f)
    return { state: a, record: null };
  const d = ((k = i.time) == null ? void 0 : k.trim()) || `T${o}`, m = tr(i.importance) ? i.importance : 2, g = i.pinned === !0, v = rd(i.keywords, c), h = i.realmScoped === !0 && r ? r : void 0, y = a.records.findIndex(
    ($) => i.id !== void 0 && $.id === i.id || $.title === c && $.summary === f
  );
  if (y >= 0) {
    const $ = a.records[y];
    if (!$) return { state: a, record: null };
    const Q = {
      ...$,
      time: d,
      keywords: i.keywords !== void 0 ? rd(i.keywords, c) : $.keywords,
      importance: i.importance !== void 0 ? i.importance : $.importance,
      pinned: i.pinned !== void 0 ? i.pinned : $.pinned
    }, _ = [...a.records];
    return _[y] = Q, {
      state: { ...a, records: _ },
      record: Q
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
    ...h !== void 0 ? { realmId: h } : {}
  };
  return {
    state: {
      ...a,
      nextSeq: a.nextSeq + 1,
      records: My([...a.records, S])
    },
    record: S
  };
}
function ky() {
  return {
    records: [],
    recentWindow: _d,
    nextSeq: 1
  };
}
function vC(a) {
  if (!rv(a))
    return ky();
  const i = [];
  if (Array.isArray(a.records)) {
    let c = 1;
    for (const f of a.records) {
      if (!rv(f)) continue;
      const d = typeof f.title == "string" ? f.title.trim().slice(0, Ad) : "", m = typeof f.summary == "string" ? f.summary.trim().slice(0, Td) : "";
      if (!d || !m) continue;
      const g = typeof f.id == "string" && f.id.trim().length > 0 ? f.id.trim() : `mem_${c++}`, v = typeof f.turn == "number" && Number.isFinite(f.turn) && f.turn >= 0 ? Math.floor(f.turn) : 0, h = Array.isArray(f.keywords) ? f.keywords.filter((b) => typeof b == "string") : void 0, y = typeof f.realmId == "string" && f.realmId.trim().length > 0 ? f.realmId.trim() : void 0;
      i.push({
        id: g,
        turn: v,
        time: typeof f.time == "string" ? f.time : `T${v}`,
        title: d,
        summary: m,
        keywords: rd(h, d),
        importance: tr(f.importance) ? f.importance : 2,
        pinned: f.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const o = typeof a.recentWindow == "number" ? cu(a.recentWindow) : _d, r = typeof a.nextSeq == "number" && Number.isFinite(a.nextSeq) && a.nextSeq > i.length ? Math.floor(a.nextSeq) : i.length + 1;
  return {
    records: My(i),
    recentWindow: o,
    nextSeq: r
  };
}
function yC(a, i) {
  let o = a;
  if (typeof i.recentWindow == "number" && (o = {
    ...o,
    recentWindow: cu(i.recentWindow)
  }), i.entries)
    for (const r of i.entries)
      o = Jo(o, r, o.nextSeq, null).state;
  return o;
}
function bC(a, i, o) {
  var c;
  let r = a;
  if (typeof i.recentWindow == "number" && (r = {
    ...r,
    recentWindow: cu(i.recentWindow)
  }), i.entries) {
    const f = ((c = o.activeRealm) == null ? void 0 : c.realmId) ?? null;
    for (const d of i.entries)
      r = Jo(
        r,
        d,
        o.logicalClock.turn,
        f
      ).state;
  }
  return { nextState: r };
}
function xC(a, i, o, r) {
  var c;
  switch (i) {
    case "add_memory": {
      const f = typeof o.title == "string" ? o.title.trim() : "", d = typeof o.summary == "string" ? o.summary.trim() : "";
      if (!f || !d)
        return { rejected: !0, reason: "新增记忆需要有效的标题与摘要。" };
      const m = Array.isArray(o.keywords) ? o.keywords.filter((k) => typeof k == "string") : typeof o.keywords == "string" ? o.keywords : void 0, g = tr(o.importance) ? o.importance : 2, v = o.pinned === !0, h = typeof o.time == "string" ? o.time : void 0, y = o.realmScoped === !0, { state: b, record: S } = Jo(
        a,
        {
          title: f,
          summary: d,
          importance: g,
          pinned: v,
          realmScoped: y,
          ...m !== void 0 ? { keywords: m } : {},
          ...h !== void 0 ? { time: h } : {}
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
      const f = typeof o.id == "string" ? o.id.trim() : "", d = a.records.findIndex((h) => h.id === f);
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
      const d = cu(f);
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
function SC(a, i, o) {
  var r, c;
  if (i.type === "memory.record") {
    const f = typeof i.payload.title == "string" ? i.payload.title.trim() : "", d = typeof i.payload.summary == "string" ? i.payload.summary.trim() : "";
    if (!f || !d)
      return { nextState: a };
    const m = Array.isArray(i.payload.keywords) ? i.payload.keywords.filter((b) => typeof b == "string") : typeof i.payload.keywords == "string" ? i.payload.keywords : void 0, g = tr(i.payload.importance) ? i.payload.importance : 2, v = i.payload.pinned === !0, h = i.payload.realmScoped === !0, { state: y } = Jo(
      a,
      {
        title: f,
        summary: d,
        importance: g,
        pinned: v,
        realmScoped: h,
        ...m !== void 0 ? { keywords: m } : {}
      },
      o.logicalClock.turn,
      ((r = o.activeRealm) == null ? void 0 : r.realmId) ?? null
    );
    return { nextState: y };
  }
  if (i.type === "mvu.baseline.collapsed") {
    const f = typeof i.payload.displayName == "string" ? i.payload.displayName : typeof i.payload.key == "string" ? i.payload.key : "底线", { state: d } = Jo(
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
function EC(a) {
  const i = a.records.filter((c) => c.pinned).length, o = a.records[a.records.length - 1], r = o ? ` | 最新:${o.title}` : "";
  return `记忆:${a.records.length}/${Ui}(置顶${i}|窗口${a.recentWindow})${r}`;
}
function CC() {
  return {
    id: wi,
    version: rC,
    schemaVersion: sC,
    manifest: uC,
    gmPrompt: hC,
    initialState: ky,
    migrate: (a) => vC(a),
    extractionSpec: {
      promptHint: pC,
      collectionCaps: {
        records: Ui
      },
      validate: mC
    },
    reduce: yC,
    reduceV2: bC,
    handleAction: xC,
    handleEvent: SC,
    buildCodexEntries: fC,
    buildDeclarativePanel: gC,
    formatSummary: EC
  };
}
const Dy = 145, Oy = 86, _C = 0.45, AC = 2.4, TC = 30, Zs = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function Ca(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function NC(a) {
  if (!Ca(a))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const i = {};
  if (Ca(a.nodes))
    for (const [d, m] of Object.entries(a.nodes)) {
      if (!Ca(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const v = typeof m.x == "number" && Number.isFinite(m.x) ? m.x : 0, h = typeof m.y == "number" && Number.isFinite(m.y) ? m.y : 0;
      i[g] = {
        name: g,
        x: v,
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
      if (!Ca(d)) continue;
      const m = typeof d.from == "string" ? d.from : "", g = typeof d.to == "string" ? d.to : "";
      m && g && i[m] && i[g] && o.push({ from: m, to: g });
    }
  const r = {};
  if (Ca(a.roster))
    for (const [d, m] of Object.entries(a.roster)) {
      if (!Ca(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const v = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], h = Array.isArray(m.chronicle) ? m.chronicle.filter(Ca).map((y) => ({
        time: typeof y.time == "string" ? y.time : "近期",
        text: typeof y.text == "string" ? y.text : ""
      })).filter((y) => y.text.trim().length > 0) : [];
      r[g] = {
        name: g,
        keywords: v,
        dossier: typeof m.dossier == "string" ? m.dossier : "",
        chronicle: h,
        locked: m.locked === !0
      };
    }
  const c = Ca(a.pendingLore) ? Object.keys(a.pendingLore).filter((d) => {
    const m = a.pendingLore && Ca(a.pendingLore) ? a.pendingLore[d] : null;
    return Array.isArray(m) && m.length > 0;
  }) : [];
  return {
    currentLocation: typeof a.currentLocation == "string" ? a.currentLocation.trim() : "",
    nodes: i,
    edges: o,
    roster: r,
    pendingLoreKeys: c
  };
}
function MC(a, i = 10) {
  const o = a.trim();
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
function kC(a) {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const r of a) {
    const c = MC(r.name, 10);
    i.set(r.name, c), o.set(c, (o.get(c) ?? 0) + 1);
  }
  for (const r of a) {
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
function Hs(a) {
  return Number.isFinite(a) ? Math.min(
    AC,
    Math.max(_C, Number(a.toFixed(2)))
  ) : 1;
}
function Ys(a, i, o, r, c) {
  const f = r / 2, d = c / 2;
  return [
    f + (a * Dy - o.camX) * o.zoom,
    d + (i * Oy - o.camY) * o.zoom
  ];
}
function DC(a, i, o, r, c, f, d = TC) {
  let m = null, g = d;
  for (const v of o) {
    const [h, y] = Ys(
      v.x,
      v.y,
      r,
      c,
      f
    ), b = Math.hypot(a - h, i - y);
    b < g && (g = b, m = v);
  }
  return m;
}
const OC = "view-atlas-canvas", wC = "atlas";
function RC(a) {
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
  const o = i.getComputedStyle(a), r = (c, f) => (o.getPropertyValue(c) || "").trim() || f;
  return {
    bg: r("--mvu-bg", "#050d08"),
    gold: r("--mvu-gold", "#ffcc00"),
    goldHi: r("--mvu-gold-hi", "#ffe97d"),
    cyan: r("--mvu-cyan", "#38f2ff"),
    crimson: r("--mvu-crimson", "#ff2e55"),
    txt: r("--mvu-txt", "#f4fce8")
  };
}
function sv(a) {
  if (!a) return 0;
  let i = 0;
  const o = a.querySelectorAll("canvas");
  for (const r of o)
    r.width = 0, r.height = 0, i += 1;
  return i;
}
function uv(a, i, o, r) {
  if (!a.isConnected) return;
  const c = a.getContext("2d", { alpha: !1 });
  if (!c) return;
  const f = a.getBoundingClientRect(), d = Math.max(120, Math.round(f.width || 300)), m = Math.max(120, Math.round(f.height || 240)), g = i.ownerDocument.defaultView, v = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), h = Math.round(d * v), y = Math.round(m * v);
  (a.width !== h || a.height !== y) && (a.width = h, a.height = y);
  const b = RC(i);
  c.setTransform(v, 0, 0, v, 0, 0), c.fillStyle = b.bg, c.fillRect(0, 0, d, m), c.save(), c.globalAlpha = 0.45, c.strokeStyle = b.gold, c.lineWidth = 1.5, c.beginPath();
  for (const E of o.edges) {
    const $ = o.nodes[E.from], Q = o.nodes[E.to];
    if (!$ || !Q) continue;
    const [_, C] = Ys($.x, $.y, r, d, m), [B, T] = Ys(Q.x, Q.y, r, d, m);
    c.moveTo(_, C), c.lineTo(B, T);
  }
  c.stroke(), c.restore();
  const S = Object.values(o.nodes), k = kC(S);
  c.textAlign = "center";
  for (const E of S) {
    const [$, Q] = Ys(E.x, E.y, r, d, m);
    if ($ < -90 || $ > d + 90 || Q < -40 || Q > m + 40) continue;
    const _ = E.name === o.currentLocation, C = E.name === r.selectedLoc, B = Zs[E.biome] ?? Zs.landmark;
    B && (C && (c.strokeStyle = b.cyan, c.lineWidth = 1.5, c.beginPath(), c.arc($, Q, 12.5, 0, Math.PI * 2), c.stroke()), c.fillStyle = _ ? b.gold : E.danger === "danger" ? "#2c0b12" : B.fill, c.strokeStyle = _ ? b.goldHi : E.danger === "danger" ? b.crimson : B.stroke, c.lineWidth = _ ? 2.2 : 1.6, c.beginPath(), c.arc($, Q, 9, 0, Math.PI * 2), c.fill(), c.stroke(), c.font = "800 9px monospace", c.fillStyle = _ ? b.bg : E.danger === "danger" ? "#ff859d" : B.stroke, c.fillText(B.sym, $, Q + 3), c.font = "700 11px monospace", c.fillStyle = _ ? b.gold : C ? b.cyan : b.txt, c.fillText(k.get(E.name) ?? E.name, $, Q + 22));
  }
}
function jC(a = {}) {
  const i = a.id ?? OC, o = a.pluginId ?? wC, r = a.slot ?? "drawer_tab", c = a.title ?? "🗺️ 地图与角色志";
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
      const g = d.ownerDocument, v = g.defaultView, h = {
        camX: 0,
        camY: 0,
        zoom: 1,
        selectedLoc: "",
        hasUserPanned: !1
      };
      let y = "map", b = null, S = null, k = null, E = "", $ = "";
      const Q = /* @__PURE__ */ new Set();
      let _ = !1;
      const C = (P, fe) => {
        if (!v) return;
        const Y = v.setTimeout(() => {
          Q.delete(Y), _ || P();
        }, fe);
        Q.add(Y);
      }, B = () => {
        b !== null && v && typeof v.cancelAnimationFrame == "function" && v.cancelAnimationFrame(b), b = null;
      }, T = () => NC(m.getPluginState()), O = (P) => {
        const fe = P.currentLocation ? P.nodes[P.currentLocation] : void 0;
        fe ? (h.camX = fe.x * Dy, h.camY = fe.y * Oy, h.selectedLoc = fe.name) : (h.camX = 0, h.camY = 0, h.selectedLoc = ""), h.zoom = 1, h.hasUserPanned = !1;
      }, R = g.createElement("div");
      R.setAttribute("data-mvu-atlas-view", "true"), R.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const D = g.createElement("div");
      D.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const te = g.createElement("button");
      te.type = "button", te.setAttribute("data-atlas-tab", "map");
      const ee = g.createElement("button");
      ee.type = "button", ee.setAttribute("data-atlas-tab", "roster");
      const se = g.createElement("div");
      se.style.cssText = "display:flex;flex-direction:column;gap:8px;", D.append(te, ee), R.append(D, se), d.replaceChildren(R);
      const le = (P, fe) => {
        P.style.cssText = fe ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, W = () => {
        if (_ || y !== "map" || !S) return;
        const P = S;
        if (v && typeof v.requestAnimationFrame == "function") {
          if (b !== null) return;
          b = v.requestAnimationFrame(() => {
            b = null, !_ && y === "map" && S === P && uv(P, R, T(), h);
          });
        } else
          uv(P, R, T(), h);
      }, ie = (P, fe = "default") => {
        const Y = g.createElement("button");
        Y.type = "button", Y.textContent = P;
        const de = fe === "danger" ? "var(--mvu-crimson,#ff2e55)" : fe === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", he = fe === "danger" ? "#ff9eb0" : fe === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return Y.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${he};border:1px solid ${de};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, Y;
      }, ue = () => {
        if (_) return;
        const P = T();
        if (te.textContent = `🗺️ 探索地图(${Object.keys(P.nodes).length})`, ee.textContent = `♟ 角色志(${Object.keys(P.roster).length})`, le(te, y === "map"), le(ee, y === "roster"), B(), k && (k.disconnect(), k = null), sv(se), S = null, se.replaceChildren(), y === "map") {
          !h.hasUserPanned && P.currentLocation && P.nodes[P.currentLocation] && O(P), (!h.selectedLoc || !P.nodes[h.selectedLoc]) && (h.selectedLoc = P.currentLocation || Object.keys(P.nodes)[0] || "");
          const fe = g.createElement("div");
          fe.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const Y = g.createElement("span");
          Y.setAttribute("data-atlas-zoom", "true"), Y.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const de = () => {
            Y.textContent = `${Math.round(h.zoom * 100)}%`;
          };
          de();
          const he = ie("＋ 放大");
          he.addEventListener("click", () => {
            h.zoom = Hs(h.zoom * 1.2), de(), W();
          });
          const xe = ie("－ 缩小");
          xe.addEventListener("click", () => {
            h.zoom = Hs(h.zoom / 1.2), de(), W();
          });
          const N = ie("⌖ 回到当前", "cyan");
          N.addEventListener("click", () => {
            O(T()), de(), ve(), W();
          }), fe.append(he, Y, xe, N);
          const q = g.createElement("canvas");
          q.setAttribute("data-atlas-canvas", "true"), q.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", S = q;
          const ae = g.createElement("div");
          ae.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", ae.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const re = g.createElement("div");
          re.setAttribute("data-atlas-detail", "true"), re.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const j = g.createElement("div");
          j.style.cssText = "white-space:pre-wrap;";
          const me = g.createElement("div");
          me.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const pe = ie("📌 锁定", "cyan"), oe = ie("✕ 移除此地标", "danger");
          me.append(pe, oe), re.append(j, me);
          const ve = () => {
            const _e = T(), He = h.selectedLoc ? _e.nodes[h.selectedLoc] : void 0;
            if (!He) {
              E = "", j.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", me.style.display = "none";
              return;
            }
            E && E !== He.name && (E = "");
            const ot = Zs[He.biome] ?? Zs.landmark, Yt = [
              He.name === _e.currentLocation ? "当前所在" : "",
              (ot == null ? void 0 : ot.label) ?? "地标",
              He.danger === "danger" ? "⚠曾发生交锋" : "",
              He.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), Rn = He.summary ? `
地点笔记：${He.summary}` : `
地点笔记：（暂无记录）`;
            j.textContent = `◈ ${He.name} [${Yt}]
记录时间：${He.lastTime || He.firstTime || "未知"}${Rn}`, pe.textContent = He.locked ? "🔓 解锁地标" : "📌 锁定地标", oe.textContent = E === He.name ? "⚠ 再点确认移除" : "✕ 移除此地标", oe.disabled = He.locked, me.style.display = "flex";
          };
          pe.addEventListener("click", () => {
            h.selectedLoc && (m.dispatchAction("toggle_location_lock", {
              location: h.selectedLoc
            }), ve());
          }), oe.addEventListener("click", () => {
            const _e = h.selectedLoc;
            if (_e) {
              if (E !== _e) {
                E = _e, oe.textContent = "⚠ 再点确认移除", C(() => {
                  E === _e && (E = "", ve());
                }, 3e3);
                return;
              }
              E = "", m.dispatchAction("remove_location", { location: _e }), ue();
            }
          });
          const Ae = /* @__PURE__ */ new Map();
          let ut = !1, bt = !1, it = !1, Pe = null, Me = 0, Nt = 0, Te = 0, ht = 0, Gt = 0, Xn = 1;
          const Sn = () => {
            const _e = [...Ae.values()];
            if (_e.length < 2) return 0;
            const He = _e[0], ot = _e[1];
            return !He || !ot ? 0 : Math.hypot(He.x - ot.x, He.y - ot.y);
          };
          q.addEventListener("pointerdown", (_e) => {
            if (Ae.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), typeof q.setPointerCapture == "function")
              try {
                q.setPointerCapture(_e.pointerId);
              } catch {
              }
            Ae.size === 1 ? (ut = !0, bt = !1, it = !1, Pe = _e.pointerId, Me = Te = _e.clientX, Nt = ht = _e.clientY) : Ae.size === 2 && (ut = !1, bt = !0, it = !0, Pe = null, Gt = Math.max(10, Sn()), Xn = h.zoom);
          }), q.addEventListener("pointermove", (_e) => {
            if (Ae.has(_e.pointerId)) {
              if (Ae.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), Ae.size >= 2) {
                const He = Sn();
                Gt > 0 && He > 0 && (h.zoom = Hs(
                  Xn * (He / Gt)
                ), de(), W());
                return;
              }
              !ut || _e.pointerId !== Pe || (!bt && (Math.abs(_e.clientX - Me) > 6 || Math.abs(_e.clientY - Nt) > 6) && (bt = !0), bt && (h.hasUserPanned = !0, h.camX -= (_e.clientX - Te) / h.zoom, h.camY -= (_e.clientY - ht) / h.zoom, Te = _e.clientX, ht = _e.clientY, W()));
            }
          });
          const nn = (_e) => {
            if (Ae.delete(_e.pointerId), typeof q.releasePointerCapture == "function")
              try {
                q.releasePointerCapture(_e.pointerId);
              } catch {
              }
            if (Ae.size === 1) {
              const ot = Ae.entries().next().value;
              ot && (ut = !0, bt = !0, Pe = ot[0], Te = ot[1].x, ht = ot[1].y);
              return;
            }
            const He = !it && ut && !bt && _e.type === "pointerup" && _e.pointerId === Pe;
            if (ut = !1, Pe = null, Ae.size === 0 && (it = !1), He) {
              const ot = q.getBoundingClientRect(), Yt = _e.clientX - ot.left, Rn = _e.clientY - ot.top, oa = DC(
                Yt,
                Rn,
                Object.values(T().nodes),
                h,
                ot.width || 300,
                ot.height || 240
              );
              oa && (h.selectedLoc = oa.name, ve(), W());
            }
          };
          q.addEventListener("pointerup", nn), q.addEventListener("pointercancel", nn), q.addEventListener(
            "wheel",
            (_e) => {
              _e.preventDefault(), h.zoom = Hs(
                h.zoom * (_e.deltaY < 0 ? 1.1 : 0.9)
              ), de(), W();
            },
            { passive: !1 }
          ), v && typeof v.ResizeObserver == "function" && (k = new v.ResizeObserver(() => {
            W();
          }), k.observe(q)), se.append(fe, q, ae, re), ve(), W();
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
              const xe = g.createElement("strong");
              xe.style.color = "var(--mvu-gold-hi,#ffe97d)", xe.textContent = `【${Y.name}】触发词: ${Y.keywords.join(", ")}${Y.locked ? " · 📌永久保留" : ""}`;
              const N = g.createElement("div");
              N.style.cssText = "display:flex;gap:5px;";
              const q = ie(
                Y.locked ? "🔓 取消保留" : "📌 永久保留",
                "cyan"
              );
              q.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: Y.name
                }), ue();
              });
              const ae = ie("✕ 移除", "danger");
              ae.disabled = Y.locked, ae.addEventListener("click", () => {
                if ($ !== Y.name) {
                  $ = Y.name, ae.textContent = "⚠ 确认移除?", C(() => {
                    $ === Y.name && ($ = "", ue());
                  }, 3e3);
                  return;
                }
                $ = "", m.dispatchAction("remove_character", { name: Y.name }), ue();
              }), N.append(q, ae), he.append(xe, N);
              const re = g.createElement("div");
              if (re.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", re.textContent = Y.dossier || "（暂无微雕档案）", de.append(he, re), Y.chronicle.length > 0) {
                const j = g.createElement("div");
                j.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", j.textContent = `【近期经历】
${Y.chronicle.map((me) => `- [${me.time || "近期"}] ${me.text}`).join(`
`)}`, de.appendChild(j);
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
      const F = m.subscribe(() => {
        _ || ue();
      });
      ue();
      const X = () => {
        if (!_) {
          if (_ = !0, B(), v)
            for (const P of Q)
              v.clearTimeout(P);
          Q.clear(), k && (k.disconnect(), k = null), F(), sv(d), S = null, d.replaceChildren(), f === X && (f = null);
        }
      };
      return f = X, X;
    },
    unmount() {
      f && (f(), f = null);
    }
  };
}
var If = { exports: {} }, Bo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cv;
function zC() {
  if (cv) return Bo;
  cv = 1;
  var a = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function o(r, c, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), c.key !== void 0 && (d = "" + c.key), "key" in c) {
      f = {};
      for (var m in c)
        m !== "key" && (f[m] = c[m]);
    } else f = c;
    return c = f.ref, {
      $$typeof: a,
      type: r,
      key: d,
      ref: c !== void 0 ? c : null,
      props: f
    };
  }
  return Bo.Fragment = i, Bo.jsx = o, Bo.jsxs = o, Bo;
}
var fv;
function $C() {
  return fv || (fv = 1, If.exports = zC()), If.exports;
}
var A = $C(), Vf = { exports: {} }, Ne = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dv;
function UC() {
  if (dv) return Ne;
  dv = 1;
  var a = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), S = Symbol.iterator;
  function k(N) {
    return N === null || typeof N != "object" ? null : (N = S && N[S] || N["@@iterator"], typeof N == "function" ? N : null);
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
  }, $ = Object.assign, Q = {};
  function _(N, q, ae) {
    this.props = N, this.context = q, this.refs = Q, this.updater = ae || E;
  }
  _.prototype.isReactComponent = {}, _.prototype.setState = function(N, q) {
    if (typeof N != "object" && typeof N != "function" && N != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, N, q, "setState");
  }, _.prototype.forceUpdate = function(N) {
    this.updater.enqueueForceUpdate(this, N, "forceUpdate");
  };
  function C() {
  }
  C.prototype = _.prototype;
  function B(N, q, ae) {
    this.props = N, this.context = q, this.refs = Q, this.updater = ae || E;
  }
  var T = B.prototype = new C();
  T.constructor = B, $(T, _.prototype), T.isPureReactComponent = !0;
  var O = Array.isArray;
  function R() {
  }
  var D = { H: null, A: null, T: null, S: null }, te = Object.prototype.hasOwnProperty;
  function ee(N, q, ae) {
    var re = ae.ref;
    return {
      $$typeof: a,
      type: N,
      key: q,
      ref: re !== void 0 ? re : null,
      props: ae
    };
  }
  function se(N, q) {
    return ee(N.type, q, N.props);
  }
  function le(N) {
    return typeof N == "object" && N !== null && N.$$typeof === a;
  }
  function W(N) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + N.replace(/[=:]/g, function(ae) {
      return q[ae];
    });
  }
  var ie = /\/+/g;
  function ue(N, q) {
    return typeof N == "object" && N !== null && N.key != null ? W("" + N.key) : q.toString(36);
  }
  function F(N) {
    switch (N.status) {
      case "fulfilled":
        return N.value;
      case "rejected":
        throw N.reason;
      default:
        switch (typeof N.status == "string" ? N.then(R, R) : (N.status = "pending", N.then(
          function(q) {
            N.status === "pending" && (N.status = "fulfilled", N.value = q);
          },
          function(q) {
            N.status === "pending" && (N.status = "rejected", N.reason = q);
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
  function X(N, q, ae, re, j) {
    var me = typeof N;
    (me === "undefined" || me === "boolean") && (N = null);
    var pe = !1;
    if (N === null) pe = !0;
    else
      switch (me) {
        case "bigint":
        case "string":
        case "number":
          pe = !0;
          break;
        case "object":
          switch (N.$$typeof) {
            case a:
            case i:
              pe = !0;
              break;
            case h:
              return pe = N._init, X(
                pe(N._payload),
                q,
                ae,
                re,
                j
              );
          }
      }
    if (pe)
      return j = j(N), pe = re === "" ? "." + ue(N, 0) : re, O(j) ? (ae = "", pe != null && (ae = pe.replace(ie, "$&/") + "/"), X(j, q, ae, "", function(Ae) {
        return Ae;
      })) : j != null && (le(j) && (j = se(
        j,
        ae + (j.key == null || N && N.key === j.key ? "" : ("" + j.key).replace(
          ie,
          "$&/"
        ) + "/") + pe
      )), q.push(j)), 1;
    pe = 0;
    var oe = re === "" ? "." : re + ":";
    if (O(N))
      for (var ve = 0; ve < N.length; ve++)
        re = N[ve], me = oe + ue(re, ve), pe += X(
          re,
          q,
          ae,
          me,
          j
        );
    else if (ve = k(N), typeof ve == "function")
      for (N = ve.call(N), ve = 0; !(re = N.next()).done; )
        re = re.value, me = oe + ue(re, ve++), pe += X(
          re,
          q,
          ae,
          me,
          j
        );
    else if (me === "object") {
      if (typeof N.then == "function")
        return X(
          F(N),
          q,
          ae,
          re,
          j
        );
      throw q = String(N), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(N).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return pe;
  }
  function P(N, q, ae) {
    if (N == null) return N;
    var re = [], j = 0;
    return X(N, re, "", "", function(me) {
      return q.call(ae, me, j++);
    }), re;
  }
  function fe(N) {
    if (N._status === -1) {
      var q = N._result, ae = q();
      ae.then(
        function(re) {
          (N._status === 0 || N._status === -1) && (N._status = 1, N._result = re, ae.status === void 0 && (ae.status = "fulfilled", ae.value = re));
        },
        function(re) {
          (N._status === 0 || N._status === -1) && (N._status = 2, N._result = re, ae.status === void 0 && (ae.status = "rejected", ae.reason = re));
        }
      ), N._status === -1 && (N._status = 0, N._result = ae);
    }
    if (N._status === 1) return N._result.default;
    throw N._result;
  }
  var Y = typeof reportError == "function" ? reportError : function(N) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof N == "object" && N !== null && typeof N.message == "string" ? String(N.message) : String(N),
        error: N
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", N);
      return;
    }
    console.error(N);
  };
  function de(N) {
    var q = D.T, ae = {};
    ae.types = q !== null ? q.types : null, D.T = ae;
    try {
      var re = N(), j = D.S;
      j !== null && j(ae, re), typeof re == "object" && re !== null && typeof re.then == "function" && re.then(R, Y);
    } catch (me) {
      Y(me);
    } finally {
      q !== null && ae.types !== null && (q.types = ae.types), D.T = q;
    }
  }
  function he(N) {
    var q = D.T;
    if (q !== null) {
      var ae = q.types;
      ae === null ? q.types = [N] : ae.indexOf(N) === -1 && ae.push(N);
    } else de(he.bind(null, N));
  }
  var xe = {
    map: P,
    forEach: function(N, q, ae) {
      P(
        N,
        function() {
          q.apply(this, arguments);
        },
        ae
      );
    },
    count: function(N) {
      var q = 0;
      return P(N, function() {
        q++;
      }), q;
    },
    toArray: function(N) {
      return P(N, function(q) {
        return q;
      }) || [];
    },
    only: function(N) {
      if (!le(N))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return N;
    }
  };
  return Ne.Activity = y, Ne.Children = xe, Ne.Component = _, Ne.Fragment = o, Ne.Profiler = c, Ne.PureComponent = B, Ne.StrictMode = r, Ne.Suspense = g, Ne.ViewTransition = b, Ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = D, Ne.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(N) {
      return D.H.useMemoCache(N);
    }
  }, Ne.addTransitionType = he, Ne.cache = function(N) {
    return function() {
      return N.apply(null, arguments);
    };
  }, Ne.cacheSignal = function() {
    return null;
  }, Ne.cloneElement = function(N, q, ae) {
    if (N == null)
      throw Error(
        "The argument must be a React element, but you passed " + N + "."
      );
    var re = $({}, N.props), j = N.key;
    if (q != null)
      for (me in q.key !== void 0 && (j = "" + q.key), q)
        !te.call(q, me) || me === "key" || me === "__self" || me === "__source" || me === "ref" && q.ref === void 0 || (re[me] = q[me]);
    var me = arguments.length - 2;
    if (me === 1) re.children = ae;
    else if (1 < me) {
      for (var pe = Array(me), oe = 0; oe < me; oe++)
        pe[oe] = arguments[oe + 2];
      re.children = pe;
    }
    return ee(N.type, j, re);
  }, Ne.createContext = function(N) {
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
  }, Ne.createElement = function(N, q, ae) {
    var re, j = {}, me = null;
    if (q != null)
      for (re in q.key !== void 0 && (me = "" + q.key), q)
        te.call(q, re) && re !== "key" && re !== "__self" && re !== "__source" && (j[re] = q[re]);
    var pe = arguments.length - 2;
    if (pe === 1) j.children = ae;
    else if (1 < pe) {
      for (var oe = Array(pe), ve = 0; ve < pe; ve++)
        oe[ve] = arguments[ve + 2];
      j.children = oe;
    }
    if (N && N.defaultProps)
      for (re in pe = N.defaultProps, pe)
        j[re] === void 0 && (j[re] = pe[re]);
    return ee(N, me, j);
  }, Ne.createRef = function() {
    return { current: null };
  }, Ne.forwardRef = function(N) {
    return { $$typeof: m, render: N };
  }, Ne.isValidElement = le, Ne.lazy = function(N) {
    return {
      $$typeof: h,
      _payload: { _status: -1, _result: N },
      _init: fe
    };
  }, Ne.memo = function(N, q) {
    return {
      $$typeof: v,
      type: N,
      compare: q === void 0 ? null : q
    };
  }, Ne.startTransition = de, Ne.unstable_useCacheRefresh = function() {
    return D.H.useCacheRefresh();
  }, Ne.use = function(N) {
    return D.H.use(N);
  }, Ne.useActionState = function(N, q, ae) {
    return D.H.useActionState(N, q, ae);
  }, Ne.useCallback = function(N, q) {
    return D.H.useCallback(N, q);
  }, Ne.useContext = function(N) {
    return D.H.useContext(N);
  }, Ne.useDebugValue = function() {
  }, Ne.useDeferredValue = function(N, q) {
    return D.H.useDeferredValue(N, q);
  }, Ne.useEffect = function(N, q) {
    return D.H.useEffect(N, q);
  }, Ne.useEffectEvent = function(N) {
    return D.H.useEffectEvent(N);
  }, Ne.useId = function() {
    return D.H.useId();
  }, Ne.useImperativeHandle = function(N, q, ae) {
    return D.H.useImperativeHandle(N, q, ae);
  }, Ne.useInsertionEffect = function(N, q) {
    return D.H.useInsertionEffect(N, q);
  }, Ne.useLayoutEffect = function(N, q) {
    return D.H.useLayoutEffect(N, q);
  }, Ne.useMemo = function(N, q) {
    return D.H.useMemo(N, q);
  }, Ne.useOptimistic = function(N, q) {
    return D.H.useOptimistic(N, q);
  }, Ne.useReducer = function(N, q, ae) {
    return D.H.useReducer(N, q, ae);
  }, Ne.useRef = function(N) {
    return D.H.useRef(N);
  }, Ne.useState = function(N) {
    return D.H.useState(N);
  }, Ne.useSyncExternalStore = function(N, q, ae) {
    return D.H.useSyncExternalStore(
      N,
      q,
      ae
    );
  }, Ne.useTransition = function() {
    return D.H.useTransition();
  }, Ne.version = "19.3.1", Ne;
}
var mv;
function Nd() {
  return mv || (mv = 1, Vf.exports = UC()), Vf.exports;
}
var dt = Nd();
const qs = {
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
}, LC = [
  qs.default,
  qs.hd2d,
  qs.cyber,
  qs.parchment
];
function Wo(a) {
  return a === "hd2d" || a === "cyber" || a === "parchment" || a === "default" ? a : "default";
}
const BC = /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/, gv = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/, hv = /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i, HC = /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;
function Js(a) {
  return a.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function _t(a) {
  return a.trim().replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2").trim();
}
function qC(a) {
  return a.replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
}
function Io(a) {
  const i = [];
  let o = "", r = 0;
  for (let f = 0; f < a.length; f++) {
    const d = a.charAt(f);
    if (d === "(" || d === "（" || d === "[" || d === "【")
      r++, o += d;
    else if (d === ")" || d === "）" || d === "]" || d === "】")
      r = Math.max(0, r - 1), o += d;
    else if ((d === "|" || d === "｜") && r === 0) {
      const m = Js(o.trim());
      m && i.push(m), o = "";
    } else
      o += d;
  }
  const c = Js(o.trim());
  return c && i.push(c), i;
}
function pv(a, i = "") {
  const o = `${a} ${i}`;
  return /大成功|暴击|CRIT|自然20|d20\(20\)/i.test(o) ? "crit" : /大失败|FUMBLE|自然1|d20\(1\)/i.test(o) ? "fumble" : /失败|未通过|闪避|未命中|未破防|格挡|MISS|FAIL/i.test(o) ? "miss" : "hit";
}
function IC(a) {
  const i = a.trim();
  if (!i) return "day";
  const o = i.match(/(\d{1,2})\s*[:：]\s*\d{2}/), r = o ? Number(o[1]) : -1;
  return /夜|凌晨|午夜|深夜|子时|亥时|丑时/.test(i) || r >= 20 || r >= 0 && r < 5 ? "night" : /黄昏|傍晚|夕阳|日落|暮|酉时/.test(i) || r >= 17 && r < 20 ? "dusk" : "day";
}
function VC(a) {
  const i = a.replace(/\r\n?/g, `
`).split(`
`).map((T) => Js(T.trim())).filter(Boolean);
  let o = !1, r = !1, c = "", f = "", d = "", m = "", g = "", v = "", h = "", y = "";
  const b = [], S = [], k = [], E = [], $ = [], Q = () => k.length > 0 ? k[k.length - 1] ?? null : null, _ = (T = !1) => {
    const O = Q();
    if (!O || T) {
      const R = { topic: "", formula: "", result: "", effect: "" };
      return k.push(R), R;
    }
    return O;
  };
  for (const T of i)
    if (/^类型[:：]/.test(T)) {
      let O = !1, R = !1, D = "";
      for (const te of Io(T)) {
        let ee;
        if (ee = te.match(/^类型[:：]\s*(.+)$/)) {
          const se = _t(ee[1] ?? "");
          /结算/.test(se) ? (r = !0, R = !0) : /检定|探索|事件|非战/.test(se) && (o = !0, O = !0);
        } else (ee = te.match(/^回合[:：]\s*(.+)$/)) ? c = _t(ee[1] ?? "") : (ee = te.match(/^先攻[:：]\s*(.+)$/)) ? f = _t(ee[1] ?? "") : (ee = te.match(/^项目[:：]\s*(.+)$/)) && (D = _t(ee[1] ?? ""), d || (d = D));
      }
      if (O || D && !R && !r) {
        const te = Q(), ee = _(
          !!(te && (te.formula || te.result || te.effect || te.topic))
        );
        D && (ee.topic = D);
      }
    } else if (/^项目[:：]/.test(T)) {
      const O = _t(T.replace(/^项目[:：]\s*/, ""));
      if (d || (d = O), !r) {
        o = !0;
        const R = Q(), D = _(
          !!(R && (R.formula || R.result || R.effect || R.topic))
        );
        D.topic = O;
      }
    } else if (/^变动[:：]/.test(T)) {
      const O = _t(T.replace(/^变动[:：]\s*/, ""));
      O && E.push(O), !o && b.length === 0 && !c && (r = !0);
    } else if (/^规则[:：]/.test(T)) {
      const O = _t(T.replace(/^规则[:：]\s*/, ""));
      O && $.push(O);
    } else if (/^基线[:：]/.test(T)) {
      const O = _t(T.replace(/^基线[:：]\s*/, ""));
      O && (m = m ? `${m}；${O}` : O);
    } else if (/^结算[:：]/.test(T)) {
      const O = _t(T.replace(/^结算[:：]\s*/, ""));
      O && (g = g ? `${g} | ${O}` : O);
    } else if (BC.test(T)) {
      const O = /^敌方/.test(T), R = /^(?:友方|队友)/.test(T);
      let D = "", te = "", ee = "", se = "";
      for (const le of Io(T)) {
        let W;
        (W = le.match(
          /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/
        )) ? D = _t(W[1] ?? "") : (W = le.match(/^检定[:：]\s*(.+)$/)) ? te = _t(W[1] ?? "") : (W = le.match(/^结果[:：]\s*(.+)$/)) ? ee = _t(W[1] ?? "") : (W = le.match(/^伤害[:：]\s*(.+)$/)) && (se = _t(W[1] ?? ""));
      }
      (D || te || ee || se) && b.push({
        side: O ? "foe" : "ally",
        isCompanion: R,
        move: D,
        roll: te,
        result: ee,
        dmg: se,
        outcome: pv(ee, te)
      });
    } else if (gv.test(T)) {
      const O = /^敌方/.test(T) ? "foe" : "ally", R = T.replace(gv, "").trim(), D = Io(R), te = (le) => {
        const W = le.replace(/\*\*|__|`/g, "").trim();
        return !W || hv.test(W) ? !1 : /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(W) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(W);
      }, ee = [];
      for (const le of D)
        ee.length > 0 && !te(le) ? ee[ee.length - 1] = `${ee[ee.length - 1]} | ${le}` : ee.push(le);
      const se = ee.length > 1 && ee.every(te) ? ee : [R];
      for (const le of se) {
        const W = le.replace(/\*\*|__|`/g, "").trim(), ie = W.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i), ue = W.match(/\[([^\]]+)\]/), F = W.replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "").replace(/\[[^\]]+\]/g, "").split(/[|｜]+/).map((Y) => Y.replace(/\s+/g, " ").trim()).filter(Boolean), X = F.join(" · ") || (O === "foe" ? "敌方" : "主角"), fe = (F.find((Y) => !hv.test(Y)) ?? F[0] ?? "").replace(HC, "").replace(/\s+/g, " ").trim() || (O === "foe" ? "敌方" : "主角");
        S.push({
          side: O,
          name: X,
          actorName: fe,
          hp: ie ? Number(ie[1]) : null,
          maxHp: ie ? Number(ie[2]) : null,
          tag: ue != null && ue[1] ? ue[1].trim() : ""
        });
      }
    } else if (/^公式[:：]/.test(T)) {
      o = !0;
      const O = Q(), R = _(!!(O && (O.formula || O.result)));
      for (const D of Io(T)) {
        let te;
        (te = D.match(/^公式[:：]\s*(.+)$/)) ? (R.formula = _t(te[1] ?? ""), v = R.formula) : (te = D.match(/^结果[:：]\s*(.+)$/)) ? (R.result = _t(te[1] ?? ""), h = R.result) : (te = D.match(/^项目[:：]\s*(.+)$/)) && (R.topic = _t(te[1] ?? ""), d || (d = R.topic));
      }
    } else if (/^效果[:：]/.test(T)) {
      const O = _t(T.replace(/^效果[:：]\s*/, ""));
      if (y = O, o || Q()) {
        const R = _(!1);
        R.effect = R.effect ? `${R.effect}；${O}` : O;
      }
    }
  const C = k.filter((T) => T.formula || T.result || T.effect).map((T) => ({
    topic: T.topic,
    formula: T.formula,
    result: T.result,
    effect: T.effect,
    outcome: pv(T.result, T.formula)
  }));
  return {
    mode: r && !o && b.length === 0 ? "settlement" : o && b.length === 0 ? "check" : "combat",
    isCheck: o,
    isSettlement: r,
    round: c,
    init: f,
    topic: d,
    actions: b,
    statuses: S,
    checks: C,
    changes: E,
    rules: $,
    baseline: m,
    settlement: g,
    formula: v,
    result: h,
    effect: y,
    rawLines: i
  };
}
function GC(a) {
  const i = a.replace(/\r\n?/g, `
`).split(`
`).map((v) => Js(v.trim())).filter(Boolean);
  let o = "未知角色", r = "未知角色", c = "中立", f = "", d = "", m = [];
  const g = [];
  for (const v of i) {
    let h;
    if (h = v.match(/^目标[:：]\s*(.+)$/)) {
      o = (h[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const y = [...o.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)].map((k) => (k[1] ?? "").trim()).filter(Boolean), b = qC(o);
      b ? r = b : r = y.filter(
        (E) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(E)
      )[0] ?? (o.replace(/[\[【（(\]】）)]/g, "").trim() || o);
      const S = y.find((k) => /友方|敌方|敌对|中立|首领|反派|BOSS/i.test(k)) ?? (y.length > 0 ? y[y.length - 1] ?? "" : "");
      S && (c = S);
    } else (h = v.match(/^职业[:：]\s*(.+)$/)) ? f = _t(h[1] ?? "") : (h = v.match(/^面板[:：]\s*(.+)$/)) ? d = _t(h[1] ?? "") : (h = v.match(/^触发词[:：]\s*(.+)$/)) ? m = (h[1] ?? "").replace(/\*\*|__|`/g, "").split(/[,，、/|;；]+/).map((y) => y.trim()).filter(Boolean) : (h = v.match(/^([^:：]{2,8})[:：]\s*(.+)$/)) ? g.push({
      key: (h[1] ?? "").trim(),
      value: _t(h[2] ?? "")
    }) : g.push({ key: "档案", value: v });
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
function YC(a) {
  const i = a.replace(/\r?\n/g, " ").replace(/^\s*⏱\s*/, "").trim(), o = Io(i), r = o[0] ?? i, c = o[1] ?? "", f = o.slice(2);
  return {
    raw: i,
    time: r,
    location: c,
    extras: f,
    atmosphere: IC(r || i)
  };
}
function XC(a) {
  const i = a.replace(/\r\n?/g, `
`).split(`
`).map((c) => c.trim()).filter(Boolean), o = i[0] ?? "", r = o.length > 42 ? `${o.slice(0, 42)}…` : o;
  return {
    raw: a.trim(),
    lines: i,
    summary: r
  };
}
function PC(a) {
  const i = [], o = /(?:^|\n)```[^\n]*\n[\s\S]*?(?:\n```(?=\s*(?:\n|$))|$)/g;
  let r;
  for (; (r = o.exec(a)) !== null; )
    i.push({ start: r.index, end: r.index + r[0].length });
  return i;
}
function QC(a, i) {
  for (const o of i)
    if (a >= o.start && a < o.end) return !0;
  return !1;
}
function KC(a, i, o) {
  const r = a.slice(i);
  if (o === "time") {
    const f = r.search(/\r?\n/);
    return f === -1 ? a.length : i + f;
  }
  const c = r.search(/\r?\n\s*\r?\n|\r?\n<\/?[a-zA-Z][\w-]*\b/);
  return c === -1 ? a.length : i + c;
}
const Gf = /<(fight|character|time|director_notes)(?:\s[^>]*)?>/gi;
function FC(a) {
  const i = a.replace(/\r\n?/g, `
`);
  if (!i) return [];
  const o = PC(i), r = [];
  let c = 0;
  Gf.lastIndex = 0;
  let f;
  for (; (f = Gf.exec(i)) !== null; ) {
    const m = f.index;
    if (m < c || QC(m, o))
      continue;
    const g = (f[1] ?? "").toLowerCase();
    if (g !== "fight" && g !== "character" && g !== "time" && g !== "director_notes")
      continue;
    const v = g, h = m + f[0].length, y = new RegExp(`</${v}\\s*>`, "gi"), b = new RegExp(`<${v}(?:\\s[^>]*)?>`, "gi");
    y.lastIndex = h, b.lastIndex = h;
    const S = y.exec(i), k = b.exec(i);
    let E, $, Q = !1;
    if (S && (!k || S.index < k.index))
      E = i.slice(h, S.index).trim(), $ = S.index + S[0].length;
    else {
      const C = KC(i, h, v);
      E = i.slice(h, C).trim(), $ = C, Q = !0;
    }
    const _ = i.slice(c, m);
    _.trim().length > 0 && r.push({ kind: "markdown", text: _ }), v === "fight" ? r.push({
      kind: "fight",
      raw: E,
      parsed: VC(E),
      unclosed: Q
    }) : v === "character" ? r.push({
      kind: "character",
      raw: E,
      parsed: GC(E),
      unclosed: Q
    }) : v === "time" ? r.push({
      kind: "time",
      raw: E,
      parsed: YC(E),
      unclosed: Q
    }) : r.push({
      kind: "director_notes",
      raw: E,
      parsed: XC(E),
      unclosed: Q
    }), c = $, Gf.lastIndex = c;
  }
  const d = i.slice(c);
  return d.trim().length > 0 && r.push({ kind: "markdown", text: d }), r;
}
function ZC(a, i) {
  return !Number.isFinite(a) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(a / i * 100)));
}
function vv(a) {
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
function JC(a) {
  switch (a) {
    case "night":
      return "🌙";
    case "dusk":
      return "🌇";
    case "day":
      return "☀";
  }
}
function WC(a) {
  const [i, o] = dt.useState(!a.defaultFolded), r = a.data, c = r.mode === "settlement" ? `结算 · ${r.topic || "重要变动"}` : r.mode === "check" ? `检定 · ${r.topic || "技能判定"}` : `战斗 · ${r.round || "交锋"}`;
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
            r.changes.map((v, h) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 变动" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v })
            ] }, `ch-${h}`)),
            r.rules.map((v, h) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v })
            ] }, `rl-${h}`)),
            r.effect ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: r.effect }) }) : null,
            r.settlement ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: r.settlement })
            ] }) : null
          ] }) : r.mode === "check" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            g.map((v, h) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-check-group", children: [
              v.formula || v.result ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row-top", children: [
                  /* @__PURE__ */ A.jsx("span", { children: v.topic || (g.length > 1 ? `检定 #${h + 1}` : r.topic || "检定算式") }),
                  /* @__PURE__ */ A.jsx("span", { className: vv(v.outcome), children: v.result || "结算" })
                ] }),
                v.formula ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v.formula }) : null
              ] }) : null,
              v.effect ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v.effect }) }) : null
            ] }, `ck-${h}`)),
            r.rules.map((v, h) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v })
            ] }, `crl-${h}`))
          ] }) : /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            r.actions.map((v, h) => /* @__PURE__ */ A.jsxs(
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
                        className: v.side === "foe" ? "mvu-tag-pill mvu-tag-pill-crimson" : vv(v.outcome),
                        children: `${v.result}${v.dmg ? ` ${v.dmg}` : ""}`.trim()
                      }
                    ) : null
                  ] }),
                  v.roll ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v.roll }) : null
                ]
              },
              `act-${h}`
            )),
            r.statuses.map((v, h) => {
              const y = v.hp !== null && v.maxHp !== null ? ZC(v.hp, v.maxHp) : 100, b = v.side === "foe" || y <= 30 ? "mvu-tag-fill mvu-tag-fill-foe" : y <= 60 ? "mvu-tag-fill mvu-tag-fill-mid" : "mvu-tag-fill", S = `${v.hp !== null && v.maxHp !== null ? `HP ${v.hp}/${v.maxHp}` : ""}${v.tag ? ` [${v.tag}]` : ""}`.trim() || "状态";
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
                `st-${h}`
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
          !m && r.rawLines.length > 0 ? r.rawLines.map((v, h) => /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: v }) }, `raw-${h}`)) : null
        ] })
      ] })
    }
  );
}
function e_(a) {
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
function t_(a) {
  const i = a.data;
  return /* @__PURE__ */ A.jsxs(
    "div",
    {
      className: `mvu-time-slate mvu-time-atmo-${i.atmosphere}`,
      "data-mvu-card": "time",
      "data-mvu-atmo": i.atmosphere,
      children: [
        /* @__PURE__ */ A.jsx("span", { className: "mvu-time-icon", "aria-hidden": "true", children: JC(i.atmosphere) }),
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
function n_(a) {
  const [i, o] = dt.useState(!!a.defaultExpanded), r = a.data;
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
            !i && r.summary ? /* @__PURE__ */ A.jsx("span", { className: "mvu-director-preview", children: r.summary }) : null
          ] }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-pill", children: i ? "收起 ▴" : "展开 ▾" })
        ]
      }
    ),
    i ? /* @__PURE__ */ A.jsx("div", { className: "mvu-director-body", "data-mvu-director-body": "true", children: r.lines.length === 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: "（空手记）" }) : r.lines.map((c, f) => /* @__PURE__ */ A.jsx("p", { className: "mvu-director-line", children: c }, `dn-${f}`)) }) : null
  ] });
}
function a_(a, i) {
  return !Number.isFinite(a) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(a / i * 100)));
}
function l_(a) {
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
function i_(a, i) {
  return a === "danger" ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : a === "warning" ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : a === "primary" ? "mvu-dpanel-fill mvu-dpanel-fill-primary" : i <= 25 ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : i <= 55 ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : "mvu-dpanel-fill";
}
function yv(a) {
  const i = a.pendingConfirmKey === a.actionKey, o = l_(a.action.tone), r = a.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", c = () => {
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
        className: `${r}${o ? ` ${o}` : ""}`,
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
function o_(a) {
  const [i, o] = dt.useState(null), [r, c] = dt.useState(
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
    const h = `${g}-w-${v}`;
    switch (m.kind) {
      case "stat_bar": {
        const y = a_(m.value, m.max), b = m.unit ? ` ${m.unit}` : "";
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
              className: i_(m.tone, y),
              style: { width: `${y}%` }
            }
          ) })
        ] }, h);
      }
      case "key_value":
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-kv", "data-mvu-widget": "key_value", children: [
          /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-value", children: m.value })
        ] }, h);
      case "tag_list":
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-tags", "data-mvu-widget": "tag_list", children: [
          m.label ? /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-label", children: m.label }) : null,
          /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-tag-row", children: m.tags.length === 0 ? /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-meta", children: "（无）" }) : m.tags.map((y, b) => /* @__PURE__ */ A.jsx("span", { className: "mvu-chip", children: y }, `${h}-t-${b}`)) })
        ] }, h);
      case "text":
        return /* @__PURE__ */ A.jsx("p", { className: "mvu-dpanel-text", "data-mvu-widget": "text", children: m.content }, h);
      case "action_row":
        return /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-actions", "data-mvu-widget": "action_row", children: m.actions.map((y, b) => /* @__PURE__ */ A.jsx(
          yv,
          {
            pluginId: a.spec.pluginId,
            action: y,
            actionKey: `${h}-a-${b}`,
            pendingConfirmKey: i,
            onRequestConfirm: o,
            onExecute: f
          },
          `${h}-a-${b}`
        )) }, h);
      case "item_list":
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-list", "data-mvu-widget": "item_list", children: [
          m.title ? /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-label", children: m.title }) : null,
          m.items.length === 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-meta", children: "（暂无条目）" }) : m.items.map((y) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-list-item", children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-list-info", children: [
              /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-item-name", children: y.label }),
              y.detail ? /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-item-detail", children: y.detail }) : null
            ] }),
            y.action ? /* @__PURE__ */ A.jsx(
              yv,
              {
                pluginId: a.spec.pluginId,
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
        return /* @__PURE__ */ A.jsx("hr", { className: "mvu-dpanel-divider", "data-mvu-widget": "divider" }, h);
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
        r ? /* @__PURE__ */ A.jsx(
          "div",
          {
            className: `mvu-dpanel-feedback ${r.ok ? "mvu-pill-positive" : "mvu-pill-critical"}`,
            "data-mvu-panel-feedback": "true",
            children: r.text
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
function r_(a) {
  return [...a].sort(
    (i, o) => (i.order ?? 100) - (o.order ?? 100) || i.panelId.localeCompare(o.panelId)
  );
}
function s_(a) {
  const i = r_(a.panels);
  return i.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: a.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-stack", children: i.map((o) => /* @__PURE__ */ A.jsx(
    o_,
    {
      spec: o,
      ...a.onDispatchAction ? { onDispatchAction: a.onDispatchAction } : {}
    },
    `${o.pluginId}:${o.panelId}`
  )) });
}
function u_(a = []) {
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
function c_(a) {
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
function wy(a) {
  const i = dt.useRef(null), [o, r] = dt.useState(null);
  return dt.useEffect(() => {
    const c = i.current;
    if (!c) return;
    r(null);
    const f = a.renderer.socketVersion ?? 1;
    if (f !== 1) {
      r(`不支持的视图插座版本: v${String(f)}`);
      return;
    }
    let d;
    try {
      d = a.renderer.mount(c, a.bridge);
    } catch (m) {
      r(m instanceof Error ? m.message : "自定义视图挂载失败");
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
function f_(a) {
  var f;
  const [i, o] = dt.useState(!1), r = a.stagedDraft;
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
        i ? /* @__PURE__ */ A.jsx("ul", { className: "mvu-staged-list", "data-mvu-staged-list": "true", children: r.pendingFacts.map((d) => /* @__PURE__ */ A.jsxs("li", { className: "mvu-staged-item", children: [
          /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: d.pluginId }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-staged-item-text", children: d.summary })
        ] }, d.factId)) }) : null
      ]
    }
  );
}
function d_(a) {
  const i = a.cues ?? [], o = a.summary.split("|").map((r) => r.trim()).filter((r) => r.length > 0);
  return /* @__PURE__ */ A.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ A.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ A.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      a.budgetWarning ? /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      a.walNotice ? /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: a.walNotice }) : null
    ] }),
    /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-chips", children: o.length > 0 ? o.map((r, c) => /* @__PURE__ */ A.jsx("span", { className: "mvu-chip", children: r }, `chip-${c}`)) : /* @__PURE__ */ A.jsx("span", { className: "mvu-chip", children: a.summary || "等待状态同步…" }) }),
    i.length > 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: i.slice(0, 4).map((r, c) => /* @__PURE__ */ A.jsx("span", { className: `mvu-pill mvu-pill-${r.tone}`, children: r.tags && r.tags.length > 0 ? r.tags.join("/") : r.type }, `cue-${c}`)) }) : null
  ] });
}
function m_(a) {
  switch (a) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}
function g_(a) {
  switch (a) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function h_(a) {
  var B, T, O, R;
  const i = (((B = a.declarativePanels) == null ? void 0 : B.length) ?? 0) > 0, o = (((T = a.modules) == null ? void 0 : T.length) ?? 0) > 0 || (((O = a.realms) == null ? void 0 : O.length) ?? 0) > 0, r = (a.drawerCustomViews ?? []).filter((D) => D.slot === "drawer_tab"), c = r.length > 0, f = a.initialTab ?? (i ? "panels" : o ? "modules" : "diagnostics"), [d, m] = dt.useState(f), [g, v] = dt.useState(((R = r[0]) == null ? void 0 : R.id) ?? null), [h, y] = dt.useState("");
  if (!a.open) return null;
  const b = Object.entries(a.pluginSummaries ?? {}), S = a.circuitStates ?? [], k = a.diagnostics ?? [], E = a.modules ?? [], $ = a.realms ?? [], Q = r.find((D) => D.id === g) ?? r[0] ?? null, _ = () => {
    const D = h.trim();
    !D || !a.onCreateRealm || (a.onCreateRealm(D), y(""));
  }, C = /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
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
          s_,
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
          E.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : E.map((D) => /* @__PURE__ */ A.jsxs(
            "div",
            {
              className: "mvu-drawer-item",
              "data-mvu-module-item": D.pluginId,
              children: [
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-titles", children: [
                    /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-item-title", children: D.displayName || D.pluginId }),
                    /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-meta", children: D.pluginId })
                  ] }),
                  /* @__PURE__ */ A.jsxs("label", { className: "mvu-switch-label", children: [
                    /* @__PURE__ */ A.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: D.enabled,
                        disabled: !D.toggleable || !a.onToggleModule,
                        "data-mvu-module-toggle": D.pluginId,
                        onChange: (te) => {
                          var ee;
                          return (ee = a.onToggleModule) == null ? void 0 : ee.call(a, D.pluginId, te.target.checked);
                        }
                      }
                    ),
                    /* @__PURE__ */ A.jsxs("span", { children: [
                      D.enabled ? "已开启" : "已休眠",
                      D.toggleable ? "" : " · 锁定"
                    ] })
                  ] })
                ] }),
                D.description ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: D.description }) : null,
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-stage-chips", children: [
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: m_(D.scope) }),
                  /* @__PURE__ */ A.jsx(
                    "span",
                    {
                      className: `mvu-pill ${D.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                      children: D.criticality === "critical" ? "核心" : "可选"
                    }
                  ),
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-positive", children: g_(D.extractionMode) })
                ] })
              ]
            },
            D.pluginId
          ))
        ] }),
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
          $.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-realm-list", children: $.map((D) => {
            const te = D.realmId === a.activeRealmId;
            return /* @__PURE__ */ A.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-realm-btn${te ? " mvu-btn-primary" : ""}`,
                "data-mvu-realm-select": D.realmId,
                onClick: () => {
                  var ee;
                  return (ee = a.onSwitchRealm) == null ? void 0 : ee.call(a, D.realmId);
                },
                children: [
                  /* @__PURE__ */ A.jsx("span", { children: D.name }),
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill", children: D.kind === "hub" ? "主世界" : "副本" })
                ]
              },
              D.realmId
            );
          }) }),
          a.onCreateRealm ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-realm-create", children: [
            /* @__PURE__ */ A.jsx(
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
            /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-realm-create": "true",
                disabled: !h.trim(),
                onClick: _,
                children: "创建"
              }
            )
          ] }) : null
        ] }),
        a.onThemeChange ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
          /* @__PURE__ */ A.jsx("div", { className: "mvu-theme-grid", children: LC.map((D) => {
            const te = (a.theme ?? "default") === D.id;
            return /* @__PURE__ */ A.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-theme-btn${te ? " mvu-btn-primary" : ""}`,
                "data-mvu-theme-pick": D.id,
                onClick: () => {
                  var ee;
                  return (ee = a.onThemeChange) == null ? void 0 : ee.call(a, D.id);
                },
                children: [
                  /* @__PURE__ */ A.jsx(
                    "span",
                    {
                      className: "mvu-theme-swatch",
                      style: { background: D.palette.accent, borderColor: D.palette.gold }
                    }
                  ),
                  /* @__PURE__ */ A.jsx("span", { children: D.name })
                ]
              },
              D.id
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
              onChange: (D) => {
                var te;
                return (te = a.onSelectSubApiProfile) == null ? void 0 : te.call(a, D.target.value);
              },
              children: [
                /* @__PURE__ */ A.jsx("option", { value: "", children: "自动降级（酒馆默认静默通道）" }),
                (a.subApiProfiles ?? []).map((D) => /* @__PURE__ */ A.jsx("option", { value: D.id, children: D.label }, D.id))
              ]
            }
          ),
          /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-body", children: "推荐选择独立的 ConnectionManager Profile 以避免主对话上下文污染。" })
        ] }) : null
      ] }) : null,
      d === "views" && c ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "views", children: [
        /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-chips", children: r.map((D) => /* @__PURE__ */ A.jsx(
          "button",
          {
            type: "button",
            className: `mvu-btn mvu-touch-btn mvu-btn-compact${(Q == null ? void 0 : Q.id) === D.id ? " mvu-btn-primary" : ""}`,
            "data-mvu-cview-pick": D.id,
            onClick: () => v(D.id),
            children: D.title
          },
          D.id
        )) }),
        Q && a.createCustomViewBridge ? /* @__PURE__ */ A.jsx(
          wy,
          {
            renderer: Q,
            bridge: a.createCustomViewBridge(Q)
          }
        ) : /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
      ] }) : null,
      d === "diagnostics" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
          b.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : b.map(([D, te]) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-title", children: D }),
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: te })
          ] }, D))
        ] }),
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
          S.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : S.map((D) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": D.pluginId, children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-item-title", children: D.pluginId }),
              /* @__PURE__ */ A.jsxs(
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
            D.lastError ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: D.lastError }) : null,
            D.status === "circuit_open" && a.onResetCircuit ? /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                onClick: () => {
                  var te;
                  return (te = a.onResetCircuit) == null ? void 0 : te.call(a, D.pluginId);
                },
                children: "恢复插件"
              }
            ) : null
          ] }, D.pluginId))
        ] }),
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
            /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
            k.length > 0 && a.onClearDiagnostics ? /* @__PURE__ */ A.jsx(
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
          k.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : k.slice().reverse().map((D) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-critical", children: D.failureKind }),
              /* @__PURE__ */ A.jsxs("span", { className: "mvu-drawer-meta", children: [
                "尝试 ",
                D.attempts,
                " 次 · ",
                D.elapsedMs,
                "ms"
              ] })
            ] }),
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: D.reason }),
            D.rawReplyPreview ? /* @__PURE__ */ A.jsx("pre", { className: "mvu-diag-pre", children: D.rawReplyPreview }) : null
          ] }, D.id))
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
                onChange: (D) => a.onToggleExternalKeyboardEnterSend(D.target.checked)
              }
            ),
            /* @__PURE__ */ A.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
          ] })
        ] })
      ] }) : null
    ] })
  ] });
  return a.inline ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer mvu-drawer-inline", "data-mvu-drawer": "true", "aria-label": "MVU 集合控制台", children: C }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: a.onClose, children: /* @__PURE__ */ A.jsx(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (D) => D.stopPropagation(),
      children: C
    }
  ) });
}
const p_ = "mvu_core_studio_wal", al = "chat_entries", v_ = "mvu_core_studio_wal_v1";
function y_(a) {
  return Array.isArray(a);
}
function Yf(a) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const i = globalThis.localStorage.getItem(a);
    if (!i) return [];
    const o = JSON.parse(i);
    return y_(o) ? o : [];
  } catch {
    return [];
  }
}
function bv(a, i) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(a, JSON.stringify(i)), !0);
  } catch {
    return !1;
  }
}
function b_(a) {
  return new Promise((i, o) => {
    if (typeof globalThis.indexedDB > "u") {
      o(new Error("IndexedDB unavailable"));
      return;
    }
    const r = globalThis.indexedDB.open(a, 1);
    r.onupgradeneeded = () => {
      const c = r.result;
      c.objectStoreNames.contains(al) || c.createObjectStore(al, { keyPath: "chatId" });
    }, r.onsuccess = () => i(r.result), r.onerror = () => o(r.error ?? new Error("IndexedDB open failed"));
  });
}
function xv(a, i) {
  return new Promise((o, r) => {
    const d = a.transaction(al, "readonly").objectStore(al).get(i);
    d.onsuccess = () => {
      const m = d.result;
      o(m && Array.isArray(m.entries) ? m.entries : []);
    }, d.onerror = () => r(d.error ?? new Error("IndexedDB get failed"));
  });
}
function x_(a, i) {
  return new Promise((o, r) => {
    const d = a.transaction(al, "readwrite").objectStore(al).put(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB put failed"));
  });
}
function S_(a, i) {
  return new Promise((o, r) => {
    const d = a.transaction(al, "readwrite").objectStore(al).delete(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB delete failed"));
  });
}
function E_(a = {}) {
  const i = a.dbName ?? p_, o = a.localStorageKey ?? v_, r = a.maxPerChat ?? ud, c = Math.min(
    Wf,
    a.globalLruCap ?? Wf
  );
  let f = !a.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function v() {
    if (f !== "indexeddb") return null;
    d || (d = b_(i).then((E) => (m = E, E)));
    try {
      return await d;
    } catch {
      return f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, null;
    }
  }
  async function h(E) {
    const $ = await v();
    if ($)
      try {
        const _ = await xv($, E.chatId), C = ed(_, E, r);
        await x_($, { chatId: E.chatId, entries: C });
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const _ = Yf(o), C = u1(_, E, c);
      if (bv(o, C)) return;
      f = "memory";
    }
    const Q = g.get(E.chatId) ?? [];
    g.set(E.chatId, ed(Q, E, r));
  }
  async function y(E) {
    const $ = await v();
    if ($)
      try {
        return await xv($, E);
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return f === "localstorage" ? Yf(o).filter((Q) => Q.chatId === E) : g.get(E) ?? [];
  }
  async function b(E) {
    const $ = await v();
    if ($)
      try {
        await S_($, E);
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const Q = Yf(o).filter((_) => _.chatId !== E);
      bv(o, Q);
      return;
    }
    g.delete(E);
  }
  async function S(E, $) {
    const Q = await y(E), _ = d1(Q, E, $);
    return Q.length > 0 && _.discards.length === Q.length && await b(E), _;
  }
  function k() {
    m && (m.close(), m = null), d = null, g.clear();
  }
  return {
    getBackend: () => f,
    append: h,
    listForChat: y,
    clearChat: b,
    recoverForChat: S,
    dispose: k
  };
}
var Xf = { exports: {} }, Ho = {}, Pf = { exports: {} }, Qf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sv;
function C_() {
  return Sv || (Sv = 1, (function(a) {
    function i(F, X) {
      var P = F.length;
      F.push(X);
      e: for (; 0 < P; ) {
        var fe = P - 1 >>> 1, Y = F[fe];
        if (0 < c(Y, X))
          F[fe] = X, F[P] = Y, P = fe;
        else break e;
      }
    }
    function o(F) {
      return F.length === 0 ? null : F[0];
    }
    function r(F) {
      if (F.length === 0) return null;
      var X = F[0], P = F.pop();
      if (P !== X) {
        F[0] = P;
        e: for (var fe = 0, Y = F.length, de = Y >>> 1; fe < de; ) {
          var he = 2 * (fe + 1) - 1, xe = F[he], N = he + 1, q = F[N];
          if (0 > c(xe, P))
            N < Y && 0 > c(q, xe) ? (F[fe] = q, F[N] = P, fe = N) : (F[fe] = xe, F[he] = P, fe = he);
          else if (N < Y && 0 > c(q, P))
            F[fe] = q, F[N] = P, fe = N;
          else break e;
        }
      }
      return X;
    }
    function c(F, X) {
      var P = F.sortIndex - X.sortIndex;
      return P !== 0 ? P : F.id - X.id;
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
    var g = [], v = [], h = 1, y = null, b = 3, S = !1, k = !1, E = !1, $ = !1, Q = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, C = typeof setImmediate < "u" ? setImmediate : null;
    function B(F) {
      for (var X = o(v); X !== null; ) {
        if (X.callback === null) r(v);
        else if (X.startTime <= F)
          r(v), X.sortIndex = X.expirationTime, i(g, X);
        else break;
        X = o(v);
      }
    }
    function T(F) {
      if (E = !1, B(F), !k)
        if (o(g) !== null)
          k = !0, O || (O = !0, le());
        else {
          var X = o(v);
          X !== null && ue(T, X.startTime - F);
        }
    }
    var O = !1, R = -1, D = 5, te = -1;
    function ee() {
      return $ ? !0 : !(a.unstable_now() - te < D);
    }
    function se() {
      if ($ = !1, O) {
        var F = a.unstable_now();
        te = F;
        var X = !0;
        try {
          e: {
            k = !1, E && (E = !1, _(R), R = -1), S = !0;
            var P = b;
            try {
              t: {
                for (B(F), y = o(g); y !== null && !(y.expirationTime > F && ee()); ) {
                  var fe = y.callback;
                  if (typeof fe == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var Y = fe(
                      y.expirationTime <= F
                    );
                    if (F = a.unstable_now(), typeof Y == "function") {
                      y.callback = Y, B(F), X = !0;
                      break t;
                    }
                    y === o(g) && r(g), B(F);
                  } else r(g);
                  y = o(g);
                }
                if (y !== null) X = !0;
                else {
                  var de = o(v);
                  de !== null && ue(
                    T,
                    de.startTime - F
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
          X ? le() : O = !1;
        }
      }
    }
    var le;
    if (typeof C == "function")
      le = function() {
        C(se);
      };
    else if (typeof MessageChannel < "u") {
      var W = new MessageChannel(), ie = W.port2;
      W.port1.onmessage = se, le = function() {
        ie.postMessage(null);
      };
    } else
      le = function() {
        Q(se, 0);
      };
    function ue(F, X) {
      R = Q(function() {
        F(a.unstable_now());
      }, X);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, a.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : D = 0 < F ? Math.floor(1e3 / F) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, a.unstable_next = function(F) {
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
        return F();
      } finally {
        b = P;
      }
    }, a.unstable_requestPaint = function() {
      $ = !0;
    }, a.unstable_runWithPriority = function(F, X) {
      switch (F) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          F = 3;
      }
      var P = b;
      b = F;
      try {
        return X();
      } finally {
        b = P;
      }
    }, a.unstable_scheduleCallback = function(F, X, P) {
      var fe = a.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? fe + P : fe) : P = fe, F) {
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
      return Y = P + Y, F = {
        id: h++,
        callback: X,
        priorityLevel: F,
        startTime: P,
        expirationTime: Y,
        sortIndex: -1
      }, P > fe ? (F.sortIndex = P, i(v, F), o(g) === null && F === o(v) && (E ? (_(R), R = -1) : E = !0, ue(T, P - fe))) : (F.sortIndex = Y, i(g, F), k || S || (k = !0, O || (O = !0, le()))), F;
    }, a.unstable_shouldYield = ee, a.unstable_wrapCallback = function(F) {
      var X = b;
      return function() {
        var P = b;
        b = X;
        try {
          return F.apply(this, arguments);
        } finally {
          b = P;
        }
      };
    };
  })(Qf)), Qf;
}
var Ev;
function __() {
  return Ev || (Ev = 1, Pf.exports = C_()), Pf.exports;
}
var Kf = { exports: {} }, Bt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cv;
function A_() {
  if (Cv) return Bt;
  Cv = 1;
  var a = Nd();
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
  function v(h, y) {
    if (h === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return Bt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Bt.browser = function(h) {
    return { $$typeof: f, _reason: h };
  }, Bt.createPortal = function(h, y) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return m(h, y, null, b);
  }, Bt.flushSync = function(h) {
    var y = g.T, b = r.p;
    try {
      if (g.T = null, r.p = 2, h) return h();
    } finally {
      g.T = y, r.p = b, r.d.f();
    }
  }, Bt.preconnect = function(h, y) {
    typeof h == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, r.d.C(h, y));
  }, Bt.prefetchDNS = function(h) {
    typeof h == "string" && r.d.D(h);
  }, Bt.preinit = function(h, y) {
    if (typeof h == "string" && y && typeof y.as == "string") {
      var b = y.as, S = v(b, y.crossOrigin), k = typeof y.integrity == "string" ? y.integrity : void 0, E = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      b === "style" ? r.d.S(
        h,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: S,
          integrity: k,
          fetchPriority: E
        }
      ) : b === "script" && r.d.X(h, {
        crossOrigin: S,
        integrity: k,
        fetchPriority: E,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Bt.preinitModule = function(h, y) {
    if (typeof h == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var b = v(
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
  }, Bt.preload = function(h, y) {
    if (typeof h == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var b = y.as, S = v(b, y.crossOrigin);
      r.d.L(h, b, {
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
  }, Bt.preloadModule = function(h, y) {
    if (typeof h == "string")
      if (y) {
        var b = v(y.as, y.crossOrigin);
        r.d.m(h, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: b,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else r.d.m(h);
  }, Bt.requestFormReset = function(h) {
    r.d.r(h);
  }, Bt.unstable_batchedUpdates = function(h, y) {
    return h(y);
  }, Bt.useFormState = function(h, y, b) {
    return g.H.useFormState(h, y, b);
  }, Bt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Bt.version = "19.3.1", Bt;
}
var _v;
function T_() {
  if (_v) return Kf.exports;
  _v = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), Kf.exports = A_(), Kf.exports;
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
var Av;
function N_() {
  if (Av) return Ho;
  Av = 1;
  var a = __(), i = Nd(), o = T_();
  function r(e) {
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
      throw Error(r(188));
  }
  function v(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var n = e, l = t; ; ) {
      var s = n.return;
      if (s === null) break;
      var u = s.alternate;
      if (u === null) {
        if (l = s.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (s.child === u.child) {
        for (u = s.child; u; ) {
          if (u === n) return g(s), e;
          if (u === l) return g(s), t;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== l.return) n = s, l = u;
      else {
        for (var p = !1, x = s.child; x; ) {
          if (x === n) {
            p = !0, n = s, l = u;
            break;
          }
          if (x === l) {
            p = !0, l = s, n = u;
            break;
          }
          x = x.sibling;
        }
        if (!p) {
          for (x = u.child; x; ) {
            if (x === n) {
              p = !0, n = u, l = s;
              break;
            }
            if (x === l) {
              p = !0, l = u, n = s;
              break;
            }
            x = x.sibling;
          }
          if (!p) throw Error(r(189));
        }
      }
      if (n.alternate !== l) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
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
  function y(e, t, n, l, s, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, l, s, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        t,
        n,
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
  function k(e) {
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
        throw Error(r(559));
    }
  }
  var Q = null, _ = null;
  function C(e, t, n) {
    return e === n ? !0 : e === t ? (Q = e, !0) : !1;
  }
  function B(e, t, n) {
    return e === n ? (_ = e, !1) : e === t ? (_ !== null && (Q = e), !0) : !1;
  }
  function T(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function O(e, t, n) {
    for (var l = 0, s = e; s; s = n(s)) l++;
    s = 0;
    for (var u = t; u; u = n(u)) s++;
    for (; 0 < l - s; ) e = n(e), l--;
    for (; 0 < s - l; ) t = n(t), s--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var R = Object.assign, D = Symbol.for("react.element"), te = Symbol.for("react.transitional.element"), ee = Symbol.for("react.portal"), se = Symbol.for("react.fragment"), le = Symbol.for("react.strict_mode"), W = Symbol.for("react.profiler"), ie = Symbol.for("react.consumer"), ue = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), X = Symbol.for("react.suspense"), P = Symbol.for("react.suspense_list"), fe = Symbol.for("react.memo"), Y = Symbol.for("react.lazy"), de = Symbol.for("react.activity"), he = Symbol.for("react.legacy_hidden"), xe = Symbol.for("react.memo_cache_sentinel"), N = Symbol.for("react.view_transition"), q = Symbol.for("react.recoverable"), ae = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = ae && e[ae] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var j = Symbol.for("react.client.reference");
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === j ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case se:
        return "Fragment";
      case W:
        return "Profiler";
      case le:
        return "StrictMode";
      case X:
        return "Suspense";
      case P:
        return "SuspenseList";
      case de:
        return "Activity";
      case N:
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
        case F:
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
  }, ut = [], bt = -1;
  function it(e) {
    return { current: e };
  }
  function Pe(e) {
    0 > bt || (e.current = ut[bt], ut[bt] = null, bt--);
  }
  function Me(e, t) {
    bt++, ut[bt] = e.current, e.current = t;
  }
  var Nt = it(null), Te = it(null), ht = it(null), Gt = it(null);
  function Xn(e, t) {
    switch (Me(ht, t), Me(Te, e), Me(Nt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Zh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Zh(t), e = Jh(t, e);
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
    Pe(Nt), Me(Nt, e);
  }
  function Sn() {
    Pe(Nt), Pe(Te), Pe(ht);
  }
  function nn(e) {
    var t = e.memoizedState;
    t !== null && (_i._currentValue = t.memoizedState, Me(Gt, e)), t = Nt.current;
    var n = Jh(t, e.type);
    t !== n && (Me(Te, e), Me(Nt, n));
  }
  function _e(e) {
    Te.current === e && (Pe(Nt), Pe(Te)), Gt.current === e && (Pe(Gt), _i._currentValue = Ae);
  }
  var He, ot;
  function Yt(e) {
    if (He === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        He = t && t[1] || "", ot = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + He + e + ot;
  }
  var Rn = !1;
  function oa(e, t) {
    if (!e || Rn) return "";
    Rn = !0;
    var n = Error.prepareStackTrace;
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
                } catch (ce) {
                  var z = ce;
                }
                Reflect.construct(e, [], J);
              } else {
                try {
                  J.call();
                } catch (ce) {
                  z = ce;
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
              } catch (ce) {
                z = ce;
              }
              (J = e()) && typeof J.catch == "function" && J.catch(function() {
              });
            }
          } catch (ce) {
            if (ce && z && typeof ce.stack == "string")
              return [ce.stack, z.stack];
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
        var M = p.split(`
`), L = x.split(`
`);
        for (s = l = 0; l < M.length && !M[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; s < L.length && !L[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (l === M.length || s === L.length)
          for (l = M.length - 1, s = L.length - 1; 1 <= l && 0 <= s && M[l] !== L[s]; )
            s--;
        for (; 1 <= l && 0 <= s; l--, s--)
          if (M[l] !== L[s]) {
            if (l !== 1 || s !== 1)
              do
                if (l--, s--, 0 > s || M[l] !== L[s]) {
                  var G = `
` + M[l].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= l && 0 <= s);
            break;
          }
      }
    } finally {
      Rn = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Yt(n) : "";
  }
  function nr(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Yt(e.type);
      case 16:
        return Yt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Yt("Suspense Fallback") : Yt("Suspense");
      case 19:
        return Yt("SuspenseList");
      case 0:
      case 15:
        return oa(e.type, !1);
      case 11:
        return oa(e.type.render, !1);
      case 1:
        return oa(e.type, !0);
      case 31:
        return Yt("Activity");
      case 30:
        return Yt("ViewTransition");
      default:
        return "";
    }
  }
  function Li(e) {
    try {
      var t = "", n = null;
      do
        t += nr(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var zl = Object.prototype.hasOwnProperty, $l = a.unstable_scheduleCallback, Ul = a.unstable_cancelCallback, ar = a.unstable_shouldYield, lr = a.unstable_requestPaint, Xt = a.unstable_now, Bi = a.unstable_getCurrentPriorityLevel, ir = a.unstable_ImmediatePriority, or = a.unstable_UserBlockingPriority, jn = a.unstable_NormalPriority, rr = a.unstable_LowPriority, Hi = a.unstable_IdlePriority, sr = a.log, ur = a.unstable_setDisableYieldValue, Na = null, Pt = null;
  function pt(e) {
    if (typeof sr == "function" && ur(e), Pt && typeof Pt.setStrictMode == "function")
      try {
        Pt.setStrictMode(Na, e);
      } catch {
      }
  }
  var Rt = Math.clz32 ? Math.clz32 : cr, Md = Math.log, kd = Math.LN2;
  function cr(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Md(e) / kd | 0) | 0;
  }
  var I = 256, K = 262144, ne = 4194304;
  function ye(e) {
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
  function Oe(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var s = 0, u = e.suspendedLanes, p = e.pingedLanes;
    e = e.warmLanes;
    var x = l & 134217727;
    return x !== 0 ? (l = x & ~u, l !== 0 ? s = ye(l) : (p &= x, p !== 0 ? s = ye(p) : n || (n = x & ~e, n !== 0 && (s = ye(n))))) : (x = l & ~u, x !== 0 ? s = ye(x) : p !== 0 ? s = ye(p) : n || (n = l & ~e, n !== 0 && (s = ye(n)))), s === 0 ? 0 : t !== 0 && t !== s && (t & u) === 0 && (u = s & -s, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : s;
  }
  function $e(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Re(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var l = 31 - Rt(n), s = 1 << l;
        t |= e[l], n &= ~s;
      }
    return t;
  }
  function Be(e, t) {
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
  function rt() {
    var e = ne;
    return ne <<= 1, (ne & 62914560) === 0 && (ne = 4194304), e;
  }
  function Kt(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ie(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ct(e, t, n, l, s, u) {
    var p = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var x = e.entanglements, M = e.expirationTimes, L = e.hiddenUpdates;
    for (n = p & ~n; 0 < n; ) {
      var G = 31 - Rt(n), J = 1 << G;
      x[G] = 0, M[G] = -1;
      var z = L[G];
      if (z !== null)
        for (L[G] = null, G = 0; G < z.length; G++) {
          var V = z[G];
          V !== null && (V.lane &= -536870913);
        }
      n &= ~J;
    }
    l !== 0 && Ll(e, l, 0), u !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(p & ~t));
  }
  function Ll(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Rt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function fr(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - Rt(n), s = 1 << l;
      s & t | e[l] & t && (e[l] |= t), n &= ~s;
    }
  }
  function qi(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : zn(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function zn(e) {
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
  function an(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ll() {
    var e = ve.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : zp(e.type));
  }
  function Ii(e, t) {
    var n = ve.p;
    try {
      return ve.p = e, t();
    } finally {
      ve.p = n;
    }
  }
  var En = Math.random().toString(36).slice(2), At = "__reactFiber$" + En, tt = "__reactProps$" + En, Cn = "__reactContainer$" + En, Dd = "__reactEvents$" + En, Uy = "__reactListeners$" + En, Ly = "__reactHandles$" + En, Od = "__reactResources$" + En, Vi = "__reactMarker$" + En, dr = "__reactLoad$" + En;
  function mr(e) {
    delete e[At], delete e[tt], delete e[Uy], delete e[Ly];
  }
  function il(e) {
    var t;
    if (t = e[At]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Cn] || n[At]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = hp(e); e !== null; ) {
            if (n = e[At]) return n;
            e = hp(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Bl(e) {
    if (e = e[At] || e[Cn]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Gi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Hl(e) {
    var t = e[Od];
    return t || (t = e[Od] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Mt(e) {
    e[Vi] = !0;
  }
  function wd(e) {
    e[dr] = void 0;
  }
  var Rd = /* @__PURE__ */ new Set(), jd = {};
  function ol(e, t) {
    ql(e, t), ql(e + "Capture", t);
  }
  function ql(e, t) {
    for (jd[e] = t, e = 0; e < t.length; e++)
      Rd.add(t[e]);
  }
  var By = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), zd = {}, $d = {};
  function Hy(e) {
    return zl.call($d, e) ? !0 : zl.call(zd, e) ? !1 : By.test(e) ? $d[e] = !0 : (zd[e] = !0, !1);
  }
  var Ge = !1;
  function Ud() {
    var e = Ge;
    return Ge = !1, e;
  }
  function gr(e, t, n) {
    if (Hy(t))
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
  function hr(e, t, n) {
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
  function ra(e, t, n, l) {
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
  function Ld(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function qy(e, t, n) {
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
          n = "" + p, u.call(this, p);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(p) {
          n = "" + p;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function fu(e) {
    if (!e._valueTracker) {
      var t = Ld(e) ? "checked" : "value";
      e._valueTracker = qy(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Bd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = Ld(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Iy = /[\n"\\]/g;
  function _n(e) {
    return e.replace(
      Iy,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function du(e, t, n, l, s, u, p, x) {
    e.name = "", p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.type = p : e.removeAttribute("type"), t != null ? p === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + dn(t)) : e.value !== "" + dn(t) && (e.value = "" + dn(t)) : p !== "submit" && p !== "reset" || e.removeAttribute("value"), t != null ? p === "number" && e.value == t ? mu(e, dn(e.value)) : mu(e, dn(t)) : n != null ? mu(e, dn(n)) : l != null && e.removeAttribute("value"), s == null && u != null && (e.defaultChecked = !!u), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + dn(x) : e.removeAttribute("name");
  }
  function Hd(e, t, n, l, s, u, p, x) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        fu(e);
        return;
      }
      n = n != null ? "" + dn(n) : "", t = t != null ? "" + dn(t) : n, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = x ? e.checked : !!l, e.defaultChecked = !!l, p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" && (e.name = p), fu(e);
  }
  function mu(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Il(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < n.length; s++)
        t["$" + n[s]] = !0;
      for (n = 0; n < e.length; n++)
        s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + dn(n), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === n) {
          e[s].selected = !0, l && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function qd(e, t, n) {
    if (t != null && (t = "" + dn(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + dn(n) : "";
  }
  function Id(e, t, n, l) {
    if (t == null) {
      if (l != null) {
        if (n != null) throw Error(r(92));
        if (pe(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), t = n;
    }
    n = dn(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), fu(e);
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
  var Vy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Vd(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Vy.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Gd(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", Ge = !0);
      for (var s in t)
        l = t[s], t.hasOwnProperty(s) && n[s] !== l && (Vd(e, s, l), Ge = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Vd(e, u, t[u]);
  }
  function gu(e) {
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
  var Gy = /* @__PURE__ */ new Map([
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
  ]), Yy = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function pr(e) {
    return Yy.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Pn() {
  }
  var hu = null;
  function pu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Gl = null, Yl = null;
  function Yd(e) {
    var t = Bl(e);
    if (t && (e = t.stateNode)) {
      var n = e[tt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (du(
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
              'input[name="' + _n(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var s = l[tt] || null;
                if (!s) throw Error(r(90));
                du(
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
            for (t = 0; t < n.length; t++)
              l = n[t], l.form === e.form && Bd(l);
          }
          break e;
        case "textarea":
          qd(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Il(e, !!n.multiple, t, !1);
      }
    }
  }
  var vu = !1;
  function Xd(e, t, n) {
    if (vu) return e(t, n);
    vu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (vu = !1, (Gl !== null || Yl !== null) && (ps(), Gl && (t = Gl, e = Yl, Yl = Gl = null, Yd(t), e)))
        for (t = 0; t < e.length; t++) Yd(e[t]);
    }
  }
  function Yi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = n[tt] || null;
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
        r(231, t, typeof n)
      );
    return n;
  }
  var sa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), yu = !1;
  if (sa)
    try {
      var Xi = {};
      Object.defineProperty(Xi, "passive", {
        get: function() {
          yu = !0;
        }
      }), window.addEventListener("test", Xi, Xi), window.removeEventListener("test", Xi, Xi);
    } catch {
      yu = !1;
    }
  var Ma = null, bu = null, vr = null;
  function Pd() {
    if (vr) return vr;
    var e, t = bu, n = t.length, l, s = "value" in Ma ? Ma.value : Ma.textContent, u = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++) ;
    var p = n - e;
    for (l = 1; l <= p && t[n - l] === s[u - l]; l++) ;
    return vr = s.slice(e, 1 < l ? 1 - l : void 0);
  }
  function yr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function br() {
    return !0;
  }
  function Qd() {
    return !1;
  }
  function Ft(e) {
    function t(n, l, s, u, p) {
      this._reactName = n, this._targetInst = s, this.type = l, this.nativeEvent = u, this.target = p, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(u) : u[x]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? br : Qd, this.isPropagationStopped = Qd, this;
    }
    return R(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = br);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = br);
      },
      persist: function() {
      },
      isPersistent: br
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
  }, xr = Ft(ka), Pi = R({}, ka, { view: 0, detail: 0 }), Xy = Ft(Pi), xu, Su, Qi, Sr = R({}, Pi, {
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
    getModifierState: Cu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Qi && (Qi && e.type === "mousemove" ? (xu = e.screenX - Qi.screenX, Su = e.screenY - Qi.screenY) : Su = xu = 0, Qi = e), xu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Su;
    }
  }), Kd = Ft(Sr), Py = R({}, Sr, { dataTransfer: 0 }), Qy = Ft(Py), Ky = R({}, Pi, { relatedTarget: 0 }), Eu = Ft(Ky), Fy = R({}, ka, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zy = Ft(Fy), Jy = R({}, ka, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Wy = Ft(Jy), e0 = R({}, ka, { data: 0 }), Fd = Ft(e0), t0 = {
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
  }, n0 = {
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
  }, a0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function l0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = a0[e]) ? !!t[e] : !1;
  }
  function Cu() {
    return l0;
  }
  var i0 = R({}, Pi, {
    key: function(e) {
      if (e.key) {
        var t = t0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = yr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? n0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Cu,
    charCode: function(e) {
      return e.type === "keypress" ? yr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? yr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), o0 = Ft(i0), r0 = R({}, Sr, {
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
  }), Zd = Ft(r0), s0 = R({}, ka, { submitter: 0 }), u0 = Ft(s0), c0 = R({}, Pi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Cu
  }), f0 = Ft(c0), d0 = R({}, ka, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), m0 = Ft(d0), g0 = R({}, Sr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), h0 = Ft(g0), p0 = R({}, ka, {
    newState: 0,
    oldState: 0,
    source: 0
  }), v0 = Ft(p0), y0 = [9, 13, 27, 32], _u = sa && "CompositionEvent" in window, Ki = null;
  sa && "documentMode" in document && (Ki = document.documentMode);
  var b0 = sa && "TextEvent" in window && !Ki, Jd = sa && (!_u || Ki && 8 < Ki && 11 >= Ki), Wd = " ", em = !1;
  function tm(e, t) {
    switch (e) {
      case "keyup":
        return y0.indexOf(t.keyCode) !== -1;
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
  function nm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Xl = !1;
  function x0(e, t) {
    switch (e) {
      case "compositionend":
        return nm(t);
      case "keypress":
        return t.which !== 32 ? null : (em = !0, Wd);
      case "textInput":
        return e = t.data, e === Wd && em ? null : e;
      default:
        return null;
    }
  }
  function S0(e, t) {
    if (Xl)
      return e === "compositionend" || !_u && tm(e, t) ? (e = Pd(), vr = bu = Ma = null, Xl = !1, e) : null;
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
        return Jd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var E0 = {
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
  function am(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!E0[e.type] : t === "textarea";
  }
  function lm(e, t, n, l) {
    Gl ? Yl ? Yl.push(l) : Yl = [l] : Gl = l, t = Es(t, "onChange"), 0 < t.length && (n = new xr(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var Fi = null, Zi = null;
  function C0(e) {
    Yh(e, 0);
  }
  function Er(e) {
    var t = Gi(e);
    if (Bd(t)) return e;
  }
  function im(e, t) {
    if (e === "change") return t;
  }
  var om = !1;
  if (sa) {
    var Au;
    if (sa) {
      var Tu = "oninput" in document;
      if (!Tu) {
        var rm = document.createElement("div");
        rm.setAttribute("oninput", "return;"), Tu = typeof rm.oninput == "function";
      }
      Au = Tu;
    } else Au = !1;
    om = Au && (!document.documentMode || 9 < document.documentMode);
  }
  function sm() {
    Fi && (Fi.detachEvent("onpropertychange", um), Zi = Fi = null);
  }
  function um(e) {
    if (e.propertyName === "value" && Er(Zi)) {
      var t = [];
      lm(
        t,
        Zi,
        e,
        pu(e)
      ), Xd(C0, t);
    }
  }
  function _0(e, t, n) {
    e === "focusin" ? (sm(), Fi = t, Zi = n, Fi.attachEvent("onpropertychange", um)) : e === "focusout" && sm();
  }
  function A0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Er(Zi);
  }
  function T0(e, t) {
    if (e === "click") return Er(t);
  }
  function N0(e, t) {
    if (e === "input" || e === "change")
      return Er(t);
  }
  function M0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mn = typeof Object.is == "function" ? Object.is : M0;
  function Ji(e, t) {
    if (mn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var s = n[l];
      if (!zl.call(t, s) || !mn(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function Nu(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function cm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function fm(e, t) {
    var n = cm(e);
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
      n = cm(n);
    }
  }
  function dm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? dm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function mm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Nu(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Nu(e.document);
    }
    return t;
  }
  function Mu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var k0 = sa && "documentMode" in document && 11 >= document.documentMode, Pl = null, ku = null, Wi = null, Du = !1;
  function gm(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Du || Pl == null || Pl !== Nu(l) || (l = Pl, "selectionStart" in l && Mu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Wi && Ji(Wi, l) || (Wi = l, l = Es(ku, "onSelect"), 0 < l.length && (t = new xr(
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
  }, Ou = {}, hm = {};
  sa && (hm = document.createElement("div").style, "AnimationEvent" in window || (delete Ql.animationend.animation, delete Ql.animationiteration.animation, delete Ql.animationstart.animation), "TransitionEvent" in window || delete Ql.transitionend.transition);
  function sl(e) {
    if (Ou[e]) return Ou[e];
    if (!Ql[e]) return e;
    var t = Ql[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in hm)
        return Ou[e] = t[n];
    return e;
  }
  var pm = sl("animationend"), vm = sl("animationiteration"), ym = sl("animationstart"), D0 = sl("transitionrun"), O0 = sl("transitionstart"), w0 = sl("transitioncancel"), bm = sl("transitionend"), xm = /* @__PURE__ */ new Map(), wu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  wu.push("scrollEnd");
  function $n(e, t) {
    xm.set(e, t), ol(t, [e]);
  }
  var R0 = 0;
  function ua(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Hn.identifierPrefix;
    var n = R0++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Sm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = gi;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var s = e[n[l]];
        if (s != null) {
          if (s === "none") return "none";
          t = t == null ? s : t + (" " + s);
        }
      }
    return t ?? e.default;
  }
  function ca(e, t) {
    return e = Sm(e), t = Sm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Cr = typeof reportError == "function" ? reportError : function(e) {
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
  }, An = [], Kl = 0, Ru = 0;
  function _r() {
    for (var e = Kl, t = Ru = Kl = 0; t < e; ) {
      var n = An[t];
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
      u !== 0 && Em(n, s, u);
    }
  }
  function Ar(e, t, n, l) {
    An[Kl++] = e, An[Kl++] = t, An[Kl++] = n, An[Kl++] = l, Ru |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function ju(e, t, n, l) {
    return Ar(e, t, n, l), Tr(e);
  }
  function ul(e, t) {
    return Ar(e, null, null, t), Tr(e);
  }
  function Em(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var s = !1, u = e.return; u !== null; )
      u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (s = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, s && t !== null && (s = 31 - Rt(n), e = u.hiddenUpdates, l = e[s], l === null ? e[s] = [t] : l.push(t), t.lane = n | 536870912), u) : null;
  }
  function Tr(e) {
    if (50 < Eo)
      throw Eo = 0, hs = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Fl = {};
  function j0(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ln(e, t, n, l) {
    return new j0(e, t, n, l);
  }
  function zu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function fa(e, t) {
    var n = e.alternate;
    return n === null ? (n = ln(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Cm(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Nr(e, t, n, l, s, u) {
    var p = 0;
    if (l = e, typeof l == "function") zu(l) && (p = 1);
    else if (typeof l == "string")
      p = sx(
        e,
        n,
        Nt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case de:
          return e = ln(31, n, t, s), e.elementType = de, e.lanes = u, e;
        case se:
          return cl(n.children, s, u, t);
        case le:
          p = 8, s |= 24;
          break;
        case W:
          return e = ln(12, n, t, s | 2), e.elementType = W, e.lanes = u, e;
        case X:
          return e = ln(13, n, t, s), e.elementType = X, e.lanes = u, e;
        case P:
          return e = ln(19, n, t, s), e.elementType = P, e.lanes = u, e;
        case he:
        case N:
          return e = s | 32, e = ln(30, n, t, e), e.elementType = N, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case ue:
                p = 10;
                break e;
              case ie:
                p = 9;
                break e;
              case F:
                p = 11;
                break e;
              case fe:
                p = 14;
                break e;
              case Y:
                p = 16, l = null;
                break e;
            }
          p = 29, n = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = ln(p, n, t, s), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function cl(e, t, n, l) {
    return e = ln(7, e, l, t), e.lanes = n, e;
  }
  function $u(e, t, n) {
    return e = ln(6, e, null, t), e.lanes = n, e;
  }
  function _m(e) {
    var t = ln(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Uu(e, t, n) {
    return t = ln(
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
  var Am = /* @__PURE__ */ new WeakMap();
  function Tn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Am.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Li(t)
      }, Am.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Li(t)
    };
  }
  var Zl = [], Jl = 0, Mr = null, eo = 0, Nn = [], Mn = 0, Da = null, Qn = 1, Kn = "";
  function da(e, t) {
    Zl[Jl++] = eo, Zl[Jl++] = Mr, Mr = e, eo = t;
  }
  function Tm(e, t, n) {
    Nn[Mn++] = Qn, Nn[Mn++] = Kn, Nn[Mn++] = Da, Da = e;
    var l = Qn;
    e = Kn;
    var s = 32 - Rt(l) - 1;
    l &= ~(1 << s), n += 1;
    var u = 32 - Rt(t) + s;
    if (30 < u) {
      var p = s - s % 5;
      u = (l & (1 << p) - 1).toString(32), l >>= p, s -= p, Qn = 1 << 32 - Rt(t) + s | n << s | l, Kn = u + e;
    } else
      Qn = 1 << u | n << s | l, Kn = e;
  }
  function kr(e) {
    e.return !== null && (da(e, 1), Tm(e, 1, 0));
  }
  function Lu(e) {
    for (; e === Mr; )
      Mr = Zl[--Jl], Zl[Jl] = null, eo = Zl[--Jl], Zl[Jl] = null;
    for (; e === Da; )
      Da = Nn[--Mn], Nn[Mn] = null, Kn = Nn[--Mn], Nn[Mn] = null, Qn = Nn[--Mn], Nn[Mn] = null;
  }
  function Nm(e, t) {
    Nn[Mn++] = Qn, Nn[Mn++] = Kn, Nn[Mn++] = Da, Qn = t.id, Kn = t.overflow, Da = e;
  }
  var kt = null, at = null, we = !1, Oa = null, kn = !1, Bu = Error(r(519));
  function wa(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw to(Tn(t, e)), Bu;
  }
  function Mm(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[At] = e, t[tt] = l, n) {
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
        ze("invalid", t), Hd(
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
        ze("invalid", t), Id(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || Kh(t.textContent, n) ? (l.popover != null && (ze("beforetoggle", t), ze("toggle", t)), l.onScroll != null && ze("scroll", t), l.onScrollEnd != null && ze("scrollend", t), l.onClick != null && (t.onclick = Pn), t = !0) : t = !1, t || wa(e, !0);
  }
  function Dr(e) {
    for (kt = e.return; kt; )
      switch (kt.tag) {
        case 5:
        case 31:
        case 13:
          kn = !1;
          return;
        case 27:
        case 3:
          kn = !0;
          return;
        default:
          kt = kt.return;
      }
  }
  function Wl(e) {
    if (e !== kt) return !1;
    if (!we) return Dr(e), we = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || pf(e.type, e.memoizedProps)), n = !n), n && at && wa(e), Dr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      at = gp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      at = gp(e);
    } else
      t === 27 ? (t = at, Qa(e.type) ? (e = Af, Af = null, at = e) : at = t) : at = kt ? On(e.stateNode.nextSibling) : null;
    return !0;
  }
  function fl() {
    at = kt = null, we = !1;
  }
  function Hu() {
    var e = Oa;
    return e !== null && (sn === null ? sn = e : sn.push.apply(
      sn,
      e
    ), Oa = null), e;
  }
  function to(e) {
    Oa === null ? Oa = [e] : Oa.push(e);
  }
  var qu = it(null), dl = null, ma = null;
  function Ra(e, t, n) {
    Me(qu, t._currentValue), t._currentValue = n;
  }
  function ga(e) {
    e._currentValue = qu.current, Pe(qu);
  }
  function Or(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Iu(e, t, n, l) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var u = s.dependencies;
      if (u !== null) {
        var p = s.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var x = u;
          u = s;
          for (var M = 0; M < t.length; M++)
            if (x.context === t[M]) {
              u.lanes |= n, x = u.alternate, x !== null && (x.lanes |= n), Or(
                u.return,
                n,
                e
              ), l || (p = null);
              break e;
            }
          u = x.next;
        }
      } else if (s.tag === 18) {
        if (p = s.return, p === null) throw Error(r(341));
        p.lanes |= n, u = p.alternate, u !== null && (u.lanes |= n), Or(p, n, e), p = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= n, p = s.alternate, p !== null && (p.lanes |= n), Or(
          s.return,
          n,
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
  function ml(e, t, n, l) {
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
      } else if (s === Gt.current) {
        if (p = s.alternate, p === null) throw Error(r(387));
        p.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(_i) : e = [_i]);
      }
      s = s.return;
    }
    return e !== null && Iu(
      t,
      e,
      n,
      l
    ), t.flags |= 262144, e !== null;
  }
  function wr(e) {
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
  function gl(e) {
    dl = e, ma = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function jt(e) {
    return km(dl, e);
  }
  function Rr(e, t) {
    return dl === null && gl(e), km(e, t);
  }
  function km(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, ma === null) {
      if (e === null) throw Error(r(308));
      ma = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ma = ma.next = t;
    return n;
  }
  var z0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, $0 = a.unstable_scheduleCallback, U0 = a.unstable_NormalPriority, xt = {
    $$typeof: ue,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Vu() {
    return {
      controller: new z0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function no(e) {
    e.refCount--, e.refCount === 0 && $0(U0, function() {
      e.controller.abort();
    });
  }
  function Dm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        n.indexOf(l) === -1 && n.push(l);
      }
    }
  }
  var ao = null;
  function L0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var lo = null, Gu = 0, hl = 0, ei = null;
  function B0(e, t) {
    if (lo === null) {
      var n = lo = [];
      Gu = 0, hl = rf(), ei = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return Gu++, t.then(Om, Om), t;
  }
  function Om() {
    if (--Gu === 0 && (ao = null, lo !== null)) {
      ei !== null && (ei.status = "fulfilled");
      var e = lo;
      lo = null, hl = 0, ei = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function H0(e, t) {
    var n = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        n.push(s);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var s = 0; s < n.length; s++) (0, n[s])(t);
      },
      function(s) {
        for (l.status = "rejected", l.reason = s, s = 0; s < n.length; s++)
          (0, n[s])(void 0);
      }
    ), l;
  }
  var wm = oe.S;
  oe.S = function(e, t) {
    if (_h = Xt(), typeof t == "object" && t !== null && typeof t.then == "function" && B0(e, t), ao !== null)
      for (var n = yi; n !== null; )
        Dm(n, ao), n = n.next;
    if (n = e.types, n !== null) {
      for (var l = yi; l !== null; )
        Dm(l, n), l = l.next;
      if (hl !== 0) {
        l = ao, l === null && (l = ao = []);
        for (var s = 0; s < n.length; s++) {
          var u = n[s];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    wm !== null && wm(e, t);
  };
  var pl = it(null);
  function Yu() {
    var e = pl.current;
    return e !== null ? e : nt.pooledCache;
  }
  function jr(e, t) {
    t === null ? Me(pl, pl.current) : Me(pl, t.pool);
  }
  function Rm() {
    var e = Yu();
    return e === null ? null : { parent: xt._currentValue, pool: e };
  }
  var ti = Error(r(460)), Xu = Error(r(474)), zr = Error(r(542)), $r = { then: function() {
  } };
  function jm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function zm(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Pn, Pn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Um(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Pn, Pn);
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
            throw e = t.reason, Um(e), e;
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
  function $m() {
    if (yl === null) throw Error(r(459));
    var e = yl;
    return yl = null, e;
  }
  function Um(e) {
    if (e === ti || e === zr)
      throw Error(r(483));
  }
  var ni = null, io = 0;
  function Ur(e) {
    var t = io;
    return io += 1, ni === null && (ni = []), zm(ni, e, t);
  }
  function ja(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Lr(e, t) {
    throw t.$$typeof === D ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Lm(e) {
    function t(U, w) {
      if (e) {
        var H = U.deletions;
        H === null ? (U.deletions = [w], U.flags |= 16) : H.push(w);
      }
    }
    function n(U, w) {
      if (!e) return null;
      for (; w !== null; )
        t(U, w), w = w.sibling;
      return null;
    }
    function l(U) {
      for (var w = /* @__PURE__ */ new Map(); U !== null; )
        U.key === null ? w.set(U.index, U) : w.set(U.key, U), U = U.sibling;
      return w;
    }
    function s(U, w) {
      return U = fa(U, w), U.index = 0, U.sibling = null, U;
    }
    function u(U, w, H) {
      return U.index = H, e ? (H = U.alternate, H !== null ? (H = H.index, H < w ? (U.flags |= 2, w) : H) : (U.flags |= 134217730, w)) : (U.flags |= 1048576, w);
    }
    function p(U) {
      return e && U.alternate === null && (U.flags |= 134217730), U;
    }
    function x(U, w, H, Z) {
      return w === null || w.tag !== 6 ? (w = $u(H, U.mode, Z), w.return = U, w) : (w = s(w, H), w.return = U, w);
    }
    function M(U, w, H, Z) {
      var ge = H.type;
      return ge === se ? (U = G(
        U,
        w,
        H.props.children,
        Z,
        H.key
      ), ja(U, H), U) : w !== null && (w.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === Y && vl(ge) === w.type) ? (w = s(w, H.props), ja(w, H), w.return = U, w) : (w = Nr(
        H.type,
        H.key,
        H.props,
        null,
        U.mode,
        Z
      ), ja(w, H), w.return = U, w);
    }
    function L(U, w, H, Z) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== H.containerInfo || w.stateNode.implementation !== H.implementation ? (w = Uu(H, U.mode, Z), w.return = U, w) : (w = s(w, H.children || []), w.return = U, w);
    }
    function G(U, w, H, Z, ge) {
      return w === null || w.tag !== 7 ? (w = cl(
        H,
        U.mode,
        Z,
        ge
      ), w.return = U, w) : (w = s(w, H), w.return = U, w);
    }
    function J(U, w, H) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return w = $u(
          "" + w,
          U.mode,
          H
        ), w.return = U, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case te:
            return H = Nr(
              w.type,
              w.key,
              w.props,
              null,
              U.mode,
              H
            ), ja(H, w), H.return = U, H;
          case ee:
            return w = Uu(
              w,
              U.mode,
              H
            ), w.return = U, w;
          case Y:
            return w = vl(w), J(U, w, H);
        }
        if (pe(w) || re(w))
          return w = cl(
            w,
            U.mode,
            H,
            null
          ), w.return = U, w;
        if (typeof w.then == "function")
          return J(U, Ur(w), H);
        if (w.$$typeof === ue)
          return J(
            U,
            Rr(U, w),
            H
          );
        Lr(U, w);
      }
      return null;
    }
    function z(U, w, H, Z) {
      var ge = w !== null ? w.key : null;
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return ge !== null ? null : x(U, w, "" + H, Z);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case te:
            return H.key === ge ? M(U, w, H, Z) : null;
          case ee:
            return H.key === ge ? L(U, w, H, Z) : null;
          case Y:
            return H = vl(H), z(U, w, H, Z);
        }
        if (pe(H) || re(H))
          return ge !== null ? null : G(U, w, H, Z, null);
        if (typeof H.then == "function")
          return z(
            U,
            w,
            Ur(H),
            Z
          );
        if (H.$$typeof === ue)
          return z(
            U,
            w,
            Rr(U, H),
            Z
          );
        Lr(U, H);
      }
      return null;
    }
    function V(U, w, H, Z, ge) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number" || typeof Z == "bigint")
        return U = U.get(H) || null, x(w, U, "" + Z, ge);
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case te:
            return U = U.get(
              Z.key === null ? H : Z.key
            ) || null, M(w, U, Z, ge);
          case ee:
            return U = U.get(
              Z.key === null ? H : Z.key
            ) || null, L(w, U, Z, ge);
          case Y:
            return Z = vl(Z), V(
              U,
              w,
              H,
              Z,
              ge
            );
        }
        if (pe(Z) || re(Z))
          return U = U.get(H) || null, G(w, U, Z, ge, null);
        if (typeof Z.then == "function")
          return V(
            U,
            w,
            H,
            Ur(Z),
            ge
          );
        if (Z.$$typeof === ue)
          return V(
            U,
            w,
            H,
            Rr(w, Z),
            ge
          );
        Lr(w, Z);
      }
      return null;
    }
    function ce(U, w, H, Z) {
      for (var ge = null, Le = null, Se = w, Ce = w = 0, Ct = null; Se !== null && Ce < H.length; Ce++) {
        Se.index > Ce ? (Ct = Se, Se = null) : Ct = Se.sibling;
        var qe = z(
          U,
          Se,
          H[Ce],
          Z
        );
        if (qe === null) {
          Se === null && (Se = Ct);
          break;
        }
        e && Se && qe.alternate === null && t(U, Se), w = u(qe, w, Ce), Le === null ? ge = qe : Le.sibling = qe, Le = qe, Se = Ct;
      }
      if (Ce === H.length)
        return n(U, Se), we && da(U, Ce), ge;
      if (Se === null) {
        for (; Ce < H.length; Ce++)
          Se = J(U, H[Ce], Z), Se !== null && (w = u(
            Se,
            w,
            Ce
          ), Le === null ? ge = Se : Le.sibling = Se, Le = Se);
        return we && da(U, Ce), ge;
      }
      for (Se = l(Se); Ce < H.length; Ce++)
        Ct = V(
          Se,
          U,
          Ce,
          H[Ce],
          Z
        ), Ct !== null && (e && (qe = Ct.alternate, qe !== null && Se.delete(qe.key === null ? Ce : qe.key)), w = u(
          Ct,
          w,
          Ce
        ), Le === null ? ge = Ct : Le.sibling = Ct, Le = Ct);
      return e && Se.forEach(function(Wa) {
        return t(U, Wa);
      }), we && da(U, Ce), ge;
    }
    function be(U, w, H, Z) {
      if (H == null) throw Error(r(151));
      for (var ge = null, Le = null, Se = w, Ce = w = 0, Ct = null, qe = H.next(); Se !== null && !qe.done; Ce++, qe = H.next()) {
        Se.index > Ce ? (Ct = Se, Se = null) : Ct = Se.sibling;
        var Wa = z(U, Se, qe.value, Z);
        if (Wa === null) {
          Se === null && (Se = Ct);
          break;
        }
        e && Se && Wa.alternate === null && t(U, Se), w = u(Wa, w, Ce), Le === null ? ge = Wa : Le.sibling = Wa, Le = Wa, Se = Ct;
      }
      if (qe.done)
        return n(U, Se), we && da(U, Ce), ge;
      if (Se === null) {
        for (; !qe.done; Ce++, qe = H.next())
          qe = J(U, qe.value, Z), qe !== null && (w = u(qe, w, Ce), Le === null ? ge = qe : Le.sibling = qe, Le = qe);
        return we && da(U, Ce), ge;
      }
      for (Se = l(Se); !qe.done; Ce++, qe = H.next())
        qe = V(Se, U, Ce, qe.value, Z), qe !== null && (e && (Ct = qe.alternate, Ct !== null && Se.delete(
          Ct.key === null ? Ce : Ct.key
        )), w = u(qe, w, Ce), Le === null ? ge = qe : Le.sibling = qe, Le = qe);
      return e && Se.forEach(function(xx) {
        return t(U, xx);
      }), we && da(U, Ce), ge;
    }
    function De(U, w, H, Z) {
      if (typeof H == "object" && H !== null && H.type === se && H.key === null && H.props.ref === void 0 && (H = H.props.children), typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case te:
            e: {
              for (var ge = H.key; w !== null; ) {
                if (w.key === ge) {
                  if (ge = H.type, ge === se) {
                    if (w.tag === 7) {
                      n(
                        U,
                        w.sibling
                      ), Z = s(
                        w,
                        H.props.children
                      ), ja(Z, H), Z.return = U, U = Z;
                      break e;
                    }
                  } else if (w.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === Y && vl(ge) === w.type) {
                    n(
                      U,
                      w.sibling
                    ), Z = s(w, H.props), ja(Z, H), Z.return = U, U = Z;
                    break e;
                  }
                  n(U, w);
                  break;
                } else t(U, w);
                w = w.sibling;
              }
              H.type === se ? (Z = cl(
                H.props.children,
                U.mode,
                Z,
                H.key
              ), ja(Z, H), Z.return = U, U = Z) : (Z = Nr(
                H.type,
                H.key,
                H.props,
                null,
                U.mode,
                Z
              ), ja(Z, H), Z.return = U, U = Z);
            }
            return p(U);
          case ee:
            e: {
              for (ge = H.key; w !== null; ) {
                if (w.key === ge)
                  if (w.tag === 4 && w.stateNode.containerInfo === H.containerInfo && w.stateNode.implementation === H.implementation) {
                    n(
                      U,
                      w.sibling
                    ), Z = s(w, H.children || []), Z.return = U, U = Z;
                    break e;
                  } else {
                    n(U, w);
                    break;
                  }
                else t(U, w);
                w = w.sibling;
              }
              Z = Uu(H, U.mode, Z), Z.return = U, U = Z;
            }
            return p(U);
          case Y:
            return H = vl(H), De(
              U,
              w,
              H,
              Z
            );
        }
        if (pe(H))
          return ce(
            U,
            w,
            H,
            Z
          );
        if (re(H)) {
          if (ge = re(H), typeof ge != "function") throw Error(r(150));
          return H = ge.call(H), be(
            U,
            w,
            H,
            Z
          );
        }
        if (typeof H.then == "function")
          return De(
            U,
            w,
            Ur(H),
            Z
          );
        if (H.$$typeof === ue)
          return De(
            U,
            w,
            Rr(U, H),
            Z
          );
        Lr(U, H);
      }
      return typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint" ? (H = "" + H, w !== null && w.tag === 6 ? (n(U, w.sibling), Z = s(w, H), Z.return = U, U = Z) : (n(U, w), Z = $u(H, U.mode, Z), Z.return = U, U = Z), p(U)) : n(U, w);
    }
    return function(U, w, H, Z) {
      try {
        io = 0;
        var ge = De(
          U,
          w,
          H,
          Z
        );
        return ni = null, ge;
      } catch (Se) {
        if (Se === ti || Se === zr) throw Se;
        var Le = ln(29, Se, null, U.mode);
        return Le.lanes = Z, Le.return = U, Le;
      } finally {
      }
    };
  }
  var bl = Lm(!0), Bm = Lm(!1), za = !1;
  function Pu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Qu(e, t) {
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
    if (l = l.shared, (Xe & 2) !== 0) {
      var s = l.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), l.pending = t, t = Tr(e), Em(e, null, n), t;
    }
    return Ar(e, l, t, n), Tr(e);
  }
  function oo(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, fr(e, n);
    }
  }
  function Ku(e, t) {
    var n = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var s = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? s = u = p : u = u.next = p, n = n.next;
        } while (n !== null);
        u === null ? s = u = t : u = u.next = t;
      } else s = u = t;
      n = {
        baseState: l.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Fu = !1;
  function ro() {
    if (Fu) {
      var e = ei;
      if (e !== null) throw e;
    }
  }
  function so(e, t, n, l) {
    Fu = !1;
    var s = e.updateQueue;
    za = !1;
    var u = s.firstBaseUpdate, p = s.lastBaseUpdate, x = s.shared.pending;
    if (x !== null) {
      s.shared.pending = null;
      var M = x, L = M.next;
      M.next = null, p === null ? u = L : p.next = L, p = M;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, x = G.lastBaseUpdate, x !== p && (x === null ? G.firstBaseUpdate = L : x.next = L, G.lastBaseUpdate = M));
    }
    if (u !== null) {
      var J = s.baseState;
      p = 0, G = L = M = null, x = u;
      do {
        var z = x.lane & -536870913, V = z !== x.lane;
        if (V ? (Ue & z) === z : (l & z) === z) {
          z !== 0 && z === hl && (Fu = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var ce = e, be = x;
            z = t;
            var De = n;
            switch (be.tag) {
              case 1:
                if (ce = be.payload, typeof ce == "function") {
                  J = ce.call(De, J, z);
                  break e;
                }
                J = ce;
                break e;
              case 3:
                ce.flags = ce.flags & -65537 | 128;
              case 0:
                if (ce = be.payload, z = typeof ce == "function" ? ce.call(De, J, z) : ce, z == null) break e;
                J = R({}, J, z);
                break e;
              case 2:
                za = !0;
            }
          }
          z = x.callback, z !== null && (e.flags |= 64, V && (e.flags |= 8192), V = s.callbacks, V === null ? s.callbacks = [z] : V.push(z));
        } else
          V = {
            lane: z,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, G === null ? (L = G = V, M = J) : G = G.next = V, p |= z;
        if (x = x.next, x === null) {
          if (x = s.shared.pending, x === null)
            break;
          V = x, x = V.next, V.next = null, s.lastBaseUpdate = V, s.shared.pending = null;
        }
      } while (!0);
      G === null && (M = J), s.baseState = M, s.firstBaseUpdate = L, s.lastBaseUpdate = G, u === null && (s.shared.lanes = 0), Ga |= p, e.lanes = p, e.memoizedState = J;
    }
  }
  function Hm(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function qm(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Hm(n[e], t);
  }
  var La = it(null), Br = it(0);
  function Im(e, t) {
    e = ba, Me(Br, e), Me(La, t), ba = e | t.baseLanes;
  }
  function Zu() {
    Me(Br, ba), Me(La, La.current);
  }
  function Ju() {
    ba = Br.current, Pe(La), Pe(Br);
  }
  var zt = it(null), Qt = null;
  function Ba(e) {
    var t = e.alternate;
    Me($t, $t.current & 1), Me(zt, e), Qt === null && (t === null || La.current !== null || t.memoizedState !== null) && (Qt = e);
  }
  function Wu(e) {
    Me($t, $t.current), Me(zt, e), Qt === null && (Qt = e);
  }
  function Vm(e) {
    e.tag === 22 ? (Me($t, $t.current), Me(zt, e), Qt === null && (Qt = e)) : Ha();
  }
  function Ha() {
    Me($t, $t.current), Me(zt, zt.current);
  }
  function gn(e) {
    Pe(zt), Qt === e && (Qt = null), Pe($t);
  }
  var $t = it(0);
  function uo(e, t) {
    Me(zt, zt.current), Me($t, t);
  }
  function ec(e) {
    Pe($t), Pe(zt), Qt === e && (Qt = null);
  }
  function Hr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Cf(n) || _f(n)))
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
  var ha = 0, ke = null, Je = null, St = null, qr = !1, ai = !1, xl = !1, Ir = 0, co = 0, li = null, q0 = 0;
  function mt() {
    throw Error(r(321));
  }
  function tc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!mn(e[n], t[n])) return !1;
    return !0;
  }
  function nc(e, t, n, l, s, u) {
    return ha = u, ke = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, oe.H = e === null || e.memoizedState === null ? Tg : Ng, xl = !1, u = n(l, s), xl = !1, ai && (u = Ym(
      t,
      n,
      l,
      s
    )), Gm(e), u;
  }
  function Gm(e) {
    oe.H = Kr;
    var t = Je !== null && Je.next !== null;
    if (ha = 0, St = Je = ke = null, qr = !1, co = 0, li = null, t) throw Error(r(300));
    e === null || Et || (e = e.dependencies, e !== null && wr(e) && (Et = !0));
  }
  function Ym(e, t, n, l) {
    ke = e;
    var s = 0;
    do {
      if (ai && (li = null), co = 0, ai = !1, 25 <= s) throw Error(r(301));
      if (s += 1, St = Je = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      oe.H = K0, u = t(n, l);
    } while (ai);
    return u;
  }
  function I0() {
    var e = oe.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? fo(t) : t, e = e.useState()[0], (Je !== null ? Je.memoizedState : null) !== e && (ke.flags |= 1024), t;
  }
  function ac() {
    var e = Ir !== 0;
    return Ir = 0, e;
  }
  function lc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function ic(e) {
    if (qr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      qr = !1;
    }
    ha = 0, St = Je = ke = null, ai = !1, co = Ir = 0, li = null;
  }
  function Zt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return St === null ? ke.memoizedState = St = e : St = St.next = e, St;
  }
  function vt() {
    if (Je === null) {
      var e = ke.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Je.next;
    var t = St === null ? ke.memoizedState : St.next;
    if (t !== null)
      St = t, Je = e;
    else {
      if (e === null)
        throw ke.alternate === null ? Error(r(467)) : Error(r(310));
      Je = e, e = {
        memoizedState: Je.memoizedState,
        baseState: Je.baseState,
        baseQueue: Je.baseQueue,
        queue: Je.queue,
        next: null
      }, St === null ? ke.memoizedState = St = e : St = St.next = e;
    }
    return St;
  }
  function Vr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function fo(e) {
    var t = co;
    return co += 1, li === null && (li = []), e = zm(li, e, t), t = ke, (St === null ? t.memoizedState : St.next) === null && (t = t.alternate, oe.H = t === null || t.memoizedState === null ? Tg : Ng), e;
  }
  function Gr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return fo(e);
      if (e.$$typeof === q) return;
      if (e.$$typeof === ue) return jt(e);
    }
    throw Error(r(438, String(e)));
  }
  function oc(e) {
    var t = null, n = ke.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var l = ke.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Vr(), ke.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = xe;
    return t.index++, n;
  }
  function pa(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Yr(e) {
    var t = vt();
    return rc(t, Je, e);
  }
  function rc(e, t, n) {
    var l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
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
      var x = p = null, M = null, L = t, G = !1;
      do {
        var J = L.lane & -536870913;
        if (J !== L.lane ? (Ue & J) === J : (ha & J) === J) {
          var z = L.revertLane;
          if (z === 0)
            M !== null && (M = M.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }), J === hl && (G = !0);
          else if ((ha & z) === z) {
            L = L.next, z === hl && (G = !0);
            continue;
          } else
            J = {
              lane: 0,
              revertLane: L.revertLane,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }, M === null ? (x = M = J, p = u) : M = M.next = J, ke.lanes |= z, Ga |= z;
          J = L.action, xl && n(u, J), u = L.hasEagerState ? L.eagerState : n(u, J);
        } else
          z = {
            lane: J,
            revertLane: L.revertLane,
            gesture: L.gesture,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null
          }, M === null ? (x = M = z, p = u) : M = M.next = z, ke.lanes |= J, Ga |= J;
        L = L.next;
      } while (L !== null && L !== t);
      if (M === null ? p = u : M.next = x, !mn(u, e.memoizedState) && (Et = !0, G && (n = ei, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = p, e.baseQueue = M, l.lastRenderedState = u;
    }
    return s === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function sc(e) {
    var t = vt(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, s = n.pending, u = t.memoizedState;
    if (s !== null) {
      n.pending = null;
      var p = s = s.next;
      do
        u = e(u, p.action), p = p.next;
      while (p !== s);
      mn(u, t.memoizedState) || (Et = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function Xm(e, t, n) {
    var l = ke, s = vt(), u = we;
    if (u) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = t();
    var p = !mn(
      (Je || s).memoizedState,
      n
    );
    if (p && (s.memoizedState = n, Et = !0), s = s.queue, fc(Km.bind(null, l, s, e), [
      e
    ]), e = s.getSnapshot !== t || p || St !== null && (St.memoizedState.tag & 1) !== 0, ii(
      e ? 9 : 8,
      { destroy: void 0 },
      Qm.bind(null, l, s, n, t),
      null
    ), e) {
      if (l.flags |= 2048, nt === null) throw Error(r(349));
      u || (ha & 127) !== 0 || Pm(l, t, n);
    }
    return n;
  }
  function Pm(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ke.updateQueue, t === null ? (t = Vr(), ke.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Qm(e, t, n, l) {
    t.value = n, t.getSnapshot = l, Fm(t) && Zm(e);
  }
  function Km(e, t, n) {
    return n(function() {
      Fm(t) && Zm(e);
    });
  }
  function Fm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !mn(e, n);
    } catch {
      return !0;
    }
  }
  function Zm(e) {
    var t = ul(e, 2);
    t !== null && un(t, e, 2);
  }
  function uc(e) {
    var t = Zt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), xl) {
        pt(!0);
        try {
          n();
        } finally {
          pt(!1);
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
  function Jm(e, t, n, l) {
    return e.baseState = n, rc(
      e,
      Je,
      typeof l == "function" ? l : pa
    );
  }
  function V0(e, t, n, l, s) {
    if (Qr(e)) throw Error(r(485));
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
      oe.T !== null ? n(!0) : u.isTransition = !1, l(u), n = t.pending, n === null ? (u.next = t.pending = u, Wm(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function Wm(e, t) {
    var n = t.action, l = t.payload, s = e.state;
    if (t.isTransition) {
      var u = oe.T, p = {};
      p.types = u !== null ? u.types : null, oe.T = p;
      try {
        var x = n(s, l), M = oe.S;
        M !== null && M(p, x), eg(e, t, x);
      } catch (L) {
        cc(e, t, L);
      } finally {
        u !== null && p.types !== null && (u.types = p.types), oe.T = u;
      }
    } else
      try {
        u = n(s, l), eg(e, t, u);
      } catch (L) {
        cc(e, t, L);
      }
  }
  function eg(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        tg(e, t, l);
      },
      function(l) {
        return cc(e, t, l);
      }
    ) : tg(e, t, n);
  }
  function tg(e, t, n) {
    t.status = "fulfilled", t.value = n, ng(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Wm(e, n)));
  }
  function cc(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, ng(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function ng(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ag(e, t) {
    return t;
  }
  function lg(e, t) {
    if (we) {
      var n = nt.formState;
      if (n !== null) {
        e: {
          var l = ke;
          if (we) {
            if (at) {
              t: {
                for (var s = at, u = kn; s.nodeType !== 8; ) {
                  if (!u) {
                    s = null;
                    break t;
                  }
                  if (s = On(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                u = s.data, s = u === "F!" || u === "F" ? s : null;
              }
              if (s) {
                at = On(
                  s.nextSibling
                ), l = s.data === "F!";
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
    return n = Zt(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ag,
      lastRenderedState: t
    }, n.queue = l, n = Cg.bind(
      null,
      ke,
      l
    ), l.dispatch = n, l = uc(!1), u = pc.bind(
      null,
      ke,
      !1,
      l.queue
    ), l = Zt(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = s, n = V0.bind(
      null,
      ke,
      s,
      u,
      n
    ), s.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function ig(e) {
    var t = vt();
    return og(t, Je, e);
  }
  function og(e, t, n) {
    if (t = rc(
      e,
      t,
      ag
    )[0], e = Yr(pa)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = fo(t);
      } catch (p) {
        throw p === ti ? zr : p;
      }
    else l = t;
    t = vt();
    var s = t.queue, u = s.dispatch;
    return n !== t.memoizedState && (ke.flags |= 2048, ii(
      9,
      { destroy: void 0 },
      G0.bind(null, s, n),
      null
    )), [l, u, e];
  }
  function G0(e, t) {
    e.action = t;
  }
  function rg(e) {
    var t = vt(), n = Je;
    if (n !== null)
      return og(t, n, e);
    vt(), t = t.memoizedState, n = vt();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function ii(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = ke.updateQueue, t === null && (t = Vr(), ke.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function sg() {
    return vt().memoizedState;
  }
  function Xr(e, t, n, l) {
    var s = Zt();
    ke.flags |= e, s.memoizedState = ii(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function Pr(e, t, n, l) {
    var s = vt();
    l = l === void 0 ? null : l;
    var u = s.memoizedState.inst;
    Je !== null && l !== null && tc(l, Je.memoizedState.deps) ? s.memoizedState = ii(t, u, n, l) : (ke.flags |= e, s.memoizedState = ii(
      1 | t,
      u,
      n,
      l
    ));
  }
  function ug(e, t) {
    Xr(8390656, 8, e, t);
  }
  function fc(e, t) {
    Pr(2048, 8, e, t);
  }
  function Y0(e) {
    ke.flags |= 4;
    var t = ke.updateQueue;
    if (t === null)
      t = Vr(), ke.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function cg(e) {
    var t = vt().memoizedState;
    return Y0({ ref: t, nextImpl: e }), function() {
      if ((Xe & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function fg(e, t) {
    return Pr(4, 2, e, t);
  }
  function dg(e, t) {
    return Pr(4, 4, e, t);
  }
  function mg(e, t) {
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
  function gg(e, t, n) {
    n = n != null ? n.concat([e]) : null, Pr(4, 4, mg.bind(null, t, e), n);
  }
  function dc() {
  }
  function hg(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && tc(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function pg(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && tc(t, l[1]))
      return l[0];
    if (l = e(), xl) {
      pt(!0);
      try {
        e();
      } finally {
        pt(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function mc(e, t, n) {
    return n === void 0 || (ha & 1073741824) !== 0 && (Ue & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Th(), ke.lanes |= e, Ga |= e, n);
  }
  function vg(e, t, n, l) {
    return mn(n, t) ? n : La.current !== null ? (e = mc(e, n, l), mn(e, t) || (Et = !0), e) : (ha & 106) === 0 || (ha & 1073741824) !== 0 && (Ue & 261930) === 0 ? (Et = !0, e.memoizedState = n) : (e = Th(), ke.lanes |= e, Ga |= e, t);
  }
  function yg(e, t, n, l, s) {
    var u = ve.p;
    ve.p = u !== 0 && 8 > u ? u : 8;
    var p = oe.T, x = {};
    x.types = p !== null ? p.types : null, oe.T = x, pc(e, !1, t, n);
    try {
      var M = s(), L = oe.S;
      if (L !== null && L(x, M), M !== null && typeof M == "object" && typeof M.then == "function") {
        var G = H0(
          M,
          l
        );
        mo(
          e,
          t,
          G,
          yn(e)
        );
      } else
        mo(
          e,
          t,
          l,
          yn(e)
        );
    } catch (J) {
      mo(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: J },
        yn()
      );
    } finally {
      ve.p = u, p !== null && x.types !== null && (p.types = x.types), oe.T = p;
    }
  }
  function X0() {
  }
  function gc(e, t, n, l) {
    if (e.tag !== 5) throw Error(r(476));
    var s = bg(e).queue;
    yg(
      e,
      s,
      t,
      Ae,
      n === null ? X0 : function() {
        return xg(e), n(l);
      }
    );
  }
  function bg(e) {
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
        lastRenderedReducer: pa,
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
        lastRenderedReducer: pa,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function xg(e) {
    var t = bg(e);
    t.next === null && (t = e.alternate.memoizedState), mo(
      e,
      t.next.queue,
      {},
      yn()
    );
  }
  function hc() {
    return jt(_i);
  }
  function Sg() {
    return vt().memoizedState;
  }
  function Eg() {
    return vt().memoizedState;
  }
  function P0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = yn();
          e = $a(n);
          var l = Ua(t, e, n);
          l !== null && (un(l, t, n), oo(l, t, n)), t = { cache: Vu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Q0(e, t, n) {
    var l = yn();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Qr(e) ? _g(t, n) : (n = ju(e, t, n, l), n !== null && (un(n, e, l), Ag(n, t, l)));
  }
  function Cg(e, t, n) {
    var l = yn();
    mo(e, t, n, l);
  }
  function mo(e, t, n, l) {
    var s = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Qr(e)) _g(t, s);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var p = t.lastRenderedState, x = u(p, n);
          if (s.hasEagerState = !0, s.eagerState = x, mn(x, p))
            return Ar(e, t, s, 0), nt === null && _r(), !1;
        } catch {
        } finally {
        }
      if (n = ju(e, t, s, l), n !== null)
        return un(n, e, l), Ag(n, t, l), !0;
    }
    return !1;
  }
  function pc(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: rf(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Qr(e)) {
      if (t) throw Error(r(479));
    } else
      t = ju(
        e,
        n,
        l,
        2
      ), t !== null && un(t, e, 2);
  }
  function Qr(e) {
    var t = e.alternate;
    return e === ke || t !== null && t === ke;
  }
  function _g(e, t) {
    ai = qr = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Ag(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, fr(e, n);
    }
  }
  var Kr = {
    readContext: jt,
    use: Gr,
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
  }, Tg = {
    readContext: jt,
    use: Gr,
    useCallback: function(e, t) {
      return Zt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: jt,
    useEffect: ug,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Xr(
        4194308,
        4,
        mg.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Xr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Xr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Zt();
      t = t === void 0 ? null : t;
      var l = e();
      if (xl) {
        pt(!0);
        try {
          e();
        } finally {
          pt(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = Zt();
      if (n !== void 0) {
        var s = n(t);
        if (xl) {
          pt(!0);
          try {
            n(t);
          } finally {
            pt(!1);
          }
        }
      } else s = t;
      return l.memoizedState = l.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, l.queue = e, e = e.dispatch = Q0.bind(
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
      e = uc(e);
      var t = e.queue, n = Cg.bind(null, ke, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: dc,
    useDeferredValue: function(e, t) {
      var n = Zt();
      return mc(n, e, t);
    },
    useTransition: function() {
      var e = uc(!1);
      return e = yg.bind(
        null,
        ke,
        e.queue,
        !0,
        !1
      ), Zt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = ke, s = Zt();
      if (we) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = t(), nt === null)
          throw Error(r(349));
        (Ue & 127) !== 0 || Pm(l, t, n);
      }
      s.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return s.queue = u, ug(Km.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, ii(
        9,
        { destroy: void 0 },
        Qm.bind(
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
      var e = Zt(), t = nt.identifierPrefix;
      if (we) {
        var n = Kn, l = Qn;
        n = (l & ~(1 << 32 - Rt(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ir++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = q0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: hc,
    useFormState: lg,
    useActionState: lg,
    useOptimistic: function(e) {
      var t = Zt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = pc.bind(
        null,
        ke,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: oc,
    useCacheRefresh: function() {
      return Zt().memoizedState = P0.bind(
        null,
        ke
      );
    },
    useEffectEvent: function(e) {
      var t = Zt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Xe & 2) !== 0)
          throw Error(r(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Ng = {
    readContext: jt,
    use: Gr,
    useCallback: hg,
    useContext: jt,
    useEffect: fc,
    useImperativeHandle: gg,
    useInsertionEffect: fg,
    useLayoutEffect: dg,
    useMemo: pg,
    useReducer: Yr,
    useRef: sg,
    useState: function() {
      return Yr(pa);
    },
    useDebugValue: dc,
    useDeferredValue: function(e, t) {
      var n = vt();
      return vg(
        n,
        Je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Yr(pa)[0], t = vt().memoizedState;
      return [
        typeof e == "boolean" ? e : fo(e),
        t
      ];
    },
    useSyncExternalStore: Xm,
    useId: Sg,
    useHostTransitionStatus: hc,
    useFormState: ig,
    useActionState: ig,
    useOptimistic: function(e, t) {
      var n = vt();
      return Jm(n, Je, e, t);
    },
    useMemoCache: oc,
    useCacheRefresh: Eg,
    useEffectEvent: cg
  }, K0 = {
    readContext: jt,
    use: Gr,
    useCallback: hg,
    useContext: jt,
    useEffect: fc,
    useImperativeHandle: gg,
    useInsertionEffect: fg,
    useLayoutEffect: dg,
    useMemo: pg,
    useReducer: sc,
    useRef: sg,
    useState: function() {
      return sc(pa);
    },
    useDebugValue: dc,
    useDeferredValue: function(e, t) {
      var n = vt();
      return Je === null ? mc(n, e, t) : vg(
        n,
        Je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = sc(pa)[0], t = vt().memoizedState;
      return [
        typeof e == "boolean" ? e : fo(e),
        t
      ];
    },
    useSyncExternalStore: Xm,
    useId: Sg,
    useHostTransitionStatus: hc,
    useFormState: rg,
    useActionState: rg,
    useOptimistic: function(e, t) {
      var n = vt();
      return Je !== null ? Jm(n, Je, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: oc,
    useCacheRefresh: Eg,
    useEffectEvent: cg
  };
  function vc(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : R({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var yc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = yn(), s = $a(l);
      s.payload = t, n != null && (s.callback = n), t = Ua(e, s, l), t !== null && (un(t, e, l), oo(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = yn(), s = $a(l);
      s.tag = 1, s.payload = t, n != null && (s.callback = n), t = Ua(e, s, l), t !== null && (un(t, e, l), oo(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = yn(), l = $a(n);
      l.tag = 2, t != null && (l.callback = t), t = Ua(e, l, n), t !== null && (un(t, e, n), oo(t, e, n));
    }
  };
  function Mg(e, t, n, l, s, u, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, p) : t.prototype && t.prototype.isPureReactComponent ? !Ji(n, l) || !Ji(s, u) : !0;
  }
  function kg(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && yc.enqueueReplaceState(t, t.state, null);
  }
  function Sl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var l in t)
        l !== "ref" && (n[l] = t[l]);
    }
    if (e = e.defaultProps) {
      n === t && (n = R({}, n));
      for (var s in e)
        n[s] === void 0 && (n[s] = e[s]);
    }
    return n;
  }
  function Dg(e) {
    Cr(e);
  }
  function Og(e) {
    console.error(e);
  }
  function wg(e) {
    Cr(e);
  }
  function Fr(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Rg(e, t, n) {
    try {
      var l = e.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function bc(e, t, n) {
    return n = $a(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Fr(e, t);
    }, n;
  }
  function jg(e) {
    return e = $a(e), e.tag = 3, e;
  }
  function zg(e, t, n, l) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = l.value;
      e.payload = function() {
        return s(u);
      }, e.callback = function() {
        Rg(t, n, l);
      };
    }
    var p = n.stateNode;
    p !== null && typeof p.componentDidCatch == "function" && (e.callback = function() {
      Rg(t, n, l), typeof s != "function" && (Ya === null ? Ya = /* @__PURE__ */ new Set([this]) : Ya.add(this));
      var x = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function F0(e, t, n, l, s) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && ml(
        t,
        n,
        s,
        !0
      ), n = zt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Qt === null ? vs() : n.alternate === null && gt === 0 && (gt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = s, l === $r ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), af(e, l, s)), !1;
          case 22:
            return n.flags |= 65536, l === $r ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), af(e, l, s)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return af(e, l, s), vs(), !1;
    }
    if (we)
      return t = zt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, l !== Bu && (e = Error(r(422), { cause: l }), to(Tn(e, n)))) : (l !== Bu && (t = Error(r(423), {
        cause: l
      }), to(
        Tn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, l = Tn(l, n), s = bc(
        e.stateNode,
        l,
        s
      ), Ku(e, s), gt !== 4 && (gt = 2)), !1;
    var u = Error(r(520), { cause: l });
    if (u = Tn(u, n), So === null ? So = [u] : So.push(u), gt !== 4 && (gt = 2), t === null) return !0;
    l = Tn(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = s & -s, n.lanes |= e, e = bc(n.stateNode, l, e), Ku(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ya === null || !Ya.has(u))))
            return n.flags |= 65536, s &= -s, n.lanes |= s, s = jg(s), zg(
              s,
              e,
              n,
              l
            ), Ku(n, s), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var xc = Error(r(461)), Et = !1;
  function Tt(e, t, n, l) {
    t.child = e === null ? Bm(t, null, n, l) : bl(
      t,
      e.child,
      n,
      l
    );
  }
  function $g(e, t, n, l, s) {
    n = n.render;
    var u = t.ref;
    if ("ref" in l) {
      var p = {};
      for (var x in l)
        x !== "ref" && (p[x] = l[x]);
    } else p = l;
    return gl(t), l = nc(
      e,
      t,
      n,
      p,
      u,
      s
    ), x = ac(), e !== null && !Et ? (lc(e, t, s), va(e, t, s)) : (we && x && kr(t), t.flags |= 1, Tt(e, t, l, s), t.child);
  }
  function Ug(e, t, n, l, s) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !zu(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, Lg(
        e,
        t,
        u,
        l,
        s
      )) : (e = Nr(
        n.type,
        null,
        l,
        t,
        t.mode,
        s
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Mc(e, s)) {
      var p = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Ji, n(p, l) && e.ref === t.ref)
        return va(e, t, s);
    }
    return t.flags |= 1, e = fa(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Lg(e, t, n, l, s) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Ji(u, l) && e.ref === t.ref)
        if (Et = !1, t.pendingProps = l = u, Mc(e, s))
          (e.flags & 131072) !== 0 && (Et = !0);
        else
          return t.lanes = e.lanes, va(e, t, s);
    }
    return Sc(
      e,
      t,
      n,
      l,
      s
    );
  }
  function Bg(e, t, n, l) {
    var s = l.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, e !== null) {
          for (l = t.child = e.child, s = 0; l !== null; )
            s = s | l.lanes | l.childLanes, l = l.sibling;
          l = s & ~u;
        } else l = 0, t.child = null;
        return Hg(
          e,
          t,
          u,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && jr(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? Im(t, u) : Zu(), Vm(t);
      else
        return l = t.lanes = 536870912, Hg(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          l
        );
    } else
      u !== null ? (jr(t, u.cachePool), Im(t, u), Ha(), t.memoizedState = null) : (e !== null && jr(t, null), Zu(), Ha());
    return Tt(e, t, s, n), t.child;
  }
  function go(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Hg(e, t, n, l, s) {
    var u = Yu();
    return u = u === null ? null : { parent: xt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && jr(t, null), Zu(), Vm(t), e !== null && ml(e, t, l, !0), t.childLanes = s, null;
  }
  function Zr(e, t) {
    return t = Jr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function qg(e, t, n) {
    return bl(t, e.child, null, n), e = Zr(t, t.pendingProps), e.flags |= 2, gn(t), t.memoizedState = null, e;
  }
  function Z0(e, t, n) {
    var l = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (we) {
        if (l.mode === "hidden")
          return e = Zr(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, go(null, e);
        if (Wu(t), (e = at) ? (e = mp(
          e,
          kn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: Qn, overflow: Kn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = _m(e), n.return = t, t.child = n, kt = t, at = null)) : e = null, e === null) throw wa(t);
        return t.lanes = 536870912, null;
      }
      return Zr(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var p = u.dehydrated;
      if (Wu(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = qg(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (Et || ml(e, t, n, !1), s = (n & e.childLanes) !== 0, Et || s) {
        if (La.current === null) {
          if (l = nt, l !== null && (p = qi(l, n), p !== 0 && p !== u.retryLane))
            throw u.retryLane = p, ul(e, p), un(l, e, p), xc;
          vs();
        }
        t = qg(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, at = On(p.nextSibling), kt = t, we = !0, Oa = null, kn = !1, e !== null && Nm(t, e), t = Zr(t, l), t.flags |= 134221824;
      return t;
    }
    return e = fa(e.child, {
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
        throw Error(r(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Sc(e, t, n, l, s) {
    return gl(t), n = nc(
      e,
      t,
      n,
      l,
      void 0,
      s
    ), l = ac(), e !== null && !Et ? (lc(e, t, s), va(e, t, s)) : (we && l && kr(t), t.flags |= 1, Tt(e, t, n, s), t.child);
  }
  function Ig(e, t, n, l, s, u) {
    return gl(t), t.updateQueue = null, n = Ym(
      t,
      l,
      n,
      s
    ), Gm(e), l = ac(), e !== null && !Et ? (lc(e, t, u), va(e, t, u)) : (we && l && kr(t), t.flags |= 1, Tt(e, t, n, u), t.child);
  }
  function Vg(e, t, n, l, s) {
    if (gl(t), t.stateNode === null) {
      var u = Fl, p = n.contextType;
      typeof p == "object" && p !== null && (u = jt(p)), u = new n(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = yc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, Pu(t), p = n.contextType, u.context = typeof p == "object" && p !== null ? jt(p) : Fl, u.state = t.memoizedState, p = n.getDerivedStateFromProps, typeof p == "function" && (vc(
        t,
        n,
        p,
        l
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (p = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), p !== u.state && yc.enqueueReplaceState(u, u.state, null), so(t, l, u, s), ro(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var x = t.memoizedProps, M = Sl(n, x);
      u.props = M;
      var L = u.context, G = n.contextType;
      p = Fl, typeof G == "object" && G !== null && (p = jt(G));
      var J = n.getDerivedStateFromProps;
      G = typeof J == "function" || typeof u.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, G || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (x || L !== p) && kg(
        t,
        u,
        l,
        p
      ), za = !1;
      var z = t.memoizedState;
      u.state = z, so(t, l, u, s), ro(), L = t.memoizedState, x || z !== L || za ? (typeof J == "function" && (vc(
        t,
        n,
        J,
        l
      ), L = t.memoizedState), (M = za || Mg(
        t,
        n,
        M,
        l,
        z,
        L,
        p
      )) ? (G || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = L), u.props = l, u.state = L, u.context = p, l = M) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, Qu(e, t), p = t.memoizedProps, G = Sl(n, p), u.props = G, J = t.pendingProps, z = u.context, L = n.contextType, M = Fl, typeof L == "object" && L !== null && (M = jt(L)), x = n.getDerivedStateFromProps, (L = typeof x == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (p !== J || z !== M) && kg(
        t,
        u,
        l,
        M
      ), za = !1, z = t.memoizedState, u.state = z, so(t, l, u, s), ro();
      var V = t.memoizedState;
      p !== J || z !== V || za || e !== null && e.dependencies !== null && wr(e.dependencies) ? (typeof x == "function" && (vc(
        t,
        n,
        x,
        l
      ), V = t.memoizedState), (G = za || Mg(
        t,
        n,
        G,
        l,
        z,
        V,
        M
      ) || e !== null && e.dependencies !== null && wr(e.dependencies)) ? (L || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, V, M), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        V,
        M
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = V), u.props = l, u.state = V, u.context = M, l = G) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, oi(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = bl(
      t,
      e.child,
      null,
      s
    ), t.child = bl(
      t,
      null,
      n,
      s
    )) : Tt(e, t, n, s), t.memoizedState = u.state, e = t.child) : e = va(
      e,
      t,
      s
    ), e;
  }
  function Gg(e, t, n, l) {
    return fl(), t.flags |= 256, Tt(e, t, n, l), t.child;
  }
  var Ec = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Cc(e) {
    return { baseLanes: e, cachePool: Rm() };
  }
  function _c(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= vn), e;
  }
  function Yg(e, t, n) {
    var l = t.pendingProps, s = !1, u = (t.flags & 128) !== 0, p;
    if ((p = u) || (p = e !== null && e.memoizedState === null ? !1 : ($t.current & 2) !== 0), p && (s = !0, t.flags &= -129), p = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (we) {
        if (s ? Ba(t) : Ha(), (e = at) ? (e = mp(
          e,
          kn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Da !== null ? { id: Qn, overflow: Kn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = _m(e), n.return = t, t.child = n, kt = t, at = null)) : e = null, e === null) throw wa(t);
        return _f(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, s ? (Ha(), s = t.mode, u = Jr(
        { mode: "hidden", children: u },
        s
      ), l = cl(
        l,
        s,
        n,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = Cc(n), l.childLanes = _c(
        e,
        p,
        n
      ), t.memoizedState = Ec, go(null, l)) : (Ba(t), Ac(t, u));
    }
    var x = e.memoizedState;
    if (x !== null) {
      var M = x.dehydrated;
      if (M !== null)
        return J0(
          e,
          t,
          u,
          p,
          l,
          M,
          x,
          n
        );
    }
    return s ? (Ha(), s = l.fallback, u = t.mode, x = e.child, M = x.sibling, l = fa(x, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = x.subtreeFlags & 1206910976, M !== null ? s = fa(M, s) : (s = cl(
      s,
      u,
      n,
      null
    ), s.flags |= 2), s.return = t, l.return = t, l.sibling = s, t.child = l, go(null, l), l = t.child, s = e.child.memoizedState, s === null ? s = Cc(n) : (u = s.cachePool, u !== null ? (x = xt._currentValue, u = u.parent !== x ? { parent: x, pool: x } : u) : u = Rm(), s = {
      baseLanes: s.baseLanes | n,
      cachePool: u
    }), l.memoizedState = s, l.childLanes = _c(
      e,
      p,
      n
    ), t.memoizedState = Ec, go(e.child, l)) : (Ba(t), n = e.child, e = n.sibling, n = fa(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (p = t.deletions, p === null ? (t.deletions = [e], t.flags |= 16) : p.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function Ac(e, t) {
    return t = Jr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Jr(e, t) {
    return e = ln(22, e, null, t), e.lanes = 0, e;
  }
  function Wr(e, t, n) {
    return bl(t, e.child, null, n), e = Ac(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function J0(e, t, n, l, s, u, p, x) {
    if (n)
      return t.flags & 256 ? (Ba(t), t.flags &= -257, Wr(
        e,
        t,
        x
      )) : t.memoizedState !== null ? (Ha(), t.child = e.child, t.flags |= 128, null) : (Ha(), u = s.fallback, p = t.mode, s = Jr(
        { mode: "visible", children: s.children },
        p
      ), u = cl(
        u,
        p,
        x,
        null
      ), u.flags |= 2, s.return = t, u.return = t, s.sibling = u, t.child = s, bl(t, e.child, null, x), s = t.child, s.memoizedState = Cc(x), s.childLanes = _c(
        e,
        l,
        x
      ), t.memoizedState = Ec, go(null, s));
    if (Ba(t), _f(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var M = l.dgst;
      return l = M, l !== "" && (s = Error(r(419)), s.stack = "", s.digest = l, to({ value: s, source: null, stack: null })), Wr(
        e,
        t,
        x
      );
    }
    if (Et || ml(e, t, x, !1), l = (x & e.childLanes) !== 0, Et || l) {
      if (La.current !== null)
        return Wr(
          e,
          t,
          x
        );
      if (l = nt, l !== null && (s = qi(
        l,
        x
      ), s !== 0 && s !== p.retryLane))
        throw p.retryLane = s, ul(e, s), un(l, e, s), xc;
      return Cf(u) || vs(), Wr(
        e,
        t,
        x
      );
    }
    return Cf(u) ? (t.flags |= 192, t.child = e.child, null) : (e = p.treeContext, at = On(u.nextSibling), kt = t, we = !0, Oa = null, kn = !1, e !== null && Nm(t, e), t = Ac(
      t,
      s.children
    ), t.flags |= 134221824, t);
  }
  function Xg(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Or(e.return, t, n);
  }
  function Pg(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Hr(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function es(e, t, n, l, s, u) {
    var p = e.memoizedState;
    p === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: n,
      tailMode: s,
      treeForkCount: u
    } : (p.isBackwards = t, p.rendering = null, p.renderingStartTime = 0, p.last = l, p.tail = n, p.tailMode = s, p.treeForkCount = u);
  }
  function Tc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Nc(e, t, n) {
    var l = t.pendingProps, s = l.revealOrder, u = l.tail;
    l = l.children;
    var p = $t.current;
    if (t.flags & 128)
      return uo(t, p), null;
    var x = (p & 2) !== 0;
    if (x ? (p = p & 1 | 2, t.flags |= 128) : p &= 1, uo(t, p), s === "backwards" && e !== null ? (Tc(e), Tt(e, t, l, n), Tc(e)) : Tt(e, t, l, n), l = we ? eo : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Xg(e, n, t);
        else if (e.tag === 19)
          Xg(e, n, t);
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
        n = Pg(t.child), n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null, Tc(t)), es(
          t,
          !0,
          s,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && Hr(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = n, n = s, s = e;
        }
        es(
          t,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "together":
        es(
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
        n = Pg(t.child), n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), es(
          t,
          !1,
          s,
          n,
          u,
          l
        );
    }
    return t.child;
  }
  function Qg(e, t, n) {
    var l = t.pendingProps;
    return Ra(t, t.type, l.value), Tt(e, t, l.children, n), t.child;
  }
  function va(e, t, n) {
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
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, n = fa(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = fa(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Mc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && wr(e)));
  }
  function W0(e, t, n) {
    switch (t.tag) {
      case 3:
        Xn(t, t.stateNode.containerInfo), Ra(t, xt, e.memoizedState.cache), fl();
        break;
      case 27:
      case 5:
        nn(t);
        break;
      case 4:
        Xn(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Wu(t), null;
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
          var s = t.child.childLanes;
          return l || (n & s) !== 0 ? Yg(e, t, n) : (Ba(t), e = va(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        Ba(t);
        break;
      case 19:
        if (t.flags & 128)
          return Nc(
            e,
            t,
            n
          );
        if (s = (e.flags & 128) !== 0, l = (n & t.childLanes) !== 0, l || (ml(
          e,
          t,
          n,
          !1
        ), l = (n & t.childLanes) !== 0), s) {
          if (l)
            return Nc(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), uo(t, $t.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Bg(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        Ra(t, xt, e.memoizedState.cache);
    }
    return va(e, t, n);
  }
  function Kg(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Et = !0;
      else {
        if (!Mc(e, n) && (t.flags & 128) === 0)
          return Et = !1, W0(
            e,
            t,
            n
          );
        Et = (e.flags & 131072) !== 0;
      }
    else
      Et = !1, we && (t.flags & 1048576) !== 0 && Tm(t, eo, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = vl(t.elementType), t.type = e, typeof e == "function")
            zu(e) ? (l = Sl(e, l), t.tag = 1, t = Vg(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = Sc(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === F) {
                t.tag = 11, t = $g(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (s === fe) {
                t.tag = 14, t = Ug(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (s === ue) {
                t.tag = 10, t.type = e, t = Qg(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = me(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Sc(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return l = t.type, s = Sl(
          l,
          t.pendingProps
        ), Vg(
          e,
          t,
          l,
          s,
          n
        );
      case 3:
        e: {
          if (Xn(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          s = u.element, Qu(e, t), so(t, l, null, n);
          var p = t.memoizedState;
          if (l = p.cache, Ra(t, xt, l), l !== u.cache && Iu(
            t,
            [xt],
            n,
            !0
          ), ro(), l = p.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: p.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Gg(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== s) {
              s = Tn(
                Error(r(424)),
                t
              ), to(s), t = Gg(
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
              for (at = On(e.firstChild), kt = t, we = !0, Oa = null, kn = !0, n = Bm(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (fl(), l === s) {
              t = va(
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
        return oi(e, t), e === null ? (n = xp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : we || (t.stateNode = Wh(
          t.type,
          t.pendingProps,
          ht.current,
          t
        )) : t.memoizedState = xp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return nn(t), e === null && we && (l = t.stateNode = pp(
          t.type,
          t.pendingProps,
          ht.current
        ), kt = t, kn = !0, s = at, Qa(t.type) ? (Af = s, at = On(l.firstChild)) : at = s), Tt(
          e,
          t,
          t.pendingProps.children,
          n
        ), oi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && we && ((s = l = at) && (l = Pb(
          l,
          t.type,
          t.pendingProps,
          kn
        ), l !== null ? (t.stateNode = l, kt = t, at = On(l.firstChild), kn = !1, s = !0) : s = !1), s || wa(t)), nn(t), s = t.type, u = t.pendingProps, p = e !== null ? e.memoizedProps : null, l = u.children, pf(s, u) ? l = null : p !== null && pf(s, p) && (t.flags |= 32), t.memoizedState !== null && (s = nc(
          e,
          t,
          I0,
          null,
          null,
          n
        ), _i._currentValue = s), oi(e, t), Tt(e, t, l, n), t.child;
      case 6:
        return e === null && we && ((e = n = at) && (n = Qb(
          n,
          t.pendingProps,
          kn
        ), n !== null ? (t.stateNode = n, kt = t, at = null, e = !0) : e = !1), e || wa(t)), null;
      case 13:
        return Yg(e, t, n);
      case 4:
        return Xn(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = bl(
          t,
          null,
          l,
          n
        ) : Tt(e, t, l, n), t.child;
      case 11:
        return $g(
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
        return Qg(e, t, n);
      case 9:
        return s = t.type._context, l = t.pendingProps.children, gl(t), s = jt(s), l = l(s), t.flags |= 1, Tt(e, t, l, n), t.child;
      case 14:
        return Ug(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Lg(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Nc(e, t, n);
      case 31:
        return Z0(e, t, n);
      case 22:
        return Bg(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return gl(t), l = jt(xt), e === null ? (s = Yu(), s === null && (s = nt, u = Vu(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= n), s = u), t.memoizedState = { parent: l, cache: s }, Pu(t), Ra(t, xt, s)) : ((e.lanes & n) !== 0 && (Qu(e, t), so(t, null, null, n), ro()), s = e.memoizedState, u = t.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), Ra(t, xt, l)) : (l = u.cache, Ra(t, xt, l), l !== s.cache && Iu(
          t,
          [xt],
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : we && kr(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : oi(e, t), Tt(e, t, l.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function ya(e) {
    e.flags |= 4;
  }
  function kc(e, t, n, l, s) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? _p(t, l) : _p(t, l) && (l.src !== n.src || l.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Dh()) e.flags |= 8192;
        else
          throw yl = $r, Xu;
    } else e.flags &= -16777217;
  }
  function Fg(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Ap(t))
      if (Dh()) e.flags |= 8192;
      else
        throw yl = $r, Xu;
  }
  function ts(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? rt() : 536870912, e.lanes |= t, fi |= t);
  }
  function ho(e, t) {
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
      for (var s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, l |= s.subtreeFlags & 1206910976, l |= s.flags & 1206910976, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, l |= s.subtreeFlags, l |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function eb(e, t, n) {
    var l = t.pendingProps;
    switch (Lu(t), t.tag) {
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
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ga(xt), Sn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Wl(t) ? ya(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Hu())), lt(t), null;
      case 26:
        var s = t.type, u = t.memoizedState;
        return e === null ? (ya(t), u !== null ? (lt(t), Fg(t, u)) : (lt(t), kc(
          t,
          s,
          null,
          l,
          n
        ))) : u ? u !== e.memoizedState ? (ya(t), lt(t), Fg(t, u)) : (lt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ya(t), lt(t), kc(
          t,
          s,
          e,
          l,
          n
        )), null;
      case 27:
        if (_e(t), n = ht.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ya(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return lt(t), t.subtreeFlags &= -33554433, null;
          }
          e = Nt.current, Wl(t) ? Mm(t) : (e = pp(s, l, n), t.stateNode = e, ya(t));
        }
        return lt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (_e(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ya(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return lt(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Nt.current, Wl(t))
            Mm(t);
          else {
            var p = To(
              ht.current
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
            u[At] = t, u[tt] = l;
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
            e: switch (Lt(u, s, l), s) {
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
        return lt(t), t.subtreeFlags &= -33554433, kc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && ya(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = ht.current, Wl(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, s = kt, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            e[At] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || Kh(e.nodeValue, n)), e || wa(t, !0);
          } else
            e = To(e).createTextNode(
              l
            ), e[At] = t, t.stateNode = e;
        }
        return lt(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Wl(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[At] = t;
            } else
              fl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            lt(t), e = !1;
          } else
            n = Hu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (gn(t), t) : (gn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return lt(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = Wl(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(r(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(r(317));
              s[At] = t;
            } else
              fl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            lt(t), s = !1;
          } else
            s = Hu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (gn(t), t) : (gn(t), null);
        }
        return gn(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== s && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), ts(t, t.updateQueue), lt(t), null);
      case 4:
        return Sn(), e === null && ff(t.stateNode.containerInfo), t.flags |= 67108864, lt(t), null;
      case 10:
        return ga(t.type), lt(t), null;
      case 19:
        if (ec(t), l = t.memoizedState, l === null) return lt(t), null;
        if (s = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (s) ho(l, !1);
          else {
            if (gt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Hr(e), u !== null) {
                  for (t.flags |= 128, ho(l, !1), e = u.updateQueue, t.updateQueue = e, ts(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Cm(n, e), n = n.sibling;
                  return uo(
                    t,
                    $t.current & 1 | 2
                  ), we && da(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Xt() > ms && (t.flags |= 128, s = !0, ho(l, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = Hr(u), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, ts(t, e), ho(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !we)
                return lt(t), null;
            } else
              2 * Xt() - l.renderingStartTime > ms && n !== 536870912 && (t.flags |= 128, s = !0, ho(l, !1), t.lanes = 4194304);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Xt(), e.sibling = null, u = $t.current, u = s ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !n || we ? uo(t, u) : (n = u, Me(zt, t), Me($t, n), Qt === null && (Qt = t)), we && da(t, l.treeForkCount), e;
        }
        return lt(t), null;
      case 22:
      case 23:
        return gn(t), Ju(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (lt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : lt(t), n = t.updateQueue, n !== null && ts(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && Pe(pl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ga(xt), lt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, lt(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function tb(e, t) {
    switch (Lu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ga(xt), Sn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return _e(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (gn(t), t.alternate === null)
            throw Error(r(340));
          fl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (gn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          fl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ec(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sn(), null;
      case 10:
        return ga(t.type), null;
      case 22:
      case 23:
        return gn(t), Ju(), e !== null && Pe(pl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ga(xt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Zg(e, t) {
    switch (Lu(t), t.tag) {
      case 3:
        ga(xt), Sn();
        break;
      case 26:
      case 27:
      case 5:
        _e(t);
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
        ec(t);
        break;
      case 10:
        ga(t.type);
        break;
      case 22:
      case 23:
        gn(t), Ju(), e !== null && Pe(pl);
        break;
      case 24:
        ga(xt);
    }
  }
  function po(e, t) {
    try {
      var n = t.updateQueue, l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var s = l.next;
        n = s;
        do {
          if ((n.tag & e) === e) {
            l = void 0;
            var u = n.create, p = n.inst;
            l = u(), p.destroy = l;
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (x) {
      Fe(t, t.return, x);
    }
  }
  function qa(e, t, n) {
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
              var M = n, L = x;
              try {
                L();
              } catch (G) {
                Fe(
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
      Fe(t, t.return, G);
    }
  }
  function Jg(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        qm(t, n);
      } catch (l) {
        Fe(e, e.return, l);
      }
    }
  }
  function Wg(e, t, n) {
    n.props = Sl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      Fe(e, t, l);
    }
  }
  function Fn(e, t) {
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
            var s = e.stateNode, u = ua(e.memoizedProps, s);
            (s.ref === null || s.ref.name !== u) && (s.ref = op(u)), l = s.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var p = new bn(e);
              y(
                e.child,
                !1,
                Yb,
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
        typeof n == "function" ? e.refCleanup = n(l) : n.current = l;
      }
    } catch (x) {
      Fe(e, t, x);
    }
  }
  function Ut(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (s) {
          Fe(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          Fe(e, t, s);
        }
      else n.current = null;
  }
  function ns(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        dp(
          e.stateNode,
          t[n]
        );
  }
  function eh(e) {
    for (var t = e.return; t !== null && (Oc(t) && dp(e.stateNode, t.stateNode), !Dc(t)); )
      t = t.return;
  }
  function vo(e) {
    for (var t = e.return; t !== null && (Oc(t) && Xb(e.stateNode, t.stateNode), !Dc(t)); )
      t = t.return;
  }
  function Dc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Oc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function wc(e) {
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
    } catch (s) {
      Fe(e, e.return, s);
    }
  }
  function Rc(e, t, n) {
    try {
      var l = e.stateNode;
      Nb(l, e.type, n, t), l[tt] = t;
    } catch (s) {
      Fe(e, e.return, s);
    }
  }
  function th(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Qa(e.type) || e.tag === 4;
  }
  function jc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || th(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Qa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function zc(e, t, n, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(s, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(s), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Pn)), ns(e, l), Ge = !0;
    else if (s !== 4 && (s === 27 && (ns(e, l), l = null, Qa(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (zc(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        zc(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function as(e, t, n, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? n.insertBefore(s, t) : n.appendChild(s), ns(e, l), Ge = !0;
    else if (s !== 4 && (s === 27 && (ns(e, l), l = null, Qa(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (as(
        e,
        t,
        n,
        l
      ), e = e.sibling; e !== null; )
        as(
          e,
          t,
          n,
          l
        ), e = e.sibling;
  }
  function nh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      Lt(t, l, n), t[At] = e, t[tt] = n;
    } catch (u) {
      Fe(e, e.return, u);
    }
  }
  var ls = !1, hn = null;
  function ah(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ls = !0);
  }
  var Zn = null;
  function lh() {
    var e = Zn;
    return Zn = null, e;
  }
  var on = 0;
  function ri(e, t, n, l, s) {
    return on = 0, ih(
      e.child,
      t,
      n,
      l,
      s
    );
  }
  function ih(e, t, n, l, s) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (l !== null) {
          var x = bf(p);
          l.push(x), x.view && (u = !0);
        } else
          u || bf(p).view && (u = !0);
        ls = !0, lp(
          p,
          on === 0 ? t : t + "_" + on,
          n
        ), on++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s || ih(
        e.child,
        t,
        n,
        l,
        s
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Jn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? ip(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Jn(
        e.child,
        t
      )), e = e.sibling;
  }
  function is(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (is(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var n = t.name;
          t = ca(t.default, t.share), t !== "none" && (ri(
            e,
            n,
            t,
            null,
            !1
          ) || Jn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function $c(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, l = e.memoizedProps, s = ua(l, n), u = ca(
        l.default,
        n.paired ? l.share : l.enter
      );
      u !== "none" ? ri(e, s, u, null, !1) ? (is(e), n.paired || t || hi(e, l.onEnter)) : Jn(e.child, !1) : is(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        $c(e, t), e = e.sibling;
    else is(e);
  }
  function Uc(e) {
    if (hn !== null && hn.size !== 0) {
      var t = hn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, l = n.name;
              if (l != null && l !== "auto") {
                var s = t.get(l);
                if (s !== void 0) {
                  var u = ca(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (ri(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, s.paired = u, u.paired = s, hi(e, n.onShare)) : Jn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            Uc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Lc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = ua(t, e.stateNode), l = hn !== null ? hn.get(n) : void 0, s = ca(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      s !== "none" && (ri(e, n, s, null, !1) ? l !== void 0 ? (s = e.stateNode, l.paired = s, s.paired = l, hn.delete(n), hi(e, t.onShare)) : hi(e, t.onExit) : Jn(e.child, !1)), hn !== null && Uc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Lc(e), e = e.sibling;
    else
      hn !== null && Uc(e);
  }
  function oh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = ua(t, e.stateNode);
        t = ca(t.default, t.update), e.flags &= -5, t !== "none" && ri(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && oh(e);
      e = e.sibling;
    }
  }
  function Bc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Jn(e.child, !1));
          }
          Bc(e);
        }
        e = e.sibling;
      }
  }
  function os(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Jn(e.child, !1), Bc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        os(e), e = e.sibling;
    else Bc(e);
  }
  function rh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Jn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && rh(e), e = e.sibling;
  }
  function Hc(e, t, n, l, s, u, p) {
    for (var x = !1; t !== null; ) {
      if (t.tag === 5) {
        var M = t.stateNode;
        if (u !== null && on < u.length) {
          var L = u[on], G = bf(M);
          (L.view || G.view) && (x = !0);
          var J;
          if (J = (e.flags & 4) === 0)
            if (G.clip) J = !0;
            else {
              J = L.rect;
              var z = G.rect;
              J = J.y !== z.y || J.x !== z.x || J.height !== z.height || J.width !== z.width;
            }
          J && (e.flags |= 4), G.abs ? G = !L.abs : (L = L.rect, G = G.rect, G = L.height !== G.height || L.width !== G.width), G && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && lp(
          M,
          on === 0 ? n : n + "_" + on,
          s
        ), x && (e.flags & 4) !== 0 || (Zn === null && (Zn = []), Zn.push(
          M,
          on === 0 ? l : l + "_" + on,
          t.memoizedProps
        )), on++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && p ? e.flags |= t.flags & 32 : Hc(
        e,
        t.child,
        n,
        l,
        s,
        u,
        p
      ) && (x = !0));
      t = t.sibling;
    }
    return x;
  }
  function sh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, l = e.stateNode, s = ua(n, l), u = ca(n.default, n.update), p;
        p = e.memoizedState, e.memoizedState = null, l = e;
        var x = e.child;
        on = 0, s = Hc(
          l,
          x,
          s,
          s,
          u,
          p,
          !1
        ), (e.flags & 4) !== 0 && s && hi(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && sh(e);
      e = e.sibling;
    }
  }
  var Dt = !1, Qe = !1, Wn = !1, qc = !1, uh = typeof WeakSet == "function" ? WeakSet : Set, Ot = null, ea = !1, yo = !1, rs = !1, Ic = !1;
  function nb(e, t, n) {
    if (e = e.containerInfo, gf = Ai, e = mm(e), Mu(e)) {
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
            var x = 0, M = -1, L = -1, G = 0, J = 0, z = e, V = null;
            t: for (; ; ) {
              for (var ce; z !== l || u !== 0 && z.nodeType !== 3 || (M = x + u), z !== p || s !== 0 && z.nodeType !== 3 || (L = x + s), z.nodeType === 3 && (x += z.nodeValue.length), (ce = z.firstChild) !== null; )
                V = z, z = ce;
              for (; ; ) {
                if (z === e) break t;
                if (V === l && ++G === u && (M = x), V === p && ++J === s && (L = x), (ce = z.nextSibling) !== null) break;
                z = V, V = z.parentNode;
              }
              z = ce;
            }
            l = M === -1 || L === -1 ? null : { start: M, end: L };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (hf = { focusedElem: e, selectionRange: l }, Ai = !1, n = (n & 335544064) === n, Ot = t, t = n ? 9270 : 1024; Ot !== null; ) {
      if (e = Ot, n && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          n && Lc(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && ah(e), ss(n);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && n && Lc(l), ss(n);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            n && ah(e), ss(n);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, Ot = l) : (n && oh(e), ss(n));
      }
    }
    hn = null;
  }
  function ss(e) {
    for (; Ot !== null; ) {
      var t = Ot, n = e, l = t.alternate, s = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((s & 1024) !== 0 && l !== null) {
            n = void 0, s = l.memoizedProps, l = l.memoizedState;
            var u = t.stateNode;
            try {
              var p = Sl(
                t.type,
                s
              );
              n = u.getSnapshotBeforeUpdate(
                p,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (x) {
              Fe(t, t.return, x);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, n = l.nodeType, n === 9)
              Ef(l);
            else if (n === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ef(l);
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
          n && l !== null && (n = ua(
            l.memoizedProps,
            l.stateNode
          ), s = t.memoizedProps, s = ca(s.default, s.update), s !== "none" && ri(
            l,
            n,
            s,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((s & 1024) !== 0) throw Error(r(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, Ot = l;
        break;
      }
      Ot = t.return;
    }
  }
  function ch(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ta(e, n), l & 4 && po(5, n);
        break;
      case 1:
        if (ta(e, n), l & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (p) {
              Fe(n, n.return, p);
            }
          else {
            var s = Sl(
              n.type,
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
              Fe(
                n,
                n.return,
                p
              );
            }
          }
        l & 64 && Jg(n), l & 512 && Fn(n, n.return);
        break;
      case 3:
        if (ta(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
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
            qm(e, t);
          } catch (p) {
            Fe(n, n.return, p);
          }
        }
        break;
      case 27:
        t === null && l & 4 && nh(n);
      case 26:
      case 5:
        ta(e, n), t === null && l & 4 && wc(n), l & 512 && Fn(n, n.return);
        break;
      case 12:
        ta(e, n);
        break;
      case 31:
        ta(e, n), l & 4 && gh(e, n);
        break;
      case 13:
        ta(e, n), l & 4 && hh(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = gb.bind(
          null,
          n
        ), Kb(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || Dt, !l) {
          var u = t !== null && t.memoizedState !== null || Qe;
          t = Dt, s = Qe, Dt = l, (Qe = u) && !s ? (l = 2, (n.subtreeFlags & 8772) !== 0 && (l |= 1), Bn(
            e,
            n,
            l
          )) : ta(e, n), Dt = t, Qe = s;
        }
        break;
      case 30:
        ta(e, n), l & 512 && Fn(n, n.return);
        break;
      case 7:
        l & 512 && Fn(n, n.return);
      default:
        ta(e, n);
    }
  }
  function Vc(e, t) {
    for (e = e.child; e !== null; )
      fh(e, t), e = e.sibling;
  }
  function fh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var l = n.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var s = e.stateNode, u = e.memoizedProps.style, p = u != null && u.hasOwnProperty("display") ? u.display : null;
            s.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
          }
        } catch (M) {
          Fe(e, e.return, M);
        }
        Gc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ge = !0;
        } catch (M) {
          Fe(e, e.return, M);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          t ? ap(x, !0) : ap(e.stateNode, !1);
        } catch (M) {
          Fe(e, e.return, M);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Vc(e, t);
        break;
      default:
        Vc(e, t);
    }
  }
  function Gc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, l = t;
          switch (n.tag) {
            case 4:
              fh(n, l);
              break e;
            case 22:
              n.memoizedState === null && Gc(n, l);
              break e;
            default:
              Gc(n, l);
          }
        }
        e = e.sibling;
      }
  }
  function dh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, dh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && mr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var st = null, rn = !1;
  function Un(e, t, n) {
    for (n = n.child; n !== null; )
      mh(e, t, n), n = n.sibling;
  }
  function mh(e, t, n) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function")
      try {
        Pt.onCommitFiberUnmount(Na, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Qe || Ut(n, t), Un(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Qe && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Qe || Ut(n, t), vo(n);
        var l = st, s = rn;
        Qa(n.type) && (st = n.stateNode, rn = !1), Un(
          e,
          t,
          n
        ), vp(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), st = l, rn = s;
        break;
      case 5:
        Qe || Ut(n, t), vo(n);
      case 6:
        if (n.tag === 6 && vo(n), l = st, s = rn, st = null, Un(
          e,
          t,
          n
        ), st = l, rn = s, st !== null)
          if (rn)
            try {
              (st.nodeType === 9 ? st.body : st.nodeName === "HTML" ? st.ownerDocument.body : st).removeChild(n.stateNode), Ge = !0;
            } catch (u) {
              Fe(
                n,
                t,
                u
              );
            }
          else
            try {
              st.removeChild(n.stateNode), Ge = !0;
            } catch (u) {
              Fe(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        st !== null && (rn ? (e = st, np(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Ti(e)) : np(st, n.stateNode));
        break;
      case 4:
        l = st, s = rn, st = n.stateNode.containerInfo, rn = !0, Un(
          e,
          t,
          n
        ), st = l, rn = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qa(2, n, t), Qe || qa(4, n, t), Un(
          e,
          t,
          n
        );
        break;
      case 1:
        Qe || (Ut(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && Wg(
          n,
          t,
          l
        )), Un(
          e,
          t,
          n
        );
        break;
      case 21:
        Un(
          e,
          t,
          n
        );
        break;
      case 22:
        Qe = (l = Qe) || n.memoizedState !== null, Un(
          e,
          t,
          n
        ), Qe = l;
        break;
      case 30:
        Ut(n, t), Un(
          e,
          t,
          n
        );
        break;
      case 7:
        Qe || Ut(n, t), Un(
          e,
          t,
          n
        );
        break;
      default:
        Un(
          e,
          t,
          n
        );
    }
  }
  function gh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ti(e);
      } catch (n) {
        Fe(t, t.return, n);
      }
    }
  }
  function hh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ti(e);
      } catch (n) {
        Fe(t, t.return, n);
      }
  }
  function ab(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new uh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new uh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function us(e, t) {
    var n = ab(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var s = hb.bind(null, e, l);
        l.then(s, s);
      }
    });
  }
  function Jt(e, t, n) {
    var l = t.deletions;
    if (l !== null)
      for (var s = 0; s < l.length; s++) {
        var u = l[s], p = e, x = t, M = x;
        e: for (; M !== null; ) {
          switch (M.tag) {
            case 27:
              if (Qa(M.type)) {
                st = M.stateNode, rn = !1;
                break e;
              }
              break;
            case 5:
              st = M.stateNode, rn = !1;
              break e;
            case 3:
            case 4:
              st = M.stateNode.containerInfo, rn = !0;
              break e;
          }
          M = M.return;
        }
        if (st === null) throw Error(r(160));
        mh(p, x, u), st = null, rn = !1, p = u.alternate, p !== null && (p.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ph(t, e, n), t = t.sibling;
  }
  var Ln = null;
  function ph(e, t, n) {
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
        Jt(t, e, n), Wt(e), s & 4 && (qa(3, e, e.return), po(3, e), qa(5, e, e.return));
        break;
      case 1:
        Jt(t, e, n), Wt(e), s & 512 && (Qe || l === null || Ut(l, l.return)), s & 64 && Dt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = Ln, Jt(t, e, n), Wt(e), s & 512 && (Qe || l === null || Ut(l, l.return)), s & 4)
          if (s = l !== null ? l.memoizedState : null, n = e.memoizedState, l === null)
            if (n === null)
              if (e.stateNode === null)
                if (Dt)
                  e.stateNode = Wh(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, s = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        l = s.getElementsByTagName("title")[0], (!l || l[Vi] || l[At] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = s.createElement(t), s.head.insertBefore(
                          l,
                          s.querySelector("head > title")
                        )), Lt(l, t, n), l[At] = e, Mt(l), t = l;
                        break e;
                      case "link":
                        if (u = Cp(
                          "link",
                          "href",
                          s
                        ).get(t + (n.href || ""))) {
                          for (p = 0; p < u.length; p++)
                            if (l = u[p], l.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && l.getAttribute("rel") === (n.rel == null ? null : n.rel) && l.getAttribute("title") === (n.title == null ? null : n.title) && l.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(p, 1);
                              break t;
                            }
                        }
                        l = s.createElement(t), Lt(l, t, n), s.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = Cp(
                          "meta",
                          "content",
                          s
                        ).get(t + (n.content || ""))) {
                          for (p = 0; p < u.length; p++)
                            if (l = u[p], l.getAttribute("content") === (n.content == null ? null : "" + n.content) && l.getAttribute("name") === (n.name == null ? null : n.name) && l.getAttribute("property") === (n.property == null ? null : n.property) && l.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && l.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(p, 1);
                              break t;
                            }
                        }
                        l = s.createElement(t), Lt(l, t, n), s.head.appendChild(l);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    l[At] = e, Mt(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                Dt || kf(u, e.type, e.stateNode);
            else
              e.stateNode = Ep(
                u,
                n,
                e.memoizedProps
              );
          else
            s !== n ? (s === null ? (t = l.stateNode, t === null || Qe || t.parentNode.removeChild(t)) : s.count--, n === null ? Dt || kf(u, e.type, e.stateNode) : Ep(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && Rc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Jt(t, e, n), Wt(e), s & 512 && (Qe || l === null || Ut(l, l.return)), l !== null && s & 4 && Rc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = Wn, Wn = !1, Jt(t, e, n), Wn = u, Wt(e), s & 512 && (Qe || l === null || Ut(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Vl(t, ""), Ge = !0;
          } catch (G) {
            Fe(e, e.return, G);
          }
        }
        s & 4 && e.stateNode != null && (t = e.memoizedProps, Rc(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), s & 1024 && (qc = !0);
        break;
      case 6:
        if (Jt(t, e, n), Wt(e), s & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ge = !0;
          } catch (G) {
            Fe(e, e.return, G);
          }
        }
        break;
      case 3:
        if (Ge = !1, _s = null, u = Ln, Ln = No(t.containerInfo), Jt(t, e, n), Ln = u, Wt(e), s & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Ti(t.containerInfo);
          } catch (G) {
            Fe(e, e.return, G);
          }
        qc && (qc = !1, vh(e)), Ge = !1;
        break;
      case 4:
        s = Wn, Wn = Dt, l = Ud(), u = Ln, Ln = No(
          e.stateNode.containerInfo
        ), Jt(t, e, n), Wt(e), Ln = u, Ge && yo && (rs = !0), Ge = l, Wn = s;
        break;
      case 12:
        Jt(t, e, n), Wt(e);
        break;
      case 31:
        Jt(t, e, n), Wt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, us(e, t)));
        break;
      case 13:
        Jt(t, e, n), Wt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (ds = Xt()), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, us(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, p = l !== null && l.memoizedState !== null;
        var x = Dt, M = Qe, L = Wn;
        Dt = x || u, Wn = L || u, Qe = M || p, Jt(t, e, n), Qe = M, Wn = L, Dt = x, Wt(e), s & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || p || Dt || Qe || (t = p || Qe, n = Dt, l = Qe, Dt = u || Dt, Qe = t, Ia(e, 2), Dt = n, Qe = l), !u && Wn || Vc(e, u)), s & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, us(e, n))));
        break;
      case 19:
        Jt(t, e, n), Wt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, us(e, t)));
        break;
      case 30:
        s & 512 && (Qe || l === null || Ut(l, l.return)), s = Ud(), u = yo, p = (n & 335544064) === n, x = e.memoizedProps, yo = p && ca(
          x.default,
          x.update
        ) !== "none", Jt(t, e, n), Wt(e), p && l !== null && Ge && (e.flags |= 4), yo = u, Ge = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (Qe || l === null || Ut(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Jt(t, e, n), Wt(e);
    }
  }
  function Wt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, l = e.return; l !== null; ) {
          if (th(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var s = e.return; s !== null; ) {
          if (Oc(s)) {
            var u = s.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (Dc(s)) break;
          s = s.return;
        }
        var p = l;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var x = n.stateNode, M = jc(e);
            as(
              e,
              M,
              x,
              p
            );
            break;
          case 5:
            var L = n.stateNode;
            n.flags & 32 && (Vl(L, ""), n.flags &= -33);
            var G = jc(e);
            as(
              e,
              G,
              L,
              p
            );
            break;
          case 3:
          case 4:
            var J = n.stateNode.containerInfo, z = jc(e);
            zc(
              e,
              z,
              J,
              p
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (V) {
        Fe(e, e.return, V);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function vh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        vh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ai = !0, t.reset(), Ai = !1), e = e.sibling;
      }
  }
  function si(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        yh(t, e), t = t.sibling;
    else sh(t);
  }
  function yh(e, t) {
    var n = e.alternate;
    if (n === null) $c(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ic = ea = !1, lh(), si(t, e), !ea && !rs) {
            if (e = Zn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                n = e[l];
                var s = e[l + 1];
                ip(n, e[l + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), Ic = !0;
          }
          Zn = null;
          break;
        case 5:
          si(t, e);
          break;
        case 4:
          l = ea, ea = !1, si(t, e), ea && (rs = !0), ea = l;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? $c(e, !1) : si(t, e));
          break;
        case 30:
          l = ea, s = lh(), ea = !1, si(t, e), ea && (e.flags |= 4);
          var u = e.memoizedProps, p = e.stateNode;
          t = ua(u, p), p = ua(n.memoizedProps, p);
          var x = ca(u.default, u.update);
          x === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, on = 0, t = Hc(
            e,
            n,
            t,
            p,
            x,
            u,
            !0
          ), on !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (hi(
            e,
            e.memoizedProps.onUpdate
          ), Zn = s) : s !== null && (s.push.apply(s, Zn), Zn = s), ea = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          si(t, e);
      }
  }
  function ta(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ch(e, t.alternate, t), t = t.sibling;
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
          Ut(n, n.return);
          var s = n.stateNode;
          typeof s.componentWillUnmount == "function" && Wg(
            n,
            n.return,
            s
          ), Ia(
            n,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && vp(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Ut(n, n.return), n.tag !== 5 && n.tag !== 27 || vo(n), Ia(
            n,
            l
          );
          break;
        case 6:
          vo(n);
          break;
        case 26:
          Ut(n, n.return), s = n.stateNode, n.memoizedState !== null || s === null || Qe || s.parentNode.removeChild(s), Ia(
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
          Ut(n, n.return), Ia(
            n,
            l
          );
          break;
        case 7:
          Ut(n, n.return);
        default:
          Ia(
            n,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Bn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var l = t.alternate, s = e, u = t, p = u.flags, x = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Bn(
            s,
            u,
            n
          ), po(4, u);
          break;
        case 1:
          if (Bn(
            s,
            u,
            n
          ), l = u, s = l.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (G) {
              Fe(l, l.return, G);
            }
          if (l = u, s = l.updateQueue, s !== null) {
            var M = l.stateNode;
            try {
              var L = s.shared.hiddenCallbacks;
              if (L !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < L.length; s++)
                  Hm(L[s], M);
            } catch (G) {
              Fe(l, l.return, G);
            }
          }
          x && p & 64 && Jg(u), Fn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && nh(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || eh(u), Bn(
            s,
            u,
            n
          ), x && l === null && p & 4 && wc(u), Fn(u, u.return);
          break;
        case 6:
          eh(u);
          break;
        case 26:
          M = u.stateNode, u.memoizedState !== null || M === null || Dt || kf(
            No(M.ownerDocument),
            u.type,
            M
          ), Bn(
            s,
            u,
            n
          ), x && l === null && p & 4 && wc(u), Fn(u, u.return);
          break;
        case 12:
          Bn(
            s,
            u,
            n
          );
          break;
        case 31:
          Bn(
            s,
            u,
            n
          ), x && p & 4 && gh(s, u);
          break;
        case 13:
          Bn(
            s,
            u,
            n
          ), x && p & 4 && hh(s, u);
          break;
        case 22:
          u.memoizedState === null && Bn(
            s,
            u,
            n
          ), Fn(u, u.return);
          break;
        case 30:
          Bn(
            s,
            u,
            n
          ), Fn(u, u.return);
          break;
        case 7:
          Fn(u, u.return);
        default:
          Bn(
            s,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Yc(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && no(n));
  }
  function Xc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && no(e));
  }
  function Dn(e, t, n, l) {
    var s = (n & 335544064) === n;
    if (t.subtreeFlags & (s ? 10262 : 10256))
      for (t = t.child; t !== null; )
        bh(
          e,
          t,
          n,
          l
        ), t = t.sibling;
    else s && rh(t);
  }
  function bh(e, t, n, l) {
    var s = (n & 335544064) === n;
    s && t.alternate === null && t.return !== null && t.return.alternate !== null && os(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Dn(
          e,
          t,
          n,
          l
        ), u & 2048 && po(9, t);
        break;
      case 1:
        Dn(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        Dn(
          e,
          t,
          n,
          l
        ), s && Ic && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && no(u)));
        break;
      case 12:
        if (u & 2048) {
          Dn(
            e,
            t,
            n,
            l
          ), u = t.stateNode;
          try {
            var p = t.memoizedProps, x = p.id, M = p.onPostCommit;
            typeof M == "function" && M(
              x,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (L) {
            Fe(t, t.return, L);
          }
        } else
          Dn(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        Dn(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        Dn(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        p = t.stateNode, x = t.alternate, t.memoizedState !== null ? (s && x !== null && x.memoizedState === null && os(x), p._visibility & 2 ? Dn(
          e,
          t,
          n,
          l
        ) : bo(
          e,
          t
        )) : (s && x !== null && x.memoizedState !== null && os(t), p._visibility & 2 ? Dn(
          e,
          t,
          n,
          l
        ) : (p._visibility |= 2, ui(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Yc(x, t);
        break;
      case 24:
        Dn(
          e,
          t,
          n,
          l
        ), u & 2048 && Xc(t.alternate, t);
        break;
      case 30:
        s && (u = t.alternate, u !== null && (Jn(u.child, !0), Jn(t.child, !0))), Dn(
          e,
          t,
          n,
          l
        );
        break;
      default:
        Dn(
          e,
          t,
          n,
          l
        );
    }
  }
  function ui(e, t, n, l, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, p = t, x = n, M = l, L = p.flags;
      switch (p.tag) {
        case 0:
        case 11:
        case 15:
          ui(
            u,
            p,
            x,
            M,
            s
          ), po(8, p);
          break;
        case 23:
          break;
        case 22:
          var G = p.stateNode;
          p.memoizedState !== null ? G._visibility & 2 ? ui(
            u,
            p,
            x,
            M,
            s
          ) : bo(
            u,
            p
          ) : (G._visibility |= 2, ui(
            u,
            p,
            x,
            M,
            s
          )), s && L & 2048 && Yc(
            p.alternate,
            p
          );
          break;
        case 24:
          ui(
            u,
            p,
            x,
            M,
            s
          ), s && L & 2048 && Xc(p.alternate, p);
          break;
        default:
          ui(
            u,
            p,
            x,
            M,
            s
          );
      }
      t = t.sibling;
    }
  }
  function bo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, l = t, s = l.flags;
        switch (l.tag) {
          case 22:
            bo(n, l), s & 2048 && Yc(
              l.alternate,
              l
            );
            break;
          case 24:
            bo(n, l), s & 2048 && Xc(l.alternate, l);
            break;
          default:
            bo(n, l);
        }
        t = t.sibling;
      }
  }
  var El = 8192;
  function Cl(e, t, n) {
    if (e.subtreeFlags & El)
      for (e = e.child; e !== null; )
        xh(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function xh(e, t, n) {
    switch (e.tag) {
      case 26:
        Cl(
          e,
          t,
          n
        ), e.flags & El && (e.memoizedState !== null ? ux(
          n,
          Ln,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Np(n, e)));
        break;
      case 5:
        Cl(
          e,
          t,
          n
        ), e.flags & El && (e = e.stateNode, (t & 335544128) === t && Np(n, e));
        break;
      case 3:
      case 4:
        var l = Ln;
        Ln = No(e.stateNode.containerInfo), Cl(
          e,
          t,
          n
        ), Ln = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = El, El = 16777216, Cl(
          e,
          t,
          n
        ), El = l) : Cl(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & El) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var s = e.stateNode;
          s.paired = null, hn === null && (hn = /* @__PURE__ */ new Map()), hn.set(l, s);
        }
        Cl(
          e,
          t,
          n
        );
        break;
      default:
        Cl(
          e,
          t,
          n
        );
    }
  }
  function Sh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function xo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          Ot = l, Ch(
            l,
            e
          );
        }
      Sh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Eh(e), e = e.sibling;
  }
  function Eh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        xo(e), e.flags & 2048 && qa(9, e, e.return);
        break;
      case 3:
        xo(e);
        break;
      case 12:
        xo(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, cs(e)) : xo(e);
        break;
      default:
        xo(e);
    }
  }
  function cs(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          Ot = l, Ch(
            l,
            e
          );
        }
      Sh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          qa(8, t, t.return), cs(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, cs(t));
          break;
        default:
          cs(t);
      }
      e = e.sibling;
    }
  }
  function Ch(e, t) {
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
          no(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, Ot = l;
      else
        e: for (n = e; Ot !== null; ) {
          l = Ot;
          var s = l.sibling, u = l.return;
          if (dh(l), l === n) {
            Ot = null;
            break e;
          }
          if (s !== null) {
            s.return = u, Ot = s;
            break e;
          }
          Ot = u;
        }
    }
  }
  var lb = {
    getCacheForType: function(e) {
      var t = jt(xt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return jt(xt).controller.signal;
    }
  }, ib = typeof WeakMap == "function" ? WeakMap : Map, Xe = 0, nt = null, je = null, Ue = 0, Ke = 0, pn = null, Va = !1, ci = !1, Pc = !1, ba = 0, gt = 0, Ga = 0, _l = 0, fs = 0, vn = 0, fi = 0, So = null, sn = null, Qc = !1, ds = 0, _h = 0, ms = 1 / 0, gs = null, Ya = null, ft = 0, Hn = null, Al = null, na = 0, Kc = 0, Fc = null, Ah = null, di = null, mi = null, gi = null, Eo = 0, hs = null;
  function yn() {
    return (Xe & 2) !== 0 && Ue !== 0 ? Ue & -Ue : oe.T !== null ? rf() : ll();
  }
  function Th() {
    if (vn === 0)
      if ((Ue & 536870912) === 0 || we) {
        var e = K;
        K <<= 1, (K & 3932160) === 0 && (K = 262144), vn = e;
      } else vn = 536870912;
    return e = zt.current, e !== null && (e.flags |= 32), vn;
  }
  function hi(e, t) {
    if (t != null) {
      var n = e.stateNode, l = n.ref;
      l === null && (l = n.ref = op(
        ua(e.memoizedProps, n)
      )), mi === null && (mi = []), mi.push(t.bind(null, l));
    }
  }
  function un(e, t, n) {
    (e === nt && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null) && (pi(e, 0), Xa(
      e,
      Ue,
      vn,
      !1
    )), Ie(e, n), ((Xe & 2) === 0 || e !== nt) && (e === nt && ((Xe & 2) === 0 && (_l |= n), gt === 4 && Xa(
      e,
      Ue,
      vn,
      !1
    )), aa(e));
  }
  function Nh(e, t, n) {
    if ((Xe & 6) !== 0) throw Error(r(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || $e(e, t), s = l ? sb(e, t) : Jc(e, t, !0), u = l;
    do {
      if (s === 0) {
        ci && !l && Xa(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !ob(n)) {
          s = Jc(e, t, !1), u = !1;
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
              s = So;
              var M = x.current.memoizedState.isDehydrated;
              if (M && (pi(x, p).flags |= 256), p = Jc(
                x,
                p,
                !1
              ), p !== 2 && p !== 6) {
                if (Pc && !M) {
                  x.errorRecoveryDisabledLanes |= u, _l |= u, s = 4;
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
          pi(e, 0), Xa(e, t, 0, !0);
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
              Xa(
                l,
                t,
                vn,
                !Va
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
          if ((t & 62914560) === t && (s = ds + 300 - Xt(), 10 < s)) {
            if (Xa(
              l,
              t,
              vn,
              !Va
            ), Oe(l, 0, !0) !== 0) break e;
            na = t, l.timeoutHandle = yf(
              Mh.bind(
                null,
                l,
                n,
                sn,
                gs,
                Qc,
                t,
                vn,
                _l,
                fi,
                Va,
                u,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          Mh(
            l,
            n,
            sn,
            gs,
            Qc,
            t,
            vn,
            _l,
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
    aa(e);
  }
  function Mh(e, t, n, l, s, u, p, x, M, L, G, J, z, V) {
    e.timeoutHandle = -1;
    var ce = t.subtreeFlags, be = (u & 335544064) === u;
    if (J = null, (be || ce & 8192 || (ce & 16785408) === 16785408) && (J = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Pn
    }, hn = null, xh(
      t,
      u,
      J
    ), be && (ce = J, be = e.containerInfo, be = (be.nodeType === 9 ? be : be.ownerDocument).__reactViewTransition, be != null && (ce.count++, ce.waitingForViewTransition = !0, ce = Do.bind(ce), be.finished.then(ce, ce))), ce = (u & 62914560) === u ? ds - Xt() : (u & 4194048) === u ? _h - Xt() : 0, ce = cx(
      J,
      ce
    ), ce !== null)) {
      na = u, e.cancelPendingCommit = ce(
        $h.bind(
          null,
          e,
          t,
          u,
          n,
          l,
          s,
          p,
          x,
          M,
          L,
          G,
          J,
          null,
          z,
          V
        )
      ), Xa(e, u, p, !L);
      return;
    }
    $h(
      e,
      t,
      u,
      n,
      l,
      s,
      p,
      x,
      M,
      L,
      G,
      J
    );
  }
  function ob(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var s = n[l], u = s.getSnapshot;
          s = s.value;
          try {
            if (!mn(u(), s)) return !1;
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
    t = Re(e, t), t &= ~fs, t &= ~_l, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var u = 31 - Rt(s), p = 1 << u;
      l[u] = -1, s &= ~p;
    }
    n !== 0 && Ll(e, n, t);
  }
  function ps() {
    return (Xe & 6) === 0 ? (Co(0), !1) : !0;
  }
  function Zc() {
    if (je !== null) {
      if (Ke === 0)
        var e = je.return;
      else
        e = je, ma = dl = null, ic(e), ni = null, io = 0, e = je;
      for (; e !== null; )
        Zg(e.alternate, e), e = e.return;
      je = null;
    }
  }
  function pi(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, Db(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), na = 0, Zc(), nt = e, je = n = fa(e.current, null), Ue = t, Ke = 0, pn = null, Va = !1, ci = $e(e, t), Pc = !1, fi = vn = fs = _l = Ga = gt = 0, sn = So = null, Qc = !1, ba = Re(e, t), _r(), n;
  }
  function kh(e, t) {
    ke = null, oe.H = Kr, t === ti || t === zr ? (t = $m(), Ke = 3) : t === Xu ? (t = $m(), Ke = 4) : Ke = t === xc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, pn = t, je === null && (gt = 1, Fr(
      e,
      Tn(t, e.current)
    ));
  }
  function Dh() {
    var e = zt.current;
    return e === null ? !0 : (Ue & 4194048) === Ue ? Qt === null : (Ue & 62914560) === Ue || (Ue & 536870912) !== 0 ? e === Qt : !1;
  }
  function Oh() {
    var e = oe.H;
    return oe.H = Kr, e === null ? Kr : e;
  }
  function wh() {
    var e = oe.A;
    return oe.A = lb, e;
  }
  function vs() {
    gt = 4, Va || (Ue & 4194048) !== Ue && zt.current !== null || (ci = !0), (Ga & 134217727) === 0 && (_l & 134217727) === 0 || nt === null || Xa(
      nt,
      Ue,
      vn,
      !1
    );
  }
  function Jc(e, t, n) {
    var l = Xe;
    Xe |= 2;
    var s = Oh(), u = wh();
    (nt !== e || Ue !== t) && (gs = null, pi(e, t)), t = !1;
    var p = gt;
    e: do
      try {
        if (Ke !== 0 && je !== null) {
          var x = je, M = pn;
          switch (Ke) {
            case 8:
              Zc(), p = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              zt.current === null && (t = !0);
              var L = Ke;
              if (Ke = 0, pn = null, vi(e, x, M, L), n && ci) {
                p = 0;
                break e;
              }
              break;
            default:
              L = Ke, Ke = 0, pn = null, vi(e, x, M, L);
          }
        }
        rb(), p = gt;
        break;
      } catch (G) {
        kh(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ma = dl = null, Xe = l, oe.H = s, oe.A = u, je === null && (nt = null, Ue = 0, _r()), p;
  }
  function rb() {
    for (; je !== null; ) Rh(je);
  }
  function sb(e, t) {
    var n = Xe;
    Xe |= 2;
    var l = Oh(), s = wh();
    nt !== e || Ue !== t ? (gs = null, ms = Xt() + 500, pi(e, t)) : ci = $e(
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
              Ke = 0, pn = null, vi(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (jm(u)) {
                Ke = 0, pn = null, jh(t);
                break;
              }
              t = function() {
                Ke !== 2 && Ke !== 9 || nt !== e || (Ke = 7), aa(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ke = 7;
              break e;
            case 4:
              Ke = 5;
              break e;
            case 7:
              jm(u) ? (Ke = 0, pn = null, jh(t)) : (Ke = 0, pn = null, vi(e, t, u, 7));
              break;
            case 5:
              var p = null;
              switch (je.tag) {
                case 26:
                  p = je.memoizedState;
                case 5:
                case 27:
                  var x = je;
                  if (p ? Ap(p) : x.stateNode.complete) {
                    Ke = 0, pn = null;
                    var M = x.sibling;
                    if (M !== null) je = M;
                    else {
                      var L = x.return;
                      L !== null ? (je = L, ys(L)) : je = null;
                    }
                    break t;
                  }
              }
              Ke = 0, pn = null, vi(e, t, u, 5);
              break;
            case 6:
              Ke = 0, pn = null, vi(e, t, u, 6);
              break;
            case 8:
              Zc(), gt = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        ub();
        break;
      } catch (G) {
        kh(e, G);
      }
    while (!0);
    return ma = dl = null, oe.H = l, oe.A = s, Xe = n, je !== null ? 0 : (nt = null, Ue = 0, _r(), gt);
  }
  function ub() {
    for (; je !== null && !ar(); )
      Rh(je);
  }
  function Rh(e) {
    var t = Kg(e.alternate, e, ba);
    e.memoizedProps = e.pendingProps, t === null ? ys(e) : je = t;
  }
  function jh(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Ig(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ue
        );
        break;
      case 11:
        t = Ig(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ue
        );
        break;
      case 5:
        ic(t);
        var l = t;
        l === kt && (we ? (Dr(l), l.tag === 5 && l.stateNode != null && (at = l.stateNode)) : (Dr(l), we = !0));
      default:
        Zg(n, t), t = je = Cm(t, ba), t = Kg(n, t, ba);
    }
    e.memoizedProps = e.pendingProps, t === null ? ys(e) : je = t;
  }
  function vi(e, t, n, l) {
    ma = dl = null, ic(t), ni = null, io = 0;
    var s = t.return;
    try {
      if (F0(
        e,
        s,
        t,
        n,
        Ue
      )) {
        gt = 1, Fr(
          e,
          Tn(n, e.current)
        ), je = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw je = s, u;
      gt = 1, Fr(
        e,
        Tn(n, e.current)
      ), je = null;
      return;
    }
    t.flags & 32768 ? (we || l === 1 ? e = !0 : ci || (Ue & 536870912) !== 0 ? e = !1 : (Va = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = zt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), zh(t, e)) : ys(t);
  }
  function ys(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        zh(
          t,
          Va
        );
        return;
      }
      e = t.return;
      var n = eb(
        t.alternate,
        t,
        ba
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
    gt === 0 && (gt = 5);
  }
  function zh(e, t) {
    do {
      var n = tb(e.alternate, e);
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
    gt = 6, je = null;
  }
  function $h(e, t, n, l, s, u, p, x, M, L, G, J) {
    e.cancelPendingCommit = null;
    do
      bs();
    while (ft !== 0);
    if ((Xe & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === nt && (je = nt = null, Ue = 0), Al = t, Hn = e, na = n, Fc = s, Ah = l, cb(
        e,
        t,
        n,
        p,
        x,
        M,
        J
      );
    }
  }
  function cb(e, t, n, l, s, u, p) {
    var x = t.lanes | t.childLanes;
    if (Kc = x, x |= Ru, ct(
      e,
      n,
      x,
      l,
      s,
      u
    ), mi = null, (n & 335544064) === n ? (gi = L0(e), l = 10262) : (gi = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, pb(jn, function() {
      return nf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ls = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = oe.T, oe.T = null, s = ve.p, ve.p = 2, u = Xe, Xe |= 4;
      try {
        nb(e, t, n);
      } finally {
        Xe = u, ve.p = s, oe.T = l;
      }
    }
    ft = 1, ls ? di = $b(
      p,
      e.containerInfo,
      gi,
      Wc,
      ef,
      db,
      tf,
      nf,
      fb
    ) : (Wc(), ef(), tf());
  }
  function fb(e) {
    if (ft !== 0) {
      var t = Hn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function db() {
    ft === 3 && (ft = 0, yh(Al, Hn), ft = 4);
  }
  function Wc() {
    if (ft === 1) {
      ft = 0;
      var e = Hn, t = Al, n = na, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = oe.T, oe.T = null;
        var s = ve.p;
        ve.p = 2;
        var u = Xe;
        Xe |= 4;
        try {
          yo = rs = !1, ph(t, e, n), n = hf;
          var p = mm(e.containerInfo), x = n.focusedElem, M = n.selectionRange;
          if (p !== x && x && x.ownerDocument && dm(
            x.ownerDocument.documentElement,
            x
          )) {
            if (M !== null && Mu(x)) {
              var L = M.start, G = M.end;
              if (G === void 0 && (G = L), "selectionStart" in x)
                x.selectionStart = L, x.selectionEnd = Math.min(
                  G,
                  x.value.length
                );
              else {
                var J = x.ownerDocument || document, z = J && J.defaultView || window;
                if (z.getSelection) {
                  var V = z.getSelection(), ce = x.textContent.length, be = Math.min(M.start, ce), De = M.end === void 0 ? be : Math.min(M.end, ce);
                  !V.extend && be > De && (p = De, De = be, be = p);
                  var U = fm(
                    x,
                    be
                  ), w = fm(
                    x,
                    De
                  );
                  if (U && w && (V.rangeCount !== 1 || V.anchorNode !== U.node || V.anchorOffset !== U.offset || V.focusNode !== w.node || V.focusOffset !== w.offset)) {
                    var H = J.createRange();
                    H.setStart(U.node, U.offset), V.removeAllRanges(), be > De ? (V.addRange(H), V.extend(w.node, w.offset)) : (H.setEnd(w.node, w.offset), V.addRange(H));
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
              var Z = J[x];
              Z.element.scrollLeft = Z.left, Z.element.scrollTop = Z.top;
            }
          }
          Ai = !!gf, hf = gf = null;
        } finally {
          Xe = u, ve.p = s, oe.T = l;
        }
      }
      e.current = t, ft = 2;
    }
  }
  function ef() {
    if (ft === 2) {
      ft = 0;
      var e = Hn, t = Al, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = oe.T, oe.T = null;
        var l = ve.p;
        ve.p = 2;
        var s = Xe;
        Xe |= 4;
        try {
          ch(e, t.alternate, t);
        } finally {
          Xe = s, ve.p = l, oe.T = n;
        }
      }
      ft = 3;
    }
  }
  function tf() {
    if (ft === 4 || ft === 3) {
      ft = 0;
      var e = di;
      di = null, lr();
      var t = Hn, n = Al, l = na, s = Ah, u = (l & 335544064) === l ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? ft = 5 : (ft = 0, Al = Hn = null, Uh(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Ya = null), an(l), n = n.stateNode, Pt && typeof Pt.onCommitFiberRoot == "function")
        try {
          Pt.onCommitFiberRoot(
            Na,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        n = oe.T, u = ve.p, ve.p = 2, oe.T = null;
        try {
          for (var p = t.onRecoverableError, x = 0; x < s.length; x++) {
            var M = s[x];
            p(M.value, {
              componentStack: M.stack
            });
          }
        } finally {
          oe.T = n, ve.p = u;
        }
      }
      if (s = mi, p = gi, gi = null, s !== null && (mi = null, p === null && (p = []), e !== null))
        for (M = 0; M < s.length; M++)
          n = (0, s[M])(
            p
          ), n !== void 0 && e.finished.finally(n);
      (na & 3) !== 0 && bs(), aa(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === hs ? Eo++ : (Eo = 0, hs = t) : (Eo = 0, hs = null), Co(0);
    }
  }
  function Uh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, no(t)));
  }
  function bs() {
    return di !== null && (di.skipTransition(), di = null), Wc(), ef(), tf(), nf();
  }
  function nf() {
    if (ft !== 5) return !1;
    var e = Hn, t = Kc;
    Kc = 0;
    var n = an(na), l = oe.T, s = ve.p;
    try {
      ve.p = 32 > n ? 32 : n, oe.T = null, n = Fc, Fc = null;
      var u = Hn, p = na;
      if (ft = 0, Al = Hn = null, na = 0, (Xe & 6) !== 0) throw Error(r(331));
      var x = Xe;
      if (Xe |= 4, Eh(u.current), bh(
        u,
        u.current,
        p,
        n
      ), Xe = x, Co(0, !1), Pt && typeof Pt.onPostCommitFiberRoot == "function")
        try {
          Pt.onPostCommitFiberRoot(Na, u);
        } catch {
        }
      return !0;
    } finally {
      ve.p = s, oe.T = l, Uh(e, t);
    }
  }
  function Lh(e, t, n) {
    t = Tn(n, t), t = bc(e.stateNode, t, 2), e = Ua(e, t, 2), e !== null && (Ie(e, 2), aa(e));
  }
  function Fe(e, t, n) {
    if (e.tag === 3)
      Lh(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Lh(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ya === null || !Ya.has(l))) {
            e = Tn(n, e), n = jg(2), l = Ua(t, n, 2), l !== null && (zg(
              n,
              l,
              t,
              e
            ), Ie(l, 2), aa(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function af(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new ib();
      var s = /* @__PURE__ */ new Set();
      l.set(t, s);
    } else
      s = l.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(t, s));
    s.has(n) || (Pc = !0, s.add(n), e = mb.bind(null, e, t, n), t.then(e, e));
  }
  function mb(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, nt === e && (Ue & n) === n && ((gt === 4 || gt === 3 && (Ue & 62914560) === Ue && 300 > Xt() - ds) && (Xe & 2) === 0 ? pi(e, 0) : fs |= n, fi === Ue && (fi = 0)), aa(e);
  }
  function Bh(e, t) {
    t === 0 && (t = rt()), e = ul(e, t), e !== null && (Ie(e, t), aa(e));
  }
  function gb(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Bh(e, n);
  }
  function hb(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, s = e.memoizedState;
        s !== null && (n = s.retryLane);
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
    l !== null && l.delete(t), Bh(e, n);
  }
  function pb(e, t) {
    return $l(e, t);
  }
  var yi = null, bi = null, lf = !1, xs = !1, of = !1, Pa = 0;
  function aa(e) {
    e !== bi && e.next === null && (bi === null ? yi = bi = e : bi = bi.next = e), xs = !0, lf || (lf = !0, yb());
  }
  function Co(e, t) {
    if (!of && xs) {
      of = !0;
      do
        for (var n = !1, l = yi; l !== null; ) {
          if (e !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var p = l.suspendedLanes, x = l.pingedLanes;
              u = (1 << 31 - Rt(42 | e) + 1) - 1, u &= s & ~(p & ~x), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, Vh(l, u));
          } else
            u = Ue, u = Oe(
              l,
              l === nt ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || $e(l, u) || (n = !0, Vh(l, u));
          l = l.next;
        }
      while (n);
      of = !1;
    }
  }
  function vb() {
    Hh();
  }
  function Hh() {
    xs = lf = !1;
    var e = 0;
    Pa !== 0 && kb() && (e = Pa);
    for (var t = Xt(), n = null, l = yi; l !== null; ) {
      var s = l.next, u = qh(l, t);
      u === 0 ? (l.next = null, n === null ? yi = s : n.next = s, s === null && (bi = n)) : (n = l, (e !== 0 || (u & 3) !== 0) && (xs = !0)), l = s;
    }
    ft !== 0 && ft !== 5 || Co(e), Pa !== 0 && (Pa = 0);
  }
  function qh(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, s = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var p = 31 - Rt(u), x = 1 << p, M = s[p];
      M === -1 ? ((x & n) === 0 || (x & l) !== 0) && (s[p] = Be(x, t)) : M <= t && (e.expiredLanes |= x), u &= ~x;
    }
    if (t = nt, n = Ue, n = Oe(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Ul(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || $e(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && Ul(l), an(n)) {
        case 2:
        case 8:
          n = or;
          break;
        case 32:
          n = jn;
          break;
        case 268435456:
          n = Hi;
          break;
        default:
          n = jn;
      }
      return l = Ih.bind(null, e), n = $l(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && Ul(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Ih(e, t) {
    if (ft !== 0 && ft !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (bs() && e.callbackNode !== n)
      return null;
    var l = Ue;
    return l = Oe(
      e,
      e === nt ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Nh(e, l, t), qh(e, Xt()), e.callbackNode != null && e.callbackNode === n ? Ih.bind(null, e) : null);
  }
  function Vh(e, t) {
    if (bs()) return null;
    Nh(e, t, !0);
  }
  function yb() {
    Ob(function() {
      (Xe & 6) !== 0 ? $l(
        ir,
        vb
      ) : Hh();
    });
  }
  function rf() {
    if (Pa === 0) {
      var e = hl;
      e === 0 && (e = I, I <<= 1, (I & 261888) === 0 && (I = 256)), Pa = e;
    }
    return Pa;
  }
  function Gh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : pr(e);
  }
  function bb(e, t, n, l, s) {
    if (t === "submit" && n && n.stateNode === s) {
      var u = Gh(
        (s[tt] || null).action
      ), p = l.submitter;
      p && (t = (t = p[tt] || null) ? Gh(t.formAction) : p.getAttribute("formAction"), t !== null && (u = t, p = null));
      var x = new xr(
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
                if (Pa !== 0) {
                  var M = new FormData(s, p);
                  gc(
                    n,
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
                typeof u == "function" && (x.preventDefault(), M = new FormData(s, p), gc(
                  n,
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
  for (var sf = 0; sf < wu.length; sf++) {
    var uf = wu[sf], xb = uf.toLowerCase(), Sb = uf[0].toUpperCase() + uf.slice(1);
    $n(
      xb,
      "on" + Sb
    );
  }
  $n(pm, "onAnimationEnd"), $n(vm, "onAnimationIteration"), $n(ym, "onAnimationStart"), $n("dblclick", "onDoubleClick"), $n("focusin", "onFocus"), $n("focusout", "onBlur"), $n(D0, "onTransitionRun"), $n(O0, "onTransitionStart"), $n(w0, "onTransitionCancel"), $n(bm, "onTransitionEnd"), ql("onMouseEnter", ["mouseout", "mouseover"]), ql("onMouseLeave", ["mouseout", "mouseover"]), ql("onPointerEnter", ["pointerout", "pointerover"]), ql("onPointerLeave", ["pointerout", "pointerover"]), ol(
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
  ), Eb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_o)
  );
  function Yh(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], s = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var p = l.length - 1; 0 <= p; p--) {
            var x = l[p], M = x.instance, L = x.currentTarget;
            if (x = x.listener, M !== u && s.isPropagationStopped())
              break e;
            u = x, s.currentTarget = L;
            try {
              u(s);
            } catch (G) {
              Cr(G);
            }
            s.currentTarget = null, u = M;
          }
        else
          for (p = 0; p < l.length; p++) {
            if (x = l[p], M = x.instance, L = x.currentTarget, x = x.listener, M !== u && s.isPropagationStopped())
              break e;
            u = x, s.currentTarget = L;
            try {
              u(s);
            } catch (G) {
              Cr(G);
            }
            s.currentTarget = null, u = M;
          }
      }
    }
  }
  function ze(e, t) {
    var n = t[Dd];
    n === void 0 && (n = t[Dd] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Xh(t, e, 2, !1), n.add(l));
  }
  function cf(e, t, n) {
    var l = 0;
    t && (l |= 4), Xh(
      n,
      e,
      l,
      t
    );
  }
  var Ss = "_reactListening" + Math.random().toString(36).slice(2);
  function ff(e) {
    if (!e[Ss]) {
      e[Ss] = !0, Rd.forEach(function(n) {
        n !== "selectionchange" && (Eb.has(n) || cf(n, !1, e), cf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ss] || (t[Ss] = !0, cf("selectionchange", !1, t));
    }
  }
  function Xh(e, t, n, l) {
    switch (zp(t)) {
      case 2:
        var s = gx;
        break;
      case 8:
        s = hx;
        break;
      default:
        s = Of;
    }
    n = s.bind(
      null,
      t,
      n,
      e
    ), s = void 0, !yu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), l ? s !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
      passive: s
    }) : e.addEventListener(t, n, !1);
  }
  function df(e, t, n, l, s) {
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
              var M = p.tag;
              if ((M === 3 || M === 4) && p.stateNode.containerInfo === s)
                return;
              p = p.return;
            }
          for (; x !== null; ) {
            if (p = il(x), p === null) return;
            if (M = p.tag, M === 5 || M === 6 || M === 26 || M === 27) {
              l = u = p;
              continue e;
            }
            x = x.parentNode;
          }
        }
        l = l.return;
      }
    Xd(function() {
      var L = u, G = pu(n), J = [];
      e: {
        var z = xm.get(e);
        if (z !== void 0) {
          var V = xr, ce = e;
          switch (e) {
            case "keypress":
              if (yr(n) === 0) break e;
            case "keydown":
            case "keyup":
              V = o0;
              break;
            case "focusin":
              ce = "focus", V = Eu;
              break;
            case "focusout":
              ce = "blur", V = Eu;
              break;
            case "beforeblur":
            case "afterblur":
              V = Eu;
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
              V = Kd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = Qy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = f0;
              break;
            case pm:
            case vm:
            case ym:
              V = Zy;
              break;
            case bm:
              V = m0;
              break;
            case "scroll":
            case "scrollend":
              V = Xy;
              break;
            case "wheel":
              V = h0;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = Wy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = Zd;
              break;
            case "submit":
              V = u0;
              break;
            case "toggle":
            case "beforetoggle":
              V = v0;
          }
          var be = (t & 4) !== 0, De = !be && (e === "scroll" || e === "scrollend"), U = be ? z !== null ? z + "Capture" : null : z;
          be = [];
          for (var w = L, H; w !== null; ) {
            var Z = w;
            if (H = Z.stateNode, Z = Z.tag, Z !== 5 && Z !== 26 && Z !== 27 || H === null || U === null || (Z = Yi(w, U), Z != null && be.push(
              Ao(w, Z, H)
            )), De) break;
            w = w.return;
          }
          0 < be.length && (z = new V(
            z,
            ce,
            null,
            n,
            G
          ), J.push({ event: z, listeners: be }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (V = e === "mouseover" || e === "pointerover", z = e === "mouseout" || e === "pointerout", V && n !== hu && (ce = n.relatedTarget || n.fromElement) && (il(ce) || ce[Cn]))
            break e;
          (z || V) && (ce = G.window === G ? G : (V = G.ownerDocument) ? V.defaultView || V.parentWindow : window, z ? (V = n.relatedTarget || n.toElement, z = L, V = V ? il(V) : null, V !== null && (De = f(V), be = V.tag, V !== De || be !== 5 && be !== 27 && be !== 6) && (V = null)) : (z = null, V = L), z !== V && (be = Kd, Z = "onMouseLeave", U = "onMouseEnter", w = "mouse", (e === "pointerout" || e === "pointerover") && (be = Zd, Z = "onPointerLeave", U = "onPointerEnter", w = "pointer"), De = z == null ? ce : Gi(z), H = V == null ? ce : Gi(V), ce = new be(
            Z,
            w + "leave",
            z,
            n,
            G
          ), ce.target = De, ce.relatedTarget = H, Z = null, il(G) === L && (be = new be(
            U,
            w + "enter",
            V,
            n,
            G
          ), be.target = H, be.relatedTarget = De, Z = be), De = Z, be = z && V ? O(
            z,
            V,
            Cb
          ) : null, z !== null && Ph(
            J,
            ce,
            z,
            be,
            !1
          ), V !== null && De !== null && Ph(
            J,
            De,
            V,
            be,
            !0
          )));
        }
        e: {
          if (z = L ? Gi(L) : window, V = z.nodeName && z.nodeName.toLowerCase(), V === "select" || V === "input" && z.type === "file")
            var ge = im;
          else if (am(z))
            if (om)
              ge = N0;
            else {
              ge = A0;
              var Le = _0;
            }
          else
            V = z.nodeName, !V || V.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? L && gu(L.elementType) && (ge = im) : ge = T0;
          if (ge && (ge = ge(e, L))) {
            lm(
              J,
              ge,
              n,
              G
            );
            break e;
          }
          Le && Le(e, z, L);
        }
        switch (Le = L ? Gi(L) : window, e) {
          case "focusin":
            (am(Le) || Le.contentEditable === "true") && (Pl = Le, ku = L, Wi = null);
            break;
          case "focusout":
            Wi = ku = Pl = null;
            break;
          case "mousedown":
            Du = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Du = !1, gm(J, n, G);
            break;
          case "selectionchange":
            if (k0) break;
          case "keydown":
          case "keyup":
            gm(J, n, G);
        }
        var Se;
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
          Xl ? tm(e, n) && (Ce = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (Jd && n.locale !== "ko" && (Xl || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && Xl && (Se = Pd()) : (Ma = G, bu = "value" in Ma ? Ma.value : Ma.textContent, Xl = !0)), Le = Es(L, Ce), 0 < Le.length && (Ce = new Fd(
          Ce,
          e,
          null,
          n,
          G
        ), J.push({ event: Ce, listeners: Le }), Se ? Ce.data = Se : (Se = nm(n), Se !== null && (Ce.data = Se)))), (Se = b0 ? x0(e, n) : S0(e, n)) && (Ce = Es(L, "onBeforeInput"), 0 < Ce.length && (Le = new Fd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          G
        ), J.push({
          event: Le,
          listeners: Ce
        }), Le.data = Se)), bb(
          J,
          e,
          L,
          n,
          G
        );
      }
      Yh(J, t);
    });
  }
  function Ao(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Es(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var s = e, u = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || u === null || (s = Yi(e, n), s != null && l.unshift(
        Ao(e, s, u)
      ), s = Yi(e, t), s != null && l.push(
        Ao(e, s, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function Cb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Ph(e, t, n, l, s) {
    for (var u = t._reactName, p = []; n !== null && n !== l; ) {
      var x = n, M = x.alternate, L = x.stateNode;
      if (x = x.tag, M !== null && M === l) break;
      x !== 5 && x !== 26 && x !== 27 || L === null || (M = L, s ? (L = Yi(n, u), L != null && p.unshift(
        Ao(n, L, M)
      )) : s || (L = Yi(n, u), L != null && p.push(
        Ao(n, L, M)
      ))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var _b = /\r\n?/g, Ab = /\u0000|\uFFFD/g;
  function Qh(e) {
    return (typeof e == "string" ? e : "" + e).replace(_b, `
`).replace(Ab, "");
  }
  function Kh(e, t) {
    return t = Qh(t), Qh(e) === t;
  }
  function Ze(e, t, n, l, s, u) {
    switch (n) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Vl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Vl(e, "" + l);
        else return;
        break;
      case "className":
        hr(e, "class", l);
        break;
      case "tabIndex":
        hr(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        hr(e, n, l);
        break;
      case "style":
        Gd(e, l, u);
        return;
      case "data":
        if (t !== "object") {
          hr(e, "data", l);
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
        l = pr(l), e.setAttribute(n, l);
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
          typeof u == "function" && (n === "formAction" ? (t !== "input" && Ze(e, t, "name", s.name, s, null), Ze(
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
          e.removeAttribute(n);
          break;
        }
        l = pr(l), e.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (e.onclick = Pn);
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
          if (n = l.__html, n != null) {
            if (s.children != null) throw Error(r(60));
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
        n = pr(l), e.setAttributeNS(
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
        ze("beforetoggle", e), ze("toggle", e), gr(e, "popover", l);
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
        gr(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Gy.get(n) || n, gr(e, n, l);
        else return;
    }
    Ge = !0;
  }
  function mf(e, t, n, l, s, u) {
    switch (n) {
      case "style":
        Gd(e, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (n = l.__html, n != null) {
            if (s.children != null) throw Error(r(60));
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
        l != null && (e.onclick = Pn);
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
        if (!jd.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"), u = n.slice(2, s ? n.length - 7 : void 0), t = e[tt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, s), typeof l == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, l, s);
              break e;
            }
            Ge = !0, n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : gr(e, n, l);
          }
        return;
    }
    Ge = !0;
  }
  function Lt(e, t, n) {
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
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var p = n[u];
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
                  Ze(e, t, u, p, n, null);
              }
          }
        s && Ze(e, t, "srcSet", n.srcSet, n, null), l && Ze(e, t, "src", n.src, n, null);
        return;
      case "input":
        ze("invalid", e);
        var x = u = p = s = null, M = null, L = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var G = n[l];
            if (G != null)
              switch (l) {
                case "name":
                  s = G;
                  break;
                case "type":
                  p = G;
                  break;
                case "checked":
                  M = G;
                  break;
                case "defaultChecked":
                  L = G;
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
                    throw Error(r(137, t));
                  break;
                default:
                  Ze(e, t, l, G, n, null);
              }
          }
        Hd(
          e,
          u,
          x,
          M,
          L,
          p,
          s,
          !1
        );
        return;
      case "select":
        ze("invalid", e), l = p = u = null;
        for (s in n)
          if (n.hasOwnProperty(s) && (x = n[s], x != null))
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
                Ze(e, t, s, x, n, null);
            }
        t = u, n = p, e.multiple = !!l, t != null ? Il(e, !!l, t, !1) : n != null && Il(e, !!l, n, !0);
        return;
      case "textarea":
        ze("invalid", e), u = s = l = null;
        for (p in n)
          if (n.hasOwnProperty(p) && (x = n[p], x != null))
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
                Ze(e, t, p, x, n, null);
            }
        Id(e, l, s, u);
        return;
      case "option":
        for (M in n)
          if (n.hasOwnProperty(M) && (l = n[M], l != null))
            switch (M) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ze(e, t, M, l, n, null);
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
        for (L in n)
          if (n.hasOwnProperty(L) && (l = n[L], l != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Ze(e, t, L, l, n, null);
            }
        return;
      default:
        if (gu(t)) {
          for (G in n)
            n.hasOwnProperty(G) && (l = n[G], l !== void 0 && mf(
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
      n.hasOwnProperty(x) && (l = n[x], l != null && Ze(e, t, x, l, n, null));
  }
  var Tb = {};
  function Nb(e, t, n, l) {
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
        var s = null, u = null, p = null, x = null, M = null, L = null, G = null;
        for (V in n) {
          var J = n[V];
          if (n.hasOwnProperty(V) && J != null)
            switch (V) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                M = J;
              default:
                l.hasOwnProperty(V) || Ze(e, t, V, null, l, J);
            }
        }
        for (var z in l) {
          var V = l[z];
          if (J = n[z], l.hasOwnProperty(z) && (V != null || J != null))
            switch (z) {
              case "type":
                V !== J && (Ge = !0), u = V;
                break;
              case "name":
                V !== J && (Ge = !0), s = V;
                break;
              case "checked":
                V !== J && (Ge = !0), L = V;
                break;
              case "defaultChecked":
                V !== J && (Ge = !0), G = V;
                break;
              case "value":
                V !== J && (Ge = !0), p = V;
                break;
              case "defaultValue":
                V !== J && (Ge = !0), x = V;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (V != null)
                  throw Error(r(137, t));
                break;
              default:
                V !== J && Ze(
                  e,
                  t,
                  z,
                  V,
                  l,
                  J
                );
            }
        }
        du(
          e,
          p,
          x,
          M,
          L,
          G,
          u,
          s
        );
        return;
      case "select":
        V = p = x = z = null;
        for (u in n)
          if (M = n[u], n.hasOwnProperty(u) && M != null)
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
          if (u = l[s], M = n[s], l.hasOwnProperty(s) && (u != null || M != null))
            switch (s) {
              case "value":
                u !== M && (Ge = !0), z = u;
                break;
              case "defaultValue":
                u !== M && (Ge = !0), x = u;
                break;
              case "multiple":
                u !== M && (Ge = !0), p = u;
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
        t = x, n = p, l = V, z != null ? Il(e, !!n, z, !1) : !!l != !!n && (t != null ? Il(e, !!n, t, !0) : Il(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        V = z = null;
        for (x in n)
          if (s = n[x], n.hasOwnProperty(x) && s != null && !l.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ze(e, t, x, null, l, s);
            }
        for (p in l)
          if (s = l[p], u = n[p], l.hasOwnProperty(p) && (s != null || u != null))
            switch (p) {
              case "value":
                s !== u && (Ge = !0), z = s;
                break;
              case "defaultValue":
                s !== u && (Ge = !0), V = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(r(91));
                break;
              default:
                s !== u && Ze(e, t, p, s, l, u);
            }
        qd(e, z, V);
        return;
      case "option":
        for (var ce in n)
          if (z = n[ce], n.hasOwnProperty(ce) && z != null && !l.hasOwnProperty(ce))
            switch (ce) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ze(
                  e,
                  t,
                  ce,
                  null,
                  l,
                  z
                );
            }
        for (M in l)
          if (z = l[M], V = n[M], l.hasOwnProperty(M) && z !== V && (z != null || V != null))
            switch (M) {
              case "selected":
                z !== V && (Ge = !0), e.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Ze(
                  e,
                  t,
                  M,
                  z,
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
        for (var be in n)
          z = n[be], n.hasOwnProperty(be) && z != null && !l.hasOwnProperty(be) && Ze(e, t, be, null, l, z);
        for (L in l)
          if (z = l[L], V = n[L], l.hasOwnProperty(L) && z !== V && (z != null || V != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(r(137, t));
                break;
              default:
                Ze(
                  e,
                  t,
                  L,
                  z,
                  l,
                  V
                );
            }
        return;
      default:
        if (gu(t)) {
          for (var De in n)
            z = n[De], n.hasOwnProperty(De) && z !== void 0 && !l.hasOwnProperty(De) && mf(
              e,
              t,
              De,
              void 0,
              l,
              z
            );
          for (G in l)
            z = l[G], V = n[G], !l.hasOwnProperty(G) || z === V || z === void 0 && V === void 0 || mf(
              e,
              t,
              G,
              z,
              l,
              V
            );
          return;
        }
    }
    for (var U in n)
      z = n[U], n.hasOwnProperty(U) && z != null && !l.hasOwnProperty(U) && Ze(e, t, U, null, l, z);
    for (J in l)
      z = l[J], V = n[J], !l.hasOwnProperty(J) || z === V || z == null && V == null || Ze(e, t, J, z, l, V);
  }
  function Fh(e) {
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
  function Mb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var s = n[l], u = s.transferSize, p = s.initiatorType, x = s.duration;
        if (u && x && Fh(p)) {
          for (p = 0, x = s.responseEnd, l += 1; l < n.length; l++) {
            var M = n[l], L = M.startTime;
            if (L > x) break;
            var G = M.transferSize, J = M.initiatorType;
            G && Fh(J) && (M = M.responseEnd, p += G * (M < x ? 1 : (x - L) / (M - L)));
          }
          if (--l, t += 8 * (u + p) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var gf = null, hf = null;
  function To(e) {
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
  function Jh(e, t) {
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
  function Wh(e, t, n, l) {
    return n = To(
      n
    ).createElement(e), n[At] = l, n[tt] = t, Lt(n, e, t), Mt(n), n;
  }
  function pf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var vf = null;
  function kb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === vf ? !1 : (vf = e, !0) : (vf = null, !1);
  }
  var yf = typeof setTimeout == "function" ? setTimeout : void 0, Db = typeof clearTimeout == "function" ? clearTimeout : void 0, ep = typeof Promise == "function" ? Promise : void 0, tp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : yf, Ob = typeof queueMicrotask == "function" ? queueMicrotask : typeof ep < "u" ? function(e) {
    return ep.resolve(null).then(e).catch(wb);
  } : yf;
  function wb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Qa(e) {
    return e === "head";
  }
  function np(e, t) {
    var n = t, l = 0;
    do {
      var s = n.nextSibling;
      if (e.removeChild(n), s && s.nodeType === 8)
        if (n = s.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(s), Ti(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          Tf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, Tf(n);
          for (var u = n.firstChild; u; ) {
            var p = u.nextSibling, x = u.nodeName;
            u[Vi] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = p;
          }
        } else
          n === "body" && Tf(e.ownerDocument.body);
      n = s;
    } while (n);
    Ti(t);
  }
  function ap(e, t) {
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
  function lp(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var s = l = 0; s < t.length; s++) {
          var u = t[s];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function ip(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Rb(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function bf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return Rb(t, n, e);
  }
  function jb(e) {
    return e.documentElement.clientHeight;
  }
  function zb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function $b(e, t, n, l, s, u, p, x, M) {
    var L = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var G = L.startViewTransition({
        update: function() {
          var z = L.defaultView, V = z.navigation && z.navigation.transition, ce = L.fonts.status;
          l();
          var be = [];
          if (ce === "loaded" && (jb(L), L.fonts.status === "loading" && be.push(L.fonts.ready)), ce = be.length, e !== null)
            for (var De = e.suspenseyImages, U = 0, w = 0; w < De.length; w++) {
              var H = De[w];
              if (!H.complete) {
                var Z = H.getBoundingClientRect();
                if (0 < Z.bottom && 0 < Z.right && Z.top < z.innerHeight && Z.left < z.innerWidth) {
                  if (U += Tp(H), U > As) {
                    be.length = ce;
                    break;
                  }
                  H = new Promise(
                    zb.bind(H)
                  ), be.push(H);
                }
              }
            }
          if (0 < be.length)
            return z = Promise.race([
              Promise.all(be),
              new Promise(function(ge) {
                return setTimeout(ge, 500);
              })
            ]).then(s, s), (V ? Promise.allSettled([V.finished, z]) : z).then(u, u);
          if (s(), V)
            return V.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      L.__reactViewTransition = G;
      var J = [];
      return G.ready.then(
        function() {
          for (var z = L.documentElement.getAnimations({
            subtree: !0
          }), V = 0; V < z.length; V++) {
            var ce = z[V], be = ce.effect, De = be.pseudoElement;
            if (De != null && De.startsWith("::view-transition")) {
              J.push(ce), ce = be.getKeyframes();
              for (var U = De = void 0, w = !0, H = 0; H < ce.length; H++) {
                var Z = ce[H], ge = Z.width;
                if (De === void 0) De = ge;
                else if (De !== ge) {
                  w = !1;
                  break;
                }
                if (ge = Z.height, U === void 0) U = ge;
                else if (U !== ge) {
                  w = !1;
                  break;
                }
                delete Z.width, delete Z.height, Z.transform === "none" && delete Z.transform;
              }
              w && De !== void 0 && U !== void 0 && (be.setKeyframes(ce), w = getComputedStyle(
                be.target,
                be.pseudoElement
              ), w.width !== De || w.height !== U) && (w = ce[0], w.width = De, w.height = U, w = ce[ce.length - 1], w.width = De, w.height = U, be.setKeyframes(ce));
            }
          }
          p();
        },
        function(z) {
          L.__reactViewTransition === G && (L.__reactViewTransition = null);
          try {
            if (typeof z == "object" && z !== null)
              switch (z.name) {
                case "InvalidStateError":
                  (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null);
              }
            z !== null && M(z);
          } finally {
            l(), s(), p();
          }
        }
      ), G.finished.finally(function() {
        for (var z = 0; z < J.length; z++)
          J[z].cancel();
        L.__reactViewTransition === G && (L.__reactViewTransition = null), x();
      }), G;
    } catch {
      return l(), s(), p(), null;
    }
  }
  function Tl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Tl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : R({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Tl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), l = [], s = 0; s < n.length; s++) {
      var u = n[s].effect;
      u !== null && u.target === e && u.pseudoElement === t && l.push(n[s]);
    }
    return l;
  }, Tl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function op(e) {
    return {
      name: e,
      group: new Tl("group", e),
      imagePair: new Tl("image-pair", e),
      old: new Tl("old", e),
      new: new Tl("new", e)
    };
  }
  function bn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  bn.prototype.addEventListener = function(e, t, n) {
    var l = null, s = null;
    if (!(n != null && typeof n != "boolean" && (l = n.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (sp(u, e, t, n) === -1) {
        var p = this, x = t;
        n != null && typeof n != "boolean" && n.once === !0 && (x = function(M) {
          p.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, M) : t.handleEvent(M);
        }), l !== null && (s = p.removeEventListener.bind(
          p,
          e,
          t,
          n
        ), l.addEventListener("abort", s, { once: !0 }), s = l.removeEventListener.bind(l, "abort", s)), l = xi(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: x,
          cleanup: s
        }), y(
          this._fragmentFiber.child,
          !1,
          Ub,
          e,
          x,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Ub(e, t, n, l) {
    return $(e).addEventListener(
      t,
      n,
      l
    ), !1;
  }
  bn.prototype.removeEventListener = function(e, t, n) {
    var l = this._eventListeners;
    if (l !== null && (t = sp(
      l,
      e,
      t,
      n
    ), t !== -1)) {
      var s = l[t];
      n = s.attachedListener;
      var u = s.cleanup;
      s = xi(s.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        Lb,
        e,
        n,
        s
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function Lb(e, t, n, l) {
    return $(e).removeEventListener(
      t,
      n,
      l
    ), !1;
  }
  function xi(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function rp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function sp(e, t, n, l) {
    if (e.length === 0) return -1;
    l = rp(l);
    for (var s = 0; s < e.length; s++) {
      var u = e[s];
      if (u.type === t && u.listener === n && rp(u.optionsOrUseCapture) === l)
        return s;
    }
    return -1;
  }
  bn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = $(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var s = 0; s < n.length; s++) {
          var u = n[s];
          l.addEventListener(
            u.type,
            u.attachedListener,
            xi(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), n)
        for (s = 0; s < n.length; s++)
          u = n[s], l.removeEventListener(
            u.type,
            u.attachedListener,
            xi(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, bn.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      up,
      e,
      void 0,
      void 0
    );
  };
  function up(e, t) {
    return e.tag === 6 ? !1 : (e = $(e), Fb(e, t));
  }
  bn.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      xf,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !up(t[n], e); n--) ;
  };
  function xf(e, t) {
    return t.push(e), !1;
  }
  bn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = $(e), e = To(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      Bb,
      e,
      void 0,
      void 0
    ));
  };
  function Bb(e, t) {
    return e.tag === 6 ? !1 : (e = $(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  bn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Hb,
      e,
      void 0,
      void 0
    );
  };
  function Hb(e, t) {
    return e.tag === 6 || (e = $(e), t.observe(e)), !1;
  }
  bn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        qb,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < qn.length; n++) {
        var l = qn[n];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : qn[t++] = l;
      }
      qn.length = t;
    }
  };
  function qb(e, t) {
    return e.tag === 6 || (e = $(e), t.unobserve(e)), !1;
  }
  var qn = [], Sf = !1;
  function Ib(e, t, n) {
    qn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), Sf || (Sf = !0, Zb(function() {
      Sf = !1;
      var l = qn;
      qn = [];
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
      Vb,
      e,
      void 0,
      void 0
    ), e;
  };
  function Vb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = $(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  bn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : $(t).getRootNode(e);
  }, bn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    y(
      this._fragmentFiber.child,
      !1,
      xf,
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
      var s = l = n.compareDocumentPosition(e);
      return n === e ? s = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = k(t)[1], n === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (e = $(n).compareDocumentPosition(
        e
      ), s = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = $(n[0]), s = $(n[n.length - 1]);
    var u = S(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var p = t.compareDocumentPosition(e), x = s.compareDocumentPosition(e), M = p & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = l && u && p & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && s === e || M || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && s === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : p, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Gb(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Gb(e, t, n, l, s) {
    var u = il(s);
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === n) && (t = O(
      n,
      u,
      T
    ), t === null ? t = !1 : (y(
      t,
      !0,
      C,
      u,
      n
    ), u = Q, Q = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = O(
      l,
      u,
      T
    ), t === null ? t = !1 : (y(
      t,
      !0,
      B,
      u,
      l
    ), u = Q, _ = Q = null, t = u !== null)), t) : !1;
  }
  function cp(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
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
      xf,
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
        e = $(l), cp(e, n);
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
      var s = t[l];
      s.tag === 6 ? (s = $(s), cp(s, n)) : $(s).scrollIntoView(e), l += n ? -1 : 1;
    }
  };
  function Yb(e, t) {
    return e = $(e), fp(e, t), !1;
  }
  function fp(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function dp(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var s = n[l];
        e.addEventListener(
          s.type,
          s.attachedListener,
          xi(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var p = 0, x = 0; x < qn.length; x++) {
        var M = qn[x];
        (M.fragmentInstance !== t || M.observer !== u || M.instance !== e) && (qn[p++] = M);
      }
      qn.length = p, u.observe(e);
    }), fp(e, t));
  }
  function Xb(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var s = n[l];
        e.removeEventListener(
          s.type,
          s.attachedListener,
          xi(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? Ib(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Ef(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ef(n), mr(n);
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
  function Pb(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var s = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Vi])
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
      if (e = On(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Qb(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = On(e.nextSibling), e === null)) return null;
    return e;
  }
  function mp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = On(e.nextSibling), e === null)) return null;
    return e;
  }
  function Cf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function _f(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Kb(e, t) {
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
  function On(e) {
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
  var Af = null;
  function gp(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return On(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function hp(e) {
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
  function Fb(e, t) {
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
  function Zb(e) {
    tp(function() {
      tp(function(t) {
        return e(t);
      });
    });
  }
  function pp(e, t, n) {
    switch (t = To(n), e) {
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
  function vp(e, t, n) {
    for (var l in n) {
      var s = n[l];
      n.hasOwnProperty(l) && s != null && Ze(e, t, l, null, Tb, s);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Pn && (e.onclick = null), mr(e);
  }
  function Tf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    mr(e);
  }
  var wn = /* @__PURE__ */ new Map(), yp = /* @__PURE__ */ new Set();
  function No(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var xa = ve.d;
  ve.d = {
    f: Jb,
    r: Wb,
    D: ex,
    C: tx,
    L: nx,
    m: ax,
    X: ix,
    S: lx,
    M: ox
  };
  function Jb() {
    var e = xa.f(), t = ps();
    return e || t;
  }
  function Wb(e) {
    var t = Bl(e);
    t !== null && t.tag === 5 && t.type === "form" ? xg(t) : xa.r(e);
  }
  var Si = typeof document > "u" ? null : document;
  function bp(e, t, n) {
    var l = Si;
    if (l && typeof t == "string" && t) {
      var s = _n(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof n == "string" && (s += '[crossorigin="' + n + '"]'), yp.has(s) || (yp.add(s), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(s) === null && (t = l.createElement("link"), Lt(t, "link", e), Mt(t), l.head.appendChild(t)));
    }
  }
  function ex(e) {
    xa.D(e), bp("dns-prefetch", e, null);
  }
  function tx(e, t) {
    xa.C(e, t), bp("preconnect", e, t);
  }
  function nx(e, t, n) {
    xa.L(e, t, n);
    var l = Si;
    if (l && e && t) {
      var s = 'link[rel="preload"][as="' + _n(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + _n(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (s += '[imagesizes="' + _n(
        n.imageSizes
      ) + '"]')) : s += '[href="' + _n(e) + '"]';
      var u = s;
      switch (t) {
        case "style":
          u = Ei(e);
          break;
        case "script":
          u = Ci(e);
      }
      if (!(wn.has(u) || (e = R(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), wn.set(u, e), l.querySelector(s) !== null || t === "style" && l.querySelector(Mo(u)) || t === "script" && l.querySelector(ko(u))))) {
        var p = l.createElement("link");
        Lt(p, "link", e), t === "style" && (p[dr] = !0, p.onload = p.onerror = function() {
          wd(p);
        }), Mt(p), l.head.appendChild(p);
      }
    }
  }
  function ax(e, t) {
    xa.m(e, t);
    var n = Si;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + _n(l) + '"][href="' + _n(e) + '"]', u = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ci(e);
      }
      if (!wn.has(u) && (e = R({ rel: "modulepreload", href: e }, t), wn.set(u, e), n.querySelector(s) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(ko(u)))
              return;
        }
        l = n.createElement("link"), Lt(l, "link", e), Mt(l), n.head.appendChild(l);
      }
    }
  }
  function lx(e, t, n) {
    xa.S(e, t, n);
    var l = Si;
    if (l && e) {
      var s = Hl(l).hoistableStyles, u = Ei(e);
      t = t || "default";
      var p = s.get(u);
      if (!p) {
        var x = { loading: 0, preload: null };
        if (p = l.querySelector(
          Mo(u)
        ))
          x.loading = 5;
        else {
          e = R(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = wn.get(u)) && Nf(e, n);
          var M = p = l.createElement("link");
          Mt(M), Lt(M, "link", e), M._p = new Promise(function(L, G) {
            M.onload = L, M.onerror = G;
          }), M.addEventListener("load", function() {
            x.loading |= 1;
          }), M.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, Cs(p, t, l);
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
  function ix(e, t) {
    xa.X(e, t);
    var n = Si;
    if (n && e) {
      var l = Hl(n).hoistableScripts, s = Ci(e), u = l.get(s);
      u || (u = n.querySelector(ko(s)), u || (e = R({ src: e, async: !0 }, t), (t = wn.get(s)) && Mf(e, t), u = n.createElement("script"), Mt(u), Lt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function ox(e, t) {
    xa.M(e, t);
    var n = Si;
    if (n && e) {
      var l = Hl(n).hoistableScripts, s = Ci(e), u = l.get(s);
      u || (u = n.querySelector(ko(s)), u || (e = R({ src: e, async: !0, type: "module" }, t), (t = wn.get(s)) && Mf(e, t), u = n.createElement("script"), Mt(u), Lt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function xp(e, t, n, l) {
    var s = (s = ht.current) ? No(s) : null;
    if (!s) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Ei(n.href), t = Hl(
          s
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
            s
          ).hoistableStyles, p = u.get(e);
          if (p || (s = s.ownerDocument || s, p = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, p), (u = s.querySelector(
            Mo(e)
          )) ? u._p || (p.instance = u, p.state.loading = 5) : (u = wn.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, wn.set(e, u)), rx(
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
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Ci(n), t = Hl(
          s
        ).hoistableScripts, l = t.get(n), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function Ei(e) {
    return 'href="' + _n(e) + '"';
  }
  function Mo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Sp(e) {
    return R({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function rx(e, t, n, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[dr] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[dr] = !0, t.onload = t.onerror = wd.bind(null, t), Lt(t, "link", n), Mt(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Ci(e) {
    return '[src="' + _n(e) + '"]';
  }
  function ko(e) {
    return "script[async]" + e;
  }
  function Ep(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + _n(n.href) + '"]'
          );
          if (l)
            return t.instance = l, Mt(l), l;
          var s = R({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), Mt(l), Lt(l, "style", s), Cs(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          s = Ei(n.href);
          var u = e.querySelector(
            Mo(s)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, Mt(u), u;
          l = Sp(n), (s = wn.get(s)) && Nf(l, s), u = (e.ownerDocument || e).createElement("link"), Mt(u);
          var p = u;
          return p._p = new Promise(function(x, M) {
            p.onload = x, p.onerror = M;
          }), Lt(u, "link", l), t.state.loading |= 4, Cs(u, n.precedence, e), t.instance = u;
        case "script":
          return u = Ci(n.src), (s = e.querySelector(
            ko(u)
          )) ? (t.instance = s, Mt(s), s) : (l = n, (s = wn.get(u)) && (l = R({}, n), Mf(l, s)), e = e.ownerDocument || e, s = e.createElement("script"), Mt(s), Lt(s, "link", l), e.head.appendChild(s), t.instance = s);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Cs(l, n.precedence, e));
    return t.instance;
  }
  function Cs(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = l.length ? l[l.length - 1] : null, u = s, p = 0; p < l.length; p++) {
      var x = l[p];
      if (x.dataset.precedence === t) u = x;
      else if (u !== s) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Nf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Mf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var _s = null;
  function Cp(e, t, n) {
    if (_s === null) {
      var l = /* @__PURE__ */ new Map(), s = _s = /* @__PURE__ */ new Map();
      s.set(n, l);
    } else
      s = _s, l = s.get(n), l || (l = /* @__PURE__ */ new Map(), s.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), s = 0; s < n.length; s++) {
      var u = n[s];
      if (!(u[Vi] || u[At] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var p = u.getAttribute(t) || "";
        p = e + p;
        var x = l.get(p);
        x ? x.push(u) : l.set(p, [u]);
      }
    }
    return l;
  }
  function kf(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function sx(e, t, n) {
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
  function _p(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Ap(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Tp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Np(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Tp(t), e.suspenseyImages.push(t)), e = fx.bind(e), t.decode().then(e, e));
  }
  function ux(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = Ei(l.href), u = t.querySelector(
          Mo(s)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Do.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, Mt(u);
          return;
        }
        u = t.ownerDocument || t, l = Sp(l), (s = wn.get(s)) && Nf(l, s), u = u.createElement("link"), Mt(u);
        var p = u;
        p._p = new Promise(function(x, M) {
          p.onload = x, p.onerror = M;
        }), Lt(u, "link", l), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Do.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var As = 0;
  function cx(e, t) {
    return e.stylesheets && e.count === 0 && Ns(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && Ns(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && As === 0 && (As = 62500 * Mb());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Ns(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > As ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(s);
      };
    } : null;
  }
  function Mp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Ns(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Do() {
    this.count--, Mp(this);
  }
  function fx() {
    this.imgCount--, Mp(this);
  }
  var Ts = null;
  function Ns(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ts = /* @__PURE__ */ new Map(), t.forEach(dx, e), Ts = null, Do.call(e));
  }
  function dx(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Ts.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Ts.set(e, n);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < s.length; u++) {
          var p = s[u];
          (p.nodeName === "LINK" || p.getAttribute("media") !== "not all") && (n.set(p.dataset.precedence, p), l = p);
        }
        l && n.set(null, l);
      }
      s = t.instance, p = s.getAttribute("data-precedence"), u = n.get(p) || l, u === l && n.set(null, s), n.set(p, s), this.count++, l = Do.bind(this), s.addEventListener("load", l), s.addEventListener("error", l), u ? u.parentNode.insertBefore(s, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var _i = {
    $$typeof: ue,
    Provider: null,
    Consumer: null,
    _currentValue: Ae,
    _currentValue2: Ae,
    _threadCount: 0
  };
  function mx(e, t, n, l, s, u, p, x, M) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Kt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Kt(0), this.hiddenUpdates = Kt(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = p, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = M, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function kp(e, t, n, l, s, u, p, x, M, L, G, J) {
    return e = new mx(
      e,
      t,
      n,
      p,
      M,
      L,
      G,
      J,
      x
    ), t = 1, u === !0 && (t |= 24), u = ln(3, null, null, t), e.current = u, u.stateNode = e, t = Vu(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, Pu(u), e;
  }
  function Dp(e) {
    return e ? (e = Fl, e) : Fl;
  }
  function Op(e, t, n, l, s, u) {
    s = Dp(s), l.context === null ? l.context = s : l.pendingContext = s, l = $a(t), l.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = Ua(e, l, t), n !== null && (un(n, e, t), oo(n, e, t));
  }
  function wp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Df(e, t) {
    wp(e, t), (e = e.alternate) && wp(e, t);
  }
  function Rp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ul(e, 67108864);
      t !== null && un(t, e, 67108864), Df(e, 67108864);
    }
  }
  function jp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = yn();
      t = zn(t);
      var n = ul(e, t);
      n !== null && un(n, e, t), Df(e, t);
    }
  }
  var Ai = !0;
  function gx(e, t, n, l) {
    var s = oe.T;
    oe.T = null;
    var u = ve.p;
    try {
      ve.p = 2, Of(e, t, n, l);
    } finally {
      ve.p = u, oe.T = s;
    }
  }
  function hx(e, t, n, l) {
    var s = oe.T;
    oe.T = null;
    var u = ve.p;
    try {
      ve.p = 8, Of(e, t, n, l);
    } finally {
      ve.p = u, oe.T = s;
    }
  }
  function Of(e, t, n, l) {
    if (Ai) {
      var s = wf(l);
      if (s === null)
        df(
          e,
          t,
          l,
          Ms,
          n
        ), $p(e, l);
      else if (vx(
        s,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if ($p(e, l), t & 4 && -1 < px.indexOf(e)) {
        for (; s !== null; ) {
          var u = Bl(s);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var p = ye(u.pendingLanes);
                  if (p !== 0) {
                    var x = u;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; p; ) {
                      var M = 1 << 31 - Rt(p);
                      x.entanglements[1] |= M, p &= ~M;
                    }
                    aa(u), (Xe & 6) === 0 && (ms = Xt() + 500, Co(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = ul(u, 2), x !== null && un(x, u, 2), ps(), Df(u, 2);
            }
          if (u = wf(l), u === null && df(
            e,
            t,
            l,
            Ms,
            n
          ), u === s) break;
          s = u;
        }
        s !== null && l.stopPropagation();
      } else
        df(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function wf(e) {
    return e = pu(e), Rf(e);
  }
  var Ms = null;
  function Rf(e) {
    if (Ms = null, e = il(e), e !== null) {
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
    return Ms = e, null;
  }
  function zp(e) {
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
        switch (Bi()) {
          case ir:
            return 2;
          case or:
            return 8;
          case jn:
          case rr:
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
  var jf = !1, Ka = null, Fa = null, Za = null, Oo = /* @__PURE__ */ new Map(), wo = /* @__PURE__ */ new Map(), Ja = [], px = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function $p(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ka = null;
        break;
      case "dragenter":
      case "dragleave":
        Fa = null;
        break;
      case "mouseover":
      case "mouseout":
        Za = null;
        break;
      case "pointerover":
      case "pointerout":
        Oo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        wo.delete(t.pointerId);
    }
  }
  function Ro(e, t, n, l, s, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [s]
    }, t !== null && (t = Bl(t), t !== null && Rp(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function vx(e, t, n, l, s) {
    switch (t) {
      case "focusin":
        return Ka = Ro(
          Ka,
          e,
          t,
          n,
          l,
          s
        ), !0;
      case "dragenter":
        return Fa = Ro(
          Fa,
          e,
          t,
          n,
          l,
          s
        ), !0;
      case "mouseover":
        return Za = Ro(
          Za,
          e,
          t,
          n,
          l,
          s
        ), !0;
      case "pointerover":
        var u = s.pointerId;
        return Oo.set(
          u,
          Ro(
            Oo.get(u) || null,
            e,
            t,
            n,
            l,
            s
          )
        ), !0;
      case "gotpointercapture":
        return u = s.pointerId, wo.set(
          u,
          Ro(
            wo.get(u) || null,
            e,
            t,
            n,
            l,
            s
          )
        ), !0;
    }
    return !1;
  }
  function Up(e) {
    var t = il(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, Ii(e.priority, function() {
              jp(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Ii(e.priority, function() {
              jp(n);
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
  function ks(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = wf(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        hu = l, n.target.dispatchEvent(l), hu = null;
      } else
        return t = Bl(n), t !== null && Rp(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Lp(e, t, n) {
    ks(e) && n.delete(t);
  }
  function yx() {
    jf = !1, Ka !== null && ks(Ka) && (Ka = null), Fa !== null && ks(Fa) && (Fa = null), Za !== null && ks(Za) && (Za = null), Oo.forEach(Lp), wo.forEach(Lp);
  }
  function Ds(e, t) {
    e.blockedOn === t && (e.blockedOn = null, jf || (jf = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      yx
    )));
  }
  var Os = null;
  function Bp(e) {
    Os !== e && (Os = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        Os === e && (Os = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], s = e[t + 2];
          if (typeof l != "function") {
            if (Rf(l || n) === null)
              continue;
            break;
          }
          var u = Bl(n);
          u !== null && (e.splice(t, 3), t -= 3, gc(
            u,
            {
              pending: !0,
              data: s,
              method: n.method,
              action: l
            },
            l,
            s
          ));
        }
      }
    ));
  }
  function Ti(e) {
    function t(M) {
      return Ds(M, e);
    }
    Ka !== null && Ds(Ka, e), Fa !== null && Ds(Fa, e), Za !== null && Ds(Za, e), Oo.forEach(t), wo.forEach(t);
    for (var n = 0; n < Ja.length; n++) {
      var l = Ja[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Ja.length && (n = Ja[0], n.blockedOn === null); )
      Up(n), n.blockedOn === null && Ja.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var s = n[l], u = n[l + 1], p = s[tt] || null;
        if (typeof u == "function")
          p || Bp(n);
        else if (p) {
          var x = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, p = u[tt] || null)
              x = p.formAction;
            else if (Rf(s) !== null) continue;
          } else x = p.action;
          typeof x == "function" ? n[l + 1] = x : (n.splice(l, 3), l -= 3), Bp(n);
        }
      }
  }
  function Hp() {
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
      s !== null && (s(), s = null), l || setTimeout(n, 20);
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
      var l = !1, s = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), s !== null && (s(), s = null);
      };
    }
  }
  function zf(e) {
    this._internalRoot = e;
  }
  ws.prototype.render = zf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var n = t.current, l = yn();
    Op(n, l, e, t, null, null);
  }, ws.prototype.unmount = zf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Op(e.current, 2, null, e, null, null), ps(), t[Cn] = null;
    }
  };
  function ws(e) {
    this._internalRoot = e;
  }
  ws.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ll();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ja.length && t !== 0 && t < Ja[n].priority; n++) ;
      Ja.splice(n, 0, e), n === 0 && Up(e);
    }
  };
  var qp = i.version;
  if (qp !== "19.3.1")
    throw Error(
      r(
        527,
        qp,
        "19.3.1"
      )
    );
  ve.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = v(t), e = e !== null ? h(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var bx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: oe,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Rs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Rs.isDisabled && Rs.supportsFiber)
      try {
        Na = Rs.inject(
          bx
        ), Pt = Rs;
      } catch {
      }
  }
  return Ho.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var n = !1, l = "", s = Dg, u = Og, p = wg;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (p = t.onRecoverableError)), t = kp(
      e,
      1,
      !1,
      null,
      null,
      n,
      l,
      null,
      s,
      u,
      p,
      Hp
    ), e[Cn] = t.current, ff(e), new zf(t);
  }, Ho.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(r(299));
    var l = !1, s = "", u = Dg, p = Og, x = wg, M = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (p = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError), n.formState !== void 0 && (M = n.formState)), t = kp(
      e,
      1,
      !0,
      t,
      n ?? null,
      l,
      s,
      M,
      u,
      p,
      x,
      Hp
    ), t.context = Dp(null), n = t.current, l = yn(), l = zn(l), s = $a(l), s.callback = null, Ua(n, s, l), n = l, t.current.lanes = n, Ie(t, n), aa(t), e[Cn] = t.current, ff(e), new ws(t);
  }, Ho.version = "19.3.1", Ho;
}
var Tv;
function M_() {
  if (Tv) return Xf.exports;
  Tv = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), Xf.exports = N_(), Xf.exports;
}
var Ry = M_();
const k_ = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}[data-mvu-theme=hd2d]{--mvu-bg: #050d08;--mvu-surface: #08150d;--mvu-surface-2: #0c1d13;--mvu-border: rgba(0, 255, 102, .32);--mvu-text: #f4fce8;--mvu-muted: #9ec4ac;--mvu-accent: #00ff66;--mvu-accent-text: #041208;--mvu-ok: #00ff66;--mvu-warn: #ffcc00;--mvu-err: #ff2e55;--mvu-gold: #ffcc00;--mvu-gold-hi: #ffe97d;--mvu-cyan: #38f2ff;--mvu-inset: #030805}[data-mvu-theme=cyber]{--mvu-bg: #050814;--mvu-surface: #0a1024;--mvu-surface-2: #0f1833;--mvu-border: rgba(56, 242, 255, .34);--mvu-text: #eef6ff;--mvu-muted: #94a3b8;--mvu-accent: #38f2ff;--mvu-accent-text: #050814;--mvu-ok: #38f2ff;--mvu-warn: #f472b6;--mvu-err: #fb7185;--mvu-gold: #f472b6;--mvu-gold-hi: #fbcfe8;--mvu-cyan: #60a5fa;--mvu-inset: #03050c}[data-mvu-theme=parchment]{--mvu-bg: #14100b;--mvu-surface: #1c160f;--mvu-surface-2: #241c13;--mvu-border: rgba(217, 119, 6, .38);--mvu-text: #f5efe6;--mvu-muted: #c2b29f;--mvu-accent: #d97706;--mvu-accent-text: #14100b;--mvu-ok: #d97706;--mvu-warn: #eab308;--mvu-err: #ef4444;--mvu-gold: #eab308;--mvu-gold-hi: #fef08a;--mvu-cyan: #38bdf8;--mvu-inset: #0d0a07}.mvu-touch-btn{min-width:44px;min-height:44px;padding:0 12px;touch-action:manipulation}.mvu-btn-compact{padding:0 10px;font-size:12px}.mvu-btn-warn{background:#f0b90b29;border-color:var(--mvu-warn);color:var(--mvu-gold-hi, #fde18c)}.mvu-btn:disabled{opacity:.48;cursor:not-allowed}.mvu-drawer-tabs{display:flex;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg)}.mvu-drawer-tab{flex:1 1 0;min-height:44px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--mvu-muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 4px;touch-action:manipulation}.mvu-drawer-tab-active{color:var(--mvu-text);border-bottom-color:var(--mvu-accent);background:var(--mvu-surface)}.mvu-dpanel-stack{display:flex;flex-direction:column;gap:10px}.mvu-dpanel{border:1px solid var(--mvu-border);border-radius:10px;background:var(--mvu-bg);overflow:hidden}.mvu-dpanel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--mvu-surface-2);border-bottom:1px solid var(--mvu-border)}.mvu-dpanel-titles{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-title{margin:0;font-size:13px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-subtitle{margin:0;font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-feedback{margin:8px 10px 0;padding:6px 8px;border-radius:6px;border:1px solid var(--mvu-err);font-size:12px}.mvu-dpanel-body{padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-dpanel-section{display:flex;flex-direction:column;gap:8px}.mvu-dpanel-sec-title{font-size:11px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-dpanel-stat{display:flex;flex-direction:column;gap:4px}.mvu-dpanel-row,.mvu-dpanel-kv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.mvu-dpanel-label{color:var(--mvu-muted);font-weight:600}.mvu-dpanel-value{color:var(--mvu-text);font-weight:700}.mvu-dpanel-track{height:7px;border-radius:4px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);overflow:hidden}.mvu-dpanel-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-dpanel-fill-primary{background:var(--mvu-accent)}.mvu-dpanel-fill-warn{background:var(--mvu-warn)}.mvu-dpanel-fill-danger{background:var(--mvu-err)}.mvu-dpanel-tags,.mvu-dpanel-list{display:flex;flex-direction:column;gap:6px}.mvu-dpanel-tag-row,.mvu-dpanel-actions{display:flex;flex-wrap:wrap;gap:6px}.mvu-dpanel-action-wrap{display:inline-flex;align-items:center;gap:4px}.mvu-dpanel-text{margin:0;font-size:12px;line-height:18px;color:var(--mvu-text)}.mvu-dpanel-list-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--mvu-surface);border:1px solid var(--mvu-border)}.mvu-dpanel-list-info{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-item-name{font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-item-detail{font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-divider{border:none;border-top:1px dashed var(--mvu-border);margin:2px 0}.mvu-switch-label{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:12px;font-weight:600;cursor:pointer}.mvu-realm-list{display:flex;flex-direction:column;gap:6px}.mvu-realm-btn{display:flex;align-items:center;justify-content:space-between;width:100%}.mvu-realm-create{display:flex;gap:6px;align-items:center}.mvu-text-input{flex:1 1 auto;min-width:0;min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:13px}.mvu-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mvu-theme-btn{display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;width:100%}.mvu-theme-swatch{width:12px;height:12px;border-radius:3px;border:2px solid transparent;flex-shrink:0}.mvu-stage-cviews{padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-cview-host{border:1px solid var(--mvu-border);border-radius:8px;background:var(--mvu-surface);overflow:hidden}.mvu-cview-error{padding:8px 10px;font-size:12px;color:var(--mvu-err);background:#f6465d1f}.mvu-staged-bar{padding:6px 10px;border-top:1px solid var(--mvu-warn);background:var(--mvu-surface-2);display:flex;flex-direction:column;gap:6px}.mvu-staged-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-staged-summary-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 4px;border:none;background:transparent;color:var(--mvu-text);display:flex;align-items:center;gap:6px;cursor:pointer;text-align:left;font-family:inherit;font-size:12px}.mvu-staged-summary-text{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-staged-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.mvu-staged-item{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mvu-text)}.mvu-staged-item-text{min-width:0;word-break:break-word}.mvu-rich-msg{display:flex;flex-direction:column;gap:8px}.mvu-tag-frame{padding:2px;border-radius:6px;background:linear-gradient(135deg,var(--mvu-accent) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,var(--mvu-inset, var(--mvu-bg)) 100%)}.mvu-tag-frame-war{background:linear-gradient(135deg,var(--mvu-err) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,#3a0812 100%)}.mvu-tag-shell{background:var(--mvu-bg);border-radius:4px;overflow:hidden}.mvu-tag-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:var(--mvu-surface);border-bottom:1px dashed var(--mvu-border)}.mvu-tag-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-tag-gem{width:6px;height:6px;background:var(--mvu-accent);transform:rotate(45deg);flex-shrink:0}.mvu-tag-frame-war .mvu-tag-gem{background:var(--mvu-err)}.mvu-tag-body{padding:8px 10px;display:flex;flex-direction:column;gap:6px}.mvu-tag-check-group{display:flex;flex-direction:column;gap:4px}.mvu-tag-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mvu-tag-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:4px;background:var(--mvu-inset, var(--mvu-surface-2));border:1px solid var(--mvu-border);font-size:11px;font-weight:700;color:var(--mvu-muted);white-space:nowrap}.mvu-tag-pill-accent{border-color:var(--mvu-accent);color:var(--mvu-accent)}.mvu-tag-pill-gold{border-color:var(--mvu-gold, var(--mvu-warn));color:var(--mvu-gold-hi, var(--mvu-warn))}.mvu-tag-pill-crimson{border-color:var(--mvu-err);color:#ff859d}.mvu-tag-pill-cyan{border-color:var(--mvu-cyan, #38f2ff);color:var(--mvu-cyan, #38f2ff)}.mvu-tag-row{padding:6px 8px;background:var(--mvu-surface-2);border-left:3px solid var(--mvu-accent);display:flex;flex-direction:column;gap:3px}.mvu-tag-row-foe{border-left-color:var(--mvu-err)}.mvu-tag-row-gold{border-left-color:var(--mvu-gold, var(--mvu-warn))}.mvu-tag-row-muted{border-left-color:var(--mvu-muted);opacity:.88}.mvu-tag-row-top{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-tag-sub{font-size:11px;line-height:16px;color:var(--mvu-muted);word-break:break-word}.mvu-tag-track{height:6px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow:hidden;margin-top:2px}.mvu-tag-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-tag-fill-mid{background:var(--mvu-warn)}.mvu-tag-fill-foe{background:var(--mvu-err)}.mvu-tag-folded{width:100%;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--mvu-surface);border:1px dashed var(--mvu-border);border-radius:6px;color:var(--mvu-muted);font-family:inherit;font-size:12px;cursor:pointer;touch-action:manipulation}.mvu-time-slate{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);font-size:12px;font-weight:700;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-time-atmo-dusk{border-color:#f59e0b}.mvu-time-atmo-night{border-color:var(--mvu-cyan, #38f2ff)}.mvu-time-sep{color:var(--mvu-muted)}.mvu-time-loc{color:var(--mvu-text)}.mvu-director-card{border:1px dashed var(--mvu-border);border-radius:6px;background:var(--mvu-bg);overflow:hidden}.mvu-director-toggle{width:100%;min-height:44px;padding:6px 10px;border:none;background:transparent;color:var(--mvu-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:inherit;font-size:12px;cursor:pointer;text-align:left;touch-action:manipulation}.mvu-director-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}.mvu-director-preview{color:var(--mvu-muted);opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-director-body{padding:8px 10px;border-top:1px dashed var(--mvu-border);display:flex;flex-direction:column;gap:4px}.mvu-director-line{margin:0;font-size:12px;line-height:18px;color:var(--mvu-muted)}.mvu-console-body{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-inline{width:100%;max-width:100%;height:100%;border-left:none;box-shadow:none}";
function D_(a) {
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
function O_(a) {
  var _;
  const [i, o] = dt.useState(a.initialExpanded ?? !1), [r, c] = dt.useState(!1), [f, d] = dt.useState(Wo(a.theme)), m = dt.useRef(null), g = a.theme ? Wo(a.theme) : f, v = (C) => {
    var B;
    d(C), (B = a.onThemeChange) == null || B.call(a, C);
  }, h = a.messages ?? a.initialMessages ?? [], y = (a.customViews ?? []).filter((C) => C.slot === "stage"), b = (a.customViews ?? []).filter((C) => C.slot === "drawer_tab"), S = a.syncStatus ?? "idle", k = D_(S), E = S === "sync_failed" || h.some((C) => C.role === "assistant" && C.status === "sync_failed"), $ = (_ = [...h].reverse().find((C) => C.role === "assistant" && C.status === "sync_failed")) == null ? void 0 : _.turnUid;
  dt.useEffect(() => {
    a.registerController({
      setExpanded: (C) => {
        var B;
        o(C), (B = a.onExpandChange) == null || B.call(a, C);
      },
      clearMarkdownCache: () => {
      }
    });
  }, [a.registerController, a.onExpandChange]), dt.useEffect(() => {
    if (!i) return;
    const C = window.visualViewport;
    if (!C) return;
    let B = 0;
    const T = () => {
      B = 0;
      const R = m.current;
      R && (R.style.height = `${Math.round(C.height)}px`, R.style.top = `${Math.round(C.offsetTop)}px`);
    }, O = () => {
      B === 0 && (B = window.requestAnimationFrame(T));
    };
    return T(), C.addEventListener("resize", O), C.addEventListener("scroll", O), () => {
      C.removeEventListener("resize", O), C.removeEventListener("scroll", O), B !== 0 && window.cancelAnimationFrame(B);
    };
  }, [i]);
  const Q = (C) => {
    var B;
    o(C), (B = a.onExpandChange) == null || B.call(a, C);
  };
  if (!i) {
    const C = S === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : S === "stale" || S === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ A.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "data-mvu-theme": g,
        "aria-label": "Open MVU Core Studio",
        onClick: () => Q(!0),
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
                  className: `mvu-pill mvu-pill-${k.tone}`,
                  "data-mvu-sync-badge": S,
                  children: k.label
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
                  var C;
                  return (C = a.onRetryFailed) == null ? void 0 : C.call(a, $);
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
                onClick: () => Q(!1),
                children: "收起控制台"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ A.jsx(
          d_,
          {
            summary: a.stageSummary ?? "等待状态初始化…",
            ...a.stageCues ? { cues: a.stageCues } : {},
            ...a.budgetWarning !== void 0 ? { budgetWarning: a.budgetWarning } : {},
            ...a.walNotice !== void 0 ? { walNotice: a.walNotice } : {}
          }
        ),
        y.length > 0 && a.createCustomViewBridge ? /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: y.map((C) => /* @__PURE__ */ A.jsx(
          wy,
          {
            renderer: C,
            bridge: a.createCustomViewBridge(C)
          },
          C.id
        )) }) : null,
        a.stagedDraft ? /* @__PURE__ */ A.jsx(
          f_,
          {
            stagedDraft: a.stagedDraft,
            ...a.onDiscardStagedDraft ? { onDiscard: a.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ A.jsx("div", { className: "mvu-console-body", "data-mvu-console-body": "true", children: /* @__PURE__ */ A.jsx(
          h_,
          {
            open: !0,
            inline: !0,
            onClose: () => Q(!1),
            ...a.pluginSummaries ? { pluginSummaries: a.pluginSummaries } : {},
            ...a.circuitStates ? { circuitStates: a.circuitStates } : {},
            ...a.onResetCircuit ? { onResetCircuit: a.onResetCircuit } : {},
            ...a.diagnostics ? { diagnostics: a.diagnostics } : {},
            ...a.onClearDiagnostics ? { onClearDiagnostics: a.onClearDiagnostics } : {},
            ...a.walNotice !== void 0 ? { walNotice: a.walNotice } : {},
            externalKeyboardEnterSend: r,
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
function w_(a, i) {
  const o = document.createElement("div");
  o.id = "mvu-core-studio-shadow-host", o.setAttribute("data-mvu-shadow-host", "true"), a.appendChild(o);
  const r = o.attachShadow({ mode: "open" }), c = document.createElement("style");
  c.textContent = k_, r.appendChild(c);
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
  const v = Ry.createRoot(f), h = () => {
    v.render(
      /* @__PURE__ */ A.jsx(
        O_,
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
      y || (y = !0, m.clearMarkdownCache(), o.removeEventListener("keydown", d, !1), o.removeEventListener("keyup", d, !1), o.removeEventListener("keypress", d, !1), v.unmount(), o.remove());
    }
  };
}
const R_ = "neutral-card-stage-v1";
function j_(a) {
  const i = a.tags && a.tags.length > 0 ? `[${a.tags.join("/")}]` : `[${a.type}]`, o = a.actors.length > 0 ? a.actors.join(",") : "scene", r = Object.entries(a.deltas).map(([c, f]) => `${c}=${String(f)}`).join(" ");
  return `${i} ${o}${r ? ` (${r})` : ""}`;
}
function jy(a = 12) {
  const i = Math.max(1, a);
  let o = null;
  const r = [];
  let c = 0;
  return {
    id: R_,
    name: "Neutral Card Stage (V1)",
    socketVersion: _x,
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
          headline: j_(m)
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
function z_(a = jy()) {
  const i = /* @__PURE__ */ new Map();
  i.set(a.id, a);
  let o = a.id;
  const r = () => i.get(o) ?? a;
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
const $_ = {
  subApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1,
  theme: "default",
  includePluginGmPrompts: !1
}, zy = /* @__PURE__ */ new WeakMap();
function Nv() {
  if (typeof globalThis.AbortController != "function")
    return sd();
  const a = new globalThis.AbortController(), i = /* @__PURE__ */ new Map(), o = {
    get aborted() {
      return a.signal.aborted;
    },
    get reason() {
      return a.signal.reason;
    },
    addEventListener(r, c) {
      const f = () => c();
      i.set(c, f), a.signal.addEventListener("abort", f, { once: !0 });
    },
    removeEventListener(r, c) {
      const f = i.get(c);
      f && (a.signal.removeEventListener("abort", f), i.delete(c));
    }
  };
  return zy.set(o, a.signal), {
    signal: o,
    abort(r) {
      a.abort(r);
    }
  };
}
function U_(a) {
  return zy.get(a);
}
function Vt(a) {
  return typeof a != "object" || a === null || Array.isArray(a) ? null : Object.prototype.toString.call(a) === "[object Object]" ? a : null;
}
function wl(a, i) {
  if (!a) return;
  const o = a[i];
  return typeof o == "string" && o.trim().length > 0 ? o.trim() : void 0;
}
function $y(a) {
  const i = Vt(a.extensionSettings), o = Vt(i == null ? void 0 : i[Ws]);
  if (!o) return $_;
  const r = typeof o.subApiProfileId == "string" ? o.subApiProfileId.trim() : "", c = !!o.externalKeyboardEnterSend, f = Wo(typeof o.theme == "string" ? o.theme : void 0), d = Vt(o.expandedByCharacter), m = {};
  if (d)
    for (const [v, h] of Object.entries(d))
      typeof h == "boolean" && (m[v] = h);
  const g = o.includePluginGmPrompts === !0;
  return {
    subApiProfileId: r,
    expandedByCharacter: m,
    externalKeyboardEnterSend: c,
    theme: f,
    includePluginGmPrompts: g
  };
}
function L_(a, i) {
  const o = $y(a), r = {
    subApiProfileId: i.subApiProfileId ?? o.subApiProfileId,
    expandedByCharacter: i.expandedByCharacter ?? o.expandedByCharacter,
    externalKeyboardEnterSend: i.externalKeyboardEnterSend ?? o.externalKeyboardEnterSend,
    theme: i.theme !== void 0 ? Wo(i.theme) : o.theme,
    includePluginGmPrompts: i.includePluginGmPrompts ?? o.includePluginGmPrompts
  }, c = Vt(a.extensionSettings);
  return c && (c[Ws] = {
    subApiProfileId: r.subApiProfileId,
    expandedByCharacter: { ...r.expandedByCharacter },
    externalKeyboardEnterSend: r.externalKeyboardEnterSend,
    theme: r.theme,
    includePluginGmPrompts: r.includePluginGmPrompts
  }), typeof a.saveSettingsDebounced == "function" && a.saveSettingsDebounced(), r;
}
function Mv(a) {
  const i = Vt(a.extensionSettings), o = Vt(i == null ? void 0 : i.connectionManager), r = o == null ? void 0 : o.profiles;
  if (!Array.isArray(r))
    return [];
  const c = /* @__PURE__ */ new Set(), f = [];
  for (const d of r) {
    const m = Vt(d), g = wl(m, "id");
    if (!g || c.has(g)) continue;
    c.add(g);
    const v = wl(m, "name") ?? g, h = wl(m, "model");
    f.push({
      id: g,
      label: h ? `${v} (${h})` : v
    });
  }
  return f;
}
function Ff(a) {
  return typeof a.characterId == "number" || typeof a.characterId == "string" ? String(a.characterId) : "default";
}
function Zf(a, i, o) {
  let r = i;
  if (r === void 0 && Array.isArray(a.characters) && a.characterId !== void 0) {
    const d = typeof a.characterId == "number" ? a.characterId : Number.parseInt(a.characterId, 10);
    Number.isInteger(d) && d >= 0 && d < a.characters.length && (r = a.characters[d]);
  }
  const c = r !== void 0 ? S1(r) : null, f = o !== void 0 ? E1(o) : null;
  return C1({
    ...c && c.ok ? { card: c.data } : {},
    ...f && f.ok ? { worldbook: f.data } : {}
  });
}
function B_(a, i) {
  const o = wl(a, "mvu_state_payload");
  return o ? i.decode(o) : null;
}
function H_(a, i, o) {
  const r = [], c = [], f = [], d = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < a.length; g++) {
    const v = a[g];
    if (!v) continue;
    const h = v.is_system ? "system" : v.is_user ? "user" : "assistant", y = typeof v.send_date == "string" ? v.send_date : "", b = typeof v.mes == "string" ? v.mes : "", S = Vt(v.extra);
    let k = wl(S, "mvu_turn_uid");
    if (!k && Array.isArray(v.swipe_info))
      for (const ee of v.swipe_info) {
        const se = Vt(ee == null ? void 0 : ee.extra), le = wl(se, "mvu_turn_uid");
        if (le) {
          k = le;
          break;
        }
      }
    if (k || (k = Yo("turn", `${o}|${g}|${y}`)), h !== "assistant") {
      const ee = {
        turnUid: k,
        role: h,
        status: "idle",
        content: b,
        state: null,
        sendDate: y
      };
      r.push(ee), d.set(k, g), f.push({
        id: `${k}-${g}`,
        role: h,
        text: b,
        turnUid: k
      });
      continue;
    }
    const E = Array.isArray(v.swipes) && v.swipes.length > 0 ? v.swipes : [b], $ = typeof v.swipe_id == "number" && v.swipe_id >= 0 && v.swipe_id < E.length ? v.swipe_id : 0, Q = /* @__PURE__ */ new Set(), _ = [], C = [];
    for (let ee = 0; ee < E.length; ee++) {
      const se = E[ee] ?? "", le = Array.isArray(v.swipe_info) ? v.swipe_info[ee] : void 0, W = Vt(le == null ? void 0 : le.extra) ?? (ee === $ ? S : null), ie = typeof (le == null ? void 0 : le.send_date) == "string" && le.send_date.length > 0 ? le.send_date : y;
      let F = wl(W, "mvu_swipe_uid") ?? "", X = !1;
      (!F || Q.has(F)) && (F && Q.has(F) && (X = !0, m.push(g)), F = Yo(
        "swipe",
        `${k}|${ee}|${ie}|${xn(se)}`
      )), Q.add(F);
      let P = X ? null : B_(W, i);
      const fe = xn(se);
      let Y = "idle";
      P ? P.meta.contentFingerprint !== fe ? Y = "stale" : Y = P.meta.status : X && (Y = "syncing_state", P = null), _.push({
        swipeUid: F,
        mirroredTurnUid: k,
        sendDate: ie,
        content: se,
        contentFingerprint: fe,
        status: Y,
        state: P
      }), C.push({
        swipeIndex: ee,
        sendDate: ie,
        content: se,
        existingEnvelope: P
      });
    }
    const B = _[$] ?? _[0], T = B ? B.content : b, O = B ? B.state : null, R = B ? B.status : "idle", D = B ? B.swipeUid : `${k}_s0`, te = {
      turnUid: k,
      role: "assistant",
      status: R,
      content: T,
      state: O,
      activeSwipeUid: D,
      sendDate: (B == null ? void 0 : B.sendDate) ?? y,
      swipes: _
    };
    r.push(te), d.set(k, g), c.push({
      messageIndex: g,
      role: "assistant",
      sendDate: (B == null ? void 0 : B.sendDate) ?? y,
      content: T,
      activeSwipeIndex: $,
      swipes: C,
      existingEnvelope: O
    }), f.push({
      id: `${k}-${D}`,
      role: "assistant",
      text: T,
      turnUid: k,
      status: R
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
function Jf(a, i, o) {
  var h;
  let r, c = 0;
  if (i.state) {
    const y = o.encode(i.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    r = y.payload, c = y.byteLength;
  }
  const f = i.activeSwipeUid ?? `${i.turnUid}_s0`, d = wx(i.turnUid, f, r);
  Vt(a.extra) || (a.extra = {});
  const m = Vt(a.extra);
  m && (m.mvu_turn_uid = d.mvu_turn_uid, m.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? m.mvu_state_payload = d.mvu_state_payload : delete m.mvu_state_payload);
  const g = Array.isArray(a.swipes) ? a.swipes.length : 0, v = typeof a.swipe_id == "number" && a.swipe_id >= 0 ? a.swipe_id : 0;
  if (g > 0 || Array.isArray(a.swipe_info)) {
    const y = Math.max(g, ((h = a.swipe_info) == null ? void 0 : h.length) ?? 0, v + 1);
    Array.isArray(a.swipe_info) || (a.swipe_info = []);
    for (let b = 0; b < y; b++) {
      a.swipe_info[b] || (a.swipe_info[b] = {});
      const S = a.swipe_info[b];
      if (!S) continue;
      Vt(S.extra) || (S.extra = {});
      const k = Vt(S.extra);
      k && (k.mvu_turn_uid = i.turnUid, b === v && (k.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? k.mvu_state_payload = d.mvu_state_payload : delete k.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: c };
}
function q_(a) {
  if (typeof a == "string") return a;
  const i = Vt(a);
  if (!i) return "";
  if (typeof i.content == "string") return i.content;
  if (typeof i.text == "string") return i.text;
  if (Array.isArray(i.choices) && i.choices.length > 0) {
    const o = Vt(i.choices[0]), r = Vt(o == null ? void 0 : o.message);
    if (typeof (r == null ? void 0 : r.content) == "string") return r.content;
    if (typeof (o == null ? void 0 : o.text) == "string") return o.text;
  }
  return "";
}
function I_(a) {
  return async (i) => {
    if (i.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const o = a.getFreshContext(), c = a.getSettings().subApiProfileId;
    if (c.length > 0 && o.ConnectionManagerRequestService && typeof o.ConnectionManagerRequestService.sendRequest == "function") {
      const d = U_(i.signal), m = {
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
        rawText: q_(g),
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
const V_ = `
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
function G_(a) {
  return FC(a).filter((i) => i.kind !== "markdown");
}
function Y_(a) {
  return dt.createElement(
    "div",
    { className: "mvu-floor-cards", "data-mvu-theme": a.theme },
    a.segments.map((i, o) => i.kind === "fight" ? dt.createElement(WC, { key: `f-${o}`, data: i.parsed }) : i.kind === "character" ? dt.createElement(e_, { key: `c-${o}`, data: i.parsed, raw: i.raw }) : i.kind === "time" ? dt.createElement(t_, { key: `t-${o}`, data: i.parsed }) : i.kind === "director_notes" ? dt.createElement(n_, { key: `d-${o}`, data: i.parsed }) : null)
  );
}
function X_(a = () => typeof document < "u" ? document.getElementById("chat") : null) {
  const i = /* @__PURE__ */ new Map(), o = (f) => {
    const d = i.get(f);
    d && (d.root.unmount(), d.hostEl.remove(), i.delete(f));
  };
  return { syncFloors: (f, d = "default") => {
    const m = a();
    if (!m) return 0;
    const g = /* @__PURE__ */ new Set();
    let v = 0;
    const h = Wo(d);
    for (const y of f) {
      const b = G_(y.content);
      if (b.length === 0) {
        o(y.messageIndex);
        continue;
      }
      const S = m.querySelector(`.mes[mesid="${y.messageIndex}"]`);
      if (!S)
        continue;
      g.add(y.messageIndex);
      const k = `${h}:${xn(y.content)}`, E = i.get(y.messageIndex);
      if (E && E.fingerprint === k && E.hostEl.isConnected) {
        v++;
        continue;
      }
      E && o(y.messageIndex);
      const $ = document.createElement("div");
      $.setAttribute("data-mvu-floor-card-host", String(y.messageIndex));
      const Q = $.attachShadow({ mode: "open" }), _ = document.createElement("style");
      _.textContent = V_, Q.appendChild(_);
      const C = document.createElement("div");
      Q.appendChild(C);
      const B = S.querySelector(".mes_text");
      B && B.parentNode ? B.parentNode.insertBefore($, B.nextSibling) : S.appendChild($);
      const T = Ry.createRoot(C);
      T.render(dt.createElement(Y_, { segments: b, theme: h })), i.set(y.messageIndex, { hostEl: $, root: T, fingerprint: k }), v++;
    }
    for (const y of [...i.keys()])
      g.has(y) || o(y);
    return v;
  }, dispose: () => {
    for (const f of [...i.keys()])
      o(f);
  } };
}
function P_(a, i) {
  const o = (a || "Char").trim().replace(/[^\p{L}\p{N}_-]+/gu, "_").slice(0, 24) || "Char", r = xn(i || "default-chat").slice(0, 8);
  return `MVU_${o}_${r}`;
}
function kv() {
  if (typeof globalThis > "u") return null;
  const a = globalThis, i = typeof a.getWorldbook == "function" ? a.getWorldbook : void 0, o = typeof a.createWorldbook == "function" ? a.createWorldbook : void 0, r = typeof a.replaceWorldbook == "function" ? a.replaceWorldbook : void 0, c = typeof a.updateWorldbookWith == "function" ? a.updateWorldbookWith : void 0, f = typeof a.getChatWorldbookName == "function" ? a.getChatWorldbookName : void 0, d = typeof a.rebindChatWorldbook == "function" ? a.rebindChatWorldbook : void 0;
  return !i && !c && !r ? null : {
    ...i ? { getWorldbook: i } : {},
    ...o ? { createWorldbook: o } : {},
    ...r ? { replaceWorldbook: r } : {},
    ...c ? { updateWorldbookWith: c } : {},
    ...f ? { getChatWorldbookName: f } : {},
    ...d ? { rebindChatWorldbook: d } : {}
  };
}
function Q_(a, i) {
  var r;
  const o = [];
  for (const c of a) {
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
function Dv(a) {
  return (a.name ?? a.comment ?? "").trim();
}
function Ov(a, i) {
  const o = [...a];
  for (const r of i) {
    const c = Dv(r), f = o.findIndex((d) => Dv(d) === c);
    f >= 0 ? o[f] = { ...o[f], ...r } : o.push(r);
  }
  return o;
}
async function K_(a) {
  var d, m;
  const { api: i } = a, o = P_(a.characterName, a.chatId), r = Q_(a.locations, a.characters);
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
      i.updateWorldbookWith(o, (g) => Ov(g, r))
    ), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: r.length };
  if (i.getWorldbook && i.replaceWorldbook) {
    let g = [];
    try {
      g = await Promise.resolve(i.getWorldbook(o));
    } catch {
      g = [];
    }
    const v = Ov(g, r);
    return await Promise.resolve(i.replaceWorldbook(o, v)), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: r.length };
  }
  return {
    ok: !1,
    bookName: o,
    forkedFrom: c,
    upsertedCount: 0,
    reason: "No SillyTavern worldbook write API available"
  };
}
const F_ = /\[InitVar\]([\s\S]*?)(?:\[\/InitVar\]|$)/i;
function ki(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function wv(a) {
  if (!a) return null;
  const i = F_.exec(a);
  if (!i || !i[1]) return null;
  const o = i[1].trim(), r = o.indexOf("{"), c = o.lastIndexOf("}");
  if (r < 0 || c <= r) return null;
  try {
    const f = JSON.parse(o.slice(r, c + 1));
    if (ki(f))
      return f;
  } catch {
    return null;
  }
  return null;
}
function Z_(a) {
  const i = {}, o = {}, r = {}, c = {}, f = {}, d = {}, m = a.环境;
  ki(m) && (typeof m.时间 == "string" && m.时间.trim() && (o.time = m.时间.trim(), d.time = m.时间.trim()), typeof m.地点 == "string" && m.地点.trim() && (o.location = m.地点.trim(), d.location = m.地点.trim()), typeof m.当前目标 == "string" && m.当前目标.trim() && (o.currentGoal = m.当前目标.trim()), typeof m.地点简记 == "string" && m.地点简记.trim() && (o.locationNote = m.地点简记.trim(), d.locationSummary = m.地点简记.trim()));
  const g = a.主角;
  if (ki(g)) {
    typeof g.金钱 == "number" && Number.isFinite(g.金钱) && (i.goldSet = Math.max(0, Math.floor(g.金钱)));
    const S = g.精力或法力 ?? g.精力 ?? g.法力;
    typeof S == "number" && Number.isFinite(S) && (c.mpSet = Math.max(0, Math.floor(S))), typeof g.当前武器 == "string" && g.当前武器.trim() && (f.equippedWeapon = g.当前武器.trim(), c.weapon = g.当前武器.trim()), typeof g.当前防具 == "string" && g.当前防具.trim() && (f.equippedArmor = g.当前防具.trim(), c.armor = g.当前防具.trim());
    for (const [k, E] of Object.entries(g))
      k.endsWith("(底线)") && typeof E == "number" && Number.isFinite(E) && (r[k] = { current: Math.max(0, Math.round(E)) });
  }
  const v = a.道具;
  if (ki(v)) {
    const S = {};
    for (const [k, E] of Object.entries(v))
      typeof E == "number" && Number.isFinite(E) && E > 0 && (S[k] = Math.floor(E));
    Object.keys(S).length > 0 && (f.inventorySet = S);
  }
  const h = a.状态Buff;
  if (ki(h)) {
    const S = {};
    for (const [k, E] of Object.entries(h))
      typeof E == "string" && E.trim() && (S[k] = E.trim());
    Object.keys(S).length > 0 && (i.buffsSet = S);
  }
  const y = a.技能;
  if (ki(y)) {
    const S = {};
    for (const [k, E] of Object.entries(y))
      typeof E == "string" && E.trim() && (S[k] = E.trim());
    Object.keys(S).length > 0 && (i.skillsSet = S);
  }
  Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r);
  const b = {};
  return Object.keys(i).length > 0 && (b["mvu-base"] = i), Object.keys(c).length > 0 && (b["d20-combat"] = c), Object.keys(f).length > 0 && (b["items-economy"] = f), Object.keys(d).length > 0 && (b.atlas = d), b;
}
function J_(a) {
  return a === "swipe" || a === "regenerate" || a === "continue" || a === "impersonate" ? a : "normal";
}
function W_(a) {
  return a.eventTypes ?? a.event_types ?? {};
}
function eA() {
  return {
    now: () => Date.now(),
    setTimeout: (a, i) => globalThis.setTimeout(a, i),
    clearTimeout: (a) => {
      typeof a == "number" && globalThis.clearTimeout(a);
    }
  };
}
function Is(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 ? a : typeof a == "string" && /^\d+$/.test(a) ? Number.parseInt(a, 10) : null;
}
function tA(a, i) {
  var cr;
  const o = typeof a == "function" ? a : () => a, r = i && typeof i == "object" && "nodeType" in i ? { mountTarget: i } : i ?? {}, c = Ws, f = r.scheduler ?? eA(), d = tu(), m = o();
  let g = Zf(m);
  const v = $v({
    createAbortController: Nv
  }), h = r1({
    world: g,
    codec: d,
    tokenManager: v
  }), y = Qv(), b = E_(), S = z_(jy()), k = u_(), E = /* @__PURE__ */ new Map(), $ = [];
  let Q = 0, _ = !1, C = [], B = /* @__PURE__ */ new Map(), T = [], O = [], R = !1, D = "idle", te = `WAL 就绪 (${b.getBackend()})`;
  const ee = async (I) => {
    Q++;
    try {
      return await I();
    } finally {
      Q--;
    }
  }, se = () => $y(o()), le = (I) => L_(o(), I), W = I_({
    getFreshContext: o,
    getSettings: se,
    runWithQuietReentrancyGuard: ee
  }), ie = cS({
    scheduler: f,
    createAbortController: Nv,
    requestSubApi: W,
    debounceMs: r.debounceMs ?? eu,
    ...r.timeoutMs !== void 0 ? { timeoutMs: r.timeoutMs } : {},
    ...r.maxRetries !== void 0 ? { maxRetries: r.maxRetries } : {},
    diagnostics: y,
    validateToken: (I) => v.validate(I)
  }), ue = (I) => {
    const K = o();
    typeof K.setExtensionPrompt == "function" && K.setExtensionPrompt(c, I, 1, 0);
  }, F = (I) => {
    if (h.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const K = h.formatSummaries(I), ne = Object.values(K).filter((ye) => ye.length > 0);
    return ne.length > 0 ? ne.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, X = () => {
    const I = Mi(C, "normal", C.length);
    return I.ancestorState ? {
      envelope: I.ancestorState,
      baseTurnUid: I.ancestorState.meta.turnUid,
      baseSwipeUid: I.ancestorState.meta.swipeUid
    } : {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  }, P = () => {
    const I = Mi(C, "normal", C.length);
    return F(I.ancestorState);
  }, fe = () => {
    const I = Mi(C, "normal", C.length);
    return h.formatSummaries(I.ancestorState);
  }, Y = () => Object.values(h.getCircuitStates()), de = () => {
    const I = h.getRealmManager();
    return h.listPluginIds().map((K) => {
      const ne = h.getPluginManifest(K);
      return {
        pluginId: K,
        displayName: (ne == null ? void 0 : ne.displayName) ?? K,
        ...(ne == null ? void 0 : ne.description) !== void 0 ? { description: ne.description } : {},
        scope: (ne == null ? void 0 : ne.scope) ?? "global",
        criticality: (ne == null ? void 0 : ne.criticality) ?? "critical",
        extractionMode: (ne == null ? void 0 : ne.extractionMode) ?? "subapi",
        toggleable: (ne == null ? void 0 : ne.toggleable) ?? !0,
        enabled: I.isModuleEnabledFlag(K)
      };
    });
  }, he = () => {
    const I = X();
    return h.buildDeclarativePanels(I.envelope);
  }, xe = (I, K, ne) => {
    const ye = X(), Oe = h.dispatchAction({
      pluginId: I,
      actionType: K,
      ...ne !== void 0 ? { params: ne } : {},
      baseEnvelope: ye.envelope,
      baseTurnUid: ye.baseTurnUid,
      baseSwipeUid: ye.baseSwipeUid,
      nowMs: f.now(),
      persistToStagedDraft: !0
    });
    return Oe.ok && Te(), Oe;
  }, N = (I) => c_({
    pluginId: I.pluginId,
    slot: I.slot,
    getSnapshot: () => {
      var ne;
      const K = h.getStagedDraftManager().getDraft();
      return K ? K.draftNamespaces : ((ne = X().envelope) == null ? void 0 : ne.namespaces) ?? {};
    },
    dispatchAction: (K, ne, ye) => {
      const Oe = xe(K, ne, ye);
      return Oe.ok ? { ok: !0 } : { ok: !1, reason: Oe.reason ?? Oe.failureCode ?? "DISPATCH_FAILED" };
    }
  }), q = (I = "normal", K) => {
    var Kt, Ie;
    const ne = zx(C, I, C.length), ye = h.getStagedDraftManager().getDraft() !== null;
    if (ne.clearPrompt && !ye || h.getActivePluginIds().length === 0)
      return null;
    const Oe = ((Kt = ne.ancestorState) == null ? void 0 : Kt.meta.turnUid) ?? "turn_0", $e = ((Ie = ne.ancestorState) == null ? void 0 : Ie.meta.swipeUid) ?? "swipe_turn_0_0", Re = C.slice(-6).map((ct) => ({
      role: ct.role,
      content: ct.content
    })), Be = se(), rt = kv() !== null;
    return h.assembleContext({
      baseEnvelope: ne.ancestorState,
      turnUid: Oe,
      swipeUid: $e,
      recentMessages: Re,
      ...K !== void 0 ? { queryText: K } : {},
      includeDicePool: !0,
      includePluginGmPrompts: Be.includePluginGmPrompts,
      includeDynamicCodex: !rt
    });
  };
  let ae = null;
  const re = X_();
  let j = "idle", me = "idle", pe = null, oe = null, ve = null, Ae = null, ut = "", bt = null, it;
  const Pe = () => {
    var K;
    const I = h.getStagedDraftManager().getDraft();
    return I ? I.draftNamespaces : ((K = X().envelope) == null ? void 0 : K.namespaces) ?? null;
  }, Me = (I, K) => {
    const ne = kv();
    if (!ne) return;
    const ye = K.namespaces.atlas;
    if (typeof ye != "object" || ye === null || Array.isArray(ye)) return;
    const Oe = ye, $e = Oe.nodes, Re = Oe.roster, Be = [];
    if (typeof $e == "object" && $e !== null && !Array.isArray($e)) {
      for (const Ie of Object.values($e))
        if (typeof Ie == "object" && Ie !== null && typeof Ie.name == "string") {
          const ct = Ie;
          Be.push({
            name: String(ct.name),
            ...typeof ct.summary == "string" ? { summary: ct.summary } : {},
            ...typeof ct.danger == "string" ? { danger: ct.danger } : {}
          });
        }
    }
    const rt = [];
    if (typeof Re == "object" && Re !== null && !Array.isArray(Re)) {
      for (const Ie of Object.values(Re))
        if (typeof Ie == "object" && Ie !== null && typeof Ie.name == "string") {
          const ct = Ie;
          rt.push({
            name: String(ct.name),
            dossier: typeof ct.dossier == "string" ? ct.dossier : "",
            ...Array.isArray(ct.keywords) ? { keywords: ct.keywords.filter((Ll) => typeof Ll == "string") } : {}
          });
        }
    }
    if (Be.length === 0 && rt.length === 0) return;
    const Kt = g.characterId || Ff(o());
    K_({
      api: ne,
      characterName: Kt,
      chatId: I,
      locations: Be,
      characters: rt
    }).then((Ie) => {
      Ie.ok && (bt = `已同步 ${Ie.bookName}（+${Ie.upsertedCount} 条绿灯条目${Ie.forkedFrom ? ` · 分叉自 ${Ie.forkedFrom}` : ""}）`, ae == null || ae.update({ worldbookStatus: bt }));
    });
  }, Nt = () => {
    if (!Ae) return;
    const I = [...C].reverse().find((ne) => ne.role === "assistant" && ne.content.trim().length > 0);
    if (!I) return;
    const K = `${I.turnUid}:${I.activeSwipeUid ?? ""}:${xn(I.content)}`;
    K !== ut && (ut = K, Ae(I.content));
  }, Te = () => {
    var Oe;
    const I = P(), K = se(), ne = Mv(o());
    S.dispatchFrame({
      world: g,
      summary: I,
      cues: O,
      budgetWarning: R,
      walNotice: te
    }), Nt();
    const ye = [];
    for (const $e of C) {
      if ($e.role !== "assistant") continue;
      const Re = B.get($e.turnUid);
      Re !== void 0 && ye.push({ messageIndex: Re, content: $e.content });
    }
    re.syncFloors(ye, K.theme), ae == null || ae.update({
      messages: [...T],
      stageSummary: I,
      stageCues: O,
      budgetWarning: R,
      syncStatus: D,
      pluginSummaries: fe(),
      circuitStates: Y(),
      diagnostics: y.list(),
      walNotice: te,
      stateSnapshot: Pe(),
      worldbookStatus: bt,
      theme: K.theme,
      subApiProfiles: ne,
      subApiProfileId: K.subApiProfileId,
      hd2dStageStatus: j,
      studioPaintStatus: me,
      visualNotice: pe,
      enableStructuredCards: !0,
      declarativePanels: he(),
      customViews: k.listAll(),
      createCustomViewBridge: N,
      modules: de(),
      realms: h.getRealmManager().listRealms(),
      activeRealmId: ((Oe = h.getActiveRealm()) == null ? void 0 : Oe.realmId) ?? null,
      stagedDraft: h.getStagedDraftManager().getDraft()
    });
  }, ht = () => {
    T = C.map((I, K) => ({
      id: `${I.turnUid}-${I.activeSwipeUid ?? K}`,
      role: I.role,
      text: I.content,
      turnUid: I.turnUid,
      ...I.role === "assistant" ? { status: I.status } : {}
    }));
  }, Gt = () => {
    const I = o(), K = I.chatId ?? "default-chat", ne = Array.isArray(I.chat) ? I.chat : [], ye = H_(ne, d, K);
    return C = [...ye.floors], B = new Map(ye.floorIndexToMessageIndex), T = [...ye.shellMessages], { chatId: K, hostSnapshots: ye.hostSnapshots };
  }, Xn = () => {
    if (h.listPluginIds().length === 0 || C.length === 0 || Mi(C, "normal", C.length).ancestorState !== null) return !1;
    const K = C.findIndex((Ie) => Ie.role === "assistant");
    if (K < 0) return !1;
    const ne = C[K];
    if (!ne) return !1;
    let ye = null;
    for (const Ie of g.loreEntries)
      if (ye = wv(Ie), ye) break;
    if (ye || (ye = wv(ne.content)), !ye) return !1;
    const Oe = Z_(ye);
    if (Object.keys(Oe).length === 0) return !1;
    const $e = ne.activeSwipeUid ?? `${ne.turnUid}_s0`, Re = v.issueToken({
      floorTurnUid: ne.turnUid,
      swipeUid: $e
    }), Be = h.commitTurn({
      turnUid: ne.turnUid,
      swipeUid: $e,
      content: ne.content,
      updatedAtMs: f.now(),
      ancestorState: null,
      rawDeltas: Oe,
      token: Re
    });
    if (Be.status !== "committed" || !Be.envelope) return !1;
    const rt = zo(ne, $e, "committed", Be.envelope);
    C[K] = rt, D = "committed";
    const Kt = B.get(ne.turnUid);
    if (Kt !== void 0) {
      const Ie = o(), ct = Array.isArray(Ie.chat) ? Ie.chat[Kt] : void 0;
      ct && Jf(ct, rt, d);
    }
    return ht(), !0;
  }, Sn = async () => {
    const I = o();
    typeof I.saveChat == "function" ? await I.saveChat() : typeof I.saveChatConditional == "function" && await I.saveChatConditional();
  }, nn = (I) => {
    h.registerPlugin(I), E.set(I.id, {
      id: I.id,
      extractionSpec: I.extractionSpec
    }), Te();
  }, _e = (I) => {
    const K = h.unregisterPlugin(I);
    return E.delete(I), K && Te(), K;
  }, He = (I) => {
    k.register(I), Te();
  };
  r.registerDefaultPlugin !== !1 && nn(yS()), r.registerV2DefaultPack === !0 && (nn(GS()), nn(hE()), nn(UE()), nn(oC()), nn(CC()), He(jC()));
  const ot = async (I, K = {}) => {
    if (_) return null;
    const ne = o(), Oe = (Array.isArray(ne.chat) ? ne.chat : [])[I];
    if (!Oe || Oe.is_user || Oe.is_system)
      return null;
    const $e = Gt(), Re = C.findIndex((tt) => B.get(tt.turnUid) === I);
    if (Re < 0) return null;
    const Be = C[Re];
    if (!Be || Be.role !== "assistant") return null;
    const rt = Be.activeSwipeUid ?? `${Be.turnUid}_s0`, Kt = Mi(C, "regenerate", Re), Ie = F(Kt.ancestorState);
    C[Re] = zo(Be, rt, "syncing_state", null), D = "syncing_state", ht(), Te();
    const ct = v.issueToken({
      floorTurnUid: Be.turnUid,
      swipeUid: rt
    }), Ll = new Set(h.getSubApiExtractablePluginIds()), fr = [...E.values()].filter((tt) => Ll.has(tt.id)), qi = {
      ancestorSummary: Ie,
      latestStory: Be.content,
      plugins: fr,
      token: ct
    }, zn = K.debounced ? await ie.scheduleDebounced(qi) : await ie.executeNow(qi);
    if (_ || !v.validate(ct).valid)
      return {
        turnUid: Be.turnUid,
        swipeUid: rt,
        status: "stale",
        summary: P(),
        cues: O,
        budgetWarning: R,
        subApiResult: zn
      };
    if (!zn.ok) {
      const tt = zn.floorStatusSuggestion, Cn = C[Re];
      return Cn && (C[Re] = zo(Cn, rt, tt, null)), D = tt, ht(), Te(), {
        turnUid: Be.turnUid,
        swipeUid: rt,
        status: tt,
        summary: P(),
        cues: O,
        budgetWarning: R,
        subApiResult: zn
      };
    }
    const an = h.commitTurn({
      turnUid: Be.turnUid,
      swipeUid: rt,
      content: Be.content,
      updatedAtMs: f.now(),
      ancestorState: Kt.ancestorState,
      rawDeltas: zn.deltas,
      token: ct
    });
    if (an.status !== "committed" || !an.envelope) {
      const tt = an.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", Cn = C[Re];
      return Cn && (C[Re] = zo(Cn, rt, tt, null)), D = tt, ht(), Te(), {
        turnUid: Be.turnUid,
        swipeUid: rt,
        status: tt,
        summary: P(),
        cues: O,
        budgetWarning: R,
        subApiResult: zn
      };
    }
    const ll = zo(
      C[Re] ?? Be,
      rt,
      "committed",
      an.envelope
    );
    C[Re] = ll, O = an.stageCues, R = an.budgetWarning, D = "committed";
    const Ii = o(), En = Array.isArray(Ii.chat) ? Ii.chat[I] : void 0;
    En && Jf(En, ll, d).ok && await Sn();
    const At = s1(
      $e.chatId,
      ll.sendDate ?? new Date(f.now()).toISOString(),
      ll.content,
      an.envelope,
      f.now()
    );
    return await b.append(At), te = `WAL 已写入 (${b.getBackend()})`, Me($e.chatId, an.envelope), ht(), Te(), {
      turnUid: Be.turnUid,
      swipeUid: rt,
      status: "committed",
      summary: P(),
      cues: an.stageCues,
      budgetWarning: an.budgetWarning,
      subApiResult: zn
    };
  }, Yt = async (I) => {
    const K = B.get(I);
    return K === void 0 ? null : ot(K, { debounced: !1 });
  }, Rn = async (I, K) => {
    const ne = await b.recoverForChat(I, K);
    if (ne.recoveries.length > 0) {
      const ye = o(), Oe = Array.isArray(ye.chat) ? ye.chat : [];
      let $e = !1;
      for (const Re of ne.recoveries) {
        const Be = Oe[Re.messageIndex];
        if (!Be) continue;
        const rt = {
          turnUid: Re.entry.envelope.meta.turnUid,
          content: typeof Be.mes == "string" ? Be.mes : "",
          state: Re.entry.envelope,
          activeSwipeUid: Re.entry.envelope.meta.swipeUid,
          sendDate: Re.entry.sendDate
        };
        Jf(Be, rt, d).ok && ($e = !0);
      }
      $e && (await Sn(), Gt()), te = `WAL 已补写恢复 ${ne.recoveries.length} 条状态`, Te();
    }
    return ne;
  }, oa = (...I) => {
    const K = typeof I[0] == "string" ? I[0] : "normal", ne = !!I[2], ye = J_(K), $e = jx({
      dryRun: ne,
      rawType: K,
      quietReentrancyDepth: Q
    });
    if ($.push({
      timestampMs: Date.now(),
      rawType: K,
      dryRun: ne,
      quietReentrancyDepth: Q,
      skippedByGuard: $e,
      argTypes: I.map((Be) => Be === null ? "null" : typeof Be)
    }), $e)
      return;
    const Re = q(ye);
    !Re || Re.combinedPrompt.trim().length === 0 ? ue("") : ue(Re.combinedPrompt), ye !== "impersonate" && (D = "streaming", Te());
  }, nr = (...I) => {
    const K = o(), ne = Array.isArray(K.chat) ? K.chat : [], ye = Is(I[0]) ?? ne.length - 1;
    ye < 0 || ye >= ne.length || ot(ye, { debounced: !1 });
  }, Li = (...I) => {
    const K = o(), ne = Array.isArray(K.chat) ? K.chat : [], ye = Is(I[0]) ?? ne.length - 1;
    if (ye < 0 || ye >= ne.length) return;
    Gt();
    const Oe = C.find(($e) => B.get($e.turnUid) === ye);
    if (!(!Oe || Oe.role !== "assistant")) {
      if (Oe.status === "committed" && Oe.state) {
        D = "committed", ht(), Te();
        return;
      }
      ot(ye, { debounced: !0 });
    }
  }, zl = (...I) => {
    const K = Is(I[0]);
    if (K !== null && K < C.length) {
      const ne = C[K];
      ne && (C = [...Ux(C, ne.turnUid, f.now()).floors]);
    }
    Gt(), Te();
  }, $l = (...I) => {
    var Oe;
    const K = Is(I[0]), ne = o(), ye = Array.isArray(ne.chat) ? ne.chat : [];
    if (K !== null && K < C.length && ye[K]) {
      const $e = C[K], Re = typeof ((Oe = ye[K]) == null ? void 0 : Oe.mes) == "string" ? ye[K].mes : "";
      if ($e) {
        C = [...$x(C, $e.turnUid, Re, f.now()).floors], D = "stale", ht(), Te();
        return;
      }
    }
    Gt(), Te();
  }, Ul = (I, K) => {
    const ne = I.trim() || `动态副本-${h.getRealmManager().listRealms().length + 1}`, Oe = {
      realmId: Yo(
        "realm",
        `${ne}|${f.now()}|${h.getRealmManager().listRealms().length}`
      ),
      name: ne,
      kind: "realm",
      createdAtMs: f.now(),
      ...K !== void 0 ? { rulesPrompt: K } : {}
    }, $e = h.enterRealm(Oe);
    return Te(), $e;
  }, ar = () => {
    ue(""), v.advanceChatEpoch("chat_changed"), ie.cancelPending(), h.getStagedDraftManager().discard(), h.exitRealm();
    const I = o();
    g = Zf(I), S.resetActive(), O = [], R = !1, D = "idle";
    const { chatId: K, hostSnapshots: ne } = Gt();
    Xn(), te = `切聊已清空注入 (${b.getBackend()})`, Te(), ne.length > 0 && Rn(K, ne);
  }, lr = () => oe || (j = "loading", pe = "正在按需加载 HD-2D 像素剧场…", Te(), oe = (async () => {
    try {
      const I = await import("./src-CsRqe9pE.js"), K = I.createHd2dStageRenderer(
        it ? { worldAdapters: it } : {}
      );
      it = K.suite.worldAdapters, Ae = (ye) => K.enqueueFromText(ye), ut = "";
      const ne = I.createHd2dStageCustomView({
        controller: K
      });
      return S.register(K), S.setActive(K.id), j = "ready", pe = "HD-2D 像素剧场已按需就绪", He(ne), K.id;
    } catch (I) {
      throw oe = null, j = "error", pe = `HD-2D 剧场加载失败：${I instanceof Error ? I.message : String(I)}`, Te(), I;
    }
  })(), oe), Xt = () => ve || (me = "loading", pe = "正在按需加载 1D 像素工坊…", Te(), ve = (async () => {
    try {
      const K = (await import("./src-CHP9qQZ1.js")).createStudioPaintCustomView(
        it ? { worldAdapters: it } : {}
      );
      return me = "ready", pe = "1D 像素工坊已就绪（请切至「视图」标签页打开）", He(K), K.id;
    } catch (I) {
      throw ve = null, me = "error", pe = `1D 像素工坊加载失败：${I instanceof Error ? I.message : String(I)}`, Te(), I;
    }
  })(), ve), Bi = se(), ir = Ff(m), or = Bi.expandedByCharacter[ir] ?? !1;
  r.mountTarget && (ae = w_(r.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V2)",
    initialExpanded: or,
    messages: T,
    stageSummary: P(),
    stageCues: O,
    pluginSummaries: fe(),
    circuitStates: Y(),
    diagnostics: y.list(),
    syncStatus: D,
    walNotice: te,
    theme: Bi.theme,
    onThemeChange: (I) => {
      le({ theme: I }), Te();
    },
    subApiProfiles: Mv(m),
    subApiProfileId: Bi.subApiProfileId,
    onSelectSubApiProfile: (I) => {
      le({ subApiProfileId: I.trim() }), Te();
    },
    hd2dStageStatus: j,
    studioPaintStatus: me,
    visualNotice: pe,
    onLoadHd2dStage: () => {
      lr();
    },
    onLoadStudioPaint: () => {
      Xt();
    },
    enableStructuredCards: !0,
    declarativePanels: he(),
    customViews: k.listAll(),
    createCustomViewBridge: N,
    modules: de(),
    realms: h.getRealmManager().listRealms(),
    activeRealmId: ((cr = h.getActiveRealm()) == null ? void 0 : cr.realmId) ?? null,
    stagedDraft: h.getStagedDraftManager().getDraft(),
    onSend: (I) => {
      const K = o(), ne = typeof document < "u" ? document.getElementById("send_textarea") : null;
      ne instanceof HTMLTextAreaElement && (ne.value = I, ne.dispatchEvent(new Event("input", { bubbles: !0 })));
      const ye = typeof document < "u" ? document.getElementById("send_but") : null;
      ye instanceof HTMLElement ? ye.click() : typeof K.generate == "function" && K.generate("normal");
    },
    onSwipe: () => {
      var K;
      const I = o();
      typeof ((K = I.swipe) == null ? void 0 : K.right) == "function" ? I.swipe.right() : typeof I.generate == "function" && I.generate("swipe");
    },
    onRetryFailed: (I) => {
      if (I) {
        Yt(I);
        return;
      }
      const K = [...C].reverse().find((ne) => ne.role === "assistant" && (ne.status === "sync_failed" || ne.status === "stale"));
      K && Yt(K.turnUid);
    },
    onResetCircuit: (I) => {
      h.resetPluginCircuit(I), Te();
    },
    onClearDiagnostics: () => {
      y.clear(), Te();
    },
    onDispatchAction: (I, K, ne) => {
      xe(I, K, ne);
    },
    onToggleModule: (I, K) => {
      h.setModuleEnabled(I, K), Te();
    },
    onSwitchRealm: (I) => {
      const K = h.getRealmManager().listRealms().find((ne) => ne.realmId === I);
      K ? h.enterRealm(K) : h.exitRealm(), Te();
    },
    onCreateRealm: (I) => {
      Ul(I);
    },
    onDiscardStagedDraft: () => {
      h.getStagedDraftManager().discard(), Te();
    },
    onExpandChange: (I) => {
      const K = o(), ne = Ff(K), ye = se();
      le({
        expandedByCharacter: {
          ...ye.expandedByCharacter,
          [ne]: I
        }
      });
    }
  }));
  const jn = W_(m), rr = jn.GENERATION_STARTED ?? "generation_started", Hi = jn.MESSAGE_RECEIVED ?? "message_received", sr = jn.MESSAGE_SWIPED ?? "message_swiped", ur = jn.MESSAGE_DELETED ?? "message_deleted", Na = jn.MESSAGE_EDITED ?? "message_edited", Pt = jn.CHAT_CHANGED ?? "chat_id_changed", pt = m.eventSource;
  pt && (pt.on(rr, oa), pt.on(Hi, nr), pt.on(sr, Li), pt.on(ur, zl), pt.on(Na, $l), pt.on(Pt, ar));
  const Rt = Gt();
  return Xn(), Te(), Rt.hostSnapshots.length > 0 && Rn(Rt.chatId, Rt.hostSnapshots), {
    promptKey: c,
    walStore: b,
    stageRendererRegistry: S,
    customViewRegistry: k,
    registerPlugin: nn,
    unregisterPlugin: _e,
    getRegisteredPluginIds: () => [...E.keys()],
    registerCustomView: He,
    registerStageRenderer: (I) => S.register(I),
    setActiveStageRenderer: (I) => S.setActive(I),
    mountLazyStagePack: async (I) => {
      const K = await I();
      return S.register(K.stageRenderer), S.setActive(K.stageRenderer.id), K.stageView ? He(K.stageView) : Te(), K.stageRenderer.id;
    },
    mountLazyCustomView: async (I) => {
      const K = await I();
      return He(K), K.id;
    },
    loadHd2dStage: lr,
    loadStudioPaint: Xt,
    setModuleEnabled: (I, K) => {
      const ne = h.setModuleEnabled(I, K);
      return ne.ok && Te(), ne;
    },
    getModuleToggleItems: de,
    enterRealm: (I) => {
      const K = h.enterRealm(I);
      return Te(), K;
    },
    createDynamicRealm: Ul,
    exitRealm: () => {
      h.exitRealm(), Te();
    },
    listRealms: () => h.getRealmManager().listRealms(),
    getActiveRealm: () => h.getActiveRealm(),
    dispatchAction: xe,
    getStagedDraft: () => h.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const I = h.getStagedDraftManager().discard();
      return I && Te(), I;
    },
    buildDeclarativePanels: he,
    assemblePromptContext: q,
    getFloors: () => [...C],
    getActiveSummary: P,
    getCircuitStates: Y,
    getDiagnostics: () => y.list(),
    clearDiagnostics: () => {
      y.clear(), Te();
    },
    getSettings: se,
    updateSettings: le,
    getWorldDomain: () => g,
    loadWorldDomain: (I, K) => (g = Zf(o(), I, K), Te(), g),
    getRecordedGenerations: () => [...$],
    setPromptContext: ue,
    runWithQuietReentrancyGuard: ee,
    syncAssistantFloor: ot,
    retryFailedFloor: Yt,
    recoverChatWal: Rn,
    dispose: () => {
      if (!_) {
        if (_ = !0, ue(""), v.dispose(), ie.dispose(), h.dispose(), pt) {
          const I = (K, ne) => {
            typeof pt.removeListener == "function" ? pt.removeListener(K, ne) : typeof pt.off == "function" && pt.off(K, ne);
          };
          I(rr, oa), I(Hi, nr), I(sr, Li), I(ur, zl), I(Na, $l), I(Pt, ar);
        }
        S.disposeAll(), Ae = null, ut = "", re.dispose(), b.dispose(), ae == null || ae.dispose();
      }
    }
  };
}
let Vs = null;
function nA() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const a = window.SillyTavern;
  return !a || typeof a.getContext != "function" ? null : (Vs && Vs.dispose(), Vs = tA(
    () => {
      var i, o;
      return ((o = (i = window.SillyTavern) == null ? void 0 : i.getContext) == null ? void 0 : o.call(i)) ?? {};
    },
    { mountTarget: document.body, registerV2DefaultPack: !0 }
  ), Vs);
}
if (typeof window < "u" && typeof document < "u") {
  const a = () => {
    nA();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : a();
}
export {
  aA as C,
  $_ as D,
  _x as S,
  P_ as a,
  nA as b,
  Z_ as c,
  tA as d,
  Nv as e,
  X_ as f,
  Zf as g,
  H_ as h,
  Jf as i,
  kv as j,
  Mv as l,
  wv as p,
  $y as r,
  K_ as s,
  L_ as w
};

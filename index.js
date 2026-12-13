function Eo() {
  let i = !1, o;
  const s = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return i;
      },
      get reason() {
        return o;
      },
      addEventListener(f, m) {
        if (i) {
          m();
          return;
        }
        s.add(m);
      },
      removeEventListener(f, m) {
        s.delete(m);
      }
    },
    abort(f) {
      if (i) return;
      i = !0, o = f;
      const m = [...s];
      s.clear();
      for (const g of m)
        g();
    }
  };
}
function vo(i) {
  let o = 0;
  for (let s = 0; s < i.length; s++) {
    const r = i.charCodeAt(s);
    if (r <= 127)
      o += 1;
    else if (r <= 2047)
      o += 2;
    else if (r >= 55296 && r <= 56319) {
      const f = s + 1 < i.length ? i.charCodeAt(s + 1) : 0;
      f >= 56320 && f <= 57343 ? (o += 4, s++) : o += 3;
    } else r >= 56320 && r <= 57343, o += 3;
  }
  return o;
}
const mg = 8 * 1024, vg = 16 * 1024, Tc = "mvu_core_studio", hg = 3, Ac = 600, _o = 3, ho = 6, yg = 1;
function gg(i, o = 2166136261) {
  let s = o >>> 0;
  for (let r = 0; r < i.length; r++)
    s ^= i.charCodeAt(r), s = Math.imul(s, 16777619);
  return s >>> 0;
}
function Yu(i, o = 2166136261) {
  return gg(i, o).toString(16).padStart(8, "0");
}
function pg(i) {
  return i.replace(/\r\n?/g, `
`).trim();
}
function Tl(i) {
  const o = pg(i), s = Yu(o, 2166136261), r = Yu(`${o.length}${o}`, 2654435769);
  return `${s}${r}`;
}
function Qv(i, o, s = 0) {
  const r = i.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", f = Tl(`${r}:${s}:${o}`);
  return `${r}-${f}`;
}
function at(i) {
  if (typeof i != "object" || i === null || Array.isArray(i))
    return !1;
  const o = Object.getPrototypeOf(i);
  return o === Object.prototype || o === null;
}
function ba(i, o = 32) {
  const s = /* @__PURE__ */ new Set(), r = (f, m, g) => {
    if (g > o)
      return {
        ok: !1,
        reason: "MAX_DEPTH_EXCEEDED",
        path: m,
        detail: `Nesting depth exceeded limit (${o})`
      };
    if (f === null)
      return { ok: !0 };
    const b = typeof f;
    if (b === "string" || b === "boolean")
      return { ok: !0 };
    if (b === "number")
      return Number.isFinite(f) ? { ok: !0 } : {
        ok: !1,
        reason: "NON_FINITE_NUMBER",
        path: m,
        detail: `Non-finite number (${String(f)}) is not allowed`
      };
    if (b === "bigint")
      return {
        ok: !1,
        reason: "BIGINT",
        path: m,
        detail: "BigInt values are not JSON-serializable"
      };
    if (b === "symbol")
      return {
        ok: !1,
        reason: "SYMBOL",
        path: m,
        detail: "Symbol values are not JSON-serializable"
      };
    if (b === "function")
      return {
        ok: !1,
        reason: "FUNCTION",
        path: m,
        detail: "Function values are not JSON-serializable"
      };
    if (b === "undefined")
      return {
        ok: !1,
        reason: "UNDEFINED_VALUE",
        path: m,
        detail: "Undefined values are not permitted in persisted state"
      };
    if (typeof f == "object" && f !== null) {
      if (s.has(f))
        return {
          ok: !1,
          reason: "CIRCULAR_REFERENCE",
          path: m,
          detail: "Circular reference detected"
        };
      if (Array.isArray(f)) {
        s.add(f);
        for (let M = 0; M < f.length; M++) {
          const h = r(f[M], `${m}[${M}]`, g + 1);
          if (!h.ok)
            return s.delete(f), h;
        }
        return s.delete(f), { ok: !0 };
      }
      if (!at(f))
        return {
          ok: !1,
          reason: "UNSUPPORTED_OBJECT",
          path: m,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      s.add(f);
      const S = Object.keys(f);
      for (const M of S) {
        const h = r(f[M], `${m}.${M}`, g + 1);
        if (!h.ok)
          return s.delete(f), h;
      }
      return s.delete(f), { ok: !0 };
    }
    return {
      ok: !1,
      reason: "UNSUPPORTED_OBJECT",
      path: m,
      detail: "Unsupported value type"
    };
  };
  return r(i, "$", 0);
}
function ke(i) {
  const o = /* @__PURE__ */ new Set(), s = (r) => {
    if (!(typeof r != "object" || r === null) && !o.has(r)) {
      if (o.add(r), Array.isArray(r)) {
        for (const f of r)
          s(f);
        Object.freeze(r);
        return;
      }
      if (at(r)) {
        for (const f of Object.keys(r))
          s(r[f]);
        Object.freeze(r);
        return;
      }
      Object.freeze(r);
    }
  };
  return s(i), i;
}
function Gl(i, o = 32) {
  const s = ba(i, o);
  if (!s.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${s.path}: ${s.detail}`);
  const r = (f) => {
    if (f === null || typeof f != "object")
      return f;
    if (Array.isArray(f))
      return f.map((m) => r(m));
    if (at(f)) {
      const m = {};
      for (const g of Object.keys(f))
        m[g] = r(f[g]);
      return m;
    }
    return f;
  };
  return r(i);
}
const bg = "mvu-full-snapshot-v1";
function Sg(i) {
  return i === "idle" || i === "streaming" || i === "syncing_state" || i === "committed" || i === "sync_failed" || i === "stale";
}
function Eg(i) {
  if (!at(i))
    return null;
  const o = {};
  for (const s of Object.keys(i)) {
    if (s.length === 0)
      return null;
    const r = i[s];
    if (typeof r != "number" || !Number.isInteger(r) || r < 1)
      return null;
    o[s] = r;
  }
  return o;
}
function _g(i) {
  if (!at(i))
    return null;
  const o = i.turnUid, s = i.swipeUid, r = i.contentFingerprint, f = i.status, m = i.updatedAtMs, g = Eg(i.schemaVersions);
  return typeof o != "string" || o.length === 0 || typeof s != "string" || s.length === 0 || typeof r != "string" || r.length === 0 || !Sg(f) || typeof m != "number" || !Number.isFinite(m) || m < 0 || g === null ? null : {
    turnUid: o,
    swipeUid: s,
    contentFingerprint: r,
    status: f,
    updatedAtMs: m,
    schemaVersions: g
  };
}
function to(i) {
  if (!at(i))
    return null;
  const o = _g(i.meta);
  if (o === null)
    return null;
  const s = i.namespaces;
  if (!at(s) || !ba(s).ok)
    return null;
  const f = {};
  for (const m of Object.keys(s))
    f[m] = Gl(s[m]);
  return ke({
    meta: o,
    namespaces: f
  });
}
function xc(i) {
  const o = mg, s = vg;
  if (!Number.isFinite(o) || o <= 0 || !Number.isFinite(s) || s < o)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: bg,
    encode(r) {
      const f = ba(r);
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
      const m = to(r);
      if (m === null)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "INVALID_ENVELOPE",
          detail: "Envelope failed structural validation"
        };
      const g = JSON.stringify(m), b = vo(g);
      return b > s ? {
        ok: !1,
        payload: "",
        byteLength: b,
        warning: !0,
        exceededHardLimit: !0,
        reason: "EXCEEDED_HARD_LIMIT",
        detail: `Snapshot size ${b} bytes exceeds hard limit ${s} bytes`
      } : {
        ok: !0,
        payload: g,
        byteLength: b,
        warning: b > o,
        exceededHardLimit: !1
      };
    },
    decode(r) {
      if (typeof r == "string") {
        if (r.trim().length === 0)
          return null;
        try {
          const f = JSON.parse(r);
          return to(f);
        } catch {
          return null;
        }
      }
      return to(r);
    }
  };
}
function Tg(i, o, s) {
  return s !== void 0 ? {
    mvu_turn_uid: i,
    mvu_swipe_uid: o,
    mvu_state_payload: s
  } : {
    mvu_turn_uid: i,
    mvu_swipe_uid: o
  };
}
function gc(i, o, s, r) {
  var S;
  const f = Ag(i);
  let m = !1;
  const g = f.map((M) => M.swipeUid !== o ? M : (m = !0, {
    ...M,
    mirroredTurnUid: i.turnUid,
    status: s,
    state: r
  }));
  if (!m)
    throw new Error(`Swipe '${o}' does not exist on floor '${i.turnUid}'`);
  return (i.activeSwipeUid ?? ((S = g[0]) == null ? void 0 : S.swipeUid)) === o ? {
    ...i,
    status: s,
    state: r,
    swipes: g
  } : {
    ...i,
    swipes: g
  };
}
function Ag(i) {
  var s, r;
  return i.swipes && i.swipes.length > 0 ? i.swipes : [
    {
      swipeUid: i.activeSwipeUid ?? ((s = i.state) == null ? void 0 : s.meta.swipeUid) ?? `${i.turnUid}-s0`,
      mirroredTurnUid: i.turnUid,
      sendDate: i.sendDate ?? "",
      content: i.content,
      contentFingerprint: ((r = i.state) == null ? void 0 : r.meta.contentFingerprint) ?? Tl(i.content),
      status: i.status,
      state: i.state
    }
  ];
}
function xg(i) {
  return i.dryRun || i.rawType === "quiet" || i.quietReentrancyDepth > 0;
}
function Sc(i, o, s) {
  var m;
  let r = i.length - 1;
  if (o === "swipe" || o === "regenerate" || o === "continue")
    if (typeof s == "number")
      r = Math.min(s - 1, i.length - 1);
    else {
      let g = -1;
      for (let b = i.length - 1; b >= 0; b--)
        if (((m = i[b]) == null ? void 0 : m.role) === "assistant") {
          g = b;
          break;
        }
      r = g >= 0 ? g - 1 : i.length - 1;
    }
  let f = null;
  for (let g = r; g >= 0; g--) {
    const b = i[g];
    if (b && b.role === "assistant" && b.status === "committed" && b.state !== null) {
      f = b;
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
function Ng(i, o, s) {
  const r = Sc(i, o, s);
  let f = null;
  for (let g = i.length - 1; g >= 0; g--) {
    const b = i[g];
    if (b && b.role === "assistant") {
      f = b;
      break;
    }
  }
  const m = (o === "normal" || o === "impersonate") && f !== null && f.status === "sync_failed";
  return {
    mode: o,
    ancestorFloor: r.ancestorFloor,
    ancestorState: r.ancestorState,
    shouldWriteBack: r.shouldWriteBack,
    clearPrompt: r.ancestorFloor === null,
    hasPendingRetryHint: m
  };
}
function sh(i, o) {
  var m;
  if (i.role !== "assistant" || i.status === "idle")
    return i;
  const s = i.state ? {
    meta: {
      ...i.state.meta,
      status: "stale",
      updatedAtMs: o
    },
    namespaces: i.state.namespaces
  } : null, r = i.activeSwipeUid, f = (m = i.swipes) == null ? void 0 : m.map((g) => {
    if (r !== void 0 && g.swipeUid !== r)
      return g;
    const b = g.state ? {
      meta: {
        ...g.state.meta,
        status: "stale",
        updatedAtMs: o
      },
      namespaces: g.state.namespaces
    } : null;
    return {
      ...g,
      status: "stale",
      state: b
    };
  });
  return {
    ...i,
    status: "stale",
    state: s,
    ...f ? { swipes: f } : {}
  };
}
function Cg(i, o, s, r) {
  const f = i.findIndex((h) => h.turnUid === o);
  if (f < 0)
    return {
      floors: [...i],
      staleTurnUids: [],
      changed: !1
    };
  const m = i[f];
  if (!m)
    return {
      floors: [...i],
      staleTurnUids: [],
      changed: !1
    };
  const g = Tl(m.content), b = Tl(s);
  if (g === b)
    return {
      floors: [...i],
      staleTurnUids: [],
      changed: !1
    };
  const S = [];
  return {
    floors: i.map((h, v) => {
      var C;
      if (v < f)
        return h;
      if (v === f) {
        const D = (C = h.swipes) == null ? void 0 : C.map((G) => {
          if (h.activeSwipeUid !== void 0 && G.swipeUid !== h.activeSwipeUid)
            return G;
          const V = G.state ? {
            meta: {
              ...G.state.meta,
              contentFingerprint: b,
              status: h.role === "assistant" ? "stale" : G.state.meta.status,
              updatedAtMs: r
            },
            namespaces: G.state.namespaces
          } : null;
          return {
            ...G,
            content: s,
            contentFingerprint: b,
            status: h.role === "assistant" ? "stale" : G.status,
            state: V
          };
        });
        if (h.role === "assistant") {
          S.push(h.turnUid);
          const G = h.state ? {
            meta: {
              ...h.state.meta,
              contentFingerprint: b,
              status: "stale",
              updatedAtMs: r
            },
            namespaces: h.state.namespaces
          } : null;
          return {
            ...h,
            content: s,
            status: "stale",
            state: G,
            ...D ? { swipes: D } : {}
          };
        }
        return {
          ...h,
          content: s,
          ...D ? { swipes: D } : {}
        };
      }
      return h.role === "assistant" && h.status !== "idle" ? (S.push(h.turnUid), sh(h, r)) : h;
    }),
    staleTurnUids: S,
    changed: !0
  };
}
function Og(i, o, s) {
  const r = i.findIndex((g) => g.turnUid === o);
  if (r < 0)
    return {
      floors: [...i],
      staleTurnUids: [],
      changed: !1
    };
  const f = [], m = [];
  for (let g = 0; g < i.length; g++) {
    const b = i[g];
    !b || g === r || (g > r && b.role === "assistant" && b.status !== "idle" ? (f.push(b.turnUid), m.push(sh(b, s))) : m.push(b));
  }
  return {
    floors: m,
    staleTurnUids: f,
    changed: !0
  };
}
function rh(i) {
  const o = (i == null ? void 0 : i.createAbortController) ?? Eo, s = (i == null ? void 0 : i.swipeDebounceMs) ?? Ac;
  let r = 1, f = 0;
  const m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), b = (S) => {
    const M = [...g.values()];
    g.clear();
    for (const h of M)
      h.controller.abort(S);
  };
  return {
    getChatEpoch() {
      return r;
    },
    getLatestGenerationToken() {
      return f;
    },
    getSwipeDebounceMs() {
      return s;
    },
    issueToken(S) {
      if (S.supersedePrior ?? !0)
        b("generation_superseded");
      else
        for (const [C, D] of g.entries())
          D.token.floorTurnUid === S.floorTurnUid && (g.delete(C), D.controller.abort("floor_superseded"));
      f += 1, m.set(S.floorTurnUid, f);
      const h = o(), v = {
        chatEpoch: r,
        generationToken: f,
        floorTurnUid: S.floorTurnUid,
        swipeUid: S.swipeUid,
        signal: h.signal
      };
      return g.set(f, { token: v, controller: h }), v;
    },
    validate(S) {
      if (S.chatEpoch !== r)
        return { valid: !1, reason: "CHAT_EPOCH_MISMATCH" };
      const M = m.get(S.floorTurnUid);
      return M === void 0 || S.generationToken !== M ? { valid: !1, reason: "GENERATION_SUPERSEDED" } : S.signal.aborted ? { valid: !1, reason: "SIGNAL_ABORTED" } : { valid: !0 };
    },
    invalidateFloor(S, M = "floor_invalidated") {
      m.delete(S);
      let h = 0;
      for (const [v, C] of g.entries())
        C.token.floorTurnUid === S && (g.delete(v), C.controller.abort(M), h++);
      return h;
    },
    advanceChatEpoch(S = "chat_changed") {
      return r += 1, f = 0, m.clear(), b(S), r;
    },
    completeToken(S) {
      const M = g.get(S.generationToken);
      M && M.token.chatEpoch === S.chatEpoch && g.delete(S.generationToken);
    },
    dispose() {
      m.clear(), b("disposed");
    }
  };
}
function Gu(i) {
  return i instanceof Error ? i.message || i.name : String(i);
}
function Mg(i) {
  const o = ba(i);
  if (!o.ok)
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${o.path}: ${o.detail}`);
  const s = i.metadata !== void 0 ? Gl(i.metadata) : void 0, r = {
    worldId: i.worldId,
    characterId: i.characterId,
    loreEntries: [...i.loreEntries],
    ...s !== void 0 ? { metadata: s } : {}
  };
  return ke(r);
}
function Dg(i) {
  return i === "neutral" || i === "positive" || i === "warning" || i === "critical";
}
function zg(i) {
  if (!Array.isArray(i))
    return { ok: !1, message: "postCommit must return an array of StageCue objects" };
  const o = [];
  for (let s = 0; s < i.length; s++) {
    const r = i[s];
    if (!at(r))
      return { ok: !1, message: `StageCue[${s}] must be a plain object` };
    if (typeof r.type != "string" || r.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${s}].type must be a non-empty string` };
    if (!Array.isArray(r.actors) || !r.actors.every((S) => typeof S == "string"))
      return { ok: !1, message: `StageCue[${s}].actors must be a string array` };
    if (!Dg(r.tone))
      return { ok: !1, message: `StageCue[${s}].tone is invalid` };
    if (!at(r.deltas))
      return { ok: !1, message: `StageCue[${s}].deltas must be a plain object` };
    const f = {};
    for (const S of Object.keys(r.deltas)) {
      const M = r.deltas[S];
      if (typeof M == "number") {
        if (!Number.isFinite(M))
          return { ok: !1, message: `StageCue[${s}].deltas.${S} must be finite` };
        f[S] = M;
      } else if (typeof M == "string" || typeof M == "boolean")
        f[S] = M;
      else
        return {
          ok: !1,
          message: `StageCue[${s}].deltas.${S} must be finite number, string, or boolean`
        };
    }
    let m;
    if (r.tags !== void 0) {
      if (!Array.isArray(r.tags) || !r.tags.every((S) => typeof S == "string"))
        return { ok: !1, message: `StageCue[${s}].tags must be a string array` };
      m = [...r.tags];
    }
    let g;
    if (r.payload !== void 0) {
      if (!at(r.payload))
        return { ok: !1, message: `StageCue[${s}].payload must be a plain object` };
      const S = ba(r.payload);
      if (!S.ok)
        return {
          ok: !1,
          message: `StageCue[${s}].payload is not serializable at ${S.path}: ${S.detail}`
        };
      const M = Gl(r.payload);
      if (!at(M))
        return { ok: !1, message: `StageCue[${s}].payload failed clone validation` };
      g = M;
    }
    const b = {
      type: r.type,
      actors: [...r.actors],
      deltas: f,
      tone: r.tone,
      ...m !== void 0 ? { tags: m } : {},
      ...g !== void 0 ? { payload: g } : {}
    };
    o.push(ke(b));
  }
  return { ok: !0, cues: ke(o) };
}
function Rg(i) {
  return {
    id: i.id,
    version: i.version,
    schemaVersion: i.schemaVersion,
    resolveBaseState(o) {
      if (!(o !== null && Object.prototype.hasOwnProperty.call(o.namespaces, i.id)))
        try {
          return { ok: !0, state: i.initialState() };
        } catch (m) {
          return { ok: !1, phase: "initialState", message: Gu(m) };
        }
      const r = o.namespaces[i.id], f = o.meta.schemaVersions[i.id];
      if (f !== i.schemaVersion)
        try {
          const m = typeof f == "number" ? f : 0;
          return { ok: !0, state: i.migrate(r, m) };
        } catch (m) {
          return { ok: !1, phase: "migrate", message: Gu(m) };
        }
      return { ok: !0, state: r };
    },
    validateDelta(o) {
      const s = i.extractionSpec.validate(o);
      return s.ok ? { ok: !0, value: s.value } : { ok: !1, message: s.reason };
    },
    reduce(o, s, r) {
      const f = o, m = s;
      return i.reduce(f, m, r);
    },
    formatSummary(o) {
      const s = o;
      return i.formatSummary(s);
    },
    ...i.postCommit ? { postCommit: i.postCommit } : {}
  };
}
function Ug(i) {
  const o = Mg(i.world), s = i.codec ?? xc(), r = i.circuitBreakerThreshold ?? hg;
  if (!Number.isInteger(r) || r < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const f = i.tokenManager ?? rh(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), b = () => {
    const h = {};
    for (const [v, C] of g.entries())
      h[v] = ke({
        pluginId: v,
        consecutiveFailures: C.consecutiveFailures,
        threshold: r,
        status: C.status,
        ...C.lastError !== void 0 ? { lastError: C.lastError } : {},
        ...C.trippedAtMs !== void 0 ? { trippedAtMs: C.trippedAtMs } : {}
      });
    return ke(h);
  }, S = (h, v, C) => {
    const D = g.get(h);
    D && (D.consecutiveFailures += 1, D.lastError = v, D.consecutiveFailures >= r ? (D.status = "circuit_open", D.trippedAtMs = C) : D.status = "degraded");
  }, M = (h) => {
    const v = g.get(h);
    v && (v.consecutiveFailures = 0, v.status = "healthy", delete v.lastError, delete v.trippedAtMs);
  };
  return {
    getWorldDomain() {
      return o;
    },
    getTokenManager() {
      return f;
    },
    getCodec() {
      return s;
    },
    registerPlugin(h) {
      if (!h.id || h.id.trim().length === 0)
        throw new Error("Plugin id must be a non-empty string");
      if (!Number.isInteger(h.schemaVersion) || h.schemaVersion < 1)
        throw new Error(`Plugin '${h.id}' schemaVersion must be a positive integer`);
      if (m.has(h.id))
        throw new Error(`Plugin '${h.id}' is already registered`);
      m.set(h.id, Rg(h)), g.set(h.id, {
        consecutiveFailures: 0,
        status: "healthy"
      });
    },
    unregisterPlugin(h) {
      return g.delete(h), m.delete(h);
    },
    listPluginIds() {
      return [...m.keys()];
    },
    getCircuitStates() {
      return b();
    },
    resetPluginCircuit(h) {
      const v = g.get(h);
      return v ? (v.consecutiveFailures = 0, v.status = "healthy", delete v.lastError, delete v.trippedAtMs, !0) : !1;
    },
    formatSummaries(h) {
      const v = {};
      if (!h)
        return v;
      for (const [C, D] of m.entries()) {
        const G = g.get(C);
        if ((G == null ? void 0 : G.status) !== "circuit_open" && Object.prototype.hasOwnProperty.call(h.namespaces, C))
          try {
            v[C] = D.formatSummary(h.namespaces[C]);
          } catch {
          }
      }
      return v;
    },
    commitTurn(h) {
      if (h.token !== void 0) {
        const H = f.validate(h.token);
        if (!H.valid)
          return {
            status: "sync_failed",
            failureReason: "TOKEN_INVALIDATED",
            tokenInvalidationReason: H.reason,
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: [],
            skippedCircuitOpenPlugins: [],
            circuitStates: b()
          };
      }
      const v = h.ancestorState ? ke({
        meta: {
          ...h.ancestorState.meta,
          schemaVersions: { ...h.ancestorState.meta.schemaVersions }
        },
        namespaces: Gl(h.ancestorState.namespaces)
      }) : null, C = [], D = [], G = h.rawDeltas ?? {}, V = [], Y = {}, I = {}, w = [...m.values()];
      for (const H of w) {
        const U = g.get(H.id);
        if ((U == null ? void 0 : U.status) === "circuit_open") {
          D.push(H.id), v && Object.prototype.hasOwnProperty.call(v.namespaces, H.id) && (Y[H.id] = Gl(v.namespaces[H.id]), I[H.id] = v.meta.schemaVersions[H.id] ?? H.schemaVersion);
          continue;
        }
        const Z = H.resolveBaseState(v);
        if (!Z.ok) {
          C.push({
            pluginId: H.id,
            phase: Z.phase,
            message: Z.message
          }), S(H.id, Z.message, h.updatedAtMs), v && Object.prototype.hasOwnProperty.call(v.namespaces, H.id) && (Y[H.id] = Gl(v.namespaces[H.id]), I[H.id] = v.meta.schemaVersions[H.id] ?? H.schemaVersion);
          continue;
        }
        const re = ba(Z.state);
        if (!re.ok) {
          const ne = `Non-serializable base state at ${re.path}: ${re.detail}`;
          C.push({
            pluginId: H.id,
            phase: "serialize",
            message: ne
          }), S(H.id, ne, h.updatedAtMs);
          continue;
        }
        const Oe = ke(Gl(Z.state)), L = Object.prototype.hasOwnProperty.call(G, H.id) ? G[H.id] : {};
        let Q;
        try {
          const ne = H.validateDelta(L);
          if (!ne.ok)
            return C.push({
              pluginId: H.id,
              phase: "validate",
              message: ne.message
            }), {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: C,
              skippedCircuitOpenPlugins: D,
              circuitStates: b()
            };
          Q = ne.value;
        } catch (ne) {
          const F = Gu(ne);
          C.push({
            pluginId: H.id,
            phase: "validate",
            message: F
          }), S(H.id, F, h.updatedAtMs), Y[H.id] = Oe, I[H.id] = H.schemaVersion;
          continue;
        }
        const J = ba(Q);
        if (!J.ok) {
          const ne = `Non-serializable validated delta at ${J.path}: ${J.detail}`;
          return C.push({
            pluginId: H.id,
            phase: "validate",
            message: ne
          }), {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: C,
            skippedCircuitOpenPlugins: D,
            circuitStates: b()
          };
        }
        V.push({
          entry: H,
          frozenBaseState: Oe,
          validatedDelta: ke(Gl(Q))
        });
      }
      const ee = /* @__PURE__ */ new Set();
      for (const H of V)
        try {
          const U = H.entry.reduce(
            H.frozenBaseState,
            H.validatedDelta,
            o
          ), Z = ba(U);
          if (!Z.ok) {
            const re = `Non-serializable reduced state at ${Z.path}: ${Z.detail}`;
            C.push({
              pluginId: H.entry.id,
              phase: "serialize",
              message: re
            }), S(H.entry.id, re, h.updatedAtMs), Y[H.entry.id] = H.frozenBaseState, I[H.entry.id] = H.entry.schemaVersion;
            continue;
          }
          Y[H.entry.id] = ke(Gl(U)), I[H.entry.id] = H.entry.schemaVersion, ee.add(H.entry.id);
        } catch (U) {
          const Z = Gu(U);
          C.push({
            pluginId: H.entry.id,
            phase: "reduce",
            message: Z
          }), S(H.entry.id, Z, h.updatedAtMs), Y[H.entry.id] = H.frozenBaseState, I[H.entry.id] = H.entry.schemaVersion;
        }
      const te = Object.keys(Y).sort(), ve = {}, he = {};
      for (const H of te) {
        ve[H] = Y[H];
        const U = I[H];
        U !== void 0 && (he[H] = U);
      }
      const K = ke({
        meta: {
          turnUid: h.turnUid,
          swipeUid: h.swipeUid,
          contentFingerprint: Tl(h.content),
          status: "committed",
          updatedAtMs: h.updatedAtMs,
          schemaVersions: he
        },
        namespaces: ve
      }), ie = s.encode(K);
      if (!ie.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: ie,
          budgetWarning: ie.warning,
          stageCues: [],
          pluginErrors: C,
          skippedCircuitOpenPlugins: D,
          circuitStates: b()
        };
      const Be = [];
      for (const H of V) {
        const U = H.entry.id;
        if (ee.has(U)) {
          if (!H.entry.postCommit) {
            M(U);
            continue;
          }
          try {
            const Z = H.entry.postCommit(
              K.namespaces,
              o
            ), re = zg(Z);
            if (!re.ok) {
              C.push({
                pluginId: U,
                phase: "postCommit",
                message: re.message
              }), S(U, re.message, h.updatedAtMs);
              continue;
            }
            Be.push(...re.cues), M(U);
          } catch (Z) {
            const re = Gu(Z);
            C.push({
              pluginId: U,
              phase: "postCommit",
              message: re
            }), S(U, re, h.updatedAtMs);
          }
        }
      }
      return h.token !== void 0 && f.completeToken(h.token), {
        status: "committed",
        envelope: K,
        encodeResult: ie,
        budgetWarning: ie.warning,
        stageCues: ke(Be),
        pluginErrors: C,
        skippedCircuitOpenPlugins: D,
        circuitStates: b()
      };
    },
    dispose() {
      f.dispose();
    }
  };
}
function wg(i, o, s, r, f) {
  return {
    chatId: i,
    sendDate: o,
    normalizedContentFingerprint: Tl(s),
    envelope: r,
    savedAtMs: f
  };
}
function yo(i, o, s = _o) {
  const r = Math.max(1, Math.floor(s)), f = i.filter((b) => b.chatId !== o.chatId), g = i.filter((b) => b.chatId === o.chatId).concat(o).sort((b, S) => b.savedAtMs - S.savedAtMs).slice(-r);
  return [...f, ...g];
}
function Hg(i, o, s = ho, r = _o) {
  const f = yo(i, o, r), m = Math.max(1, Math.floor(s));
  return [...f].sort((b, S) => b.savedAtMs - S.savedAtMs).slice(-m);
}
function jg(i, o) {
  return i === null ? !0 : i.meta.updatedAtMs < o.meta.updatedAtMs;
}
function Bg(i, o, s, r) {
  if (i.chatId !== o)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: i
    };
  const m = (r ?? xc()).decode(i.envelope);
  if (m === null || m.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: i
    };
  let g = -1, b = -1, S = "active", M = null;
  for (const h of s) {
    if (h.role !== "assistant")
      continue;
    const v = h.swipes && h.activeSwipeIndex >= 0 && h.activeSwipeIndex < h.swipes.length ? h.swipes[h.activeSwipeIndex] : void 0, C = (v == null ? void 0 : v.sendDate) ?? h.sendDate, D = (v == null ? void 0 : v.content) ?? h.content, G = Tl(D);
    if (C === i.sendDate && G === i.normalizedContentFingerprint) {
      g = h.messageIndex, b = h.activeSwipeIndex, S = "active", M = v ? v.existingEnvelope : h.existingEnvelope;
      break;
    }
    if (h.swipes && h.swipes.length > 0) {
      for (let V = 0; V < h.swipes.length; V++) {
        if (V === h.activeSwipeIndex)
          continue;
        const Y = h.swipes[V];
        if (!Y)
          continue;
        const I = Y.sendDate ?? h.sendDate, w = Tl(Y.content);
        if (I === i.sendDate && w === i.normalizedContentFingerprint) {
          g = h.messageIndex, b = V, S = "swipe_scan", M = Y.existingEnvelope;
          break;
        }
      }
      if (g >= 0)
        break;
    }
  }
  return g < 0 ? {
    action: "discard",
    reason: "NO_MATCHING_ASSISTANT_FLOOR",
    entry: i
  } : jg(M, m) ? {
    action: "recover",
    messageIndex: g,
    matchedSwipeIndex: b,
    matchedVia: S,
    entry: i
  } : {
    action: "discard",
    reason: "EXISTING_STATE_NEWER_OR_EQUAL",
    entry: i
  };
}
function qg(i, o, s, r) {
  const f = xc(), m = [], g = /* @__PURE__ */ new Map();
  for (const b of i) {
    const S = Bg(b, o, s, f);
    if (S.action === "discard") {
      m.push(S);
      continue;
    }
    const M = `${S.messageIndex}:${S.matchedSwipeIndex}`, h = g.get(M);
    h ? S.entry.envelope.meta.updatedAtMs > h.entry.envelope.meta.updatedAtMs ? (m.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: h.entry
    }), g.set(M, S)) : m.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: S.entry
    }) : g.set(M, S);
  }
  return {
    recoveries: [...g.values()],
    discards: m
  };
}
const Lg = ke({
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
    lockedSwipeDebounceMs: Ac
  }
}), Gg = ke({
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
}), Yg = ke({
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
}), Vg = ke({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), Xg = ke({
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
  promptStoreKey: Tc,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), Qg = ke({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
ke({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: Lg,
  probeB: Gg,
  probeC: Yg,
  probeD: Vg,
  probeE: Xg,
  probeF: Qg
});
const go = 200, Zg = 2e3, Kg = 4e3;
function Yl(i, o, s = Kg) {
  const r = i[o];
  if (typeof r != "string") return "";
  const f = r.trim();
  return f.length <= s ? f : f.slice(0, s);
}
function po(i, o, s) {
  if (!Array.isArray(i)) return [];
  const r = [];
  for (const f of i) {
    if (r.length >= o) break;
    if (typeof f == "string") {
      const m = f.trim();
      m.length > 0 && r.push(m.length <= s ? m : m.slice(0, s));
    }
  }
  return r;
}
function oh(i) {
  if (typeof i == "string") {
    const o = i.trim();
    if (!o)
      return { ok: !1, reason: "Empty JSON input" };
    try {
      return { ok: !0, value: JSON.parse(o) };
    } catch (s) {
      return { ok: !1, reason: `JSON parse failed: ${s instanceof Error ? s.message : "Invalid JSON"}` };
    }
  }
  return typeof i == "object" && i !== null ? { ok: !0, value: i } : { ok: !1, reason: "Input must be a JSON string or object" };
}
function fh(i, o) {
  let s = [];
  if (Array.isArray(i))
    s = i;
  else if (at(i))
    s = Object.values(i);
  else
    return [];
  const r = [];
  for (let f = 0; f < s.length; f++) {
    if (r.length >= go) {
      o.push(`Worldbook entries capped at ${go}`);
      break;
    }
    const m = s[f];
    if (!at(m)) continue;
    const g = Yl(m, "content", Zg);
    if (!g) continue;
    const b = Array.isArray(m.keys) ? po(m.keys, 32, 64) : po(m.key, 32, 64), S = Yl(m, "comment", 128) || Yl(m, "name", 128) || `entry_${f}`, M = m.uid ?? m.id, h = typeof M == "string" || typeof M == "number" ? String(M) : `wb_${Yu(`${S}:${g}`).slice(0, 8)}`, v = typeof m.enabled == "boolean" ? m.enabled : typeof m.disable == "boolean" ? !m.disable : !0, C = !!m.constant, D = m.order ?? m.insertion_order, G = typeof D == "number" && Number.isFinite(D) ? Math.floor(D) : f;
    r.push({
      uid: h,
      keys: b,
      comment: S,
      content: g,
      enabled: v,
      constant: C,
      order: G
    });
  }
  return r.sort((f, m) => f.order - m.order), r;
}
function kg(i) {
  const o = oh(i);
  if (!o.ok) return o;
  if (!at(o.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const s = o.value, r = [];
  let f = "legacy_v1", m = s;
  s.spec === "chara_card_v3" && at(s.data) ? (f = "chara_card_v3", m = s.data) : (s.spec === "chara_card_v2" && at(s.data) || at(s.data) && typeof s.data.name == "string") && (f = "chara_card_v2", m = s.data);
  const g = Yl(m, "name", 128);
  if (!g)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const b = Yl(m, "description"), S = Yl(m, "personality"), M = Yl(m, "scenario"), h = Yl(m, "first_mes"), v = po(m.tags, 32, 48);
  let C = [];
  at(m.character_book) && (C = fh(m.character_book.entries, r));
  const D = `char_${Yu(`${f}:${g}:${b.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: ke({
      spec: f,
      characterId: D,
      name: g,
      description: b,
      personality: S,
      scenario: M,
      firstMessage: h,
      tags: v,
      embeddedLoreEntries: C
    }),
    warnings: r
  };
}
function Jg(i) {
  const o = oh(i);
  if (!o.ok) return o;
  const s = [];
  let r = "Imported Worldbook", f = null;
  if (Array.isArray(o.value))
    f = o.value;
  else if (at(o.value)) {
    const S = Yl(o.value, "name", 128);
    S && (r = S), f = o.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const m = fh(f, s);
  if (m.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const g = m.map((S) => `${S.uid}:${S.content.slice(0, 64)}`).join("|"), b = `world_${Yu(`${r}:${g}`)}`;
  return {
    ok: !0,
    data: ke({
      worldId: b,
      name: r,
      entries: m
    }),
    warnings: s
  };
}
function $g(i) {
  var S, M, h, v, C, D, G, V;
  const o = [], s = /* @__PURE__ */ new Set(), r = (Y) => {
    if (Y)
      for (const I of Y)
        I.enabled && (s.has(I.uid) || (s.add(I.uid), o.push(I)));
  };
  r((S = i.worldbook) == null ? void 0 : S.entries), r((M = i.card) == null ? void 0 : M.embeddedLoreEntries), o.sort((Y, I) => Y.order - I.order);
  const f = o.slice(0, go).map((Y) => `${Y.keys.length > 0 ? `[${Y.keys.join(", ")}] ` : ""}${Y.comment}: ${Y.content}`), m = i.worldIdOverride ?? ((h = i.worldbook) == null ? void 0 : h.worldId) ?? (i.card ? `world_from_${i.card.characterId}` : "world_default"), g = i.characterIdOverride ?? ((v = i.card) == null ? void 0 : v.characterId) ?? "char_default", b = {
    sourceSpec: ((C = i.card) == null ? void 0 : C.spec) ?? "worldbook_only",
    characterName: ((D = i.card) == null ? void 0 : D.name) ?? "",
    worldbookName: ((G = i.worldbook) == null ? void 0 : G.name) ?? "",
    scenario: ((V = i.card) == null ? void 0 : V.scenario) ?? "",
    tags: i.card ? [...i.card.tags] : [],
    activeLoreCount: f.length
  };
  return ke({
    worldId: m,
    characterId: g,
    loreEntries: f,
    metadata: b
  });
}
const Ig = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function dh(i) {
  return Ig;
}
let lo;
// @__NO_SIDE_EFFECTS__
function Fg(i) {
  return lo == null ? void 0 : lo.get(i);
}
let ao;
// @__NO_SIDE_EFFECTS__
function Wg(i) {
  return ao == null ? void 0 : ao.get(i);
}
let no;
// @__NO_SIDE_EFFECTS__
function Pg(i, o) {
  var s;
  return (s = no == null ? void 0 : no.get(i)) == null ? void 0 : s.get(o);
}
// @__NO_SIDE_EFFECTS__
function ep(i) {
  var s, r;
  const o = typeof i;
  return o === "string" ? `"${i}"` : o === "number" || o === "bigint" || o === "boolean" ? `${i}` : o === "object" || o === "function" ? (i && ((r = (s = Object.getPrototypeOf(i)) == null ? void 0 : s.constructor) == null ? void 0 : r.name)) ?? "null" : o;
}
function Yn(i, o, s, r, f) {
  const m = f && "input" in f ? f.input : s.value, g = (f == null ? void 0 : f.expected) ?? i.expects ?? null, b = (f == null ? void 0 : f.received) ?? /* @__PURE__ */ ep(m), S = {
    kind: i.kind,
    type: i.type,
    input: m,
    expected: g,
    received: b,
    message: `Invalid ${o}: ${g ? `Expected ${g} but r` : "R"}eceived ${b}`,
    requirement: i.requirement,
    path: f == null ? void 0 : f.path,
    issues: f == null ? void 0 : f.issues,
    lang: r.lang,
    abortEarly: r.abortEarly,
    abortPipeEarly: r.abortPipeEarly
  }, M = i.kind === "schema", h = (f == null ? void 0 : f.message) ?? i.message ?? /* @__PURE__ */ Pg(i.reference, S.lang) ?? (M ? /* @__PURE__ */ Wg(S.lang) : null) ?? r.message ?? /* @__PURE__ */ Fg(S.lang);
  h !== void 0 && (S.message = typeof h == "function" ? h(S) : h), M && (s.typed = !1), s.issues ? s.issues.push(S) : s.issues = [S];
}
// @__NO_SIDE_EFFECTS__
function tp(i, o) {
  return Object.prototype.hasOwnProperty.call(i, o) && o !== "__proto__" && o !== "prototype" && o !== "constructor";
}
function Vu(i) {
  return i["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (o) => i["~run"]({ value: o }, /* @__PURE__ */ dh())
  }, i;
}
// @__NO_SIDE_EFFECTS__
function mh(i, o) {
  return {
    kind: "validation",
    type: "max_length",
    reference: mh,
    async: !1,
    expects: `<=${i}`,
    requirement: i,
    message: o,
    "~run"(s, r) {
      return s.typed && s.value.length > this.requirement && Yn(this, "length", s, r, { received: `${s.value.length}` }), s;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function vh(i, o) {
  return {
    kind: "validation",
    type: "min_length",
    reference: vh,
    async: !1,
    expects: `>=${i}`,
    requirement: i,
    message: o,
    "~run"(s, r) {
      return s.typed && s.value.length < this.requirement && Yn(this, "length", s, r, { received: `${s.value.length}` }), s;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function lp(i, o, s) {
  return typeof i.fallback == "function" ? i.fallback(o, s) : i.fallback;
}
// @__NO_SIDE_EFFECTS__
function ap(i, o, s) {
  return typeof i.default == "function" ? i.default(o, s) : i.default;
}
// @__NO_SIDE_EFFECTS__
function hh(i, o) {
  return Vu({
    kind: "schema",
    type: "object",
    reference: hh,
    expects: "Object",
    async: !1,
    entries: i,
    message: o,
    "~run"(s, r) {
      var m;
      const f = s.value;
      if (f && typeof f == "object") {
        s.typed = !0, s.value = {};
        for (const g in this.entries) {
          const b = this.entries[g], S = g in f;
          if (S || (b.type === "exact_optional" || b.type === "optional" || b.type === "nullish") && b.default !== void 0) {
            const M = S ? f[g] : /* @__PURE__ */ ap(b), h = b["~run"]({ value: M }, r);
            if (h.issues) {
              const v = {
                type: "object",
                origin: "value",
                input: f,
                key: g,
                value: M
              };
              for (const C of h.issues)
                C.path ? C.path.unshift(v) : C.path = [v], (m = s.issues) == null || m.push(C);
              if (s.issues || (s.issues = h.issues), r.abortEarly) {
                s.typed = !1;
                break;
              }
            }
            h.typed || (s.typed = !1), s.value[g] = h.value;
          } else if (b.fallback !== void 0) s.value[g] = /* @__PURE__ */ lp(b);
          else if (b.type !== "exact_optional" && b.type !== "optional" && b.type !== "nullish" && (Yn(this, "key", s, r, {
            input: void 0,
            expected: `"${g}"`,
            path: [{
              type: "object",
              origin: "key",
              input: f,
              key: g,
              value: f[g]
            }]
          }), r.abortEarly))
            break;
        }
      } else Yn(this, "type", s, r);
      return s;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function yh(i, o, s) {
  return Vu({
    kind: "schema",
    type: "record",
    reference: yh,
    expects: "Object",
    async: !1,
    key: i,
    value: o,
    message: s,
    "~run"(r, f) {
      var g, b;
      const m = r.value;
      if (m && typeof m == "object") {
        r.typed = !0, r.value = {};
        for (const S in m) if (/* @__PURE__ */ tp(m, S)) {
          const M = m[S], h = this.key["~run"]({ value: S }, f);
          if (h.issues) {
            const C = {
              type: "object",
              origin: "key",
              input: m,
              key: S,
              value: M
            };
            for (const D of h.issues)
              D.path = [C], (g = r.issues) == null || g.push(D);
            if (r.issues || (r.issues = h.issues), f.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          const v = this.value["~run"]({ value: M }, f);
          if (v.issues) {
            const C = {
              type: "object",
              origin: "value",
              input: m,
              key: S,
              value: M
            };
            for (const D of v.issues)
              D.path ? D.path.unshift(C) : D.path = [C], (b = r.issues) == null || b.push(D);
            if (r.issues || (r.issues = v.issues), f.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          (!h.typed || !v.typed) && (r.typed = !1), h.typed && (r.value[h.value] = v.value);
        }
      } else Yn(this, "type", r, f);
      return r;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function gh(i) {
  return Vu({
    kind: "schema",
    type: "string",
    reference: gh,
    expects: "string",
    async: !1,
    message: i,
    "~run"(o, s) {
      return typeof o.value == "string" ? o.typed = !0 : Yn(this, "type", o, s), o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function ph() {
  return Vu({
    kind: "schema",
    type: "unknown",
    reference: ph,
    expects: "unknown",
    async: !1,
    "~run"(i) {
      return i.typed = !0, i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function np(...i) {
  return Vu({
    ...i[0],
    pipe: i,
    "~run"(o, s) {
      for (const r of i) if (r.kind !== "metadata") {
        if (o.issues && (r.kind === "schema" || r.kind === "transformation")) {
          o.typed = !1;
          break;
        }
        (!o.issues || !s.abortEarly && !s.abortPipeEarly) && (o = r["~run"](o, s));
      }
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function up(i, o, s) {
  const r = i["~run"]({ value: o }, /* @__PURE__ */ dh());
  return {
    typed: r.typed,
    success: !r.issues,
    output: r.value,
    issues: r.issues
  };
}
function ip(i) {
  let o = i.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const s = /<\/think>/gi;
  let r = -1;
  for (let m = s.exec(o); m !== null; m = s.exec(o))
    r = m.index + m[0].length;
  r >= 0 && (o = o.slice(r));
  const f = o.search(/<think\b[^>]*>/i);
  return f >= 0 && (o = o.slice(0, f)), o.trim();
}
function cp(i) {
  var r;
  const o = [], s = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let f = s.exec(i); f !== null; f = s.exec(i)) {
    const m = (r = f[1]) == null ? void 0 : r.trim();
    m && m.length > 0 && o.push(m);
  }
  return o;
}
function sp(i) {
  const o = [];
  let s = !1, r = !1, f = 0, m = -1;
  for (let g = 0; g < i.length; g++) {
    const b = i.charAt(g);
    if (s) {
      r ? r = !1 : b === "\\" ? r = !0 : b === '"' && (s = !1);
      continue;
    }
    if (b === '"') {
      f > 0 && (s = !0);
      continue;
    }
    if (b === "{") {
      f === 0 && (m = g), f++;
      continue;
    }
    b === "}" && f > 0 && (f--, f === 0 && m >= 0 && (o.push(i.slice(m, g + 1)), m = -1));
  }
  return o;
}
const rp = /* @__PURE__ */ hh({
  deltas: /* @__PURE__ */ yh(
    /* @__PURE__ */ np(/* @__PURE__ */ gh(), /* @__PURE__ */ vh(1), /* @__PURE__ */ mh(64)),
    /* @__PURE__ */ ph()
  )
});
function op(i) {
  const o = /* @__PURE__ */ up(rp, i);
  return o.success ? { ok: !0, data: o.output } : { ok: !1, reason: o.issues.map((r) => r.message).join("; ") || "Invalid sub-API envelope" };
}
function fp(i, o) {
  let s;
  try {
    s = JSON.parse(i);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const r = op(s);
  if (!r.ok)
    return { ok: !1, code: "ENVELOPE_INVALID", reason: r.reason };
  const f = {};
  for (const [m, g] of Object.entries(r.data.deltas)) {
    const b = o.get(m);
    if (!b)
      continue;
    const S = b.extractionSpec.validate(g);
    if (!S.ok)
      return {
        ok: !1,
        code: "PLUGIN_SCHEMA_INVALID",
        reason: `Plugin '${m}' delta invalid: ${S.reason}`
      };
    f[m] = S.value;
  }
  return { ok: !0, deltas: f };
}
function dp(i, o) {
  var v;
  const s = ip(i);
  if (s.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: s,
      candidateCount: 0
    };
  const r = /* @__PURE__ */ new Map();
  for (const C of o)
    r.set(C.id, C);
  let f = 0;
  const m = (C, D) => {
    let G = null;
    for (let V = C.length - 1; V >= 0; V--) {
      const Y = C[V];
      if (!Y) continue;
      f++;
      const I = fp(Y, r);
      if (I.ok)
        return {
          hit: {
            ok: !0,
            stage: D,
            matchedSlice: Y,
            deltas: I.deltas,
            candidateCount: f
          }
        };
      (!G || I.code === "PLUGIN_SCHEMA_INVALID") && (G = { code: I.code, reason: I.reason });
    }
    return { hit: null, error: G };
  }, g = cp(s), b = m(g, "fence");
  if (b.hit)
    return b.hit;
  const S = sp(s), M = m(S, "balanced_brace");
  if (M.hit)
    return M.hit;
  if (f === 0)
    return {
      ok: !1,
      code: "NO_JSON_CANDIDATE",
      reason: "No fenced JSON block or balanced {...} object found in sub-API reply",
      strippedText: s,
      candidateCount: 0
    };
  const h = ((v = b.error) == null ? void 0 : v.code) === "PLUGIN_SCHEMA_INVALID" ? b.error : M.error ?? b.error;
  return {
    ok: !1,
    code: h ? h.code : "ENVELOPE_INVALID",
    reason: h ? h.reason : "All JSON candidates failed validation",
    strippedText: s,
    candidateCount: f
  };
}
const mp = 2e3, vp = 4e3;
function Zv(i, o, s) {
  const r = i.trim();
  if (r.length <= o)
    return { value: r, truncated: !1 };
  const f = "...[truncated]...", m = Math.max(0, o - f.length);
  return m === 0 ? { value: r.slice(0, o), truncated: !0 } : s ? {
    value: `${f}${r.slice(r.length - m)}`,
    truncated: !0
  } : {
    value: `${r.slice(0, m)}${f}`,
    truncated: !0
  };
}
function hp(i) {
  const o = Math.max(128, i.maxAncestorSummaryChars ?? mp), s = Math.max(256, i.maxStoryChars ?? vp), r = Zv(i.ancestorSummary, o, !1), f = Zv(i.latestStory, s, !0), m = i.plugins.map((h) => h.id), b = [
    "You are a deterministic RPG state extractor.",
    'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
    "Do not include prose, explanations, or markdown outside the JSON object.",
    "Only emit finite numbers within declared bounds and respect collection caps.",
    "Active plugin extraction specs:",
    ...i.plugins.map((h) => {
      const v = Object.entries(h.extractionSpec.collectionCaps).map(([D, G]) => `${D}<=${G}`).join(", "), C = v.length > 0 ? ` [caps: ${v}]` : "";
      return `- "${h.id}": ${h.extractionSpec.promptHint}${C}`;
    })
  ].join(`
`), S = [
    "[ANCESTOR_STATE_SUMMARY]",
    r.value || "(initial state)",
    "",
    "[LATEST_STORY_FLOOR]",
    f.value || "(empty story)"
  ].join(`
`), M = vo(b) + vo(S);
  return {
    systemPrompt: b,
    userPrompt: S,
    estimatedBytes: M,
    activePluginIds: m,
    storyTruncated: f.truncated,
    summaryTruncated: r.truncated
  };
}
const yp = 20, gp = 600;
function pp(i, o = gp) {
  return i.length <= o ? i : `${i.slice(0, o)}...(truncated ${i.length - o} chars)`;
}
function bh(i = yp) {
  const o = Math.max(1, i), s = [];
  let r = 0;
  return {
    record(f) {
      r++;
      const m = {
        ...f,
        id: `diag_${r}`,
        rawReplyPreview: pp(f.rawReplyPreview)
      };
      return s.push(m), s.length > o && s.splice(0, s.length - o), m;
    },
    list() {
      return [...s];
    },
    latest() {
      return s.length > 0 ? s[s.length - 1] ?? null : null;
    },
    clear() {
      s.length = 0;
    }
  };
}
const bp = 35e3, Sp = 2, Ep = 300;
function _p(i) {
  if (typeof i != "object" || i === null) return null;
  if ("status" in i) {
    const o = i.status;
    if (typeof o == "number" && Number.isFinite(o))
      return o;
  }
  return null;
}
function Tp(i) {
  const o = i instanceof Error ? i.message : typeof i == "string" ? i : "Unknown sub-API error", s = o.toLowerCase(), r = _p(i);
  return i instanceof Error && i.name === "AbortError" || s.includes("abort") ? { kind: "aborted", retryable: !1, message: o } : r === 429 || s.includes("429") || s.includes("rate limit") || s.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: o } : r !== null && r >= 500 && r <= 599 || s.includes("network") || s.includes("fetch") || s.includes("econnreset") || s.includes("econnrefused") || s.includes("socket") || s.includes("temporarily unavailable") || s.includes("502") || s.includes("503") || s.includes("504") ? { kind: "network", retryable: !0, message: o } : { kind: "unknown", retryable: !1, message: o };
}
function Ap(i, o, s) {
  return s.aborted ? Promise.resolve(!1) : new Promise((r) => {
    let f = !1;
    const m = () => {
      f || (f = !0, i.clearTimeout(g), s.removeEventListener("abort", m), r(!1));
    }, g = i.setTimeout(() => {
      f || (f = !0, s.removeEventListener("abort", m), r(!0));
    }, o);
    s.addEventListener("abort", m);
  });
}
function xp(i) {
  const { scheduler: o } = i, s = i.createAbortController ?? Eo, r = i.timeoutMs ?? bp, f = i.debounceMs ?? Ac, m = Math.max(0, i.maxRetries ?? Sp), g = Math.max(10, i.retryBaseDelayMs ?? Ep), b = i.diagnostics ?? bh(), S = i.validateToken;
  let M = !1, h = null, v = null, C = null;
  function D(w) {
    if (M)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!w)
      return { valid: !0 };
    if (w.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (S) {
      const ee = S(w);
      if (!ee.valid)
        return {
          valid: !1,
          kind: ee.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${ee.reason}`
        };
    }
    return { valid: !0 };
  }
  function G(w, ee, te, ve, he, K) {
    return b.record({
      timestampMs: o.now(),
      ...w.token ? { floorTurnUid: w.token.floorTurnUid, swipeUid: w.token.swipeUid } : {},
      ...w.provider ? { provider: w.provider } : {},
      failureKind: ee,
      reason: te,
      rawReplyPreview: ve,
      attempts: he,
      elapsedMs: K
    });
  }
  async function V(w, ee, te, ve) {
    const he = s();
    let K = !1;
    const ie = () => {
      he.abort(ve.reason ?? "Outer signal aborted");
    };
    ve.aborted ? he.abort(ve.reason ?? "Outer signal aborted") : ve.addEventListener("abort", ie);
    let Be = null;
    try {
      const H = new Promise((re) => {
        Be = o.setTimeout(() => {
          K = !0, he.abort("SUBAPI_TIMEOUT"), re({ timedOut: !0 });
        }, r);
      }), U = w({
        systemPrompt: ee,
        userPrompt: te,
        signal: he.signal
      }).then((re) => ({ timedOut: !1, response: re })), Z = await Promise.race([U, H]);
      return Z.timedOut || K ? (U.catch(() => {
      }), { timedOut: !0 }) : Z;
    } finally {
      Be !== null && o.clearTimeout(Be), ve.removeEventListener("abort", ie);
    }
  }
  async function Y(w, ee) {
    var Z, re;
    const te = o.now();
    if (w.plugins.length === 0)
      return {
        ok: !0,
        deltas: {},
        stage: "noop",
        attempts: 0,
        elapsedMs: 0,
        channel: "noop",
        skippedNoPlugins: !0
      };
    const ve = i.requestSubApi;
    if (!ve) {
      const Oe = "No requestSubApi transport configured", Se = G(w, "unknown", Oe, "", 0, o.now() - te);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: Oe,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        elapsedMs: o.now() - te,
        diagnostic: Se
      };
    }
    const he = D(w.token);
    if (!he.valid)
      return {
        ok: !1,
        failureKind: he.kind,
        reason: he.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        elapsedMs: o.now() - te
      };
    if (ee != null && ee.aborted)
      return {
        ok: !1,
        failureKind: "token_invalidated",
        reason: "Superseded by newer request",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        elapsedMs: o.now() - te
      };
    const K = s(), ie = () => K.abort("TOKEN_ABORTED"), Be = () => K.abort("SUPERSEDED");
    (Z = w.token) == null || Z.signal.addEventListener("abort", ie), ee == null || ee.addEventListener("abort", Be);
    const H = hp({
      ancestorSummary: w.ancestorSummary,
      latestStory: w.latestStory,
      plugins: w.plugins,
      ...w.provider ? { provider: w.provider } : {},
      ...w.maxAncestorSummaryChars !== void 0 ? { maxAncestorSummaryChars: w.maxAncestorSummaryChars } : {},
      ...w.maxStoryChars !== void 0 ? { maxStoryChars: w.maxStoryChars } : {}
    });
    let U = 0;
    try {
      for (; ; ) {
        const Oe = D(w.token);
        if (!Oe.valid)
          return {
            ok: !1,
            failureKind: Oe.kind,
            reason: Oe.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: U,
            elapsedMs: o.now() - te
          };
        if (ee != null && ee.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: U,
            elapsedMs: o.now() - te
          };
        U++;
        try {
          const Se = await V(
            ve,
            H.systemPrompt,
            H.userPrompt,
            K.signal
          );
          if (Se.timedOut) {
            const ne = o.now() - te, F = `Sub-API request timed out after ${r}ms`, Qe = G(w, "timeout", F, "", U, ne);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: F,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: U,
              elapsedMs: ne,
              diagnostic: Qe
            };
          }
          const L = D(w.token);
          if (!L.valid)
            return {
              ok: !1,
              failureKind: L.kind,
              reason: L.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: U,
              elapsedMs: o.now() - te
            };
          if (ee != null && ee.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: U,
              elapsedMs: o.now() - te
            };
          const Q = dp(Se.response.rawText, w.plugins), J = o.now() - te;
          if (!Q.ok) {
            const ne = G(
              w,
              "schema_invalid",
              Q.reason,
              Se.response.rawText,
              U,
              J
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: Q.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: U,
              elapsedMs: J,
              diagnostic: ne
            };
          }
          return {
            ok: !0,
            deltas: Q.deltas,
            stage: Q.stage,
            attempts: U,
            elapsedMs: J,
            channel: Se.response.channel
          };
        } catch (Se) {
          const L = D(w.token);
          if (!L.valid)
            return {
              ok: !1,
              failureKind: L.kind,
              reason: L.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: U,
              elapsedMs: o.now() - te
            };
          if (ee != null && ee.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: U,
              elapsedMs: o.now() - te
            };
          const Q = Tp(Se);
          if (Q.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: Q.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: U,
              elapsedMs: o.now() - te
            };
          if (Q.retryable && U <= m) {
            const Qe = g * Math.pow(2, U - 1);
            if (!await Ap(o, Qe, K.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: U,
                elapsedMs: o.now() - te
              };
            continue;
          }
          const ne = o.now() - te, F = G(
            w,
            Q.kind,
            Q.message,
            "",
            U,
            ne
          );
          return {
            ok: !1,
            failureKind: Q.kind,
            reason: Q.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: U,
            elapsedMs: ne,
            diagnostic: F
          };
        }
      }
    } finally {
      (re = w.token) == null || re.signal.removeEventListener("abort", ie), ee == null || ee.removeEventListener("abort", Be);
    }
  }
  function I(w = "Cancelled pending debounced sub-API request") {
    if (h !== null && (o.clearTimeout(h), h = null), v) {
      const ee = v;
      v = null, ee({
        ok: !1,
        failureKind: "token_invalidated",
        reason: w,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        elapsedMs: 0
      });
    }
    C && (C.abort(w), C = null);
  }
  return {
    executeNow(w) {
      return Y(w);
    },
    scheduleDebounced(w) {
      return I("Superseded by newer debounced swipe/request"), M ? Promise.resolve({
        ok: !1,
        failureKind: "aborted",
        reason: "Sub-API orchestrator disposed",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        elapsedMs: 0
      }) : new Promise((ee) => {
        v = ee, h = o.setTimeout(() => {
          h = null, v = null;
          const te = s();
          C = te, Y(w, te.signal).then((ve) => {
            C === te && (C = null), ee(ve);
          });
        }, f);
      });
    },
    cancelPending: I,
    getDiagnostics() {
      return b.list();
    },
    clearDiagnostics() {
      b.clear();
    },
    dispose() {
      M = !0, I("Sub-API orchestrator disposed"), b.clear();
    }
  };
}
const Ec = 40, bo = 20, Np = 2;
function Sa(i) {
  return typeof i == "object" && i !== null && !Array.isArray(i);
}
function $e(i, o, s) {
  return typeof i == "number" && Number.isFinite(i) && i >= o && i <= s;
}
function Vl(i, o, s) {
  return typeof i == "string" && i.length >= o && i.length <= s;
}
function So(i) {
  return i <= -25 ? "hostile" : i >= 70 ? "bonded" : i >= 25 ? "friendly" : "neutral";
}
function Kv(i, o, s, r, f) {
  const m = r > f, g = i <= Math.floor(o * 0.2), b = s <= 0, S = [];
  return m && S.push("ENCUMBERED"), g && S.push("CRITICAL_HP"), b && S.push("EXHAUSTED"), { encumbered: m, criticalHp: g, exhausted: b, derivedTags: S };
}
function Cp(i) {
  if (!Array.isArray(i)) return [];
  const o = [];
  for (const s of i) {
    if (o.length >= Ec) break;
    if (!Sa(s) || !Vl(s.id, 1, 64) || !Vl(s.name, 1, 64) || !$e(s.qty, 1, 9999))
      continue;
    const r = s.weight !== void 0 && $e(s.weight, 0, 500) ? s.weight : void 0;
    o.push({
      id: s.id,
      name: s.name,
      qty: Math.floor(s.qty),
      ...r !== void 0 ? { weight: r } : {}
    });
  }
  return o;
}
function Op(i) {
  if (!Array.isArray(i)) return [];
  const o = [];
  for (const s of i) {
    if (o.length >= bo) break;
    if (!Sa(s) || !Vl(s.actorId, 1, 64) || !Vl(s.name, 1, 64) || !$e(s.affinity, -100, 100))
      continue;
    const r = Math.round(s.affinity);
    o.push({
      actorId: s.actorId,
      name: s.name,
      affinity: r,
      tier: So(r)
    });
  }
  return o;
}
function Mp(i) {
  if (!Array.isArray(i))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (i.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const o = [];
  for (const s of i) {
    if (!Sa(s))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!Vl(s.id, 1, 64) || !Vl(s.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!$e(s.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (s.weight !== void 0 && !$e(s.weight, 0, 500))
      return { ok: !1, reason: "inventoryAdd weight out of bounds (0..500)" };
    o.push({
      id: s.id,
      name: s.name,
      qty: Math.floor(s.qty),
      ...s.weight !== void 0 ? { weight: s.weight } : {}
    });
  }
  return { ok: !0, value: o };
}
function Dp(i) {
  if (!Array.isArray(i))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (i.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const o = [];
  for (const s of i) {
    if (!Sa(s))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!Vl(s.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!$e(s.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    o.push({ id: s.id, qty: Math.floor(s.qty) });
  }
  return { ok: !0, value: o };
}
function zp(i) {
  if (!Array.isArray(i))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (i.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const o = [];
  for (const s of i) {
    if (!Sa(s))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!Vl(s.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (s.name !== void 0 && !Vl(s.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!$e(s.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    o.push({
      actorId: s.actorId,
      ...s.name !== void 0 ? { name: s.name } : {},
      affinityDelta: s.affinityDelta
    });
  }
  return { ok: !0, value: o };
}
function Rp(i) {
  return Sa(i) && typeof i.hp == "number" && typeof i.maxHp == "number" && typeof i.encumbered == "boolean" && typeof i.criticalHp == "boolean" && typeof i.exhausted == "boolean";
}
function Up() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: Np,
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
      const s = this.initialState();
      if (!Sa(i) || !$e(i.hp, 0, 9999) || !$e(i.maxHp, 1, 9999) || !$e(i.load, 0, 9999) || !$e(i.maxLoad, 1, 9999))
        return s;
      const r = Math.min(i.hp, i.maxHp), f = i.maxHp, m = $e(i.maxMp, 1, 9999) ? i.maxMp : s.maxMp, g = $e(i.mp, 0, m) ? i.mp : Math.min(s.mp, m), b = $e(i.maxStamina, 1, 9999) ? i.maxStamina : s.maxStamina, S = $e(i.stamina, 0, b) ? i.stamina : Math.min(s.stamina, b), M = $e(i.gold, 0, 9999999) ? Math.floor(i.gold) : s.gold, h = i.load, v = i.maxLoad, C = Kv(r, f, S, h, v);
      return {
        hp: r,
        maxHp: f,
        mp: g,
        maxMp: m,
        stamina: S,
        maxStamina: b,
        gold: M,
        load: h,
        maxLoad: v,
        ...C,
        inventory: Cp(i.inventory),
        relationships: Op(i.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Ec,
        relationships: bo
      },
      validate(i) {
        if (!Sa(i))
          return { ok: !1, reason: "Delta must be an object" };
        const o = i.hpDelta, s = i.mpDelta, r = i.staminaDelta, f = i.goldDelta, m = i.loadDelta;
        if (o !== void 0 && !$e(o, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (s !== void 0 && !$e(s, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (r !== void 0 && !$e(r, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (f !== void 0 && !$e(f, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (m !== void 0 && !$e(m, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let g;
        if (i.inventoryAdd !== void 0) {
          const M = Mp(i.inventoryAdd);
          if (!M.ok) return M;
          g = M.value;
        }
        let b;
        if (i.inventoryRemove !== void 0) {
          const M = Dp(i.inventoryRemove);
          if (!M.ok) return M;
          b = M.value;
        }
        let S;
        if (i.relationshipDeltas !== void 0) {
          const M = zp(i.relationshipDeltas);
          if (!M.ok) return M;
          S = M.value;
        }
        return {
          ok: !0,
          value: {
            ...o !== void 0 ? { hpDelta: o } : {},
            ...s !== void 0 ? { mpDelta: s } : {},
            ...r !== void 0 ? { staminaDelta: r } : {},
            ...f !== void 0 ? { goldDelta: f } : {},
            ...m !== void 0 ? { loadDelta: m } : {},
            ...g !== void 0 ? { inventoryAdd: g } : {},
            ...b !== void 0 ? { inventoryRemove: b } : {},
            ...S !== void 0 ? { relationshipDeltas: S } : {}
          }
        };
      }
    },
    reduce(i, o, s) {
      const r = Math.max(0, Math.min(i.maxHp, i.hp + (o.hpDelta ?? 0))), f = Math.max(0, Math.min(i.maxMp, i.mp + (o.mpDelta ?? 0))), m = Math.max(
        0,
        Math.min(i.maxStamina, i.stamina + (o.staminaDelta ?? 0))
      ), g = Math.max(0, Math.floor(i.gold + (o.goldDelta ?? 0))), b = Math.max(0, i.load + (o.loadDelta ?? 0)), S = /* @__PURE__ */ new Map();
      for (const D of i.inventory)
        S.set(D.id, D);
      if (o.inventoryAdd)
        for (const D of o.inventoryAdd) {
          const G = S.get(D.id);
          G ? S.set(D.id, {
            ...G,
            name: D.name,
            qty: Math.min(9999, G.qty + D.qty),
            ...D.weight !== void 0 ? { weight: D.weight } : {}
          }) : S.size < Ec && S.set(D.id, {
            id: D.id,
            name: D.name,
            qty: D.qty,
            ...D.weight !== void 0 ? { weight: D.weight } : {}
          });
        }
      if (o.inventoryRemove)
        for (const D of o.inventoryRemove) {
          const G = S.get(D.id);
          if (!G) continue;
          const V = G.qty - D.qty;
          V <= 0 ? S.delete(D.id) : S.set(D.id, { ...G, qty: V });
        }
      const M = [...S.values()], h = /* @__PURE__ */ new Map();
      for (const D of i.relationships)
        h.set(D.actorId, D);
      if (o.relationshipDeltas)
        for (const D of o.relationshipDeltas) {
          const G = h.get(D.actorId);
          if (G) {
            const V = Math.max(-100, Math.min(100, Math.round(G.affinity + D.affinityDelta)));
            h.set(D.actorId, {
              actorId: G.actorId,
              name: D.name ?? G.name,
              affinity: V,
              tier: So(V)
            });
          } else if (h.size < bo) {
            const V = Math.max(-100, Math.min(100, Math.round(D.affinityDelta)));
            h.set(D.actorId, {
              actorId: D.actorId,
              name: D.name ?? D.actorId,
              affinity: V,
              tier: So(V)
            });
          }
        }
      const v = [...h.values()], C = Kv(r, i.maxHp, m, b, i.maxLoad);
      return {
        ...i,
        hp: r,
        mp: f,
        stamina: m,
        gold: g,
        load: b,
        ...C,
        inventory: M,
        relationships: v
      };
    },
    formatSummary(i) {
      const o = i.derivedTags.map((m) => `[${m}]`).join(" "), s = o.length > 0 ? ` ${o}` : "", r = i.inventory.length > 0 ? ` | Bag ${i.inventory.length}/${Ec}` : "", f = i.relationships.length > 0 ? ` | Rel ${i.relationships.map((m) => `${m.name}:${m.affinity}(${m.tier})`).join(",")}` : "";
      return `HP ${i.hp}/${i.maxHp} | MP ${i.mp}/${i.maxMp} | STA ${i.stamina}/${i.maxStamina} | Gold ${i.gold} | Load ${i.load}/${i.maxLoad}${r}${f}${s}`;
    },
    postCommit(i, o) {
      const s = i["core-stats-ref"];
      if (!Rp(s))
        return [];
      const r = [];
      return s.criticalHp && r.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { hp: s.hp, maxHp: s.maxHp },
        tone: "critical",
        tags: ["CRITICAL_HP"]
      }), s.encumbered && r.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { load: s.load, maxLoad: s.maxLoad },
        tone: "warning",
        tags: ["ENCUMBERED"]
      }), s.exhausted && r.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { stamina: s.stamina },
        tone: "warning",
        tags: ["EXHAUSTED"]
      }), r;
    }
  };
}
function wp(i) {
  return !(i.key !== "Enter" || i.shiftKey || i.isComposing || i.keyCode === 229 || i.isCoarsePointer && !i.externalKeyboardEnterSend);
}
function Hp() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(pointer: coarse)").matches;
}
var uo = { exports: {} }, Bu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kv;
function jp() {
  if (kv) return Bu;
  kv = 1;
  var i = Symbol.for("react.transitional.element"), o = Symbol.for("react.fragment");
  function s(r, f, m) {
    var g = null;
    if (m !== void 0 && (g = "" + m), f.key !== void 0 && (g = "" + f.key), "key" in f) {
      m = {};
      for (var b in f)
        b !== "key" && (m[b] = f[b]);
    } else m = f;
    return f = m.ref, {
      $$typeof: i,
      type: r,
      key: g,
      ref: f !== void 0 ? f : null,
      props: m
    };
  }
  return Bu.Fragment = o, Bu.jsx = s, Bu.jsxs = s, Bu;
}
var Jv;
function Bp() {
  return Jv || (Jv = 1, uo.exports = jp()), uo.exports;
}
var j = Bp(), io = { exports: {} }, fe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $v;
function qp() {
  if ($v) return fe;
  $v = 1;
  var i = Symbol.for("react.transitional.element"), o = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), g = Symbol.for("react.context"), b = Symbol.for("react.forward_ref"), S = Symbol.for("react.suspense"), M = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), C = Symbol.for("react.view_transition"), D = Symbol.iterator;
  function G(E) {
    return E === null || typeof E != "object" ? null : (E = D && E[D] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var V = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, Y = Object.assign, I = {};
  function w(E, q, le) {
    this.props = E, this.context = q, this.refs = I, this.updater = le || V;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(E, q) {
    if (typeof E != "object" && typeof E != "function" && E != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, E, q, "setState");
  }, w.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function ee() {
  }
  ee.prototype = w.prototype;
  function te(E, q, le) {
    this.props = E, this.context = q, this.refs = I, this.updater = le || V;
  }
  var ve = te.prototype = new ee();
  ve.constructor = te, Y(ve, w.prototype), ve.isPureReactComponent = !0;
  var he = Array.isArray;
  function K() {
  }
  var ie = { H: null, A: null, T: null, S: null }, Be = Object.prototype.hasOwnProperty;
  function H(E, q, le) {
    var ae = le.ref;
    return {
      $$typeof: i,
      type: E,
      key: q,
      ref: ae !== void 0 ? ae : null,
      props: le
    };
  }
  function U(E, q) {
    return H(E.type, q, E.props);
  }
  function Z(E) {
    return typeof E == "object" && E !== null && E.$$typeof === i;
  }
  function re(E) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(le) {
      return q[le];
    });
  }
  var Oe = /\/+/g;
  function Se(E, q) {
    return typeof E == "object" && E !== null && E.key != null ? re("" + E.key) : q.toString(36);
  }
  function L(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (typeof E.status == "string" ? E.then(K, K) : (E.status = "pending", E.then(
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
  function Q(E, q, le, ae, ge) {
    var Te = typeof E;
    (Te === "undefined" || Te === "boolean") && (E = null);
    var Ae = !1;
    if (E === null) Ae = !0;
    else
      switch (Te) {
        case "bigint":
        case "string":
        case "number":
          Ae = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case i:
            case o:
              Ae = !0;
              break;
            case h:
              return Ae = E._init, Q(
                Ae(E._payload),
                q,
                le,
                ae,
                ge
              );
          }
      }
    if (Ae)
      return ge = ge(E), Ae = ae === "" ? "." + Se(E, 0) : ae, he(ge) ? (le = "", Ae != null && (le = Ae.replace(Oe, "$&/") + "/"), Q(ge, q, le, "", function(Zt) {
        return Zt;
      })) : ge != null && (Z(ge) && (ge = U(
        ge,
        le + (ge.key == null || E && E.key === ge.key ? "" : ("" + ge.key).replace(
          Oe,
          "$&/"
        ) + "/") + Ae
      )), q.push(ge)), 1;
    Ae = 0;
    var W = ae === "" ? "." : ae + ":";
    if (he(E))
      for (var se = 0; se < E.length; se++)
        ae = E[se], Te = W + Se(ae, se), Ae += Q(
          ae,
          q,
          le,
          Te,
          ge
        );
    else if (se = G(E), typeof se == "function")
      for (E = se.call(E), se = 0; !(ae = E.next()).done; )
        ae = ae.value, Te = W + Se(ae, se++), Ae += Q(
          ae,
          q,
          le,
          Te,
          ge
        );
    else if (Te === "object") {
      if (typeof E.then == "function")
        return Q(
          L(E),
          q,
          le,
          ae,
          ge
        );
      throw q = String(E), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ae;
  }
  function J(E, q, le) {
    if (E == null) return E;
    var ae = [], ge = 0;
    return Q(E, ae, "", "", function(Te) {
      return q.call(le, Te, ge++);
    }), ae;
  }
  function ne(E) {
    if (E._status === -1) {
      var q = E._result, le = q();
      le.then(
        function(ae) {
          (E._status === 0 || E._status === -1) && (E._status = 1, E._result = ae, le.status === void 0 && (le.status = "fulfilled", le.value = ae));
        },
        function(ae) {
          (E._status === 0 || E._status === -1) && (E._status = 2, E._result = ae, le.status === void 0 && (le.status = "rejected", le.reason = ae));
        }
      ), E._status === -1 && (E._status = 0, E._result = le);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var F = typeof reportError == "function" ? reportError : function(E) {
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
  function Qe(E) {
    var q = ie.T, le = {};
    le.types = q !== null ? q.types : null, ie.T = le;
    try {
      var ae = E(), ge = ie.S;
      ge !== null && ge(le, ae), typeof ae == "object" && ae !== null && typeof ae.then == "function" && ae.then(K, F);
    } catch (Te) {
      F(Te);
    } finally {
      q !== null && le.types !== null && (q.types = le.types), ie.T = q;
    }
  }
  function nt(E) {
    var q = ie.T;
    if (q !== null) {
      var le = q.types;
      le === null ? q.types = [E] : le.indexOf(E) === -1 && le.push(E);
    } else Qe(nt.bind(null, E));
  }
  var ol = {
    map: J,
    forEach: function(E, q, le) {
      J(
        E,
        function() {
          q.apply(this, arguments);
        },
        le
      );
    },
    count: function(E) {
      var q = 0;
      return J(E, function() {
        q++;
      }), q;
    },
    toArray: function(E) {
      return J(E, function(q) {
        return q;
      }) || [];
    },
    only: function(E) {
      if (!Z(E))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return E;
    }
  };
  return fe.Activity = v, fe.Children = ol, fe.Component = w, fe.Fragment = s, fe.Profiler = f, fe.PureComponent = te, fe.StrictMode = r, fe.Suspense = S, fe.ViewTransition = C, fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ie, fe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(E) {
      return ie.H.useMemoCache(E);
    }
  }, fe.addTransitionType = nt, fe.cache = function(E) {
    return function() {
      return E.apply(null, arguments);
    };
  }, fe.cacheSignal = function() {
    return null;
  }, fe.cloneElement = function(E, q, le) {
    if (E == null)
      throw Error(
        "The argument must be a React element, but you passed " + E + "."
      );
    var ae = Y({}, E.props), ge = E.key;
    if (q != null)
      for (Te in q.key !== void 0 && (ge = "" + q.key), q)
        !Be.call(q, Te) || Te === "key" || Te === "__self" || Te === "__source" || Te === "ref" && q.ref === void 0 || (ae[Te] = q[Te]);
    var Te = arguments.length - 2;
    if (Te === 1) ae.children = le;
    else if (1 < Te) {
      for (var Ae = Array(Te), W = 0; W < Te; W++)
        Ae[W] = arguments[W + 2];
      ae.children = Ae;
    }
    return H(E.type, ge, ae);
  }, fe.createContext = function(E) {
    return E = {
      $$typeof: g,
      _currentValue: E,
      _currentValue2: E,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, E.Provider = E, E.Consumer = {
      $$typeof: m,
      _context: E
    }, E;
  }, fe.createElement = function(E, q, le) {
    var ae, ge = {}, Te = null;
    if (q != null)
      for (ae in q.key !== void 0 && (Te = "" + q.key), q)
        Be.call(q, ae) && ae !== "key" && ae !== "__self" && ae !== "__source" && (ge[ae] = q[ae]);
    var Ae = arguments.length - 2;
    if (Ae === 1) ge.children = le;
    else if (1 < Ae) {
      for (var W = Array(Ae), se = 0; se < Ae; se++)
        W[se] = arguments[se + 2];
      ge.children = W;
    }
    if (E && E.defaultProps)
      for (ae in Ae = E.defaultProps, Ae)
        ge[ae] === void 0 && (ge[ae] = Ae[ae]);
    return H(E, Te, ge);
  }, fe.createRef = function() {
    return { current: null };
  }, fe.forwardRef = function(E) {
    return { $$typeof: b, render: E };
  }, fe.isValidElement = Z, fe.lazy = function(E) {
    return {
      $$typeof: h,
      _payload: { _status: -1, _result: E },
      _init: ne
    };
  }, fe.memo = function(E, q) {
    return {
      $$typeof: M,
      type: E,
      compare: q === void 0 ? null : q
    };
  }, fe.startTransition = Qe, fe.unstable_useCacheRefresh = function() {
    return ie.H.useCacheRefresh();
  }, fe.use = function(E) {
    return ie.H.use(E);
  }, fe.useActionState = function(E, q, le) {
    return ie.H.useActionState(E, q, le);
  }, fe.useCallback = function(E, q) {
    return ie.H.useCallback(E, q);
  }, fe.useContext = function(E) {
    return ie.H.useContext(E);
  }, fe.useDebugValue = function() {
  }, fe.useDeferredValue = function(E, q) {
    return ie.H.useDeferredValue(E, q);
  }, fe.useEffect = function(E, q) {
    return ie.H.useEffect(E, q);
  }, fe.useEffectEvent = function(E) {
    return ie.H.useEffectEvent(E);
  }, fe.useId = function() {
    return ie.H.useId();
  }, fe.useImperativeHandle = function(E, q, le) {
    return ie.H.useImperativeHandle(E, q, le);
  }, fe.useInsertionEffect = function(E, q) {
    return ie.H.useInsertionEffect(E, q);
  }, fe.useLayoutEffect = function(E, q) {
    return ie.H.useLayoutEffect(E, q);
  }, fe.useMemo = function(E, q) {
    return ie.H.useMemo(E, q);
  }, fe.useOptimistic = function(E, q) {
    return ie.H.useOptimistic(E, q);
  }, fe.useReducer = function(E, q, le) {
    return ie.H.useReducer(E, q, le);
  }, fe.useRef = function(E) {
    return ie.H.useRef(E);
  }, fe.useState = function(E) {
    return ie.H.useState(E);
  }, fe.useSyncExternalStore = function(E, q, le) {
    return ie.H.useSyncExternalStore(
      E,
      q,
      le
    );
  }, fe.useTransition = function() {
    return ie.H.useTransition();
  }, fe.version = "19.3.1", fe;
}
var Iv;
function To() {
  return Iv || (Iv = 1, io.exports = qp()), io.exports;
}
var ll = To();
const Lp = 60;
function Gp(i) {
  const o = i.trim();
  if (!o) return null;
  try {
    const s = new URL(o);
    return s.protocol === "http:" || s.protocol === "https:" ? s.toString() : null;
  } catch {
    return null;
  }
}
function qu(i) {
  const o = [];
  let s = 0;
  const r = (f) => {
    if (!f) return;
    const m = o[o.length - 1];
    m && m.kind === "text" ? o[o.length - 1] = { kind: "text", value: m.value + f } : o.push({ kind: "text", value: f });
  };
  for (; s < i.length; ) {
    const f = i.charAt(s);
    if (f === "`") {
      const m = i.indexOf("`", s + 1);
      if (m > s + 1) {
        o.push({ kind: "code", value: i.slice(s + 1, m) }), s = m + 1;
        continue;
      }
    }
    if (f === "*" && i.charAt(s + 1) === "*") {
      const m = i.indexOf("**", s + 2);
      if (m > s + 2) {
        o.push({ kind: "strong", value: i.slice(s + 2, m) }), s = m + 2;
        continue;
      }
    }
    if (f === "*") {
      const m = i.indexOf("*", s + 1);
      if (m > s + 1) {
        o.push({ kind: "em", value: i.slice(s + 1, m) }), s = m + 1;
        continue;
      }
    }
    if (f === "[") {
      const m = i.indexOf("]", s + 1);
      if (m > s + 1 && i.charAt(m + 1) === "(") {
        const g = i.indexOf(")", m + 2);
        if (g > m + 2) {
          const b = i.slice(s + 1, m), S = i.slice(m + 2, g), M = Gp(S);
          M ? o.push({ kind: "link", label: b, href: M }) : r(b), s = g + 1;
          continue;
        }
      }
    }
    r(f), s++;
  }
  return o;
}
function Sh(i) {
  var m;
  const s = i.replace(/\r\n?/g, `
`).split(`
`), r = [];
  let f = 0;
  for (; f < s.length; ) {
    const b = (s[f] ?? "").trim();
    if (b.length === 0) {
      f++;
      continue;
    }
    if (b.startsWith("```")) {
      const h = b.slice(3).trim().slice(0, 24), v = [];
      for (f++; f < s.length; ) {
        const C = s[f] ?? "";
        if (C.trim().startsWith("```")) {
          f++;
          break;
        }
        v.push(C), f++;
      }
      r.push({ kind: "code_block", lang: h, code: v.join(`
`) });
      continue;
    }
    const S = /^(#{1,3})\s+(.+)$/.exec(b);
    if (S) {
      const h = ((m = S[1]) == null ? void 0 : m.length) ?? 1, v = h === 1 ? 1 : h === 2 ? 2 : 3;
      r.push({
        kind: "heading",
        level: v,
        inlines: qu(S[2] ?? "")
      }), f++;
      continue;
    }
    if (b.startsWith(">")) {
      const h = [];
      for (; f < s.length; ) {
        const v = (s[f] ?? "").trim();
        if (!v.startsWith(">")) break;
        h.push(qu(v.replace(/^>\s?/, ""))), f++;
      }
      r.push({ kind: "blockquote", lines: h });
      continue;
    }
    if (/^[-*+]\s+/.test(b)) {
      const h = [];
      for (; f < s.length; ) {
        const v = (s[f] ?? "").trim();
        if (!/^[-*+]\s+/.test(v)) break;
        h.push(qu(v.replace(/^[-*+]\s+/, ""))), f++;
      }
      r.push({ kind: "list", ordered: !1, items: h });
      continue;
    }
    if (/^\d+\.\s+/.test(b)) {
      const h = [];
      for (; f < s.length; ) {
        const v = (s[f] ?? "").trim();
        if (!/^\d+\.\s+/.test(v)) break;
        h.push(qu(v.replace(/^\d+\.\s+/, ""))), f++;
      }
      r.push({ kind: "list", ordered: !0, items: h });
      continue;
    }
    const M = [];
    for (; f < s.length; ) {
      const h = s[f] ?? "", v = h.trim();
      if (v.length === 0 || v.startsWith("```") || v.startsWith(">") || /^(#{1,3})\s+/.test(v) || /^[-*+]\s+/.test(v) || /^\d+\.\s+/.test(v))
        break;
      M.push(qu(h)), f++;
    }
    r.push({ kind: "paragraph", lines: M });
  }
  return r;
}
function Yp(i = Lp) {
  const o = Math.max(1, i), s = /* @__PURE__ */ new Map();
  return {
    parse(r) {
      const f = s.get(r);
      if (f)
        return s.delete(r), s.set(r, f), f;
      const m = Sh(r);
      if (s.set(r, m), s.size > o) {
        const g = s.keys().next().value;
        g !== void 0 && s.delete(g);
      }
      return m;
    },
    size() {
      return s.size;
    },
    clear() {
      s.clear();
    }
  };
}
function Ja(i, o) {
  return i.map((s, r) => {
    const f = `${o}-${r}`;
    switch (s.kind) {
      case "text":
        return /* @__PURE__ */ j.jsx(ll.Fragment, { children: s.value }, f);
      case "strong":
        return /* @__PURE__ */ j.jsx("strong", { children: s.value }, f);
      case "em":
        return /* @__PURE__ */ j.jsx("em", { children: s.value }, f);
      case "code":
        return /* @__PURE__ */ j.jsx("code", { className: "mvu-md-code", children: s.value }, f);
      case "link":
        return /* @__PURE__ */ j.jsx(
          "a",
          {
            className: "mvu-md-link",
            href: s.href,
            target: "_blank",
            rel: "noopener noreferrer",
            children: s.label
          },
          f
        );
    }
  });
}
function Vp(i) {
  const o = i.cache ? i.cache.parse(i.text) : Sh(i.text);
  return /* @__PURE__ */ j.jsx("div", { className: "mvu-md", children: o.map((s, r) => {
    const f = `b-${r}`;
    switch (s.kind) {
      case "heading":
        return s.level === 1 ? /* @__PURE__ */ j.jsx("h3", { className: "mvu-md-h1", children: Ja(s.inlines, f) }, f) : s.level === 2 ? /* @__PURE__ */ j.jsx("h4", { className: "mvu-md-h2", children: Ja(s.inlines, f) }, f) : /* @__PURE__ */ j.jsx("h5", { className: "mvu-md-h3", children: Ja(s.inlines, f) }, f);
      case "code_block":
        return /* @__PURE__ */ j.jsx("pre", { className: "mvu-md-pre", children: /* @__PURE__ */ j.jsx("code", { children: s.code }) }, f);
      case "blockquote":
        return /* @__PURE__ */ j.jsx("blockquote", { className: "mvu-md-quote", children: s.lines.map((m, g) => /* @__PURE__ */ j.jsx("p", { className: "mvu-md-p", children: Ja(m, `${f}-q-${g}`) }, `${f}-q-${g}`)) }, f);
      case "list":
        return s.ordered ? /* @__PURE__ */ j.jsx("ol", { className: "mvu-md-list", children: s.items.map((m, g) => /* @__PURE__ */ j.jsx("li", { children: Ja(m, `${f}-li-${g}`) }, `${f}-li-${g}`)) }, f) : /* @__PURE__ */ j.jsx("ul", { className: "mvu-md-list", children: s.items.map((m, g) => /* @__PURE__ */ j.jsx("li", { children: Ja(m, `${f}-li-${g}`) }, `${f}-li-${g}`)) }, f);
      case "paragraph":
        return /* @__PURE__ */ j.jsx("p", { className: "mvu-md-p", children: s.lines.map((m, g) => /* @__PURE__ */ j.jsxs(ll.Fragment, { children: [
          g > 0 ? /* @__PURE__ */ j.jsx("br", {}) : null,
          Ja(m, `${f}-l-${g}`)
        ] }, `${f}-l-${g}`)) }, f);
    }
  }) });
}
function Xp(i) {
  const o = i.cues ?? [], s = i.summary.split("|").map((r) => r.trim()).filter((r) => r.length > 0);
  return /* @__PURE__ */ j.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ j.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ j.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      i.budgetWarning ? /* @__PURE__ */ j.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      i.walNotice ? /* @__PURE__ */ j.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: i.walNotice }) : null
    ] }),
    /* @__PURE__ */ j.jsx("div", { className: "mvu-stage-chips", children: s.length > 0 ? s.map((r, f) => /* @__PURE__ */ j.jsx("span", { className: "mvu-chip", children: r }, `chip-${f}`)) : /* @__PURE__ */ j.jsx("span", { className: "mvu-chip", children: i.summary || "等待状态同步…" }) }),
    o.length > 0 ? /* @__PURE__ */ j.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: o.slice(0, 4).map((r, f) => /* @__PURE__ */ j.jsx("span", { className: `mvu-pill mvu-pill-${r.tone}`, children: r.tags && r.tags.length > 0 ? r.tags.join("/") : r.type }, `cue-${f}`)) }) : null
  ] });
}
function Qp(i) {
  if (!i.open) return null;
  const o = Object.entries(i.pluginSummaries ?? {}), s = i.circuitStates ?? [], r = i.diagnostics ?? [];
  return /* @__PURE__ */ j.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: i.onClose, children: /* @__PURE__ */ j.jsxs(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与诊断抽屉",
      onClick: (f) => f.stopPropagation(),
      children: [
        /* @__PURE__ */ j.jsxs("div", { className: "mvu-drawer-header", children: [
          /* @__PURE__ */ j.jsx("h2", { className: "mvu-drawer-title", children: "状态与诊断" }),
          /* @__PURE__ */ j.jsx(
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
        /* @__PURE__ */ j.jsxs("div", { className: "mvu-drawer-body", children: [
          /* @__PURE__ */ j.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ j.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
            o.length === 0 ? /* @__PURE__ */ j.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : o.map(([f, m]) => /* @__PURE__ */ j.jsxs("div", { className: "mvu-drawer-item", children: [
              /* @__PURE__ */ j.jsx("div", { className: "mvu-drawer-item-title", children: f }),
              /* @__PURE__ */ j.jsx("div", { className: "mvu-drawer-item-text", children: m })
            ] }, f))
          ] }),
          /* @__PURE__ */ j.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ j.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
            s.length === 0 ? /* @__PURE__ */ j.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : s.map((f) => /* @__PURE__ */ j.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": f.pluginId, children: [
              /* @__PURE__ */ j.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ j.jsx("span", { className: "mvu-drawer-item-title", children: f.pluginId }),
                /* @__PURE__ */ j.jsxs(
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
              f.lastError ? /* @__PURE__ */ j.jsx("div", { className: "mvu-drawer-item-text", children: f.lastError }) : null,
              f.status === "circuit_open" && i.onResetCircuit ? /* @__PURE__ */ j.jsx(
                "button",
                {
                  type: "button",
                  className: "mvu-btn mvu-btn-sm",
                  onClick: () => {
                    var m;
                    return (m = i.onResetCircuit) == null ? void 0 : m.call(i, f.pluginId);
                  },
                  children: "恢复插件"
                }
              ) : null
            ] }, f.pluginId))
          ] }),
          /* @__PURE__ */ j.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ j.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ j.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
              r.length > 0 && i.onClearDiagnostics ? /* @__PURE__ */ j.jsx(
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
            r.length === 0 ? /* @__PURE__ */ j.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : r.slice().reverse().map((f) => /* @__PURE__ */ j.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
              /* @__PURE__ */ j.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ j.jsx("span", { className: "mvu-pill mvu-pill-critical", children: f.failureKind }),
                /* @__PURE__ */ j.jsxs("span", { className: "mvu-drawer-meta", children: [
                  "尝试 ",
                  f.attempts,
                  " 次 · ",
                  f.elapsedMs,
                  "ms"
                ] })
              ] }),
              /* @__PURE__ */ j.jsx("div", { className: "mvu-drawer-item-text", children: f.reason }),
              f.rawReplyPreview ? /* @__PURE__ */ j.jsx("pre", { className: "mvu-diag-pre", children: f.rawReplyPreview }) : null
            ] }, f.id))
          ] }),
          i.walNotice ? /* @__PURE__ */ j.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ j.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
            /* @__PURE__ */ j.jsx("p", { className: "mvu-drawer-item-text", children: i.walNotice })
          ] }) : null,
          /* @__PURE__ */ j.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ j.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
            /* @__PURE__ */ j.jsxs("label", { className: "mvu-toggle-row", children: [
              /* @__PURE__ */ j.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: i.externalKeyboardEnterSend,
                  onChange: (f) => i.onToggleExternalKeyboardEnterSend(f.target.checked)
                }
              ),
              /* @__PURE__ */ j.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
const Zp = "mvu_core_studio_wal", Ea = "chat_entries", Kp = "mvu_core_studio_wal_v1";
function kp(i) {
  return Array.isArray(i);
}
function co(i) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const o = globalThis.localStorage.getItem(i);
    if (!o) return [];
    const s = JSON.parse(o);
    return kp(s) ? s : [];
  } catch {
    return [];
  }
}
function Fv(i, o) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(i, JSON.stringify(o)), !0);
  } catch {
    return !1;
  }
}
function Jp(i) {
  return new Promise((o, s) => {
    if (typeof globalThis.indexedDB > "u") {
      s(new Error("IndexedDB unavailable"));
      return;
    }
    const r = globalThis.indexedDB.open(i, 1);
    r.onupgradeneeded = () => {
      const f = r.result;
      f.objectStoreNames.contains(Ea) || f.createObjectStore(Ea, { keyPath: "chatId" });
    }, r.onsuccess = () => o(r.result), r.onerror = () => s(r.error ?? new Error("IndexedDB open failed"));
  });
}
function Wv(i, o) {
  return new Promise((s, r) => {
    const g = i.transaction(Ea, "readonly").objectStore(Ea).get(o);
    g.onsuccess = () => {
      const b = g.result;
      s(b && Array.isArray(b.entries) ? b.entries : []);
    }, g.onerror = () => r(g.error ?? new Error("IndexedDB get failed"));
  });
}
function $p(i, o) {
  return new Promise((s, r) => {
    const g = i.transaction(Ea, "readwrite").objectStore(Ea).put(o);
    g.onsuccess = () => s(), g.onerror = () => r(g.error ?? new Error("IndexedDB put failed"));
  });
}
function Ip(i, o) {
  return new Promise((s, r) => {
    const g = i.transaction(Ea, "readwrite").objectStore(Ea).delete(o);
    g.onsuccess = () => s(), g.onerror = () => r(g.error ?? new Error("IndexedDB delete failed"));
  });
}
function Fp(i = {}) {
  const o = i.dbName ?? Zp, s = i.localStorageKey ?? Kp, r = i.maxPerChat ?? _o, f = Math.min(
    ho,
    i.globalLruCap ?? ho
  );
  let m = !i.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", g = null, b = null;
  const S = /* @__PURE__ */ new Map();
  async function M() {
    if (m !== "indexeddb") return null;
    g || (g = Jp(o).then((V) => (b = V, V)));
    try {
      return await g;
    } catch {
      return m = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", g = null, null;
    }
  }
  async function h(V) {
    const Y = await M();
    if (Y)
      try {
        const w = await Wv(Y, V.chatId), ee = yo(w, V, r);
        await $p(Y, { chatId: V.chatId, entries: ee });
        return;
      } catch {
        m = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (m === "localstorage") {
      const w = co(s), ee = Hg(w, V, f);
      if (Fv(s, ee)) return;
      m = "memory";
    }
    const I = S.get(V.chatId) ?? [];
    S.set(V.chatId, yo(I, V, r));
  }
  async function v(V) {
    const Y = await M();
    if (Y)
      try {
        return await Wv(Y, V);
      } catch {
        m = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return m === "localstorage" ? co(s).filter((I) => I.chatId === V) : S.get(V) ?? [];
  }
  async function C(V) {
    const Y = await M();
    if (Y)
      try {
        await Ip(Y, V);
        return;
      } catch {
        m = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (m === "localstorage") {
      const I = co(s).filter((w) => w.chatId !== V);
      Fv(s, I);
      return;
    }
    S.delete(V);
  }
  async function D(V, Y) {
    const I = await v(V), w = qg(I, V, Y);
    return I.length > 0 && w.discards.length === I.length && await C(V), w;
  }
  function G() {
    b && (b.close(), b = null), g = null, S.clear();
  }
  return {
    getBackend: () => m,
    append: h,
    listForChat: v,
    clearChat: C,
    recoverForChat: D,
    dispose: G
  };
}
var so = { exports: {} }, Lu = {}, ro = { exports: {} }, oo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pv;
function Wp() {
  return Pv || (Pv = 1, (function(i) {
    function o(L, Q) {
      var J = L.length;
      L.push(Q);
      e: for (; 0 < J; ) {
        var ne = J - 1 >>> 1, F = L[ne];
        if (0 < f(F, Q))
          L[ne] = Q, L[J] = F, J = ne;
        else break e;
      }
    }
    function s(L) {
      return L.length === 0 ? null : L[0];
    }
    function r(L) {
      if (L.length === 0) return null;
      var Q = L[0], J = L.pop();
      if (J !== Q) {
        L[0] = J;
        e: for (var ne = 0, F = L.length, Qe = F >>> 1; ne < Qe; ) {
          var nt = 2 * (ne + 1) - 1, ol = L[nt], E = nt + 1, q = L[E];
          if (0 > f(ol, J))
            E < F && 0 > f(q, ol) ? (L[ne] = q, L[E] = J, ne = E) : (L[ne] = ol, L[nt] = J, ne = nt);
          else if (E < F && 0 > f(q, J))
            L[ne] = q, L[E] = J, ne = E;
          else break e;
        }
      }
      return Q;
    }
    function f(L, Q) {
      var J = L.sortIndex - Q.sortIndex;
      return J !== 0 ? J : L.id - Q.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      i.unstable_now = function() {
        return m.now();
      };
    } else {
      var g = Date, b = g.now();
      i.unstable_now = function() {
        return g.now() - b;
      };
    }
    var S = [], M = [], h = 1, v = null, C = 3, D = !1, G = !1, V = !1, Y = !1, I = typeof setTimeout == "function" ? setTimeout : null, w = typeof clearTimeout == "function" ? clearTimeout : null, ee = typeof setImmediate < "u" ? setImmediate : null;
    function te(L) {
      for (var Q = s(M); Q !== null; ) {
        if (Q.callback === null) r(M);
        else if (Q.startTime <= L)
          r(M), Q.sortIndex = Q.expirationTime, o(S, Q);
        else break;
        Q = s(M);
      }
    }
    function ve(L) {
      if (V = !1, te(L), !G)
        if (s(S) !== null)
          G = !0, he || (he = !0, Z());
        else {
          var Q = s(M);
          Q !== null && Se(ve, Q.startTime - L);
        }
    }
    var he = !1, K = -1, ie = 5, Be = -1;
    function H() {
      return Y ? !0 : !(i.unstable_now() - Be < ie);
    }
    function U() {
      if (Y = !1, he) {
        var L = i.unstable_now();
        Be = L;
        var Q = !0;
        try {
          e: {
            G = !1, V && (V = !1, w(K), K = -1), D = !0;
            var J = C;
            try {
              t: {
                for (te(L), v = s(S); v !== null && !(v.expirationTime > L && H()); ) {
                  var ne = v.callback;
                  if (typeof ne == "function") {
                    v.callback = null, C = v.priorityLevel;
                    var F = ne(
                      v.expirationTime <= L
                    );
                    if (L = i.unstable_now(), typeof F == "function") {
                      v.callback = F, te(L), Q = !0;
                      break t;
                    }
                    v === s(S) && r(S), te(L);
                  } else r(S);
                  v = s(S);
                }
                if (v !== null) Q = !0;
                else {
                  var Qe = s(M);
                  Qe !== null && Se(
                    ve,
                    Qe.startTime - L
                  ), Q = !1;
                }
              }
              break e;
            } finally {
              v = null, C = J, D = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? Z() : he = !1;
        }
      }
    }
    var Z;
    if (typeof ee == "function")
      Z = function() {
        ee(U);
      };
    else if (typeof MessageChannel < "u") {
      var re = new MessageChannel(), Oe = re.port2;
      re.port1.onmessage = U, Z = function() {
        Oe.postMessage(null);
      };
    } else
      Z = function() {
        I(U, 0);
      };
    function Se(L, Q) {
      K = I(function() {
        L(i.unstable_now());
      }, Q);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, i.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ie = 0 < L ? Math.floor(1e3 / L) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, i.unstable_next = function(L) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = C;
      }
      var J = C;
      C = Q;
      try {
        return L();
      } finally {
        C = J;
      }
    }, i.unstable_requestPaint = function() {
      Y = !0;
    }, i.unstable_runWithPriority = function(L, Q) {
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
      var J = C;
      C = L;
      try {
        return Q();
      } finally {
        C = J;
      }
    }, i.unstable_scheduleCallback = function(L, Q, J) {
      var ne = i.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? ne + J : ne) : J = ne, L) {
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
      return F = J + F, L = {
        id: h++,
        callback: Q,
        priorityLevel: L,
        startTime: J,
        expirationTime: F,
        sortIndex: -1
      }, J > ne ? (L.sortIndex = J, o(M, L), s(S) === null && L === s(M) && (V ? (w(K), K = -1) : V = !0, Se(ve, J - ne))) : (L.sortIndex = F, o(S, L), G || D || (G = !0, he || (he = !0, Z()))), L;
    }, i.unstable_shouldYield = H, i.unstable_wrapCallback = function(L) {
      var Q = C;
      return function() {
        var J = C;
        C = Q;
        try {
          return L.apply(this, arguments);
        } finally {
          C = J;
        }
      };
    };
  })(oo)), oo;
}
var eh;
function Pp() {
  return eh || (eh = 1, ro.exports = Wp()), ro.exports;
}
var fo = { exports: {} }, gt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var th;
function eb() {
  if (th) return gt;
  th = 1;
  var i = To();
  function o(h) {
    var v = "https://react.dev/errors/" + h;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var C = 2; C < arguments.length; C++)
        v += "&args[]=" + encodeURIComponent(arguments[C]);
    }
    return "Minified React error #" + h + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var r = {
    d: {
      f: s,
      r: function() {
        throw Error(o(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, f = Symbol.for("react.portal"), m = Symbol.for("react.recoverable"), g = Symbol.for("react.optimistic_key");
  function b(h, v, C) {
    var D = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: D == null ? null : D === g ? g : "" + D,
      children: h,
      containerInfo: v,
      implementation: C
    };
  }
  var S = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function M(h, v) {
    if (h === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, gt.browser = function(h) {
    return { $$typeof: m, _reason: h };
  }, gt.createPortal = function(h, v) {
    var C = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(o(299));
    return b(h, v, null, C);
  }, gt.flushSync = function(h) {
    var v = S.T, C = r.p;
    try {
      if (S.T = null, r.p = 2, h) return h();
    } finally {
      S.T = v, r.p = C, r.d.f();
    }
  }, gt.preconnect = function(h, v) {
    typeof h == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(h, v));
  }, gt.prefetchDNS = function(h) {
    typeof h == "string" && r.d.D(h);
  }, gt.preinit = function(h, v) {
    if (typeof h == "string" && v && typeof v.as == "string") {
      var C = v.as, D = M(C, v.crossOrigin), G = typeof v.integrity == "string" ? v.integrity : void 0, V = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      C === "style" ? r.d.S(
        h,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: D,
          integrity: G,
          fetchPriority: V
        }
      ) : C === "script" && r.d.X(h, {
        crossOrigin: D,
        integrity: G,
        fetchPriority: V,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, gt.preinitModule = function(h, v) {
    if (typeof h == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var C = M(
            v.as,
            v.crossOrigin
          );
          r.d.M(h, {
            crossOrigin: C,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && r.d.M(h);
  }, gt.preload = function(h, v) {
    if (typeof h == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var C = v.as, D = M(C, v.crossOrigin);
      r.d.L(h, C, {
        crossOrigin: D,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, gt.preloadModule = function(h, v) {
    if (typeof h == "string")
      if (v) {
        var C = M(v.as, v.crossOrigin);
        r.d.m(h, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: C,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else r.d.m(h);
  }, gt.requestFormReset = function(h) {
    r.d.r(h);
  }, gt.unstable_batchedUpdates = function(h, v) {
    return h(v);
  }, gt.useFormState = function(h, v, C) {
    return S.H.useFormState(h, v, C);
  }, gt.useFormStatus = function() {
    return S.H.useHostTransitionStatus();
  }, gt.version = "19.3.1", gt;
}
var lh;
function tb() {
  if (lh) return fo.exports;
  lh = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return i(), fo.exports = eb(), fo.exports;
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
var ah;
function lb() {
  if (ah) return Lu;
  ah = 1;
  var i = Pp(), o = To(), s = tb();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function m(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function g(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function b(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function S(e) {
    if (m(e) !== e)
      throw Error(r(188));
  }
  function M(e) {
    var t = e.alternate;
    if (!t) {
      if (t = m(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return S(n), e;
          if (u === a) return S(n), t;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var c = !1, d = n.child; d; ) {
          if (d === l) {
            c = !0, l = n, a = u;
            break;
          }
          if (d === a) {
            c = !0, a = n, l = u;
            break;
          }
          d = d.sibling;
        }
        if (!c) {
          for (d = u.child; d; ) {
            if (d === l) {
              c = !0, l = u, a = n;
              break;
            }
            if (d === a) {
              c = !0, a = u, l = n;
              break;
            }
            d = d.sibling;
          }
          if (!c) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? e : t;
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
  function v(e, t, l, a, n, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        l,
        a,
        n,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function C(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function D(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function G(e) {
    var t = [null, null], l = C(e);
    return l === null || V(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function V(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && V(
        e,
        t,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function Y(e) {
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
  var I = null, w = null;
  function ee(e, t, l) {
    return e === l ? !0 : e === t ? (I = e, !0) : !1;
  }
  function te(e, t, l) {
    return e === l ? (w = e, !1) : e === t ? (w !== null && (I = e), !0) : !1;
  }
  function ve(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function he(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var u = t; u; u = l(u)) n++;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var K = Object.assign, ie = Symbol.for("react.element"), Be = Symbol.for("react.transitional.element"), H = Symbol.for("react.portal"), U = Symbol.for("react.fragment"), Z = Symbol.for("react.strict_mode"), re = Symbol.for("react.profiler"), Oe = Symbol.for("react.consumer"), Se = Symbol.for("react.context"), L = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), ne = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), Qe = Symbol.for("react.activity"), nt = Symbol.for("react.legacy_hidden"), ol = Symbol.for("react.memo_cache_sentinel"), E = Symbol.for("react.view_transition"), q = Symbol.for("react.recoverable"), le = Symbol.iterator;
  function ae(e) {
    return e === null || typeof e != "object" ? null : (e = le && e[le] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ge = Symbol.for("react.client.reference");
  function Te(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ge ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case U:
        return "Fragment";
      case re:
        return "Profiler";
      case Z:
        return "StrictMode";
      case Q:
        return "Suspense";
      case J:
        return "SuspenseList";
      case Qe:
        return "Activity";
      case E:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case H:
          return "Portal";
        case Se:
          return e.displayName || "Context";
        case Oe:
          return (e._context.displayName || "Context") + ".Consumer";
        case L:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ne:
          return t = e.displayName || null, t !== null ? t : Te(e.type) || "Memo";
        case F:
          t = e._payload, e = e._init;
          try {
            return Te(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ae = Array.isArray, W = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, se = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Zt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, $a = [], Xl = -1;
  function Kt(e) {
    return { current: e };
  }
  function et(e) {
    0 > Xl || (e.current = $a[Xl], $a[Xl] = null, Xl--);
  }
  function Ce(e, t) {
    Xl++, $a[Xl] = e.current, e.current = t;
  }
  var Ht = Kt(null), Ql = Kt(null), al = Kt(null), _a = Kt(null);
  function Ta(e, t) {
    switch (Ce(al, t), Ce(Ql, e), Ce(Ht, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Pm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Pm(t), e = ev(t, e);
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
    et(Ht), Ce(Ht, e);
  }
  function Al() {
    et(Ht), et(Ql), et(al);
  }
  function pt(e) {
    var t = e.memoizedState;
    t !== null && (qn._currentValue = t.memoizedState, Ce(_a, e)), t = Ht.current;
    var l = ev(t, e.type);
    t !== l && (Ce(Ql, e), Ce(Ht, l));
  }
  function Zl(e) {
    Ql.current === e && (et(Ht), et(Ql)), _a.current === e && (et(_a), qn._currentValue = Zt);
  }
  var Xu, Nc;
  function B(e) {
    if (Xu === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Xu = t && t[1] || "", Nc = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Xu + e + Nc;
  }
  var P = !1;
  function oe(e, t) {
    if (!e || P) return "";
    P = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var R = function() {
                throw Error();
              };
              if (Object.defineProperty(R.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(R, []);
                } catch (X) {
                  var _ = X;
                }
                Reflect.construct(e, [], R);
              } else {
                try {
                  R.call();
                } catch (X) {
                  _ = X;
                }
                R = !1;
                try {
                  var N = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), R = !0, new e();
                } finally {
                  R && (N !== void 0 ? Object.defineProperty(e.prototype, "props", N) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (X) {
                _ = X;
              }
              (R = e()) && typeof R.catch == "function" && R.catch(function() {
              });
            }
          } catch (X) {
            if (X && _ && typeof X.stack == "string")
              return [X.stack, _.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), c = u[0], d = u[1];
      if (c && d) {
        var y = c.split(`
`), A = d.split(`
`);
        for (n = a = 0; a < y.length && !y[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < A.length && !A[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === y.length || n === A.length)
          for (a = y.length - 1, n = A.length - 1; 1 <= a && 0 <= n && y[a] !== A[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (y[a] !== A[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || y[a] !== A[n]) {
                  var O = `
` + y[a].replace(" at new ", " at ");
                  return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), O;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      P = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? B(l) : "";
  }
  function xe(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return B(e.type);
      case 16:
        return B("Lazy");
      case 13:
        return e.child !== t && t !== null ? B("Suspense Fallback") : B("Suspense");
      case 19:
        return B("SuspenseList");
      case 0:
      case 15:
        return oe(e.type, !1);
      case 11:
        return oe(e.type.render, !1);
      case 1:
        return oe(e.type, !0);
      case 31:
        return B("Activity");
      case 30:
        return B("ViewTransition");
      default:
        return "";
    }
  }
  function rt(e) {
    try {
      var t = "", l = null;
      do
        t += xe(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var bt = Object.prototype.hasOwnProperty, Ye = i.unstable_scheduleCallback, Re = i.unstable_cancelCallback, St = i.unstable_shouldYield, Aa = i.unstable_requestPaint, ot = i.unstable_now, Vn = i.unstable_getCurrentPriorityLevel, Xn = i.unstable_ImmediatePriority, fl = i.unstable_UserBlockingPriority, Ct = i.unstable_NormalPriority, Ia = i.unstable_LowPriority, Qn = i.unstable_IdlePriority, Qu = i.log, Cc = i.unstable_setDisableYieldValue, Et = null, tt = null;
  function Kl(e) {
    if (typeof Qu == "function" && Cc(e), tt && typeof tt.setStrictMode == "function")
      try {
        tt.setStrictMode(Et, e);
      } catch {
      }
  }
  var jt = Math.clz32 ? Math.clz32 : Nh, Ah = Math.log, xh = Math.LN2;
  function Nh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ah(e) / xh | 0) | 0;
  }
  var Zu = 256, Ku = 262144, ku = 4194304;
  function xa(e) {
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
  function Ju(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = e.suspendedLanes, c = e.pingedLanes;
    e = e.warmLanes;
    var d = a & 134217727;
    return d !== 0 ? (a = d & ~u, a !== 0 ? n = xa(a) : (c &= d, c !== 0 ? n = xa(c) : l || (l = d & ~e, l !== 0 && (n = xa(l))))) : (d = a & ~u, d !== 0 ? n = xa(d) : c !== 0 ? n = xa(c) : l || (l = a & ~e, l !== 0 && (n = xa(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & u) === 0 && (u = n & -n, l = t & -t, u >= l || u === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function Zn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ao(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - jt(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function Ch(e, t) {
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
  function xo() {
    var e = ku;
    return ku <<= 1, (ku & 62914560) === 0 && (ku = 4194304), e;
  }
  function Oc(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Kn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Oh(e, t, l, a, n, u) {
    var c = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var d = e.entanglements, y = e.expirationTimes, A = e.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var O = 31 - jt(l), R = 1 << O;
      d[O] = 0, y[O] = -1;
      var _ = A[O];
      if (_ !== null)
        for (A[O] = null, O = 0; O < _.length; O++) {
          var N = _[O];
          N !== null && (N.lane &= -536870913);
        }
      l &= ~R;
    }
    a !== 0 && No(e, a, 0), u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(c & ~t));
  }
  function No(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - jt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function Co(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - jt(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function Oo(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : Mc(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function Mc(e) {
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
  function Dc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Mo() {
    var e = se.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Bv(e.type));
  }
  function Do(e, t) {
    var l = se.p;
    try {
      return se.p = e, t();
    } finally {
      se.p = l;
    }
  }
  var xl = Math.random().toString(36).slice(2), ft = "__reactFiber$" + xl, Ot = "__reactProps$" + xl, Fa = "__reactContainer$" + xl, zo = "__reactEvents$" + xl, Mh = "__reactListeners$" + xl, Dh = "__reactHandles$" + xl, Ro = "__reactResources$" + xl, kn = "__reactMarker$" + xl, $u = "__reactLoad$" + xl;
  function Iu(e) {
    delete e[ft], delete e[Ot], delete e[Mh], delete e[Dh];
  }
  function Na(e) {
    var t;
    if (t = e[ft]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Fa] || l[ft]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = gv(e); e !== null; ) {
            if (l = e[ft]) return l;
            e = gv(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Wa(e) {
    if (e = e[ft] || e[Fa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Jn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Pa(e) {
    var t = e[Ro];
    return t || (t = e[Ro] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ut(e) {
    e[kn] = !0;
  }
  function Uo(e) {
    e[$u] = void 0;
  }
  var wo = /* @__PURE__ */ new Set(), Ho = {};
  function Ca(e, t) {
    en(e, t), en(e + "Capture", t);
  }
  function en(e, t) {
    for (Ho[e] = t, e = 0; e < t.length; e++)
      wo.add(t[e]);
  }
  var zh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), jo = {}, Bo = {};
  function Rh(e) {
    return bt.call(Bo, e) ? !0 : bt.call(jo, e) ? !1 : zh.test(e) ? Bo[e] = !0 : (jo[e] = !0, !1);
  }
  var Me = !1;
  function qo() {
    var e = Me;
    return Me = !1, e;
  }
  function Fu(e, t, l) {
    if (Rh(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function Wu(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function Nl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function Bt(e) {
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
  function Lo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Uh(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(c) {
          l = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(c) {
          l = "" + c;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function zc(e) {
    if (!e._valueTracker) {
      var t = Lo(e) ? "checked" : "value";
      e._valueTracker = Uh(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Go(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = Lo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var wh = /[\n"\\]/g;
  function kt(e) {
    return e.replace(
      wh,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Rc(e, t, l, a, n, u, c, d) {
    e.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.type = c : e.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Bt(t)) : e.value !== "" + Bt(t) && (e.value = "" + Bt(t)) : c !== "submit" && c !== "reset" || e.removeAttribute("value"), t != null ? c === "number" && e.value == t ? Uc(e, Bt(e.value)) : Uc(e, Bt(t)) : l != null ? Uc(e, Bt(l)) : a != null && e.removeAttribute("value"), n == null && u != null && (e.defaultChecked = !!u), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.name = "" + Bt(d) : e.removeAttribute("name");
  }
  function Yo(e, t, l, a, n, u, c, d) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        zc(e);
        return;
      }
      l = l != null ? "" + Bt(l) : "", t = t != null ? "" + Bt(t) : l, d || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = d ? e.checked : !!a, e.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.name = c), zc(e);
  }
  function Uc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function tn(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Bt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Vo(e, t, l) {
    if (t != null && (t = "" + Bt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Bt(l) : "";
  }
  function Xo(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (Ae(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Bt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), zc(e);
  }
  function ln(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Hh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Qo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Hh.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Zo(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Me = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (Qo(e, n, a), Me = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Qo(e, u, t[u]);
  }
  function wc(e) {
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
  var jh = /* @__PURE__ */ new Map([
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
  ]), Bh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Pu(e) {
    return Bh.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function dl() {
  }
  var Hc = null;
  function jc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var an = null, nn = null;
  function Ko(e) {
    var t = Wa(e);
    if (t && (e = t.stateNode)) {
      var l = e[Ot] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Rc(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + kt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[Ot] || null;
                if (!n) throw Error(r(90));
                Rc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && Go(a);
          }
          break e;
        case "textarea":
          Vo(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && tn(e, !!l.multiple, t, !1);
      }
    }
  }
  var Bc = !1;
  function ko(e, t, l) {
    if (Bc) return e(t, l);
    Bc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Bc = !1, (an !== null || nn !== null) && (Pi(), an && (t = an, e = nn, nn = an = null, Ko(t), e)))
        for (t = 0; t < e.length; t++) Ko(e[t]);
    }
  }
  function $n(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[Ot] || null;
    if (a === null) return null;
    l = a[t];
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        r(231, t, typeof l)
      );
    return l;
  }
  var Cl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), qc = !1;
  if (Cl)
    try {
      var In = {};
      Object.defineProperty(In, "passive", {
        get: function() {
          qc = !0;
        }
      }), window.addEventListener("test", In, In), window.removeEventListener("test", In, In);
    } catch {
      qc = !1;
    }
  var kl = null, Lc = null, ei = null;
  function Jo() {
    if (ei) return ei;
    var e, t = Lc, l = t.length, a, n = "value" in kl ? kl.value : kl.textContent, u = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var c = l - e;
    for (a = 1; a <= c && t[l - a] === n[u - a]; a++) ;
    return ei = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function ti(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function li() {
    return !0;
  }
  function $o() {
    return !1;
  }
  function Tt(e) {
    function t(l, a, n, u, c) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var d in e)
        e.hasOwnProperty(d) && (l = e[d], this[d] = l ? l(u) : u[d]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? li : $o, this.isPropagationStopped = $o, this;
    }
    return K(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = li);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = li);
      },
      persist: function() {
      },
      isPersistent: li
    }), t;
  }
  var Jl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, ai = Tt(Jl), Fn = K({}, Jl, { view: 0, detail: 0 }), qh = Tt(Fn), Gc, Yc, Wn, ni = K({}, Fn, {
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
    getModifierState: Xc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Wn && (Wn && e.type === "mousemove" ? (Gc = e.screenX - Wn.screenX, Yc = e.screenY - Wn.screenY) : Yc = Gc = 0, Wn = e), Gc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Yc;
    }
  }), Io = Tt(ni), Lh = K({}, ni, { dataTransfer: 0 }), Gh = Tt(Lh), Yh = K({}, Fn, { relatedTarget: 0 }), Vc = Tt(Yh), Vh = K({}, Jl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xh = Tt(Vh), Qh = K({}, Jl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Zh = Tt(Qh), Kh = K({}, Jl, { data: 0 }), Fo = Tt(Kh), kh = {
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
  }, Jh = {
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
  }, $h = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Ih(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = $h[e]) ? !!t[e] : !1;
  }
  function Xc() {
    return Ih;
  }
  var Fh = K({}, Fn, {
    key: function(e) {
      if (e.key) {
        var t = kh[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = ti(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Jh[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Xc,
    charCode: function(e) {
      return e.type === "keypress" ? ti(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ti(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Wh = Tt(Fh), Ph = K({}, ni, {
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
  }), Wo = Tt(Ph), ey = K({}, Jl, { submitter: 0 }), ty = Tt(ey), ly = K({}, Fn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Xc
  }), ay = Tt(ly), ny = K({}, Jl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), uy = Tt(ny), iy = K({}, ni, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), cy = Tt(iy), sy = K({}, Jl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ry = Tt(sy), oy = [9, 13, 27, 32], Qc = Cl && "CompositionEvent" in window, Pn = null;
  Cl && "documentMode" in document && (Pn = document.documentMode);
  var fy = Cl && "TextEvent" in window && !Pn, Po = Cl && (!Qc || Pn && 8 < Pn && 11 >= Pn), ef = " ", tf = !1;
  function lf(e, t) {
    switch (e) {
      case "keyup":
        return oy.indexOf(t.keyCode) !== -1;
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
  function af(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var un = !1;
  function dy(e, t) {
    switch (e) {
      case "compositionend":
        return af(t);
      case "keypress":
        return t.which !== 32 ? null : (tf = !0, ef);
      case "textInput":
        return e = t.data, e === ef && tf ? null : e;
      default:
        return null;
    }
  }
  function my(e, t) {
    if (un)
      return e === "compositionend" || !Qc && lf(e, t) ? (e = Jo(), ei = Lc = kl = null, un = !1, e) : null;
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
        return Po && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var vy = {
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
  function nf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!vy[e.type] : t === "textarea";
  }
  function uf(e, t, l, a) {
    an ? nn ? nn.push(a) : nn = [a] : an = a, t = uc(t, "onChange"), 0 < t.length && (l = new ai(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var eu = null, tu = null;
  function hy(e) {
    km(e, 0);
  }
  function ui(e) {
    var t = Jn(e);
    if (Go(t)) return e;
  }
  function cf(e, t) {
    if (e === "change") return t;
  }
  var sf = !1;
  if (Cl) {
    var Zc;
    if (Cl) {
      var Kc = "oninput" in document;
      if (!Kc) {
        var rf = document.createElement("div");
        rf.setAttribute("oninput", "return;"), Kc = typeof rf.oninput == "function";
      }
      Zc = Kc;
    } else Zc = !1;
    sf = Zc && (!document.documentMode || 9 < document.documentMode);
  }
  function of() {
    eu && (eu.detachEvent("onpropertychange", ff), tu = eu = null);
  }
  function ff(e) {
    if (e.propertyName === "value" && ui(tu)) {
      var t = [];
      uf(
        t,
        tu,
        e,
        jc(e)
      ), ko(hy, t);
    }
  }
  function yy(e, t, l) {
    e === "focusin" ? (of(), eu = t, tu = l, eu.attachEvent("onpropertychange", ff)) : e === "focusout" && of();
  }
  function gy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ui(tu);
  }
  function py(e, t) {
    if (e === "click") return ui(t);
  }
  function by(e, t) {
    if (e === "input" || e === "change")
      return ui(t);
  }
  function Sy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var qt = typeof Object.is == "function" ? Object.is : Sy;
  function lu(e, t) {
    if (qt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!bt.call(t, n) || !qt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function kc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function df(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function mf(e, t) {
    var l = df(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = df(l);
    }
  }
  function vf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function hf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = kc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = kc(e.document);
    }
    return t;
  }
  function Jc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Ey = Cl && "documentMode" in document && 11 >= document.documentMode, cn = null, $c = null, au = null, Ic = !1;
  function yf(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ic || cn == null || cn !== kc(a) || (a = cn, "selectionStart" in a && Jc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), au && lu(au, a) || (au = a, a = uc($c, "onSelect"), 0 < a.length && (t = new ai(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = cn)));
  }
  function Oa(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var sn = {
    animationend: Oa("Animation", "AnimationEnd"),
    animationiteration: Oa("Animation", "AnimationIteration"),
    animationstart: Oa("Animation", "AnimationStart"),
    transitionrun: Oa("Transition", "TransitionRun"),
    transitionstart: Oa("Transition", "TransitionStart"),
    transitioncancel: Oa("Transition", "TransitionCancel"),
    transitionend: Oa("Transition", "TransitionEnd")
  }, Fc = {}, gf = {};
  Cl && (gf = document.createElement("div").style, "AnimationEvent" in window || (delete sn.animationend.animation, delete sn.animationiteration.animation, delete sn.animationstart.animation), "TransitionEvent" in window || delete sn.transitionend.transition);
  function Ma(e) {
    if (Fc[e]) return Fc[e];
    if (!sn[e]) return e;
    var t = sn[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in gf)
        return Fc[e] = t[l];
    return e;
  }
  var pf = Ma("animationend"), bf = Ma("animationiteration"), Sf = Ma("animationstart"), _y = Ma("transitionrun"), Ty = Ma("transitionstart"), Ay = Ma("transitioncancel"), Ef = Ma("transitionend"), _f = /* @__PURE__ */ new Map(), Wc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Wc.push("scrollEnd");
  function nl(e, t) {
    _f.set(e, t), Ca(t, [e]);
  }
  var xy = 0;
  function Ol(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = sl.identifierPrefix;
    var l = xy++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function Tf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = On;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function Ml(e, t) {
    return e = Tf(e), t = Tf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var ii = typeof reportError == "function" ? reportError : function(e) {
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
  }, Jt = [], rn = 0, Pc = 0;
  function ci() {
    for (var e = rn, t = Pc = rn = 0; t < e; ) {
      var l = Jt[t];
      Jt[t++] = null;
      var a = Jt[t];
      Jt[t++] = null;
      var n = Jt[t];
      Jt[t++] = null;
      var u = Jt[t];
      if (Jt[t++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      u !== 0 && Af(l, n, u);
    }
  }
  function si(e, t, l, a) {
    Jt[rn++] = e, Jt[rn++] = t, Jt[rn++] = l, Jt[rn++] = a, Pc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function es(e, t, l, a) {
    return si(e, t, l, a), ri(e);
  }
  function Da(e, t) {
    return si(e, null, null, t), ri(e);
  }
  function Af(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = e.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (n = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, n && t !== null && (n = 31 - jt(l), e = u.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), u) : null;
  }
  function ri(e) {
    if (50 < xu)
      throw xu = 0, Wi = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var on = {};
  function Ny(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Mt(e, t, l, a) {
    return new Ny(e, t, l, a);
  }
  function ts(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Dl(e, t) {
    var l = e.alternate;
    return l === null ? (l = Mt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function xf(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function oi(e, t, l, a, n, u) {
    var c = 0;
    if (a = e, typeof a == "function") ts(a) && (c = 1);
    else if (typeof a == "string")
      c = eg(
        e,
        l,
        Ht.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Qe:
          return e = Mt(31, l, t, n), e.elementType = Qe, e.lanes = u, e;
        case U:
          return za(l.children, n, u, t);
        case Z:
          c = 8, n |= 24;
          break;
        case re:
          return e = Mt(12, l, t, n | 2), e.elementType = re, e.lanes = u, e;
        case Q:
          return e = Mt(13, l, t, n), e.elementType = Q, e.lanes = u, e;
        case J:
          return e = Mt(19, l, t, n), e.elementType = J, e.lanes = u, e;
        case nt:
        case E:
          return e = n | 32, e = Mt(30, l, t, e), e.elementType = E, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Se:
                c = 10;
                break e;
              case Oe:
                c = 9;
                break e;
              case L:
                c = 11;
                break e;
              case ne:
                c = 14;
                break e;
              case F:
                c = 16, a = null;
                break e;
            }
          c = 29, l = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Mt(c, l, t, n), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function za(e, t, l, a) {
    return e = Mt(7, e, a, t), e.lanes = l, e;
  }
  function ls(e, t, l) {
    return e = Mt(6, e, null, t), e.lanes = l, e;
  }
  function Nf(e) {
    var t = Mt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function as(e, t, l) {
    return t = Mt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Cf = /* @__PURE__ */ new WeakMap();
  function $t(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Cf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: rt(t)
      }, Cf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: rt(t)
    };
  }
  var fn = [], dn = 0, fi = null, nu = 0, It = [], Ft = 0, $l = null, ml = 1, vl = "";
  function zl(e, t) {
    fn[dn++] = nu, fn[dn++] = fi, fi = e, nu = t;
  }
  function Of(e, t, l) {
    It[Ft++] = ml, It[Ft++] = vl, It[Ft++] = $l, $l = e;
    var a = ml;
    e = vl;
    var n = 32 - jt(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - jt(t) + n;
    if (30 < u) {
      var c = n - n % 5;
      u = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, ml = 1 << 32 - jt(t) + n | l << n | a, vl = u + e;
    } else
      ml = 1 << u | l << n | a, vl = e;
  }
  function di(e) {
    e.return !== null && (zl(e, 1), Of(e, 1, 0));
  }
  function ns(e) {
    for (; e === fi; )
      fi = fn[--dn], fn[dn] = null, nu = fn[--dn], fn[dn] = null;
    for (; e === $l; )
      $l = It[--Ft], It[Ft] = null, vl = It[--Ft], It[Ft] = null, ml = It[--Ft], It[Ft] = null;
  }
  function Mf(e, t) {
    It[Ft++] = ml, It[Ft++] = vl, It[Ft++] = $l, ml = t.id, vl = t.overflow, $l = e;
  }
  var it = null, Le = null, ye = !1, Il = null, Wt = !1, us = Error(r(519));
  function Fl(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw uu($t(t, e)), us;
  }
  function Df(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[ft] = e, t[Ot] = a, l) {
      case "dialog":
        be("cancel", t), be("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        be("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Cu.length; l++)
          be(Cu[l], t);
        break;
      case "source":
        be("error", t);
        break;
      case "img":
      case "image":
      case "link":
        be("error", t), be("load", t);
        break;
      case "details":
        be("toggle", t);
        break;
      case "input":
        be("invalid", t), Yo(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        be("invalid", t);
        break;
      case "textarea":
        be("invalid", t), Xo(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Fm(t.textContent, l) ? (a.popover != null && (be("beforetoggle", t), be("toggle", t)), a.onScroll != null && be("scroll", t), a.onScrollEnd != null && be("scrollend", t), a.onClick != null && (t.onclick = dl), t = !0) : t = !1, t || Fl(e, !0);
  }
  function mi(e) {
    for (it = e.return; it; )
      switch (it.tag) {
        case 5:
        case 31:
        case 13:
          Wt = !1;
          return;
        case 27:
        case 3:
          Wt = !0;
          return;
        default:
          it = it.return;
      }
  }
  function mn(e) {
    if (e !== it) return !1;
    if (!ye) return mi(e), ye = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Hr(e.type, e.memoizedProps)), l = !l), l && Le && Fl(e), mi(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = yv(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = yv(e);
    } else
      t === 27 ? (t = Le, ma(e.type) ? (e = Qr, Qr = null, Le = e) : Le = t) : Le = it ? el(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ra() {
    Le = it = null, ye = !1;
  }
  function is() {
    var e = Il;
    return e !== null && (Rt === null ? Rt = e : Rt.push.apply(
      Rt,
      e
    ), Il = null), e;
  }
  function uu(e) {
    Il === null ? Il = [e] : Il.push(e);
  }
  var cs = Kt(null), Ua = null, Rl = null;
  function Wl(e, t, l) {
    Ce(cs, t._currentValue), t._currentValue = l;
  }
  function Ul(e) {
    e._currentValue = cs.current, et(cs);
  }
  function vi(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function ss(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var d = u;
          u = n;
          for (var y = 0; y < t.length; y++)
            if (d.context === t[y]) {
              u.lanes |= l, d = u.alternate, d !== null && (d.lanes |= l), vi(
                u.return,
                l,
                e
              ), a || (c = null);
              break e;
            }
          u = d.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(r(341));
        c.lanes |= l, u = c.alternate, u !== null && (u.lanes |= l), vi(c, l, e), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, c = n.alternate, c !== null && (c.lanes |= l), vi(
          n.return,
          l,
          e
        ), c = n.child, c = c !== null ? c.sibling : null) : c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === e) {
            c = null;
            break;
          }
          if (n = c.sibling, n !== null) {
            n.return = c.return, c = n;
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function wa(e, t, l, a) {
    e = null;
    for (var n = t, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(r(387));
        if (c = c.memoizedProps, c !== null) {
          var d = n.type;
          qt(n.pendingProps.value, c.value) || (e !== null ? e.push(d) : e = [d]);
        }
      } else if (n === _a.current) {
        if (c = n.alternate, c === null) throw Error(r(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(qn) : e = [qn]);
      }
      n = n.return;
    }
    return e !== null && ss(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function hi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!qt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ha(e) {
    Ua = e, Rl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function dt(e) {
    return zf(Ua, e);
  }
  function yi(e, t) {
    return Ua === null && Ha(e), zf(e, t);
  }
  function zf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Rl === null) {
      if (e === null) throw Error(r(308));
      Rl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Rl = Rl.next = t;
    return l;
  }
  var Cy = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, Oy = i.unstable_scheduleCallback, My = i.unstable_NormalPriority, Ie = {
    $$typeof: Se,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function rs() {
    return {
      controller: new Cy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function iu(e) {
    e.refCount--, e.refCount === 0 && Oy(My, function() {
      e.controller.abort();
    });
  }
  function Rf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var cu = null;
  function Dy(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var su = null, os = 0, ja = 0, vn = null;
  function zy(e, t) {
    if (su === null) {
      var l = su = [];
      os = 0, ja = Nr(), vn = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return os++, t.then(Uf, Uf), t;
  }
  function Uf() {
    if (--os === 0 && (cu = null, su !== null)) {
      vn !== null && (vn.status = "fulfilled");
      var e = su;
      su = null, ja = 0, vn = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Ry(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var wf = W.S;
  W.S = function(e, t) {
    if (Nm = ot(), typeof t == "object" && t !== null && typeof t.then == "function" && zy(e, t), cu !== null)
      for (var l = Rn; l !== null; )
        Rf(l, cu), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = Rn; a !== null; )
        Rf(a, l), a = a.next;
      if (ja !== 0) {
        a = cu, a === null && (a = cu = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    wf !== null && wf(e, t);
  };
  var Ba = Kt(null);
  function fs() {
    var e = Ba.current;
    return e !== null ? e : qe.pooledCache;
  }
  function gi(e, t) {
    t === null ? Ce(Ba, Ba.current) : Ce(Ba, t.pool);
  }
  function Hf() {
    var e = fs();
    return e === null ? null : { parent: Ie._currentValue, pool: e };
  }
  var hn = Error(r(460)), ds = Error(r(474)), pi = Error(r(542)), bi = { then: function() {
  } };
  function jf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Bf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(dl, dl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Lf(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(dl, dl);
        else {
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Lf(e), e;
        }
        throw La = t, hn;
    }
  }
  function qa(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (La = l, hn) : l;
    }
  }
  var La = null;
  function qf() {
    if (La === null) throw Error(r(459));
    var e = La;
    return La = null, e;
  }
  function Lf(e) {
    if (e === hn || e === pi)
      throw Error(r(483));
  }
  var yn = null, ru = 0;
  function Si(e) {
    var t = ru;
    return ru += 1, yn === null && (yn = []), Bf(yn, e, t);
  }
  function Pl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ei(e, t) {
    throw t.$$typeof === ie ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Gf(e) {
    function t(T, p) {
      if (e) {
        var x = T.deletions;
        x === null ? (T.deletions = [p], T.flags |= 16) : x.push(p);
      }
    }
    function l(T, p) {
      if (!e) return null;
      for (; p !== null; )
        t(T, p), p = p.sibling;
      return null;
    }
    function a(T) {
      for (var p = /* @__PURE__ */ new Map(); T !== null; )
        T.key === null ? p.set(T.index, T) : p.set(T.key, T), T = T.sibling;
      return p;
    }
    function n(T, p) {
      return T = Dl(T, p), T.index = 0, T.sibling = null, T;
    }
    function u(T, p, x) {
      return T.index = x, e ? (x = T.alternate, x !== null ? (x = x.index, x < p ? (T.flags |= 2, p) : x) : (T.flags |= 134217730, p)) : (T.flags |= 1048576, p);
    }
    function c(T) {
      return e && T.alternate === null && (T.flags |= 134217730), T;
    }
    function d(T, p, x, z) {
      return p === null || p.tag !== 6 ? (p = ls(x, T.mode, z), p.return = T, p) : (p = n(p, x), p.return = T, p);
    }
    function y(T, p, x, z) {
      var k = x.type;
      return k === U ? (T = O(
        T,
        p,
        x.props.children,
        z,
        x.key
      ), Pl(T, x), T) : p !== null && (p.elementType === k || typeof k == "object" && k !== null && k.$$typeof === F && qa(k) === p.type) ? (p = n(p, x.props), Pl(p, x), p.return = T, p) : (p = oi(
        x.type,
        x.key,
        x.props,
        null,
        T.mode,
        z
      ), Pl(p, x), p.return = T, p);
    }
    function A(T, p, x, z) {
      return p === null || p.tag !== 4 || p.stateNode.containerInfo !== x.containerInfo || p.stateNode.implementation !== x.implementation ? (p = as(x, T.mode, z), p.return = T, p) : (p = n(p, x.children || []), p.return = T, p);
    }
    function O(T, p, x, z, k) {
      return p === null || p.tag !== 7 ? (p = za(
        x,
        T.mode,
        z,
        k
      ), p.return = T, p) : (p = n(p, x), p.return = T, p);
    }
    function R(T, p, x) {
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return p = ls(
          "" + p,
          T.mode,
          x
        ), p.return = T, p;
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case Be:
            return x = oi(
              p.type,
              p.key,
              p.props,
              null,
              T.mode,
              x
            ), Pl(x, p), x.return = T, x;
          case H:
            return p = as(
              p,
              T.mode,
              x
            ), p.return = T, p;
          case F:
            return p = qa(p), R(T, p, x);
        }
        if (Ae(p) || ae(p))
          return p = za(
            p,
            T.mode,
            x,
            null
          ), p.return = T, p;
        if (typeof p.then == "function")
          return R(T, Si(p), x);
        if (p.$$typeof === Se)
          return R(
            T,
            yi(T, p),
            x
          );
        Ei(T, p);
      }
      return null;
    }
    function _(T, p, x, z) {
      var k = p !== null ? p.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return k !== null ? null : d(T, p, "" + x, z);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Be:
            return x.key === k ? y(T, p, x, z) : null;
          case H:
            return x.key === k ? A(T, p, x, z) : null;
          case F:
            return x = qa(x), _(T, p, x, z);
        }
        if (Ae(x) || ae(x))
          return k !== null ? null : O(T, p, x, z, null);
        if (typeof x.then == "function")
          return _(
            T,
            p,
            Si(x),
            z
          );
        if (x.$$typeof === Se)
          return _(
            T,
            p,
            yi(T, x),
            z
          );
        Ei(T, x);
      }
      return null;
    }
    function N(T, p, x, z, k) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return T = T.get(x) || null, d(p, T, "" + z, k);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Be:
            return T = T.get(
              z.key === null ? x : z.key
            ) || null, y(p, T, z, k);
          case H:
            return T = T.get(
              z.key === null ? x : z.key
            ) || null, A(p, T, z, k);
          case F:
            return z = qa(z), N(
              T,
              p,
              x,
              z,
              k
            );
        }
        if (Ae(z) || ae(z))
          return T = T.get(x) || null, O(p, T, z, k, null);
        if (typeof z.then == "function")
          return N(
            T,
            p,
            x,
            Si(z),
            k
          );
        if (z.$$typeof === Se)
          return N(
            T,
            p,
            x,
            yi(p, z),
            k
          );
        Ei(p, z);
      }
      return null;
    }
    function X(T, p, x, z) {
      for (var k = null, _e = null, ue = p, ce = p = 0, Pe = null; ue !== null && ce < x.length; ce++) {
        ue.index > ce ? (Pe = ue, ue = null) : Pe = ue.sibling;
        var Ne = _(
          T,
          ue,
          x[ce],
          z
        );
        if (Ne === null) {
          ue === null && (ue = Pe);
          break;
        }
        e && ue && Ne.alternate === null && t(T, ue), p = u(Ne, p, ce), _e === null ? k = Ne : _e.sibling = Ne, _e = Ne, ue = Pe;
      }
      if (ce === x.length)
        return l(T, ue), ye && zl(T, ce), k;
      if (ue === null) {
        for (; ce < x.length; ce++)
          ue = R(T, x[ce], z), ue !== null && (p = u(
            ue,
            p,
            ce
          ), _e === null ? k = ue : _e.sibling = ue, _e = ue);
        return ye && zl(T, ce), k;
      }
      for (ue = a(ue); ce < x.length; ce++)
        Pe = N(
          ue,
          T,
          ce,
          x[ce],
          z
        ), Pe !== null && (e && (Ne = Pe.alternate, Ne !== null && ue.delete(Ne.key === null ? ce : Ne.key)), p = u(
          Pe,
          p,
          ce
        ), _e === null ? k = Pe : _e.sibling = Pe, _e = Pe);
      return e && ue.forEach(function(pa) {
        return t(T, pa);
      }), ye && zl(T, ce), k;
    }
    function $(T, p, x, z) {
      if (x == null) throw Error(r(151));
      for (var k = null, _e = null, ue = p, ce = p = 0, Pe = null, Ne = x.next(); ue !== null && !Ne.done; ce++, Ne = x.next()) {
        ue.index > ce ? (Pe = ue, ue = null) : Pe = ue.sibling;
        var pa = _(T, ue, Ne.value, z);
        if (pa === null) {
          ue === null && (ue = Pe);
          break;
        }
        e && ue && pa.alternate === null && t(T, ue), p = u(pa, p, ce), _e === null ? k = pa : _e.sibling = pa, _e = pa, ue = Pe;
      }
      if (Ne.done)
        return l(T, ue), ye && zl(T, ce), k;
      if (ue === null) {
        for (; !Ne.done; ce++, Ne = x.next())
          Ne = R(T, Ne.value, z), Ne !== null && (p = u(Ne, p, ce), _e === null ? k = Ne : _e.sibling = Ne, _e = Ne);
        return ye && zl(T, ce), k;
      }
      for (ue = a(ue); !Ne.done; ce++, Ne = x.next())
        Ne = N(ue, T, ce, Ne.value, z), Ne !== null && (e && (Pe = Ne.alternate, Pe !== null && ue.delete(
          Pe.key === null ? ce : Pe.key
        )), p = u(Ne, p, ce), _e === null ? k = Ne : _e.sibling = Ne, _e = Ne);
      return e && ue.forEach(function(dg) {
        return t(T, dg);
      }), ye && zl(T, ce), k;
    }
    function me(T, p, x, z) {
      if (typeof x == "object" && x !== null && x.type === U && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Be:
            e: {
              for (var k = x.key; p !== null; ) {
                if (p.key === k) {
                  if (k = x.type, k === U) {
                    if (p.tag === 7) {
                      l(
                        T,
                        p.sibling
                      ), z = n(
                        p,
                        x.props.children
                      ), Pl(z, x), z.return = T, T = z;
                      break e;
                    }
                  } else if (p.elementType === k || typeof k == "object" && k !== null && k.$$typeof === F && qa(k) === p.type) {
                    l(
                      T,
                      p.sibling
                    ), z = n(p, x.props), Pl(z, x), z.return = T, T = z;
                    break e;
                  }
                  l(T, p);
                  break;
                } else t(T, p);
                p = p.sibling;
              }
              x.type === U ? (z = za(
                x.props.children,
                T.mode,
                z,
                x.key
              ), Pl(z, x), z.return = T, T = z) : (z = oi(
                x.type,
                x.key,
                x.props,
                null,
                T.mode,
                z
              ), Pl(z, x), z.return = T, T = z);
            }
            return c(T);
          case H:
            e: {
              for (k = x.key; p !== null; ) {
                if (p.key === k)
                  if (p.tag === 4 && p.stateNode.containerInfo === x.containerInfo && p.stateNode.implementation === x.implementation) {
                    l(
                      T,
                      p.sibling
                    ), z = n(p, x.children || []), z.return = T, T = z;
                    break e;
                  } else {
                    l(T, p);
                    break;
                  }
                else t(T, p);
                p = p.sibling;
              }
              z = as(x, T.mode, z), z.return = T, T = z;
            }
            return c(T);
          case F:
            return x = qa(x), me(
              T,
              p,
              x,
              z
            );
        }
        if (Ae(x))
          return X(
            T,
            p,
            x,
            z
          );
        if (ae(x)) {
          if (k = ae(x), typeof k != "function") throw Error(r(150));
          return x = k.call(x), $(
            T,
            p,
            x,
            z
          );
        }
        if (typeof x.then == "function")
          return me(
            T,
            p,
            Si(x),
            z
          );
        if (x.$$typeof === Se)
          return me(
            T,
            p,
            yi(T, x),
            z
          );
        Ei(T, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, p !== null && p.tag === 6 ? (l(T, p.sibling), z = n(p, x), z.return = T, T = z) : (l(T, p), z = ls(x, T.mode, z), z.return = T, T = z), c(T)) : l(T, p);
    }
    return function(T, p, x, z) {
      try {
        ru = 0;
        var k = me(
          T,
          p,
          x,
          z
        );
        return yn = null, k;
      } catch (ue) {
        if (ue === hn || ue === pi) throw ue;
        var _e = Mt(29, ue, null, T.mode);
        return _e.lanes = z, _e.return = T, _e;
      } finally {
      }
    };
  }
  var Ga = Gf(!0), Yf = Gf(!1), ea = !1;
  function ms(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function vs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ta(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function la(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (De & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = ri(e), Af(e, null, l), t;
    }
    return si(e, a, t, l), ri(e);
  }
  function ou(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Co(e, l);
    }
  }
  function hs(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = c : u = u.next = c, l = l.next;
        } while (l !== null);
        u === null ? n = u = t : u = u.next = t;
      } else n = u = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var ys = !1;
  function fu() {
    if (ys) {
      var e = vn;
      if (e !== null) throw e;
    }
  }
  function du(e, t, l, a) {
    ys = !1;
    var n = e.updateQueue;
    ea = !1;
    var u = n.firstBaseUpdate, c = n.lastBaseUpdate, d = n.shared.pending;
    if (d !== null) {
      n.shared.pending = null;
      var y = d, A = y.next;
      y.next = null, c === null ? u = A : c.next = A, c = y;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, d = O.lastBaseUpdate, d !== c && (d === null ? O.firstBaseUpdate = A : d.next = A, O.lastBaseUpdate = y));
    }
    if (u !== null) {
      var R = n.baseState;
      c = 0, O = A = y = null, d = u;
      do {
        var _ = d.lane & -536870913, N = _ !== d.lane;
        if (N ? (Ee & _) === _ : (a & _) === _) {
          _ !== 0 && _ === ja && (ys = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: null,
            next: null
          });
          e: {
            var X = e, $ = d;
            _ = t;
            var me = l;
            switch ($.tag) {
              case 1:
                if (X = $.payload, typeof X == "function") {
                  R = X.call(me, R, _);
                  break e;
                }
                R = X;
                break e;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = $.payload, _ = typeof X == "function" ? X.call(me, R, _) : X, _ == null) break e;
                R = K({}, R, _);
                break e;
              case 2:
                ea = !0;
            }
          }
          _ = d.callback, _ !== null && (e.flags |= 64, N && (e.flags |= 8192), N = n.callbacks, N === null ? n.callbacks = [_] : N.push(_));
        } else
          N = {
            lane: _,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          }, O === null ? (A = O = N, y = R) : O = O.next = N, c |= _;
        if (d = d.next, d === null) {
          if (d = n.shared.pending, d === null)
            break;
          N = d, d = N.next, N.next = null, n.lastBaseUpdate = N, n.shared.pending = null;
        }
      } while (!0);
      O === null && (y = R), n.baseState = y, n.firstBaseUpdate = A, n.lastBaseUpdate = O, u === null && (n.shared.lanes = 0), ra |= c, e.lanes = c, e.memoizedState = R;
    }
  }
  function Vf(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Xf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Vf(l[e], t);
  }
  var aa = Kt(null), _i = Kt(0);
  function Qf(e, t) {
    e = ql, Ce(_i, e), Ce(aa, t), ql = e | t.baseLanes;
  }
  function gs() {
    Ce(_i, ql), Ce(aa, aa.current);
  }
  function ps() {
    ql = _i.current, et(aa), et(_i);
  }
  var mt = Kt(null), _t = null;
  function na(e) {
    var t = e.alternate;
    Ce(vt, vt.current & 1), Ce(mt, e), _t === null && (t === null || aa.current !== null || t.memoizedState !== null) && (_t = e);
  }
  function bs(e) {
    Ce(vt, vt.current), Ce(mt, e), _t === null && (_t = e);
  }
  function Zf(e) {
    e.tag === 22 ? (Ce(vt, vt.current), Ce(mt, e), _t === null && (_t = e)) : ua();
  }
  function ua() {
    Ce(vt, vt.current), Ce(mt, mt.current);
  }
  function Lt(e) {
    et(mt), _t === e && (_t = null), et(vt);
  }
  var vt = Kt(0);
  function mu(e, t) {
    Ce(mt, mt.current), Ce(vt, t);
  }
  function Ss(e) {
    et(vt), et(mt), _t === e && (_t = null);
  }
  function Ti(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Vr(l) || Xr(l)))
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
  var wl = 0, de = null, je = null, Fe = null, Ai = !1, gn = !1, Ya = !1, xi = 0, vu = 0, pn = null, Uy = 0;
  function Ze() {
    throw Error(r(321));
  }
  function Es(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!qt(e[l], t[l])) return !1;
    return !0;
  }
  function _s(e, t, l, a, n, u) {
    return wl = u, de = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, W.H = e === null || e.memoizedState === null ? Od : Md, Ya = !1, u = l(a, n), Ya = !1, gn && (u = kf(
      t,
      l,
      a,
      n
    )), Kf(e), u;
  }
  function Kf(e) {
    W.H = Ri;
    var t = je !== null && je.next !== null;
    if (wl = 0, Fe = je = de = null, Ai = !1, vu = 0, pn = null, t) throw Error(r(300));
    e === null || We || (e = e.dependencies, e !== null && hi(e) && (We = !0));
  }
  function kf(e, t, l, a) {
    de = e;
    var n = 0;
    do {
      if (gn && (pn = null), vu = 0, gn = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Fe = je = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      W.H = Yy, u = t(l, a);
    } while (gn);
    return u;
  }
  function wy() {
    var e = W.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? hu(t) : t, e = e.useState()[0], (je !== null ? je.memoizedState : null) !== e && (de.flags |= 1024), t;
  }
  function Ts() {
    var e = xi !== 0;
    return xi = 0, e;
  }
  function As(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function xs(e) {
    if (Ai) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ai = !1;
    }
    wl = 0, Fe = je = de = null, gn = !1, vu = xi = 0, pn = null;
  }
  function At() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Fe === null ? de.memoizedState = Fe = e : Fe = Fe.next = e, Fe;
  }
  function Je() {
    if (je === null) {
      var e = de.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = je.next;
    var t = Fe === null ? de.memoizedState : Fe.next;
    if (t !== null)
      Fe = t, je = e;
    else {
      if (e === null)
        throw de.alternate === null ? Error(r(467)) : Error(r(310));
      je = e, e = {
        memoizedState: je.memoizedState,
        baseState: je.baseState,
        baseQueue: je.baseQueue,
        queue: je.queue,
        next: null
      }, Fe === null ? de.memoizedState = Fe = e : Fe = Fe.next = e;
    }
    return Fe;
  }
  function Ni() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function hu(e) {
    var t = vu;
    return vu += 1, pn === null && (pn = []), e = Bf(pn, e, t), t = de, (Fe === null ? t.memoizedState : Fe.next) === null && (t = t.alternate, W.H = t === null || t.memoizedState === null ? Od : Md), e;
  }
  function Ci(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return hu(e);
      if (e.$$typeof === q) return;
      if (e.$$typeof === Se) return dt(e);
    }
    throw Error(r(438, String(e)));
  }
  function Ns(e) {
    var t = null, l = de.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = de.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Ni(), de.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = ol;
    return t.index++, l;
  }
  function Hl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Oi(e) {
    var t = Je();
    return Cs(t, je, e);
  }
  function Cs(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = u.next, u.next = c;
      }
      t.baseQueue = n = u, a.pending = null;
    }
    if (u = e.baseState, n === null) e.memoizedState = u;
    else {
      t = n.next;
      var d = c = null, y = null, A = t, O = !1;
      do {
        var R = A.lane & -536870913;
        if (R !== A.lane ? (Ee & R) === R : (wl & R) === R) {
          var _ = A.revertLane;
          if (_ === 0)
            y !== null && (y = y.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }), R === ja && (O = !0);
          else if ((wl & _) === _) {
            A = A.next, _ === ja && (O = !0);
            continue;
          } else
            R = {
              lane: 0,
              revertLane: A.revertLane,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }, y === null ? (d = y = R, c = u) : y = y.next = R, de.lanes |= _, ra |= _;
          R = A.action, Ya && l(u, R), u = A.hasEagerState ? A.eagerState : l(u, R);
        } else
          _ = {
            lane: R,
            revertLane: A.revertLane,
            gesture: A.gesture,
            action: A.action,
            hasEagerState: A.hasEagerState,
            eagerState: A.eagerState,
            next: null
          }, y === null ? (d = y = _, c = u) : y = y.next = _, de.lanes |= R, ra |= R;
        A = A.next;
      } while (A !== null && A !== t);
      if (y === null ? c = u : y.next = d, !qt(u, e.memoizedState) && (We = !0, O && (l = vn, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = c, e.baseQueue = y, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Os(e) {
    var t = Je(), l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, u = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = n = n.next;
      do
        u = e(u, c.action), c = c.next;
      while (c !== n);
      qt(u, t.memoizedState) || (We = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Jf(e, t, l) {
    var a = de, n = Je(), u = ye;
    if (u) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var c = !qt(
      (je || n).memoizedState,
      l
    );
    if (c && (n.memoizedState = l, We = !0), n = n.queue, zs(Ff.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || c || Fe !== null && (Fe.memoizedState.tag & 1) !== 0, bn(
      e ? 9 : 8,
      { destroy: void 0 },
      If.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, qe === null) throw Error(r(349));
      u || (wl & 127) !== 0 || $f(a, t, l);
    }
    return l;
  }
  function $f(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = de.updateQueue, t === null ? (t = Ni(), de.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function If(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Wf(t) && Pf(e);
  }
  function Ff(e, t, l) {
    return l(function() {
      Wf(t) && Pf(e);
    });
  }
  function Wf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !qt(e, l);
    } catch {
      return !0;
    }
  }
  function Pf(e) {
    var t = Da(e, 2);
    t !== null && Ut(t, e, 2);
  }
  function Ms(e) {
    var t = At();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Ya) {
        Kl(!0);
        try {
          l();
        } finally {
          Kl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Hl,
      lastRenderedState: e
    }, t;
  }
  function ed(e, t, l, a) {
    return e.baseState = l, Cs(
      e,
      je,
      typeof a == "function" ? a : Hl
    );
  }
  function Hy(e, t, l, a, n) {
    if (zi(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      W.T !== null ? l(!0) : u.isTransition = !1, a(u), l = t.pending, l === null ? (u.next = t.pending = u, td(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function td(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var u = W.T, c = {};
      c.types = u !== null ? u.types : null, W.T = c;
      try {
        var d = l(n, a), y = W.S;
        y !== null && y(c, d), ld(e, t, d);
      } catch (A) {
        Ds(e, t, A);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), W.T = u;
      }
    } else
      try {
        u = l(n, a), ld(e, t, u);
      } catch (A) {
        Ds(e, t, A);
      }
  }
  function ld(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        ad(e, t, a);
      },
      function(a) {
        return Ds(e, t, a);
      }
    ) : ad(e, t, l);
  }
  function ad(e, t, l) {
    t.status = "fulfilled", t.value = l, nd(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, td(e, l)));
  }
  function Ds(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, nd(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function nd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ud(e, t) {
    return t;
  }
  function id(e, t) {
    if (ye) {
      var l = qe.formState;
      if (l !== null) {
        e: {
          var a = de;
          if (ye) {
            if (Le) {
              t: {
                for (var n = Le, u = Wt; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (n = el(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Le = el(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            Fl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = At(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ud,
      lastRenderedState: t
    }, l.queue = a, l = xd.bind(
      null,
      de,
      a
    ), a.dispatch = l, a = Ms(!1), u = js.bind(
      null,
      de,
      !1,
      a.queue
    ), a = At(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = Hy.bind(
      null,
      de,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function cd(e) {
    var t = Je();
    return sd(t, je, e);
  }
  function sd(e, t, l) {
    if (t = Cs(
      e,
      t,
      ud
    )[0], e = Oi(Hl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = hu(t);
      } catch (c) {
        throw c === hn ? pi : c;
      }
    else a = t;
    t = Je();
    var n = t.queue, u = n.dispatch;
    return l !== t.memoizedState && (de.flags |= 2048, bn(
      9,
      { destroy: void 0 },
      jy.bind(null, n, l),
      null
    )), [a, u, e];
  }
  function jy(e, t) {
    e.action = t;
  }
  function rd(e) {
    var t = Je(), l = je;
    if (l !== null)
      return sd(t, l, e);
    Je(), t = t.memoizedState, l = Je();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function bn(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = de.updateQueue, t === null && (t = Ni(), de.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function od() {
    return Je().memoizedState;
  }
  function Mi(e, t, l, a) {
    var n = At();
    de.flags |= e, n.memoizedState = bn(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Di(e, t, l, a) {
    var n = Je();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    je !== null && a !== null && Es(a, je.memoizedState.deps) ? n.memoizedState = bn(t, u, l, a) : (de.flags |= e, n.memoizedState = bn(
      1 | t,
      u,
      l,
      a
    ));
  }
  function fd(e, t) {
    Mi(8390656, 8, e, t);
  }
  function zs(e, t) {
    Di(2048, 8, e, t);
  }
  function By(e) {
    de.flags |= 4;
    var t = de.updateQueue;
    if (t === null)
      t = Ni(), de.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function dd(e) {
    var t = Je().memoizedState;
    return By({ ref: t, nextImpl: e }), function() {
      if ((De & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function md(e, t) {
    return Di(4, 2, e, t);
  }
  function vd(e, t) {
    return Di(4, 4, e, t);
  }
  function hd(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function yd(e, t, l) {
    l = l != null ? l.concat([e]) : null, Di(4, 4, hd.bind(null, t, e), l);
  }
  function Rs() {
  }
  function gd(e, t) {
    var l = Je();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && Es(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function pd(e, t) {
    var l = Je();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && Es(t, a[1]))
      return a[0];
    if (a = e(), Ya) {
      Kl(!0);
      try {
        e();
      } finally {
        Kl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Us(e, t, l) {
    return l === void 0 || (wl & 1073741824) !== 0 && (Ee & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Om(), de.lanes |= e, ra |= e, l);
  }
  function bd(e, t, l, a) {
    return qt(l, t) ? l : aa.current !== null ? (e = Us(e, l, a), qt(e, t) || (We = !0), e) : (wl & 106) === 0 || (wl & 1073741824) !== 0 && (Ee & 261930) === 0 ? (We = !0, e.memoizedState = l) : (e = Om(), de.lanes |= e, ra |= e, t);
  }
  function Sd(e, t, l, a, n) {
    var u = se.p;
    se.p = u !== 0 && 8 > u ? u : 8;
    var c = W.T, d = {};
    d.types = c !== null ? c.types : null, W.T = d, js(e, !1, t, l);
    try {
      var y = n(), A = W.S;
      if (A !== null && A(d, y), y !== null && typeof y == "object" && typeof y.then == "function") {
        var O = Ry(
          y,
          a
        );
        yu(
          e,
          t,
          O,
          Xt(e)
        );
      } else
        yu(
          e,
          t,
          a,
          Xt(e)
        );
    } catch (R) {
      yu(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: R },
        Xt()
      );
    } finally {
      se.p = u, c !== null && d.types !== null && (c.types = d.types), W.T = c;
    }
  }
  function qy() {
  }
  function ws(e, t, l, a) {
    if (e.tag !== 5) throw Error(r(476));
    var n = Ed(e).queue;
    Sd(
      e,
      n,
      t,
      Zt,
      l === null ? qy : function() {
        return _d(e), l(a);
      }
    );
  }
  function Ed(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Zt,
      baseState: Zt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Hl,
        lastRenderedState: Zt
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Hl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function _d(e) {
    var t = Ed(e);
    t.next === null && (t = e.alternate.memoizedState), yu(
      e,
      t.next.queue,
      {},
      Xt()
    );
  }
  function Hs() {
    return dt(qn);
  }
  function Td() {
    return Je().memoizedState;
  }
  function Ad() {
    return Je().memoizedState;
  }
  function Ly(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Xt();
          e = ta(l);
          var a = la(t, e, l);
          a !== null && (Ut(a, t, l), ou(a, t, l)), t = { cache: rs() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Gy(e, t, l) {
    var a = Xt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zi(e) ? Nd(t, l) : (l = es(e, t, l, a), l !== null && (Ut(l, e, a), Cd(l, t, a)));
  }
  function xd(e, t, l) {
    var a = Xt();
    yu(e, t, l, a);
  }
  function yu(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (zi(e)) Nd(t, n);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var c = t.lastRenderedState, d = u(c, l);
          if (n.hasEagerState = !0, n.eagerState = d, qt(d, c))
            return si(e, t, n, 0), qe === null && ci(), !1;
        } catch {
        } finally {
        }
      if (l = es(e, t, n, a), l !== null)
        return Ut(l, e, a), Cd(l, t, a), !0;
    }
    return !1;
  }
  function js(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: Nr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zi(e)) {
      if (t) throw Error(r(479));
    } else
      t = es(
        e,
        l,
        a,
        2
      ), t !== null && Ut(t, e, 2);
  }
  function zi(e) {
    var t = e.alternate;
    return e === de || t !== null && t === de;
  }
  function Nd(e, t) {
    gn = Ai = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Cd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Co(e, l);
    }
  }
  var Ri = {
    readContext: dt,
    use: Ci,
    useCallback: Ze,
    useContext: Ze,
    useEffect: Ze,
    useImperativeHandle: Ze,
    useLayoutEffect: Ze,
    useInsertionEffect: Ze,
    useMemo: Ze,
    useReducer: Ze,
    useRef: Ze,
    useState: Ze,
    useDebugValue: Ze,
    useDeferredValue: Ze,
    useTransition: Ze,
    useSyncExternalStore: Ze,
    useId: Ze,
    useHostTransitionStatus: Ze,
    useFormState: Ze,
    useActionState: Ze,
    useOptimistic: Ze,
    useMemoCache: Ze,
    useCacheRefresh: Ze,
    useEffectEvent: Ze
  }, Od = {
    readContext: dt,
    use: Ci,
    useCallback: function(e, t) {
      return At().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: dt,
    useEffect: fd,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Mi(
        4194308,
        4,
        hd.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Mi(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Mi(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = At();
      t = t === void 0 ? null : t;
      var a = e();
      if (Ya) {
        Kl(!0);
        try {
          e();
        } finally {
          Kl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = At();
      if (l !== void 0) {
        var n = l(t);
        if (Ya) {
          Kl(!0);
          try {
            l(t);
          } finally {
            Kl(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = Gy.bind(
        null,
        de,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = At();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Ms(e);
      var t = e.queue, l = xd.bind(null, de, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Rs,
    useDeferredValue: function(e, t) {
      var l = At();
      return Us(l, e, t);
    },
    useTransition: function() {
      var e = Ms(!1);
      return e = Sd.bind(
        null,
        de,
        e.queue,
        !0,
        !1
      ), At().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = de, n = At();
      if (ye) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = t(), qe === null)
          throw Error(r(349));
        (Ee & 127) !== 0 || $f(a, t, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return n.queue = u, fd(Ff.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, bn(
        9,
        { destroy: void 0 },
        If.bind(
          null,
          a,
          u,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = At(), t = qe.identifierPrefix;
      if (ye) {
        var l = vl, a = ml;
        l = (a & ~(1 << 32 - jt(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = xi++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = Uy++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Hs,
    useFormState: id,
    useActionState: id,
    useOptimistic: function(e) {
      var t = At();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = js.bind(
        null,
        de,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: Ns,
    useCacheRefresh: function() {
      return At().memoizedState = Ly.bind(
        null,
        de
      );
    },
    useEffectEvent: function(e) {
      var t = At(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((De & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Md = {
    readContext: dt,
    use: Ci,
    useCallback: gd,
    useContext: dt,
    useEffect: zs,
    useImperativeHandle: yd,
    useInsertionEffect: md,
    useLayoutEffect: vd,
    useMemo: pd,
    useReducer: Oi,
    useRef: od,
    useState: function() {
      return Oi(Hl);
    },
    useDebugValue: Rs,
    useDeferredValue: function(e, t) {
      var l = Je();
      return bd(
        l,
        je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Oi(Hl)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : hu(e),
        t
      ];
    },
    useSyncExternalStore: Jf,
    useId: Td,
    useHostTransitionStatus: Hs,
    useFormState: cd,
    useActionState: cd,
    useOptimistic: function(e, t) {
      var l = Je();
      return ed(l, je, e, t);
    },
    useMemoCache: Ns,
    useCacheRefresh: Ad,
    useEffectEvent: dd
  }, Yy = {
    readContext: dt,
    use: Ci,
    useCallback: gd,
    useContext: dt,
    useEffect: zs,
    useImperativeHandle: yd,
    useInsertionEffect: md,
    useLayoutEffect: vd,
    useMemo: pd,
    useReducer: Os,
    useRef: od,
    useState: function() {
      return Os(Hl);
    },
    useDebugValue: Rs,
    useDeferredValue: function(e, t) {
      var l = Je();
      return je === null ? Us(l, e, t) : bd(
        l,
        je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Os(Hl)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : hu(e),
        t
      ];
    },
    useSyncExternalStore: Jf,
    useId: Td,
    useHostTransitionStatus: Hs,
    useFormState: rd,
    useActionState: rd,
    useOptimistic: function(e, t) {
      var l = Je();
      return je !== null ? ed(l, je, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Ns,
    useCacheRefresh: Ad,
    useEffectEvent: dd
  };
  function Bs(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : K({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var qs = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Xt(), n = ta(a);
      n.payload = t, l != null && (n.callback = l), t = la(e, n, a), t !== null && (Ut(t, e, a), ou(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Xt(), n = ta(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = la(e, n, a), t !== null && (Ut(t, e, a), ou(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Xt(), a = ta(l);
      a.tag = 2, t != null && (a.callback = t), t = la(e, a, l), t !== null && (Ut(t, e, l), ou(t, e, l));
    }
  };
  function Dd(e, t, l, a, n, u, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, c) : t.prototype && t.prototype.isPureReactComponent ? !lu(l, a) || !lu(n, u) : !0;
  }
  function zd(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && qs.enqueueReplaceState(t, t.state, null);
  }
  function Va(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = K({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Rd(e) {
    ii(e);
  }
  function Ud(e) {
    console.error(e);
  }
  function wd(e) {
    ii(e);
  }
  function Ui(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Hd(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Ls(e, t, l) {
    return l = ta(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Ui(e, t);
    }, l;
  }
  function jd(e) {
    return e = ta(e), e.tag = 3, e;
  }
  function Bd(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      e.payload = function() {
        return n(u);
      }, e.callback = function() {
        Hd(t, l, a);
      };
    }
    var c = l.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (e.callback = function() {
      Hd(t, l, a), typeof n != "function" && (oa === null ? oa = /* @__PURE__ */ new Set([this]) : oa.add(this));
      var d = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: d !== null ? d : ""
      });
    });
  }
  function Vy(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && wa(
        t,
        l,
        n,
        !0
      ), l = mt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return _t === null ? ec() : l.alternate === null && Ke === 0 && (Ke = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === bi ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Tr(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === bi ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Tr(e, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return Tr(e, a, n), ec(), !1;
    }
    if (ye)
      return t = mt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== us && (e = Error(r(422), { cause: a }), uu($t(e, l)))) : (a !== us && (t = Error(r(423), {
        cause: a
      }), uu(
        $t(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = $t(a, l), n = Ls(
        e.stateNode,
        a,
        n
      ), hs(e, n), Ke !== 4 && (Ke = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = $t(u, l), Au === null ? Au = [u] : Au.push(u), Ke !== 4 && (Ke = 2), t === null) return !0;
    a = $t(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Ls(l.stateNode, a, e), hs(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (oa === null || !oa.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = jd(n), Bd(
              n,
              e,
              l,
              a
            ), hs(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Gs = Error(r(461)), We = !1;
  function lt(e, t, l, a) {
    t.child = e === null ? Yf(t, null, l, a) : Ga(
      t,
      e.child,
      l,
      a
    );
  }
  function qd(e, t, l, a, n) {
    l = l.render;
    var u = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var d in a)
        d !== "ref" && (c[d] = a[d]);
    } else c = a;
    return Ha(t), a = _s(
      e,
      t,
      l,
      c,
      u,
      n
    ), d = Ts(), e !== null && !We ? (As(e, t, n), jl(e, t, n)) : (ye && d && di(t), t.flags |= 1, lt(e, t, a, n), t.child);
  }
  function Ld(e, t, l, a, n) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" && !ts(u) && u.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = u, Gd(
        e,
        t,
        u,
        a,
        n
      )) : (e = oi(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Js(e, n)) {
      var c = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : lu, l(c, a) && e.ref === t.ref)
        return jl(e, t, n);
    }
    return t.flags |= 1, e = Dl(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Gd(e, t, l, a, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (lu(u, a) && e.ref === t.ref)
        if (We = !1, t.pendingProps = a = u, Js(e, n))
          (e.flags & 131072) !== 0 && (We = !0);
        else
          return t.lanes = e.lanes, jl(e, t, n);
    }
    return Ys(
      e,
      t,
      l,
      a,
      n
    );
  }
  function Yd(e, t, l, a) {
    var n = a.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, t.child = null;
        return Vd(
          e,
          t,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && gi(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? Qf(t, u) : gs(), Zf(t);
      else
        return a = t.lanes = 536870912, Vd(
          e,
          t,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (gi(t, u.cachePool), Qf(t, u), ua(), t.memoizedState = null) : (e !== null && gi(t, null), gs(), ua());
    return lt(e, t, n, l), t.child;
  }
  function gu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Vd(e, t, l, a, n) {
    var u = fs();
    return u = u === null ? null : { parent: Ie._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && gi(t, null), gs(), Zf(t), e !== null && wa(e, t, a, !0), t.childLanes = n, null;
  }
  function wi(e, t) {
    return t = Hi(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Xd(e, t, l) {
    return Ga(t, e.child, null, l), e = wi(t, t.pendingProps), e.flags |= 2, Lt(t), t.memoizedState = null, e;
  }
  function Xy(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ye) {
        if (a.mode === "hidden")
          return e = wi(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, gu(null, e);
        if (bs(t), (e = Le) ? (e = hv(
          e,
          Wt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: $l !== null ? { id: ml, overflow: vl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Nf(e), l.return = t, t.child = l, it = t, Le = null)) : e = null, e === null) throw Fl(t);
        return t.lanes = 536870912, null;
      }
      return wi(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (bs(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Xd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (We || wa(e, t, l, !1), n = (l & e.childLanes) !== 0, We || n) {
        if (aa.current === null) {
          if (a = qe, a !== null && (c = Oo(a, l), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, Da(e, c), Ut(a, e, c), Gs;
          ec();
        }
        t = Xd(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, Le = el(c.nextSibling), it = t, ye = !0, Il = null, Wt = !1, e !== null && Mf(t, e), t = wi(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Dl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Sn(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Ys(e, t, l, a, n) {
    return Ha(t), l = _s(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = Ts(), e !== null && !We ? (As(e, t, n), jl(e, t, n)) : (ye && a && di(t), t.flags |= 1, lt(e, t, l, n), t.child);
  }
  function Qd(e, t, l, a, n, u) {
    return Ha(t), t.updateQueue = null, l = kf(
      t,
      a,
      l,
      n
    ), Kf(e), a = Ts(), e !== null && !We ? (As(e, t, u), jl(e, t, u)) : (ye && a && di(t), t.flags |= 1, lt(e, t, l, u), t.child);
  }
  function Zd(e, t, l, a, n) {
    if (Ha(t), t.stateNode === null) {
      var u = on, c = l.contextType;
      typeof c == "object" && c !== null && (u = dt(c)), u = new l(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = qs, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, ms(t), c = l.contextType, u.context = typeof c == "object" && c !== null ? dt(c) : on, u.state = t.memoizedState, c = l.getDerivedStateFromProps, typeof c == "function" && (Bs(
        t,
        l,
        c,
        a
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && qs.enqueueReplaceState(u, u.state, null), du(t, a, u, n), fu(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var d = t.memoizedProps, y = Va(l, d);
      u.props = y;
      var A = u.context, O = l.contextType;
      c = on, typeof O == "object" && O !== null && (c = dt(O));
      var R = l.getDerivedStateFromProps;
      O = typeof R == "function" || typeof u.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, O || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d || A !== c) && zd(
        t,
        u,
        a,
        c
      ), ea = !1;
      var _ = t.memoizedState;
      u.state = _, du(t, a, u, n), fu(), A = t.memoizedState, d || _ !== A || ea ? (typeof R == "function" && (Bs(
        t,
        l,
        R,
        a
      ), A = t.memoizedState), (y = ea || Dd(
        t,
        l,
        y,
        a,
        _,
        A,
        c
      )) ? (O || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = A), u.props = a, u.state = A, u.context = c, a = y) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, vs(e, t), c = t.memoizedProps, O = Va(l, c), u.props = O, R = t.pendingProps, _ = u.context, A = l.contextType, y = on, typeof A == "object" && A !== null && (y = dt(A)), d = l.getDerivedStateFromProps, (A = typeof d == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== R || _ !== y) && zd(
        t,
        u,
        a,
        y
      ), ea = !1, _ = t.memoizedState, u.state = _, du(t, a, u, n), fu();
      var N = t.memoizedState;
      c !== R || _ !== N || ea || e !== null && e.dependencies !== null && hi(e.dependencies) ? (typeof d == "function" && (Bs(
        t,
        l,
        d,
        a
      ), N = t.memoizedState), (O = ea || Dd(
        t,
        l,
        O,
        a,
        _,
        N,
        y
      ) || e !== null && e.dependencies !== null && hi(e.dependencies)) ? (A || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, N, y), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        N,
        y
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = N), u.props = a, u.state = N, u.context = y, a = O) : (typeof u.componentDidUpdate != "function" || c === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Sn(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = Ga(
      t,
      e.child,
      null,
      n
    ), t.child = Ga(
      t,
      null,
      l,
      n
    )) : lt(e, t, l, n), t.memoizedState = u.state, e = t.child) : e = jl(
      e,
      t,
      n
    ), e;
  }
  function Kd(e, t, l, a) {
    return Ra(), t.flags |= 256, lt(e, t, l, a), t.child;
  }
  var Vs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Xs(e) {
    return { baseLanes: e, cachePool: Hf() };
  }
  function Qs(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Vt), e;
  }
  function kd(e, t, l) {
    var a = t.pendingProps, n = !1, u = (t.flags & 128) !== 0, c;
    if ((c = u) || (c = e !== null && e.memoizedState === null ? !1 : (vt.current & 2) !== 0), c && (n = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ye) {
        if (n ? na(t) : ua(), (e = Le) ? (e = hv(
          e,
          Wt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: $l !== null ? { id: ml, overflow: vl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Nf(e), l.return = t, t.child = l, it = t, Le = null)) : e = null, e === null) throw Fl(t);
        return Xr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (ua(), n = t.mode, u = Hi(
        { mode: "hidden", children: u },
        n
      ), a = za(
        a,
        n,
        l,
        null
      ), u.return = t, a.return = t, u.sibling = a, t.child = u, a = t.child, a.memoizedState = Xs(l), a.childLanes = Qs(
        e,
        c,
        l
      ), t.memoizedState = Vs, gu(null, a)) : (na(t), Zs(t, u));
    }
    var d = e.memoizedState;
    if (d !== null) {
      var y = d.dehydrated;
      if (y !== null)
        return Qy(
          e,
          t,
          u,
          c,
          a,
          y,
          d,
          l
        );
    }
    return n ? (ua(), n = a.fallback, u = t.mode, d = e.child, y = d.sibling, a = Dl(d, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = d.subtreeFlags & 1206910976, y !== null ? n = Dl(y, n) : (n = za(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, gu(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = Xs(l) : (u = n.cachePool, u !== null ? (d = Ie._currentValue, u = u.parent !== d ? { parent: d, pool: d } : u) : u = Hf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Qs(
      e,
      c,
      l
    ), t.memoizedState = Vs, gu(e.child, a)) : (na(t), l = e.child, e = l.sibling, l = Dl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (c = t.deletions, c === null ? (t.deletions = [e], t.flags |= 16) : c.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Zs(e, t) {
    return t = Hi(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Hi(e, t) {
    return e = Mt(22, e, null, t), e.lanes = 0, e;
  }
  function ji(e, t, l) {
    return Ga(t, e.child, null, l), e = Zs(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Qy(e, t, l, a, n, u, c, d) {
    if (l)
      return t.flags & 256 ? (na(t), t.flags &= -257, ji(
        e,
        t,
        d
      )) : t.memoizedState !== null ? (ua(), t.child = e.child, t.flags |= 128, null) : (ua(), u = n.fallback, c = t.mode, n = Hi(
        { mode: "visible", children: n.children },
        c
      ), u = za(
        u,
        c,
        d,
        null
      ), u.flags |= 2, n.return = t, u.return = t, n.sibling = u, t.child = n, Ga(t, e.child, null, d), n = t.child, n.memoizedState = Xs(d), n.childLanes = Qs(
        e,
        a,
        d
      ), t.memoizedState = Vs, gu(null, n));
    if (na(t), Xr(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var y = a.dgst;
      return a = y, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, uu({ value: n, source: null, stack: null })), ji(
        e,
        t,
        d
      );
    }
    if (We || wa(e, t, d, !1), a = (d & e.childLanes) !== 0, We || a) {
      if (aa.current !== null)
        return ji(
          e,
          t,
          d
        );
      if (a = qe, a !== null && (n = Oo(
        a,
        d
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, Da(e, n), Ut(a, e, n), Gs;
      return Vr(u) || ec(), ji(
        e,
        t,
        d
      );
    }
    return Vr(u) ? (t.flags |= 192, t.child = e.child, null) : (e = c.treeContext, Le = el(u.nextSibling), it = t, ye = !0, Il = null, Wt = !1, e !== null && Mf(t, e), t = Zs(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Jd(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), vi(e.return, t, l);
  }
  function $d(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Ti(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Bi(e, t, l, a, n, u) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = l, c.tailMode = n, c.treeForkCount = u);
  }
  function Ks(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function ks(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var c = vt.current;
    if (t.flags & 128)
      return mu(t, c), null;
    var d = (c & 2) !== 0;
    if (d ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, mu(t, c), n === "backwards" && e !== null ? (Ks(e), lt(e, t, a, l), Ks(e)) : lt(e, t, a, l), a = ye ? nu : 0, !d && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Jd(e, l, t);
        else if (e.tag === 19)
          Jd(e, l, t);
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
    switch (n) {
      case "backwards":
        l = $d(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Ks(t)), Bi(
          t,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && Ti(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Bi(
          t,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Bi(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = $d(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Bi(
          t,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return t.child;
  }
  function Id(e, t, l) {
    var a = t.pendingProps;
    return Wl(t, t.type, a.value), lt(e, t, a.children, l), t.child;
  }
  function jl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), ra |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (wa(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, l = Dl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Dl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Js(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && hi(e)));
  }
  function Zy(e, t, l) {
    switch (t.tag) {
      case 3:
        Ta(t, t.stateNode.containerInfo), Wl(t, Ie, e.memoizedState.cache), Ra();
        break;
      case 27:
      case 5:
        pt(t);
        break;
      case 4:
        Ta(t, t.stateNode.containerInfo);
        break;
      case 10:
        Wl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, bs(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return na(t), t.flags |= 128, null;
          a = wa(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? kd(e, t, l) : (na(t), e = jl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        na(t);
        break;
      case 19:
        if (t.flags & 128)
          return ks(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (wa(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return ks(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), mu(t, vt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Yd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Wl(t, Ie, e.memoizedState.cache);
    }
    return jl(e, t, l);
  }
  function Fd(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        We = !0;
      else {
        if (!Js(e, l) && (t.flags & 128) === 0)
          return We = !1, Zy(
            e,
            t,
            l
          );
        We = (e.flags & 131072) !== 0;
      }
    else
      We = !1, ye && (t.flags & 1048576) !== 0 && Of(t, nu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = qa(t.elementType), t.type = e, typeof e == "function")
            ts(e) ? (a = Va(e, a), t.tag = 1, t = Zd(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Ys(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === L) {
                t.tag = 11, t = qd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === ne) {
                t.tag = 14, t = Ld(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === Se) {
                t.tag = 10, t.type = e, t = Id(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = Te(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Ys(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = Va(
          a,
          t.pendingProps
        ), Zd(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (Ta(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          n = u.element, vs(e, t), du(t, a, null, l);
          var c = t.memoizedState;
          if (a = c.cache, Wl(t, Ie, a), a !== u.cache && ss(
            t,
            [Ie],
            l,
            !0
          ), fu(), a = c.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Kd(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = $t(
                Error(r(424)),
                t
              ), uu(n), t = Kd(
                e,
                t,
                a,
                l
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
              for (Le = el(e.firstChild), it = t, ye = !0, Il = null, Wt = !0, l = Yf(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Ra(), a === n) {
              t = jl(
                e,
                t,
                l
              );
              break e;
            }
            lt(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Sn(e, t), e === null ? (l = _v(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : ye || (t.stateNode = tv(
          t.type,
          t.pendingProps,
          al.current,
          t
        )) : t.memoizedState = _v(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return pt(t), e === null && ye && (a = t.stateNode = pv(
          t.type,
          t.pendingProps,
          al.current
        ), it = t, Wt = !0, n = Le, ma(t.type) ? (Qr = n, Le = el(a.firstChild)) : Le = n), lt(
          e,
          t,
          t.pendingProps.children,
          l
        ), Sn(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ye && ((n = a = Le) && (a = L0(
          a,
          t.type,
          t.pendingProps,
          Wt
        ), a !== null ? (t.stateNode = a, it = t, Le = el(a.firstChild), Wt = !1, n = !0) : n = !1), n || Fl(t)), pt(t), n = t.type, u = t.pendingProps, c = e !== null ? e.memoizedProps : null, a = u.children, Hr(n, u) ? a = null : c !== null && Hr(n, c) && (t.flags |= 32), t.memoizedState !== null && (n = _s(
          e,
          t,
          wy,
          null,
          null,
          l
        ), qn._currentValue = n), Sn(e, t), lt(e, t, a, l), t.child;
      case 6:
        return e === null && ye && ((e = l = Le) && (l = G0(
          l,
          t.pendingProps,
          Wt
        ), l !== null ? (t.stateNode = l, it = t, Le = null, e = !0) : e = !1), e || Fl(t)), null;
      case 13:
        return kd(e, t, l);
      case 4:
        return Ta(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ga(
          t,
          null,
          a,
          l
        ) : lt(e, t, a, l), t.child;
      case 11:
        return qd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, Sn(e, t), lt(e, t, a, l), t.child;
      case 8:
        return lt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return lt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Id(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, Ha(t), n = dt(n), a = a(n), t.flags |= 1, lt(e, t, a, l), t.child;
      case 14:
        return Ld(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Gd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return ks(e, t, l);
      case 31:
        return Xy(e, t, l);
      case 22:
        return Yd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Ha(t), a = dt(Ie), e === null ? (n = fs(), n === null && (n = qe, u = rs(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), t.memoizedState = { parent: a, cache: n }, ms(t), Wl(t, Ie, n)) : ((e.lanes & l) !== 0 && (vs(e, t), du(t, null, null, l), fu()), n = e.memoizedState, u = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Wl(t, Ie, a)) : (a = u.cache, Wl(t, Ie, a), a !== n.cache && ss(
          t,
          [Ie],
          l,
          !0
        ))), lt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ye && di(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Sn(e, t), lt(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Bl(e) {
    e.flags |= 4;
  }
  function $s(e, t, l, a, n) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = l === null ? Nv(t, a) : Nv(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Rm()) e.flags |= 8192;
        else
          throw La = bi, ds;
    } else e.flags &= -16777217;
  }
  function Wd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Cv(t))
      if (Rm()) e.flags |= 8192;
      else
        throw La = bi, ds;
  }
  function qi(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? xo() : 536870912, e.lanes |= t, xn |= t);
  }
  function pu(e, t) {
    if (!ye)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function Ge(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function Ky(e, t, l) {
    var a = t.pendingProps;
    switch (ns(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ge(t), null;
      case 1:
        return Ge(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Ul(Ie), Al(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (mn(t) ? Bl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, is())), Ge(t), null;
      case 26:
        var n = t.type, u = t.memoizedState;
        return e === null ? (Bl(t), u !== null ? (Ge(t), Wd(t, u)) : (Ge(t), $s(
          t,
          n,
          null,
          a,
          l
        ))) : u ? u !== e.memoizedState ? (Bl(t), Ge(t), Wd(t, u)) : (Ge(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Bl(t), Ge(t), $s(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (Zl(t), l = al.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Bl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          e = Ht.current, mn(t) ? Df(t) : (e = pv(n, a, l), t.stateNode = e, Bl(t));
        }
        return Ge(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Zl(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Bl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Ht.current, mn(t))
            Df(t);
          else {
            var c = Mu(
              al.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? c.createElement(n, { is: a.is }) : c.createElement(n);
                }
            }
            u[ft] = t, u[Ot] = a;
            e: for (c = t.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === t) break e;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === t)
                  break e;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            t.stateNode = u;
            e: switch (yt(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Bl(t);
          }
        }
        return Ge(t), t.subtreeFlags &= -33554433, $s(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Bl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = al.current, mn(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = it, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[ft] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Fm(e.nodeValue, l)), e || Fl(t, !0);
          } else
            e = Mu(e).createTextNode(
              a
            ), e[ft] = t, t.stateNode = e;
        }
        return Ge(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = mn(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[ft] = t;
            } else
              Ra(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), e = !1;
          } else
            l = is(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ge(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = mn(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(r(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[ft] = t;
            } else
              Ra(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), n = !1;
          } else
            n = is(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
        }
        return Lt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), qi(t, t.updateQueue), Ge(t), null);
      case 4:
        return Al(), e === null && Dr(t.stateNode.containerInfo), t.flags |= 67108864, Ge(t), null;
      case 10:
        return Ul(t.type), Ge(t), null;
      case 19:
        if (Ss(t), a = t.memoizedState, a === null) return Ge(t), null;
        if (n = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) pu(a, !1);
          else {
            if (Ke !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Ti(e), u !== null) {
                  for (t.flags |= 128, pu(a, !1), e = u.updateQueue, t.updateQueue = e, qi(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    xf(l, e), l = l.sibling;
                  return mu(
                    t,
                    vt.current & 1 | 2
                  ), ye && zl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && ot() > Ii && (t.flags |= 128, n = !0, pu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Ti(u), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, qi(t, e), pu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !ye)
                return Ge(t), null;
            } else
              2 * ot() - a.renderingStartTime > Ii && l !== 536870912 && (t.flags |= 128, n = !0, pu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = ot(), e.sibling = null, u = vt.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || ye ? mu(t, u) : (l = u, Ce(mt, t), Ce(vt, l), _t === null && (_t = t)), ye && zl(t, a.treeForkCount), e;
        }
        return Ge(t), null;
      case 22:
      case 23:
        return Lt(t), ps(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t), l = t.updateQueue, l !== null && qi(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && et(Ba), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Ul(Ie), Ge(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ge(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function ky(e, t) {
    switch (ns(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ul(Ie), Al(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Zl(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Lt(t), t.alternate === null)
            throw Error(r(340));
          Ra();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Lt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Ra();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ss(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Al(), null;
      case 10:
        return Ul(t.type), null;
      case 22:
      case 23:
        return Lt(t), ps(), e !== null && et(Ba), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Ul(Ie), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Pd(e, t) {
    switch (ns(t), t.tag) {
      case 3:
        Ul(Ie), Al();
        break;
      case 26:
      case 27:
      case 5:
        Zl(t);
        break;
      case 4:
        Al();
        break;
      case 31:
        t.memoizedState !== null && Lt(t);
        break;
      case 13:
        Lt(t);
        break;
      case 19:
        Ss(t);
        break;
      case 10:
        Ul(t.type);
        break;
      case 22:
      case 23:
        Lt(t), ps(), e !== null && et(Ba);
        break;
      case 24:
        Ul(Ie);
    }
  }
  function bu(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var u = l.create, c = l.inst;
            a = u(), c.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (d) {
      we(t, t.return, d);
    }
  }
  function ia(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var c = a.inst, d = c.destroy;
            if (d !== void 0) {
              c.destroy = void 0, n = t;
              var y = l, A = d;
              try {
                A();
              } catch (O) {
                we(
                  n,
                  y,
                  O
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (O) {
      we(t, t.return, O);
    }
  }
  function em(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Xf(t, l);
      } catch (a) {
        we(e, e.return, a);
      }
    }
  }
  function tm(e, t, l) {
    l.props = Va(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      we(e, t, a);
    }
  }
  function hl(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, u = Ol(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = sv(u)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var c = new Qt(e);
              v(
                e.child,
                !1,
                B0,
                c,
                void 0,
                void 0
              ), e.stateNode = c;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (d) {
      we(e, t, d);
    }
  }
  function ht(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          we(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          we(e, t, n);
        }
      else l.current = null;
  }
  function Li(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        vv(
          e.stateNode,
          t[l]
        );
  }
  function lm(e) {
    for (var t = e.return; t !== null && (Fs(t) && vv(e.stateNode, t.stateNode), !Is(t)); )
      t = t.return;
  }
  function Su(e) {
    for (var t = e.return; t !== null && (Fs(t) && q0(e.stateNode, t.stateNode), !Is(t)); )
      t = t.return;
  }
  function Is(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Fs(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Ws(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      we(e, e.return, n);
    }
  }
  function Ps(e, t, l) {
    try {
      var a = e.stateNode;
      b0(a, e.type, l, t), a[Ot] = t;
    } catch (n) {
      we(e, e.return, n);
    }
  }
  function am(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ma(e.type) || e.tag === 4;
  }
  function er(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || am(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ma(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function tr(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = dl)), Li(e, a), Me = !0;
    else if (n !== 4 && (n === 27 && (Li(e, a), a = null, ma(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (tr(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        tr(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Gi(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), Li(e, a), Me = !0;
    else if (n !== 4 && (n === 27 && (Li(e, a), a = null, ma(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Gi(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Gi(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function nm(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      yt(t, a, l), t[ft] = e, t[Ot] = l;
    } catch (u) {
      we(e, e.return, u);
    }
  }
  var Yi = !1, Gt = null;
  function um(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Yi = !0);
  }
  var yl = null;
  function im() {
    var e = yl;
    return yl = null, e;
  }
  var Dt = 0;
  function En(e, t, l, a, n) {
    return Dt = 0, cm(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function cm(e, t, l, a, n) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var c = e.stateNode;
        if (a !== null) {
          var d = qr(c);
          a.push(d), d.view && (u = !0);
        } else
          u || qr(c).view && (u = !0);
        Yi = !0, iv(
          c,
          Dt === 0 ? t : t + "_" + Dt,
          l
        ), Dt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || cm(
        e.child,
        t,
        l,
        a,
        n
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function gl(e, t) {
    for (; e !== null; )
      e.tag === 5 ? cv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || gl(
        e.child,
        t
      )), e = e.sibling;
  }
  function Vi(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Vi(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var l = t.name;
          t = Ml(t.default, t.share), t !== "none" && (En(
            e,
            l,
            t,
            null,
            !1
          ) || gl(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function lr(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = Ol(a, l), u = Ml(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? En(e, n, u, null, !1) ? (Vi(e), l.paired || t || Mn(e, a.onEnter)) : gl(e.child, !1) : Vi(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        lr(e, t), e = e.sibling;
    else Vi(e);
  }
  function ar(e) {
    if (Gt !== null && Gt.size !== 0) {
      var t = Gt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var u = Ml(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (En(
                    e,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, n.paired = u, u.paired = n, Mn(e, l.onShare)) : gl(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            ar(e);
          }
          e = e.sibling;
        }
    }
  }
  function nr(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = Ol(t, e.stateNode), a = Gt !== null ? Gt.get(l) : void 0, n = Ml(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (En(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, Gt.delete(l), Mn(e, t.onShare)) : Mn(e, t.onExit) : gl(e.child, !1)), Gt !== null && ar(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        nr(e), e = e.sibling;
    else
      Gt !== null && ar(e);
  }
  function sm(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = Ol(t, e.stateNode);
        t = Ml(t.default, t.update), e.flags &= -5, t !== "none" && En(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && sm(e);
      e = e.sibling;
    }
  }
  function ur(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, gl(e.child, !1));
          }
          ur(e);
        }
        e = e.sibling;
      }
  }
  function Xi(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, gl(e.child, !1), ur(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Xi(e), e = e.sibling;
    else ur(e);
  }
  function rm(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? gl(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && rm(e), e = e.sibling;
  }
  function ir(e, t, l, a, n, u, c) {
    for (var d = !1; t !== null; ) {
      if (t.tag === 5) {
        var y = t.stateNode;
        if (u !== null && Dt < u.length) {
          var A = u[Dt], O = qr(y);
          (A.view || O.view) && (d = !0);
          var R;
          if (R = (e.flags & 4) === 0)
            if (O.clip) R = !0;
            else {
              R = A.rect;
              var _ = O.rect;
              R = R.y !== _.y || R.x !== _.x || R.height !== _.height || R.width !== _.width;
            }
          R && (e.flags |= 4), O.abs ? O = !A.abs : (A = A.rect, O = O.rect, O = A.height !== O.height || A.width !== O.width), O && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && iv(
          y,
          Dt === 0 ? l : l + "_" + Dt,
          n
        ), d && (e.flags & 4) !== 0 || (yl === null && (yl = []), yl.push(
          y,
          Dt === 0 ? a : a + "_" + Dt,
          t.memoizedProps
        )), Dt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? e.flags |= t.flags & 32 : ir(
        e,
        t.child,
        l,
        a,
        n,
        u,
        c
      ) && (d = !0));
      t = t.sibling;
    }
    return d;
  }
  function om(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = Ol(l, a), u = Ml(l.default, l.update), c;
        c = e.memoizedState, e.memoizedState = null, a = e;
        var d = e.child;
        Dt = 0, n = ir(
          a,
          d,
          n,
          n,
          u,
          c,
          !1
        ), (e.flags & 4) !== 0 && n && Mn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && om(e);
      e = e.sibling;
    }
  }
  var ct = !1, ze = !1, pl = !1, cr = !1, fm = typeof WeakSet == "function" ? WeakSet : Set, st = null, bl = !1, Eu = !1, Qi = !1, sr = !1;
  function Jy(e, t, l) {
    if (e = e.containerInfo, Ur = Ln, e = hf(e), Jc(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, c = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break e;
            }
            var d = 0, y = -1, A = -1, O = 0, R = 0, _ = e, N = null;
            t: for (; ; ) {
              for (var X; _ !== a || u !== 0 && _.nodeType !== 3 || (y = d + u), _ !== c || n !== 0 && _.nodeType !== 3 || (A = d + n), _.nodeType === 3 && (d += _.nodeValue.length), (X = _.firstChild) !== null; )
                N = _, _ = X;
              for (; ; ) {
                if (_ === e) break t;
                if (N === a && ++O === u && (y = d), N === c && ++R === n && (A = d), (X = _.nextSibling) !== null) break;
                _ = N, N = _.parentNode;
              }
              _ = X;
            }
            a = y === -1 || A === -1 ? null : { start: y, end: A };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (wr = { focusedElem: e, selectionRange: a }, Ln = !1, l = (l & 335544064) === l, st = t, t = l ? 9270 : 1024; st !== null; ) {
      if (e = st, l && (a = e.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && nr(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && um(e), Zi(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && nr(a), Zi(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && um(e), Zi(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, st = a) : (l && sm(e), Zi(l));
      }
    }
    Gt = null;
  }
  function Zi(e) {
    for (; st !== null; ) {
      var t = st, l = e, a = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = t.stateNode;
            try {
              var c = Va(
                t.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                c,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (d) {
              we(t, t.return, d);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              Yr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Yr(a);
                  break;
                default:
                  a.textContent = "";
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
          l && a !== null && (l = Ol(
            a.memoizedProps,
            a.stateNode
          ), n = t.memoizedProps, n = Ml(n.default, n.update), n !== "none" && En(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, st = a;
        break;
      }
      st = t.return;
    }
  }
  function dm(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Sl(e, l), a & 4 && bu(5, l);
        break;
      case 1:
        if (Sl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (c) {
              we(l, l.return, c);
            }
          else {
            var n = Va(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              we(
                l,
                l.return,
                c
              );
            }
          }
        a & 64 && em(l), a & 512 && hl(l, l.return);
        break;
      case 3:
        if (Sl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Xf(e, t);
          } catch (c) {
            we(l, l.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && nm(l);
      case 26:
      case 5:
        Sl(e, l), t === null && a & 4 && Ws(l), a & 512 && hl(l, l.return);
        break;
      case 12:
        Sl(e, l);
        break;
      case 31:
        Sl(e, l), a & 4 && ym(e, l);
        break;
      case 13:
        Sl(e, l), a & 4 && gm(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = i0.bind(
          null,
          l
        ), Y0(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ct, !a) {
          var u = t !== null && t.memoizedState !== null || ze;
          t = ct, n = ze, ct = a, (ze = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), cl(
            e,
            l,
            a
          )) : Sl(e, l), ct = t, ze = n;
        }
        break;
      case 30:
        Sl(e, l), a & 512 && hl(l, l.return);
        break;
      case 7:
        a & 512 && hl(l, l.return);
      default:
        Sl(e, l);
    }
  }
  function rr(e, t) {
    for (e = e.child; e !== null; )
      mm(e, t), e = e.sibling;
  }
  function mm(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = e.stateNode, u = e.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (y) {
          we(e, e.return, y);
        }
        or(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Me = !0;
        } catch (y) {
          we(e, e.return, y);
        }
        break;
      case 18:
        try {
          var d = e.stateNode;
          t ? uv(d, !0) : uv(e.stateNode, !1);
        } catch (y) {
          we(e, e.return, y);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && rr(e, t);
        break;
      default:
        rr(e, t);
    }
  }
  function or(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              mm(l, a);
              break e;
            case 22:
              l.memoizedState === null && or(l, a);
              break e;
            default:
              or(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function vm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, vm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Iu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ve = null, zt = !1;
  function ul(e, t, l) {
    for (l = l.child; l !== null; )
      hm(e, t, l), l = l.sibling;
  }
  function hm(e, t, l) {
    if (tt && typeof tt.onCommitFiberUnmount == "function")
      try {
        tt.onCommitFiberUnmount(Et, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        ze || ht(l, t), ul(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !ze && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        ze || ht(l, t), Su(l);
        var a = Ve, n = zt;
        ma(l.type) && (Ve = l.stateNode, zt = !1), ul(
          e,
          t,
          l
        ), bv(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Ve = a, zt = n;
        break;
      case 5:
        ze || ht(l, t), Su(l);
      case 6:
        if (l.tag === 6 && Su(l), a = Ve, n = zt, Ve = null, ul(
          e,
          t,
          l
        ), Ve = a, zt = n, Ve !== null)
          if (zt)
            try {
              (Ve.nodeType === 9 ? Ve.body : Ve.nodeName === "HTML" ? Ve.ownerDocument.body : Ve).removeChild(l.stateNode), Me = !0;
            } catch (u) {
              we(
                l,
                t,
                u
              );
            }
          else
            try {
              Ve.removeChild(l.stateNode), Me = !0;
            } catch (u) {
              we(
                l,
                t,
                u
              );
            }
        break;
      case 18:
        Ve !== null && (zt ? (e = Ve, nv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Gn(e)) : nv(Ve, l.stateNode));
        break;
      case 4:
        a = Ve, n = zt, Ve = l.stateNode.containerInfo, zt = !0, ul(
          e,
          t,
          l
        ), Ve = a, zt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ia(2, l, t), ze || ia(4, l, t), ul(
          e,
          t,
          l
        );
        break;
      case 1:
        ze || (ht(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && tm(
          l,
          t,
          a
        )), ul(
          e,
          t,
          l
        );
        break;
      case 21:
        ul(
          e,
          t,
          l
        );
        break;
      case 22:
        ze = (a = ze) || l.memoizedState !== null, ul(
          e,
          t,
          l
        ), ze = a;
        break;
      case 30:
        ht(l, t), ul(
          e,
          t,
          l
        );
        break;
      case 7:
        ze || ht(l, t), ul(
          e,
          t,
          l
        );
        break;
      default:
        ul(
          e,
          t,
          l
        );
    }
  }
  function ym(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Gn(e);
      } catch (l) {
        we(t, t.return, l);
      }
    }
  }
  function gm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Gn(e);
      } catch (l) {
        we(t, t.return, l);
      }
  }
  function $y(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new fm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new fm()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Ki(e, t) {
    var l = $y(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = c0.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function xt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], c = e, d = t, y = d;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (ma(y.type)) {
                Ve = y.stateNode, zt = !1;
                break e;
              }
              break;
            case 5:
              Ve = y.stateNode, zt = !1;
              break e;
            case 3:
            case 4:
              Ve = y.stateNode.containerInfo, zt = !0;
              break e;
          }
          y = y.return;
        }
        if (Ve === null) throw Error(r(160));
        hm(c, d, u), Ve = null, zt = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        pm(t, e, l), t = t.sibling;
  }
  var il = null;
  function pm(e, t, l) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var c = a[u];
            c.ref.impl = c.nextImpl;
          }
        xt(t, e, l), Nt(e), n & 4 && (ia(3, e, e.return), bu(3, e), ia(5, e, e.return));
        break;
      case 1:
        xt(t, e, l), Nt(e), n & 512 && (ze || a === null || ht(a, a.return)), n & 64 && ct && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (u = il, xt(t, e, l), Nt(e), n & 512 && (ze || a === null || ht(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (ct)
                  e.stateNode = tv(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, n = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[kn] || a[ft] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), yt(a, t, l), a[ft] = e, ut(a), t = a;
                        break e;
                      case "link":
                        if (u = xv(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(c, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), yt(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = xv(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(c, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), yt(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[ft] = e, ut(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                ct || Jr(u, e.type, e.stateNode);
            else
              e.stateNode = Av(
                u,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || ze || t.parentNode.removeChild(t)) : n.count--, l === null ? ct || Jr(u, e.type, e.stateNode) : Av(u, l, e.memoizedProps)) : l === null && e.stateNode !== null && Ps(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        xt(t, e, l), Nt(e), n & 512 && (ze || a === null || ht(a, a.return)), a !== null && n & 4 && Ps(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = pl, pl = !1, xt(t, e, l), pl = u, Nt(e), n & 512 && (ze || a === null || ht(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ln(t, ""), Me = !0;
          } catch (O) {
            we(e, e.return, O);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, Ps(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (cr = !0);
        break;
      case 6:
        if (xt(t, e, l), Nt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, Me = !0;
          } catch (O) {
            we(e, e.return, O);
          }
        }
        break;
      case 3:
        if (Me = !1, cc = null, u = il, il = Du(t.containerInfo), xt(t, e, l), il = u, Nt(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Gn(t.containerInfo);
          } catch (O) {
            we(e, e.return, O);
          }
        cr && (cr = !1, bm(e)), Me = !1;
        break;
      case 4:
        n = pl, pl = ct, a = qo(), u = il, il = Du(
          e.stateNode.containerInfo
        ), xt(t, e, l), Nt(e), il = u, Me && Eu && (Qi = !0), Me = a, pl = n;
        break;
      case 12:
        xt(t, e, l), Nt(e);
        break;
      case 31:
        xt(t, e, l), Nt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ki(e, t)));
        break;
      case 13:
        xt(t, e, l), Nt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && ($i = ot()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ki(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var d = ct, y = ze, A = pl;
        ct = d || u, pl = A || u, ze = y || c, xt(t, e, l), ze = y, pl = A, ct = d, Nt(e), n & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || a === null || c || ct || ze || (t = c || ze, l = ct, a = ze, ct = u || ct, ze = t, ca(e, 2), ct = l, ze = a), !u && pl || rr(e, u)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Ki(e, l))));
        break;
      case 19:
        xt(t, e, l), Nt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ki(e, t)));
        break;
      case 30:
        n & 512 && (ze || a === null || ht(a, a.return)), n = qo(), u = Eu, c = (l & 335544064) === l, d = e.memoizedProps, Eu = c && Ml(
          d.default,
          d.update
        ) !== "none", xt(t, e, l), Nt(e), c && a !== null && Me && (e.flags |= 4), Eu = u, Me = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (ze || a === null || ht(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        xt(t, e, l), Nt(e);
    }
  }
  function Nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (am(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (Fs(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Is(n)) break;
          n = n.return;
        }
        var c = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var d = l.stateNode, y = er(e);
            Gi(
              e,
              y,
              d,
              c
            );
            break;
          case 5:
            var A = l.stateNode;
            l.flags & 32 && (ln(A, ""), l.flags &= -33);
            var O = er(e);
            Gi(
              e,
              O,
              A,
              c
            );
            break;
          case 3:
          case 4:
            var R = l.stateNode.containerInfo, _ = er(e);
            tr(
              e,
              _,
              R,
              c
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (N) {
        we(e, e.return, N);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function bm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        bm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ln = !0, t.reset(), Ln = !1), e = e.sibling;
      }
  }
  function _n(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Sm(t, e), t = t.sibling;
    else om(t);
  }
  function Sm(e, t) {
    var l = e.alternate;
    if (l === null) lr(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (sr = bl = !1, im(), _n(t, e), !bl && !Qi) {
            if (e = yl, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                cv(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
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
            )), sr = !0;
          }
          yl = null;
          break;
        case 5:
          _n(t, e);
          break;
        case 4:
          a = bl, bl = !1, _n(t, e), bl && (Qi = !0), bl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? lr(e, !1) : _n(t, e));
          break;
        case 30:
          a = bl, n = im(), bl = !1, _n(t, e), bl && (e.flags |= 4);
          var u = e.memoizedProps, c = e.stateNode;
          t = Ol(u, c), c = Ol(l.memoizedProps, c);
          var d = Ml(u.default, u.update);
          d === "none" ? t = !1 : (u = l.memoizedState, l.memoizedState = null, l = e.child, Dt = 0, t = ir(
            e,
            l,
            t,
            c,
            d,
            u,
            !0
          ), Dt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Mn(
            e,
            e.memoizedProps.onUpdate
          ), yl = n) : n !== null && (n.push.apply(n, yl), yl = n), bl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          _n(t, e);
      }
  }
  function Sl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        dm(e, t.alternate, t), t = t.sibling;
  }
  function ca(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ia(4, l, l.return), ca(
            l,
            a
          );
          break;
        case 1:
          ht(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && tm(
            l,
            l.return,
            n
          ), ca(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && bv(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ht(l, l.return), l.tag !== 5 && l.tag !== 27 || Su(l), ca(
            l,
            a
          );
          break;
        case 6:
          Su(l);
          break;
        case 26:
          ht(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || ze || n.parentNode.removeChild(n), ca(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && ca(
            l,
            a
          );
          break;
        case 30:
          ht(l, l.return), ca(
            l,
            a
          );
          break;
        case 7:
          ht(l, l.return);
        default:
          ca(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function cl(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, u = t, c = u.flags, d = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          cl(
            n,
            u,
            l
          ), bu(4, u);
          break;
        case 1:
          if (cl(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (O) {
              we(a, a.return, O);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var y = a.stateNode;
            try {
              var A = n.shared.hiddenCallbacks;
              if (A !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < A.length; n++)
                  Vf(A[n], y);
            } catch (O) {
              we(a, a.return, O);
            }
          }
          d && c & 64 && em(u), hl(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && nm(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || lm(u), cl(
            n,
            u,
            l
          ), d && a === null && c & 4 && Ws(u), hl(u, u.return);
          break;
        case 6:
          lm(u);
          break;
        case 26:
          y = u.stateNode, u.memoizedState !== null || y === null || ct || Jr(
            Du(y.ownerDocument),
            u.type,
            y
          ), cl(
            n,
            u,
            l
          ), d && a === null && c & 4 && Ws(u), hl(u, u.return);
          break;
        case 12:
          cl(
            n,
            u,
            l
          );
          break;
        case 31:
          cl(
            n,
            u,
            l
          ), d && c & 4 && ym(n, u);
          break;
        case 13:
          cl(
            n,
            u,
            l
          ), d && c & 4 && gm(n, u);
          break;
        case 22:
          u.memoizedState === null && cl(
            n,
            u,
            l
          ), hl(u, u.return);
          break;
        case 30:
          cl(
            n,
            u,
            l
          ), hl(u, u.return);
          break;
        case 7:
          hl(u, u.return);
        default:
          cl(
            n,
            u,
            l
          );
      }
      t = t.sibling;
    }
  }
  function fr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && iu(l));
  }
  function dr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && iu(e));
  }
  function Pt(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Em(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && rm(t);
  }
  function Em(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && Xi(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Pt(
          e,
          t,
          l,
          a
        ), u & 2048 && bu(9, t);
        break;
      case 1:
        Pt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Pt(
          e,
          t,
          l,
          a
        ), n && sr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && iu(u)));
        break;
      case 12:
        if (u & 2048) {
          Pt(
            e,
            t,
            l,
            a
          ), u = t.stateNode;
          try {
            var c = t.memoizedProps, d = c.id, y = c.onPostCommit;
            typeof y == "function" && y(
              d,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (A) {
            we(t, t.return, A);
          }
        } else
          Pt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Pt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Pt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, d = t.alternate, t.memoizedState !== null ? (n && d !== null && d.memoizedState === null && Xi(d), c._visibility & 2 ? Pt(
          e,
          t,
          l,
          a
        ) : _u(
          e,
          t
        )) : (n && d !== null && d.memoizedState !== null && Xi(t), c._visibility & 2 ? Pt(
          e,
          t,
          l,
          a
        ) : (c._visibility |= 2, Tn(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && fr(d, t);
        break;
      case 24:
        Pt(
          e,
          t,
          l,
          a
        ), u & 2048 && dr(t.alternate, t);
        break;
      case 30:
        n && (u = t.alternate, u !== null && (gl(u.child, !0), gl(t.child, !0))), Pt(
          e,
          t,
          l,
          a
        );
        break;
      default:
        Pt(
          e,
          t,
          l,
          a
        );
    }
  }
  function Tn(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, c = t, d = l, y = a, A = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Tn(
            u,
            c,
            d,
            y,
            n
          ), bu(8, c);
          break;
        case 23:
          break;
        case 22:
          var O = c.stateNode;
          c.memoizedState !== null ? O._visibility & 2 ? Tn(
            u,
            c,
            d,
            y,
            n
          ) : _u(
            u,
            c
          ) : (O._visibility |= 2, Tn(
            u,
            c,
            d,
            y,
            n
          )), n && A & 2048 && fr(
            c.alternate,
            c
          );
          break;
        case 24:
          Tn(
            u,
            c,
            d,
            y,
            n
          ), n && A & 2048 && dr(c.alternate, c);
          break;
        default:
          Tn(
            u,
            c,
            d,
            y,
            n
          );
      }
      t = t.sibling;
    }
  }
  function _u(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            _u(l, a), n & 2048 && fr(
              a.alternate,
              a
            );
            break;
          case 24:
            _u(l, a), n & 2048 && dr(a.alternate, a);
            break;
          default:
            _u(l, a);
        }
        t = t.sibling;
      }
  }
  var Xa = 8192;
  function Qa(e, t, l) {
    if (e.subtreeFlags & Xa)
      for (e = e.child; e !== null; )
        _m(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function _m(e, t, l) {
    switch (e.tag) {
      case 26:
        Qa(
          e,
          t,
          l
        ), e.flags & Xa && (e.memoizedState !== null ? tg(
          l,
          il,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Mv(l, e)));
        break;
      case 5:
        Qa(
          e,
          t,
          l
        ), e.flags & Xa && (e = e.stateNode, (t & 335544128) === t && Mv(l, e));
        break;
      case 3:
      case 4:
        var a = il;
        il = Du(e.stateNode.containerInfo), Qa(
          e,
          t,
          l
        ), il = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Xa, Xa = 16777216, Qa(
          e,
          t,
          l
        ), Xa = a) : Qa(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Xa) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, Gt === null && (Gt = /* @__PURE__ */ new Map()), Gt.set(a, n);
        }
        Qa(
          e,
          t,
          l
        );
        break;
      default:
        Qa(
          e,
          t,
          l
        );
    }
  }
  function Tm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Tu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          st = a, xm(
            a,
            e
          );
        }
      Tm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Am(e), e = e.sibling;
  }
  function Am(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Tu(e), e.flags & 2048 && ia(9, e, e.return);
        break;
      case 3:
        Tu(e);
        break;
      case 12:
        Tu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ki(e)) : Tu(e);
        break;
      default:
        Tu(e);
    }
  }
  function ki(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          st = a, xm(
            a,
            e
          );
        }
      Tm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ia(8, t, t.return), ki(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, ki(t));
          break;
        default:
          ki(t);
      }
      e = e.sibling;
    }
  }
  function xm(e, t) {
    for (; st !== null; ) {
      var l = st;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ia(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          iu(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, st = a;
      else
        e: for (l = e; st !== null; ) {
          a = st;
          var n = a.sibling, u = a.return;
          if (vm(a), a === l) {
            st = null;
            break e;
          }
          if (n !== null) {
            n.return = u, st = n;
            break e;
          }
          st = u;
        }
    }
  }
  var Iy = {
    getCacheForType: function(e) {
      var t = dt(Ie), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return dt(Ie).controller.signal;
    }
  }, Fy = typeof WeakMap == "function" ? WeakMap : Map, De = 0, qe = null, pe = null, Ee = 0, Ue = 0, Yt = null, sa = !1, An = !1, mr = !1, ql = 0, Ke = 0, ra = 0, Za = 0, Ji = 0, Vt = 0, xn = 0, Au = null, Rt = null, vr = !1, $i = 0, Nm = 0, Ii = 1 / 0, Fi = null, oa = null, Xe = 0, sl = null, Ka = null, El = 0, hr = 0, yr = null, Cm = null, Nn = null, Cn = null, On = null, xu = 0, Wi = null;
  function Xt() {
    return (De & 2) !== 0 && Ee !== 0 ? Ee & -Ee : W.T !== null ? Nr() : Mo();
  }
  function Om() {
    if (Vt === 0)
      if ((Ee & 536870912) === 0 || ye) {
        var e = Ku;
        Ku <<= 1, (Ku & 3932160) === 0 && (Ku = 262144), Vt = e;
      } else Vt = 536870912;
    return e = mt.current, e !== null && (e.flags |= 32), Vt;
  }
  function Mn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = sv(
        Ol(e.memoizedProps, l)
      )), Cn === null && (Cn = []), Cn.push(t.bind(null, a));
    }
  }
  function Ut(e, t, l) {
    (e === qe && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (Dn(e, 0), fa(
      e,
      Ee,
      Vt,
      !1
    )), Kn(e, l), ((De & 2) === 0 || e !== qe) && (e === qe && ((De & 2) === 0 && (Za |= l), Ke === 4 && fa(
      e,
      Ee,
      Vt,
      !1
    )), _l(e));
  }
  function Mm(e, t, l) {
    if ((De & 6) !== 0) throw Error(r(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Zn(e, t), n = a ? e0(e, t) : pr(e, t, !0), u = a;
    do {
      if (n === 0) {
        An && !a && fa(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, u && !Wy(l)) {
          n = pr(e, t, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = e.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            t = c;
            e: {
              var d = e;
              n = Au;
              var y = d.current.memoizedState.isDehydrated;
              if (y && (Dn(d, c).flags |= 256), c = pr(
                d,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (mr && !y) {
                  d.errorRecoveryDisabledLanes |= u, Za |= u, n = 4;
                  break e;
                }
                u = Rt, Rt = n, u !== null && (Rt === null ? Rt = u : Rt.push.apply(
                  Rt,
                  u
                ));
              }
              n = c;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Dn(e, 0), fa(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, u = n, u) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              fa(
                a,
                t,
                Vt,
                !sa
              );
              break e;
            case 2:
              Rt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (n = $i + 300 - ot(), 10 < n)) {
            if (fa(
              a,
              t,
              Vt,
              !sa
            ), Ju(a, 0, !0) !== 0) break e;
            El = t, a.timeoutHandle = Br(
              Dm.bind(
                null,
                a,
                l,
                Rt,
                Fi,
                vr,
                t,
                Vt,
                Za,
                xn,
                sa,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          Dm(
            a,
            l,
            Rt,
            Fi,
            vr,
            t,
            Vt,
            Za,
            xn,
            sa,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    _l(e);
  }
  function Dm(e, t, l, a, n, u, c, d, y, A, O, R, _, N) {
    e.timeoutHandle = -1;
    var X = t.subtreeFlags, $ = (u & 335544064) === u;
    if (R = null, ($ || X & 8192 || (X & 16785408) === 16785408) && (R = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: dl
    }, Gt = null, _m(
      t,
      u,
      R
    ), $ && (X = R, $ = e.containerInfo, $ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition, $ != null && (X.count++, X.waitingForViewTransition = !0, X = Uu.bind(X), $.finished.then(X, X))), X = (u & 62914560) === u ? $i - ot() : (u & 4194048) === u ? Nm - ot() : 0, X = lg(
      R,
      X
    ), X !== null)) {
      El = u, e.cancelPendingCommit = X(
        qm.bind(
          null,
          e,
          t,
          u,
          l,
          a,
          n,
          c,
          d,
          y,
          A,
          O,
          R,
          null,
          _,
          N
        )
      ), fa(e, u, c, !A);
      return;
    }
    qm(
      e,
      t,
      u,
      l,
      a,
      n,
      c,
      d,
      y,
      A,
      O,
      R
    );
  }
  function Wy(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!qt(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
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
  function fa(e, t, l, a) {
    t = Ao(e, t), t &= ~Ji, t &= ~Za, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var u = 31 - jt(n), c = 1 << u;
      a[u] = -1, n &= ~c;
    }
    l !== 0 && No(e, l, t);
  }
  function Pi() {
    return (De & 6) === 0 ? (Nu(0), !1) : !0;
  }
  function gr() {
    if (pe !== null) {
      if (Ue === 0)
        var e = pe.return;
      else
        e = pe, Rl = Ua = null, xs(e), yn = null, ru = 0, e = pe;
      for (; e !== null; )
        Pd(e.alternate, e), e = e.return;
      pe = null;
    }
  }
  function Dn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, _0(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), El = 0, gr(), qe = e, pe = l = Dl(e.current, null), Ee = t, Ue = 0, Yt = null, sa = !1, An = Zn(e, t), mr = !1, xn = Vt = Ji = Za = ra = Ke = 0, Rt = Au = null, vr = !1, ql = Ao(e, t), ci(), l;
  }
  function zm(e, t) {
    de = null, W.H = Ri, t === hn || t === pi ? (t = qf(), Ue = 3) : t === ds ? (t = qf(), Ue = 4) : Ue = t === Gs ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Yt = t, pe === null && (Ke = 1, Ui(
      e,
      $t(t, e.current)
    ));
  }
  function Rm() {
    var e = mt.current;
    return e === null ? !0 : (Ee & 4194048) === Ee ? _t === null : (Ee & 62914560) === Ee || (Ee & 536870912) !== 0 ? e === _t : !1;
  }
  function Um() {
    var e = W.H;
    return W.H = Ri, e === null ? Ri : e;
  }
  function wm() {
    var e = W.A;
    return W.A = Iy, e;
  }
  function ec() {
    Ke = 4, sa || (Ee & 4194048) !== Ee && mt.current !== null || (An = !0), (ra & 134217727) === 0 && (Za & 134217727) === 0 || qe === null || fa(
      qe,
      Ee,
      Vt,
      !1
    );
  }
  function pr(e, t, l) {
    var a = De;
    De |= 2;
    var n = Um(), u = wm();
    (qe !== e || Ee !== t) && (Fi = null, Dn(e, t)), t = !1;
    var c = Ke;
    e: do
      try {
        if (Ue !== 0 && pe !== null) {
          var d = pe, y = Yt;
          switch (Ue) {
            case 8:
              gr(), c = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              mt.current === null && (t = !0);
              var A = Ue;
              if (Ue = 0, Yt = null, zn(e, d, y, A), l && An) {
                c = 0;
                break e;
              }
              break;
            default:
              A = Ue, Ue = 0, Yt = null, zn(e, d, y, A);
          }
        }
        Py(), c = Ke;
        break;
      } catch (O) {
        zm(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Rl = Ua = null, De = a, W.H = n, W.A = u, pe === null && (qe = null, Ee = 0, ci()), c;
  }
  function Py() {
    for (; pe !== null; ) Hm(pe);
  }
  function e0(e, t) {
    var l = De;
    De |= 2;
    var a = Um(), n = wm();
    qe !== e || Ee !== t ? (Fi = null, Ii = ot() + 500, Dn(e, t)) : An = Zn(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && pe !== null) {
          t = pe;
          var u = Yt;
          t: switch (Ue) {
            case 1:
              Ue = 0, Yt = null, zn(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (jf(u)) {
                Ue = 0, Yt = null, jm(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || qe !== e || (Ue = 7), _l(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              jf(u) ? (Ue = 0, Yt = null, jm(t)) : (Ue = 0, Yt = null, zn(e, t, u, 7));
              break;
            case 5:
              var c = null;
              switch (pe.tag) {
                case 26:
                  c = pe.memoizedState;
                case 5:
                case 27:
                  var d = pe;
                  if (c ? Cv(c) : d.stateNode.complete) {
                    Ue = 0, Yt = null;
                    var y = d.sibling;
                    if (y !== null) pe = y;
                    else {
                      var A = d.return;
                      A !== null ? (pe = A, tc(A)) : pe = null;
                    }
                    break t;
                  }
              }
              Ue = 0, Yt = null, zn(e, t, u, 5);
              break;
            case 6:
              Ue = 0, Yt = null, zn(e, t, u, 6);
              break;
            case 8:
              gr(), Ke = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        t0();
        break;
      } catch (O) {
        zm(e, O);
      }
    while (!0);
    return Rl = Ua = null, W.H = a, W.A = n, De = l, pe !== null ? 0 : (qe = null, Ee = 0, ci(), Ke);
  }
  function t0() {
    for (; pe !== null && !St(); )
      Hm(pe);
  }
  function Hm(e) {
    var t = Fd(e.alternate, e, ql);
    e.memoizedProps = e.pendingProps, t === null ? tc(e) : pe = t;
  }
  function jm(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Qd(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ee
        );
        break;
      case 11:
        t = Qd(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ee
        );
        break;
      case 5:
        xs(t);
        var a = t;
        a === it && (ye ? (mi(a), a.tag === 5 && a.stateNode != null && (Le = a.stateNode)) : (mi(a), ye = !0));
      default:
        Pd(l, t), t = pe = xf(t, ql), t = Fd(l, t, ql);
    }
    e.memoizedProps = e.pendingProps, t === null ? tc(e) : pe = t;
  }
  function zn(e, t, l, a) {
    Rl = Ua = null, xs(t), yn = null, ru = 0;
    var n = t.return;
    try {
      if (Vy(
        e,
        n,
        t,
        l,
        Ee
      )) {
        Ke = 1, Ui(
          e,
          $t(l, e.current)
        ), pe = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw pe = n, u;
      Ke = 1, Ui(
        e,
        $t(l, e.current)
      ), pe = null;
      return;
    }
    t.flags & 32768 ? (ye || a === 1 ? e = !0 : An || (Ee & 536870912) !== 0 ? e = !1 : (sa = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = mt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Bm(t, e)) : tc(t);
  }
  function tc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Bm(
          t,
          sa
        );
        return;
      }
      e = t.return;
      var l = Ky(
        t.alternate,
        t,
        ql
      );
      if (l !== null) {
        pe = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        pe = t;
        return;
      }
      pe = t = e;
    } while (t !== null);
    Ke === 0 && (Ke = 5);
  }
  function Bm(e, t) {
    do {
      var l = ky(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, pe = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        pe = e;
        return;
      }
      pe = e = l;
    } while (e !== null);
    Ke = 6, pe = null;
  }
  function qm(e, t, l, a, n, u, c, d, y, A, O, R) {
    e.cancelPendingCommit = null;
    do
      lc();
    while (Xe !== 0);
    if ((De & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === qe && (pe = qe = null, Ee = 0), Ka = t, sl = e, El = l, yr = n, Cm = a, l0(
        e,
        t,
        l,
        c,
        d,
        y,
        R
      );
    }
  }
  function l0(e, t, l, a, n, u, c) {
    var d = t.lanes | t.childLanes;
    if (hr = d, d |= Pc, Oh(
      e,
      l,
      d,
      a,
      n,
      u
    ), Cn = null, (l & 335544064) === l ? (On = Dy(e), a = 10262) : (On = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, s0(Ct, function() {
      return _r(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Yi = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = W.T, W.T = null, n = se.p, se.p = 2, u = De, De |= 4;
      try {
        Jy(e, t, l);
      } finally {
        De = u, se.p = n, W.T = a;
      }
    }
    Xe = 1, Yi ? Nn = O0(
      c,
      e.containerInfo,
      On,
      br,
      Sr,
      n0,
      Er,
      _r,
      a0
    ) : (br(), Sr(), Er());
  }
  function a0(e) {
    if (Xe !== 0) {
      var t = sl.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function n0() {
    Xe === 3 && (Xe = 0, Sm(Ka, sl), Xe = 4);
  }
  function br() {
    if (Xe === 1) {
      Xe = 0;
      var e = sl, t = Ka, l = El, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = W.T, W.T = null;
        var n = se.p;
        se.p = 2;
        var u = De;
        De |= 4;
        try {
          Eu = Qi = !1, pm(t, e, l), l = wr;
          var c = hf(e.containerInfo), d = l.focusedElem, y = l.selectionRange;
          if (c !== d && d && d.ownerDocument && vf(
            d.ownerDocument.documentElement,
            d
          )) {
            if (y !== null && Jc(d)) {
              var A = y.start, O = y.end;
              if (O === void 0 && (O = A), "selectionStart" in d)
                d.selectionStart = A, d.selectionEnd = Math.min(
                  O,
                  d.value.length
                );
              else {
                var R = d.ownerDocument || document, _ = R && R.defaultView || window;
                if (_.getSelection) {
                  var N = _.getSelection(), X = d.textContent.length, $ = Math.min(y.start, X), me = y.end === void 0 ? $ : Math.min(y.end, X);
                  !N.extend && $ > me && (c = me, me = $, $ = c);
                  var T = mf(
                    d,
                    $
                  ), p = mf(
                    d,
                    me
                  );
                  if (T && p && (N.rangeCount !== 1 || N.anchorNode !== T.node || N.anchorOffset !== T.offset || N.focusNode !== p.node || N.focusOffset !== p.offset)) {
                    var x = R.createRange();
                    x.setStart(T.node, T.offset), N.removeAllRanges(), $ > me ? (N.addRange(x), N.extend(p.node, p.offset)) : (x.setEnd(p.node, p.offset), N.addRange(x));
                  }
                }
              }
            }
            for (R = [], N = d; N = N.parentNode; )
              N.nodeType === 1 && R.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof d.focus == "function" && d.focus(), d = 0; d < R.length; d++) {
              var z = R[d];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          Ln = !!Ur, wr = Ur = null;
        } finally {
          De = u, se.p = n, W.T = a;
        }
      }
      e.current = t, Xe = 2;
    }
  }
  function Sr() {
    if (Xe === 2) {
      Xe = 0;
      var e = sl, t = Ka, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = W.T, W.T = null;
        var a = se.p;
        se.p = 2;
        var n = De;
        De |= 4;
        try {
          dm(e, t.alternate, t);
        } finally {
          De = n, se.p = a, W.T = l;
        }
      }
      Xe = 3;
    }
  }
  function Er() {
    if (Xe === 4 || Xe === 3) {
      Xe = 0;
      var e = Nn;
      Nn = null, Aa();
      var t = sl, l = Ka, a = El, n = Cm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Xe = 5 : (Xe = 0, Ka = sl = null, Lm(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (oa = null), Dc(a), l = l.stateNode, tt && typeof tt.onCommitFiberRoot == "function")
        try {
          tt.onCommitFiberRoot(
            Et,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = W.T, u = se.p, se.p = 2, W.T = null;
        try {
          for (var c = t.onRecoverableError, d = 0; d < n.length; d++) {
            var y = n[d];
            c(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          W.T = l, se.p = u;
        }
      }
      if (n = Cn, c = On, On = null, n !== null && (Cn = null, c === null && (c = []), e !== null))
        for (y = 0; y < n.length; y++)
          l = (0, n[y])(
            c
          ), l !== void 0 && e.finished.finally(l);
      (El & 3) !== 0 && lc(), _l(t), u = t.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? t === Wi ? xu++ : (xu = 0, Wi = t) : (xu = 0, Wi = null), Nu(0);
    }
  }
  function Lm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, iu(t)));
  }
  function lc() {
    return Nn !== null && (Nn.skipTransition(), Nn = null), br(), Sr(), Er(), _r();
  }
  function _r() {
    if (Xe !== 5) return !1;
    var e = sl, t = hr;
    hr = 0;
    var l = Dc(El), a = W.T, n = se.p;
    try {
      se.p = 32 > l ? 32 : l, W.T = null, l = yr, yr = null;
      var u = sl, c = El;
      if (Xe = 0, Ka = sl = null, El = 0, (De & 6) !== 0) throw Error(r(331));
      var d = De;
      if (De |= 4, Am(u.current), Em(
        u,
        u.current,
        c,
        l
      ), De = d, Nu(0, !1), tt && typeof tt.onPostCommitFiberRoot == "function")
        try {
          tt.onPostCommitFiberRoot(Et, u);
        } catch {
        }
      return !0;
    } finally {
      se.p = n, W.T = a, Lm(e, t);
    }
  }
  function Gm(e, t, l) {
    t = $t(l, t), t = Ls(e.stateNode, t, 2), e = la(e, t, 2), e !== null && (Kn(e, 2), _l(e));
  }
  function we(e, t, l) {
    if (e.tag === 3)
      Gm(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Gm(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (oa === null || !oa.has(a))) {
            e = $t(l, e), l = jd(2), a = la(t, l, 2), a !== null && (Bd(
              l,
              a,
              t,
              e
            ), Kn(a, 2), _l(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Tr(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Fy();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (mr = !0, n.add(l), e = u0.bind(null, e, t, l), t.then(e, e));
  }
  function u0(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, qe === e && (Ee & l) === l && ((Ke === 4 || Ke === 3 && (Ee & 62914560) === Ee && 300 > ot() - $i) && (De & 2) === 0 ? Dn(e, 0) : Ji |= l, xn === Ee && (xn = 0)), _l(e);
  }
  function Ym(e, t) {
    t === 0 && (t = xo()), e = Da(e, t), e !== null && (Kn(e, t), _l(e));
  }
  function i0(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Ym(e, l);
  }
  function c0(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), Ym(e, l);
  }
  function s0(e, t) {
    return Ye(e, t);
  }
  var Rn = null, Un = null, Ar = !1, ac = !1, xr = !1, da = 0;
  function _l(e) {
    e !== Un && e.next === null && (Un === null ? Rn = Un = e : Un = Un.next = e), ac = !0, Ar || (Ar = !0, o0());
  }
  function Nu(e, t) {
    if (!xr && ac) {
      xr = !0;
      do
        for (var l = !1, a = Rn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes, d = a.pingedLanes;
              u = (1 << 31 - jt(42 | e) + 1) - 1, u &= n & ~(c & ~d), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Zm(a, u));
          } else
            u = Ee, u = Ju(
              a,
              a === qe ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Zn(a, u) || (l = !0, Zm(a, u));
          a = a.next;
        }
      while (l);
      xr = !1;
    }
  }
  function r0() {
    Vm();
  }
  function Vm() {
    ac = Ar = !1;
    var e = 0;
    da !== 0 && E0() && (e = da);
    for (var t = ot(), l = null, a = Rn; a !== null; ) {
      var n = a.next, u = Xm(a, t);
      u === 0 ? (a.next = null, l === null ? Rn = n : l.next = n, n === null && (Un = l)) : (l = a, (e !== 0 || (u & 3) !== 0) && (ac = !0)), a = n;
    }
    Xe !== 0 && Xe !== 5 || Nu(e), da !== 0 && (da = 0);
  }
  function Xm(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - jt(u), d = 1 << c, y = n[c];
      y === -1 ? ((d & l) === 0 || (d & a) !== 0) && (n[c] = Ch(d, t)) : y <= t && (e.expiredLanes |= d), u &= ~d;
    }
    if (t = qe, l = Ee, l = Ju(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Re(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Zn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && Re(a), Dc(l)) {
        case 2:
        case 8:
          l = fl;
          break;
        case 32:
          l = Ct;
          break;
        case 268435456:
          l = Qn;
          break;
        default:
          l = Ct;
      }
      return a = Qm.bind(null, e), l = Ye(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && Re(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Qm(e, t) {
    if (Xe !== 0 && Xe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (lc() && e.callbackNode !== l)
      return null;
    var a = Ee;
    return a = Ju(
      e,
      e === qe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Mm(e, a, t), Xm(e, ot()), e.callbackNode != null && e.callbackNode === l ? Qm.bind(null, e) : null);
  }
  function Zm(e, t) {
    if (lc()) return null;
    Mm(e, t, !0);
  }
  function o0() {
    T0(function() {
      (De & 6) !== 0 ? Ye(
        Xn,
        r0
      ) : Vm();
    });
  }
  function Nr() {
    if (da === 0) {
      var e = ja;
      e === 0 && (e = Zu, Zu <<= 1, (Zu & 261888) === 0 && (Zu = 256)), da = e;
    }
    return da;
  }
  function Km(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Pu(e);
  }
  function f0(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var u = Km(
        (n[Ot] || null).action
      ), c = a.submitter;
      c && (t = (t = c[Ot] || null) ? Km(t.formAction) : c.getAttribute("formAction"), t !== null && (u = t, c = null));
      var d = new ai(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: d,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (da !== 0) {
                  var y = new FormData(n, c);
                  ws(
                    l,
                    {
                      pending: !0,
                      data: y,
                      method: n.method,
                      action: u
                    },
                    null,
                    y
                  );
                }
              } else
                typeof u == "function" && (d.preventDefault(), y = new FormData(n, c), ws(
                  l,
                  {
                    pending: !0,
                    data: y,
                    method: n.method,
                    action: u
                  },
                  u,
                  y
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Cr = 0; Cr < Wc.length; Cr++) {
    var Or = Wc[Cr], d0 = Or.toLowerCase(), m0 = Or[0].toUpperCase() + Or.slice(1);
    nl(
      d0,
      "on" + m0
    );
  }
  nl(pf, "onAnimationEnd"), nl(bf, "onAnimationIteration"), nl(Sf, "onAnimationStart"), nl("dblclick", "onDoubleClick"), nl("focusin", "onFocus"), nl("focusout", "onBlur"), nl(_y, "onTransitionRun"), nl(Ty, "onTransitionStart"), nl(Ay, "onTransitionCancel"), nl(Ef, "onTransitionEnd"), en("onMouseEnter", ["mouseout", "mouseover"]), en("onMouseLeave", ["mouseout", "mouseover"]), en("onPointerEnter", ["pointerout", "pointerover"]), en("onPointerLeave", ["pointerout", "pointerover"]), Ca(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ca(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ca("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ca(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ca(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ca(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Cu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), v0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Cu)
  );
  function km(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var d = a[c], y = d.instance, A = d.currentTarget;
            if (d = d.listener, y !== u && n.isPropagationStopped())
              break e;
            u = d, n.currentTarget = A;
            try {
              u(n);
            } catch (O) {
              ii(O);
            }
            n.currentTarget = null, u = y;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (d = a[c], y = d.instance, A = d.currentTarget, d = d.listener, y !== u && n.isPropagationStopped())
              break e;
            u = d, n.currentTarget = A;
            try {
              u(n);
            } catch (O) {
              ii(O);
            }
            n.currentTarget = null, u = y;
          }
      }
    }
  }
  function be(e, t) {
    var l = t[zo];
    l === void 0 && (l = t[zo] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Jm(t, e, 2, !1), l.add(a));
  }
  function Mr(e, t, l) {
    var a = 0;
    t && (a |= 4), Jm(
      l,
      e,
      a,
      t
    );
  }
  var nc = "_reactListening" + Math.random().toString(36).slice(2);
  function Dr(e) {
    if (!e[nc]) {
      e[nc] = !0, wo.forEach(function(l) {
        l !== "selectionchange" && (v0.has(l) || Mr(l, !1, e), Mr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[nc] || (t[nc] = !0, Mr("selectionchange", !1, t));
    }
  }
  function Jm(e, t, l, a) {
    switch (Bv(t)) {
      case 2:
        var n = ig;
        break;
      case 8:
        n = cg;
        break;
      default:
        n = Ir;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !qc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function zr(e, t, l, a, n) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var d = a.stateNode.containerInfo;
          if (d === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var y = c.tag;
              if ((y === 3 || y === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; d !== null; ) {
            if (c = Na(d), c === null) return;
            if (y = c.tag, y === 5 || y === 6 || y === 26 || y === 27) {
              a = u = c;
              continue e;
            }
            d = d.parentNode;
          }
        }
        a = a.return;
      }
    ko(function() {
      var A = u, O = jc(l), R = [];
      e: {
        var _ = _f.get(e);
        if (_ !== void 0) {
          var N = ai, X = e;
          switch (e) {
            case "keypress":
              if (ti(l) === 0) break e;
            case "keydown":
            case "keyup":
              N = Wh;
              break;
            case "focusin":
              X = "focus", N = Vc;
              break;
            case "focusout":
              X = "blur", N = Vc;
              break;
            case "beforeblur":
            case "afterblur":
              N = Vc;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              N = Io;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = Gh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = ay;
              break;
            case pf:
            case bf:
            case Sf:
              N = Xh;
              break;
            case Ef:
              N = uy;
              break;
            case "scroll":
            case "scrollend":
              N = qh;
              break;
            case "wheel":
              N = cy;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = Zh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = Wo;
              break;
            case "submit":
              N = ty;
              break;
            case "toggle":
            case "beforetoggle":
              N = ry;
          }
          var $ = (t & 4) !== 0, me = !$ && (e === "scroll" || e === "scrollend"), T = $ ? _ !== null ? _ + "Capture" : null : _;
          $ = [];
          for (var p = A, x; p !== null; ) {
            var z = p;
            if (x = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || x === null || T === null || (z = $n(p, T), z != null && $.push(
              Ou(p, z, x)
            )), me) break;
            p = p.return;
          }
          0 < $.length && (_ = new N(
            _,
            X,
            null,
            l,
            O
          ), R.push({ event: _, listeners: $ }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", _ = e === "mouseout" || e === "pointerout", N && l !== Hc && (X = l.relatedTarget || l.fromElement) && (Na(X) || X[Fa]))
            break e;
          (_ || N) && (X = O.window === O ? O : (N = O.ownerDocument) ? N.defaultView || N.parentWindow : window, _ ? (N = l.relatedTarget || l.toElement, _ = A, N = N ? Na(N) : null, N !== null && (me = m(N), $ = N.tag, N !== me || $ !== 5 && $ !== 27 && $ !== 6) && (N = null)) : (_ = null, N = A), _ !== N && ($ = Io, z = "onMouseLeave", T = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && ($ = Wo, z = "onPointerLeave", T = "onPointerEnter", p = "pointer"), me = _ == null ? X : Jn(_), x = N == null ? X : Jn(N), X = new $(
            z,
            p + "leave",
            _,
            l,
            O
          ), X.target = me, X.relatedTarget = x, z = null, Na(O) === A && ($ = new $(
            T,
            p + "enter",
            N,
            l,
            O
          ), $.target = x, $.relatedTarget = me, z = $), me = z, $ = _ && N ? he(
            _,
            N,
            h0
          ) : null, _ !== null && $m(
            R,
            X,
            _,
            $,
            !1
          ), N !== null && me !== null && $m(
            R,
            me,
            N,
            $,
            !0
          )));
        }
        e: {
          if (_ = A ? Jn(A) : window, N = _.nodeName && _.nodeName.toLowerCase(), N === "select" || N === "input" && _.type === "file")
            var k = cf;
          else if (nf(_))
            if (sf)
              k = by;
            else {
              k = gy;
              var _e = yy;
            }
          else
            N = _.nodeName, !N || N.toLowerCase() !== "input" || _.type !== "checkbox" && _.type !== "radio" ? A && wc(A.elementType) && (k = cf) : k = py;
          if (k && (k = k(e, A))) {
            uf(
              R,
              k,
              l,
              O
            );
            break e;
          }
          _e && _e(e, _, A);
        }
        switch (_e = A ? Jn(A) : window, e) {
          case "focusin":
            (nf(_e) || _e.contentEditable === "true") && (cn = _e, $c = A, au = null);
            break;
          case "focusout":
            au = $c = cn = null;
            break;
          case "mousedown":
            Ic = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ic = !1, yf(R, l, O);
            break;
          case "selectionchange":
            if (Ey) break;
          case "keydown":
          case "keyup":
            yf(R, l, O);
        }
        var ue;
        if (Qc)
          e: {
            switch (e) {
              case "compositionstart":
                var ce = "onCompositionStart";
                break e;
              case "compositionend":
                ce = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ce = "onCompositionUpdate";
                break e;
            }
            ce = void 0;
          }
        else
          un ? lf(e, l) && (ce = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ce = "onCompositionStart");
        ce && (Po && l.locale !== "ko" && (un || ce !== "onCompositionStart" ? ce === "onCompositionEnd" && un && (ue = Jo()) : (kl = O, Lc = "value" in kl ? kl.value : kl.textContent, un = !0)), _e = uc(A, ce), 0 < _e.length && (ce = new Fo(
          ce,
          e,
          null,
          l,
          O
        ), R.push({ event: ce, listeners: _e }), ue ? ce.data = ue : (ue = af(l), ue !== null && (ce.data = ue)))), (ue = fy ? dy(e, l) : my(e, l)) && (ce = uc(A, "onBeforeInput"), 0 < ce.length && (_e = new Fo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), R.push({
          event: _e,
          listeners: ce
        }), _e.data = ue)), f0(
          R,
          e,
          A,
          l,
          O
        );
      }
      km(R, t);
    });
  }
  function Ou(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function uc(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = $n(e, l), n != null && a.unshift(
        Ou(e, n, u)
      ), n = $n(e, t), n != null && a.push(
        Ou(e, n, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function h0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function $m(e, t, l, a, n) {
    for (var u = t._reactName, c = []; l !== null && l !== a; ) {
      var d = l, y = d.alternate, A = d.stateNode;
      if (d = d.tag, y !== null && y === a) break;
      d !== 5 && d !== 26 && d !== 27 || A === null || (y = A, n ? (A = $n(l, u), A != null && c.unshift(
        Ou(l, A, y)
      )) : n || (A = $n(l, u), A != null && c.push(
        Ou(l, A, y)
      ))), l = l.return;
    }
    c.length !== 0 && e.push({ event: t, listeners: c });
  }
  var y0 = /\r\n?/g, g0 = /\u0000|\uFFFD/g;
  function Im(e) {
    return (typeof e == "string" ? e : "" + e).replace(y0, `
`).replace(g0, "");
  }
  function Fm(e, t) {
    return t = Im(t), Im(e) === t;
  }
  function He(e, t, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || ln(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && ln(e, "" + a);
        else return;
        break;
      case "className":
        Wu(e, "class", a);
        break;
      case "tabIndex":
        Wu(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Wu(e, l, a);
        break;
      case "style":
        Zo(e, a, u);
        return;
      case "data":
        if (t !== "object") {
          Wu(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Pu(a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (t !== "input" && He(e, t, "name", n.name, n, null), He(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), He(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), He(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (He(e, t, "encType", n.encType, n, null), He(e, t, "method", n.method, n, null), He(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Pu(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = dl);
        return;
      case "onScroll":
        a != null && be("scroll", e);
        return;
      case "onScrollEnd":
        a != null && be("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            (u != null ? u.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = Pu(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        be("beforetoggle", e), be("toggle", e), Fu(e, "popover", a);
        break;
      case "xlinkActuate":
        Nl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Nl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Nl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Nl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Nl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Nl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Nl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Nl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Nl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Fu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = jh.get(l) || l, Fu(e, l, a);
        else return;
    }
    Me = !0;
  }
  function Rr(e, t, l, a, n, u) {
    switch (l) {
      case "style":
        Zo(e, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            (u != null ? u.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") ln(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          ln(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && be("scroll", e);
        return;
      case "onScrollEnd":
        a != null && be("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = dl);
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
        if (!Ho.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), t = e[Ot] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(u, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(u, a, n);
              break e;
            }
            Me = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Fu(e, l, a);
          }
        return;
    }
    Me = !0;
  }
  function yt(e, t, l) {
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
        be("error", e), be("load", e);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var c = l[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  He(e, t, u, c, l, null);
              }
          }
        n && He(e, t, "srcSet", l.srcSet, l, null), a && He(e, t, "src", l.src, l, null);
        return;
      case "input":
        be("invalid", e);
        var d = u = c = n = null, y = null, A = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var O = l[a];
            if (O != null)
              switch (a) {
                case "name":
                  n = O;
                  break;
                case "type":
                  c = O;
                  break;
                case "checked":
                  y = O;
                  break;
                case "defaultChecked":
                  A = O;
                  break;
                case "value":
                  u = O;
                  break;
                case "defaultValue":
                  d = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null)
                    throw Error(r(137, t));
                  break;
                default:
                  He(e, t, a, O, l, null);
              }
          }
        Yo(
          e,
          u,
          d,
          y,
          A,
          c,
          n,
          !1
        );
        return;
      case "select":
        be("invalid", e), a = c = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (d = l[n], d != null))
            switch (n) {
              case "value":
                u = d;
                break;
              case "defaultValue":
                c = d;
                break;
              case "multiple":
                a = d;
              default:
                He(e, t, n, d, l, null);
            }
        t = u, l = c, e.multiple = !!a, t != null ? tn(e, !!a, t, !1) : l != null && tn(e, !!a, l, !0);
        return;
      case "textarea":
        be("invalid", e), u = n = a = null;
        for (c in l)
          if (l.hasOwnProperty(c) && (d = l[c], d != null))
            switch (c) {
              case "value":
                a = d;
                break;
              case "defaultValue":
                n = d;
                break;
              case "children":
                u = d;
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(r(91));
                break;
              default:
                He(e, t, c, d, l, null);
            }
        Xo(e, a, n, u);
        return;
      case "option":
        for (y in l)
          if (l.hasOwnProperty(y) && (a = l[y], a != null))
            switch (y) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                He(e, t, y, a, l, null);
            }
        return;
      case "dialog":
        be("beforetoggle", e), be("toggle", e), be("cancel", e), be("close", e);
        break;
      case "iframe":
      case "object":
        be("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Cu.length; a++)
          be(Cu[a], e);
        break;
      case "image":
        be("error", e), be("load", e);
        break;
      case "details":
        be("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        be("error", e), be("load", e);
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
        for (A in l)
          if (l.hasOwnProperty(A) && (a = l[A], a != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                He(e, t, A, a, l, null);
            }
        return;
      default:
        if (wc(t)) {
          for (O in l)
            l.hasOwnProperty(O) && (a = l[O], a !== void 0 && Rr(
              e,
              t,
              O,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (d in l)
      l.hasOwnProperty(d) && (a = l[d], a != null && He(e, t, d, a, l, null));
  }
  var p0 = {};
  function b0(e, t, l, a) {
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
        var n = null, u = null, c = null, d = null, y = null, A = null, O = null;
        for (N in l) {
          var R = l[N];
          if (l.hasOwnProperty(N) && R != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                y = R;
              default:
                a.hasOwnProperty(N) || He(e, t, N, null, a, R);
            }
        }
        for (var _ in a) {
          var N = a[_];
          if (R = l[_], a.hasOwnProperty(_) && (N != null || R != null))
            switch (_) {
              case "type":
                N !== R && (Me = !0), u = N;
                break;
              case "name":
                N !== R && (Me = !0), n = N;
                break;
              case "checked":
                N !== R && (Me = !0), A = N;
                break;
              case "defaultChecked":
                N !== R && (Me = !0), O = N;
                break;
              case "value":
                N !== R && (Me = !0), c = N;
                break;
              case "defaultValue":
                N !== R && (Me = !0), d = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(r(137, t));
                break;
              default:
                N !== R && He(
                  e,
                  t,
                  _,
                  N,
                  a,
                  R
                );
            }
        }
        Rc(
          e,
          c,
          d,
          y,
          A,
          O,
          u,
          n
        );
        return;
      case "select":
        N = c = d = _ = null;
        for (u in l)
          if (y = l[u], l.hasOwnProperty(u) && y != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                N = y;
              default:
                a.hasOwnProperty(u) || He(
                  e,
                  t,
                  u,
                  null,
                  a,
                  y
                );
            }
        for (n in a)
          if (u = a[n], y = l[n], a.hasOwnProperty(n) && (u != null || y != null))
            switch (n) {
              case "value":
                u !== y && (Me = !0), _ = u;
                break;
              case "defaultValue":
                u !== y && (Me = !0), d = u;
                break;
              case "multiple":
                u !== y && (Me = !0), c = u;
              default:
                u !== y && He(
                  e,
                  t,
                  n,
                  u,
                  a,
                  y
                );
            }
        t = d, l = c, a = N, _ != null ? tn(e, !!l, _, !1) : !!a != !!l && (t != null ? tn(e, !!l, t, !0) : tn(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        N = _ = null;
        for (d in l)
          if (n = l[d], l.hasOwnProperty(d) && n != null && !a.hasOwnProperty(d))
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                He(e, t, d, null, a, n);
            }
        for (c in a)
          if (n = a[c], u = l[c], a.hasOwnProperty(c) && (n != null || u != null))
            switch (c) {
              case "value":
                n !== u && (Me = !0), _ = n;
                break;
              case "defaultValue":
                n !== u && (Me = !0), N = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== u && He(e, t, c, n, a, u);
            }
        Vo(e, _, N);
        return;
      case "option":
        for (var X in l)
          if (_ = l[X], l.hasOwnProperty(X) && _ != null && !a.hasOwnProperty(X))
            switch (X) {
              case "selected":
                e.selected = !1;
                break;
              default:
                He(
                  e,
                  t,
                  X,
                  null,
                  a,
                  _
                );
            }
        for (y in a)
          if (_ = a[y], N = l[y], a.hasOwnProperty(y) && _ !== N && (_ != null || N != null))
            switch (y) {
              case "selected":
                _ !== N && (Me = !0), e.selected = _ && typeof _ != "function" && typeof _ != "symbol";
                break;
              default:
                He(
                  e,
                  t,
                  y,
                  _,
                  a,
                  N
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
        for (var $ in l)
          _ = l[$], l.hasOwnProperty($) && _ != null && !a.hasOwnProperty($) && He(e, t, $, null, a, _);
        for (A in a)
          if (_ = a[A], N = l[A], a.hasOwnProperty(A) && _ !== N && (_ != null || N != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(r(137, t));
                break;
              default:
                He(
                  e,
                  t,
                  A,
                  _,
                  a,
                  N
                );
            }
        return;
      default:
        if (wc(t)) {
          for (var me in l)
            _ = l[me], l.hasOwnProperty(me) && _ !== void 0 && !a.hasOwnProperty(me) && Rr(
              e,
              t,
              me,
              void 0,
              a,
              _
            );
          for (O in a)
            _ = a[O], N = l[O], !a.hasOwnProperty(O) || _ === N || _ === void 0 && N === void 0 || Rr(
              e,
              t,
              O,
              _,
              a,
              N
            );
          return;
        }
    }
    for (var T in l)
      _ = l[T], l.hasOwnProperty(T) && _ != null && !a.hasOwnProperty(T) && He(e, t, T, null, a, _);
    for (R in a)
      _ = a[R], N = l[R], !a.hasOwnProperty(R) || _ === N || _ == null && N == null || He(e, t, R, _, a, N);
  }
  function Wm(e) {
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
  function S0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, c = n.initiatorType, d = n.duration;
        if (u && d && Wm(c)) {
          for (c = 0, d = n.responseEnd, a += 1; a < l.length; a++) {
            var y = l[a], A = y.startTime;
            if (A > d) break;
            var O = y.transferSize, R = y.initiatorType;
            O && Wm(R) && (y = y.responseEnd, c += O * (y < d ? 1 : (d - A) / (y - A)));
          }
          if (--a, t += 8 * (u + c) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ur = null, wr = null;
  function Mu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Pm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ev(e, t) {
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
  function tv(e, t, l, a) {
    return l = Mu(
      l
    ).createElement(e), l[ft] = a, l[Ot] = t, yt(l, e, t), ut(l), l;
  }
  function Hr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var jr = null;
  function E0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === jr ? !1 : (jr = e, !0) : (jr = null, !1);
  }
  var Br = typeof setTimeout == "function" ? setTimeout : void 0, _0 = typeof clearTimeout == "function" ? clearTimeout : void 0, lv = typeof Promise == "function" ? Promise : void 0, av = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Br, T0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof lv < "u" ? function(e) {
    return lv.resolve(null).then(e).catch(A0);
  } : Br;
  function A0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ma(e) {
    return e === "head";
  }
  function nv(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), Gn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Zr(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Zr(l);
          for (var u = l.firstChild; u; ) {
            var c = u.nextSibling, d = u.nodeName;
            u[kn] || d === "SCRIPT" || d === "STYLE" || d === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = c;
          }
        } else
          l === "body" && Zr(e.ownerDocument.body);
      l = n;
    } while (l);
    Gn(t);
  }
  function uv(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function iv(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var n = a = 0; n < t.length; n++) {
          var u = t[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function cv(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function x0(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function qr(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return x0(t, l, e);
  }
  function N0(e) {
    return e.documentElement.clientHeight;
  }
  function C0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function O0(e, t, l, a, n, u, c, d, y) {
    var A = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var O = A.startViewTransition({
        update: function() {
          var _ = A.defaultView, N = _.navigation && _.navigation.transition, X = A.fonts.status;
          a();
          var $ = [];
          if (X === "loaded" && (N0(A), A.fonts.status === "loading" && $.push(A.fonts.ready)), X = $.length, e !== null)
            for (var me = e.suspenseyImages, T = 0, p = 0; p < me.length; p++) {
              var x = me[p];
              if (!x.complete) {
                var z = x.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < _.innerHeight && z.left < _.innerWidth) {
                  if (T += Ov(x), T > sc) {
                    $.length = X;
                    break;
                  }
                  x = new Promise(
                    C0.bind(x)
                  ), $.push(x);
                }
              }
            }
          if (0 < $.length)
            return _ = Promise.race([
              Promise.all($),
              new Promise(function(k) {
                return setTimeout(k, 500);
              })
            ]).then(n, n), (N ? Promise.allSettled([N.finished, _]) : _).then(u, u);
          if (n(), N)
            return N.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      A.__reactViewTransition = O;
      var R = [];
      return O.ready.then(
        function() {
          for (var _ = A.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < _.length; N++) {
            var X = _[N], $ = X.effect, me = $.pseudoElement;
            if (me != null && me.startsWith("::view-transition")) {
              R.push(X), X = $.getKeyframes();
              for (var T = me = void 0, p = !0, x = 0; x < X.length; x++) {
                var z = X[x], k = z.width;
                if (me === void 0) me = k;
                else if (me !== k) {
                  p = !1;
                  break;
                }
                if (k = z.height, T === void 0) T = k;
                else if (T !== k) {
                  p = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              p && me !== void 0 && T !== void 0 && ($.setKeyframes(X), p = getComputedStyle(
                $.target,
                $.pseudoElement
              ), p.width !== me || p.height !== T) && (p = X[0], p.width = me, p.height = T, p = X[X.length - 1], p.width = me, p.height = T, $.setKeyframes(X));
            }
          }
          c();
        },
        function(_) {
          A.__reactViewTransition === O && (A.__reactViewTransition = null);
          try {
            if (typeof _ == "object" && _ !== null)
              switch (_.name) {
                case "InvalidStateError":
                  (_.message === "View transition was skipped because document visibility state is hidden." || _.message === "Skipping view transition because document visibility state has become hidden." || _.message === "Skipping view transition because viewport size changed." || _.message === "Transition was aborted because of invalid state") && (_ = null);
              }
            _ !== null && y(_);
          } finally {
            a(), n(), c();
          }
        }
      ), O.finished.finally(function() {
        for (var _ = 0; _ < R.length; _++)
          R[_].cancel();
        A.__reactViewTransition === O && (A.__reactViewTransition = null), d();
      }), O;
    } catch {
      return a(), n(), c(), null;
    }
  }
  function ka(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ka.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : K({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ka.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === e && u.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, ka.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function sv(e) {
    return {
      name: e,
      group: new ka("group", e),
      imagePair: new ka("image-pair", e),
      old: new ka("old", e),
      new: new ka("new", e)
    };
  }
  function Qt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Qt.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (ov(u, e, t, l) === -1) {
        var c = this, d = t;
        l != null && typeof l != "boolean" && l.once === !0 && (d = function(y) {
          c.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, y) : t.handleEvent(y);
        }), a !== null && (n = c.removeEventListener.bind(
          c,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = wn(l), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: d,
          cleanup: n
        }), v(
          this._fragmentFiber.child,
          !1,
          M0,
          e,
          d,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function M0(e, t, l, a) {
    return Y(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Qt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = ov(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var u = n.cleanup;
      n = wn(n.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        D0,
        e,
        l,
        n
      ), a.splice(t, 1), u !== null && u();
    }
  };
  function D0(e, t, l, a) {
    return Y(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function wn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function rv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function ov(e, t, l, a) {
    if (e.length === 0) return -1;
    a = rv(a);
    for (var n = 0; n < e.length; n++) {
      var u = e[n];
      if (u.type === t && u.listener === l && rv(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Qt.prototype.dispatchEvent = function(e) {
    var t = C(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = Y(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            wn(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            wn(u.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Qt.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      fv,
      e,
      void 0,
      void 0
    );
  };
  function fv(e, t) {
    return e.tag === 6 ? !1 : (e = Y(e), V0(e, t));
  }
  Qt.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      Lr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !fv(t[l], e); l--) ;
  };
  function Lr(e, t) {
    return t.push(e), !1;
  }
  Qt.prototype.blur = function() {
    var e = C(
      this._fragmentFiber
    );
    e !== null && (e = Y(e), e = Mu(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      z0,
      e,
      void 0,
      void 0
    ));
  };
  function z0(e, t) {
    return e.tag === 6 ? !1 : (e = Y(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Qt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      R0,
      e,
      void 0,
      void 0
    );
  };
  function R0(e, t) {
    return e.tag === 6 || (e = Y(e), t.observe(e)), !1;
  }
  Qt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        U0,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < rl.length; l++) {
        var a = rl[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : rl[t++] = a;
      }
      rl.length = t;
    }
  };
  function U0(e, t) {
    return e.tag === 6 || (e = Y(e), t.unobserve(e)), !1;
  }
  var rl = [], Gr = !1;
  function w0(e, t, l) {
    rl.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Gr || (Gr = !0, X0(function() {
      Gr = !1;
      var a = rl;
      rl = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Qt.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      H0,
      e,
      void 0,
      void 0
    ), e;
  };
  function H0(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = Y(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Qt.prototype.getRootNode = function(e) {
    var t = C(
      this._fragmentFiber
    );
    return t === null ? this : Y(t).getRootNode(e);
  }, Qt.prototype.compareDocumentPosition = function(e) {
    var t = C(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    v(
      this._fragmentFiber.child,
      !1,
      Lr,
      l,
      void 0,
      void 0
    );
    var a = Y(t);
    if (l.length === 0) {
      if (l = a, D(this._fragmentFiber)) {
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
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(e);
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = G(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = Y(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = Y(l[0]), n = Y(l[l.length - 1]);
    var u = D(this._fragmentFiber) ? t.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(e), d = n.compareDocumentPosition(e), y = c & Node.DOCUMENT_POSITION_CONTAINED_BY || d & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return d = a && u && c & Node.DOCUMENT_POSITION_FOLLOWING && d & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || u && n === e || y || d ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !u && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || j0(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function j0(e, t, l, a, n) {
    var u = Na(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              l = !0;
              break e;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      e: {
        for (u = t, t = C(t); u !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === l) && (t = he(
      l,
      u,
      ve
    ), t === null ? t = !1 : (v(
      t,
      !0,
      ee,
      u,
      l
    ), u = I, I = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === a) && (t = he(
      a,
      u,
      ve
    ), t === null ? t = !1 : (v(
      t,
      !0,
      te,
      u,
      a
    ), u = I, w = I = null, t = u !== null)), t) : !1;
  }
  function dv(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Qt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      Lr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = G(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || C(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = Y(a), dv(e, l);
        return;
      }
      if (a = Y(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = Y(n), dv(n, l)) : Y(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function B0(e, t) {
    return e = Y(e), mv(e, t), !1;
  }
  function mv(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function vv(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          wn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(u) {
      for (var c = 0, d = 0; d < rl.length; d++) {
        var y = rl[d];
        (y.fragmentInstance !== t || y.observer !== u || y.instance !== e) && (rl[c++] = y);
      }
      rl.length = c, u.observe(e);
    }), mv(e, t));
  }
  function q0(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          wn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? w0(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Yr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Yr(l), Iu(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function L0(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[kn])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = el(e.nextSibling), e === null) break;
    }
    return null;
  }
  function G0(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = el(e.nextSibling), e === null)) return null;
    return e;
  }
  function hv(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = el(e.nextSibling), e === null)) return null;
    return e;
  }
  function Vr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Xr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Y0(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function el(e) {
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
  var Qr = null;
  function yv(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return el(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function gv(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function V0(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function X0(e) {
    av(function() {
      av(function(t) {
        return e(t);
      });
    });
  }
  function pv(e, t, l) {
    switch (t = Mu(l), e) {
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
  function bv(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && He(e, t, a, null, p0, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === dl && (e.onclick = null), Iu(e);
  }
  function Zr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Iu(e);
  }
  var tl = /* @__PURE__ */ new Map(), Sv = /* @__PURE__ */ new Set();
  function Du(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ll = se.d;
  se.d = {
    f: Q0,
    r: Z0,
    D: K0,
    C: k0,
    L: J0,
    m: $0,
    X: F0,
    S: I0,
    M: W0
  };
  function Q0() {
    var e = Ll.f(), t = Pi();
    return e || t;
  }
  function Z0(e) {
    var t = Wa(e);
    t !== null && t.tag === 5 && t.type === "form" ? _d(t) : Ll.r(e);
  }
  var Hn = typeof document > "u" ? null : document;
  function Ev(e, t, l) {
    var a = Hn;
    if (a && typeof t == "string" && t) {
      var n = kt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Sv.has(n) || (Sv.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), yt(t, "link", e), ut(t), a.head.appendChild(t)));
    }
  }
  function K0(e) {
    Ll.D(e), Ev("dns-prefetch", e, null);
  }
  function k0(e, t) {
    Ll.C(e, t), Ev("preconnect", e, t);
  }
  function J0(e, t, l) {
    Ll.L(e, t, l);
    var a = Hn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + kt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + kt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + kt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + kt(e) + '"]';
      var u = n;
      switch (t) {
        case "style":
          u = jn(e);
          break;
        case "script":
          u = Bn(e);
      }
      if (!(tl.has(u) || (e = K(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), tl.set(u, e), a.querySelector(n) !== null || t === "style" && a.querySelector(zu(u)) || t === "script" && a.querySelector(Ru(u))))) {
        var c = a.createElement("link");
        yt(c, "link", e), t === "style" && (c[$u] = !0, c.onload = c.onerror = function() {
          Uo(c);
        }), ut(c), a.head.appendChild(c);
      }
    }
  }
  function $0(e, t) {
    Ll.m(e, t);
    var l = Hn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + kt(a) + '"][href="' + kt(e) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Bn(e);
      }
      if (!tl.has(u) && (e = K({ rel: "modulepreload", href: e }, t), tl.set(u, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ru(u)))
              return;
        }
        a = l.createElement("link"), yt(a, "link", e), ut(a), l.head.appendChild(a);
      }
    }
  }
  function I0(e, t, l) {
    Ll.S(e, t, l);
    var a = Hn;
    if (a && e) {
      var n = Pa(a).hoistableStyles, u = jn(e);
      t = t || "default";
      var c = n.get(u);
      if (!c) {
        var d = { loading: 0, preload: null };
        if (c = a.querySelector(
          zu(u)
        ))
          d.loading = 5;
        else {
          e = K(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = tl.get(u)) && Kr(e, l);
          var y = c = a.createElement("link");
          ut(y), yt(y, "link", e), y._p = new Promise(function(A, O) {
            y.onload = A, y.onerror = O;
          }), y.addEventListener("load", function() {
            d.loading |= 1;
          }), y.addEventListener("error", function() {
            d.loading |= 2;
          }), d.loading |= 4, ic(c, t, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: d
        }, n.set(u, c);
      }
    }
  }
  function F0(e, t) {
    Ll.X(e, t);
    var l = Hn;
    if (l && e) {
      var a = Pa(l).hoistableScripts, n = Bn(e), u = a.get(n);
      u || (u = l.querySelector(Ru(n)), u || (e = K({ src: e, async: !0 }, t), (t = tl.get(n)) && kr(e, t), u = l.createElement("script"), ut(u), yt(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function W0(e, t) {
    Ll.M(e, t);
    var l = Hn;
    if (l && e) {
      var a = Pa(l).hoistableScripts, n = Bn(e), u = a.get(n);
      u || (u = l.querySelector(Ru(n)), u || (e = K({ src: e, async: !0, type: "module" }, t), (t = tl.get(n)) && kr(e, t), u = l.createElement("script"), ut(u), yt(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function _v(e, t, l, a) {
    var n = (n = al.current) ? Du(n) : null;
    if (!n) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = jn(l.href), t = Pa(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = jn(l.href);
          var u = Pa(
            n
          ).hoistableStyles, c = u.get(e);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, c), (u = n.querySelector(
            zu(e)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = tl.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, tl.set(e, u)), P0(
            n,
            e,
            u,
            c.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return c;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Bn(l), t = Pa(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function jn(e) {
    return 'href="' + kt(e) + '"';
  }
  function zu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Tv(e) {
    return K({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function P0(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[$u] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[$u] = !0, t.onload = t.onerror = Uo.bind(null, t), yt(t, "link", l), ut(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Bn(e) {
    return '[src="' + kt(e) + '"]';
  }
  function Ru(e) {
    return "script[async]" + e;
  }
  function Av(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + kt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, ut(a), a;
          var n = K({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), ut(a), yt(a, "style", n), ic(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = jn(l.href);
          var u = e.querySelector(
            zu(n)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, ut(u), u;
          a = Tv(l), (n = tl.get(n)) && Kr(a, n), u = (e.ownerDocument || e).createElement("link"), ut(u);
          var c = u;
          return c._p = new Promise(function(d, y) {
            c.onload = d, c.onerror = y;
          }), yt(u, "link", a), t.state.loading |= 4, ic(u, l.precedence, e), t.instance = u;
        case "script":
          return u = Bn(l.src), (n = e.querySelector(
            Ru(u)
          )) ? (t.instance = n, ut(n), n) : (a = l, (n = tl.get(u)) && (a = K({}, l), kr(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), ut(n), yt(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, ic(a, l.precedence, e));
    return t.instance;
  }
  function ic(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, c = 0; c < a.length; c++) {
      var d = a[c];
      if (d.dataset.precedence === t) u = d;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Kr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function kr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var cc = null;
  function xv(e, t, l) {
    if (cc === null) {
      var a = /* @__PURE__ */ new Map(), n = cc = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = cc, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[kn] || u[ft] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(t) || "";
        c = e + c;
        var d = a.get(c);
        d ? d.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function Jr(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function eg(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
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
  function Nv(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Cv(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Ov(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Mv(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Ov(t), e.suspenseyImages.push(t)), e = ag.bind(e), t.decode().then(e, e));
  }
  function tg(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = jn(a.href), u = t.querySelector(
          zu(n)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Uu.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, ut(u);
          return;
        }
        u = t.ownerDocument || t, a = Tv(a), (n = tl.get(n)) && Kr(a, n), u = u.createElement("link"), ut(u);
        var c = u;
        c._p = new Promise(function(d, y) {
          c.onload = d, c.onerror = y;
        }), yt(u, "link", a), l.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Uu.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var sc = 0;
  function lg(e, t) {
    return e.stylesheets && e.count === 0 && oc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && oc(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && sc === 0 && (sc = 62500 * S0());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && oc(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > sc ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Dv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) oc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Uu() {
    this.count--, Dv(this);
  }
  function ag() {
    this.imgCount--, Dv(this);
  }
  var rc = null;
  function oc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, rc = /* @__PURE__ */ new Map(), t.forEach(ng, e), rc = null, Uu.call(e));
  }
  function ng(e, t) {
    if (!(t.state.loading & 4)) {
      var l = rc.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), rc.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c), a = c);
        }
        a && l.set(null, a);
      }
      n = t.instance, c = n.getAttribute("data-precedence"), u = l.get(c) || a, u === a && l.set(null, n), l.set(c, n), this.count++, a = Uu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var qn = {
    $$typeof: Se,
    Provider: null,
    Consumer: null,
    _currentValue: Zt,
    _currentValue2: Zt,
    _threadCount: 0
  };
  function ug(e, t, l, a, n, u, c, d, y) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Oc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Oc(0), this.hiddenUpdates = Oc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = y, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function zv(e, t, l, a, n, u, c, d, y, A, O, R) {
    return e = new ug(
      e,
      t,
      l,
      c,
      y,
      A,
      O,
      R,
      d
    ), t = 1, u === !0 && (t |= 24), u = Mt(3, null, null, t), e.current = u, u.stateNode = e, t = rs(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, ms(u), e;
  }
  function Rv(e) {
    return e ? (e = on, e) : on;
  }
  function Uv(e, t, l, a, n, u) {
    n = Rv(n), a.context === null ? a.context = n : a.pendingContext = n, a = ta(t), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = la(e, a, t), l !== null && (Ut(l, e, t), ou(l, e, t));
  }
  function wv(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function $r(e, t) {
    wv(e, t), (e = e.alternate) && wv(e, t);
  }
  function Hv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Da(e, 67108864);
      t !== null && Ut(t, e, 67108864), $r(e, 67108864);
    }
  }
  function jv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Xt();
      t = Mc(t);
      var l = Da(e, t);
      l !== null && Ut(l, e, t), $r(e, t);
    }
  }
  var Ln = !0;
  function ig(e, t, l, a) {
    var n = W.T;
    W.T = null;
    var u = se.p;
    try {
      se.p = 2, Ir(e, t, l, a);
    } finally {
      se.p = u, W.T = n;
    }
  }
  function cg(e, t, l, a) {
    var n = W.T;
    W.T = null;
    var u = se.p;
    try {
      se.p = 8, Ir(e, t, l, a);
    } finally {
      se.p = u, W.T = n;
    }
  }
  function Ir(e, t, l, a) {
    if (Ln) {
      var n = Fr(a);
      if (n === null)
        zr(
          e,
          t,
          a,
          fc,
          l
        ), qv(e, a);
      else if (rg(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (qv(e, a), t & 4 && -1 < sg.indexOf(e)) {
        for (; n !== null; ) {
          var u = Wa(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = xa(u.pendingLanes);
                  if (c !== 0) {
                    var d = u;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; c; ) {
                      var y = 1 << 31 - jt(c);
                      d.entanglements[1] |= y, c &= ~y;
                    }
                    _l(u), (De & 6) === 0 && (Ii = ot() + 500, Nu(0));
                  }
                }
                break;
              case 31:
              case 13:
                d = Da(u, 2), d !== null && Ut(d, u, 2), Pi(), $r(u, 2);
            }
          if (u = Fr(a), u === null && zr(
            e,
            t,
            a,
            fc,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        zr(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Fr(e) {
    return e = jc(e), Wr(e);
  }
  var fc = null;
  function Wr(e) {
    if (fc = null, e = Na(e), e !== null) {
      var t = m(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = b(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return fc = e, null;
  }
  function Bv(e) {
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
        switch (Vn()) {
          case Xn:
            return 2;
          case fl:
            return 8;
          case Ct:
          case Ia:
            return 32;
          case Qn:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Pr = !1, va = null, ha = null, ya = null, wu = /* @__PURE__ */ new Map(), Hu = /* @__PURE__ */ new Map(), ga = [], sg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function qv(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        va = null;
        break;
      case "dragenter":
      case "dragleave":
        ha = null;
        break;
      case "mouseover":
      case "mouseout":
        ya = null;
        break;
      case "pointerover":
      case "pointerout":
        wu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Hu.delete(t.pointerId);
    }
  }
  function ju(e, t, l, a, n, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, t !== null && (t = Wa(t), t !== null && Hv(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function rg(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return va = ju(
          va,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return ha = ju(
          ha,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ya = ju(
          ya,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return wu.set(
          u,
          ju(
            wu.get(u) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, Hu.set(
          u,
          ju(
            Hu.get(u) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Lv(e) {
    var t = Na(e.target);
    if (t !== null) {
      var l = m(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = g(l), t !== null) {
            e.blockedOn = t, Do(e.priority, function() {
              jv(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = b(l), t !== null) {
            e.blockedOn = t, Do(e.priority, function() {
              jv(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function dc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Fr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Hc = a, l.target.dispatchEvent(a), Hc = null;
      } else
        return t = Wa(l), t !== null && Hv(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Gv(e, t, l) {
    dc(e) && l.delete(t);
  }
  function og() {
    Pr = !1, va !== null && dc(va) && (va = null), ha !== null && dc(ha) && (ha = null), ya !== null && dc(ya) && (ya = null), wu.forEach(Gv), Hu.forEach(Gv);
  }
  function mc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Pr || (Pr = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      og
    )));
  }
  var vc = null;
  function Yv(e) {
    vc !== e && (vc = e, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        vc === e && (vc = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Wr(a || l) === null)
              continue;
            break;
          }
          var u = Wa(l);
          u !== null && (e.splice(t, 3), t -= 3, ws(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function Gn(e) {
    function t(y) {
      return mc(y, e);
    }
    va !== null && mc(va, e), ha !== null && mc(ha, e), ya !== null && mc(ya, e), wu.forEach(t), Hu.forEach(t);
    for (var l = 0; l < ga.length; l++) {
      var a = ga[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ga.length && (l = ga[0], l.blockedOn === null); )
      Lv(l), l.blockedOn === null && ga.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], c = n[Ot] || null;
        if (typeof u == "function")
          c || Yv(l);
        else if (c) {
          var d = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, c = u[Ot] || null)
              d = c.formAction;
            else if (Wr(n) !== null) continue;
          } else d = c.action;
          typeof d == "function" ? l[a + 1] = d : (l.splice(a, 3), a -= 3), Yv(l);
        }
      }
  }
  function Vv() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return n = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function eo(e) {
    this._internalRoot = e;
  }
  hc.prototype.render = eo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var l = t.current, a = Xt();
    Uv(l, a, e, t, null, null);
  }, hc.prototype.unmount = eo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Uv(e.current, 2, null, e, null, null), Pi(), t[Fa] = null;
    }
  };
  function hc(e) {
    this._internalRoot = e;
  }
  hc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Mo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ga.length && t !== 0 && t < ga[l].priority; l++) ;
      ga.splice(l, 0, e), l === 0 && Lv(e);
    }
  };
  var Xv = o.version;
  if (Xv !== "19.3.1")
    throw Error(
      r(
        527,
        Xv,
        "19.3.1"
      )
    );
  se.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = M(t), e = e !== null ? h(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var fg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var yc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!yc.isDisabled && yc.supportsFiber)
      try {
        Et = yc.inject(
          fg
        ), tt = yc;
      } catch {
      }
  }
  return Lu.createRoot = function(e, t) {
    if (!f(e)) throw Error(r(299));
    var l = !1, a = "", n = Rd, u = Ud, c = wd;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = zv(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      c,
      Vv
    ), e[Fa] = t.current, Dr(e), new eo(t);
  }, Lu.hydrateRoot = function(e, t, l) {
    if (!f(e)) throw Error(r(299));
    var a = !1, n = "", u = Rd, c = Ud, d = wd, y = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (c = l.onCaughtError), l.onRecoverableError !== void 0 && (d = l.onRecoverableError), l.formState !== void 0 && (y = l.formState)), t = zv(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      y,
      u,
      c,
      d,
      Vv
    ), t.context = Rv(null), l = t.current, a = Xt(), a = Mc(a), n = ta(a), n.callback = null, la(l, n, a), l = a, t.current.lanes = l, Kn(t, l), _l(t), e[Fa] = t.current, Dr(e), new hc(t);
  }, Lu.version = "19.3.1", Lu;
}
var nh;
function ab() {
  if (nh) return so.exports;
  nh = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return i(), so.exports = lb(), so.exports;
}
var nb = ab();
const ub = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}", ib = 24;
function cb(i) {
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
function sb(i) {
  var H;
  const [o, s] = ll.useState(i.initialExpanded ?? !1), [r, f] = ll.useState(!1), [m, g] = ll.useState(!1), [b, S] = ll.useState(!1), [M, h] = ll.useState(""), [v, C] = ll.useState(
    i.initialMessages ?? [
      {
        id: "m3-boot",
        role: "system",
        text: "MVU Core Studio Shadow DOM Shell ready."
      }
    ]
  ), D = ll.useMemo(() => Yp(), []), G = ll.useRef(null), V = i.messages ?? v, Y = Math.max(4, i.visibleWindowSize ?? ib), I = m ? 0 : Math.max(0, V.length - Y), w = I > 0 ? V.slice(V.length - Y) : V, ee = i.syncStatus ?? "idle", te = cb(ee), ve = ee === "sync_failed" || V.some((U) => U.role === "assistant" && U.status === "sync_failed"), he = (H = [...V].reverse().find((U) => U.role === "assistant" && U.status === "sync_failed")) == null ? void 0 : H.turnUid;
  ll.useEffect(() => {
    i.registerController({
      setExpanded: (U) => {
        var Z;
        s(U), (Z = i.onExpandChange) == null || Z.call(i, U);
      },
      clearMarkdownCache: () => {
        D.clear();
      }
    });
  }, [i.registerController, i.onExpandChange, D]), ll.useEffect(() => {
    if (!o) return;
    const U = window.visualViewport;
    if (!U) return;
    let Z = 0;
    const re = () => {
      Z = 0;
      const Se = G.current;
      Se && (Se.style.height = `${Math.round(U.height)}px`, Se.style.top = `${Math.round(U.offsetTop)}px`);
    }, Oe = () => {
      Z === 0 && (Z = window.requestAnimationFrame(re));
    };
    return re(), U.addEventListener("resize", Oe), U.addEventListener("scroll", Oe), () => {
      U.removeEventListener("resize", Oe), U.removeEventListener("scroll", Oe), Z !== 0 && window.cancelAnimationFrame(Z);
    };
  }, [o]);
  const K = (U) => {
    var Z;
    s(U), U || f(!1), (Z = i.onExpandChange) == null || Z.call(i, U);
  }, ie = () => {
    var Z;
    const U = M.trim();
    U && (i.messages || C((re) => [
      ...re,
      { id: `msg-${Date.now()}-${re.length}`, role: "user", text: U }
    ]), h(""), (Z = i.onSend) == null || Z.call(i, U));
  }, Be = (U) => {
    wp({
      key: U.key,
      shiftKey: U.shiftKey,
      isComposing: U.nativeEvent.isComposing,
      keyCode: U.keyCode,
      isCoarsePointer: Hp(),
      externalKeyboardEnterSend: b
    }) && (U.preventDefault(), ie());
  };
  if (!o) {
    const U = ee === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : ee === "stale" || ee === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ j.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "aria-label": "Open MVU Core Studio",
        onClick: () => K(!0),
        children: [
          /* @__PURE__ */ j.jsx("span", { className: U }),
          /* @__PURE__ */ j.jsx("span", { children: "MVU" })
        ]
      }
    );
  }
  return /* @__PURE__ */ j.jsxs("div", { ref: G, className: "mvu-overlay", "data-mvu-overlay": "true", children: [
    /* @__PURE__ */ j.jsxs("header", { className: "mvu-header", children: [
      /* @__PURE__ */ j.jsxs("div", { className: "mvu-title-group", children: [
        /* @__PURE__ */ j.jsxs("div", { className: "mvu-title-row", children: [
          /* @__PURE__ */ j.jsx("h1", { className: "mvu-title", children: "MVU Core Studio" }),
          /* @__PURE__ */ j.jsx(
            "span",
            {
              className: `mvu-pill mvu-pill-${te.tone}`,
              "data-mvu-sync-badge": ee,
              children: te.label
            }
          )
        ] }),
        /* @__PURE__ */ j.jsx("p", { className: "mvu-subtitle", children: i.hostLabel })
      ] }),
      /* @__PURE__ */ j.jsxs("div", { className: "mvu-header-actions", children: [
        ve && i.onRetryFailed ? /* @__PURE__ */ j.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm mvu-btn-danger",
            "data-mvu-retry-badge": "true",
            onClick: () => {
              var U;
              return (U = i.onRetryFailed) == null ? void 0 : U.call(i, he);
            },
            children: "重试"
          }
        ) : null,
        /* @__PURE__ */ j.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm",
            "data-mvu-drawer-open": "true",
            onClick: () => f(!0),
            children: "抽屉"
          }
        ),
        /* @__PURE__ */ j.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm",
            "data-mvu-collapse": "true",
            onClick: () => K(!1),
            children: "返回酒馆"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ j.jsx(
      Xp,
      {
        summary: i.stageSummary ?? "等待状态初始化…",
        ...i.stageCues ? { cues: i.stageCues } : {},
        ...i.budgetWarning !== void 0 ? { budgetWarning: i.budgetWarning } : {},
        ...i.walNotice !== void 0 ? { walNotice: i.walNotice } : {}
      }
    ),
    /* @__PURE__ */ j.jsxs("main", { className: "mvu-feed", "data-mvu-feed": "true", children: [
      I > 0 ? /* @__PURE__ */ j.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ j.jsxs(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-sm",
          "data-mvu-expand-history": "true",
          onClick: () => g(!0),
          children: [
            "展开更早 ",
            I,
            " 条剧情"
          ]
        }
      ) }) : m && V.length > Y ? /* @__PURE__ */ j.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ j.jsxs(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-sm",
          "data-mvu-collapse-history": "true",
          onClick: () => g(!1),
          children: [
            "收起历史剧情（仅看最近 ",
            Y,
            " 条）"
          ]
        }
      ) }) : null,
      w.map((U) => {
        const Z = U.role === "user" ? "mvu-card mvu-card-user" : U.status === "sync_failed" ? "mvu-card mvu-card-failed" : "mvu-card";
        return /* @__PURE__ */ j.jsxs("article", { className: Z, "data-mvu-msg-role": U.role, children: [
          /* @__PURE__ */ j.jsxs("div", { className: "mvu-card-meta", children: [
            /* @__PURE__ */ j.jsx("span", { children: U.role }),
            U.status && U.role === "assistant" ? /* @__PURE__ */ j.jsx("span", { children: U.status === "sync_failed" && i.onRetryFailed ? /* @__PURE__ */ j.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                onClick: () => {
                  var re;
                  return (re = i.onRetryFailed) == null ? void 0 : re.call(i, U.turnUid);
                },
                children: "同步失败 · 重试"
              }
            ) : U.status }) : null
          ] }),
          /* @__PURE__ */ j.jsx(Vp, { text: U.text, cache: D })
        ] }, U.id);
      })
    ] }),
    /* @__PURE__ */ j.jsxs("footer", { className: "mvu-composer", children: [
      i.onSwipe ? /* @__PURE__ */ j.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn",
          "data-mvu-swipe": "true",
          onClick: i.onSwipe,
          children: "重刷"
        }
      ) : null,
      /* @__PURE__ */ j.jsx(
        "textarea",
        {
          className: "mvu-textarea",
          "data-mvu-input": "true",
          rows: 2,
          value: M,
          placeholder: "输入行动指令…",
          onChange: (U) => h(U.target.value),
          onKeyDown: Be
        }
      ),
      /* @__PURE__ */ j.jsx(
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
    /* @__PURE__ */ j.jsx(
      Qp,
      {
        open: r,
        onClose: () => f(!1),
        ...i.pluginSummaries ? { pluginSummaries: i.pluginSummaries } : {},
        ...i.circuitStates ? { circuitStates: i.circuitStates } : {},
        ...i.onResetCircuit ? { onResetCircuit: i.onResetCircuit } : {},
        ...i.diagnostics ? { diagnostics: i.diagnostics } : {},
        ...i.onClearDiagnostics ? { onClearDiagnostics: i.onClearDiagnostics } : {},
        ...i.walNotice !== void 0 ? { walNotice: i.walNotice } : {},
        externalKeyboardEnterSend: b,
        onToggleExternalKeyboardEnterSend: S
      }
    )
  ] });
}
function rb(i, o) {
  const s = document.createElement("div");
  s.id = "mvu-core-studio-shadow-host", s.setAttribute("data-mvu-shadow-host", "true"), i.appendChild(s);
  const r = s.attachShadow({ mode: "open" }), f = document.createElement("style");
  f.textContent = ub, r.appendChild(f);
  const m = document.createElement("div");
  m.setAttribute("data-mvu-root", "true"), r.appendChild(m);
  const g = (C) => {
    C.stopPropagation();
  };
  s.addEventListener("keydown", g, !1), s.addEventListener("keyup", g, !1), s.addEventListener("keypress", g, !1);
  let b = {
    setExpanded: () => {
    },
    clearMarkdownCache: () => {
    }
  }, S = { ...o };
  const M = nb.createRoot(m), h = () => {
    M.render(
      /* @__PURE__ */ j.jsx(
        sb,
        {
          ...S,
          registerController: (C) => {
            b = C;
          }
        }
      )
    );
  };
  h();
  let v = !1;
  return {
    hostElement: s,
    shadowRoot: r,
    setExpanded(C) {
      v || b.setExpanded(C);
    },
    update(C) {
      v || (S = { ...S, ...C }, h());
    },
    dispose() {
      v || (v = !0, b.clearMarkdownCache(), s.removeEventListener("keydown", g, !1), s.removeEventListener("keyup", g, !1), s.removeEventListener("keypress", g, !1), M.unmount(), s.remove());
    }
  };
}
const ob = "neutral-card-stage-v1";
function fb(i) {
  const o = i.tags && i.tags.length > 0 ? `[${i.tags.join("/")}]` : `[${i.type}]`, s = i.actors.length > 0 ? i.actors.join(",") : "scene", r = Object.entries(i.deltas).map(([f, m]) => `${f}=${String(m)}`).join(" ");
  return `${o} ${s}${r ? ` (${r})` : ""}`;
}
function Eh(i = 12) {
  const o = Math.max(1, i);
  let s = null;
  const r = [];
  let f = 0;
  return {
    id: ob,
    name: "Neutral Card Stage (V1)",
    socketVersion: yg,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !1,
      supportsAnimatedTransitions: !1
    },
    onFrame(m) {
      s = m;
    },
    onCues(m, g) {
      for (const b of m)
        f++, r.push({
          seq: f,
          worldId: g.worldId,
          cue: b,
          headline: fb(b)
        });
      r.length > o && r.splice(0, r.length - o);
    },
    reset() {
      s = null, r.length = 0;
    },
    dispose() {
      s = null, r.length = 0;
    },
    getLatestFrame: () => s,
    getCueLog: () => [...r]
  };
}
function db(i = Eh()) {
  const o = /* @__PURE__ */ new Map();
  o.set(i.id, i);
  let s = i.id;
  const r = () => o.get(s) ?? i;
  return {
    register(f) {
      o.set(f.id, f);
    },
    setActive(f) {
      return o.has(f) ? (s = f, !0) : !1;
    },
    getActive: r,
    listIds() {
      return [...o.keys()];
    },
    dispatchFrame(f) {
      var m, g;
      try {
        (g = (m = r()).onFrame) == null || g.call(m, f);
      } catch {
      }
    },
    dispatchCues(f, m) {
      var g, b;
      if (f.length !== 0)
        try {
          (b = (g = r()).onCues) == null || b.call(g, f, m);
        } catch {
        }
    },
    resetActive() {
      var f, m;
      try {
        (m = (f = r()).reset) == null || m.call(f);
      } catch {
      }
    },
    disposeAll() {
      var f;
      for (const m of o.values())
        try {
          (f = m.dispose) == null || f.call(m);
        } catch {
        }
      o.clear();
    }
  };
}
const mb = {
  subApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1
}, _h = /* @__PURE__ */ new WeakMap();
function uh() {
  if (typeof globalThis.AbortController != "function")
    return Eo();
  const i = new globalThis.AbortController(), o = /* @__PURE__ */ new Map(), s = {
    get aborted() {
      return i.signal.aborted;
    },
    get reason() {
      return i.signal.reason;
    },
    addEventListener(r, f) {
      const m = () => f();
      o.set(f, m), i.signal.addEventListener("abort", m, { once: !0 });
    },
    removeEventListener(r, f) {
      const m = o.get(f);
      m && (i.signal.removeEventListener("abort", m), o.delete(f));
    }
  };
  return _h.set(s, i.signal), {
    signal: s,
    abort(r) {
      i.abort(r);
    }
  };
}
function vb(i) {
  return _h.get(i);
}
function wt(i) {
  return typeof i != "object" || i === null || Array.isArray(i) ? null : Object.prototype.toString.call(i) === "[object Object]" ? i : null;
}
function _c(i, o) {
  if (!i) return;
  const s = i[o];
  return typeof s == "string" && s.trim().length > 0 ? s.trim() : void 0;
}
function Th(i) {
  const o = wt(i.extensionSettings), s = wt(o == null ? void 0 : o[Tc]);
  if (!s) return mb;
  const r = typeof s.subApiProfileId == "string" ? s.subApiProfileId.trim() : "", f = !!s.externalKeyboardEnterSend, m = wt(s.expandedByCharacter), g = {};
  if (m)
    for (const [b, S] of Object.entries(m))
      typeof S == "boolean" && (g[b] = S);
  return {
    subApiProfileId: r,
    expandedByCharacter: g,
    externalKeyboardEnterSend: f
  };
}
function hb(i, o) {
  const s = Th(i), r = {
    subApiProfileId: o.subApiProfileId ?? s.subApiProfileId,
    expandedByCharacter: o.expandedByCharacter ?? s.expandedByCharacter,
    externalKeyboardEnterSend: o.externalKeyboardEnterSend ?? s.externalKeyboardEnterSend
  }, f = wt(i.extensionSettings);
  return f && (f[Tc] = {
    subApiProfileId: r.subApiProfileId,
    expandedByCharacter: { ...r.expandedByCharacter },
    externalKeyboardEnterSend: r.externalKeyboardEnterSend
  }), typeof i.saveSettingsDebounced == "function" && i.saveSettingsDebounced(), r;
}
function ih(i) {
  return typeof i.characterId == "number" || typeof i.characterId == "string" ? String(i.characterId) : "default";
}
function mo(i, o, s) {
  let r = o;
  if (r === void 0 && Array.isArray(i.characters) && i.characterId !== void 0) {
    const g = typeof i.characterId == "number" ? i.characterId : Number.parseInt(i.characterId, 10);
    Number.isInteger(g) && g >= 0 && g < i.characters.length && (r = i.characters[g]);
  }
  const f = r !== void 0 ? kg(r) : null, m = s !== void 0 ? Jg(s) : null;
  return $g({
    ...f && f.ok ? { card: f.data } : {},
    ...m && m.ok ? { worldbook: m.data } : {}
  });
}
function yb(i, o) {
  const s = _c(i, "mvu_state_payload");
  return s ? o.decode(s) : null;
}
function gb(i, o, s) {
  const r = [], f = [], m = [], g = /* @__PURE__ */ new Map(), b = [];
  for (let S = 0; S < i.length; S++) {
    const M = i[S];
    if (!M) continue;
    const h = M.is_system ? "system" : M.is_user ? "user" : "assistant", v = typeof M.send_date == "string" ? M.send_date : "", C = typeof M.mes == "string" ? M.mes : "", D = wt(M.extra);
    let G = _c(D, "mvu_turn_uid");
    if (!G && Array.isArray(M.swipe_info))
      for (const H of M.swipe_info) {
        const U = wt(H == null ? void 0 : H.extra), Z = _c(U, "mvu_turn_uid");
        if (Z) {
          G = Z;
          break;
        }
      }
    if (G || (G = Qv("turn", `${s}|${S}|${v}`)), h !== "assistant") {
      const H = {
        turnUid: G,
        role: h,
        status: "idle",
        content: C,
        state: null,
        sendDate: v
      };
      r.push(H), g.set(G, S), m.push({
        id: `${G}-${S}`,
        role: h,
        text: C,
        turnUid: G
      });
      continue;
    }
    const V = Array.isArray(M.swipes) && M.swipes.length > 0 ? M.swipes : [C], Y = typeof M.swipe_id == "number" && M.swipe_id >= 0 && M.swipe_id < V.length ? M.swipe_id : 0, I = /* @__PURE__ */ new Set(), w = [], ee = [];
    for (let H = 0; H < V.length; H++) {
      const U = V[H] ?? "", Z = Array.isArray(M.swipe_info) ? M.swipe_info[H] : void 0, re = wt(Z == null ? void 0 : Z.extra) ?? (H === Y ? D : null), Oe = typeof (Z == null ? void 0 : Z.send_date) == "string" && Z.send_date.length > 0 ? Z.send_date : v;
      let L = _c(re, "mvu_swipe_uid") ?? "", Q = !1;
      (!L || I.has(L)) && (L && I.has(L) && (Q = !0, b.push(S)), L = Qv(
        "swipe",
        `${G}|${H}|${Oe}|${Tl(U)}`
      )), I.add(L);
      let J = Q ? null : yb(re, o);
      const ne = Tl(U);
      let F = "idle";
      J ? J.meta.contentFingerprint !== ne ? F = "stale" : F = J.meta.status : Q && (F = "syncing_state", J = null), w.push({
        swipeUid: L,
        mirroredTurnUid: G,
        sendDate: Oe,
        content: U,
        contentFingerprint: ne,
        status: F,
        state: J
      }), ee.push({
        swipeIndex: H,
        sendDate: Oe,
        content: U,
        existingEnvelope: J
      });
    }
    const te = w[Y] ?? w[0], ve = te ? te.content : C, he = te ? te.state : null, K = te ? te.status : "idle", ie = te ? te.swipeUid : `${G}_s0`, Be = {
      turnUid: G,
      role: "assistant",
      status: K,
      content: ve,
      state: he,
      activeSwipeUid: ie,
      sendDate: (te == null ? void 0 : te.sendDate) ?? v,
      swipes: w
    };
    r.push(Be), g.set(G, S), f.push({
      messageIndex: S,
      role: "assistant",
      sendDate: (te == null ? void 0 : te.sendDate) ?? v,
      content: ve,
      activeSwipeIndex: Y,
      swipes: ee,
      existingEnvelope: he
    }), m.push({
      id: `${G}-${ie}`,
      role: "assistant",
      text: ve,
      turnUid: G,
      status: K
    });
  }
  return {
    floors: r,
    hostSnapshots: f,
    shellMessages: m,
    floorIndexToMessageIndex: g,
    detectedShallowCopyIndices: b
  };
}
function ch(i, o, s) {
  var h;
  let r, f = 0;
  if (o.state) {
    const v = s.encode(o.state);
    if (!v.ok)
      return { ok: !1, reason: v.detail ?? v.reason ?? "ENCODE_FAILED" };
    r = v.payload, f = v.byteLength;
  }
  const m = o.activeSwipeUid ?? `${o.turnUid}_s0`, g = Tg(o.turnUid, m, r);
  wt(i.extra) || (i.extra = {});
  const b = wt(i.extra);
  b && (b.mvu_turn_uid = g.mvu_turn_uid, b.mvu_swipe_uid = g.mvu_swipe_uid, g.mvu_state_payload !== void 0 ? b.mvu_state_payload = g.mvu_state_payload : delete b.mvu_state_payload);
  const S = Array.isArray(i.swipes) ? i.swipes.length : 0, M = typeof i.swipe_id == "number" && i.swipe_id >= 0 ? i.swipe_id : 0;
  if (S > 0 || Array.isArray(i.swipe_info)) {
    const v = Math.max(S, ((h = i.swipe_info) == null ? void 0 : h.length) ?? 0, M + 1);
    Array.isArray(i.swipe_info) || (i.swipe_info = []);
    for (let C = 0; C < v; C++) {
      i.swipe_info[C] || (i.swipe_info[C] = {});
      const D = i.swipe_info[C];
      if (!D) continue;
      wt(D.extra) || (D.extra = {});
      const G = wt(D.extra);
      G && (G.mvu_turn_uid = o.turnUid, C === M && (G.mvu_swipe_uid = g.mvu_swipe_uid, g.mvu_state_payload !== void 0 ? G.mvu_state_payload = g.mvu_state_payload : delete G.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: f };
}
function pb(i) {
  if (typeof i == "string") return i;
  const o = wt(i);
  if (!o) return "";
  if (typeof o.content == "string") return o.content;
  if (typeof o.text == "string") return o.text;
  if (Array.isArray(o.choices) && o.choices.length > 0) {
    const s = wt(o.choices[0]), r = wt(s == null ? void 0 : s.message);
    if (typeof (r == null ? void 0 : r.content) == "string") return r.content;
    if (typeof (s == null ? void 0 : s.text) == "string") return s.text;
  }
  return "";
}
function bb(i) {
  return async (o) => {
    if (o.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const s = i.getFreshContext(), f = i.getSettings().subApiProfileId;
    if (f.length > 0 && s.ConnectionManagerRequestService && typeof s.ConnectionManagerRequestService.sendRequest == "function") {
      const g = vb(o.signal), b = {
        stream: !1,
        extractData: !0,
        includePreset: !1,
        ...g ? { signal: g } : {}
      }, S = await s.ConnectionManagerRequestService.sendRequest(
        f,
        [
          { role: "system", content: o.systemPrompt },
          { role: "user", content: o.userPrompt }
        ],
        512,
        b
      );
      return {
        rawText: pb(S),
        channel: "connection_manager"
      };
    }
    const m = s.generateQuietPrompt;
    if (typeof m == "function") {
      const g = await i.runWithQuietReentrancyGuard(
        () => m({
          quietPrompt: `${o.systemPrompt}

${o.userPrompt}`,
          quietToLoud: !1,
          skipWIAN: !0
        })
      );
      return {
        rawText: typeof g == "string" ? g : "",
        channel: "quiet_fallback"
      };
    }
    throw new Error("No SillyTavern sub-API transport available (ConnectionManagerRequestService / generateQuietPrompt missing)");
  };
}
function Sb(i) {
  return i === "swipe" || i === "regenerate" || i === "continue" || i === "impersonate" ? i : "normal";
}
function Eb(i) {
  return i.eventTypes ?? i.event_types ?? {};
}
function _b() {
  return {
    now: () => Date.now(),
    setTimeout: (i, o) => globalThis.setTimeout(i, o),
    clearTimeout: (i) => {
      typeof i == "number" && globalThis.clearTimeout(i);
    }
  };
}
function pc(i) {
  return typeof i == "number" && Number.isInteger(i) && i >= 0 ? i : typeof i == "string" && /^\d+$/.test(i) ? Number.parseInt(i, 10) : null;
}
function Tb(i, o) {
  const s = typeof i == "function" ? i : () => i, r = o && typeof o == "object" && "nodeType" in o ? { mountTarget: o } : o ?? {}, f = Tc, m = r.scheduler ?? _b(), g = xc(), b = s();
  let S = mo(b);
  const M = rh({
    createAbortController: uh
  }), h = Ug({
    world: S,
    codec: g,
    tokenManager: M
  }), v = bh(), C = Fp(), D = db(Eh()), G = /* @__PURE__ */ new Map(), V = [];
  let Y = 0, I = !1, w = [], ee = /* @__PURE__ */ new Map(), te = [], ve = [], he = !1, K = "idle", ie = `WAL 就绪 (${C.getBackend()})`;
  const Be = async (B) => {
    Y++;
    try {
      return await B();
    } finally {
      Y--;
    }
  }, H = () => Th(s()), U = (B) => hb(s(), B), Z = bb({
    getFreshContext: s,
    getSettings: H,
    runWithQuietReentrancyGuard: Be
  }), re = xp({
    scheduler: m,
    createAbortController: uh,
    requestSubApi: Z,
    debounceMs: r.debounceMs ?? Ac,
    ...r.timeoutMs !== void 0 ? { timeoutMs: r.timeoutMs } : {},
    ...r.maxRetries !== void 0 ? { maxRetries: r.maxRetries } : {},
    diagnostics: v,
    validateToken: (B) => M.validate(B)
  }), Oe = (B) => {
    const P = s();
    typeof P.setExtensionPrompt == "function" && P.setExtensionPrompt(f, B, 1, 0);
  }, Se = (B) => {
    if (h.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const P = h.formatSummaries(B), oe = Object.values(P).filter((xe) => xe.length > 0);
    return oe.length > 0 ? oe.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, L = () => {
    const B = Sc(w, "normal", w.length);
    return Se(B.ancestorState);
  }, Q = () => {
    const B = Sc(w, "normal", w.length);
    return h.formatSummaries(B.ancestorState);
  }, J = () => Object.values(h.getCircuitStates());
  let ne = null;
  const F = () => {
    const B = L();
    D.dispatchFrame({
      world: S,
      summary: B,
      cues: ve,
      budgetWarning: he,
      walNotice: ie
    }), ne == null || ne.update({
      messages: [...te],
      stageSummary: B,
      stageCues: ve,
      budgetWarning: he,
      syncStatus: K,
      pluginSummaries: Q(),
      circuitStates: J(),
      diagnostics: v.list(),
      walNotice: ie
    });
  }, Qe = () => {
    te = w.map((B, P) => ({
      id: `${B.turnUid}-${B.activeSwipeUid ?? P}`,
      role: B.role,
      text: B.content,
      turnUid: B.turnUid,
      ...B.role === "assistant" ? { status: B.status } : {}
    }));
  }, nt = () => {
    const B = s(), P = B.chatId ?? "default-chat", oe = Array.isArray(B.chat) ? B.chat : [], xe = gb(oe, g, P);
    return w = [...xe.floors], ee = new Map(xe.floorIndexToMessageIndex), te = [...xe.shellMessages], { chatId: P, hostSnapshots: xe.hostSnapshots };
  }, ol = async () => {
    const B = s();
    typeof B.saveChat == "function" ? await B.saveChat() : typeof B.saveChatConditional == "function" && await B.saveChatConditional();
  }, E = (B) => {
    h.registerPlugin(B), G.set(B.id, {
      id: B.id,
      extractionSpec: B.extractionSpec
    }), F();
  }, q = (B) => {
    const P = h.unregisterPlugin(B);
    return G.delete(B), P && F(), P;
  };
  r.registerDefaultPlugin !== !1 && E(Up());
  const le = async (B, P = {}) => {
    if (I) return null;
    const oe = s(), rt = (Array.isArray(oe.chat) ? oe.chat : [])[B];
    if (!rt || rt.is_user || rt.is_system)
      return null;
    const bt = nt(), Ye = w.findIndex((Et) => ee.get(Et.turnUid) === B);
    if (Ye < 0) return null;
    const Re = w[Ye];
    if (!Re || Re.role !== "assistant") return null;
    const St = Re.activeSwipeUid ?? `${Re.turnUid}_s0`, Aa = Sc(w, "regenerate", Ye), ot = Se(Aa.ancestorState);
    w[Ye] = gc(Re, St, "syncing_state", null), K = "syncing_state", Qe(), F();
    const Vn = M.issueToken({
      floorTurnUid: Re.turnUid,
      swipeUid: St
    }), Xn = {
      ancestorSummary: ot,
      latestStory: Re.content,
      plugins: [...G.values()],
      token: Vn
    }, fl = P.debounced ? await re.scheduleDebounced(Xn) : await re.executeNow(Xn);
    if (I || !M.validate(Vn).valid)
      return {
        turnUid: Re.turnUid,
        swipeUid: St,
        status: "stale",
        summary: L(),
        cues: ve,
        budgetWarning: he,
        subApiResult: fl
      };
    if (!fl.ok) {
      const Et = fl.floorStatusSuggestion, tt = w[Ye];
      return tt && (w[Ye] = gc(tt, St, Et, null)), K = Et, Qe(), F(), {
        turnUid: Re.turnUid,
        swipeUid: St,
        status: Et,
        summary: L(),
        cues: ve,
        budgetWarning: he,
        subApiResult: fl
      };
    }
    const Ct = h.commitTurn({
      turnUid: Re.turnUid,
      swipeUid: St,
      content: Re.content,
      updatedAtMs: m.now(),
      ancestorState: Aa.ancestorState,
      rawDeltas: fl.deltas,
      token: Vn
    });
    if (Ct.status !== "committed" || !Ct.envelope) {
      const Et = Ct.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", tt = w[Ye];
      return tt && (w[Ye] = gc(tt, St, Et, null)), K = Et, Qe(), F(), {
        turnUid: Re.turnUid,
        swipeUid: St,
        status: Et,
        summary: L(),
        cues: ve,
        budgetWarning: he,
        subApiResult: fl
      };
    }
    const Ia = gc(
      w[Ye] ?? Re,
      St,
      "committed",
      Ct.envelope
    );
    w[Ye] = Ia, ve = Ct.stageCues, he = Ct.budgetWarning, K = "committed";
    const Qn = s(), Qu = Array.isArray(Qn.chat) ? Qn.chat[B] : void 0;
    Qu && ch(Qu, Ia, g).ok && await ol();
    const Cc = wg(
      bt.chatId,
      Ia.sendDate ?? new Date(m.now()).toISOString(),
      Ia.content,
      Ct.envelope,
      m.now()
    );
    return await C.append(Cc), ie = `WAL 已写入 (${C.getBackend()})`, Qe(), F(), {
      turnUid: Re.turnUid,
      swipeUid: St,
      status: "committed",
      summary: L(),
      cues: Ct.stageCues,
      budgetWarning: Ct.budgetWarning,
      subApiResult: fl
    };
  }, ae = async (B) => {
    const P = ee.get(B);
    return P === void 0 ? null : le(P, { debounced: !1 });
  }, ge = async (B, P) => {
    const oe = await C.recoverForChat(B, P);
    if (oe.recoveries.length > 0) {
      const xe = s(), rt = Array.isArray(xe.chat) ? xe.chat : [];
      let bt = !1;
      for (const Ye of oe.recoveries) {
        const Re = rt[Ye.messageIndex];
        if (!Re) continue;
        const St = {
          turnUid: Ye.entry.envelope.meta.turnUid,
          content: typeof Re.mes == "string" ? Re.mes : "",
          state: Ye.entry.envelope,
          activeSwipeUid: Ye.entry.envelope.meta.swipeUid,
          sendDate: Ye.entry.sendDate
        };
        ch(Re, St, g).ok && (bt = !0);
      }
      bt && (await ol(), nt()), ie = `WAL 已补写恢复 ${oe.recoveries.length} 条状态`, F();
    }
    return oe;
  }, Te = (...B) => {
    const P = typeof B[0] == "string" ? B[0] : "normal", oe = !!B[2], xe = Sb(P), bt = xg({
      dryRun: oe,
      rawType: P,
      quietReentrancyDepth: Y
    });
    if (V.push({
      timestampMs: Date.now(),
      rawType: P,
      dryRun: oe,
      quietReentrancyDepth: Y,
      skippedByGuard: bt,
      argTypes: B.map((Re) => Re === null ? "null" : typeof Re)
    }), bt)
      return;
    const Ye = Ng(w, xe, w.length);
    if (Ye.clearPrompt || h.listPluginIds().length === 0)
      Oe("");
    else {
      const Re = h.formatSummaries(Ye.ancestorState), St = Object.entries(Re).map(([Aa, ot]) => `[${Aa}] ${ot}`);
      Oe(St.join(`
`));
    }
    xe !== "impersonate" && (K = "streaming", F());
  }, Ae = (...B) => {
    const P = s(), oe = Array.isArray(P.chat) ? P.chat : [], xe = pc(B[0]) ?? oe.length - 1;
    xe < 0 || xe >= oe.length || le(xe, { debounced: !1 });
  }, W = (...B) => {
    const P = s(), oe = Array.isArray(P.chat) ? P.chat : [], xe = pc(B[0]) ?? oe.length - 1;
    if (xe < 0 || xe >= oe.length) return;
    nt();
    const rt = w.find((bt) => ee.get(bt.turnUid) === xe);
    if (!(!rt || rt.role !== "assistant")) {
      if (rt.status === "committed" && rt.state) {
        K = "committed", Qe(), F();
        return;
      }
      le(xe, { debounced: !0 });
    }
  }, se = (...B) => {
    const P = pc(B[0]);
    if (P !== null && P < w.length) {
      const oe = w[P];
      oe && (w = [...Og(w, oe.turnUid, m.now()).floors]);
    }
    nt(), F();
  }, Zt = (...B) => {
    var rt;
    const P = pc(B[0]), oe = s(), xe = Array.isArray(oe.chat) ? oe.chat : [];
    if (P !== null && P < w.length && xe[P]) {
      const bt = w[P], Ye = typeof ((rt = xe[P]) == null ? void 0 : rt.mes) == "string" ? xe[P].mes : "";
      if (bt) {
        w = [...Cg(w, bt.turnUid, Ye, m.now()).floors], K = "stale", Qe(), F();
        return;
      }
    }
    nt(), F();
  }, $a = () => {
    Oe(""), M.advanceChatEpoch("chat_changed"), re.cancelPending();
    const B = s();
    S = mo(B), D.resetActive(), ve = [], he = !1, K = "idle";
    const { chatId: P, hostSnapshots: oe } = nt();
    ie = `切聊已清空注入 (${C.getBackend()})`, F(), oe.length > 0 && ge(P, oe);
  }, Xl = H(), Kt = ih(b), et = Xl.expandedByCharacter[Kt] ?? !1;
  r.mountTarget && (ne = rb(r.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V1)",
    initialExpanded: et,
    messages: te,
    stageSummary: L(),
    stageCues: ve,
    pluginSummaries: Q(),
    circuitStates: J(),
    diagnostics: v.list(),
    syncStatus: K,
    walNotice: ie,
    onSend: (B) => {
      const P = s(), oe = typeof document < "u" ? document.getElementById("send_textarea") : null;
      oe instanceof HTMLTextAreaElement && (oe.value = B, oe.dispatchEvent(new Event("input", { bubbles: !0 })));
      const xe = typeof document < "u" ? document.getElementById("send_but") : null;
      xe instanceof HTMLElement ? xe.click() : typeof P.generate == "function" && P.generate("normal");
    },
    onSwipe: () => {
      var P;
      const B = s();
      typeof ((P = B.swipe) == null ? void 0 : P.right) == "function" ? B.swipe.right() : typeof B.generate == "function" && B.generate("swipe");
    },
    onRetryFailed: (B) => {
      if (B) {
        ae(B);
        return;
      }
      const P = [...w].reverse().find((oe) => oe.role === "assistant" && (oe.status === "sync_failed" || oe.status === "stale"));
      P && ae(P.turnUid);
    },
    onResetCircuit: (B) => {
      h.resetPluginCircuit(B), F();
    },
    onClearDiagnostics: () => {
      v.clear(), F();
    },
    onExpandChange: (B) => {
      const P = s(), oe = ih(P), xe = H();
      U({
        expandedByCharacter: {
          ...xe.expandedByCharacter,
          [oe]: B
        }
      });
    }
  }));
  const Ce = Eb(b), Ht = Ce.GENERATION_STARTED ?? "generation_started", Ql = Ce.MESSAGE_RECEIVED ?? "message_received", al = Ce.MESSAGE_SWIPED ?? "message_swiped", _a = Ce.MESSAGE_DELETED ?? "message_deleted", Ta = Ce.MESSAGE_EDITED ?? "message_edited", Al = Ce.CHAT_CHANGED ?? "chat_id_changed", pt = b.eventSource;
  pt && (pt.on(Ht, Te), pt.on(Ql, Ae), pt.on(al, W), pt.on(_a, se), pt.on(Ta, Zt), pt.on(Al, $a));
  const Zl = nt();
  return F(), Zl.hostSnapshots.length > 0 && ge(Zl.chatId, Zl.hostSnapshots), {
    promptKey: f,
    walStore: C,
    stageRendererRegistry: D,
    registerPlugin: E,
    unregisterPlugin: q,
    getRegisteredPluginIds: () => [...G.keys()],
    registerStageRenderer: (B) => D.register(B),
    setActiveStageRenderer: (B) => D.setActive(B),
    getFloors: () => [...w],
    getActiveSummary: L,
    getCircuitStates: J,
    getDiagnostics: () => v.list(),
    clearDiagnostics: () => {
      v.clear(), F();
    },
    getSettings: H,
    updateSettings: U,
    getWorldDomain: () => S,
    loadWorldDomain: (B, P) => (S = mo(s(), B, P), F(), S),
    getRecordedGenerations: () => [...V],
    setPromptContext: Oe,
    runWithQuietReentrancyGuard: Be,
    syncAssistantFloor: le,
    retryFailedFloor: ae,
    recoverChatWal: ge,
    dispose: () => {
      if (!I) {
        if (I = !0, Oe(""), M.dispose(), re.dispose(), h.dispose(), pt) {
          const B = (P, oe) => {
            typeof pt.removeListener == "function" ? pt.removeListener(P, oe) : typeof pt.off == "function" && pt.off(P, oe);
          };
          B(Ht, Te), B(Ql, Ae), B(al, W), B(_a, se), B(Ta, Zt), B(Al, $a);
        }
        D.disposeAll(), C.dispose(), ne == null || ne.dispose();
      }
    }
  };
}
let bc = null;
function Ab() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const i = window.SillyTavern;
  return !i || typeof i.getContext != "function" ? null : (bc && bc.dispose(), bc = Tb(
    () => {
      var o, s;
      return ((s = (o = window.SillyTavern) == null ? void 0 : o.getContext) == null ? void 0 : s.call(o)) ?? {};
    },
    { mountTarget: document.body }
  ), bc);
}
if (typeof window < "u" && typeof document < "u") {
  const i = () => {
    Ab();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", i) : i();
}
export {
  mb as DEFAULT_HOST_ST_SETTINGS,
  Ab as bootHostSt,
  Tb as createHostStRuntime,
  uh as createNativeAbortControllerAdapter,
  mo as extractWorldDomainFromStContext,
  gb as hydrateFloorsFromStChat,
  ch as persistFloorToStMessage,
  Th as readHostStSettings,
  hb as writeHostStSettings
};

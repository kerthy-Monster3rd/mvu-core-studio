function dh() {
  let o = !1, O;
  const E = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return o;
      },
      get reason() {
        return O;
      },
      addEventListener(x, R) {
        if (o) {
          R();
          return;
        }
        E.add(R);
      },
      removeEventListener(x, R) {
        E.delete(R);
      }
    },
    abort(x) {
      if (o) return;
      o = !0, O = x;
      const R = [...E];
      E.clear();
      for (const $ of R)
        $();
    }
  };
}
const yv = "mvu_core_studio", vh = 600;
function mh(o) {
  if (typeof o != "object" || o === null || Array.isArray(o))
    return !1;
  const O = Object.getPrototypeOf(o);
  return O === Object.prototype || O === null;
}
function Eu(o) {
  const O = /* @__PURE__ */ new Set(), E = (r) => {
    if (!(typeof r != "object" || r === null) && !O.has(r)) {
      if (O.add(r), Array.isArray(r)) {
        for (const x of r)
          E(x);
        Object.freeze(r);
        return;
      }
      if (mh(r)) {
        for (const x of Object.keys(r))
          E(r[x]);
        Object.freeze(r);
        return;
      }
      Object.freeze(r);
    }
  };
  return E(o), o;
}
function yh(o) {
  return o.dryRun || o.rawType === "quiet" || o.quietReentrancyDepth > 0;
}
const hh = Eu({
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
    lockedSwipeDebounceMs: vh
  }
}), gh = Eu({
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
}), Sh = Eu({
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
}), bh = Eu({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), Eh = Eu({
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
  promptStoreKey: yv,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), Th = Eu({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
Eu({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: hh,
  probeB: gh,
  probeC: Sh,
  probeD: bh,
  probeE: Eh,
  probeF: Th
});
const Qi = 40, Ro = 20, _h = 2;
function $e(o) {
  return typeof o == "object" && o !== null && !Array.isArray(o);
}
function Dt(o, O, E) {
  return typeof o == "number" && Number.isFinite(o) && o >= O && o <= E;
}
function ge(o, O, E) {
  return typeof o == "string" && o.length >= O && o.length <= E;
}
function Uo(o) {
  return o <= -25 ? "hostile" : o >= 70 ? "bonded" : o >= 25 ? "friendly" : "neutral";
}
function av(o, O, E, r, x) {
  const R = r > x, $ = o <= Math.floor(O * 0.2), lt = E <= 0, G = [];
  return R && G.push("ENCUMBERED"), $ && G.push("CRITICAL_HP"), lt && G.push("EXHAUSTED"), { encumbered: R, criticalHp: $, exhausted: lt, derivedTags: G };
}
function zh(o) {
  if (!Array.isArray(o)) return [];
  const O = [];
  for (const E of o) {
    if (O.length >= Qi) break;
    if (!$e(E) || !ge(E.id, 1, 64) || !ge(E.name, 1, 64) || !Dt(E.qty, 1, 9999))
      continue;
    const r = E.weight !== void 0 && Dt(E.weight, 0, 500) ? E.weight : void 0;
    O.push({
      id: E.id,
      name: E.name,
      qty: Math.floor(E.qty),
      ...r !== void 0 ? { weight: r } : {}
    });
  }
  return O;
}
function Oh(o) {
  if (!Array.isArray(o)) return [];
  const O = [];
  for (const E of o) {
    if (O.length >= Ro) break;
    if (!$e(E) || !ge(E.actorId, 1, 64) || !ge(E.name, 1, 64) || !Dt(E.affinity, -100, 100))
      continue;
    const r = Math.round(E.affinity);
    O.push({
      actorId: E.actorId,
      name: E.name,
      affinity: r,
      tier: Uo(r)
    });
  }
  return O;
}
function Ah(o) {
  if (!Array.isArray(o))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (o.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const O = [];
  for (const E of o) {
    if (!$e(E))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!ge(E.id, 1, 64) || !ge(E.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!Dt(E.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (E.weight !== void 0 && !Dt(E.weight, 0, 500))
      return { ok: !1, reason: "inventoryAdd weight out of bounds (0..500)" };
    O.push({
      id: E.id,
      name: E.name,
      qty: Math.floor(E.qty),
      ...E.weight !== void 0 ? { weight: E.weight } : {}
    });
  }
  return { ok: !0, value: O };
}
function ph(o) {
  if (!Array.isArray(o))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (o.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const O = [];
  for (const E of o) {
    if (!$e(E))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!ge(E.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!Dt(E.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    O.push({ id: E.id, qty: Math.floor(E.qty) });
  }
  return { ok: !0, value: O };
}
function Nh(o) {
  if (!Array.isArray(o))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (o.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const O = [];
  for (const E of o) {
    if (!$e(E))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!ge(E.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (E.name !== void 0 && !ge(E.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!Dt(E.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    O.push({
      actorId: E.actorId,
      ...E.name !== void 0 ? { name: E.name } : {},
      affinityDelta: E.affinityDelta
    });
  }
  return { ok: !0, value: O };
}
function Dh(o) {
  return $e(o) && typeof o.hp == "number" && typeof o.maxHp == "number" && typeof o.encumbered == "boolean" && typeof o.criticalHp == "boolean" && typeof o.exhausted == "boolean";
}
function Mh() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: _h,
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
    migrate(o, O) {
      const E = this.initialState();
      if (!$e(o) || !Dt(o.hp, 0, 9999) || !Dt(o.maxHp, 1, 9999) || !Dt(o.load, 0, 9999) || !Dt(o.maxLoad, 1, 9999))
        return E;
      const r = Math.min(o.hp, o.maxHp), x = o.maxHp, R = Dt(o.maxMp, 1, 9999) ? o.maxMp : E.maxMp, $ = Dt(o.mp, 0, R) ? o.mp : Math.min(E.mp, R), lt = Dt(o.maxStamina, 1, 9999) ? o.maxStamina : E.maxStamina, G = Dt(o.stamina, 0, lt) ? o.stamina : Math.min(E.stamina, lt), Z = Dt(o.gold, 0, 9999999) ? Math.floor(o.gold) : E.gold, D = o.load, g = o.maxLoad, p = av(r, x, G, D, g);
      return {
        hp: r,
        maxHp: x,
        mp: $,
        maxMp: R,
        stamina: G,
        maxStamina: lt,
        gold: Z,
        load: D,
        maxLoad: g,
        ...p,
        inventory: zh(o.inventory),
        relationships: Oh(o.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Qi,
        relationships: Ro
      },
      validate(o) {
        if (!$e(o))
          return { ok: !1, reason: "Delta must be an object" };
        const O = o.hpDelta, E = o.mpDelta, r = o.staminaDelta, x = o.goldDelta, R = o.loadDelta;
        if (O !== void 0 && !Dt(O, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (E !== void 0 && !Dt(E, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (r !== void 0 && !Dt(r, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (x !== void 0 && !Dt(x, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (R !== void 0 && !Dt(R, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let $;
        if (o.inventoryAdd !== void 0) {
          const Z = Ah(o.inventoryAdd);
          if (!Z.ok) return Z;
          $ = Z.value;
        }
        let lt;
        if (o.inventoryRemove !== void 0) {
          const Z = ph(o.inventoryRemove);
          if (!Z.ok) return Z;
          lt = Z.value;
        }
        let G;
        if (o.relationshipDeltas !== void 0) {
          const Z = Nh(o.relationshipDeltas);
          if (!Z.ok) return Z;
          G = Z.value;
        }
        return {
          ok: !0,
          value: {
            ...O !== void 0 ? { hpDelta: O } : {},
            ...E !== void 0 ? { mpDelta: E } : {},
            ...r !== void 0 ? { staminaDelta: r } : {},
            ...x !== void 0 ? { goldDelta: x } : {},
            ...R !== void 0 ? { loadDelta: R } : {},
            ...$ !== void 0 ? { inventoryAdd: $ } : {},
            ...lt !== void 0 ? { inventoryRemove: lt } : {},
            ...G !== void 0 ? { relationshipDeltas: G } : {}
          }
        };
      }
    },
    reduce(o, O, E) {
      const r = Math.max(0, Math.min(o.maxHp, o.hp + (O.hpDelta ?? 0))), x = Math.max(0, Math.min(o.maxMp, o.mp + (O.mpDelta ?? 0))), R = Math.max(
        0,
        Math.min(o.maxStamina, o.stamina + (O.staminaDelta ?? 0))
      ), $ = Math.max(0, Math.floor(o.gold + (O.goldDelta ?? 0))), lt = Math.max(0, o.load + (O.loadDelta ?? 0)), G = /* @__PURE__ */ new Map();
      for (const U of o.inventory)
        G.set(U.id, U);
      if (O.inventoryAdd)
        for (const U of O.inventoryAdd) {
          const tt = G.get(U.id);
          tt ? G.set(U.id, {
            ...tt,
            name: U.name,
            qty: Math.min(9999, tt.qty + U.qty),
            ...U.weight !== void 0 ? { weight: U.weight } : {}
          }) : G.size < Qi && G.set(U.id, {
            id: U.id,
            name: U.name,
            qty: U.qty,
            ...U.weight !== void 0 ? { weight: U.weight } : {}
          });
        }
      if (O.inventoryRemove)
        for (const U of O.inventoryRemove) {
          const tt = G.get(U.id);
          if (!tt) continue;
          const rt = tt.qty - U.qty;
          rt <= 0 ? G.delete(U.id) : G.set(U.id, { ...tt, qty: rt });
        }
      const Z = [...G.values()], D = /* @__PURE__ */ new Map();
      for (const U of o.relationships)
        D.set(U.actorId, U);
      if (O.relationshipDeltas)
        for (const U of O.relationshipDeltas) {
          const tt = D.get(U.actorId);
          if (tt) {
            const rt = Math.max(-100, Math.min(100, Math.round(tt.affinity + U.affinityDelta)));
            D.set(U.actorId, {
              actorId: tt.actorId,
              name: U.name ?? tt.name,
              affinity: rt,
              tier: Uo(rt)
            });
          } else if (D.size < Ro) {
            const rt = Math.max(-100, Math.min(100, Math.round(U.affinityDelta)));
            D.set(U.actorId, {
              actorId: U.actorId,
              name: U.name ?? U.actorId,
              affinity: rt,
              tier: Uo(rt)
            });
          }
        }
      const g = [...D.values()], p = av(r, o.maxHp, R, lt, o.maxLoad);
      return {
        ...o,
        hp: r,
        mp: x,
        stamina: R,
        gold: $,
        load: lt,
        ...p,
        inventory: Z,
        relationships: g
      };
    },
    formatSummary(o) {
      const O = o.derivedTags.map((R) => `[${R}]`).join(" "), E = O.length > 0 ? ` ${O}` : "", r = o.inventory.length > 0 ? ` | Bag ${o.inventory.length}/${Qi}` : "", x = o.relationships.length > 0 ? ` | Rel ${o.relationships.map((R) => `${R.name}:${R.affinity}(${R.tier})`).join(",")}` : "";
      return `HP ${o.hp}/${o.maxHp} | MP ${o.mp}/${o.maxMp} | STA ${o.stamina}/${o.maxStamina} | Gold ${o.gold} | Load ${o.load}/${o.maxLoad}${r}${x}${E}`;
    },
    postCommit(o, O) {
      const E = o["core-stats-ref"];
      if (!Dh(E))
        return [];
      const r = [];
      return E.criticalHp && r.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { hp: E.hp, maxHp: E.maxHp },
        tone: "critical",
        tags: ["CRITICAL_HP"]
      }), E.encumbered && r.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { load: E.load, maxLoad: E.maxLoad },
        tone: "warning",
        tags: ["ENCUMBERED"]
      }), E.exhausted && r.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { stamina: E.stamina },
        tone: "warning",
        tags: ["EXHAUSTED"]
      }), r;
    }
  };
}
function Ch(o) {
  return !(o.key !== "Enter" || o.shiftKey || o.isComposing || o.keyCode === 229 || o.isCoarsePointer);
}
function Rh() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(pointer: coarse)").matches;
}
var Ao = { exports: {} }, cn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nv;
function Uh() {
  if (nv) return cn;
  nv = 1;
  var o = Symbol.for("react.transitional.element"), O = Symbol.for("react.fragment");
  function E(r, x, R) {
    var $ = null;
    if (R !== void 0 && ($ = "" + R), x.key !== void 0 && ($ = "" + x.key), "key" in x) {
      R = {};
      for (var lt in x)
        lt !== "key" && (R[lt] = x[lt]);
    } else R = x;
    return x = R.ref, {
      $$typeof: o,
      type: r,
      key: $,
      ref: x !== void 0 ? x : null,
      props: R
    };
  }
  return cn.Fragment = O, cn.jsx = E, cn.jsxs = E, cn;
}
var iv;
function xh() {
  return iv || (iv = 1, Ao.exports = Uh()), Ao.exports;
}
var kt = xh(), po = { exports: {} }, L = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fv;
function Hh() {
  if (fv) return L;
  fv = 1;
  var o = Symbol.for("react.transitional.element"), O = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), R = Symbol.for("react.consumer"), $ = Symbol.for("react.context"), lt = Symbol.for("react.forward_ref"), G = Symbol.for("react.suspense"), Z = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), U = Symbol.iterator;
  function tt(d) {
    return d === null || typeof d != "object" ? null : (d = U && d[U] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var rt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, dt = Object.assign, cl = {};
  function _t(d, z, B) {
    this.props = d, this.context = z, this.refs = cl, this.updater = B || rt;
  }
  _t.prototype.isReactComponent = {}, _t.prototype.setState = function(d, z) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, z, "setState");
  }, _t.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function xt() {
  }
  xt.prototype = _t.prototype;
  function $t(d, z, B) {
    this.props = d, this.context = z, this.refs = cl, this.updater = B || rt;
  }
  var ol = $t.prototype = new xt();
  ol.constructor = $t, dt(ol, _t.prototype), ol.isPureReactComponent = !0;
  var Ft = Array.isArray;
  function J() {
  }
  var it = { H: null, A: null, T: null, S: null }, Xl = Object.prototype.hasOwnProperty;
  function _l(d, z, B) {
    var Y = B.ref;
    return {
      $$typeof: o,
      type: d,
      key: z,
      ref: Y !== void 0 ? Y : null,
      props: B
    };
  }
  function zl(d, z) {
    return _l(d.type, z, d.props);
  }
  function sl(d) {
    return typeof d == "object" && d !== null && d.$$typeof === o;
  }
  function Se(d) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(B) {
      return z[B];
    });
  }
  var Fe = /\/+/g;
  function qt(d, z) {
    return typeof d == "object" && d !== null && d.key != null ? Se("" + d.key) : z.toString(36);
  }
  function N(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(J, J) : (d.status = "pending", d.then(
          function(z) {
            d.status === "pending" && (d.status = "fulfilled", d.value = z);
          },
          function(z) {
            d.status === "pending" && (d.status = "rejected", d.reason = z);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function X(d, z, B, Y, ut) {
    var at = typeof d;
    (at === "undefined" || at === "boolean") && (d = null);
    var ft = !1;
    if (d === null) ft = !0;
    else
      switch (at) {
        case "bigint":
        case "string":
        case "number":
          ft = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case o:
            case O:
              ft = !0;
              break;
            case D:
              return ft = d._init, X(
                ft(d._payload),
                z,
                B,
                Y,
                ut
              );
          }
      }
    if (ft)
      return ut = ut(d), ft = Y === "" ? "." + qt(d, 0) : Y, Ft(ut) ? (B = "", ft != null && (B = ft.replace(Fe, "$&/") + "/"), X(ut, z, B, "", function(le) {
        return le;
      })) : ut != null && (sl(ut) && (ut = zl(
        ut,
        B + (ut.key == null || d && d.key === ut.key ? "" : ("" + ut.key).replace(
          Fe,
          "$&/"
        ) + "/") + ft
      )), z.push(ut)), 1;
    ft = 0;
    var H = Y === "" ? "." : Y + ":";
    if (Ft(d))
      for (var V = 0; V < d.length; V++)
        Y = d[V], at = H + qt(Y, V), ft += X(
          Y,
          z,
          B,
          at,
          ut
        );
    else if (V = tt(d), typeof V == "function")
      for (d = V.call(d), V = 0; !(Y = d.next()).done; )
        Y = Y.value, at = H + qt(Y, V++), ft += X(
          Y,
          z,
          B,
          at,
          ut
        );
    else if (at === "object") {
      if (typeof d.then == "function")
        return X(
          N(d),
          z,
          B,
          Y,
          ut
        );
      throw z = String(d), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ft;
  }
  function Q(d, z, B) {
    if (d == null) return d;
    var Y = [], ut = 0;
    return X(d, Y, "", "", function(at) {
      return z.call(B, at, ut++);
    }), Y;
  }
  function gt(d) {
    if (d._status === -1) {
      var z = d._result, B = z();
      B.then(
        function(Y) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = Y, B.status === void 0 && (B.status = "fulfilled", B.value = Y));
        },
        function(Y) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = Y, B.status === void 0 && (B.status = "rejected", B.reason = Y));
        }
      ), d._status === -1 && (d._status = 0, d._result = B);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var ot = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function xl(d) {
    var z = it.T, B = {};
    B.types = z !== null ? z.types : null, it.T = B;
    try {
      var Y = d(), ut = it.S;
      ut !== null && ut(B, Y), typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(J, ot);
    } catch (at) {
      ot(at);
    } finally {
      z !== null && B.types !== null && (z.types = B.types), it.T = z;
    }
  }
  function te(d) {
    var z = it.T;
    if (z !== null) {
      var B = z.types;
      B === null ? z.types = [d] : B.indexOf(d) === -1 && B.push(d);
    } else xl(te.bind(null, d));
  }
  var We = {
    map: Q,
    forEach: function(d, z, B) {
      Q(
        d,
        function() {
          z.apply(this, arguments);
        },
        B
      );
    },
    count: function(d) {
      var z = 0;
      return Q(d, function() {
        z++;
      }), z;
    },
    toArray: function(d) {
      return Q(d, function(z) {
        return z;
      }) || [];
    },
    only: function(d) {
      if (!sl(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return L.Activity = g, L.Children = We, L.Component = _t, L.Fragment = E, L.Profiler = x, L.PureComponent = $t, L.StrictMode = r, L.Suspense = G, L.ViewTransition = p, L.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = it, L.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return it.H.useMemoCache(d);
    }
  }, L.addTransitionType = te, L.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, L.cacheSignal = function() {
    return null;
  }, L.cloneElement = function(d, z, B) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var Y = dt({}, d.props), ut = d.key;
    if (z != null)
      for (at in z.key !== void 0 && (ut = "" + z.key), z)
        !Xl.call(z, at) || at === "key" || at === "__self" || at === "__source" || at === "ref" && z.ref === void 0 || (Y[at] = z[at]);
    var at = arguments.length - 2;
    if (at === 1) Y.children = B;
    else if (1 < at) {
      for (var ft = Array(at), H = 0; H < at; H++)
        ft[H] = arguments[H + 2];
      Y.children = ft;
    }
    return _l(d.type, ut, Y);
  }, L.createContext = function(d) {
    return d = {
      $$typeof: $,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: R,
      _context: d
    }, d;
  }, L.createElement = function(d, z, B) {
    var Y, ut = {}, at = null;
    if (z != null)
      for (Y in z.key !== void 0 && (at = "" + z.key), z)
        Xl.call(z, Y) && Y !== "key" && Y !== "__self" && Y !== "__source" && (ut[Y] = z[Y]);
    var ft = arguments.length - 2;
    if (ft === 1) ut.children = B;
    else if (1 < ft) {
      for (var H = Array(ft), V = 0; V < ft; V++)
        H[V] = arguments[V + 2];
      ut.children = H;
    }
    if (d && d.defaultProps)
      for (Y in ft = d.defaultProps, ft)
        ut[Y] === void 0 && (ut[Y] = ft[Y]);
    return _l(d, at, ut);
  }, L.createRef = function() {
    return { current: null };
  }, L.forwardRef = function(d) {
    return { $$typeof: lt, render: d };
  }, L.isValidElement = sl, L.lazy = function(d) {
    return {
      $$typeof: D,
      _payload: { _status: -1, _result: d },
      _init: gt
    };
  }, L.memo = function(d, z) {
    return {
      $$typeof: Z,
      type: d,
      compare: z === void 0 ? null : z
    };
  }, L.startTransition = xl, L.unstable_useCacheRefresh = function() {
    return it.H.useCacheRefresh();
  }, L.use = function(d) {
    return it.H.use(d);
  }, L.useActionState = function(d, z, B) {
    return it.H.useActionState(d, z, B);
  }, L.useCallback = function(d, z) {
    return it.H.useCallback(d, z);
  }, L.useContext = function(d) {
    return it.H.useContext(d);
  }, L.useDebugValue = function() {
  }, L.useDeferredValue = function(d, z) {
    return it.H.useDeferredValue(d, z);
  }, L.useEffect = function(d, z) {
    return it.H.useEffect(d, z);
  }, L.useEffectEvent = function(d) {
    return it.H.useEffectEvent(d);
  }, L.useId = function() {
    return it.H.useId();
  }, L.useImperativeHandle = function(d, z, B) {
    return it.H.useImperativeHandle(d, z, B);
  }, L.useInsertionEffect = function(d, z) {
    return it.H.useInsertionEffect(d, z);
  }, L.useLayoutEffect = function(d, z) {
    return it.H.useLayoutEffect(d, z);
  }, L.useMemo = function(d, z) {
    return it.H.useMemo(d, z);
  }, L.useOptimistic = function(d, z) {
    return it.H.useOptimistic(d, z);
  }, L.useReducer = function(d, z, B) {
    return it.H.useReducer(d, z, B);
  }, L.useRef = function(d) {
    return it.H.useRef(d);
  }, L.useState = function(d) {
    return it.H.useState(d);
  }, L.useSyncExternalStore = function(d, z, B) {
    return it.H.useSyncExternalStore(
      d,
      z,
      B
    );
  }, L.useTransition = function() {
    return it.H.useTransition();
  }, L.version = "19.3.1", L;
}
var cv;
function xo() {
  return cv || (cv = 1, po.exports = Hh()), po.exports;
}
var da = xo(), No = { exports: {} }, on = {}, Do = { exports: {} }, Mo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ov;
function qh() {
  return ov || (ov = 1, (function(o) {
    function O(N, X) {
      var Q = N.length;
      N.push(X);
      t: for (; 0 < Q; ) {
        var gt = Q - 1 >>> 1, ot = N[gt];
        if (0 < x(ot, X))
          N[gt] = X, N[Q] = ot, Q = gt;
        else break t;
      }
    }
    function E(N) {
      return N.length === 0 ? null : N[0];
    }
    function r(N) {
      if (N.length === 0) return null;
      var X = N[0], Q = N.pop();
      if (Q !== X) {
        N[0] = Q;
        t: for (var gt = 0, ot = N.length, xl = ot >>> 1; gt < xl; ) {
          var te = 2 * (gt + 1) - 1, We = N[te], d = te + 1, z = N[d];
          if (0 > x(We, Q))
            d < ot && 0 > x(z, We) ? (N[gt] = z, N[d] = Q, gt = d) : (N[gt] = We, N[te] = Q, gt = te);
          else if (d < ot && 0 > x(z, Q))
            N[gt] = z, N[d] = Q, gt = d;
          else break t;
        }
      }
      return X;
    }
    function x(N, X) {
      var Q = N.sortIndex - X.sortIndex;
      return Q !== 0 ? Q : N.id - X.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var R = performance;
      o.unstable_now = function() {
        return R.now();
      };
    } else {
      var $ = Date, lt = $.now();
      o.unstable_now = function() {
        return $.now() - lt;
      };
    }
    var G = [], Z = [], D = 1, g = null, p = 3, U = !1, tt = !1, rt = !1, dt = !1, cl = typeof setTimeout == "function" ? setTimeout : null, _t = typeof clearTimeout == "function" ? clearTimeout : null, xt = typeof setImmediate < "u" ? setImmediate : null;
    function $t(N) {
      for (var X = E(Z); X !== null; ) {
        if (X.callback === null) r(Z);
        else if (X.startTime <= N)
          r(Z), X.sortIndex = X.expirationTime, O(G, X);
        else break;
        X = E(Z);
      }
    }
    function ol(N) {
      if (rt = !1, $t(N), !tt)
        if (E(G) !== null)
          tt = !0, Ft || (Ft = !0, sl());
        else {
          var X = E(Z);
          X !== null && qt(ol, X.startTime - N);
        }
    }
    var Ft = !1, J = -1, it = 5, Xl = -1;
    function _l() {
      return dt ? !0 : !(o.unstable_now() - Xl < it);
    }
    function zl() {
      if (dt = !1, Ft) {
        var N = o.unstable_now();
        Xl = N;
        var X = !0;
        try {
          t: {
            tt = !1, rt && (rt = !1, _t(J), J = -1), U = !0;
            var Q = p;
            try {
              l: {
                for ($t(N), g = E(G); g !== null && !(g.expirationTime > N && _l()); ) {
                  var gt = g.callback;
                  if (typeof gt == "function") {
                    g.callback = null, p = g.priorityLevel;
                    var ot = gt(
                      g.expirationTime <= N
                    );
                    if (N = o.unstable_now(), typeof ot == "function") {
                      g.callback = ot, $t(N), X = !0;
                      break l;
                    }
                    g === E(G) && r(G), $t(N);
                  } else r(G);
                  g = E(G);
                }
                if (g !== null) X = !0;
                else {
                  var xl = E(Z);
                  xl !== null && qt(
                    ol,
                    xl.startTime - N
                  ), X = !1;
                }
              }
              break t;
            } finally {
              g = null, p = Q, U = !1;
            }
            X = void 0;
          }
        } finally {
          X ? sl() : Ft = !1;
        }
      }
    }
    var sl;
    if (typeof xt == "function")
      sl = function() {
        xt(zl);
      };
    else if (typeof MessageChannel < "u") {
      var Se = new MessageChannel(), Fe = Se.port2;
      Se.port1.onmessage = zl, sl = function() {
        Fe.postMessage(null);
      };
    } else
      sl = function() {
        cl(zl, 0);
      };
    function qt(N, X) {
      J = cl(function() {
        N(o.unstable_now());
      }, X);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(N) {
      N.callback = null;
    }, o.unstable_forceFrameRate = function(N) {
      0 > N || 125 < N ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : it = 0 < N ? Math.floor(1e3 / N) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return p;
    }, o.unstable_next = function(N) {
      switch (p) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = p;
      }
      var Q = p;
      p = X;
      try {
        return N();
      } finally {
        p = Q;
      }
    }, o.unstable_requestPaint = function() {
      dt = !0;
    }, o.unstable_runWithPriority = function(N, X) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var Q = p;
      p = N;
      try {
        return X();
      } finally {
        p = Q;
      }
    }, o.unstable_scheduleCallback = function(N, X, Q) {
      var gt = o.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? gt + Q : gt) : Q = gt, N) {
        case 1:
          var ot = -1;
          break;
        case 2:
          ot = 250;
          break;
        case 5:
          ot = 1073741823;
          break;
        case 4:
          ot = 1e4;
          break;
        default:
          ot = 5e3;
      }
      return ot = Q + ot, N = {
        id: D++,
        callback: X,
        priorityLevel: N,
        startTime: Q,
        expirationTime: ot,
        sortIndex: -1
      }, Q > gt ? (N.sortIndex = Q, O(Z, N), E(G) === null && N === E(Z) && (rt ? (_t(J), J = -1) : rt = !0, qt(ol, Q - gt))) : (N.sortIndex = ot, O(G, N), tt || U || (tt = !0, Ft || (Ft = !0, sl()))), N;
    }, o.unstable_shouldYield = _l, o.unstable_wrapCallback = function(N) {
      var X = p;
      return function() {
        var Q = p;
        p = X;
        try {
          return N.apply(this, arguments);
        } finally {
          p = Q;
        }
      };
    };
  })(Mo)), Mo;
}
var sv;
function Bh() {
  return sv || (sv = 1, Do.exports = qh()), Do.exports;
}
var Co = { exports: {} }, Jt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rv;
function Yh() {
  if (rv) return Jt;
  rv = 1;
  var o = xo();
  function O(D) {
    var g = "https://react.dev/errors/" + D;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var p = 2; p < arguments.length; p++)
        g += "&args[]=" + encodeURIComponent(arguments[p]);
    }
    return "Minified React error #" + D + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E() {
  }
  var r = {
    d: {
      f: E,
      r: function() {
        throw Error(O(522));
      },
      D: E,
      C: E,
      L: E,
      m: E,
      X: E,
      S: E,
      M: E
    },
    p: 0,
    findDOMNode: null
  }, x = Symbol.for("react.portal"), R = Symbol.for("react.recoverable"), $ = Symbol.for("react.optimistic_key");
  function lt(D, g, p) {
    var U = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: x,
      key: U == null ? null : U === $ ? $ : "" + U,
      children: D,
      containerInfo: g,
      implementation: p
    };
  }
  var G = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Z(D, g) {
    if (D === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return Jt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Jt.browser = function(D) {
    return { $$typeof: R, _reason: D };
  }, Jt.createPortal = function(D, g) {
    var p = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(O(299));
    return lt(D, g, null, p);
  }, Jt.flushSync = function(D) {
    var g = G.T, p = r.p;
    try {
      if (G.T = null, r.p = 2, D) return D();
    } finally {
      G.T = g, r.p = p, r.d.f();
    }
  }, Jt.preconnect = function(D, g) {
    typeof D == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, r.d.C(D, g));
  }, Jt.prefetchDNS = function(D) {
    typeof D == "string" && r.d.D(D);
  }, Jt.preinit = function(D, g) {
    if (typeof D == "string" && g && typeof g.as == "string") {
      var p = g.as, U = Z(p, g.crossOrigin), tt = typeof g.integrity == "string" ? g.integrity : void 0, rt = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      p === "style" ? r.d.S(
        D,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: U,
          integrity: tt,
          fetchPriority: rt
        }
      ) : p === "script" && r.d.X(D, {
        crossOrigin: U,
        integrity: tt,
        fetchPriority: rt,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, Jt.preinitModule = function(D, g) {
    if (typeof D == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var p = Z(
            g.as,
            g.crossOrigin
          );
          r.d.M(D, {
            crossOrigin: p,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && r.d.M(D);
  }, Jt.preload = function(D, g) {
    if (typeof D == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var p = g.as, U = Z(p, g.crossOrigin);
      r.d.L(D, p, {
        crossOrigin: U,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, Jt.preloadModule = function(D, g) {
    if (typeof D == "string")
      if (g) {
        var p = Z(g.as, g.crossOrigin);
        r.d.m(D, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: p,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else r.d.m(D);
  }, Jt.requestFormReset = function(D) {
    r.d.r(D);
  }, Jt.unstable_batchedUpdates = function(D, g) {
    return D(g);
  }, Jt.useFormState = function(D, g, p) {
    return G.H.useFormState(D, g, p);
  }, Jt.useFormStatus = function() {
    return G.H.useHostTransitionStatus();
  }, Jt.version = "19.3.1", Jt;
}
var dv;
function Gh() {
  if (dv) return Co.exports;
  dv = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (O) {
        console.error(O);
      }
  }
  return o(), Co.exports = Yh(), Co.exports;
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
var vv;
function jh() {
  if (vv) return on;
  vv = 1;
  var o = Bh(), O = xo(), E = Gh();
  function r(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function x(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function R(t) {
    for (var l = t, e = l; e && !e.alternate; )
      l = e, (l.flags & 4098) !== 0 && (t = l.return), e = l.return;
    for (; l.return; ) l = l.return;
    return l.tag === 3 ? t : null;
  }
  function $(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function lt(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function G(t) {
    if (R(t) !== t)
      throw Error(r(188));
  }
  function Z(t) {
    var l = t.alternate;
    if (!l) {
      if (l = R(t), l === null) throw Error(r(188));
      return l !== t ? null : t;
    }
    for (var e = t, u = l; ; ) {
      var a = e.return;
      if (a === null) break;
      var n = a.alternate;
      if (n === null) {
        if (u = a.return, u !== null) {
          e = u;
          continue;
        }
        break;
      }
      if (a.child === n.child) {
        for (n = a.child; n; ) {
          if (n === e) return G(a), t;
          if (n === u) return G(a), l;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (e.return !== u.return) e = a, u = n;
      else {
        for (var i = !1, f = a.child; f; ) {
          if (f === e) {
            i = !0, e = a, u = n;
            break;
          }
          if (f === u) {
            i = !0, u = a, e = n;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = n.child; f; ) {
            if (f === e) {
              i = !0, e = n, u = a;
              break;
            }
            if (f === u) {
              i = !0, u = n, e = a;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(r(189));
        }
      }
      if (e.alternate !== u) throw Error(r(190));
    }
    if (e.tag !== 3) throw Error(r(188));
    return e.stateNode.current === e ? t : l;
  }
  function D(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (l = D(t), l !== null) return l;
      t = t.sibling;
    }
    return null;
  }
  function g(t, l, e, u, a, n) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, u, a, n) || (t.tag !== 22 || t.memoizedState === null) && (l || t.tag !== 5 && t.tag !== 27) && g(
        t.child,
        l,
        e,
        u,
        a,
        n
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function p(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function U(t) {
    var l = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (l = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return l;
  }
  function tt(t) {
    var l = [null, null], e = p(t);
    return e === null || rt(
      l,
      t,
      e.child,
      { foundSelf: !1 }
    ), l;
  }
  function rt(t, l, e, u) {
    for (; e !== null; ) {
      if (e === l) u.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (u.foundSelf) return t[1] = e, !0;
        t[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && rt(
        t,
        l,
        e.child,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function dt(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var cl = null, _t = null;
  function xt(t, l, e) {
    return t === e ? !0 : t === l ? (cl = t, !0) : !1;
  }
  function $t(t, l, e) {
    return t === e ? (_t = t, !1) : t === l ? (_t !== null && (cl = t), !0) : !1;
  }
  function ol(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Ft(t, l, e) {
    for (var u = 0, a = t; a; a = e(a)) u++;
    a = 0;
    for (var n = l; n; n = e(n)) a++;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; u--; ) {
      if (t === l || l !== null && t === l.alternate)
        return t;
      t = e(t), l = e(l);
    }
    return null;
  }
  var J = Object.assign, it = Symbol.for("react.element"), Xl = Symbol.for("react.transitional.element"), _l = Symbol.for("react.portal"), zl = Symbol.for("react.fragment"), sl = Symbol.for("react.strict_mode"), Se = Symbol.for("react.profiler"), Fe = Symbol.for("react.consumer"), qt = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), X = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), gt = Symbol.for("react.memo"), ot = Symbol.for("react.lazy"), xl = Symbol.for("react.activity"), te = Symbol.for("react.legacy_hidden"), We = Symbol.for("react.memo_cache_sentinel"), d = Symbol.for("react.view_transition"), z = Symbol.for("react.recoverable"), B = Symbol.iterator;
  function Y(t) {
    return t === null || typeof t != "object" ? null : (t = B && t[B] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var ut = Symbol.for("react.client.reference");
  function at(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === ut ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case zl:
        return "Fragment";
      case Se:
        return "Profiler";
      case sl:
        return "StrictMode";
      case X:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case xl:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case _l:
          return "Portal";
        case qt:
          return t.displayName || "Context";
        case Fe:
          return (t._context.displayName || "Context") + ".Consumer";
        case N:
          var l = t.render;
          return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case gt:
          return l = t.displayName || null, l !== null ? l : at(t.type) || "Memo";
        case ot:
          l = t._payload, t = t._init;
          try {
            return at(t(l));
          } catch {
          }
      }
    return null;
  }
  var ft = Array.isArray, H = O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Vi = [], Tu = -1;
  function Ql(t) {
    return { current: t };
  }
  function Xt(t) {
    0 > Tu || (t.current = Vi[Tu], Vi[Tu] = null, Tu--);
  }
  function bt(t, l) {
    Tu++, Vi[Tu] = t.current, t.current = l;
  }
  var Vl = Ql(null), va = Ql(null), be = Ql(null), sn = Ql(null);
  function rn(t, l) {
    switch (bt(be, l), bt(va, t), bt(Vl, null), l.nodeType) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? vd(t) : 0;
        break;
      default:
        if (t = l.tagName, l = l.namespaceURI)
          l = vd(l), t = md(l, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Xt(Vl), bt(Vl, t);
  }
  function _u() {
    Xt(Vl), Xt(va), Xt(be);
  }
  function Li(t) {
    var l = t.memoizedState;
    l !== null && (oa._currentValue = l.memoizedState, bt(sn, t)), l = Vl.current;
    var e = md(l, t.type);
    l !== e && (bt(va, t), bt(Vl, e));
  }
  function dn(t) {
    va.current === t && (Xt(Vl), Xt(va)), sn.current === t && (Xt(sn), oa._currentValue = le);
  }
  var Zi, Ho;
  function Ee(t) {
    if (Zi === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        Zi = l && l[1] || "", Ho = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zi + t + Ho;
  }
  var Ki = !1;
  function wi(t, l) {
    if (!t || Ki) return "";
    Ki = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var u = {
        DetermineComponentFrameRoot: function() {
          try {
            if (l) {
              var _ = function() {
                throw Error();
              };
              if (Object.defineProperty(_.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(_, []);
                } catch (A) {
                  var v = A;
                }
                Reflect.construct(t, [], _);
              } else {
                try {
                  _.call();
                } catch (A) {
                  v = A;
                }
                _ = !1;
                try {
                  var S = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), _ = !0, new t();
                } finally {
                  _ && (S !== void 0 ? Object.defineProperty(t.prototype, "props", S) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (A) {
                v = A;
              }
              (_ = t()) && typeof _.catch == "function" && _.catch(function() {
              });
            }
          } catch (A) {
            if (A && v && typeof A.stack == "string")
              return [A.stack, v.stack];
          }
          return [null, null];
        }
      };
      u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        u.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        u.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = u.DetermineComponentFrameRoot(), i = n[0], f = n[1];
      if (i && f) {
        var c = i.split(`
`), y = f.split(`
`);
        for (a = u = 0; u < c.length && !c[u].includes("DetermineComponentFrameRoot"); )
          u++;
        for (; a < y.length && !y[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (u === c.length || a === y.length)
          for (u = c.length - 1, a = y.length - 1; 1 <= u && 0 <= a && c[u] !== y[a]; )
            a--;
        for (; 1 <= u && 0 <= a; u--, a--)
          if (c[u] !== y[a]) {
            if (u !== 1 || a !== 1)
              do
                if (u--, a--, 0 > a || c[u] !== y[a]) {
                  var b = `
` + c[u].replace(" at new ", " at ");
                  return t.displayName && b.includes("<anonymous>") && (b = b.replace("<anonymous>", t.displayName)), b;
                }
              while (1 <= u && 0 <= a);
            break;
          }
      }
    } finally {
      Ki = !1, Error.prepareStackTrace = e;
    }
    return (e = t ? t.displayName || t.name : "") ? Ee(e) : "";
  }
  function hv(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ee(t.type);
      case 16:
        return Ee("Lazy");
      case 13:
        return t.child !== l && l !== null ? Ee("Suspense Fallback") : Ee("Suspense");
      case 19:
        return Ee("SuspenseList");
      case 0:
      case 15:
        return wi(t.type, !1);
      case 11:
        return wi(t.type.render, !1);
      case 1:
        return wi(t.type, !0);
      case 31:
        return Ee("Activity");
      case 30:
        return Ee("ViewTransition");
      default:
        return "";
    }
  }
  function qo(t) {
    try {
      var l = "", e = null;
      do
        l += hv(t, e), e = t, t = t.return;
      while (t);
      return l;
    } catch (u) {
      return `
Error generating stack: ` + u.message + `
` + u.stack;
    }
  }
  var Ji = Object.prototype.hasOwnProperty, $i = o.unstable_scheduleCallback, Fi = o.unstable_cancelCallback, gv = o.unstable_shouldYield, Sv = o.unstable_requestPaint, rl = o.unstable_now, bv = o.unstable_getCurrentPriorityLevel, Bo = o.unstable_ImmediatePriority, Yo = o.unstable_UserBlockingPriority, vn = o.unstable_NormalPriority, Ev = o.unstable_LowPriority, Go = o.unstable_IdlePriority, Tv = o.log, _v = o.unstable_setDisableYieldValue, ma = null, dl = null;
  function Te(t) {
    if (typeof Tv == "function" && _v(t), dl && typeof dl.setStrictMode == "function")
      try {
        dl.setStrictMode(ma, t);
      } catch {
      }
  }
  var vl = Math.clz32 ? Math.clz32 : Av, zv = Math.log, Ov = Math.LN2;
  function Av(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (zv(t) / Ov | 0) | 0;
  }
  var mn = 256, yn = 262144, hn = 4194304;
  function ke(t) {
    var l = t & 42;
    if (l !== 0) return l;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function gn(t, l, e) {
    var u = t.pendingLanes;
    if (u === 0) return 0;
    var a = 0, n = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var f = u & 134217727;
    return f !== 0 ? (u = f & ~n, u !== 0 ? a = ke(u) : (i &= f, i !== 0 ? a = ke(i) : e || (e = f & ~t, e !== 0 && (a = ke(e))))) : (f = u & ~n, f !== 0 ? a = ke(f) : i !== 0 ? a = ke(i) : e || (e = u & ~t, e !== 0 && (a = ke(e)))), a === 0 ? 0 : l !== 0 && l !== a && (l & n) === 0 && (n = a & -a, e = l & -l, n >= e || n === 32 && (e & 4194048) !== 0) ? l : a;
  }
  function ya(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function jo(t, l) {
    (l & 8) !== 0 && (l |= l & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= l; 0 < e; ) {
        var u = 31 - vl(e), a = 1 << u;
        l |= t[u], e &= ~a;
      }
    return l;
  }
  function pv(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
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
        return l + 5e3;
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
  function Xo() {
    var t = hn;
    return hn <<= 1, (hn & 62914560) === 0 && (hn = 4194304), t;
  }
  function Wi(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function ha(t, l) {
    t.pendingLanes |= l, l !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Nv(t, l, e, u, a, n) {
    var i = t.pendingLanes;
    t.pendingLanes = e, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= e, t.entangledLanes &= e, t.errorRecoveryDisabledLanes &= e, t.shellSuspendCounter = 0;
    var f = t.entanglements, c = t.expirationTimes, y = t.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var b = 31 - vl(e), _ = 1 << b;
      f[b] = 0, c[b] = -1;
      var v = y[b];
      if (v !== null)
        for (y[b] = null, b = 0; b < v.length; b++) {
          var S = v[b];
          S !== null && (S.lane &= -536870913);
        }
      e &= ~_;
    }
    u !== 0 && Qo(t, u, 0), n !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(i & ~l));
  }
  function Qo(t, l, e) {
    t.pendingLanes |= l, t.suspendedLanes &= ~l;
    var u = 31 - vl(l);
    t.entangledLanes |= l, t.entanglements[u] = t.entanglements[u] | 1073741824 | e & 261930;
  }
  function Vo(t, l) {
    var e = t.entangledLanes |= l;
    for (t = t.entanglements; e; ) {
      var u = 31 - vl(e), a = 1 << u;
      a & l | t[u] & l && (t[u] |= l), e &= ~a;
    }
  }
  function Lo(t, l) {
    var e = l & -l;
    return e = (e & 42) !== 0 ? 1 : ki(e), (e & (t.suspendedLanes | l)) !== 0 ? 0 : e;
  }
  function ki(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Ii(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Zo() {
    var t = V.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : kd(t.type));
  }
  function Ko(t, l) {
    var e = V.p;
    try {
      return V.p = t, l();
    } finally {
      V.p = e;
    }
  }
  var ee = Math.random().toString(36).slice(2), Qt = "__reactFiber$" + ee, el = "__reactProps$" + ee, zu = "__reactContainer$" + ee, wo = "__reactEvents$" + ee, Dv = "__reactListeners$" + ee, Mv = "__reactHandles$" + ee, Jo = "__reactResources$" + ee, ga = "__reactMarker$" + ee, Sn = "__reactLoad$" + ee;
  function bn(t) {
    delete t[Qt], delete t[el], delete t[Dv], delete t[Mv];
  }
  function Ie(t) {
    var l;
    if (l = t[Qt]) return l;
    for (var e = t.parentNode; e; ) {
      if (l = e[zu] || e[Qt]) {
        if (e = l.alternate, l.child !== null || e !== null && e.child !== null)
          for (t = Rd(t); t !== null; ) {
            if (e = t[Qt]) return e;
            t = Rd(t);
          }
        return l;
      }
      t = e, e = t.parentNode;
    }
    return null;
  }
  function Ou(t) {
    if (t = t[Qt] || t[zu]) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3)
        return t;
    }
    return null;
  }
  function Sa(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Au(t) {
    var l = t[Jo];
    return l || (l = t[Jo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), l;
  }
  function Bt(t) {
    t[ga] = !0;
  }
  function $o(t) {
    t[Sn] = void 0;
  }
  var Fo = /* @__PURE__ */ new Set(), Wo = {};
  function Pe(t, l) {
    pu(t, l), pu(t + "Capture", l);
  }
  function pu(t, l) {
    for (Wo[t] = l, t = 0; t < l.length; t++)
      Fo.add(l[t]);
  }
  var Cv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ko = {}, Io = {};
  function Rv(t) {
    return Ji.call(Io, t) ? !0 : Ji.call(ko, t) ? !1 : Cv.test(t) ? Io[t] = !0 : (ko[t] = !0, !1);
  }
  var nt = !1;
  function Po() {
    var t = nt;
    return nt = !1, t;
  }
  function En(t, l, e) {
    if (Rv(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var u = l.toLowerCase().slice(0, 5);
            if (u !== "data-" && u !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, e);
      }
  }
  function Tn(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, e);
    }
  }
  function ue(t, l, e, u) {
    if (u === null) t.removeAttribute(e);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(l, e, u);
    }
  }
  function ml(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function ts(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function Uv(t, l, e) {
    var u = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      l
    );
    if (!t.hasOwnProperty(l) && typeof u < "u" && typeof u.get == "function" && typeof u.set == "function") {
      var a = u.get, n = u.set;
      return Object.defineProperty(t, l, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(t, l, {
        enumerable: u.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[l];
        }
      };
    }
  }
  function Pi(t) {
    if (!t._valueTracker) {
      var l = ts(t) ? "checked" : "value";
      t._valueTracker = Uv(
        t,
        l,
        "" + t[l]
      );
    }
  }
  function ls(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(), u = "";
    return t && (u = ts(t) ? t.checked ? "true" : "false" : t.value), t = u, t !== e ? (l.setValue(t), !0) : !1;
  }
  var xv = /[\n"\\]/g;
  function Ol(t) {
    return t.replace(
      xv,
      function(l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function tf(t, l, e, u, a, n, i, f) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), l != null ? i === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + ml(l)) : t.value !== "" + ml(l) && (t.value = "" + ml(l)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), l != null ? i === "number" && t.value == l ? lf(t, ml(t.value)) : lf(t, ml(l)) : e != null ? lf(t, ml(e)) : u != null && t.removeAttribute("value"), a == null && n != null && (t.defaultChecked = !!n), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + ml(f) : t.removeAttribute("name");
  }
  function es(t, l, e, u, a, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (t.type = n), l != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || l != null)) {
        Pi(t);
        return;
      }
      e = e != null ? "" + ml(e) : "", l = l != null ? "" + ml(l) : e, f || l === t.value || (t.value = l), t.defaultValue = l;
    }
    u = u ?? a, u = typeof u != "function" && typeof u != "symbol" && !!u, t.checked = f ? t.checked : !!u, t.defaultChecked = !!u, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), Pi(t);
  }
  function lf(t, l) {
    t.defaultValue !== "" + l && (t.defaultValue = "" + l);
  }
  function Nu(t, l, e, u) {
    if (t = t.options, l) {
      l = {};
      for (var a = 0; a < e.length; a++)
        l["$" + e[a]] = !0;
      for (e = 0; e < t.length; e++)
        a = l.hasOwnProperty("$" + t[e].value), t[e].selected !== a && (t[e].selected = a), a && u && (t[e].defaultSelected = !0);
    } else {
      for (e = "" + ml(e), l = null, a = 0; a < t.length; a++) {
        if (t[a].value === e) {
          t[a].selected = !0, u && (t[a].defaultSelected = !0);
          return;
        }
        l !== null || t[a].disabled || (l = t[a]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function us(t, l, e) {
    if (l != null && (l = "" + ml(l), l !== t.value && (t.value = l), e == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + ml(e) : "";
  }
  function as(t, l, e, u) {
    if (l == null) {
      if (u != null) {
        if (e != null) throw Error(r(92));
        if (ft(u)) {
          if (1 < u.length) throw Error(r(93));
          u = u[0];
        }
        e = u;
      }
      e == null && (e = ""), l = e;
    }
    e = ml(l), t.defaultValue = e, u = t.textContent, u === e && u !== "" && u !== null && (t.value = u), Pi(t);
  }
  function Du(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var Hv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ns(t, l, e) {
    var u = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? u ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : u ? t.setProperty(l, e) : typeof e != "number" || e === 0 || Hv.has(l) ? l === "float" ? t.cssFloat = e : t[l] = ("" + e).trim() : t[l] = e + "px";
  }
  function is(t, l, e) {
    if (l != null && typeof l != "object")
      throw Error(r(62));
    if (t = t.style, e != null) {
      for (var u in e)
        !e.hasOwnProperty(u) || l != null && l.hasOwnProperty(u) || (u.indexOf("--") === 0 ? t.setProperty(u, "") : u === "float" ? t.cssFloat = "" : t[u] = "", nt = !0);
      for (var a in l)
        u = l[a], l.hasOwnProperty(a) && e[a] !== u && (ns(t, a, u), nt = !0);
    } else
      for (var n in l)
        l.hasOwnProperty(n) && ns(t, n, l[n]);
  }
  function ef(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var qv = /* @__PURE__ */ new Map([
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
  ]), Bv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function _n(t) {
    return Bv.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Ll() {
  }
  var uf = null;
  function af(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Mu = null, Cu = null;
  function fs(t) {
    var l = Ou(t);
    if (l && (t = l.stateNode)) {
      var e = t[el] || null;
      t: switch (t = l.stateNode, l.type) {
        case "input":
          if (tf(
            t,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), l = e.name, e.type === "radio" && l != null) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Ol(
                "" + l
              ) + '"][type="radio"]'
            ), l = 0; l < e.length; l++) {
              var u = e[l];
              if (u !== t && u.form === t.form) {
                var a = u[el] || null;
                if (!a) throw Error(r(90));
                tf(
                  u,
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
            for (l = 0; l < e.length; l++)
              u = e[l], u.form === t.form && ls(u);
          }
          break t;
        case "textarea":
          us(t, e.value, e.defaultValue);
          break t;
        case "select":
          l = e.value, l != null && Nu(t, !!e.multiple, l, !1);
      }
    }
  }
  var nf = !1;
  function cs(t, l, e) {
    if (nf) return t(l, e);
    nf = !0;
    try {
      var u = t(l);
      return u;
    } finally {
      if (nf = !1, (Mu !== null || Cu !== null) && (_i(), Mu && (l = Mu, t = Cu, Cu = Mu = null, fs(l), t)))
        for (l = 0; l < t.length; l++) fs(t[l]);
    }
  }
  function ba(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var u = e[el] || null;
    if (u === null) return null;
    e = u[l];
    t: switch (l) {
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
        (u = !u.disabled) || (t = t.type, u = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !u;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (e && typeof e != "function")
      throw Error(
        r(231, l, typeof e)
      );
    return e;
  }
  var ae = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ff = !1;
  if (ae)
    try {
      var Ea = {};
      Object.defineProperty(Ea, "passive", {
        get: function() {
          ff = !0;
        }
      }), window.addEventListener("test", Ea, Ea), window.removeEventListener("test", Ea, Ea);
    } catch {
      ff = !1;
    }
  var _e = null, cf = null, zn = null;
  function os() {
    if (zn) return zn;
    var t, l = cf, e = l.length, u, a = "value" in _e ? _e.value : _e.textContent, n = a.length;
    for (t = 0; t < e && l[t] === a[t]; t++) ;
    var i = e - t;
    for (u = 1; u <= i && l[e - u] === a[n - u]; u++) ;
    return zn = a.slice(t, 1 < u ? 1 - u : void 0);
  }
  function On(t) {
    var l = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && l === 13 && (t = 13)) : t = l, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function An() {
    return !0;
  }
  function ss() {
    return !1;
  }
  function It(t) {
    function l(e, u, a, n, i) {
      this._reactName = e, this._targetInst = a, this.type = u, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (e = t[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? An : ss, this.isPropagationStopped = ss, this;
    }
    return J(l.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = An);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = An);
      },
      persist: function() {
      },
      isPersistent: An
    }), l;
  }
  var ze = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, pn = It(ze), Ta = J({}, ze, { view: 0, detail: 0 }), Yv = It(Ta), of, sf, _a, Nn = J({}, Ta, {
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
    getModifierState: df,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== _a && (_a && t.type === "mousemove" ? (of = t.screenX - _a.screenX, sf = t.screenY - _a.screenY) : sf = of = 0, _a = t), of);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : sf;
    }
  }), rs = It(Nn), Gv = J({}, Nn, { dataTransfer: 0 }), jv = It(Gv), Xv = J({}, Ta, { relatedTarget: 0 }), rf = It(Xv), Qv = J({}, ze, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Vv = It(Qv), Lv = J({}, ze, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Zv = It(Lv), Kv = J({}, ze, { data: 0 }), ds = It(Kv), wv = {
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
  }, Jv = {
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
  }, $v = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Fv(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = $v[t]) ? !!l[t] : !1;
  }
  function df() {
    return Fv;
  }
  var Wv = J({}, Ta, {
    key: function(t) {
      if (t.key) {
        var l = wv[t.key] || t.key;
        if (l !== "Unidentified") return l;
      }
      return t.type === "keypress" ? (t = On(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Jv[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: df,
    charCode: function(t) {
      return t.type === "keypress" ? On(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? On(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), kv = It(Wv), Iv = J({}, Nn, {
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
  }), vs = It(Iv), Pv = J({}, ze, { submitter: 0 }), tm = It(Pv), lm = J({}, Ta, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: df
  }), em = It(lm), um = J({}, ze, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), am = It(um), nm = J({}, Nn, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), im = It(nm), fm = J({}, ze, {
    newState: 0,
    oldState: 0,
    source: 0
  }), cm = It(fm), om = [9, 13, 27, 32], vf = ae && "CompositionEvent" in window, za = null;
  ae && "documentMode" in document && (za = document.documentMode);
  var sm = ae && "TextEvent" in window && !za, ms = ae && (!vf || za && 8 < za && 11 >= za), ys = " ", hs = !1;
  function gs(t, l) {
    switch (t) {
      case "keyup":
        return om.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ss(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ru = !1;
  function rm(t, l) {
    switch (t) {
      case "compositionend":
        return Ss(l);
      case "keypress":
        return l.which !== 32 ? null : (hs = !0, ys);
      case "textInput":
        return t = l.data, t === ys && hs ? null : t;
      default:
        return null;
    }
  }
  function dm(t, l) {
    if (Ru)
      return t === "compositionend" || !vf && gs(t, l) ? (t = os(), zn = cf = _e = null, Ru = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
          if (l.char && 1 < l.char.length)
            return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return ms && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var vm = {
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
  function bs(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!vm[t.type] : l === "textarea";
  }
  function Es(t, l, e, u) {
    Mu ? Cu ? Cu.push(u) : Cu = [u] : Mu = u, l = Di(l, "onChange"), 0 < l.length && (e = new pn(
      "onChange",
      "change",
      null,
      e,
      u
    ), t.push({ event: e, listeners: l }));
  }
  var Oa = null, Aa = null;
  function mm(t) {
    fd(t, 0);
  }
  function Dn(t) {
    var l = Sa(t);
    if (ls(l)) return t;
  }
  function Ts(t, l) {
    if (t === "change") return l;
  }
  var _s = !1;
  if (ae) {
    var mf;
    if (ae) {
      var yf = "oninput" in document;
      if (!yf) {
        var zs = document.createElement("div");
        zs.setAttribute("oninput", "return;"), yf = typeof zs.oninput == "function";
      }
      mf = yf;
    } else mf = !1;
    _s = mf && (!document.documentMode || 9 < document.documentMode);
  }
  function Os() {
    Oa && (Oa.detachEvent("onpropertychange", As), Aa = Oa = null);
  }
  function As(t) {
    if (t.propertyName === "value" && Dn(Aa)) {
      var l = [];
      Es(
        l,
        Aa,
        t,
        af(t)
      ), cs(mm, l);
    }
  }
  function ym(t, l, e) {
    t === "focusin" ? (Os(), Oa = l, Aa = e, Oa.attachEvent("onpropertychange", As)) : t === "focusout" && Os();
  }
  function hm(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Dn(Aa);
  }
  function gm(t, l) {
    if (t === "click") return Dn(l);
  }
  function Sm(t, l) {
    if (t === "input" || t === "change")
      return Dn(l);
  }
  function bm(t, l) {
    return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l;
  }
  var yl = typeof Object.is == "function" ? Object.is : bm;
  function pa(t, l) {
    if (yl(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null)
      return !1;
    var e = Object.keys(t), u = Object.keys(l);
    if (e.length !== u.length) return !1;
    for (u = 0; u < e.length; u++) {
      var a = e[u];
      if (!Ji.call(l, a) || !yl(t[a], l[a]))
        return !1;
    }
    return !0;
  }
  function hf(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function ps(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Ns(t, l) {
    var e = ps(t);
    t = 0;
    for (var u; e; ) {
      if (e.nodeType === 3) {
        if (u = t + e.textContent.length, t <= l && u >= l)
          return { node: e, offset: l - t };
        t = u;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = ps(e);
    }
  }
  function Ds(t, l) {
    return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? Ds(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1;
  }
  function Ms(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var l = hf(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = hf(t.document);
    }
    return l;
  }
  function gf(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true");
  }
  var Em = ae && "documentMode" in document && 11 >= document.documentMode, Uu = null, Sf = null, Na = null, bf = !1;
  function Cs(t, l, e) {
    var u = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    bf || Uu == null || Uu !== hf(u) || (u = Uu, "selectionStart" in u && gf(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = {
      anchorNode: u.anchorNode,
      anchorOffset: u.anchorOffset,
      focusNode: u.focusNode,
      focusOffset: u.focusOffset
    }), Na && pa(Na, u) || (Na = u, u = Di(Sf, "onSelect"), 0 < u.length && (l = new pn(
      "onSelect",
      "select",
      null,
      l,
      e
    ), t.push({ event: l, listeners: u }), l.target = Uu)));
  }
  function tu(t, l) {
    var e = {};
    return e[t.toLowerCase()] = l.toLowerCase(), e["Webkit" + t] = "webkit" + l, e["Moz" + t] = "moz" + l, e;
  }
  var xu = {
    animationend: tu("Animation", "AnimationEnd"),
    animationiteration: tu("Animation", "AnimationIteration"),
    animationstart: tu("Animation", "AnimationStart"),
    transitionrun: tu("Transition", "TransitionRun"),
    transitionstart: tu("Transition", "TransitionStart"),
    transitioncancel: tu("Transition", "TransitionCancel"),
    transitionend: tu("Transition", "TransitionEnd")
  }, Ef = {}, Rs = {};
  ae && (Rs = document.createElement("div").style, "AnimationEvent" in window || (delete xu.animationend.animation, delete xu.animationiteration.animation, delete xu.animationstart.animation), "TransitionEvent" in window || delete xu.transitionend.transition);
  function lu(t) {
    if (Ef[t]) return Ef[t];
    if (!xu[t]) return t;
    var l = xu[t], e;
    for (e in l)
      if (l.hasOwnProperty(e) && e in Rs)
        return Ef[t] = l[e];
    return t;
  }
  var Us = lu("animationend"), xs = lu("animationiteration"), Hs = lu("animationstart"), Tm = lu("transitionrun"), _m = lu("transitionstart"), zm = lu("transitioncancel"), qs = lu("transitionend"), Bs = /* @__PURE__ */ new Map(), Tf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Tf.push("scrollEnd");
  function Hl(t, l) {
    Bs.set(t, l), Pe(l, [t]);
  }
  var Om = 0;
  function ne(t, l) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (l.autoName !== null) return l.autoName;
    t = Gl.identifierPrefix;
    var e = Om++;
    return t = "_" + t + "t_" + e.toString(32) + "_", l.autoName = t;
  }
  function Ys(t) {
    if (t == null || typeof t == "string")
      return t;
    var l = null, e = Pu;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var a = t[e[u]];
        if (a != null) {
          if (a === "none") return "none";
          l = l == null ? a : l + (" " + a);
        }
      }
    return l ?? t.default;
  }
  function ie(t, l) {
    return t = Ys(t), l = Ys(l), l == null ? t === "auto" ? null : t : l === "auto" ? null : l;
  }
  var Mn = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var l = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(l)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Al = [], Hu = 0, _f = 0;
  function Cn() {
    for (var t = Hu, l = _f = Hu = 0; l < t; ) {
      var e = Al[l];
      Al[l++] = null;
      var u = Al[l];
      Al[l++] = null;
      var a = Al[l];
      Al[l++] = null;
      var n = Al[l];
      if (Al[l++] = null, u !== null && a !== null) {
        var i = u.pending;
        i === null ? a.next = a : (a.next = i.next, i.next = a), u.pending = a;
      }
      n !== 0 && Gs(e, a, n);
    }
  }
  function Rn(t, l, e, u) {
    Al[Hu++] = t, Al[Hu++] = l, Al[Hu++] = e, Al[Hu++] = u, _f |= u, t.lanes |= u, t = t.alternate, t !== null && (t.lanes |= u);
  }
  function zf(t, l, e, u) {
    return Rn(t, l, e, u), Un(t);
  }
  function eu(t, l) {
    return Rn(t, null, null, l), Un(t);
  }
  function Gs(t, l, e) {
    t.lanes |= e;
    var u = t.alternate;
    u !== null && (u.lanes |= e);
    for (var a = !1, n = t.return; n !== null; )
      n.childLanes |= e, u = n.alternate, u !== null && (u.childLanes |= e), n.tag === 22 && (t = n.stateNode, t === null || t._visibility & 1 || (a = !0)), t = n, n = n.return;
    return t.tag === 3 ? (n = t.stateNode, a && l !== null && (a = 31 - vl(e), t = n.hiddenUpdates, u = t[a], u === null ? t[a] = [l] : u.push(l), l.lane = e | 536870912), n) : null;
  }
  function Un(t) {
    if (50 < Fa)
      throw Fa = 0, Ti = null, Error(r(185));
    for (var l = t.return; l !== null; )
      t = l, l = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var qu = {};
  function Am(t, l, e, u) {
    this.tag = t, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = l, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ul(t, l, e, u) {
    return new Am(t, l, e, u);
  }
  function Of(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function fe(t, l) {
    var e = t.alternate;
    return e === null ? (e = ul(
      t.tag,
      l,
      t.key,
      t.mode
    ), e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.alternate = t, t.alternate = e) : (e.pendingProps = l, e.type = t.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = t.flags & 1206910976, e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, l = t.dependencies, e.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.refCleanup = t.refCleanup, e;
  }
  function js(t, l) {
    t.flags &= 1206910978;
    var e = t.alternate;
    return e === null ? (t.childLanes = 0, t.lanes = l, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, t.type = e.type, l = e.dependencies, t.dependencies = l === null ? null : {
      lanes: l.lanes,
      firstContext: l.firstContext
    }), t;
  }
  function xn(t, l, e, u, a, n) {
    var i = 0;
    if (u = t, typeof u == "function") Of(u) && (i = 1);
    else if (typeof u == "string")
      i = Py(
        t,
        e,
        Vl.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (u) {
        case xl:
          return t = ul(31, e, l, a), t.elementType = xl, t.lanes = n, t;
        case zl:
          return uu(e.children, a, n, l);
        case sl:
          i = 8, a |= 24;
          break;
        case Se:
          return t = ul(12, e, l, a | 2), t.elementType = Se, t.lanes = n, t;
        case X:
          return t = ul(13, e, l, a), t.elementType = X, t.lanes = n, t;
        case Q:
          return t = ul(19, e, l, a), t.elementType = Q, t.lanes = n, t;
        case te:
        case d:
          return t = a | 32, t = ul(30, e, l, t), t.elementType = d, t.lanes = n, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof u == "object" && u !== null)
            switch (u.$$typeof) {
              case qt:
                i = 10;
                break t;
              case Fe:
                i = 9;
                break t;
              case N:
                i = 11;
                break t;
              case gt:
                i = 14;
                break t;
              case ot:
                i = 16, u = null;
                break t;
            }
          i = 29, e = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), u = null;
      }
    return l = ul(i, e, l, a), l.elementType = t, l.type = u, l.lanes = n, l;
  }
  function uu(t, l, e, u) {
    return t = ul(7, t, u, l), t.lanes = e, t;
  }
  function Af(t, l, e) {
    return t = ul(6, t, null, l), t.lanes = e, t;
  }
  function Xs(t) {
    var l = ul(18, null, null, 0);
    return l.stateNode = t, l;
  }
  function pf(t, l, e) {
    return l = ul(
      4,
      t.children !== null ? t.children : [],
      t.key,
      l
    ), l.lanes = e, l.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, l;
  }
  var Qs = /* @__PURE__ */ new WeakMap();
  function pl(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = Qs.get(t);
      return e !== void 0 ? e : (l = {
        value: t,
        source: l,
        stack: qo(l)
      }, Qs.set(t, l), l);
    }
    return {
      value: t,
      source: l,
      stack: qo(l)
    };
  }
  var Bu = [], Yu = 0, Hn = null, Da = 0, Nl = [], Dl = 0, Oe = null, Zl = 1, Kl = "";
  function ce(t, l) {
    Bu[Yu++] = Da, Bu[Yu++] = Hn, Hn = t, Da = l;
  }
  function Vs(t, l, e) {
    Nl[Dl++] = Zl, Nl[Dl++] = Kl, Nl[Dl++] = Oe, Oe = t;
    var u = Zl;
    t = Kl;
    var a = 32 - vl(u) - 1;
    u &= ~(1 << a), e += 1;
    var n = 32 - vl(l) + a;
    if (30 < n) {
      var i = a - a % 5;
      n = (u & (1 << i) - 1).toString(32), u >>= i, a -= i, Zl = 1 << 32 - vl(l) + a | e << a | u, Kl = n + t;
    } else
      Zl = 1 << n | e << a | u, Kl = t;
  }
  function qn(t) {
    t.return !== null && (ce(t, 1), Vs(t, 1, 0));
  }
  function Nf(t) {
    for (; t === Hn; )
      Hn = Bu[--Yu], Bu[Yu] = null, Da = Bu[--Yu], Bu[Yu] = null;
    for (; t === Oe; )
      Oe = Nl[--Dl], Nl[Dl] = null, Kl = Nl[--Dl], Nl[Dl] = null, Zl = Nl[--Dl], Nl[Dl] = null;
  }
  function Ls(t, l) {
    Nl[Dl++] = Zl, Nl[Dl++] = Kl, Nl[Dl++] = Oe, Zl = l.id, Kl = l.overflow, Oe = t;
  }
  var Yt = null, Et = null, F = !1, Ae = null, Ml = !1, Df = Error(r(519));
  function pe(t) {
    var l = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ma(pl(l, t)), Df;
  }
  function Zs(t) {
    var l = t.stateNode, e = t.type, u = t.memoizedProps;
    switch (l[Qt] = t, l[el] = u, e) {
      case "dialog":
        k("cancel", l), k("close", l);
        break;
      case "iframe":
      case "object":
      case "embed":
        k("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < ka.length; e++)
          k(ka[e], l);
        break;
      case "source":
        k("error", l);
        break;
      case "img":
      case "image":
      case "link":
        k("error", l), k("load", l);
        break;
      case "details":
        k("toggle", l);
        break;
      case "input":
        k("invalid", l), es(
          l,
          u.value,
          u.defaultValue,
          u.checked,
          u.defaultChecked,
          u.type,
          u.name,
          !0
        );
        break;
      case "select":
        k("invalid", l);
        break;
      case "textarea":
        k("invalid", l), as(l, u.value, u.defaultValue, u.children);
    }
    e = u.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || l.textContent === "" + e || u.suppressHydrationWarning === !0 || rd(l.textContent, e) ? (u.popover != null && (k("beforetoggle", l), k("toggle", l)), u.onScroll != null && k("scroll", l), u.onScrollEnd != null && k("scrollend", l), u.onClick != null && (l.onclick = Ll), l = !0) : l = !1, l || pe(t, !0);
  }
  function Bn(t) {
    for (Yt = t.return; Yt; )
      switch (Yt.tag) {
        case 5:
        case 31:
        case 13:
          Ml = !1;
          return;
        case 27:
        case 3:
          Ml = !0;
          return;
        default:
          Yt = Yt.return;
      }
  }
  function Gu(t) {
    if (t !== Yt) return !1;
    if (!F) return Bn(t), F = !0, !1;
    var l = t.tag, e;
    if ((e = l !== 3 && l !== 27) && ((e = l === 5) && (e = t.type, e = !(e !== "form" && e !== "button") || ao(t.type, t.memoizedProps)), e = !e), e && Et && pe(t), Bn(t), l === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Et = Cd(t);
    } else if (l === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Et = Cd(t);
    } else
      l === 27 ? (l = Et, Ve(t.type) ? (t = mo, mo = null, Et = t) : Et = l) : Et = Yt ? Rl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function au() {
    Et = Yt = null, F = !1;
  }
  function Mf() {
    var t = Ae;
    return t !== null && (il === null ? il = t : il.push.apply(
      il,
      t
    ), Ae = null), t;
  }
  function Ma(t) {
    Ae === null ? Ae = [t] : Ae.push(t);
  }
  var Cf = Ql(null), nu = null, oe = null;
  function Ne(t, l, e) {
    bt(Cf, l._currentValue), l._currentValue = e;
  }
  function se(t) {
    t._currentValue = Cf.current, Xt(Cf);
  }
  function Yn(t, l, e) {
    for (; t !== null; ) {
      var u = t.alternate;
      if ((t.childLanes & l) !== l ? (t.childLanes |= l, u !== null && (u.childLanes |= l)) : u !== null && (u.childLanes & l) !== l && (u.childLanes |= l), t === e) break;
      t = t.return;
    }
  }
  function Rf(t, l, e, u) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null; ) {
      var n = a.dependencies;
      if (n !== null) {
        var i = a.child;
        n = n.firstContext;
        t: for (; n !== null; ) {
          var f = n;
          n = a;
          for (var c = 0; c < l.length; c++)
            if (f.context === l[c]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Yn(
                n.return,
                e,
                t
              ), u || (i = null);
              break t;
            }
          n = f.next;
        }
      } else if (a.tag === 18) {
        if (i = a.return, i === null) throw Error(r(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Yn(i, e, t), i = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= e, i = a.alternate, i !== null && (i.lanes |= e), Yn(
          a.return,
          e,
          t
        ), i = a.child, i = i !== null ? i.sibling : null) : i = a.child;
      if (i !== null) i.return = a;
      else
        for (i = a; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (a = i.sibling, a !== null) {
            a.return = i.return, i = a;
            break;
          }
          i = i.return;
        }
      a = i;
    }
  }
  function iu(t, l, e, u) {
    t = null;
    for (var a = l, n = !1; a !== null; ) {
      if (!n) {
        if ((a.flags & 524288) !== 0) n = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var i = a.alternate;
        if (i === null) throw Error(r(387));
        if (i = i.memoizedProps, i !== null) {
          var f = a.type;
          yl(a.pendingProps.value, i.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (a === sn.current) {
        if (i = a.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(oa) : t = [oa]);
      }
      a = a.return;
    }
    return t !== null && Rf(
      l,
      t,
      e,
      u
    ), l.flags |= 262144, t !== null;
  }
  function Gn(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!yl(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function fu(t) {
    nu = t, oe = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Vt(t) {
    return Ks(nu, t);
  }
  function jn(t, l) {
    return nu === null && fu(t), Ks(t, l);
  }
  function Ks(t, l) {
    var e = l._currentValue;
    if (l = { context: l, memoizedValue: e, next: null }, oe === null) {
      if (t === null) throw Error(r(308));
      oe = l, t.dependencies = { lanes: 0, firstContext: l }, t.flags |= 524288;
    } else oe = oe.next = l;
    return e;
  }
  var pm = typeof AbortController < "u" ? AbortController : function() {
    var t = [], l = this.signal = {
      aborted: !1,
      addEventListener: function(e, u) {
        t.push(u);
      }
    };
    this.abort = function() {
      l.aborted = !0, t.forEach(function(e) {
        return e();
      });
    };
  }, Nm = o.unstable_scheduleCallback, Dm = o.unstable_NormalPriority, Mt = {
    $$typeof: qt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Uf() {
    return {
      controller: new pm(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ca(t) {
    t.refCount--, t.refCount === 0 && Nm(Dm, function() {
      t.controller.abort();
    });
  }
  function ws(t, l) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var e = t.transitionTypes;
      for (e === null && (e = t.transitionTypes = []), t = 0; t < l.length; t++) {
        var u = l[t];
        e.indexOf(u) === -1 && e.push(u);
      }
    }
  }
  var Ra = null;
  function Mm(t) {
    var l = t.transitionTypes;
    return t.transitionTypes = null, l;
  }
  var Ua = null, xf = 0, cu = 0, ju = null;
  function Cm(t, l) {
    if (Ua === null) {
      var e = Ua = [];
      xf = 0, cu = Fc(), ju = {
        status: "pending",
        value: void 0,
        then: function(u) {
          e.push(u);
        }
      };
    }
    return xf++, l.then(Js, Js), l;
  }
  function Js() {
    if (--xf === 0 && (Ra = null, Ua !== null)) {
      ju !== null && (ju.status = "fulfilled");
      var t = Ua;
      Ua = null, cu = 0, ju = null;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function Rm(t, l) {
    var e = [], u = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        e.push(a);
      }
    };
    return t.then(
      function() {
        u.status = "fulfilled", u.value = l;
        for (var a = 0; a < e.length; a++) (0, e[a])(l);
      },
      function(a) {
        for (u.status = "rejected", u.reason = a, a = 0; a < e.length; a++)
          (0, e[a])(void 0);
      }
    ), u;
  }
  var $s = H.S;
  H.S = function(t, l) {
    if (X0 = rl(), typeof l == "object" && l !== null && typeof l.then == "function" && Cm(t, l), Ra !== null)
      for (var e = ua; e !== null; )
        ws(e, Ra), e = e.next;
    if (e = t.types, e !== null) {
      for (var u = ua; u !== null; )
        ws(u, e), u = u.next;
      if (cu !== 0) {
        u = Ra, u === null && (u = Ra = []);
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          u.indexOf(n) === -1 && u.push(n);
        }
      }
    }
    $s !== null && $s(t, l);
  };
  var ou = Ql(null);
  function Hf() {
    var t = ou.current;
    return t !== null ? t : St.pooledCache;
  }
  function Xn(t, l) {
    l === null ? bt(ou, ou.current) : bt(ou, l.pool);
  }
  function Fs() {
    var t = Hf();
    return t === null ? null : { parent: Mt._currentValue, pool: t };
  }
  var Xu = Error(r(460)), qf = Error(r(474)), Qn = Error(r(542)), Vn = { then: function() {
  } };
  function Ws(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function ks(t, l, e) {
    switch (e = t[e], e === void 0 ? t.push(l) : e !== l && (l.then(Ll, Ll), l = e), l.status) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw t = l.reason, Ps(t), t === void 0 && !("reason" in l) ? Error(r(600)) : t;
      default:
        if (typeof l.status == "string") l.then(Ll, Ll);
        else {
          if (t = St, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
          t = l, t.status = "pending", t.then(
            function(u) {
              if (l.status === "pending") {
                var a = l;
                a.status = "fulfilled", a.value = u;
              }
            },
            function(u) {
              if (l.status === "pending") {
                var a = l;
                a.status = "rejected", a.reason = u;
              }
            }
          );
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw t = l.reason, Ps(t), t;
        }
        throw ru = l, Xu;
    }
  }
  function su(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (ru = e, Xu) : e;
    }
  }
  var ru = null;
  function Is() {
    if (ru === null) throw Error(r(459));
    var t = ru;
    return ru = null, t;
  }
  function Ps(t) {
    if (t === Xu || t === Qn)
      throw Error(r(483));
  }
  var Qu = null, xa = 0;
  function Ln(t) {
    var l = xa;
    return xa += 1, Qu === null && (Qu = []), ks(Qu, t, l);
  }
  function De(t, l) {
    l = l.props.ref, t.ref = l !== void 0 ? l : null;
  }
  function Zn(t, l) {
    throw l.$$typeof === it ? Error(r(525)) : (t = Object.prototype.toString.call(l), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t
      )
    ));
  }
  function tr(t) {
    function l(m, s) {
      if (t) {
        var h = m.deletions;
        h === null ? (m.deletions = [s], m.flags |= 16) : h.push(s);
      }
    }
    function e(m, s) {
      if (!t) return null;
      for (; s !== null; )
        l(m, s), s = s.sibling;
      return null;
    }
    function u(m) {
      for (var s = /* @__PURE__ */ new Map(); m !== null; )
        m.key === null ? s.set(m.index, m) : s.set(m.key, m), m = m.sibling;
      return s;
    }
    function a(m, s) {
      return m = fe(m, s), m.index = 0, m.sibling = null, m;
    }
    function n(m, s, h) {
      return m.index = h, t ? (h = m.alternate, h !== null ? (h = h.index, h < s ? (m.flags |= 2, s) : h) : (m.flags |= 134217730, s)) : (m.flags |= 1048576, s);
    }
    function i(m) {
      return t && m.alternate === null && (m.flags |= 134217730), m;
    }
    function f(m, s, h, T) {
      return s === null || s.tag !== 6 ? (s = Af(h, m.mode, T), s.return = m, s) : (s = a(s, h), s.return = m, s);
    }
    function c(m, s, h, T) {
      var M = h.type;
      return M === zl ? (m = b(
        m,
        s,
        h.props.children,
        T,
        h.key
      ), De(m, h), m) : s !== null && (s.elementType === M || typeof M == "object" && M !== null && M.$$typeof === ot && su(M) === s.type) ? (s = a(s, h.props), De(s, h), s.return = m, s) : (s = xn(
        h.type,
        h.key,
        h.props,
        null,
        m.mode,
        T
      ), De(s, h), s.return = m, s);
    }
    function y(m, s, h, T) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== h.containerInfo || s.stateNode.implementation !== h.implementation ? (s = pf(h, m.mode, T), s.return = m, s) : (s = a(s, h.children || []), s.return = m, s);
    }
    function b(m, s, h, T, M) {
      return s === null || s.tag !== 7 ? (s = uu(
        h,
        m.mode,
        T,
        M
      ), s.return = m, s) : (s = a(s, h), s.return = m, s);
    }
    function _(m, s, h) {
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return s = Af(
          "" + s,
          m.mode,
          h
        ), s.return = m, s;
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case Xl:
            return h = xn(
              s.type,
              s.key,
              s.props,
              null,
              m.mode,
              h
            ), De(h, s), h.return = m, h;
          case _l:
            return s = pf(
              s,
              m.mode,
              h
            ), s.return = m, s;
          case ot:
            return s = su(s), _(m, s, h);
        }
        if (ft(s) || Y(s))
          return s = uu(
            s,
            m.mode,
            h,
            null
          ), s.return = m, s;
        if (typeof s.then == "function")
          return _(m, Ln(s), h);
        if (s.$$typeof === qt)
          return _(
            m,
            jn(m, s),
            h
          );
        Zn(m, s);
      }
      return null;
    }
    function v(m, s, h, T) {
      var M = s !== null ? s.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return M !== null ? null : f(m, s, "" + h, T);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Xl:
            return h.key === M ? c(m, s, h, T) : null;
          case _l:
            return h.key === M ? y(m, s, h, T) : null;
          case ot:
            return h = su(h), v(m, s, h, T);
        }
        if (ft(h) || Y(h))
          return M !== null ? null : b(m, s, h, T, null);
        if (typeof h.then == "function")
          return v(
            m,
            s,
            Ln(h),
            T
          );
        if (h.$$typeof === qt)
          return v(
            m,
            s,
            jn(m, h),
            T
          );
        Zn(m, h);
      }
      return null;
    }
    function S(m, s, h, T, M) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return m = m.get(h) || null, f(s, m, "" + T, M);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Xl:
            return m = m.get(
              T.key === null ? h : T.key
            ) || null, c(s, m, T, M);
          case _l:
            return m = m.get(
              T.key === null ? h : T.key
            ) || null, y(s, m, T, M);
          case ot:
            return T = su(T), S(
              m,
              s,
              h,
              T,
              M
            );
        }
        if (ft(T) || Y(T))
          return m = m.get(h) || null, b(s, m, T, M, null);
        if (typeof T.then == "function")
          return S(
            m,
            s,
            h,
            Ln(T),
            M
          );
        if (T.$$typeof === qt)
          return S(
            m,
            s,
            h,
            jn(s, T),
            M
          );
        Zn(s, T);
      }
      return null;
    }
    function A(m, s, h, T) {
      for (var M = null, P = null, q = s, j = s = 0, Ut = null; q !== null && j < h.length; j++) {
        q.index > j ? (Ut = q, q = null) : Ut = q.sibling;
        var et = v(
          m,
          q,
          h[j],
          T
        );
        if (et === null) {
          q === null && (q = Ut);
          break;
        }
        t && q && et.alternate === null && l(m, q), s = n(et, s, j), P === null ? M = et : P.sibling = et, P = et, q = Ut;
      }
      if (j === h.length)
        return e(m, q), F && ce(m, j), M;
      if (q === null) {
        for (; j < h.length; j++)
          q = _(m, h[j], T), q !== null && (s = n(
            q,
            s,
            j
          ), P === null ? M = q : P.sibling = q, P = q);
        return F && ce(m, j), M;
      }
      for (q = u(q); j < h.length; j++)
        Ut = S(
          q,
          m,
          j,
          h[j],
          T
        ), Ut !== null && (t && (et = Ut.alternate, et !== null && q.delete(et.key === null ? j : et.key)), s = n(
          Ut,
          s,
          j
        ), P === null ? M = Ut : P.sibling = Ut, P = Ut);
      return t && q.forEach(function(Je) {
        return l(m, Je);
      }), F && ce(m, j), M;
    }
    function C(m, s, h, T) {
      if (h == null) throw Error(r(151));
      for (var M = null, P = null, q = s, j = s = 0, Ut = null, et = h.next(); q !== null && !et.done; j++, et = h.next()) {
        q.index > j ? (Ut = q, q = null) : Ut = q.sibling;
        var Je = v(m, q, et.value, T);
        if (Je === null) {
          q === null && (q = Ut);
          break;
        }
        t && q && Je.alternate === null && l(m, q), s = n(Je, s, j), P === null ? M = Je : P.sibling = Je, P = Je, q = Ut;
      }
      if (et.done)
        return e(m, q), F && ce(m, j), M;
      if (q === null) {
        for (; !et.done; j++, et = h.next())
          et = _(m, et.value, T), et !== null && (s = n(et, s, j), P === null ? M = et : P.sibling = et, P = et);
        return F && ce(m, j), M;
      }
      for (q = u(q); !et.done; j++, et = h.next())
        et = S(q, m, j, et.value, T), et !== null && (t && (Ut = et.alternate, Ut !== null && q.delete(
          Ut.key === null ? j : Ut.key
        )), s = n(et, s, j), P === null ? M = et : P.sibling = et, P = et);
      return t && q.forEach(function(rh) {
        return l(m, rh);
      }), F && ce(m, j), M;
    }
    function w(m, s, h, T) {
      if (typeof h == "object" && h !== null && h.type === zl && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Xl:
            t: {
              for (var M = h.key; s !== null; ) {
                if (s.key === M) {
                  if (M = h.type, M === zl) {
                    if (s.tag === 7) {
                      e(
                        m,
                        s.sibling
                      ), T = a(
                        s,
                        h.props.children
                      ), De(T, h), T.return = m, m = T;
                      break t;
                    }
                  } else if (s.elementType === M || typeof M == "object" && M !== null && M.$$typeof === ot && su(M) === s.type) {
                    e(
                      m,
                      s.sibling
                    ), T = a(s, h.props), De(T, h), T.return = m, m = T;
                    break t;
                  }
                  e(m, s);
                  break;
                } else l(m, s);
                s = s.sibling;
              }
              h.type === zl ? (T = uu(
                h.props.children,
                m.mode,
                T,
                h.key
              ), De(T, h), T.return = m, m = T) : (T = xn(
                h.type,
                h.key,
                h.props,
                null,
                m.mode,
                T
              ), De(T, h), T.return = m, m = T);
            }
            return i(m);
          case _l:
            t: {
              for (M = h.key; s !== null; ) {
                if (s.key === M)
                  if (s.tag === 4 && s.stateNode.containerInfo === h.containerInfo && s.stateNode.implementation === h.implementation) {
                    e(
                      m,
                      s.sibling
                    ), T = a(s, h.children || []), T.return = m, m = T;
                    break t;
                  } else {
                    e(m, s);
                    break;
                  }
                else l(m, s);
                s = s.sibling;
              }
              T = pf(h, m.mode, T), T.return = m, m = T;
            }
            return i(m);
          case ot:
            return h = su(h), w(
              m,
              s,
              h,
              T
            );
        }
        if (ft(h))
          return A(
            m,
            s,
            h,
            T
          );
        if (Y(h)) {
          if (M = Y(h), typeof M != "function") throw Error(r(150));
          return h = M.call(h), C(
            m,
            s,
            h,
            T
          );
        }
        if (typeof h.then == "function")
          return w(
            m,
            s,
            Ln(h),
            T
          );
        if (h.$$typeof === qt)
          return w(
            m,
            s,
            jn(m, h),
            T
          );
        Zn(m, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, s !== null && s.tag === 6 ? (e(m, s.sibling), T = a(s, h), T.return = m, m = T) : (e(m, s), T = Af(h, m.mode, T), T.return = m, m = T), i(m)) : e(m, s);
    }
    return function(m, s, h, T) {
      try {
        xa = 0;
        var M = w(
          m,
          s,
          h,
          T
        );
        return Qu = null, M;
      } catch (q) {
        if (q === Xu || q === Qn) throw q;
        var P = ul(29, q, null, m.mode);
        return P.lanes = T, P.return = m, P;
      } finally {
      }
    };
  }
  var du = tr(!0), lr = tr(!1), Me = !1;
  function Bf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Yf(t, l) {
    t = t.updateQueue, l.updateQueue === t && (l.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Ce(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Re(t, l, e) {
    var u = t.updateQueue;
    if (u === null) return null;
    if (u = u.shared, (ct & 2) !== 0) {
      var a = u.pending;
      return a === null ? l.next = l : (l.next = a.next, a.next = l), u.pending = l, l = Un(t), Gs(t, null, e), l;
    }
    return Rn(t, u, l, e), Un(t);
  }
  function Ha(t, l, e) {
    if (l = l.updateQueue, l !== null && (l = l.shared, (e & 4194048) !== 0)) {
      var u = l.lanes;
      u &= t.pendingLanes, e |= u, l.lanes = e, Vo(t, e);
    }
  }
  function Gf(t, l) {
    var e = t.updateQueue, u = t.alternate;
    if (u !== null && (u = u.updateQueue, e === u)) {
      var a = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? a = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? a = n = l : n = n.next = l;
      } else a = n = l;
      e = {
        baseState: u.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: n,
        shared: u.shared,
        callbacks: u.callbacks
      }, t.updateQueue = e;
      return;
    }
    t = e.lastBaseUpdate, t === null ? e.firstBaseUpdate = l : t.next = l, e.lastBaseUpdate = l;
  }
  var jf = !1;
  function qa() {
    if (jf) {
      var t = ju;
      if (t !== null) throw t;
    }
  }
  function Ba(t, l, e, u) {
    jf = !1;
    var a = t.updateQueue;
    Me = !1;
    var n = a.firstBaseUpdate, i = a.lastBaseUpdate, f = a.shared.pending;
    if (f !== null) {
      a.shared.pending = null;
      var c = f, y = c.next;
      c.next = null, i === null ? n = y : i.next = y, i = c;
      var b = t.alternate;
      b !== null && (b = b.updateQueue, f = b.lastBaseUpdate, f !== i && (f === null ? b.firstBaseUpdate = y : f.next = y, b.lastBaseUpdate = c));
    }
    if (n !== null) {
      var _ = a.baseState;
      i = 0, b = y = c = null, f = n;
      do {
        var v = f.lane & -536870913, S = v !== f.lane;
        if (S ? (I & v) === v : (u & v) === v) {
          v !== 0 && v === cu && (jf = !0), b !== null && (b = b.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var A = t, C = f;
            v = l;
            var w = e;
            switch (C.tag) {
              case 1:
                if (A = C.payload, typeof A == "function") {
                  _ = A.call(w, _, v);
                  break t;
                }
                _ = A;
                break t;
              case 3:
                A.flags = A.flags & -65537 | 128;
              case 0:
                if (A = C.payload, v = typeof A == "function" ? A.call(w, _, v) : A, v == null) break t;
                _ = J({}, _, v);
                break t;
              case 2:
                Me = !0;
            }
          }
          v = f.callback, v !== null && (t.flags |= 64, S && (t.flags |= 8192), S = a.callbacks, S === null ? a.callbacks = [v] : S.push(v));
        } else
          S = {
            lane: v,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, b === null ? (y = b = S, c = _) : b = b.next = S, i |= v;
        if (f = f.next, f === null) {
          if (f = a.shared.pending, f === null)
            break;
          S = f, f = S.next, S.next = null, a.lastBaseUpdate = S, a.shared.pending = null;
        }
      } while (!0);
      b === null && (c = _), a.baseState = c, a.firstBaseUpdate = y, a.lastBaseUpdate = b, n === null && (a.shared.lanes = 0), Ge |= i, t.lanes = i, t.memoizedState = _;
    }
  }
  function er(t, l) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(l);
  }
  function ur(t, l) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++)
        er(e[t], l);
  }
  var Ue = Ql(null), Kn = Ql(0);
  function ar(t, l) {
    t = ye, bt(Kn, t), bt(Ue, l), ye = t | l.baseLanes;
  }
  function Xf() {
    bt(Kn, ye), bt(Ue, Ue.current);
  }
  function Qf() {
    ye = Kn.current, Xt(Ue), Xt(Kn);
  }
  var Lt = Ql(null), Wt = null;
  function xe(t) {
    var l = t.alternate;
    bt(Zt, Zt.current & 1), bt(Lt, t), Wt === null && (l === null || Ue.current !== null || l.memoizedState !== null) && (Wt = t);
  }
  function Vf(t) {
    bt(Zt, Zt.current), bt(Lt, t), Wt === null && (Wt = t);
  }
  function nr(t) {
    t.tag === 22 ? (bt(Zt, Zt.current), bt(Lt, t), Wt === null && (Wt = t)) : He();
  }
  function He() {
    bt(Zt, Zt.current), bt(Lt, Lt.current);
  }
  function hl(t) {
    Xt(Lt), Wt === t && (Wt = null), Xt(Zt);
  }
  var Zt = Ql(0);
  function Ya(t, l) {
    bt(Lt, Lt.current), bt(Zt, l);
  }
  function Lf(t) {
    Xt(Zt), Xt(Lt), Wt === t && (Wt = null);
  }
  function wn(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || ro(e) || vo(e)))
          return l;
      } else if (l.tag === 19 && l.memoizedProps.revealOrder !== "independent") {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
    return null;
  }
  var re = 0, K = null, ht = null, Ct = null, Jn = !1, Vu = !1, vu = !1, $n = 0, Ga = 0, Lu = null, Um = 0;
  function At() {
    throw Error(r(321));
  }
  function Zf(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++)
      if (!yl(t[e], l[e])) return !1;
    return !0;
  }
  function Kf(t, l, e, u, a, n) {
    return re = n, K = l, l.memoizedState = null, l.updateQueue = null, l.lanes = 0, H.H = t === null || t.memoizedState === null ? Vr : Lr, vu = !1, n = e(u, a), vu = !1, Vu && (n = fr(
      l,
      e,
      u,
      a
    )), ir(t), n;
  }
  function ir(t) {
    H.H = li;
    var l = ht !== null && ht.next !== null;
    if (re = 0, Ct = ht = K = null, Jn = !1, Ga = 0, Lu = null, l) throw Error(r(300));
    t === null || Rt || (t = t.dependencies, t !== null && Gn(t) && (Rt = !0));
  }
  function fr(t, l, e, u) {
    K = t;
    var a = 0;
    do {
      if (Vu && (Lu = null), Ga = 0, Vu = !1, 25 <= a) throw Error(r(301));
      if (a += 1, Ct = ht = null, t.updateQueue != null) {
        var n = t.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      H.H = Xm, n = l(e, u);
    } while (Vu);
    return n;
  }
  function xm() {
    var t = H.H, l = t.useState()[0];
    return l = typeof l.then == "function" ? ja(l) : l, t = t.useState()[0], (ht !== null ? ht.memoizedState : null) !== t && (K.flags |= 1024), l;
  }
  function wf() {
    var t = $n !== 0;
    return $n = 0, t;
  }
  function Jf(t, l, e) {
    l.updateQueue = t.updateQueue, l.flags &= -2053, t.lanes &= ~e;
  }
  function $f(t) {
    if (Jn) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        l !== null && (l.pending = null), t = t.next;
      }
      Jn = !1;
    }
    re = 0, Ct = ht = K = null, Vu = !1, Ga = $n = 0, Lu = null;
  }
  function Pt() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ct === null ? K.memoizedState = Ct = t : Ct = Ct.next = t, Ct;
  }
  function Nt() {
    if (ht === null) {
      var t = K.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ht.next;
    var l = Ct === null ? K.memoizedState : Ct.next;
    if (l !== null)
      Ct = l, ht = t;
    else {
      if (t === null)
        throw K.alternate === null ? Error(r(467)) : Error(r(310));
      ht = t, t = {
        memoizedState: ht.memoizedState,
        baseState: ht.baseState,
        baseQueue: ht.baseQueue,
        queue: ht.queue,
        next: null
      }, Ct === null ? K.memoizedState = Ct = t : Ct = Ct.next = t;
    }
    return Ct;
  }
  function Fn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ja(t) {
    var l = Ga;
    return Ga += 1, Lu === null && (Lu = []), t = ks(Lu, t, l), l = K, (Ct === null ? l.memoizedState : Ct.next) === null && (l = l.alternate, H.H = l === null || l.memoizedState === null ? Vr : Lr), t;
  }
  function Wn(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ja(t);
      if (t.$$typeof === z) return;
      if (t.$$typeof === qt) return Vt(t);
    }
    throw Error(r(438, String(t)));
  }
  function Ff(t) {
    var l = null, e = K.updateQueue;
    if (e !== null && (l = e.memoCache), l == null) {
      var u = K.alternate;
      u !== null && (u = u.updateQueue, u !== null && (u = u.memoCache, u != null && (l = {
        data: u.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (l == null && (l = { data: [], index: 0 }), e === null && (e = Fn(), K.updateQueue = e), e.memoCache = l, e = l.data[l.index], e === void 0)
      for (e = l.data[l.index] = Array(t), u = 0; u < t; u++)
        e[u] = We;
    return l.index++, e;
  }
  function de(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function kn(t) {
    var l = Nt();
    return Wf(l, ht, t);
  }
  function Wf(t, l, e) {
    var u = t.queue;
    if (u === null) throw Error(r(311));
    u.lastRenderedReducer = e;
    var a = t.baseQueue, n = u.pending;
    if (n !== null) {
      if (a !== null) {
        var i = a.next;
        a.next = n.next, n.next = i;
      }
      l.baseQueue = a = n, u.pending = null;
    }
    if (n = t.baseState, a === null) t.memoizedState = n;
    else {
      l = a.next;
      var f = i = null, c = null, y = l, b = !1;
      do {
        var _ = y.lane & -536870913;
        if (_ !== y.lane ? (I & _) === _ : (re & _) === _) {
          var v = y.revertLane;
          if (v === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), _ === cu && (b = !0);
          else if ((re & v) === v) {
            y = y.next, v === cu && (b = !0);
            continue;
          } else
            _ = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, c === null ? (f = c = _, i = n) : c = c.next = _, K.lanes |= v, Ge |= v;
          _ = y.action, vu && e(n, _), n = y.hasEagerState ? y.eagerState : e(n, _);
        } else
          v = {
            lane: _,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, c === null ? (f = c = v, i = n) : c = c.next = v, K.lanes |= _, Ge |= _;
        y = y.next;
      } while (y !== null && y !== l);
      if (c === null ? i = n : c.next = f, !yl(n, t.memoizedState) && (Rt = !0, b && (e = ju, e !== null)))
        throw e;
      t.memoizedState = n, t.baseState = i, t.baseQueue = c, u.lastRenderedState = n;
    }
    return a === null && (u.lanes = 0), [t.memoizedState, u.dispatch];
  }
  function kf(t) {
    var l = Nt(), e = l.queue;
    if (e === null) throw Error(r(311));
    e.lastRenderedReducer = t;
    var u = e.dispatch, a = e.pending, n = l.memoizedState;
    if (a !== null) {
      e.pending = null;
      var i = a = a.next;
      do
        n = t(n, i.action), i = i.next;
      while (i !== a);
      yl(n, l.memoizedState) || (Rt = !0), l.memoizedState = n, l.baseQueue === null && (l.baseState = n), e.lastRenderedState = n;
    }
    return [n, u];
  }
  function cr(t, l, e) {
    var u = K, a = Nt(), n = F;
    if (n) {
      if (e === void 0) throw Error(r(407));
      e = e();
    } else e = l();
    var i = !yl(
      (ht || a).memoizedState,
      e
    );
    if (i && (a.memoizedState = e, Rt = !0), a = a.queue, tc(rr.bind(null, u, a, t), [
      t
    ]), t = a.getSnapshot !== l || i || Ct !== null && (Ct.memoizedState.tag & 1) !== 0, Zu(
      t ? 9 : 8,
      { destroy: void 0 },
      sr.bind(null, u, a, e, l),
      null
    ), t) {
      if (u.flags |= 2048, St === null) throw Error(r(349));
      n || (re & 127) !== 0 || or(u, l, e);
    }
    return e;
  }
  function or(t, l, e) {
    t.flags |= 16384, t = { getSnapshot: l, value: e }, l = K.updateQueue, l === null ? (l = Fn(), K.updateQueue = l, l.stores = [t]) : (e = l.stores, e === null ? l.stores = [t] : e.push(t));
  }
  function sr(t, l, e, u) {
    l.value = e, l.getSnapshot = u, dr(l) && vr(t);
  }
  function rr(t, l, e) {
    return e(function() {
      dr(l) && vr(t);
    });
  }
  function dr(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !yl(t, e);
    } catch {
      return !0;
    }
  }
  function vr(t) {
    var l = eu(t, 2);
    l !== null && fl(l, t, 2);
  }
  function If(t) {
    var l = Pt();
    if (typeof t == "function") {
      var e = t;
      if (t = e(), vu) {
        Te(!0);
        try {
          e();
        } finally {
          Te(!1);
        }
      }
    }
    return l.memoizedState = l.baseState = t, l.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: de,
      lastRenderedState: t
    }, l;
  }
  function mr(t, l, e, u) {
    return t.baseState = e, Wf(
      t,
      ht,
      typeof u == "function" ? u : de
    );
  }
  function Hm(t, l, e, u, a) {
    if (ti(t)) throw Error(r(485));
    if (t = l.action, t !== null) {
      var n = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      H.T !== null ? e(!0) : n.isTransition = !1, u(n), e = l.pending, e === null ? (n.next = l.pending = n, yr(l, n)) : (n.next = e.next, l.pending = e.next = n);
    }
  }
  function yr(t, l) {
    var e = l.action, u = l.payload, a = t.state;
    if (l.isTransition) {
      var n = H.T, i = {};
      i.types = n !== null ? n.types : null, H.T = i;
      try {
        var f = e(a, u), c = H.S;
        c !== null && c(i, f), hr(t, l, f);
      } catch (y) {
        Pf(t, l, y);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), H.T = n;
      }
    } else
      try {
        n = e(a, u), hr(t, l, n);
      } catch (y) {
        Pf(t, l, y);
      }
  }
  function hr(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(u) {
        gr(t, l, u);
      },
      function(u) {
        return Pf(t, l, u);
      }
    ) : gr(t, l, e);
  }
  function gr(t, l, e) {
    l.status = "fulfilled", l.value = e, Sr(l), t.state = e, l = t.pending, l !== null && (e = l.next, e === l ? t.pending = null : (e = e.next, l.next = e, yr(t, e)));
  }
  function Pf(t, l, e) {
    var u = t.pending;
    if (t.pending = null, u !== null) {
      u = u.next;
      do
        l.status = "rejected", l.reason = e, Sr(l), l = l.next;
      while (l !== u);
    }
    t.action = null;
  }
  function Sr(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function br(t, l) {
    return l;
  }
  function Er(t, l) {
    if (F) {
      var e = St.formState;
      if (e !== null) {
        t: {
          var u = K;
          if (F) {
            if (Et) {
              l: {
                for (var a = Et, n = Ml; a.nodeType !== 8; ) {
                  if (!n) {
                    a = null;
                    break l;
                  }
                  if (a = Rl(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break l;
                  }
                }
                n = a.data, a = n === "F!" || n === "F" ? a : null;
              }
              if (a) {
                Et = Rl(
                  a.nextSibling
                ), u = a.data === "F!";
                break t;
              }
            }
            pe(u);
          }
          u = !1;
        }
        u && (l = e[0]);
      }
    }
    return e = Pt(), e.memoizedState = e.baseState = l, u = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: br,
      lastRenderedState: l
    }, e.queue = u, e = jr.bind(
      null,
      K,
      u
    ), u.dispatch = e, u = If(!1), n = nc.bind(
      null,
      K,
      !1,
      u.queue
    ), u = Pt(), a = {
      state: l,
      dispatch: null,
      action: t,
      pending: null
    }, u.queue = a, e = Hm.bind(
      null,
      K,
      a,
      n,
      e
    ), a.dispatch = e, u.memoizedState = t, [l, e, !1];
  }
  function Tr(t) {
    var l = Nt();
    return _r(l, ht, t);
  }
  function _r(t, l, e) {
    if (l = Wf(
      t,
      l,
      br
    )[0], t = kn(de)[0], typeof l == "object" && l !== null && typeof l.then == "function")
      try {
        var u = ja(l);
      } catch (i) {
        throw i === Xu ? Qn : i;
      }
    else u = l;
    l = Nt();
    var a = l.queue, n = a.dispatch;
    return e !== l.memoizedState && (K.flags |= 2048, Zu(
      9,
      { destroy: void 0 },
      qm.bind(null, a, e),
      null
    )), [u, n, t];
  }
  function qm(t, l) {
    t.action = l;
  }
  function zr(t) {
    var l = Nt(), e = ht;
    if (e !== null)
      return _r(l, e, t);
    Nt(), l = l.memoizedState, e = Nt();
    var u = e.queue.dispatch;
    return e.memoizedState = t, [l, u, !1];
  }
  function Zu(t, l, e, u) {
    return t = { tag: t, create: e, deps: u, inst: l, next: null }, l = K.updateQueue, l === null && (l = Fn(), K.updateQueue = l), e = l.lastEffect, e === null ? l.lastEffect = t.next = t : (u = e.next, e.next = t, t.next = u, l.lastEffect = t), t;
  }
  function Or() {
    return Nt().memoizedState;
  }
  function In(t, l, e, u) {
    var a = Pt();
    K.flags |= t, a.memoizedState = Zu(
      1 | l,
      { destroy: void 0 },
      e,
      u === void 0 ? null : u
    );
  }
  function Pn(t, l, e, u) {
    var a = Nt();
    u = u === void 0 ? null : u;
    var n = a.memoizedState.inst;
    ht !== null && u !== null && Zf(u, ht.memoizedState.deps) ? a.memoizedState = Zu(l, n, e, u) : (K.flags |= t, a.memoizedState = Zu(
      1 | l,
      n,
      e,
      u
    ));
  }
  function Ar(t, l) {
    In(8390656, 8, t, l);
  }
  function tc(t, l) {
    Pn(2048, 8, t, l);
  }
  function Bm(t) {
    K.flags |= 4;
    var l = K.updateQueue;
    if (l === null)
      l = Fn(), K.updateQueue = l, l.events = [t];
    else {
      var e = l.events;
      e === null ? l.events = [t] : e.push(t);
    }
  }
  function pr(t) {
    var l = Nt().memoizedState;
    return Bm({ ref: l, nextImpl: t }), function() {
      if ((ct & 2) !== 0) throw Error(r(440));
      return l.impl.apply(void 0, arguments);
    };
  }
  function Nr(t, l) {
    return Pn(4, 2, t, l);
  }
  function Dr(t, l) {
    return Pn(4, 4, t, l);
  }
  function Mr(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function() {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return t = t(), l.current = t, function() {
        l.current = null;
      };
  }
  function Cr(t, l, e) {
    e = e != null ? e.concat([t]) : null, Pn(4, 4, Mr.bind(null, l, t), e);
  }
  function lc() {
  }
  function Rr(t, l) {
    var e = Nt();
    l = l === void 0 ? null : l;
    var u = e.memoizedState;
    return l !== null && Zf(l, u[1]) ? u[0] : (e.memoizedState = [t, l], t);
  }
  function Ur(t, l) {
    var e = Nt();
    l = l === void 0 ? null : l;
    var u = e.memoizedState;
    if (l !== null && Zf(l, u[1]))
      return u[0];
    if (u = t(), vu) {
      Te(!0);
      try {
        t();
      } finally {
        Te(!1);
      }
    }
    return e.memoizedState = [u, l], u;
  }
  function ec(t, l, e) {
    return e === void 0 || (re & 1073741824) !== 0 && (I & 261930) === 0 ? t.memoizedState = l : (t.memoizedState = e, t = V0(), K.lanes |= t, Ge |= t, e);
  }
  function xr(t, l, e, u) {
    return yl(e, l) ? e : Ue.current !== null ? (t = ec(t, e, u), yl(t, l) || (Rt = !0), t) : (re & 106) === 0 || (re & 1073741824) !== 0 && (I & 261930) === 0 ? (Rt = !0, t.memoizedState = e) : (t = V0(), K.lanes |= t, Ge |= t, l);
  }
  function Hr(t, l, e, u, a) {
    var n = V.p;
    V.p = n !== 0 && 8 > n ? n : 8;
    var i = H.T, f = {};
    f.types = i !== null ? i.types : null, H.T = f, nc(t, !1, l, e);
    try {
      var c = a(), y = H.S;
      if (y !== null && y(f, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var b = Rm(
          c,
          u
        );
        Xa(
          t,
          l,
          b,
          El(t)
        );
      } else
        Xa(
          t,
          l,
          u,
          El(t)
        );
    } catch (_) {
      Xa(
        t,
        l,
        { then: function() {
        }, status: "rejected", reason: _ },
        El()
      );
    } finally {
      V.p = n, i !== null && f.types !== null && (i.types = f.types), H.T = i;
    }
  }
  function Ym() {
  }
  function uc(t, l, e, u) {
    if (t.tag !== 5) throw Error(r(476));
    var a = qr(t).queue;
    Hr(
      t,
      a,
      l,
      le,
      e === null ? Ym : function() {
        return Br(t), e(u);
      }
    );
  }
  function qr(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: le,
      baseState: le,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: de,
        lastRenderedState: le
      },
      next: null
    };
    var e = {};
    return l.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: de,
        lastRenderedState: e
      },
      next: null
    }, t.memoizedState = l, t = t.alternate, t !== null && (t.memoizedState = l), l;
  }
  function Br(t) {
    var l = qr(t);
    l.next === null && (l = t.alternate.memoizedState), Xa(
      t,
      l.next.queue,
      {},
      El()
    );
  }
  function ac() {
    return Vt(oa);
  }
  function Yr() {
    return Nt().memoizedState;
  }
  function Gr() {
    return Nt().memoizedState;
  }
  function Gm(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = El();
          t = Ce(e);
          var u = Re(l, t, e);
          u !== null && (fl(u, l, e), Ha(u, l, e)), l = { cache: Uf() }, t.payload = l;
          return;
      }
      l = l.return;
    }
  }
  function jm(t, l, e) {
    var u = El();
    e = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ti(t) ? Xr(l, e) : (e = zf(t, l, e, u), e !== null && (fl(e, t, u), Qr(e, l, u)));
  }
  function jr(t, l, e) {
    var u = El();
    Xa(t, l, e, u);
  }
  function Xa(t, l, e, u) {
    var a = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ti(t)) Xr(l, a);
    else {
      var n = t.alternate;
      if (t.lanes === 0 && (n === null || n.lanes === 0) && (n = l.lastRenderedReducer, n !== null))
        try {
          var i = l.lastRenderedState, f = n(i, e);
          if (a.hasEagerState = !0, a.eagerState = f, yl(f, i))
            return Rn(t, l, a, 0), St === null && Cn(), !1;
        } catch {
        } finally {
        }
      if (e = zf(t, l, a, u), e !== null)
        return fl(e, t, u), Qr(e, l, u), !0;
    }
    return !1;
  }
  function nc(t, l, e, u) {
    if (u = {
      lane: 2,
      revertLane: Fc(),
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ti(t)) {
      if (l) throw Error(r(479));
    } else
      l = zf(
        t,
        e,
        u,
        2
      ), l !== null && fl(l, t, 2);
  }
  function ti(t) {
    var l = t.alternate;
    return t === K || l !== null && l === K;
  }
  function Xr(t, l) {
    Vu = Jn = !0;
    var e = t.pending;
    e === null ? l.next = l : (l.next = e.next, e.next = l), t.pending = l;
  }
  function Qr(t, l, e) {
    if ((e & 4194048) !== 0) {
      var u = l.lanes;
      u &= t.pendingLanes, e |= u, l.lanes = e, Vo(t, e);
    }
  }
  var li = {
    readContext: Vt,
    use: Wn,
    useCallback: At,
    useContext: At,
    useEffect: At,
    useImperativeHandle: At,
    useLayoutEffect: At,
    useInsertionEffect: At,
    useMemo: At,
    useReducer: At,
    useRef: At,
    useState: At,
    useDebugValue: At,
    useDeferredValue: At,
    useTransition: At,
    useSyncExternalStore: At,
    useId: At,
    useHostTransitionStatus: At,
    useFormState: At,
    useActionState: At,
    useOptimistic: At,
    useMemoCache: At,
    useCacheRefresh: At,
    useEffectEvent: At
  }, Vr = {
    readContext: Vt,
    use: Wn,
    useCallback: function(t, l) {
      return Pt().memoizedState = [
        t,
        l === void 0 ? null : l
      ], t;
    },
    useContext: Vt,
    useEffect: Ar,
    useImperativeHandle: function(t, l, e) {
      e = e != null ? e.concat([t]) : null, In(
        4194308,
        4,
        Mr.bind(null, l, t),
        e
      );
    },
    useLayoutEffect: function(t, l) {
      return In(4194308, 4, t, l);
    },
    useInsertionEffect: function(t, l) {
      In(4, 2, t, l);
    },
    useMemo: function(t, l) {
      var e = Pt();
      l = l === void 0 ? null : l;
      var u = t();
      if (vu) {
        Te(!0);
        try {
          t();
        } finally {
          Te(!1);
        }
      }
      return e.memoizedState = [u, l], u;
    },
    useReducer: function(t, l, e) {
      var u = Pt();
      if (e !== void 0) {
        var a = e(l);
        if (vu) {
          Te(!0);
          try {
            e(l);
          } finally {
            Te(!1);
          }
        }
      } else a = l;
      return u.memoizedState = u.baseState = a, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: a
      }, u.queue = t, t = t.dispatch = jm.bind(
        null,
        K,
        t
      ), [u.memoizedState, t];
    },
    useRef: function(t) {
      var l = Pt();
      return t = { current: t }, l.memoizedState = t;
    },
    useState: function(t) {
      t = If(t);
      var l = t.queue, e = jr.bind(null, K, l);
      return l.dispatch = e, [t.memoizedState, e];
    },
    useDebugValue: lc,
    useDeferredValue: function(t, l) {
      var e = Pt();
      return ec(e, t, l);
    },
    useTransition: function() {
      var t = If(!1);
      return t = Hr.bind(
        null,
        K,
        t.queue,
        !0,
        !1
      ), Pt().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, l, e) {
      var u = K, a = Pt();
      if (F) {
        if (e === void 0)
          throw Error(r(407));
        e = e();
      } else {
        if (e = l(), St === null)
          throw Error(r(349));
        (I & 127) !== 0 || or(u, l, e);
      }
      a.memoizedState = e;
      var n = { value: e, getSnapshot: l };
      return a.queue = n, Ar(rr.bind(null, u, n, t), [
        t
      ]), u.flags |= 2048, Zu(
        9,
        { destroy: void 0 },
        sr.bind(
          null,
          u,
          n,
          e,
          l
        ),
        null
      ), e;
    },
    useId: function() {
      var t = Pt(), l = St.identifierPrefix;
      if (F) {
        var e = Kl, u = Zl;
        e = (u & ~(1 << 32 - vl(u) - 1)).toString(32) + e, l = "_" + l + "R_" + e, e = $n++, 0 < e && (l += "H" + e.toString(32)), l += "_";
      } else
        e = Um++, l = "_" + l + "r_" + e.toString(32) + "_";
      return t.memoizedState = l;
    },
    useHostTransitionStatus: ac,
    useFormState: Er,
    useActionState: Er,
    useOptimistic: function(t) {
      var l = Pt();
      l.memoizedState = l.baseState = t;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return l.queue = e, l = nc.bind(
        null,
        K,
        !0,
        e
      ), e.dispatch = l, [t, l];
    },
    useMemoCache: Ff,
    useCacheRefresh: function() {
      return Pt().memoizedState = Gm.bind(
        null,
        K
      );
    },
    useEffectEvent: function(t) {
      var l = Pt(), e = { impl: t };
      return l.memoizedState = e, function() {
        if ((ct & 2) !== 0)
          throw Error(r(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Lr = {
    readContext: Vt,
    use: Wn,
    useCallback: Rr,
    useContext: Vt,
    useEffect: tc,
    useImperativeHandle: Cr,
    useInsertionEffect: Nr,
    useLayoutEffect: Dr,
    useMemo: Ur,
    useReducer: kn,
    useRef: Or,
    useState: function() {
      return kn(de);
    },
    useDebugValue: lc,
    useDeferredValue: function(t, l) {
      var e = Nt();
      return xr(
        e,
        ht.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = kn(de)[0], l = Nt().memoizedState;
      return [
        typeof t == "boolean" ? t : ja(t),
        l
      ];
    },
    useSyncExternalStore: cr,
    useId: Yr,
    useHostTransitionStatus: ac,
    useFormState: Tr,
    useActionState: Tr,
    useOptimistic: function(t, l) {
      var e = Nt();
      return mr(e, ht, t, l);
    },
    useMemoCache: Ff,
    useCacheRefresh: Gr,
    useEffectEvent: pr
  }, Xm = {
    readContext: Vt,
    use: Wn,
    useCallback: Rr,
    useContext: Vt,
    useEffect: tc,
    useImperativeHandle: Cr,
    useInsertionEffect: Nr,
    useLayoutEffect: Dr,
    useMemo: Ur,
    useReducer: kf,
    useRef: Or,
    useState: function() {
      return kf(de);
    },
    useDebugValue: lc,
    useDeferredValue: function(t, l) {
      var e = Nt();
      return ht === null ? ec(e, t, l) : xr(
        e,
        ht.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = kf(de)[0], l = Nt().memoizedState;
      return [
        typeof t == "boolean" ? t : ja(t),
        l
      ];
    },
    useSyncExternalStore: cr,
    useId: Yr,
    useHostTransitionStatus: ac,
    useFormState: zr,
    useActionState: zr,
    useOptimistic: function(t, l) {
      var e = Nt();
      return ht !== null ? mr(e, ht, t, l) : (e.baseState = t, [t, e.queue.dispatch]);
    },
    useMemoCache: Ff,
    useCacheRefresh: Gr,
    useEffectEvent: pr
  };
  function ic(t, l, e, u) {
    l = t.memoizedState, e = e(u, l), e = e == null ? l : J({}, l, e), t.memoizedState = e, t.lanes === 0 && (t.updateQueue.baseState = e);
  }
  var fc = {
    enqueueSetState: function(t, l, e) {
      t = t._reactInternals;
      var u = El(), a = Ce(u);
      a.payload = l, e != null && (a.callback = e), l = Re(t, a, u), l !== null && (fl(l, t, u), Ha(l, t, u));
    },
    enqueueReplaceState: function(t, l, e) {
      t = t._reactInternals;
      var u = El(), a = Ce(u);
      a.tag = 1, a.payload = l, e != null && (a.callback = e), l = Re(t, a, u), l !== null && (fl(l, t, u), Ha(l, t, u));
    },
    enqueueForceUpdate: function(t, l) {
      t = t._reactInternals;
      var e = El(), u = Ce(e);
      u.tag = 2, l != null && (u.callback = l), l = Re(t, u, e), l !== null && (fl(l, t, e), Ha(l, t, e));
    }
  };
  function Zr(t, l, e, u, a, n, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(u, n, i) : l.prototype && l.prototype.isPureReactComponent ? !pa(e, u) || !pa(a, n) : !0;
  }
  function Kr(t, l, e, u) {
    t = l.state, typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, u), typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(e, u), l.state !== t && fc.enqueueReplaceState(l, l.state, null);
  }
  function mu(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var u in l)
        u !== "ref" && (e[u] = l[u]);
    }
    if (t = t.defaultProps) {
      e === l && (e = J({}, e));
      for (var a in t)
        e[a] === void 0 && (e[a] = t[a]);
    }
    return e;
  }
  function wr(t) {
    Mn(t);
  }
  function Jr(t) {
    console.error(t);
  }
  function $r(t) {
    Mn(t);
  }
  function ei(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Fr(t, l, e) {
    try {
      var u = t.onCaughtError;
      u(e.value, {
        componentStack: e.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function cc(t, l, e) {
    return e = Ce(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ei(t, l);
    }, e;
  }
  function Wr(t) {
    return t = Ce(t), t.tag = 3, t;
  }
  function kr(t, l, e, u) {
    var a = e.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var n = u.value;
      t.payload = function() {
        return a(n);
      }, t.callback = function() {
        Fr(l, e, u);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      Fr(l, e, u), typeof a != "function" && (je === null ? je = /* @__PURE__ */ new Set([this]) : je.add(this));
      var f = u.stack;
      this.componentDidCatch(u.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Qm(t, l, e, u, a) {
    if (e.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
      if (l = e.alternate, l !== null && iu(
        l,
        e,
        a,
        !0
      ), e = Lt.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return Wt === null ? zi() : e.alternate === null && pt === 0 && (pt = 3), e.flags &= -257, e.flags |= 65536, e.lanes = a, u === Vn ? e.flags |= 16384 : (l = e.updateQueue, l === null ? e.updateQueue = /* @__PURE__ */ new Set([u]) : l.add(u), wc(t, u, a)), !1;
          case 22:
            return e.flags |= 65536, u === Vn ? e.flags |= 16384 : (l = e.updateQueue, l === null ? (l = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([u])
            }, e.updateQueue = l) : (e = l.retryQueue, e === null ? l.retryQueue = /* @__PURE__ */ new Set([u]) : e.add(u)), wc(t, u, a)), !1;
        }
        throw Error(r(435, e.tag));
      }
      return wc(t, u, a), zi(), !1;
    }
    if (F)
      return l = Lt.current, l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256), l.flags |= 65536, l.lanes = a, u !== Df && (t = Error(r(422), { cause: u }), Ma(pl(t, e)))) : (u !== Df && (l = Error(r(423), {
        cause: u
      }), Ma(
        pl(l, e)
      )), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, u = pl(u, e), a = cc(
        t.stateNode,
        u,
        a
      ), Gf(t, a), pt !== 4 && (pt = 2)), !1;
    var n = Error(r(520), { cause: u });
    if (n = pl(n, e), $a === null ? $a = [n] : $a.push(n), pt !== 4 && (pt = 2), l === null) return !0;
    u = pl(u, e), e = l;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, t = a & -a, e.lanes |= t, t = cc(e.stateNode, u, t), Gf(e, t), !1;
        case 1:
          if (l = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (je === null || !je.has(n))))
            return e.flags |= 65536, a &= -a, e.lanes |= a, a = Wr(a), kr(
              a,
              t,
              e,
              u
            ), Gf(e, a), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var oc = Error(r(461)), Rt = !1;
  function Ht(t, l, e, u) {
    l.child = t === null ? lr(l, null, e, u) : du(
      l,
      t.child,
      e,
      u
    );
  }
  function Ir(t, l, e, u, a) {
    e = e.render;
    var n = l.ref;
    if ("ref" in u) {
      var i = {};
      for (var f in u)
        f !== "ref" && (i[f] = u[f]);
    } else i = u;
    return fu(l), u = Kf(
      t,
      l,
      e,
      i,
      n,
      a
    ), f = wf(), t !== null && !Rt ? (Jf(t, l, a), ve(t, l, a)) : (F && f && qn(l), l.flags |= 1, Ht(t, l, u, a), l.child);
  }
  function Pr(t, l, e, u, a) {
    if (t === null) {
      var n = e.type;
      return typeof n == "function" && !Of(n) && n.defaultProps === void 0 && e.compare === null ? (l.tag = 15, l.type = n, t0(
        t,
        l,
        n,
        u,
        a
      )) : (t = xn(
        e.type,
        null,
        u,
        l,
        l.mode,
        a
      ), t.ref = l.ref, t.return = l, l.child = t);
    }
    if (n = t.child, !gc(t, a)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : pa, e(i, u) && t.ref === l.ref)
        return ve(t, l, a);
    }
    return l.flags |= 1, t = fe(n, u), t.ref = l.ref, t.return = l, l.child = t;
  }
  function t0(t, l, e, u, a) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (pa(n, u) && t.ref === l.ref)
        if (Rt = !1, l.pendingProps = u = n, gc(t, a))
          (t.flags & 131072) !== 0 && (Rt = !0);
        else
          return l.lanes = t.lanes, ve(t, l, a);
    }
    return sc(
      t,
      l,
      e,
      u,
      a
    );
  }
  function l0(t, l, e, u) {
    var a = u.children, n = t !== null ? t.memoizedState : null;
    if (t === null && l.stateNode === null && (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), u.mode === "hidden") {
      if ((l.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, t !== null) {
          for (u = l.child = t.child, a = 0; u !== null; )
            a = a | u.lanes | u.childLanes, u = u.sibling;
          u = a & ~n;
        } else u = 0, l.child = null;
        return e0(
          t,
          l,
          n,
          e,
          u
        );
      }
      if ((e & 536870912) !== 0)
        l.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Xn(
          l,
          n !== null ? n.cachePool : null
        ), n !== null ? ar(l, n) : Xf(), nr(l);
      else
        return u = l.lanes = 536870912, e0(
          t,
          l,
          n !== null ? n.baseLanes | e : e,
          e,
          u
        );
    } else
      n !== null ? (Xn(l, n.cachePool), ar(l, n), He(), l.memoizedState = null) : (t !== null && Xn(l, null), Xf(), He());
    return Ht(t, l, a, e), l.child;
  }
  function Qa(t, l) {
    return t !== null && t.tag === 22 || l.stateNode !== null || (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.sibling;
  }
  function e0(t, l, e, u, a) {
    var n = Hf();
    return n = n === null ? null : { parent: Mt._currentValue, pool: n }, l.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, t !== null && Xn(l, null), Xf(), nr(l), t !== null && iu(t, l, u, !0), l.childLanes = a, null;
  }
  function ui(t, l) {
    return l = ai(
      { mode: l.mode, children: l.children },
      t.mode
    ), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function u0(t, l, e) {
    return du(l, t.child, null, e), t = ui(l, l.pendingProps), t.flags |= 2, hl(l), l.memoizedState = null, t;
  }
  function Vm(t, l, e) {
    var u = l.pendingProps, a = (l.flags & 128) !== 0;
    if (l.flags &= -129, t === null) {
      if (F) {
        if (u.mode === "hidden")
          return t = ui(l, u), l.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Qa(null, t);
        if (Vf(l), (t = Et) ? (t = Md(
          t,
          Ml
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Oe !== null ? { id: Zl, overflow: Kl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Xs(t), e.return = l, l.child = e, Yt = l, Et = null)) : t = null, t === null) throw pe(l);
        return l.lanes = 536870912, null;
      }
      return ui(l, u);
    }
    var n = t.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Vf(l), a)
        if (l.flags & 256)
          l.flags &= -257, l = u0(
            t,
            l,
            e
          );
        else if (l.memoizedState !== null)
          l.child = t.child, l.flags |= 128, l = null;
        else throw Error(r(558));
      else if (Rt || iu(t, l, e, !1), a = (e & t.childLanes) !== 0, Rt || a) {
        if (Ue.current === null) {
          if (u = St, u !== null && (i = Lo(u, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, eu(t, i), fl(u, t, i), oc;
          zi();
        }
        l = u0(
          t,
          l,
          e
        );
      } else
        t = n.treeContext, Et = Rl(i.nextSibling), Yt = l, F = !0, Ae = null, Ml = !1, t !== null && Ls(l, t), l = ui(l, u), l.flags |= 134221824;
      return l;
    }
    return t = fe(t.child, {
      mode: u.mode,
      children: u.children
    }), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Ku(t, l) {
    var e = l.ref;
    if (e === null)
      t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(r(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function sc(t, l, e, u, a) {
    return fu(l), e = Kf(
      t,
      l,
      e,
      u,
      void 0,
      a
    ), u = wf(), t !== null && !Rt ? (Jf(t, l, a), ve(t, l, a)) : (F && u && qn(l), l.flags |= 1, Ht(t, l, e, a), l.child);
  }
  function a0(t, l, e, u, a, n) {
    return fu(l), l.updateQueue = null, e = fr(
      l,
      u,
      e,
      a
    ), ir(t), u = wf(), t !== null && !Rt ? (Jf(t, l, n), ve(t, l, n)) : (F && u && qn(l), l.flags |= 1, Ht(t, l, e, n), l.child);
  }
  function n0(t, l, e, u, a) {
    if (fu(l), l.stateNode === null) {
      var n = qu, i = e.contextType;
      typeof i == "object" && i !== null && (n = Vt(i)), n = new e(u, n), l.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = fc, l.stateNode = n, n._reactInternals = l, n = l.stateNode, n.props = u, n.state = l.memoizedState, n.refs = {}, Bf(l), i = e.contextType, n.context = typeof i == "object" && i !== null ? Vt(i) : qu, n.state = l.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (ic(
        l,
        e,
        i,
        u
      ), n.state = l.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && fc.enqueueReplaceState(n, n.state, null), Ba(l, u, n, a), qa(), n.state = l.memoizedState), typeof n.componentDidMount == "function" && (l.flags |= 4194308), u = !0;
    } else if (t === null) {
      n = l.stateNode;
      var f = l.memoizedProps, c = mu(e, f);
      n.props = c;
      var y = n.context, b = e.contextType;
      i = qu, typeof b == "object" && b !== null && (i = Vt(b));
      var _ = e.getDerivedStateFromProps;
      b = typeof _ == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = l.pendingProps !== f, b || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || y !== i) && Kr(
        l,
        n,
        u,
        i
      ), Me = !1;
      var v = l.memoizedState;
      n.state = v, Ba(l, u, n, a), qa(), y = l.memoizedState, f || v !== y || Me ? (typeof _ == "function" && (ic(
        l,
        e,
        _,
        u
      ), y = l.memoizedState), (c = Me || Zr(
        l,
        e,
        c,
        u,
        v,
        y,
        i
      )) ? (b || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), l.memoizedProps = u, l.memoizedState = y), n.props = u, n.state = y, n.context = i, u = c) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), u = !1);
    } else {
      n = l.stateNode, Yf(t, l), i = l.memoizedProps, b = mu(e, i), n.props = b, _ = l.pendingProps, v = n.context, y = e.contextType, c = qu, typeof y == "object" && y !== null && (c = Vt(y)), f = e.getDerivedStateFromProps, (y = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== _ || v !== c) && Kr(
        l,
        n,
        u,
        c
      ), Me = !1, v = l.memoizedState, n.state = v, Ba(l, u, n, a), qa();
      var S = l.memoizedState;
      i !== _ || v !== S || Me || t !== null && t.dependencies !== null && Gn(t.dependencies) ? (typeof f == "function" && (ic(
        l,
        e,
        f,
        u
      ), S = l.memoizedState), (b = Me || Zr(
        l,
        e,
        b,
        u,
        v,
        S,
        c
      ) || t !== null && t.dependencies !== null && Gn(t.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(u, S, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        u,
        S,
        c
      )), typeof n.componentDidUpdate == "function" && (l.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && v === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && v === t.memoizedState || (l.flags |= 1024), l.memoizedProps = u, l.memoizedState = S), n.props = u, n.state = S, n.context = c, u = b) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && v === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && v === t.memoizedState || (l.flags |= 1024), u = !1);
    }
    return n = u, Ku(t, l), u = (l.flags & 128) !== 0, n || u ? (n = l.stateNode, e = u && typeof e.getDerivedStateFromError != "function" ? null : n.render(), l.flags |= 1, t !== null && u ? (l.child = du(
      l,
      t.child,
      null,
      a
    ), l.child = du(
      l,
      null,
      e,
      a
    )) : Ht(t, l, e, a), l.memoizedState = n.state, t = l.child) : t = ve(
      t,
      l,
      a
    ), t;
  }
  function i0(t, l, e, u) {
    return au(), l.flags |= 256, Ht(t, l, e, u), l.child;
  }
  var rc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function dc(t) {
    return { baseLanes: t, cachePool: Fs() };
  }
  function vc(t, l, e) {
    return t = t !== null ? t.childLanes & ~e : 0, l && (t |= bl), t;
  }
  function f0(t, l, e) {
    var u = l.pendingProps, a = !1, n = (l.flags & 128) !== 0, i;
    if ((i = n) || (i = t !== null && t.memoizedState === null ? !1 : (Zt.current & 2) !== 0), i && (a = !0, l.flags &= -129), i = (l.flags & 32) !== 0, l.flags &= -33, t === null) {
      if (F) {
        if (a ? xe(l) : He(), (t = Et) ? (t = Md(
          t,
          Ml
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Oe !== null ? { id: Zl, overflow: Kl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Xs(t), e.return = l, l.child = e, Yt = l, Et = null)) : t = null, t === null) throw pe(l);
        return vo(t) ? l.lanes = 32 : l.lanes = 536870912, null;
      }
      return n = u.children, u = u.fallback, a ? (He(), a = l.mode, n = ai(
        { mode: "hidden", children: n },
        a
      ), u = uu(
        u,
        a,
        e,
        null
      ), n.return = l, u.return = l, n.sibling = u, l.child = n, u = l.child, u.memoizedState = dc(e), u.childLanes = vc(
        t,
        i,
        e
      ), l.memoizedState = rc, Qa(null, u)) : (xe(l), mc(l, n));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var c = f.dehydrated;
      if (c !== null)
        return Lm(
          t,
          l,
          n,
          i,
          u,
          c,
          f,
          e
        );
    }
    return a ? (He(), a = u.fallback, n = l.mode, f = t.child, c = f.sibling, u = fe(f, {
      mode: "hidden",
      children: u.children
    }), u.subtreeFlags = f.subtreeFlags & 1206910976, c !== null ? a = fe(c, a) : (a = uu(
      a,
      n,
      e,
      null
    ), a.flags |= 2), a.return = l, u.return = l, u.sibling = a, l.child = u, Qa(null, u), u = l.child, a = t.child.memoizedState, a === null ? a = dc(e) : (n = a.cachePool, n !== null ? (f = Mt._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Fs(), a = {
      baseLanes: a.baseLanes | e,
      cachePool: n
    }), u.memoizedState = a, u.childLanes = vc(
      t,
      i,
      e
    ), l.memoizedState = rc, Qa(t.child, u)) : (xe(l), e = t.child, t = e.sibling, e = fe(e, {
      mode: "visible",
      children: u.children
    }), e.return = l, e.sibling = null, t !== null && (i = l.deletions, i === null ? (l.deletions = [t], l.flags |= 16) : i.push(t)), l.child = e, l.memoizedState = null, e);
  }
  function mc(t, l) {
    return l = ai(
      { mode: "visible", children: l },
      t.mode
    ), l.return = t, t.child = l;
  }
  function ai(t, l) {
    return t = ul(22, t, null, l), t.lanes = 0, t;
  }
  function ni(t, l, e) {
    return du(l, t.child, null, e), t = mc(
      l,
      l.pendingProps.children
    ), t.flags |= 2, l.memoizedState = null, t;
  }
  function Lm(t, l, e, u, a, n, i, f) {
    if (e)
      return l.flags & 256 ? (xe(l), l.flags &= -257, ni(
        t,
        l,
        f
      )) : l.memoizedState !== null ? (He(), l.child = t.child, l.flags |= 128, null) : (He(), n = a.fallback, i = l.mode, a = ai(
        { mode: "visible", children: a.children },
        i
      ), n = uu(
        n,
        i,
        f,
        null
      ), n.flags |= 2, a.return = l, n.return = l, a.sibling = n, l.child = a, du(l, t.child, null, f), a = l.child, a.memoizedState = dc(f), a.childLanes = vc(
        t,
        u,
        f
      ), l.memoizedState = rc, Qa(null, a));
    if (xe(l), vo(n)) {
      if (u = n.nextSibling && n.nextSibling.dataset, u) var c = u.dgst;
      return u = c, u !== "" && (a = Error(r(419)), a.stack = "", a.digest = u, Ma({ value: a, source: null, stack: null })), ni(
        t,
        l,
        f
      );
    }
    if (Rt || iu(t, l, f, !1), u = (f & t.childLanes) !== 0, Rt || u) {
      if (Ue.current !== null)
        return ni(
          t,
          l,
          f
        );
      if (u = St, u !== null && (a = Lo(
        u,
        f
      ), a !== 0 && a !== i.retryLane))
        throw i.retryLane = a, eu(t, a), fl(u, t, a), oc;
      return ro(n) || zi(), ni(
        t,
        l,
        f
      );
    }
    return ro(n) ? (l.flags |= 192, l.child = t.child, null) : (t = i.treeContext, Et = Rl(n.nextSibling), Yt = l, F = !0, Ae = null, Ml = !1, t !== null && Ls(l, t), l = mc(
      l,
      a.children
    ), l.flags |= 134221824, l);
  }
  function c0(t, l, e) {
    t.lanes |= l;
    var u = t.alternate;
    u !== null && (u.lanes |= l), Yn(t.return, l, e);
  }
  function o0(t) {
    for (var l = null; t !== null; ) {
      var e = t.alternate;
      e !== null && wn(e) === null && (l = t), t = t.sibling;
    }
    return l;
  }
  function ii(t, l, e, u, a, n) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: l,
      rendering: null,
      renderingStartTime: 0,
      last: u,
      tail: e,
      tailMode: a,
      treeForkCount: n
    } : (i.isBackwards = l, i.rendering = null, i.renderingStartTime = 0, i.last = u, i.tail = e, i.tailMode = a, i.treeForkCount = n);
  }
  function yc(t) {
    var l = t.child;
    for (t.child = null; l !== null; ) {
      var e = l.sibling;
      l.sibling = t.child, t.child = l, l = e;
    }
  }
  function hc(t, l, e) {
    var u = l.pendingProps, a = u.revealOrder, n = u.tail;
    u = u.children;
    var i = Zt.current;
    if (l.flags & 128)
      return Ya(l, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, l.flags |= 128) : i &= 1, Ya(l, i), a === "backwards" && t !== null ? (yc(t), Ht(t, l, u, e), yc(t)) : Ht(t, l, u, e), u = F ? Da : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = l.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && c0(t, e, l);
        else if (t.tag === 19)
          c0(t, e, l);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (a) {
      case "backwards":
        e = o0(l.child), e === null ? (a = l.child, l.child = null) : (a = e.sibling, e.sibling = null, yc(l)), ii(
          l,
          !0,
          a,
          null,
          n,
          u
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, a = l.child, l.child = null; a !== null; ) {
          if (t = a.alternate, t !== null && wn(t) === null) {
            l.child = a;
            break;
          }
          t = a.sibling, a.sibling = e, e = a, a = t;
        }
        ii(
          l,
          !0,
          e,
          null,
          n,
          u
        );
        break;
      case "together":
        ii(
          l,
          !1,
          null,
          null,
          void 0,
          u
        );
        break;
      case "independent":
        l.memoizedState = null;
        break;
      default:
        e = o0(l.child), e === null ? (a = l.child, l.child = null) : (a = e.sibling, e.sibling = null), ii(
          l,
          !1,
          a,
          e,
          n,
          u
        );
    }
    return l.child;
  }
  function s0(t, l, e) {
    var u = l.pendingProps;
    return Ne(l, l.type, u.value), Ht(t, l, u.children, e), l.child;
  }
  function ve(t, l, e) {
    if (t !== null && (l.dependencies = t.dependencies), Ge |= l.lanes, (e & l.childLanes) === 0)
      if (t !== null) {
        if (iu(
          t,
          l,
          e,
          !1
        ), (e & l.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && l.child !== t.child)
      throw Error(r(153));
    if (l.child !== null) {
      for (t = l.child, e = fe(t, t.pendingProps), l.child = e, e.return = l; t.sibling !== null; )
        t = t.sibling, e = e.sibling = fe(t, t.pendingProps), e.return = l;
      e.sibling = null;
    }
    return l.child;
  }
  function gc(t, l) {
    return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Gn(t)));
  }
  function Zm(t, l, e) {
    switch (l.tag) {
      case 3:
        rn(l, l.stateNode.containerInfo), Ne(l, Mt, t.memoizedState.cache), au();
        break;
      case 27:
      case 5:
        Li(l);
        break;
      case 4:
        rn(l, l.stateNode.containerInfo);
        break;
      case 10:
        Ne(
          l,
          l.type,
          l.memoizedProps.value
        );
        break;
      case 31:
        if (l.memoizedState !== null)
          return l.flags |= 128, Vf(l), null;
        break;
      case 13:
        var u = l.memoizedState;
        if (u !== null) {
          if (u.dehydrated !== null)
            return xe(l), l.flags |= 128, null;
          u = iu(
            t,
            l,
            e,
            !1
          );
          var a = l.child.childLanes;
          return u || (e & a) !== 0 ? f0(t, l, e) : (xe(l), t = ve(
            t,
            l,
            e
          ), t !== null ? t.sibling : null);
        }
        xe(l);
        break;
      case 19:
        if (l.flags & 128)
          return hc(
            t,
            l,
            e
          );
        if (a = (t.flags & 128) !== 0, u = (e & l.childLanes) !== 0, u || (iu(
          t,
          l,
          e,
          !1
        ), u = (e & l.childLanes) !== 0), a) {
          if (u)
            return hc(
              t,
              l,
              e
            );
          l.flags |= 128;
        }
        if (a = l.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Ya(l, Zt.current), u) break;
        return null;
      case 22:
        return l.lanes = 0, l0(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        Ne(l, Mt, t.memoizedState.cache);
    }
    return ve(t, l, e);
  }
  function r0(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps)
        Rt = !0;
      else {
        if (!gc(t, e) && (l.flags & 128) === 0)
          return Rt = !1, Zm(
            t,
            l,
            e
          );
        Rt = (t.flags & 131072) !== 0;
      }
    else
      Rt = !1, F && (l.flags & 1048576) !== 0 && Vs(l, Da, l.index);
    switch (l.lanes = 0, l.tag) {
      case 16:
        t: {
          var u = l.pendingProps;
          if (t = su(l.elementType), l.type = t, typeof t == "function")
            Of(t) ? (u = mu(t, u), l.tag = 1, l = n0(
              null,
              l,
              t,
              u,
              e
            )) : (l.tag = 0, l = sc(
              null,
              l,
              t,
              u,
              e
            ));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === N) {
                l.tag = 11, l = Ir(
                  null,
                  l,
                  t,
                  u,
                  e
                );
                break t;
              } else if (a === gt) {
                l.tag = 14, l = Pr(
                  null,
                  l,
                  t,
                  u,
                  e
                );
                break t;
              } else if (a === qt) {
                l.tag = 10, l.type = t, l = s0(
                  null,
                  l,
                  e
                );
                break t;
              }
            }
            throw l = at(t) || t, Error(r(306, l, ""));
          }
        }
        return l;
      case 0:
        return sc(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 1:
        return u = l.type, a = mu(
          u,
          l.pendingProps
        ), n0(
          t,
          l,
          u,
          a,
          e
        );
      case 3:
        t: {
          if (rn(
            l,
            l.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          u = l.pendingProps;
          var n = l.memoizedState;
          a = n.element, Yf(t, l), Ba(l, u, null, e);
          var i = l.memoizedState;
          if (u = i.cache, Ne(l, Mt, u), u !== n.cache && Rf(
            l,
            [Mt],
            e,
            !0
          ), qa(), u = i.element, n.isDehydrated)
            if (n = {
              element: u,
              isDehydrated: !1,
              cache: i.cache
            }, l.updateQueue.baseState = n, l.memoizedState = n, l.flags & 256) {
              l = i0(
                t,
                l,
                u,
                e
              );
              break t;
            } else if (u !== a) {
              a = pl(
                Error(r(424)),
                l
              ), Ma(a), l = i0(
                t,
                l,
                u,
                e
              );
              break t;
            } else {
              switch (t = l.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (Et = Rl(t.firstChild), Yt = l, F = !0, Ae = null, Ml = !0, e = lr(
                l,
                null,
                u,
                e
              ), l.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
            }
          else {
            if (au(), u === a) {
              l = ve(
                t,
                l,
                e
              );
              break t;
            }
            Ht(t, l, u, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return Ku(t, l), t === null ? (e = Bd(
          l.type,
          null,
          l.pendingProps,
          null
        )) ? l.memoizedState = e : F || (l.stateNode = yd(
          l.type,
          l.pendingProps,
          be.current,
          l
        )) : l.memoizedState = Bd(
          l.type,
          t.memoizedProps,
          l.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Li(l), t === null && F && (u = l.stateNode = Ud(
          l.type,
          l.pendingProps,
          be.current
        ), Yt = l, Ml = !0, a = Et, Ve(l.type) ? (mo = a, Et = Rl(u.firstChild)) : Et = a), Ht(
          t,
          l,
          l.pendingProps.children,
          e
        ), Ku(t, l), t === null && (l.flags |= 4194304), l.child;
      case 5:
        return t === null && F && ((a = u = Et) && (u = Gy(
          u,
          l.type,
          l.pendingProps,
          Ml
        ), u !== null ? (l.stateNode = u, Yt = l, Et = Rl(u.firstChild), Ml = !1, a = !0) : a = !1), a || pe(l)), Li(l), a = l.type, n = l.pendingProps, i = t !== null ? t.memoizedProps : null, u = n.children, ao(a, n) ? u = null : i !== null && ao(a, i) && (l.flags |= 32), l.memoizedState !== null && (a = Kf(
          t,
          l,
          xm,
          null,
          null,
          e
        ), oa._currentValue = a), Ku(t, l), Ht(t, l, u, e), l.child;
      case 6:
        return t === null && F && ((t = e = Et) && (e = jy(
          e,
          l.pendingProps,
          Ml
        ), e !== null ? (l.stateNode = e, Yt = l, Et = null, t = !0) : t = !1), t || pe(l)), null;
      case 13:
        return f0(t, l, e);
      case 4:
        return rn(
          l,
          l.stateNode.containerInfo
        ), u = l.pendingProps, t === null ? l.child = du(
          l,
          null,
          u,
          e
        ) : Ht(t, l, u, e), l.child;
      case 11:
        return Ir(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 7:
        return u = l.pendingProps, Ku(t, l), Ht(t, l, u, e), l.child;
      case 8:
        return Ht(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 12:
        return Ht(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 10:
        return s0(t, l, e);
      case 9:
        return a = l.type._context, u = l.pendingProps.children, fu(l), a = Vt(a), u = u(a), l.flags |= 1, Ht(t, l, u, e), l.child;
      case 14:
        return Pr(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 15:
        return t0(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 19:
        return hc(t, l, e);
      case 31:
        return Vm(t, l, e);
      case 22:
        return l0(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        return fu(l), u = Vt(Mt), t === null ? (a = Hf(), a === null && (a = St, n = Uf(), a.pooledCache = n, n.refCount++, n !== null && (a.pooledCacheLanes |= e), a = n), l.memoizedState = { parent: u, cache: a }, Bf(l), Ne(l, Mt, a)) : ((t.lanes & e) !== 0 && (Yf(t, l), Ba(l, null, null, e), qa()), a = t.memoizedState, n = l.memoizedState, a.parent !== u ? (a = { parent: u, cache: u }, l.memoizedState = a, l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = a), Ne(l, Mt, u)) : (u = n.cache, Ne(l, Mt, u), u !== a.cache && Rf(
          l,
          [Mt],
          e,
          !0
        ))), Ht(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 30:
        return l.stateNode === null && (l.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), u = l.pendingProps, u.name != null && u.name !== "auto" ? l.flags |= t === null ? 18882560 : 18874368 : F && qn(l), t !== null && t.memoizedProps.name !== u.name ? l.flags |= 4194816 : Ku(t, l), Ht(t, l, u.children, e), l.child;
      case 29:
        throw l.pendingProps;
    }
    throw Error(r(156, l.tag));
  }
  function me(t) {
    t.flags |= 4;
  }
  function Sc(t, l, e, u, a) {
    var n;
    if ((n = (t.mode & 32) !== 0) && (n = e === null ? Xd(l, u) : Xd(l, u) && (u.src !== e.src || u.srcSet !== e.srcSet)), n) {
      if (t.flags |= 16777216, (a & 335544128) === a)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (w0()) t.flags |= 8192;
        else
          throw ru = Vn, qf;
    } else t.flags &= -16777217;
  }
  function d0(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Qd(l))
      if (w0()) t.flags |= 8192;
      else
        throw ru = Vn, qf;
  }
  function fi(t, l) {
    l !== null && (t.flags |= 4), t.flags & 16384 && (l = t.tag !== 22 ? Xo() : 536870912, t.lanes |= l, Wu |= l);
  }
  function Va(t, l) {
    if (!F)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = t.tail, u = null; e !== null; )
            e.alternate !== null && (u = e), e = e.sibling;
          u === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : u.sibling = null;
          break;
        default:
          for (l = t.tail, e = null; l !== null; )
            l.alternate !== null && (e = l), l = l.sibling;
          e === null ? t.tail = null : e.sibling = null;
      }
  }
  function Tt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child, e = 0, u = 0;
    if (l)
      for (var a = t.child; a !== null; )
        e |= a.lanes | a.childLanes, u |= a.subtreeFlags & 1206910976, u |= a.flags & 1206910976, a.return = t, a = a.sibling;
    else
      for (a = t.child; a !== null; )
        e |= a.lanes | a.childLanes, u |= a.subtreeFlags, u |= a.flags, a.return = t, a = a.sibling;
    return t.subtreeFlags |= u, t.childLanes = e, l;
  }
  function Km(t, l, e) {
    var u = l.pendingProps;
    switch (Nf(l), l.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Tt(l), null;
      case 1:
        return Tt(l), null;
      case 3:
        return e = l.stateNode, u = null, t !== null && (u = t.memoizedState.cache), l.memoizedState.cache !== u && (l.flags |= 2048), se(Mt), _u(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (t === null || t.child === null) && (Gu(l) ? me(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024, Mf())), Tt(l), null;
      case 26:
        var a = l.type, n = l.memoizedState;
        return t === null ? (me(l), n !== null ? (Tt(l), d0(l, n)) : (Tt(l), Sc(
          l,
          a,
          null,
          u,
          e
        ))) : n ? n !== t.memoizedState ? (me(l), Tt(l), d0(l, n)) : (Tt(l), l.flags &= -16777217) : (t = t.memoizedProps, t !== u && me(l), Tt(l), Sc(
          l,
          a,
          t,
          u,
          e
        )), null;
      case 27:
        if (dn(l), e = be.current, a = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== u && me(l);
        else {
          if (!u) {
            if (l.stateNode === null)
              throw Error(r(166));
            return Tt(l), l.subtreeFlags &= -33554433, null;
          }
          t = Vl.current, Gu(l) ? Zs(l) : (t = Ud(a, u, e), l.stateNode = t, me(l));
        }
        return Tt(l), l.subtreeFlags &= -33554433, null;
      case 5:
        if (dn(l), a = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== u && me(l);
        else {
          if (!u) {
            if (l.stateNode === null)
              throw Error(r(166));
            return Tt(l), l.subtreeFlags &= -33554433, null;
          }
          if (n = Vl.current, Gu(l))
            Zs(l);
          else {
            var i = Pa(
              be.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof u.is == "string" ? i.createElement("select", {
                      is: u.is
                    }) : i.createElement("select"), u.multiple ? n.multiple = !0 : u.size && (n.size = u.size);
                    break;
                  default:
                    n = typeof u.is == "string" ? i.createElement(a, { is: u.is }) : i.createElement(a);
                }
            }
            n[Qt] = l, n[el] = u;
            t: for (i = l.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === l) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === l)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            l.stateNode = n;
            t: switch (wt(n, a, u), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                u = !!u.autoFocus;
                break t;
              case "img":
                u = !0;
                break t;
              default:
                u = !1;
            }
            u && me(l);
          }
        }
        return Tt(l), l.subtreeFlags &= -33554433, Sc(
          l,
          l.type,
          t === null ? null : t.memoizedProps,
          l.pendingProps,
          e
        ), null;
      case 6:
        if (t && l.stateNode != null)
          t.memoizedProps !== u && me(l);
        else {
          if (typeof u != "string" && l.stateNode === null)
            throw Error(r(166));
          if (t = be.current, Gu(l)) {
            if (t = l.stateNode, e = l.memoizedProps, u = null, a = Yt, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  u = a.memoizedProps;
              }
            t[Qt] = l, t = !!(t.nodeValue === e || u !== null && u.suppressHydrationWarning === !0 || rd(t.nodeValue, e)), t || pe(l, !0);
          } else
            t = Pa(t).createTextNode(
              u
            ), t[Qt] = l, l.stateNode = t;
        }
        return Tt(l), null;
      case 31:
        if (e = l.memoizedState, t === null || t.memoizedState !== null) {
          if (u = Gu(l), e !== null) {
            if (t === null) {
              if (!u) throw Error(r(318));
              if (t = l.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[Qt] = l;
            } else
              au(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            Tt(l), t = !1;
          } else
            e = Mf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e), t = !0;
          if (!t)
            return l.flags & 256 ? (hl(l), l) : (hl(l), null);
          if ((l.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Tt(l), null;
      case 13:
        if (u = l.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (a = Gu(l), u !== null && u.dehydrated !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (a = l.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(r(317));
              a[Qt] = l;
            } else
              au(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            Tt(l), a = !1;
          } else
            a = Mf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return l.flags & 256 ? (hl(l), l) : (hl(l), null);
        }
        return hl(l), (l.flags & 128) !== 0 ? (l.lanes = e, l) : (e = u !== null, t = t !== null && t.memoizedState !== null, e && (u = l.child, a = null, u.alternate !== null && u.alternate.memoizedState !== null && u.alternate.memoizedState.cachePool !== null && (a = u.alternate.memoizedState.cachePool.pool), n = null, u.memoizedState !== null && u.memoizedState.cachePool !== null && (n = u.memoizedState.cachePool.pool), n !== a && (u.flags |= 2048)), e !== t && e && (l.child.flags |= 8192), fi(l, l.updateQueue), Tt(l), null);
      case 4:
        return _u(), t === null && Pc(l.stateNode.containerInfo), l.flags |= 67108864, Tt(l), null;
      case 10:
        return se(l.type), Tt(l), null;
      case 19:
        if (Lf(l), u = l.memoizedState, u === null) return Tt(l), null;
        if (a = (l.flags & 128) !== 0, n = u.rendering, n === null)
          if (a) Va(u, !1);
          else {
            if (pt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = l.child; t !== null; ) {
                if (n = wn(t), n !== null) {
                  for (l.flags |= 128, Va(u, !1), t = n.updateQueue, l.updateQueue = t, fi(l, t), l.subtreeFlags = 0, t = e, e = l.child; e !== null; )
                    js(e, t), e = e.sibling;
                  return Ya(
                    l,
                    Zt.current & 1 | 2
                  ), F && ce(l, u.treeForkCount), l.child;
                }
                t = t.sibling;
              }
            u.tail !== null && rl() > bi && (l.flags |= 128, a = !0, Va(u, !1), l.lanes = 4194304);
          }
        else {
          if (!a)
            if (t = wn(n), t !== null) {
              if (l.flags |= 128, a = !0, t = t.updateQueue, l.updateQueue = t, fi(l, t), Va(u, !0), u.tail === null && u.tailMode !== "collapsed" && u.tailMode !== "visible" && !n.alternate && !F)
                return Tt(l), null;
            } else
              2 * rl() - u.renderingStartTime > bi && e !== 536870912 && (l.flags |= 128, a = !0, Va(u, !1), l.lanes = 4194304);
          u.isBackwards ? (n.sibling = l.child, l.child = n) : (t = u.last, t !== null ? t.sibling = n : l.child = n, u.last = n);
        }
        if (u.tail !== null) {
          t = u.tail;
          t: {
            for (e = t; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break t;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return u.rendering = t, u.tail = t.sibling, u.renderingStartTime = rl(), t.sibling = null, n = Zt.current, n = a ? n & 1 | 2 : n & 1, u.tailMode === "visible" || u.tailMode === "collapsed" || !e || F ? Ya(l, n) : (e = n, bt(Lt, l), bt(Zt, e), Wt === null && (Wt = l)), F && ce(l, u.treeForkCount), t;
        }
        return Tt(l), null;
      case 22:
      case 23:
        return hl(l), Qf(), u = l.memoizedState !== null, t !== null ? t.memoizedState !== null !== u && (l.flags |= 8192) : u && (l.flags |= 8192), u ? (e & 536870912) !== 0 && (l.flags & 128) === 0 && (Tt(l), l.subtreeFlags & 6 && (l.flags |= 8192)) : Tt(l), e = l.updateQueue, e !== null && fi(l, e.retryQueue), e = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== e && (l.flags |= 2048), t !== null && Xt(ou), null;
      case 24:
        return e = null, t !== null && (e = t.memoizedState.cache), l.memoizedState.cache !== e && (l.flags |= 2048), se(Mt), Tt(l), null;
      case 25:
        return null;
      case 30:
        return l.flags |= 33554432, Tt(l), null;
    }
    throw Error(r(156, l.tag));
  }
  function wm(t, l) {
    switch (Nf(l), l.tag) {
      case 1:
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 3:
        return se(Mt), _u(), t = l.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128, l) : null;
      case 26:
      case 27:
      case 5:
        return dn(l), null;
      case 31:
        if (l.memoizedState !== null) {
          if (hl(l), l.alternate === null)
            throw Error(r(340));
          au();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 13:
        if (hl(l), t = l.memoizedState, t !== null && t.dehydrated !== null) {
          if (l.alternate === null)
            throw Error(r(340));
          au();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 19:
        return Lf(l), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, t = l.memoizedState, t !== null && (t.rendering = null, t.tail = null), l.flags |= 4, l) : null;
      case 4:
        return _u(), null;
      case 10:
        return se(l.type), null;
      case 22:
      case 23:
        return hl(l), Qf(), t !== null && Xt(ou), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 24:
        return se(Mt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function v0(t, l) {
    switch (Nf(l), l.tag) {
      case 3:
        se(Mt), _u();
        break;
      case 26:
      case 27:
      case 5:
        dn(l);
        break;
      case 4:
        _u();
        break;
      case 31:
        l.memoizedState !== null && hl(l);
        break;
      case 13:
        hl(l);
        break;
      case 19:
        Lf(l);
        break;
      case 10:
        se(l.type);
        break;
      case 22:
      case 23:
        hl(l), Qf(), t !== null && Xt(ou);
        break;
      case 24:
        se(Mt);
    }
  }
  function La(t, l) {
    try {
      var e = l.updateQueue, u = e !== null ? e.lastEffect : null;
      if (u !== null) {
        var a = u.next;
        e = a;
        do {
          if ((e.tag & t) === t) {
            u = void 0;
            var n = e.create, i = e.inst;
            u = n(), i.destroy = u;
          }
          e = e.next;
        } while (e !== a);
      }
    } catch (f) {
      mt(l, l.return, f);
    }
  }
  function qe(t, l, e) {
    try {
      var u = l.updateQueue, a = u !== null ? u.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        u = n;
        do {
          if ((u.tag & t) === t) {
            var i = u.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, a = l;
              var c = e, y = f;
              try {
                y();
              } catch (b) {
                mt(
                  a,
                  c,
                  b
                );
              }
            }
          }
          u = u.next;
        } while (u !== n);
      }
    } catch (b) {
      mt(l, l.return, b);
    }
  }
  function m0(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        ur(l, e);
      } catch (u) {
        mt(t, t.return, u);
      }
    }
  }
  function y0(t, l, e) {
    e.props = mu(
      t.type,
      t.memoizedProps
    ), e.state = t.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (u) {
      mt(t, l, u);
    }
  }
  function wl(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var u = t.stateNode;
            break;
          case 30:
            var a = t.stateNode, n = ne(t.memoizedProps, a);
            (a.ref === null || a.ref.name !== n) && (a.ref = _d(n)), u = a.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Tl(t);
              g(
                t.child,
                !1,
                By,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
            }
            u = t.stateNode;
            break;
          default:
            u = t.stateNode;
        }
        typeof e == "function" ? t.refCleanup = e(u) : e.current = u;
      }
    } catch (f) {
      mt(t, l, f);
    }
  }
  function Kt(t, l) {
    var e = t.ref, u = t.refCleanup;
    if (e !== null)
      if (typeof u == "function")
        try {
          u();
        } catch (a) {
          mt(t, l, a);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (a) {
          mt(t, l, a);
        }
      else e.current = null;
  }
  function ci(t, l) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && l !== null)
      for (var e = 0; e < l.length; e++)
        Dd(
          t.stateNode,
          l[e]
        );
  }
  function h0(t) {
    for (var l = t.return; l !== null && (Ec(l) && Dd(t.stateNode, l.stateNode), !bc(l)); )
      l = l.return;
  }
  function Za(t) {
    for (var l = t.return; l !== null && (Ec(l) && Yy(t.stateNode, l.stateNode), !bc(l)); )
      l = l.return;
  }
  function bc(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Ec(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Tc(t) {
    var l = t.type, e = t.memoizedProps, u = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && u.focus();
          break t;
        case "img":
          e.src ? u.src = e.src : e.srcSet && (u.srcset = e.srcSet);
      }
    } catch (a) {
      mt(t, t.return, a);
    }
  }
  function _c(t, l, e) {
    try {
      var u = t.stateNode;
      Sy(u, t.type, e, l), u[el] = l;
    } catch (a) {
      mt(t, t.return, a);
    }
  }
  function g0(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Ve(t.type) || t.tag === 4;
  }
  function zc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || g0(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Ve(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Oc(t, l, e, u) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, l ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(a, l) : (l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, l.appendChild(a), e = e._reactRootContainer, e != null || l.onclick !== null || (l.onclick = Ll)), ci(t, u), nt = !0;
    else if (a !== 4 && (a === 27 && (ci(t, u), u = null, Ve(t.type) && (e = t.stateNode, l = null)), t = t.child, t !== null))
      for (Oc(
        t,
        l,
        e,
        u
      ), t = t.sibling; t !== null; )
        Oc(
          t,
          l,
          e,
          u
        ), t = t.sibling;
  }
  function oi(t, l, e, u) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, l ? e.insertBefore(a, l) : e.appendChild(a), ci(t, u), nt = !0;
    else if (a !== 4 && (a === 27 && (ci(t, u), u = null, Ve(t.type) && (e = t.stateNode)), t = t.child, t !== null))
      for (oi(
        t,
        l,
        e,
        u
      ), t = t.sibling; t !== null; )
        oi(
          t,
          l,
          e,
          u
        ), t = t.sibling;
  }
  function S0(t) {
    var l = t.stateNode, e = t.memoizedProps;
    try {
      for (var u = t.type, a = l.attributes; a.length; )
        l.removeAttributeNode(a[0]);
      wt(l, u, e), l[Qt] = t, l[el] = e;
    } catch (n) {
      mt(t, t.return, n);
    }
  }
  var si = !1, gl = null;
  function b0(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (si = !0);
  }
  var Jl = null;
  function E0() {
    var t = Jl;
    return Jl = null, t;
  }
  var al = 0;
  function wu(t, l, e, u, a) {
    return al = 0, T0(
      t.child,
      l,
      e,
      u,
      a
    );
  }
  function T0(t, l, e, u, a) {
    for (var n = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (u !== null) {
          var f = fo(i);
          u.push(f), f.view && (n = !0);
        } else
          n || fo(i).view && (n = !0);
        si = !0, Ed(
          i,
          al === 0 ? l : l + "_" + al,
          e
        ), al++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || T0(
        t.child,
        l,
        e,
        u,
        a
      ) && (n = !0));
      t = t.sibling;
    }
    return n;
  }
  function $l(t, l) {
    for (; t !== null; )
      t.tag === 5 ? Td(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && l || $l(
        t.child,
        l
      )), t = t.sibling;
  }
  function ri(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (ri(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var l = t.memoizedProps;
          if (l.name == null || l.name === "auto")
            throw Error(r(544));
          var e = l.name;
          l = ie(l.default, l.share), l !== "none" && (wu(
            t,
            e,
            l,
            null,
            !1
          ) || $l(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Ac(t, l) {
    if (t.tag === 30) {
      var e = t.stateNode, u = t.memoizedProps, a = ne(u, e), n = ie(
        u.default,
        e.paired ? u.share : u.enter
      );
      n !== "none" ? wu(t, a, n, null, !1) ? (ri(t), e.paired || l || ta(t, u.onEnter)) : $l(t.child, !1) : ri(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ac(t, l), t = t.sibling;
    else ri(t);
  }
  function pc(t) {
    if (gl !== null && gl.size !== 0) {
      var l = gl;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.memoizedProps, u = e.name;
              if (u != null && u !== "auto") {
                var a = l.get(u);
                if (a !== void 0) {
                  var n = ie(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (wu(
                    t,
                    u,
                    n,
                    null,
                    !1
                  ) ? (n = t.stateNode, a.paired = n, n.paired = a, ta(t, e.onShare)) : $l(t.child, !1)), l.delete(u), l.size === 0) break;
                }
              }
            }
            pc(t);
          }
          t = t.sibling;
        }
    }
  }
  function Nc(t) {
    if (t.tag === 30) {
      var l = t.memoizedProps, e = ne(l, t.stateNode), u = gl !== null ? gl.get(e) : void 0, a = ie(
        l.default,
        u !== void 0 ? l.share : l.exit
      );
      a !== "none" && (wu(t, e, a, null, !1) ? u !== void 0 ? (a = t.stateNode, u.paired = a, a.paired = u, gl.delete(e), ta(t, l.onShare)) : ta(t, l.onExit) : $l(t.child, !1)), gl !== null && pc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Nc(t), t = t.sibling;
    else
      gl !== null && pc(t);
  }
  function _0(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, e = ne(l, t.stateNode);
        l = ie(l.default, l.update), t.flags &= -5, l !== "none" && wu(
          t,
          e,
          l,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && _0(t);
      t = t.sibling;
    }
  }
  function Dc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var l = t.stateNode;
            l.paired !== null && (l.paired = null, $l(t.child, !1));
          }
          Dc(t);
        }
        t = t.sibling;
      }
  }
  function di(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, $l(t.child, !1), Dc(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        di(t), t = t.sibling;
    else Dc(t);
  }
  function z0(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? $l(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && z0(t), t = t.sibling;
  }
  function Mc(t, l, e, u, a, n, i) {
    for (var f = !1; l !== null; ) {
      if (l.tag === 5) {
        var c = l.stateNode;
        if (n !== null && al < n.length) {
          var y = n[al], b = fo(c);
          (y.view || b.view) && (f = !0);
          var _;
          if (_ = (t.flags & 4) === 0)
            if (b.clip) _ = !0;
            else {
              _ = y.rect;
              var v = b.rect;
              _ = _.y !== v.y || _.x !== v.x || _.height !== v.height || _.width !== v.width;
            }
          _ && (t.flags |= 4), b.abs ? b = !y.abs : (y = y.rect, b = b.rect, b = y.height !== b.height || y.width !== b.width), b && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Ed(
          c,
          al === 0 ? e : e + "_" + al,
          a
        ), f && (t.flags & 4) !== 0 || (Jl === null && (Jl = []), Jl.push(
          c,
          al === 0 ? u : u + "_" + al,
          l.memoizedProps
        )), al++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && i ? t.flags |= l.flags & 32 : Mc(
        t,
        l.child,
        e,
        u,
        a,
        n,
        i
      ) && (f = !0));
      l = l.sibling;
    }
    return f;
  }
  function O0(t, l) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, u = t.stateNode, a = ne(e, u), n = ie(e.default, e.update), i;
        i = t.memoizedState, t.memoizedState = null, u = t;
        var f = t.child;
        al = 0, a = Mc(
          u,
          f,
          a,
          a,
          n,
          i,
          !1
        ), (t.flags & 4) !== 0 && a && ta(t, e.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && O0(t);
      t = t.sibling;
    }
  }
  var Gt = !1, st = !1, Fl = !1, Cc = !1, A0 = typeof WeakSet == "function" ? WeakSet : Set, jt = null, Wl = !1, Ka = !1, vi = !1, Rc = !1;
  function Jm(t, l, e) {
    if (t = t.containerInfo, eo = sa, t = Ms(t), gf(t)) {
      if ("selectionStart" in t)
        var u = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          u = (u = t.ownerDocument) && u.defaultView || window;
          var a = u.getSelection && u.getSelection();
          if (a && a.rangeCount !== 0) {
            u = a.anchorNode;
            var n = a.anchorOffset, i = a.focusNode;
            a = a.focusOffset;
            try {
              u.nodeType, i.nodeType;
            } catch {
              u = null;
              break t;
            }
            var f = 0, c = -1, y = -1, b = 0, _ = 0, v = t, S = null;
            l: for (; ; ) {
              for (var A; v !== u || n !== 0 && v.nodeType !== 3 || (c = f + n), v !== i || a !== 0 && v.nodeType !== 3 || (y = f + a), v.nodeType === 3 && (f += v.nodeValue.length), (A = v.firstChild) !== null; )
                S = v, v = A;
              for (; ; ) {
                if (v === t) break l;
                if (S === u && ++b === n && (c = f), S === i && ++_ === a && (y = f), (A = v.nextSibling) !== null) break;
                v = S, S = v.parentNode;
              }
              v = A;
            }
            u = c === -1 || y === -1 ? null : { start: c, end: y };
          } else u = null;
        }
      u = u || { start: 0, end: 0 };
    } else u = null;
    for (uo = { focusedElem: t, selectionRange: u }, sa = !1, e = (e & 335544064) === e, jt = l, l = e ? 9270 : 1024; jt !== null; ) {
      if (t = jt, e && (u = t.deletions, u !== null))
        for (n = 0; n < u.length; n++)
          e && Nc(u[n]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        e && b0(t), mi(e);
      else {
        if (t.tag === 22) {
          if (u = t.alternate, t.memoizedState !== null) {
            u !== null && u.memoizedState === null && e && Nc(u), mi(e);
            continue;
          } else if (u !== null && u.memoizedState !== null) {
            e && b0(t), mi(e);
            continue;
          }
        }
        u = t.child, (t.subtreeFlags & l) !== 0 && u !== null ? (u.return = t, jt = u) : (e && _0(t), mi(e));
      }
    }
    gl = null;
  }
  function mi(t) {
    for (; jt !== null; ) {
      var l = jt, e = t, u = l.alternate, a = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && u !== null) {
            e = void 0, a = u.memoizedProps, u = u.memoizedState;
            var n = l.stateNode;
            try {
              var i = mu(
                l.type,
                a
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                u
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (f) {
              mt(l, l.return, f);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (u = l.stateNode.containerInfo, e = u.nodeType, e === 9)
              so(u);
            else if (e === 1)
              switch (u.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  so(u);
                  break;
                default:
                  u.textContent = "";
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
          e && u !== null && (e = ne(
            u.memoizedProps,
            u.stateNode
          ), a = l.memoizedProps, a = ie(a.default, a.update), a !== "none" && wu(
            u,
            e,
            a,
            u.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(r(163));
      }
      if (u = l.sibling, u !== null) {
        u.return = l.return, jt = u;
        break;
      }
      jt = l.return;
    }
  }
  function p0(t, l, e) {
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        kl(t, e), u & 4 && La(5, e);
        break;
      case 1:
        if (kl(t, e), u & 4)
          if (t = e.stateNode, l === null)
            try {
              t.componentDidMount();
            } catch (i) {
              mt(e, e.return, i);
            }
          else {
            var a = mu(
              e.type,
              l.memoizedProps
            );
            l = l.memoizedState;
            try {
              t.componentDidUpdate(
                a,
                l,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              mt(
                e,
                e.return,
                i
              );
            }
          }
        u & 64 && m0(e), u & 512 && wl(e, e.return);
        break;
      case 3:
        if (kl(t, e), u & 64 && (t = e.updateQueue, t !== null)) {
          if (l = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            ur(t, l);
          } catch (i) {
            mt(e, e.return, i);
          }
        }
        break;
      case 27:
        l === null && u & 4 && S0(e);
      case 26:
      case 5:
        kl(t, e), l === null && u & 4 && Tc(e), u & 512 && wl(e, e.return);
        break;
      case 12:
        kl(t, e);
        break;
      case 31:
        kl(t, e), u & 4 && C0(t, e);
        break;
      case 13:
        kl(t, e), u & 4 && R0(t, e), u & 64 && (t = e.memoizedState, t !== null && (t = t.dehydrated, t !== null && (e = ny.bind(
          null,
          e
        ), Xy(t, e))));
        break;
      case 22:
        if (u = e.memoizedState !== null || Gt, !u) {
          var n = l !== null && l.memoizedState !== null || st;
          l = Gt, a = st, Gt = u, (st = n) && !a ? (u = 2, (e.subtreeFlags & 8772) !== 0 && (u |= 1), Yl(
            t,
            e,
            u
          )) : kl(t, e), Gt = l, st = a;
        }
        break;
      case 30:
        kl(t, e), u & 512 && wl(e, e.return);
        break;
      case 7:
        u & 512 && wl(e, e.return);
      default:
        kl(t, e);
    }
  }
  function Uc(t, l) {
    for (t = t.child; t !== null; )
      N0(t, l), t = t.sibling;
  }
  function N0(t, l) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var e = t.stateNode;
          if (l) {
            var u = e.style;
            typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none";
          } else {
            var a = t.stateNode, n = t.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            a.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (c) {
          mt(t, t.return, c);
        }
        xc(t, l);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = l ? "" : t.memoizedProps, nt = !0;
        } catch (c) {
          mt(t, t.return, c);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          l ? bd(f, !0) : bd(t.stateNode, !1);
        } catch (c) {
          mt(t, t.return, c);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Uc(t, l);
        break;
      default:
        Uc(t, l);
    }
  }
  function xc(t, l) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var e = t, u = l;
          switch (e.tag) {
            case 4:
              N0(e, u);
              break t;
            case 22:
              e.memoizedState === null && xc(e, u);
              break t;
            default:
              xc(e, u);
          }
        }
        t = t.sibling;
      }
  }
  function D0(t) {
    var l = t.alternate;
    l !== null && (t.alternate = null, D0(l)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (l = t.stateNode, l !== null && bn(l)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var zt = null, nl = !1;
  function ql(t, l, e) {
    for (e = e.child; e !== null; )
      M0(t, l, e), e = e.sibling;
  }
  function M0(t, l, e) {
    if (dl && typeof dl.onCommitFiberUnmount == "function")
      try {
        dl.onCommitFiberUnmount(ma, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        st || Kt(e, l), ql(
          t,
          l,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !st && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        st || Kt(e, l), Za(e);
        var u = zt, a = nl;
        Ve(e.type) && (zt = e.stateNode, nl = !1), ql(
          t,
          l,
          e
        ), xd(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), zt = u, nl = a;
        break;
      case 5:
        st || Kt(e, l), Za(e);
      case 6:
        if (e.tag === 6 && Za(e), u = zt, a = nl, zt = null, ql(
          t,
          l,
          e
        ), zt = u, nl = a, zt !== null)
          if (nl)
            try {
              (zt.nodeType === 9 ? zt.body : zt.nodeName === "HTML" ? zt.ownerDocument.body : zt).removeChild(e.stateNode), nt = !0;
            } catch (n) {
              mt(
                e,
                l,
                n
              );
            }
          else
            try {
              zt.removeChild(e.stateNode), nt = !0;
            } catch (n) {
              mt(
                e,
                l,
                n
              );
            }
        break;
      case 18:
        zt !== null && (nl ? (t = zt, Sd(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          e.stateNode
        ), ra(t)) : Sd(zt, e.stateNode));
        break;
      case 4:
        u = zt, a = nl, zt = e.stateNode.containerInfo, nl = !0, ql(
          t,
          l,
          e
        ), zt = u, nl = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qe(2, e, l), st || qe(4, e, l), ql(
          t,
          l,
          e
        );
        break;
      case 1:
        st || (Kt(e, l), u = e.stateNode, typeof u.componentWillUnmount == "function" && y0(
          e,
          l,
          u
        )), ql(
          t,
          l,
          e
        );
        break;
      case 21:
        ql(
          t,
          l,
          e
        );
        break;
      case 22:
        st = (u = st) || e.memoizedState !== null, ql(
          t,
          l,
          e
        ), st = u;
        break;
      case 30:
        Kt(e, l), ql(
          t,
          l,
          e
        );
        break;
      case 7:
        st || Kt(e, l), ql(
          t,
          l,
          e
        );
        break;
      default:
        ql(
          t,
          l,
          e
        );
    }
  }
  function C0(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        ra(t);
      } catch (e) {
        mt(l, l.return, e);
      }
    }
  }
  function R0(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        ra(t);
      } catch (e) {
        mt(l, l.return, e);
      }
  }
  function $m(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return l === null && (l = t.stateNode = new A0()), l;
      case 22:
        return t = t.stateNode, l = t._retryCache, l === null && (l = t._retryCache = new A0()), l;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function yi(t, l) {
    var e = $m(t);
    l.forEach(function(u) {
      if (!e.has(u)) {
        e.add(u);
        var a = iy.bind(null, t, u);
        u.then(a, a);
      }
    });
  }
  function tl(t, l, e) {
    var u = l.deletions;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var n = u[a], i = t, f = l, c = f;
        t: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Ve(c.type)) {
                zt = c.stateNode, nl = !1;
                break t;
              }
              break;
            case 5:
              zt = c.stateNode, nl = !1;
              break t;
            case 3:
            case 4:
              zt = c.stateNode.containerInfo, nl = !0;
              break t;
          }
          c = c.return;
        }
        if (zt === null) throw Error(r(160));
        M0(i, f, n), zt = null, nl = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null; )
        U0(l, t, e), l = l.sibling;
  }
  var Bl = null;
  function U0(t, l, e) {
    var u = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (u = t.updateQueue, u = u !== null ? u.events : null, u !== null))
          for (var n = 0; n < u.length; n++) {
            var i = u[n];
            i.ref.impl = i.nextImpl;
          }
        tl(l, t, e), ll(t), a & 4 && (qe(3, t, t.return), La(3, t), qe(5, t, t.return));
        break;
      case 1:
        tl(l, t, e), ll(t), a & 512 && (st || u === null || Kt(u, u.return)), a & 64 && Gt && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (e = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = e === null ? l : e.concat(l))));
        break;
      case 26:
        if (n = Bl, tl(l, t, e), ll(t), a & 512 && (st || u === null || Kt(u, u.return)), a & 4)
          if (a = u !== null ? u.memoizedState : null, e = t.memoizedState, u === null)
            if (e === null)
              if (t.stateNode === null)
                if (Gt)
                  t.stateNode = yd(
                    t.type,
                    t.memoizedProps,
                    l.containerInfo,
                    t
                  );
                else {
                  t: {
                    l = t.type, e = t.memoizedProps, a = n.ownerDocument || n;
                    l: switch (l) {
                      case "title":
                        u = a.getElementsByTagName("title")[0], (!u || u[ga] || u[Qt] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = a.createElement(l), a.head.insertBefore(
                          u,
                          a.querySelector("head > title")
                        )), wt(u, l, e), u[Qt] = t, Bt(u), l = u;
                        break t;
                      case "link":
                        if (n = jd(
                          "link",
                          "href",
                          a
                        ).get(l + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (u = n[i], u.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && u.getAttribute("rel") === (e.rel == null ? null : e.rel) && u.getAttribute("title") === (e.title == null ? null : e.title) && u.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break l;
                            }
                        }
                        u = a.createElement(l), wt(u, l, e), a.head.appendChild(u);
                        break;
                      case "meta":
                        if (n = jd(
                          "meta",
                          "content",
                          a
                        ).get(l + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (u = n[i], u.getAttribute("content") === (e.content == null ? null : "" + e.content) && u.getAttribute("name") === (e.name == null ? null : e.name) && u.getAttribute("property") === (e.property == null ? null : e.property) && u.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && u.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break l;
                            }
                        }
                        u = a.createElement(l), wt(u, l, e), a.head.appendChild(u);
                        break;
                      default:
                        throw Error(r(468, l));
                    }
                    u[Qt] = t, Bt(u), l = u;
                  }
                  t.stateNode = l;
                }
              else
                Gt || So(n, t.type, t.stateNode);
            else
              t.stateNode = Gd(
                n,
                e,
                t.memoizedProps
              );
          else
            a !== e ? (a === null ? (l = u.stateNode, l === null || st || l.parentNode.removeChild(l)) : a.count--, e === null ? Gt || So(n, t.type, t.stateNode) : Gd(n, e, t.memoizedProps)) : e === null && t.stateNode !== null && _c(
              t,
              t.memoizedProps,
              u.memoizedProps
            );
        break;
      case 27:
        tl(l, t, e), ll(t), a & 512 && (st || u === null || Kt(u, u.return)), u !== null && a & 4 && _c(
          t,
          t.memoizedProps,
          u.memoizedProps
        );
        break;
      case 5:
        if (n = Fl, Fl = !1, tl(l, t, e), Fl = n, ll(t), a & 512 && (st || u === null || Kt(u, u.return)), t.flags & 32) {
          l = t.stateNode;
          try {
            Du(l, ""), nt = !0;
          } catch (b) {
            mt(t, t.return, b);
          }
        }
        a & 4 && t.stateNode != null && (l = t.memoizedProps, _c(
          t,
          l,
          u !== null ? u.memoizedProps : l
        )), a & 1024 && (Cc = !0);
        break;
      case 6:
        if (tl(l, t, e), ll(t), a & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          l = t.memoizedProps, e = t.stateNode;
          try {
            e.nodeValue = l, nt = !0;
          } catch (b) {
            mt(t, t.return, b);
          }
        }
        break;
      case 3:
        if (nt = !1, Ci = null, n = Bl, Bl = tn(l.containerInfo), tl(l, t, e), Bl = n, ll(t), a & 4 && u !== null && u.memoizedState.isDehydrated)
          try {
            ra(l.containerInfo);
          } catch (b) {
            mt(t, t.return, b);
          }
        Cc && (Cc = !1, x0(t)), nt = !1;
        break;
      case 4:
        a = Fl, Fl = Gt, u = Po(), n = Bl, Bl = tn(
          t.stateNode.containerInfo
        ), tl(l, t, e), ll(t), Bl = n, nt && Ka && (vi = !0), nt = u, Fl = a;
        break;
      case 12:
        tl(l, t, e), ll(t);
        break;
      case 31:
        tl(l, t, e), ll(t), a & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, yi(t, l)));
        break;
      case 13:
        tl(l, t, e), ll(t), t.child.flags & 8192 && t.memoizedState !== null != (u !== null && u.memoizedState !== null) && (Si = rl()), a & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, yi(t, l)));
        break;
      case 22:
        n = t.memoizedState !== null, i = u !== null && u.memoizedState !== null;
        var f = Gt, c = st, y = Fl;
        Gt = f || n, Fl = y || n, st = c || i, tl(l, t, e), st = c, Fl = y, Gt = f, ll(t), a & 8192 && (l = t.stateNode, l._visibility = n ? l._visibility & -2 : l._visibility | 1, !n || u === null || i || Gt || st || (l = i || st, e = Gt, u = st, Gt = n || Gt, st = l, Be(t, 2), Gt = e, st = u), !n && Fl || Uc(t, n)), a & 4 && (l = t.updateQueue, l !== null && (e = l.retryQueue, e !== null && (l.retryQueue = null, yi(t, e))));
        break;
      case 19:
        tl(l, t, e), ll(t), a & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, yi(t, l)));
        break;
      case 30:
        a & 512 && (st || u === null || Kt(u, u.return)), a = Po(), n = Ka, i = (e & 335544064) === e, f = t.memoizedProps, Ka = i && ie(
          f.default,
          f.update
        ) !== "none", tl(l, t, e), ll(t), i && u !== null && nt && (t.flags |= 4), Ka = n, nt = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (st || u === null || Kt(u, u.return)), u && u.stateNode !== null && (u.stateNode._fragmentFiber = t);
      default:
        tl(l, t, e), ll(t);
    }
  }
  function ll(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, u = t.return; u !== null; ) {
          if (g0(u)) {
            e = u;
            break;
          }
          u = u.return;
        }
        u = null;
        for (var a = t.return; a !== null; ) {
          if (Ec(a)) {
            var n = a.stateNode;
            u === null ? u = [n] : u.push(n);
          }
          if (bc(a)) break;
          a = a.return;
        }
        var i = u;
        if (e == null) throw Error(r(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, c = zc(t);
            oi(
              t,
              c,
              f,
              i
            );
            break;
          case 5:
            var y = e.stateNode;
            e.flags & 32 && (Du(y, ""), e.flags &= -33);
            var b = zc(t);
            oi(
              t,
              b,
              y,
              i
            );
            break;
          case 3:
          case 4:
            var _ = e.stateNode.containerInfo, v = zc(t);
            Oc(
              t,
              v,
              _,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (S) {
        mt(t, t.return, S);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function x0(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        x0(l), l.tag === 5 && l.flags & 1024 && (l = l.stateNode, sa = !0, l.reset(), sa = !1), t = t.sibling;
      }
  }
  function Ju(t, l) {
    if (l.subtreeFlags & 9270)
      for (l = l.child; l !== null; )
        H0(l, t), l = l.sibling;
    else O0(l);
  }
  function H0(t, l) {
    var e = t.alternate;
    if (e === null) Ac(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Rc = Wl = !1, E0(), Ju(l, t), !Wl && !vi) {
            if (t = Jl, t !== null)
              for (var u = 0; u < t.length; u += 3) {
                e = t[u];
                var a = t[u + 1];
                Td(e, t[u + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
                  }
                );
              }
            t = l.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Rc = !0;
          }
          Jl = null;
          break;
        case 5:
          Ju(l, t);
          break;
        case 4:
          u = Wl, Wl = !1, Ju(l, t), Wl && (vi = !0), Wl = u;
          break;
        case 22:
          t.memoizedState === null && (e.memoizedState !== null ? Ac(t, !1) : Ju(l, t));
          break;
        case 30:
          u = Wl, a = E0(), Wl = !1, Ju(l, t), Wl && (t.flags |= 4);
          var n = t.memoizedProps, i = t.stateNode;
          l = ne(n, i), i = ne(e.memoizedProps, i);
          var f = ie(n.default, n.update);
          f === "none" ? l = !1 : (n = e.memoizedState, e.memoizedState = null, e = t.child, al = 0, l = Mc(
            t,
            e,
            l,
            i,
            f,
            n,
            !0
          ), al !== (n === null ? 0 : n.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && l ? (ta(
            t,
            t.memoizedProps.onUpdate
          ), Jl = a) : a !== null && (a.push.apply(a, Jl), Jl = a), Wl = (t.flags & 32) !== 0 ? !0 : u;
          break;
        default:
          Ju(l, t);
      }
  }
  function kl(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; )
        p0(t, l.alternate, l), l = l.sibling;
  }
  function Be(t, l) {
    for (t = t.child; t !== null; ) {
      var e = t, u = l;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qe(4, e, e.return), Be(
            e,
            u
          );
          break;
        case 1:
          Kt(e, e.return);
          var a = e.stateNode;
          typeof a.componentWillUnmount == "function" && y0(
            e,
            e.return,
            a
          ), Be(
            e,
            u
          );
          break;
        case 27:
          (u & 2) !== 0 && xd(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Kt(e, e.return), e.tag !== 5 && e.tag !== 27 || Za(e), Be(
            e,
            u
          );
          break;
        case 6:
          Za(e);
          break;
        case 26:
          Kt(e, e.return), a = e.stateNode, e.memoizedState !== null || a === null || st || a.parentNode.removeChild(a), Be(
            e,
            u
          );
          break;
        case 22:
          e.memoizedState === null && Be(
            e,
            u
          );
          break;
        case 30:
          Kt(e, e.return), Be(
            e,
            u
          );
          break;
        case 7:
          Kt(e, e.return);
        default:
          Be(
            e,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Yl(t, l, e) {
    for (e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child; l !== null; ) {
      var u = l.alternate, a = t, n = l, i = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Yl(
            a,
            n,
            e
          ), La(4, n);
          break;
        case 1:
          if (Yl(
            a,
            n,
            e
          ), u = n, a = u.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (b) {
              mt(u, u.return, b);
            }
          if (u = n, a = u.updateQueue, a !== null) {
            var c = u.stateNode;
            try {
              var y = a.shared.hiddenCallbacks;
              if (y !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < y.length; a++)
                  er(y[a], c);
            } catch (b) {
              mt(u, u.return, b);
            }
          }
          f && i & 64 && m0(n), wl(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && S0(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || h0(n), Yl(
            a,
            n,
            e
          ), f && u === null && i & 4 && Tc(n), wl(n, n.return);
          break;
        case 6:
          h0(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || Gt || So(
            tn(c.ownerDocument),
            n.type,
            c
          ), Yl(
            a,
            n,
            e
          ), f && u === null && i & 4 && Tc(n), wl(n, n.return);
          break;
        case 12:
          Yl(
            a,
            n,
            e
          );
          break;
        case 31:
          Yl(
            a,
            n,
            e
          ), f && i & 4 && C0(a, n);
          break;
        case 13:
          Yl(
            a,
            n,
            e
          ), f && i & 4 && R0(a, n);
          break;
        case 22:
          n.memoizedState === null && Yl(
            a,
            n,
            e
          ), wl(n, n.return);
          break;
        case 30:
          Yl(
            a,
            n,
            e
          ), wl(n, n.return);
          break;
        case 7:
          wl(n, n.return);
        default:
          Yl(
            a,
            n,
            e
          );
      }
      l = l.sibling;
    }
  }
  function Hc(t, l) {
    var e = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), t = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool), t !== e && (t != null && t.refCount++, e != null && Ca(e));
  }
  function qc(t, l) {
    t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && Ca(t));
  }
  function Cl(t, l, e, u) {
    var a = (e & 335544064) === e;
    if (l.subtreeFlags & (a ? 10262 : 10256))
      for (l = l.child; l !== null; )
        q0(
          t,
          l,
          e,
          u
        ), l = l.sibling;
    else a && z0(l);
  }
  function q0(t, l, e, u) {
    var a = (e & 335544064) === e;
    a && l.alternate === null && l.return !== null && l.return.alternate !== null && di(l);
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Cl(
          t,
          l,
          e,
          u
        ), n & 2048 && La(9, l);
        break;
      case 1:
        Cl(
          t,
          l,
          e,
          u
        );
        break;
      case 3:
        Cl(
          t,
          l,
          e,
          u
        ), a && Rc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), n & 2048 && (n = null, l.alternate !== null && (n = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== n && (l.refCount++, n != null && Ca(n)));
        break;
      case 12:
        if (n & 2048) {
          Cl(
            t,
            l,
            e,
            u
          ), n = l.stateNode;
          try {
            var i = l.memoizedProps, f = i.id, c = i.onPostCommit;
            typeof c == "function" && c(
              f,
              l.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (y) {
            mt(l, l.return, y);
          }
        } else
          Cl(
            t,
            l,
            e,
            u
          );
        break;
      case 31:
        Cl(
          t,
          l,
          e,
          u
        );
        break;
      case 13:
        Cl(
          t,
          l,
          e,
          u
        );
        break;
      case 23:
        break;
      case 22:
        i = l.stateNode, f = l.alternate, l.memoizedState !== null ? (a && f !== null && f.memoizedState === null && di(f), i._visibility & 2 ? Cl(
          t,
          l,
          e,
          u
        ) : wa(
          t,
          l
        )) : (a && f !== null && f.memoizedState !== null && di(l), i._visibility & 2 ? Cl(
          t,
          l,
          e,
          u
        ) : (i._visibility |= 2, $u(
          t,
          l,
          e,
          u,
          (l.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Hc(f, l);
        break;
      case 24:
        Cl(
          t,
          l,
          e,
          u
        ), n & 2048 && qc(l.alternate, l);
        break;
      case 30:
        a && (n = l.alternate, n !== null && ($l(n.child, !0), $l(l.child, !0))), Cl(
          t,
          l,
          e,
          u
        );
        break;
      default:
        Cl(
          t,
          l,
          e,
          u
        );
    }
  }
  function $u(t, l, e, u, a) {
    for (a = a && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child; l !== null; ) {
      var n = t, i = l, f = e, c = u, y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          $u(
            n,
            i,
            f,
            c,
            a
          ), La(8, i);
          break;
        case 23:
          break;
        case 22:
          var b = i.stateNode;
          i.memoizedState !== null ? b._visibility & 2 ? $u(
            n,
            i,
            f,
            c,
            a
          ) : wa(
            n,
            i
          ) : (b._visibility |= 2, $u(
            n,
            i,
            f,
            c,
            a
          )), a && y & 2048 && Hc(
            i.alternate,
            i
          );
          break;
        case 24:
          $u(
            n,
            i,
            f,
            c,
            a
          ), a && y & 2048 && qc(i.alternate, i);
          break;
        default:
          $u(
            n,
            i,
            f,
            c,
            a
          );
      }
      l = l.sibling;
    }
  }
  function wa(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var e = t, u = l, a = u.flags;
        switch (u.tag) {
          case 22:
            wa(e, u), a & 2048 && Hc(
              u.alternate,
              u
            );
            break;
          case 24:
            wa(e, u), a & 2048 && qc(u.alternate, u);
            break;
          default:
            wa(e, u);
        }
        l = l.sibling;
      }
  }
  var yu = 8192;
  function hu(t, l, e) {
    if (t.subtreeFlags & yu)
      for (t = t.child; t !== null; )
        B0(
          t,
          l,
          e
        ), t = t.sibling;
  }
  function B0(t, l, e) {
    switch (t.tag) {
      case 26:
        hu(
          t,
          l,
          e
        ), t.flags & yu && (t.memoizedState !== null ? th(
          e,
          Bl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (l & 335544128) === l && Ld(e, t)));
        break;
      case 5:
        hu(
          t,
          l,
          e
        ), t.flags & yu && (t = t.stateNode, (l & 335544128) === l && Ld(e, t));
        break;
      case 3:
      case 4:
        var u = Bl;
        Bl = tn(t.stateNode.containerInfo), hu(
          t,
          l,
          e
        ), Bl = u;
        break;
      case 22:
        t.memoizedState === null && (u = t.alternate, u !== null && u.memoizedState !== null ? (u = yu, yu = 16777216, hu(
          t,
          l,
          e
        ), yu = u) : hu(
          t,
          l,
          e
        ));
        break;
      case 30:
        if ((t.flags & yu) !== 0 && (u = t.memoizedProps.name, u != null && u !== "auto")) {
          var a = t.stateNode;
          a.paired = null, gl === null && (gl = /* @__PURE__ */ new Map()), gl.set(u, a);
        }
        hu(
          t,
          l,
          e
        );
        break;
      default:
        hu(
          t,
          l,
          e
        );
    }
  }
  function Y0(t) {
    var l = t.alternate;
    if (l !== null && (t = l.child, t !== null)) {
      l.child = null;
      do
        l = t.sibling, t.sibling = null, t = l;
      while (t !== null);
    }
  }
  function Ja(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var u = l[e];
          jt = u, j0(
            u,
            t
          );
        }
      Y0(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        G0(t), t = t.sibling;
  }
  function G0(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ja(t), t.flags & 2048 && qe(9, t, t.return);
        break;
      case 3:
        Ja(t);
        break;
      case 12:
        Ja(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3, hi(t)) : Ja(t);
        break;
      default:
        Ja(t);
    }
  }
  function hi(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var u = l[e];
          jt = u, j0(
            u,
            t
          );
        }
      Y0(t);
    }
    for (t = t.child; t !== null; ) {
      switch (l = t, l.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, l, l.return), hi(l);
          break;
        case 22:
          e = l.stateNode, e._visibility & 2 && (e._visibility &= -3, hi(l));
          break;
        default:
          hi(l);
      }
      t = t.sibling;
    }
  }
  function j0(t, l) {
    for (; jt !== null; ) {
      var e = jt;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, e, l);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var u = e.memoizedState.cachePool.pool;
            u != null && u.refCount++;
          }
          break;
        case 24:
          Ca(e.memoizedState.cache);
      }
      if (u = e.child, u !== null) u.return = e, jt = u;
      else
        t: for (e = t; jt !== null; ) {
          u = jt;
          var a = u.sibling, n = u.return;
          if (D0(u), u === e) {
            jt = null;
            break t;
          }
          if (a !== null) {
            a.return = n, jt = a;
            break t;
          }
          jt = n;
        }
    }
  }
  var Fm = {
    getCacheForType: function(t) {
      var l = Vt(Mt), e = l.data.get(t);
      return e === void 0 && (e = t(), l.data.set(t, e)), e;
    },
    cacheSignal: function() {
      return Vt(Mt).controller.signal;
    }
  }, Wm = typeof WeakMap == "function" ? WeakMap : Map, ct = 0, St = null, W = null, I = 0, vt = 0, Sl = null, Ye = !1, Fu = !1, Bc = !1, ye = 0, pt = 0, Ge = 0, gu = 0, gi = 0, bl = 0, Wu = 0, $a = null, il = null, Yc = !1, Si = 0, X0 = 0, bi = 1 / 0, Ei = null, je = null, Ot = 0, Gl = null, Su = null, Il = 0, Gc = 0, jc = null, Q0 = null, ku = null, Iu = null, Pu = null, Fa = 0, Ti = null;
  function El() {
    return (ct & 2) !== 0 && I !== 0 ? I & -I : H.T !== null ? Fc() : Zo();
  }
  function V0() {
    if (bl === 0)
      if ((I & 536870912) === 0 || F) {
        var t = yn;
        yn <<= 1, (yn & 3932160) === 0 && (yn = 262144), bl = t;
      } else bl = 536870912;
    return t = Lt.current, t !== null && (t.flags |= 32), bl;
  }
  function ta(t, l) {
    if (l != null) {
      var e = t.stateNode, u = e.ref;
      u === null && (u = e.ref = _d(
        ne(t.memoizedProps, e)
      )), Iu === null && (Iu = []), Iu.push(l.bind(null, u));
    }
  }
  function fl(t, l, e) {
    (t === St && (vt === 2 || vt === 9) || t.cancelPendingCommit !== null) && (la(t, 0), Xe(
      t,
      I,
      bl,
      !1
    )), ha(t, e), ((ct & 2) === 0 || t !== St) && (t === St && ((ct & 2) === 0 && (gu |= e), pt === 4 && Xe(
      t,
      I,
      bl,
      !1
    )), Pl(t));
  }
  function L0(t, l, e) {
    if ((ct & 6) !== 0) throw Error(r(327));
    var u = !e && (l & 127) === 0 && (l & t.expiredLanes) === 0 || ya(t, l), a = u ? Pm(t, l) : Qc(t, l, !0), n = u;
    do {
      if (a === 0) {
        Fu && !u && Xe(t, l, 0, !1);
        break;
      } else {
        if (e = t.current.alternate, n && !km(e)) {
          a = Qc(t, l, !1), n = !1;
          continue;
        }
        if (a === 2) {
          if (n = l, t.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            l = i;
            t: {
              var f = t;
              a = $a;
              var c = f.current.memoizedState.isDehydrated;
              if (c && (la(f, i).flags |= 256), i = Qc(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Bc && !c) {
                  f.errorRecoveryDisabledLanes |= n, gu |= n, a = 4;
                  break t;
                }
                n = il, il = a, n !== null && (il === null ? il = n : il.push.apply(
                  il,
                  n
                ));
              }
              a = i;
            }
            if (n = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          la(t, 0), Xe(t, l, 0, !0);
          break;
        }
        t: {
          switch (u = t, n = a, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((l & 4194048) !== l && (l & 62914560) !== l)
                break;
            case 6:
              Xe(
                u,
                l,
                bl,
                !Ye
              );
              break t;
            case 2:
              il = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((l & 62914560) === l && (a = Si + 300 - rl(), 10 < a)) {
            if (Xe(
              u,
              l,
              bl,
              !Ye
            ), gn(u, 0, !0) !== 0) break t;
            Il = l, u.timeoutHandle = io(
              Z0.bind(
                null,
                u,
                e,
                il,
                Ei,
                Yc,
                l,
                bl,
                gu,
                Wu,
                Ye,
                n,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break t;
          }
          Z0(
            u,
            e,
            il,
            Ei,
            Yc,
            l,
            bl,
            gu,
            Wu,
            Ye,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Pl(t);
  }
  function Z0(t, l, e, u, a, n, i, f, c, y, b, _, v, S) {
    t.timeoutHandle = -1;
    var A = l.subtreeFlags, C = (n & 335544064) === n;
    if (_ = null, (C || A & 8192 || (A & 16785408) === 16785408) && (_ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ll
    }, gl = null, B0(
      l,
      n,
      _
    ), C && (A = _, C = t.containerInfo, C = (C.nodeType === 9 ? C : C.ownerDocument).__reactViewTransition, C != null && (A.count++, A.waitingForViewTransition = !0, A = un.bind(A), C.finished.then(A, A))), A = (n & 62914560) === n ? Si - rl() : (n & 4194048) === n ? X0 - rl() : 0, A = lh(
      _,
      A
    ), A !== null)) {
      Il = n, t.cancelPendingCommit = A(
        I0.bind(
          null,
          t,
          l,
          n,
          e,
          u,
          a,
          i,
          f,
          c,
          y,
          b,
          _,
          null,
          v,
          S
        )
      ), Xe(t, n, i, !y);
      return;
    }
    I0(
      t,
      l,
      n,
      e,
      u,
      a,
      i,
      f,
      c,
      y,
      b,
      _
    );
  }
  function km(t) {
    for (var l = t; ; ) {
      var e = l.tag;
      if ((e === 0 || e === 11 || e === 15) && l.flags & 16384 && (e = l.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var u = 0; u < e.length; u++) {
          var a = e[u], n = a.getSnapshot;
          a = a.value;
          try {
            if (!yl(n(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = l.child, l.subtreeFlags & 16384 && e !== null)
        e.return = l, l = e;
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }
    return !0;
  }
  function Xe(t, l, e, u) {
    l = jo(t, l), l &= ~gi, l &= ~gu, t.suspendedLanes |= l, t.pingedLanes &= ~l, u && (t.warmLanes |= l), u = t.expirationTimes;
    for (var a = l; 0 < a; ) {
      var n = 31 - vl(a), i = 1 << n;
      u[n] = -1, a &= ~i;
    }
    e !== 0 && Qo(t, e, l);
  }
  function _i() {
    return (ct & 6) === 0 ? (Wa(0), !1) : !0;
  }
  function Xc() {
    if (W !== null) {
      if (vt === 0)
        var t = W.return;
      else
        t = W, oe = nu = null, $f(t), Qu = null, xa = 0, t = W;
      for (; t !== null; )
        v0(t.alternate, t), t = t.return;
      W = null;
    }
  }
  function la(t, l) {
    var e = t.timeoutHandle;
    return e !== -1 && (t.timeoutHandle = -1, Ty(e)), e = t.cancelPendingCommit, e !== null && (t.cancelPendingCommit = null, e()), Il = 0, Xc(), St = t, W = e = fe(t.current, null), I = l, vt = 0, Sl = null, Ye = !1, Fu = ya(t, l), Bc = !1, Wu = bl = gi = gu = Ge = pt = 0, il = $a = null, Yc = !1, ye = jo(t, l), Cn(), e;
  }
  function K0(t, l) {
    K = null, H.H = li, l === Xu || l === Qn ? (l = Is(), vt = 3) : l === qf ? (l = Is(), vt = 4) : vt = l === oc ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1, Sl = l, W === null && (pt = 1, ei(
      t,
      pl(l, t.current)
    ));
  }
  function w0() {
    var t = Lt.current;
    return t === null ? !0 : (I & 4194048) === I ? Wt === null : (I & 62914560) === I || (I & 536870912) !== 0 ? t === Wt : !1;
  }
  function J0() {
    var t = H.H;
    return H.H = li, t === null ? li : t;
  }
  function $0() {
    var t = H.A;
    return H.A = Fm, t;
  }
  function zi() {
    pt = 4, Ye || (I & 4194048) !== I && Lt.current !== null || (Fu = !0), (Ge & 134217727) === 0 && (gu & 134217727) === 0 || St === null || Xe(
      St,
      I,
      bl,
      !1
    );
  }
  function Qc(t, l, e) {
    var u = ct;
    ct |= 2;
    var a = J0(), n = $0();
    (St !== t || I !== l) && (Ei = null, la(t, l)), l = !1;
    var i = pt;
    t: do
      try {
        if (vt !== 0 && W !== null) {
          var f = W, c = Sl;
          switch (vt) {
            case 8:
              Xc(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Lt.current === null && (l = !0);
              var y = vt;
              if (vt = 0, Sl = null, ea(t, f, c, y), e && Fu) {
                i = 0;
                break t;
              }
              break;
            default:
              y = vt, vt = 0, Sl = null, ea(t, f, c, y);
          }
        }
        Im(), i = pt;
        break;
      } catch (b) {
        K0(t, b);
      }
    while (!0);
    return l && t.shellSuspendCounter++, oe = nu = null, ct = u, H.H = a, H.A = n, W === null && (St = null, I = 0, Cn()), i;
  }
  function Im() {
    for (; W !== null; ) F0(W);
  }
  function Pm(t, l) {
    var e = ct;
    ct |= 2;
    var u = J0(), a = $0();
    St !== t || I !== l ? (Ei = null, bi = rl() + 500, la(t, l)) : Fu = ya(
      t,
      l
    );
    t: do
      try {
        if (vt !== 0 && W !== null) {
          l = W;
          var n = Sl;
          l: switch (vt) {
            case 1:
              vt = 0, Sl = null, ea(t, l, n, 1);
              break;
            case 2:
            case 9:
              if (Ws(n)) {
                vt = 0, Sl = null, W0(l);
                break;
              }
              l = function() {
                vt !== 2 && vt !== 9 || St !== t || (vt = 7), Pl(t);
              }, n.then(l, l);
              break t;
            case 3:
              vt = 7;
              break t;
            case 4:
              vt = 5;
              break t;
            case 7:
              Ws(n) ? (vt = 0, Sl = null, W0(l)) : (vt = 0, Sl = null, ea(t, l, n, 7));
              break;
            case 5:
              var i = null;
              switch (W.tag) {
                case 26:
                  i = W.memoizedState;
                case 5:
                case 27:
                  var f = W;
                  if (i ? Qd(i) : f.stateNode.complete) {
                    vt = 0, Sl = null;
                    var c = f.sibling;
                    if (c !== null) W = c;
                    else {
                      var y = f.return;
                      y !== null ? (W = y, Oi(y)) : W = null;
                    }
                    break l;
                  }
              }
              vt = 0, Sl = null, ea(t, l, n, 5);
              break;
            case 6:
              vt = 0, Sl = null, ea(t, l, n, 6);
              break;
            case 8:
              Xc(), pt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        ty();
        break;
      } catch (b) {
        K0(t, b);
      }
    while (!0);
    return oe = nu = null, H.H = u, H.A = a, ct = e, W !== null ? 0 : (St = null, I = 0, Cn(), pt);
  }
  function ty() {
    for (; W !== null && !gv(); )
      F0(W);
  }
  function F0(t) {
    var l = r0(t.alternate, t, ye);
    t.memoizedProps = t.pendingProps, l === null ? Oi(t) : W = l;
  }
  function W0(t) {
    var l = t, e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = a0(
          e,
          l,
          l.pendingProps,
          l.type,
          void 0,
          I
        );
        break;
      case 11:
        l = a0(
          e,
          l,
          l.pendingProps,
          l.type.render,
          l.ref,
          I
        );
        break;
      case 5:
        $f(l);
        var u = l;
        u === Yt && (F ? (Bn(u), u.tag === 5 && u.stateNode != null && (Et = u.stateNode)) : (Bn(u), F = !0));
      default:
        v0(e, l), l = W = js(l, ye), l = r0(e, l, ye);
    }
    t.memoizedProps = t.pendingProps, l === null ? Oi(t) : W = l;
  }
  function ea(t, l, e, u) {
    oe = nu = null, $f(l), Qu = null, xa = 0;
    var a = l.return;
    try {
      if (Qm(
        t,
        a,
        l,
        e,
        I
      )) {
        pt = 1, ei(
          t,
          pl(e, t.current)
        ), W = null;
        return;
      }
    } catch (n) {
      if (a !== null) throw W = a, n;
      pt = 1, ei(
        t,
        pl(e, t.current)
      ), W = null;
      return;
    }
    l.flags & 32768 ? (F || u === 1 ? t = !0 : Fu || (I & 536870912) !== 0 ? t = !1 : (Ye = t = !0, (u === 2 || u === 9 || u === 3 || u === 6) && (u = Lt.current, u !== null && u.tag === 13 && (u.flags |= 16384))), k0(l, t)) : Oi(l);
  }
  function Oi(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        k0(
          l,
          Ye
        );
        return;
      }
      t = l.return;
      var e = Km(
        l.alternate,
        l,
        ye
      );
      if (e !== null) {
        W = e;
        return;
      }
      if (l = l.sibling, l !== null) {
        W = l;
        return;
      }
      W = l = t;
    } while (l !== null);
    pt === 0 && (pt = 5);
  }
  function k0(t, l) {
    do {
      var e = wm(t.alternate, t);
      if (e !== null) {
        e.flags &= 32767, W = e;
        return;
      }
      if (e = t.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !l && (t = t.sibling, t !== null)) {
        W = t;
        return;
      }
      W = t = e;
    } while (t !== null);
    pt = 6, W = null;
  }
  function I0(t, l, e, u, a, n, i, f, c, y, b, _) {
    t.cancelPendingCommit = null;
    do
      Ai();
    while (Ot !== 0);
    if ((ct & 6) !== 0) throw Error(r(327));
    if (l !== null) {
      if (l === t.current) throw Error(r(177));
      t === St && (W = St = null, I = 0), Su = l, Gl = t, Il = e, jc = a, Q0 = u, ly(
        t,
        l,
        e,
        i,
        f,
        c,
        _
      );
    }
  }
  function ly(t, l, e, u, a, n, i) {
    var f = l.lanes | l.childLanes;
    if (Gc = f, f |= _f, Nv(
      t,
      e,
      f,
      u,
      a,
      n
    ), Iu = null, (e & 335544064) === e ? (Pu = Mm(t), u = 10262) : (Pu = null, u = 10256), (l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, fy(vn, function() {
      return Kc(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), si = !1, u = (l.flags & 13878) !== 0, (l.subtreeFlags & 13878) !== 0 || u) {
      u = H.T, H.T = null, a = V.p, V.p = 2, n = ct, ct |= 4;
      try {
        Jm(t, l, e);
      } finally {
        ct = n, V.p = a, H.T = u;
      }
    }
    Ot = 1, si ? ku = Ny(
      i,
      t.containerInfo,
      Pu,
      Vc,
      Lc,
      uy,
      Zc,
      Kc,
      ey
    ) : (Vc(), Lc(), Zc());
  }
  function ey(t) {
    if (Ot !== 0) {
      var l = Gl.onRecoverableError;
      l(t, { componentStack: null });
    }
  }
  function uy() {
    Ot === 3 && (Ot = 0, H0(Su, Gl), Ot = 4);
  }
  function Vc() {
    if (Ot === 1) {
      Ot = 0;
      var t = Gl, l = Su, e = Il, u = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || u) {
        u = H.T, H.T = null;
        var a = V.p;
        V.p = 2;
        var n = ct;
        ct |= 4;
        try {
          Ka = vi = !1, U0(l, t, e), e = uo;
          var i = Ms(t.containerInfo), f = e.focusedElem, c = e.selectionRange;
          if (i !== f && f && f.ownerDocument && Ds(
            f.ownerDocument.documentElement,
            f
          )) {
            if (c !== null && gf(f)) {
              var y = c.start, b = c.end;
              if (b === void 0 && (b = y), "selectionStart" in f)
                f.selectionStart = y, f.selectionEnd = Math.min(
                  b,
                  f.value.length
                );
              else {
                var _ = f.ownerDocument || document, v = _ && _.defaultView || window;
                if (v.getSelection) {
                  var S = v.getSelection(), A = f.textContent.length, C = Math.min(c.start, A), w = c.end === void 0 ? C : Math.min(c.end, A);
                  !S.extend && C > w && (i = w, w = C, C = i);
                  var m = Ns(
                    f,
                    C
                  ), s = Ns(
                    f,
                    w
                  );
                  if (m && s && (S.rangeCount !== 1 || S.anchorNode !== m.node || S.anchorOffset !== m.offset || S.focusNode !== s.node || S.focusOffset !== s.offset)) {
                    var h = _.createRange();
                    h.setStart(m.node, m.offset), S.removeAllRanges(), C > w ? (S.addRange(h), S.extend(s.node, s.offset)) : (h.setEnd(s.node, s.offset), S.addRange(h));
                  }
                }
              }
            }
            for (_ = [], S = f; S = S.parentNode; )
              S.nodeType === 1 && _.push({
                element: S,
                left: S.scrollLeft,
                top: S.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < _.length; f++) {
              var T = _[f];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          sa = !!eo, uo = eo = null;
        } finally {
          ct = n, V.p = a, H.T = u;
        }
      }
      t.current = l, Ot = 2;
    }
  }
  function Lc() {
    if (Ot === 2) {
      Ot = 0;
      var t = Gl, l = Su, e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        e = H.T, H.T = null;
        var u = V.p;
        V.p = 2;
        var a = ct;
        ct |= 4;
        try {
          p0(t, l.alternate, l);
        } finally {
          ct = a, V.p = u, H.T = e;
        }
      }
      Ot = 3;
    }
  }
  function Zc() {
    if (Ot === 4 || Ot === 3) {
      Ot = 0;
      var t = ku;
      ku = null, Sv();
      var l = Gl, e = Su, u = Il, a = Q0, n = (u & 335544064) === u ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Ot = 5 : (Ot = 0, Su = Gl = null, P0(l, l.pendingLanes)), n = l.pendingLanes, n === 0 && (je = null), Ii(u), e = e.stateNode, dl && typeof dl.onCommitFiberRoot == "function")
        try {
          dl.onCommitFiberRoot(
            ma,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        e = H.T, n = V.p, V.p = 2, H.T = null;
        try {
          for (var i = l.onRecoverableError, f = 0; f < a.length; f++) {
            var c = a[f];
            i(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          H.T = e, V.p = n;
        }
      }
      if (a = Iu, i = Pu, Pu = null, a !== null && (Iu = null, i === null && (i = []), t !== null))
        for (c = 0; c < a.length; c++)
          e = (0, a[c])(
            i
          ), e !== void 0 && t.finished.finally(e);
      (Il & 3) !== 0 && Ai(), Pl(l), n = l.pendingLanes, (u & 261930) !== 0 && (n & 42) !== 0 ? l === Ti ? Fa++ : (Fa = 0, Ti = l) : (Fa = 0, Ti = null), Wa(0);
    }
  }
  function P0(t, l) {
    (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache, l != null && (t.pooledCache = null, Ca(l)));
  }
  function Ai() {
    return ku !== null && (ku.skipTransition(), ku = null), Vc(), Lc(), Zc(), Kc();
  }
  function Kc() {
    if (Ot !== 5) return !1;
    var t = Gl, l = Gc;
    Gc = 0;
    var e = Ii(Il), u = H.T, a = V.p;
    try {
      V.p = 32 > e ? 32 : e, H.T = null, e = jc, jc = null;
      var n = Gl, i = Il;
      if (Ot = 0, Su = Gl = null, Il = 0, (ct & 6) !== 0) throw Error(r(331));
      var f = ct;
      if (ct |= 4, G0(n.current), q0(
        n,
        n.current,
        i,
        e
      ), ct = f, Wa(0, !1), dl && typeof dl.onPostCommitFiberRoot == "function")
        try {
          dl.onPostCommitFiberRoot(ma, n);
        } catch {
        }
      return !0;
    } finally {
      V.p = a, H.T = u, P0(t, l);
    }
  }
  function td(t, l, e) {
    l = pl(e, l), l = cc(t.stateNode, l, 2), t = Re(t, l, 2), t !== null && (ha(t, 2), Pl(t));
  }
  function mt(t, l, e) {
    if (t.tag === 3)
      td(t, t, e);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          td(
            l,
            t,
            e
          );
          break;
        } else if (l.tag === 1) {
          var u = l.stateNode;
          if (typeof l.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (je === null || !je.has(u))) {
            t = pl(e, t), e = Wr(2), u = Re(l, e, 2), u !== null && (kr(
              e,
              u,
              l,
              t
            ), ha(u, 2), Pl(u));
            break;
          }
        }
        l = l.return;
      }
  }
  function wc(t, l, e) {
    var u = t.pingCache;
    if (u === null) {
      u = t.pingCache = new Wm();
      var a = /* @__PURE__ */ new Set();
      u.set(l, a);
    } else
      a = u.get(l), a === void 0 && (a = /* @__PURE__ */ new Set(), u.set(l, a));
    a.has(e) || (Bc = !0, a.add(e), t = ay.bind(null, t, l, e), l.then(t, t));
  }
  function ay(t, l, e) {
    var u = t.pingCache;
    u !== null && u.delete(l), t.pingedLanes |= t.suspendedLanes & e, t.warmLanes &= ~e, St === t && (I & e) === e && ((pt === 4 || pt === 3 && (I & 62914560) === I && 300 > rl() - Si) && (ct & 2) === 0 ? la(t, 0) : gi |= e, Wu === I && (Wu = 0)), Pl(t);
  }
  function ld(t, l) {
    l === 0 && (l = Xo()), t = eu(t, l), t !== null && (ha(t, l), Pl(t));
  }
  function ny(t) {
    var l = t.memoizedState, e = 0;
    l !== null && (e = l.retryLane), ld(t, e);
  }
  function iy(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var u = t.stateNode, a = t.memoizedState;
        a !== null && (e = a.retryLane);
        break;
      case 19:
        u = t.stateNode;
        break;
      case 22:
        u = t.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    u !== null && u.delete(l), ld(t, e);
  }
  function fy(t, l) {
    return $i(t, l);
  }
  var ua = null, aa = null, Jc = !1, pi = !1, $c = !1, Qe = 0;
  function Pl(t) {
    t !== aa && t.next === null && (aa === null ? ua = aa = t : aa = aa.next = t), pi = !0, Jc || (Jc = !0, oy());
  }
  function Wa(t, l) {
    if (!$c && pi) {
      $c = !0;
      do
        for (var e = !1, u = ua; u !== null; ) {
          if (t !== 0) {
            var a = u.pendingLanes;
            if (a === 0) var n = 0;
            else {
              var i = u.suspendedLanes, f = u.pingedLanes;
              n = (1 << 31 - vl(42 | t) + 1) - 1, n &= a & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, nd(u, n));
          } else
            n = I, n = gn(
              u,
              u === St ? n : 0,
              u.cancelPendingCommit !== null || u.timeoutHandle !== -1
            ), (n & 3) === 0 || ya(u, n) || (e = !0, nd(u, n));
          u = u.next;
        }
      while (e);
      $c = !1;
    }
  }
  function cy() {
    ed();
  }
  function ed() {
    pi = Jc = !1;
    var t = 0;
    Qe !== 0 && Ey() && (t = Qe);
    for (var l = rl(), e = null, u = ua; u !== null; ) {
      var a = u.next, n = ud(u, l);
      n === 0 ? (u.next = null, e === null ? ua = a : e.next = a, a === null && (aa = e)) : (e = u, (t !== 0 || (n & 3) !== 0) && (pi = !0)), u = a;
    }
    Ot !== 0 && Ot !== 5 || Wa(t), Qe !== 0 && (Qe = 0);
  }
  function ud(t, l) {
    for (var e = t.suspendedLanes, u = t.pingedLanes, a = t.expirationTimes, n = t.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - vl(n), f = 1 << i, c = a[i];
      c === -1 ? ((f & e) === 0 || (f & u) !== 0) && (a[i] = pv(f, l)) : c <= l && (t.expiredLanes |= f), n &= ~f;
    }
    if (l = St, e = I, e = gn(
      t,
      t === l ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), u = t.callbackNode, e === 0 || t === l && (vt === 2 || vt === 9) || t.cancelPendingCommit !== null)
      return u !== null && u !== null && Fi(u), t.callbackNode = null, t.callbackPriority = 0;
    if ((e & 3) === 0 || ya(t, e)) {
      if (l = e & -e, l === t.callbackPriority) return l;
      switch (u !== null && Fi(u), Ii(e)) {
        case 2:
        case 8:
          e = Yo;
          break;
        case 32:
          e = vn;
          break;
        case 268435456:
          e = Go;
          break;
        default:
          e = vn;
      }
      return u = ad.bind(null, t), e = $i(e, u), t.callbackPriority = l, t.callbackNode = e, l;
    }
    return u !== null && u !== null && Fi(u), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function ad(t, l) {
    if (Ot !== 0 && Ot !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var e = t.callbackNode;
    if (Ai() && t.callbackNode !== e)
      return null;
    var u = I;
    return u = gn(
      t,
      t === St ? u : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), u === 0 ? null : (L0(t, u, l), ud(t, rl()), t.callbackNode != null && t.callbackNode === e ? ad.bind(null, t) : null);
  }
  function nd(t, l) {
    if (Ai()) return null;
    L0(t, l, !0);
  }
  function oy() {
    _y(function() {
      (ct & 6) !== 0 ? $i(
        Bo,
        cy
      ) : ed();
    });
  }
  function Fc() {
    if (Qe === 0) {
      var t = cu;
      t === 0 && (t = mn, mn <<= 1, (mn & 261888) === 0 && (mn = 256)), Qe = t;
    }
    return Qe;
  }
  function id(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : _n(t);
  }
  function sy(t, l, e, u, a) {
    if (l === "submit" && e && e.stateNode === a) {
      var n = id(
        (a[el] || null).action
      ), i = u.submitter;
      i && (l = (l = i[el] || null) ? id(l.formAction) : i.getAttribute("formAction"), l !== null && (n = l, i = null));
      var f = new pn(
        "action",
        "action",
        null,
        u,
        a
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (u.defaultPrevented) {
                if (Qe !== 0) {
                  var c = new FormData(a, i);
                  uc(
                    e,
                    {
                      pending: !0,
                      data: c,
                      method: a.method,
                      action: n
                    },
                    null,
                    c
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), c = new FormData(a, i), uc(
                  e,
                  {
                    pending: !0,
                    data: c,
                    method: a.method,
                    action: n
                  },
                  n,
                  c
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var Wc = 0; Wc < Tf.length; Wc++) {
    var kc = Tf[Wc], ry = kc.toLowerCase(), dy = kc[0].toUpperCase() + kc.slice(1);
    Hl(
      ry,
      "on" + dy
    );
  }
  Hl(Us, "onAnimationEnd"), Hl(xs, "onAnimationIteration"), Hl(Hs, "onAnimationStart"), Hl("dblclick", "onDoubleClick"), Hl("focusin", "onFocus"), Hl("focusout", "onBlur"), Hl(Tm, "onTransitionRun"), Hl(_m, "onTransitionStart"), Hl(zm, "onTransitionCancel"), Hl(qs, "onTransitionEnd"), pu("onMouseEnter", ["mouseout", "mouseover"]), pu("onMouseLeave", ["mouseout", "mouseover"]), pu("onPointerEnter", ["pointerout", "pointerover"]), pu("onPointerLeave", ["pointerout", "pointerover"]), Pe(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Pe(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Pe("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Pe(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Pe(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Pe(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ka = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), vy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ka)
  );
  function fd(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var u = t[e], a = u.event;
      u = u.listeners;
      t: {
        var n = void 0;
        if (l)
          for (var i = u.length - 1; 0 <= i; i--) {
            var f = u[i], c = f.instance, y = f.currentTarget;
            if (f = f.listener, c !== n && a.isPropagationStopped())
              break t;
            n = f, a.currentTarget = y;
            try {
              n(a);
            } catch (b) {
              Mn(b);
            }
            a.currentTarget = null, n = c;
          }
        else
          for (i = 0; i < u.length; i++) {
            if (f = u[i], c = f.instance, y = f.currentTarget, f = f.listener, c !== n && a.isPropagationStopped())
              break t;
            n = f, a.currentTarget = y;
            try {
              n(a);
            } catch (b) {
              Mn(b);
            }
            a.currentTarget = null, n = c;
          }
      }
    }
  }
  function k(t, l) {
    var e = l[wo];
    e === void 0 && (e = l[wo] = /* @__PURE__ */ new Set());
    var u = t + "__bubble";
    e.has(u) || (cd(l, t, 2, !1), e.add(u));
  }
  function Ic(t, l, e) {
    var u = 0;
    l && (u |= 4), cd(
      e,
      t,
      u,
      l
    );
  }
  var Ni = "_reactListening" + Math.random().toString(36).slice(2);
  function Pc(t) {
    if (!t[Ni]) {
      t[Ni] = !0, Fo.forEach(function(e) {
        e !== "selectionchange" && (vy.has(e) || Ic(e, !1, t), Ic(e, !0, t));
      });
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[Ni] || (l[Ni] = !0, Ic("selectionchange", !1, l));
    }
  }
  function cd(t, l, e, u) {
    switch (kd(l)) {
      case 2:
        var a = nh;
        break;
      case 8:
        a = ih;
        break;
      default:
        a = Eo;
    }
    e = a.bind(
      null,
      l,
      e,
      t
    ), a = void 0, !ff || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (a = !0), u ? a !== void 0 ? t.addEventListener(l, e, {
      capture: !0,
      passive: a
    }) : t.addEventListener(l, e, !0) : a !== void 0 ? t.addEventListener(l, e, {
      passive: a
    }) : t.addEventListener(l, e, !1);
  }
  function to(t, l, e, u, a) {
    var n = u;
    if ((l & 1) === 0 && (l & 2) === 0 && u !== null)
      t: for (; ; ) {
        if (u === null) return;
        var i = u.tag;
        if (i === 3 || i === 4) {
          var f = u.stateNode.containerInfo;
          if (f === a) break;
          if (i === 4)
            for (i = u.return; i !== null; ) {
              var c = i.tag;
              if ((c === 3 || c === 4) && i.stateNode.containerInfo === a)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = Ie(f), i === null) return;
            if (c = i.tag, c === 5 || c === 6 || c === 26 || c === 27) {
              u = n = i;
              continue t;
            }
            f = f.parentNode;
          }
        }
        u = u.return;
      }
    cs(function() {
      var y = n, b = af(e), _ = [];
      t: {
        var v = Bs.get(t);
        if (v !== void 0) {
          var S = pn, A = t;
          switch (t) {
            case "keypress":
              if (On(e) === 0) break t;
            case "keydown":
            case "keyup":
              S = kv;
              break;
            case "focusin":
              A = "focus", S = rf;
              break;
            case "focusout":
              A = "blur", S = rf;
              break;
            case "beforeblur":
            case "afterblur":
              S = rf;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              S = rs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              S = jv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              S = em;
              break;
            case Us:
            case xs:
            case Hs:
              S = Vv;
              break;
            case qs:
              S = am;
              break;
            case "scroll":
            case "scrollend":
              S = Yv;
              break;
            case "wheel":
              S = im;
              break;
            case "copy":
            case "cut":
            case "paste":
              S = Zv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              S = vs;
              break;
            case "submit":
              S = tm;
              break;
            case "toggle":
            case "beforetoggle":
              S = cm;
          }
          var C = (l & 4) !== 0, w = !C && (t === "scroll" || t === "scrollend"), m = C ? v !== null ? v + "Capture" : null : v;
          C = [];
          for (var s = y, h; s !== null; ) {
            var T = s;
            if (h = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || h === null || m === null || (T = ba(s, m), T != null && C.push(
              Ia(s, T, h)
            )), w) break;
            s = s.return;
          }
          0 < C.length && (v = new S(
            v,
            A,
            null,
            e,
            b
          ), _.push({ event: v, listeners: C }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (S = t === "mouseover" || t === "pointerover", v = t === "mouseout" || t === "pointerout", S && e !== uf && (A = e.relatedTarget || e.fromElement) && (Ie(A) || A[zu]))
            break t;
          (v || S) && (A = b.window === b ? b : (S = b.ownerDocument) ? S.defaultView || S.parentWindow : window, v ? (S = e.relatedTarget || e.toElement, v = y, S = S ? Ie(S) : null, S !== null && (w = R(S), C = S.tag, S !== w || C !== 5 && C !== 27 && C !== 6) && (S = null)) : (v = null, S = y), v !== S && (C = rs, T = "onMouseLeave", m = "onMouseEnter", s = "mouse", (t === "pointerout" || t === "pointerover") && (C = vs, T = "onPointerLeave", m = "onPointerEnter", s = "pointer"), w = v == null ? A : Sa(v), h = S == null ? A : Sa(S), A = new C(
            T,
            s + "leave",
            v,
            e,
            b
          ), A.target = w, A.relatedTarget = h, T = null, Ie(b) === y && (C = new C(
            m,
            s + "enter",
            S,
            e,
            b
          ), C.target = h, C.relatedTarget = w, T = C), w = T, C = v && S ? Ft(
            v,
            S,
            my
          ) : null, v !== null && od(
            _,
            A,
            v,
            C,
            !1
          ), S !== null && w !== null && od(
            _,
            w,
            S,
            C,
            !0
          )));
        }
        t: {
          if (v = y ? Sa(y) : window, S = v.nodeName && v.nodeName.toLowerCase(), S === "select" || S === "input" && v.type === "file")
            var M = Ts;
          else if (bs(v))
            if (_s)
              M = Sm;
            else {
              M = hm;
              var P = ym;
            }
          else
            S = v.nodeName, !S || S.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? y && ef(y.elementType) && (M = Ts) : M = gm;
          if (M && (M = M(t, y))) {
            Es(
              _,
              M,
              e,
              b
            );
            break t;
          }
          P && P(t, v, y);
        }
        switch (P = y ? Sa(y) : window, t) {
          case "focusin":
            (bs(P) || P.contentEditable === "true") && (Uu = P, Sf = y, Na = null);
            break;
          case "focusout":
            Na = Sf = Uu = null;
            break;
          case "mousedown":
            bf = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            bf = !1, Cs(_, e, b);
            break;
          case "selectionchange":
            if (Em) break;
          case "keydown":
          case "keyup":
            Cs(_, e, b);
        }
        var q;
        if (vf)
          t: {
            switch (t) {
              case "compositionstart":
                var j = "onCompositionStart";
                break t;
              case "compositionend":
                j = "onCompositionEnd";
                break t;
              case "compositionupdate":
                j = "onCompositionUpdate";
                break t;
            }
            j = void 0;
          }
        else
          Ru ? gs(t, e) && (j = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (j = "onCompositionStart");
        j && (ms && e.locale !== "ko" && (Ru || j !== "onCompositionStart" ? j === "onCompositionEnd" && Ru && (q = os()) : (_e = b, cf = "value" in _e ? _e.value : _e.textContent, Ru = !0)), P = Di(y, j), 0 < P.length && (j = new ds(
          j,
          t,
          null,
          e,
          b
        ), _.push({ event: j, listeners: P }), q ? j.data = q : (q = Ss(e), q !== null && (j.data = q)))), (q = sm ? rm(t, e) : dm(t, e)) && (j = Di(y, "onBeforeInput"), 0 < j.length && (P = new ds(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          b
        ), _.push({
          event: P,
          listeners: j
        }), P.data = q)), sy(
          _,
          t,
          y,
          e,
          b
        );
      }
      fd(_, l);
    });
  }
  function Ia(t, l, e) {
    return {
      instance: t,
      listener: l,
      currentTarget: e
    };
  }
  function Di(t, l) {
    for (var e = l + "Capture", u = []; t !== null; ) {
      var a = t, n = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || n === null || (a = ba(t, e), a != null && u.unshift(
        Ia(t, a, n)
      ), a = ba(t, l), a != null && u.push(
        Ia(t, a, n)
      )), t.tag === 3) return u;
      t = t.return;
    }
    return [];
  }
  function my(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function od(t, l, e, u, a) {
    for (var n = l._reactName, i = []; e !== null && e !== u; ) {
      var f = e, c = f.alternate, y = f.stateNode;
      if (f = f.tag, c !== null && c === u) break;
      f !== 5 && f !== 26 && f !== 27 || y === null || (c = y, a ? (y = ba(e, n), y != null && i.unshift(
        Ia(e, y, c)
      )) : a || (y = ba(e, n), y != null && i.push(
        Ia(e, y, c)
      ))), e = e.return;
    }
    i.length !== 0 && t.push({ event: l, listeners: i });
  }
  var yy = /\r\n?/g, hy = /\u0000|\uFFFD/g;
  function sd(t) {
    return (typeof t == "string" ? t : "" + t).replace(yy, `
`).replace(hy, "");
  }
  function rd(t, l) {
    return l = sd(l), sd(t) === l;
  }
  function yt(t, l, e, u, a, n) {
    switch (e) {
      case "children":
        if (typeof u == "string")
          l === "body" || l === "textarea" && u === "" || Du(t, u);
        else if (typeof u == "number" || typeof u == "bigint")
          l !== "body" && Du(t, "" + u);
        else return;
        break;
      case "className":
        Tn(t, "class", u);
        break;
      case "tabIndex":
        Tn(t, "tabindex", u);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Tn(t, e, u);
        break;
      case "style":
        is(t, u, n);
        return;
      case "data":
        if (l !== "object") {
          Tn(t, "data", u);
          break;
        }
      case "src":
      case "href":
        if (u === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (u == null || typeof u == "function" || typeof u == "symbol" || typeof u == "boolean") {
          t.removeAttribute(e);
          break;
        }
        u = _n(u), t.setAttribute(e, u);
        break;
      case "action":
      case "formAction":
        if (typeof u == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (l !== "input" && yt(t, l, "name", a.name, a, null), yt(
            t,
            l,
            "formEncType",
            a.formEncType,
            a,
            null
          ), yt(
            t,
            l,
            "formMethod",
            a.formMethod,
            a,
            null
          ), yt(
            t,
            l,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (yt(t, l, "encType", a.encType, a, null), yt(t, l, "method", a.method, a, null), yt(t, l, "target", a.target, a, null)));
        if (u == null || typeof u == "symbol" || typeof u == "boolean") {
          t.removeAttribute(e);
          break;
        }
        u = _n(u), t.setAttribute(e, u);
        break;
      case "onClick":
        u != null && (t.onclick = Ll);
        return;
      case "onScroll":
        u != null && k("scroll", t);
        return;
      case "onScrollEnd":
        u != null && k("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(r(61));
          if (e = u.__html, e != null) {
            if (a.children != null) throw Error(r(60));
            (n != null ? n.__html : void 0) !== e && (t.innerHTML = e);
          }
        }
        break;
      case "multiple":
        t.multiple = u && typeof u != "function" && typeof u != "symbol";
        break;
      case "muted":
        t.muted = u && typeof u != "function" && typeof u != "symbol";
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
        if (u == null || typeof u == "function" || typeof u == "boolean" || typeof u == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        e = _n(u), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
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
        u != null && typeof u != "function" && typeof u != "symbol" ? t.setAttribute(e, u) : t.removeAttribute(e);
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
        u && typeof u != "function" && typeof u != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        u === !0 ? t.setAttribute(e, "") : u !== !1 && u != null && typeof u != "function" && typeof u != "symbol" ? t.setAttribute(e, u) : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        u != null && typeof u != "function" && typeof u != "symbol" && !isNaN(u) && 1 <= u ? t.setAttribute(e, u) : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        u == null || typeof u == "function" || typeof u == "symbol" || isNaN(u) ? t.removeAttribute(e) : t.setAttribute(e, u);
        break;
      case "popover":
        k("beforetoggle", t), k("toggle", t), En(t, "popover", u);
        break;
      case "xlinkActuate":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          u
        );
        break;
      case "xlinkArcrole":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          u
        );
        break;
      case "xlinkRole":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          u
        );
        break;
      case "xlinkShow":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          u
        );
        break;
      case "xlinkTitle":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          u
        );
        break;
      case "xlinkType":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          u
        );
        break;
      case "xmlBase":
        ue(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          u
        );
        break;
      case "xmlLang":
        ue(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          u
        );
        break;
      case "xmlSpace":
        ue(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          u
        );
        break;
      case "is":
        En(t, "is", u);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = qv.get(e) || e, En(t, e, u);
        else return;
    }
    nt = !0;
  }
  function lo(t, l, e, u, a, n) {
    switch (e) {
      case "style":
        is(t, u, n);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(r(61));
          if (e = u.__html, e != null) {
            if (a.children != null) throw Error(r(60));
            (n != null ? n.__html : void 0) !== e && (t.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof u == "string") Du(t, u);
        else if (typeof u == "number" || typeof u == "bigint")
          Du(t, "" + u);
        else return;
        break;
      case "onScroll":
        u != null && k("scroll", t);
        return;
      case "onScrollEnd":
        u != null && k("scrollend", t);
        return;
      case "onClick":
        u != null && (t.onclick = Ll);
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
        if (!Wo.hasOwnProperty(e))
          t: {
            if (e[0] === "o" && e[1] === "n" && (a = e.endsWith("Capture"), n = e.slice(2, a ? e.length - 7 : void 0), l = t[el] || null, l = l != null ? l[e] : null, typeof l == "function" && t.removeEventListener(n, l, a), typeof u == "function")) {
              typeof l != "function" && l !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)), t.addEventListener(n, u, a);
              break t;
            }
            nt = !0, e in t ? t[e] = u : u === !0 ? t.setAttribute(e, "") : En(t, e, u);
          }
        return;
    }
    nt = !0;
  }
  function wt(t, l, e) {
    switch (l) {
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
        k("error", t), k("load", t);
        var u = !1, a = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  u = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, l));
                default:
                  yt(t, l, n, i, e, null);
              }
          }
        a && yt(t, l, "srcSet", e.srcSet, e, null), u && yt(t, l, "src", e.src, e, null);
        return;
      case "input":
        k("invalid", t);
        var f = n = i = a = null, c = null, y = null;
        for (u in e)
          if (e.hasOwnProperty(u)) {
            var b = e[u];
            if (b != null)
              switch (u) {
                case "name":
                  a = b;
                  break;
                case "type":
                  i = b;
                  break;
                case "checked":
                  c = b;
                  break;
                case "defaultChecked":
                  y = b;
                  break;
                case "value":
                  n = b;
                  break;
                case "defaultValue":
                  f = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null)
                    throw Error(r(137, l));
                  break;
                default:
                  yt(t, l, u, b, e, null);
              }
          }
        es(
          t,
          n,
          f,
          c,
          y,
          i,
          a,
          !1
        );
        return;
      case "select":
        k("invalid", t), u = i = n = null;
        for (a in e)
          if (e.hasOwnProperty(a) && (f = e[a], f != null))
            switch (a) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                u = f;
              default:
                yt(t, l, a, f, e, null);
            }
        l = n, e = i, t.multiple = !!u, l != null ? Nu(t, !!u, l, !1) : e != null && Nu(t, !!u, e, !0);
        return;
      case "textarea":
        k("invalid", t), n = a = u = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (f = e[i], f != null))
            switch (i) {
              case "value":
                u = f;
                break;
              case "defaultValue":
                a = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(r(91));
                break;
              default:
                yt(t, l, i, f, e, null);
            }
        as(t, u, a, n);
        return;
      case "option":
        for (c in e)
          if (e.hasOwnProperty(c) && (u = e[c], u != null))
            switch (c) {
              case "selected":
                t.selected = u && typeof u != "function" && typeof u != "symbol";
                break;
              default:
                yt(t, l, c, u, e, null);
            }
        return;
      case "dialog":
        k("beforetoggle", t), k("toggle", t), k("cancel", t), k("close", t);
        break;
      case "iframe":
      case "object":
        k("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < ka.length; u++)
          k(ka[u], t);
        break;
      case "image":
        k("error", t), k("load", t);
        break;
      case "details":
        k("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        k("error", t), k("load", t);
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
        for (y in e)
          if (e.hasOwnProperty(y) && (u = e[y], u != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, l));
              default:
                yt(t, l, y, u, e, null);
            }
        return;
      default:
        if (ef(l)) {
          for (b in e)
            e.hasOwnProperty(b) && (u = e[b], u !== void 0 && lo(
              t,
              l,
              b,
              u,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (u = e[f], u != null && yt(t, l, f, u, e, null));
  }
  var gy = {};
  function Sy(t, l, e, u) {
    switch (l) {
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
        var a = null, n = null, i = null, f = null, c = null, y = null, b = null;
        for (S in e) {
          var _ = e[S];
          if (e.hasOwnProperty(S) && _ != null)
            switch (S) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                c = _;
              default:
                u.hasOwnProperty(S) || yt(t, l, S, null, u, _);
            }
        }
        for (var v in u) {
          var S = u[v];
          if (_ = e[v], u.hasOwnProperty(v) && (S != null || _ != null))
            switch (v) {
              case "type":
                S !== _ && (nt = !0), n = S;
                break;
              case "name":
                S !== _ && (nt = !0), a = S;
                break;
              case "checked":
                S !== _ && (nt = !0), y = S;
                break;
              case "defaultChecked":
                S !== _ && (nt = !0), b = S;
                break;
              case "value":
                S !== _ && (nt = !0), i = S;
                break;
              case "defaultValue":
                S !== _ && (nt = !0), f = S;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(r(137, l));
                break;
              default:
                S !== _ && yt(
                  t,
                  l,
                  v,
                  S,
                  u,
                  _
                );
            }
        }
        tf(
          t,
          i,
          f,
          c,
          y,
          b,
          n,
          a
        );
        return;
      case "select":
        S = i = f = v = null;
        for (n in e)
          if (c = e[n], e.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                S = c;
              default:
                u.hasOwnProperty(n) || yt(
                  t,
                  l,
                  n,
                  null,
                  u,
                  c
                );
            }
        for (a in u)
          if (n = u[a], c = e[a], u.hasOwnProperty(a) && (n != null || c != null))
            switch (a) {
              case "value":
                n !== c && (nt = !0), v = n;
                break;
              case "defaultValue":
                n !== c && (nt = !0), f = n;
                break;
              case "multiple":
                n !== c && (nt = !0), i = n;
              default:
                n !== c && yt(
                  t,
                  l,
                  a,
                  n,
                  u,
                  c
                );
            }
        l = f, e = i, u = S, v != null ? Nu(t, !!e, v, !1) : !!u != !!e && (l != null ? Nu(t, !!e, l, !0) : Nu(t, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        S = v = null;
        for (f in e)
          if (a = e[f], e.hasOwnProperty(f) && a != null && !u.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                yt(t, l, f, null, u, a);
            }
        for (i in u)
          if (a = u[i], n = e[i], u.hasOwnProperty(i) && (a != null || n != null))
            switch (i) {
              case "value":
                a !== n && (nt = !0), v = a;
                break;
              case "defaultValue":
                a !== n && (nt = !0), S = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(r(91));
                break;
              default:
                a !== n && yt(t, l, i, a, u, n);
            }
        us(t, v, S);
        return;
      case "option":
        for (var A in e)
          if (v = e[A], e.hasOwnProperty(A) && v != null && !u.hasOwnProperty(A))
            switch (A) {
              case "selected":
                t.selected = !1;
                break;
              default:
                yt(
                  t,
                  l,
                  A,
                  null,
                  u,
                  v
                );
            }
        for (c in u)
          if (v = u[c], S = e[c], u.hasOwnProperty(c) && v !== S && (v != null || S != null))
            switch (c) {
              case "selected":
                v !== S && (nt = !0), t.selected = v && typeof v != "function" && typeof v != "symbol";
                break;
              default:
                yt(
                  t,
                  l,
                  c,
                  v,
                  u,
                  S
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
        for (var C in e)
          v = e[C], e.hasOwnProperty(C) && v != null && !u.hasOwnProperty(C) && yt(t, l, C, null, u, v);
        for (y in u)
          if (v = u[y], S = e[y], u.hasOwnProperty(y) && v !== S && (v != null || S != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(r(137, l));
                break;
              default:
                yt(
                  t,
                  l,
                  y,
                  v,
                  u,
                  S
                );
            }
        return;
      default:
        if (ef(l)) {
          for (var w in e)
            v = e[w], e.hasOwnProperty(w) && v !== void 0 && !u.hasOwnProperty(w) && lo(
              t,
              l,
              w,
              void 0,
              u,
              v
            );
          for (b in u)
            v = u[b], S = e[b], !u.hasOwnProperty(b) || v === S || v === void 0 && S === void 0 || lo(
              t,
              l,
              b,
              v,
              u,
              S
            );
          return;
        }
    }
    for (var m in e)
      v = e[m], e.hasOwnProperty(m) && v != null && !u.hasOwnProperty(m) && yt(t, l, m, null, u, v);
    for (_ in u)
      v = u[_], S = e[_], !u.hasOwnProperty(_) || v === S || v == null && S == null || yt(t, l, _, v, u, S);
  }
  function dd(t) {
    switch (t) {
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
  function by() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, l = 0, e = performance.getEntriesByType("resource"), u = 0; u < e.length; u++) {
        var a = e[u], n = a.transferSize, i = a.initiatorType, f = a.duration;
        if (n && f && dd(i)) {
          for (i = 0, f = a.responseEnd, u += 1; u < e.length; u++) {
            var c = e[u], y = c.startTime;
            if (y > f) break;
            var b = c.transferSize, _ = c.initiatorType;
            b && dd(_) && (c = c.responseEnd, i += b * (c < f ? 1 : (f - y) / (c - y)));
          }
          if (--u, l += 8 * (n + i) / (a.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var eo = null, uo = null;
  function Pa(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function vd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function md(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function yd(t, l, e, u) {
    return e = Pa(
      e
    ).createElement(t), e[Qt] = u, e[el] = l, wt(e, t, l), Bt(e), e;
  }
  function ao(t, l) {
    return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null;
  }
  var no = null;
  function Ey() {
    var t = window.event;
    return t && t.type === "popstate" ? t === no ? !1 : (no = t, !0) : (no = null, !1);
  }
  var io = typeof setTimeout == "function" ? setTimeout : void 0, Ty = typeof clearTimeout == "function" ? clearTimeout : void 0, hd = typeof Promise == "function" ? Promise : void 0, gd = typeof requestAnimationFrame == "function" ? requestAnimationFrame : io, _y = typeof queueMicrotask == "function" ? queueMicrotask : typeof hd < "u" ? function(t) {
    return hd.resolve(null).then(t).catch(zy);
  } : io;
  function zy(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Ve(t) {
    return t === "head";
  }
  function Sd(t, l) {
    var e = l, u = 0;
    do {
      var a = e.nextSibling;
      if (t.removeChild(e), a && a.nodeType === 8)
        if (e = a.data, e === "/$" || e === "/&") {
          if (u === 0) {
            t.removeChild(a), ra(l);
            return;
          }
          u--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          u++;
        else if (e === "html")
          yo(
            t.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = t.ownerDocument.head, yo(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[ga] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && yo(t.ownerDocument.body);
      e = a;
    } while (e);
    ra(l);
  }
  function bd(t, l) {
    var e = t;
    t = 0;
    do {
      var u = e.nextSibling;
      if (e.nodeType === 1 ? l ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (l ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), u && u.nodeType === 8)
        if (e = u.data, e === "/$") {
          if (t === 0) break;
          t--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
      e = u;
    } while (e);
  }
  function Ed(t, l, e) {
    if (l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l, t.style.viewTransitionName = l, e != null && (t.style.viewTransitionClass = e), e = getComputedStyle(t), e.display === "inline") {
      if (l = t.getClientRects(), l.length === 1) var u = 1;
      else
        for (var a = u = 0; a < l.length; a++) {
          var n = l[a];
          0 < n.width && 0 < n.height && u++;
        }
      u === 1 && (t = t.style, t.display = l.length === 1 ? "inline-block" : "block", t.marginTop = "-" + e.paddingTop, t.marginBottom = "-" + e.paddingBottom);
    }
  }
  function Td(t, l) {
    t = t.style, l = l.style;
    var e = l != null ? l.hasOwnProperty("viewTransitionName") ? l.viewTransitionName : l.hasOwnProperty("view-transition-name") ? l["view-transition-name"] : null : null;
    t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = l != null ? l.hasOwnProperty("viewTransitionClass") ? l.viewTransitionClass : l.hasOwnProperty("view-transition-class") ? l["view-transition-class"] : null : null, t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), t.display === "inline-block" && (l == null ? t.display = t.margin = "" : (e = l.display, t.display = e == null || typeof e == "boolean" ? "" : e, e = l.margin, e != null ? t.margin = e : (e = l.hasOwnProperty("marginTop") ? l.marginTop : l["margin-top"], t.marginTop = e == null || typeof e == "boolean" ? "" : e, l = l.hasOwnProperty("marginBottom") ? l.marginBottom : l["margin-bottom"], t.marginBottom = l == null || typeof l == "boolean" ? "" : l)));
  }
  function Oy(t, l, e) {
    return e = e.ownerDocument.defaultView, {
      rect: t,
      abs: l.position === "absolute" || l.position === "fixed",
      clip: l.clipPath !== "none" || l.overflow !== "visible" || l.filter !== "none" || l.mask !== "none" || l.mask !== "none" || l.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth
    };
  }
  function fo(t) {
    var l = t.getBoundingClientRect(), e = getComputedStyle(t);
    return Oy(l, e, t);
  }
  function Ay(t) {
    return t.documentElement.clientHeight;
  }
  function py(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Ny(t, l, e, u, a, n, i, f, c) {
    var y = l.nodeType === 9 ? l : l.ownerDocument;
    try {
      var b = y.startViewTransition({
        update: function() {
          var v = y.defaultView, S = v.navigation && v.navigation.transition, A = y.fonts.status;
          u();
          var C = [];
          if (A === "loaded" && (Ay(y), y.fonts.status === "loading" && C.push(y.fonts.ready)), A = C.length, t !== null)
            for (var w = t.suspenseyImages, m = 0, s = 0; s < w.length; s++) {
              var h = w[s];
              if (!h.complete) {
                var T = h.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < v.innerHeight && T.left < v.innerWidth) {
                  if (m += Vd(h), m > Ri) {
                    C.length = A;
                    break;
                  }
                  h = new Promise(
                    py.bind(h)
                  ), C.push(h);
                }
              }
            }
          if (0 < C.length)
            return v = Promise.race([
              Promise.all(C),
              new Promise(function(M) {
                return setTimeout(M, 500);
              })
            ]).then(a, a), (S ? Promise.allSettled([S.finished, v]) : v).then(n, n);
          if (a(), S)
            return S.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      y.__reactViewTransition = b;
      var _ = [];
      return b.ready.then(
        function() {
          for (var v = y.documentElement.getAnimations({
            subtree: !0
          }), S = 0; S < v.length; S++) {
            var A = v[S], C = A.effect, w = C.pseudoElement;
            if (w != null && w.startsWith("::view-transition")) {
              _.push(A), A = C.getKeyframes();
              for (var m = w = void 0, s = !0, h = 0; h < A.length; h++) {
                var T = A[h], M = T.width;
                if (w === void 0) w = M;
                else if (w !== M) {
                  s = !1;
                  break;
                }
                if (M = T.height, m === void 0) m = M;
                else if (m !== M) {
                  s = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              s && w !== void 0 && m !== void 0 && (C.setKeyframes(A), s = getComputedStyle(
                C.target,
                C.pseudoElement
              ), s.width !== w || s.height !== m) && (s = A[0], s.width = w, s.height = m, s = A[A.length - 1], s.width = w, s.height = m, C.setKeyframes(A));
            }
          }
          i();
        },
        function(v) {
          y.__reactViewTransition === b && (y.__reactViewTransition = null);
          try {
            if (typeof v == "object" && v !== null)
              switch (v.name) {
                case "InvalidStateError":
                  (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null);
              }
            v !== null && c(v);
          } finally {
            u(), a(), i();
          }
        }
      ), b.finished.finally(function() {
        for (var v = 0; v < _.length; v++)
          _[v].cancel();
        y.__reactViewTransition === b && (y.__reactViewTransition = null), f();
      }), b;
    } catch {
      return u(), a(), i(), null;
    }
  }
  function bu(t, l) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + l + ")";
  }
  bu.prototype.animate = function(t, l) {
    return l = typeof l == "number" ? { duration: l } : J({}, l), l.pseudoElement = this._selector, this._scope.animate(t, l);
  }, bu.prototype.getAnimations = function() {
    for (var t = this._scope, l = this._selector, e = t.getAnimations({ subtree: !0 }), u = [], a = 0; a < e.length; a++) {
      var n = e[a].effect;
      n !== null && n.target === t && n.pseudoElement === l && u.push(e[a]);
    }
    return u;
  }, bu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function _d(t) {
    return {
      name: t,
      group: new bu("group", t),
      imagePair: new bu("image-pair", t),
      old: new bu("old", t),
      new: new bu("new", t)
    };
  }
  function Tl(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Tl.prototype.addEventListener = function(t, l, e) {
    var u = null, a = null;
    if (!(e != null && typeof e != "boolean" && (u = e.signal || null, u !== null && u.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Od(n, t, l, e) === -1) {
        var i = this, f = l;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(c) {
          i.removeEventListener(
            t,
            l,
            e
          ), typeof l == "function" ? l.call(this, c) : l.handleEvent(c);
        }), u !== null && (a = i.removeEventListener.bind(
          i,
          t,
          l,
          e
        ), u.addEventListener("abort", a, { once: !0 }), a = u.removeEventListener.bind(u, "abort", a)), u = na(e), n.push({
          type: t,
          listener: l,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: a
        }), g(
          this._fragmentFiber.child,
          !1,
          Dy,
          t,
          f,
          u
        );
      }
      this._eventListeners = n;
    }
  };
  function Dy(t, l, e, u) {
    return dt(t).addEventListener(
      l,
      e,
      u
    ), !1;
  }
  Tl.prototype.removeEventListener = function(t, l, e) {
    var u = this._eventListeners;
    if (u !== null && (l = Od(
      u,
      t,
      l,
      e
    ), l !== -1)) {
      var a = u[l];
      e = a.attachedListener;
      var n = a.cleanup;
      a = na(a.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        My,
        t,
        e,
        a
      ), u.splice(l, 1), n !== null && n();
    }
  };
  function My(t, l, e, u) {
    return dt(t).removeEventListener(
      l,
      e,
      u
    ), !1;
  }
  function na(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function zd(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Od(t, l, e, u) {
    if (t.length === 0) return -1;
    u = zd(u);
    for (var a = 0; a < t.length; a++) {
      var n = t[a];
      if (n.type === l && n.listener === e && zd(n.optionsOrUseCapture) === u)
        return a;
    }
    return -1;
  }
  Tl.prototype.dispatchEvent = function(t) {
    var l = p(
      this._fragmentFiber
    );
    if (l === null) return !0;
    l = dt(l);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !t.bubbles) {
      var u = l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
      if (e)
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          u.addEventListener(
            n.type,
            n.attachedListener,
            na(n.optionsOrUseCapture)
          );
        }
      if (l.appendChild(u), t = u.dispatchEvent(t), e)
        for (a = 0; a < e.length; a++)
          n = e[a], u.removeEventListener(
            n.type,
            n.attachedListener,
            na(n.optionsOrUseCapture)
          );
      return l.removeChild(u), t;
    }
    return l.dispatchEvent(t);
  }, Tl.prototype.focus = function(t) {
    g(
      this._fragmentFiber.child,
      !0,
      Ad,
      t,
      void 0,
      void 0
    );
  };
  function Ad(t, l) {
    return t.tag === 6 ? !1 : (t = dt(t), Qy(t, l));
  }
  Tl.prototype.focusLast = function(t) {
    var l = [];
    g(
      this._fragmentFiber.child,
      !0,
      co,
      l,
      void 0,
      void 0
    );
    for (var e = l.length - 1; 0 <= e && !Ad(l[e], t); e--) ;
  };
  function co(t, l) {
    return l.push(t), !1;
  }
  Tl.prototype.blur = function() {
    var t = p(
      this._fragmentFiber
    );
    t !== null && (t = dt(t), t = Pa(t).activeElement, t !== null && g(
      this._fragmentFiber.child,
      !1,
      Cy,
      t,
      void 0,
      void 0
    ));
  };
  function Cy(t, l) {
    return t.tag === 6 ? !1 : (t = dt(t), t === l || t.contains(l) ? (l.blur(), !0) : !1);
  }
  Tl.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), g(
      this._fragmentFiber.child,
      !1,
      Ry,
      t,
      void 0,
      void 0
    );
  };
  function Ry(t, l) {
    return t.tag === 6 || (t = dt(t), l.observe(t)), !1;
  }
  Tl.prototype.unobserveUsing = function(t) {
    var l = this._observers;
    if (l !== null && l.has(t)) {
      l.delete(t), g(
        this._fragmentFiber.child,
        !1,
        Uy,
        t,
        void 0,
        void 0
      );
      for (var e = l = 0; e < jl.length; e++) {
        var u = jl[e];
        u.fragmentInstance === this && u.observer === t ? t.unobserve(u.instance) : jl[l++] = u;
      }
      jl.length = l;
    }
  };
  function Uy(t, l) {
    return t.tag === 6 || (t = dt(t), l.unobserve(t)), !1;
  }
  var jl = [], oo = !1;
  function xy(t, l, e) {
    jl.push({
      fragmentInstance: t,
      observer: l,
      instance: e
    }), oo || (oo = !0, Vy(function() {
      oo = !1;
      var u = jl;
      jl = [];
      for (var a = 0; a < u.length; a++) {
        var n = u[a];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Tl.prototype.getClientRects = function() {
    var t = [];
    return g(
      this._fragmentFiber.child,
      !1,
      Hy,
      t,
      void 0,
      void 0
    ), t;
  };
  function Hy(t, l) {
    if (t.tag === 6) {
      t = t.stateNode;
      var e = t.ownerDocument.createRange();
      e.selectNodeContents(t), l.push.apply(l, e.getClientRects());
    } else
      t = dt(t), l.push.apply(l, t.getClientRects());
    return !1;
  }
  Tl.prototype.getRootNode = function(t) {
    var l = p(
      this._fragmentFiber
    );
    return l === null ? this : dt(l).getRootNode(t);
  }, Tl.prototype.compareDocumentPosition = function(t) {
    var l = p(
      this._fragmentFiber
    );
    if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    g(
      this._fragmentFiber.child,
      !1,
      co,
      e,
      void 0,
      void 0
    );
    var u = dt(l);
    if (e.length === 0) {
      if (e = u, U(this._fragmentFiber)) {
        t: {
          for (l = this._fragmentFiber.return; l !== null; ) {
            if (l.tag === 4) {
              l = l.stateNode.containerInfo;
              break t;
            }
            if (l.tag === 3 || l.tag === 5 || l.tag === 27)
              break;
            l = l.return;
          }
          l = null;
        }
        l != null && (e = l);
      }
      l = this._fragmentFiber;
      var a = u = e.compareDocumentPosition(t);
      return e === t ? a = Node.DOCUMENT_POSITION_CONTAINS : u & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = tt(l)[1], e === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (t = dt(e).compareDocumentPosition(
        t
      ), a = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    l = dt(e[0]), a = dt(e[e.length - 1]);
    var n = U(this._fragmentFiber) ? l.parentElement : u;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    u = n.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = l.compareDocumentPosition(t), f = a.compareDocumentPosition(t), c = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = u && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, l = u && l === t || n && a === t || c || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !u && l === t || !n && a === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, l & Node.DOCUMENT_POSITION_DISCONNECTED || l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || qy(
      l,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      t
    ) ? l : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function qy(t, l, e, u, a) {
    var n = Ie(a);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        t: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === l || n.alternate === l)) {
              e = !0;
              break t;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = a.ownerDocument, a === n || a === n.documentElement || a === n.body;
      t: {
        for (n = l, l = p(l); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== l && n.alternate !== l)) {
            n = !0;
            break t;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((l = !!n) && !(l = n === e) && (l = Ft(
      e,
      n,
      ol
    ), l === null ? l = !1 : (g(
      l,
      !0,
      xt,
      n,
      e
    ), n = cl, cl = null, l = n !== null)), l) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((l = !!n) && !(l = n === u) && (l = Ft(
      u,
      n,
      ol
    ), l === null ? l = !1 : (g(
      l,
      !0,
      $t,
      n,
      u
    ), n = cl, _t = cl = null, l = n !== null)), l) : !1;
  }
  function pd(t, l) {
    var e = t.ownerDocument.createRange();
    e.selectNodeContents(t), t = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      l ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Tl.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var l = [];
    g(
      this._fragmentFiber.child,
      !1,
      co,
      l,
      void 0,
      void 0
    );
    var e = t !== !1;
    if (l.length === 0) {
      var u = tt(
        this._fragmentFiber
      );
      if (u = e ? u[1] || u[0] || p(this._fragmentFiber) : u[0] || u[1], u === null) return;
      if (u.tag === 6) {
        t = dt(u), pd(t, e);
        return;
      }
      if (u = dt(u), u.nodeType !== 9) {
        if (u.nodeType === 11) {
          e = "host" in u ? u.host : null, e !== null && e.scrollIntoView(t);
          return;
        }
        u.scrollIntoView(t);
      }
    }
    for (u = e ? l.length - 1 : 0; u !== (e ? -1 : l.length); ) {
      var a = l[u];
      a.tag === 6 ? (a = dt(a), pd(a, e)) : dt(a).scrollIntoView(t), u += e ? -1 : 1;
    }
  };
  function By(t, l) {
    return t = dt(t), Nd(t, l), !1;
  }
  function Nd(t, l) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(l);
  }
  function Dd(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var a = e[u];
        t.addEventListener(
          a.type,
          a.attachedListener,
          na(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, f = 0; f < jl.length; f++) {
        var c = jl[f];
        (c.fragmentInstance !== l || c.observer !== n || c.instance !== t) && (jl[i++] = c);
      }
      jl.length = i, n.observe(t);
    }), Nd(t, l));
  }
  function Yy(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var a = e[u];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          na(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? xy(
        l,
        n,
        t
      ) : n.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(l));
  }
  function so(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var e = l;
      switch (l = l.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          so(e), bn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function Gy(t, l, e, u) {
    for (; t.nodeType === 1; ) {
      var a = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!u && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (u) {
        if (!t[ga])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (n = t.getAttribute("rel"), n === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (n !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (n = t.getAttribute("src"), (n !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && n && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var n = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === n)
          return t;
      } else return t;
      if (t = Rl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function jy(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Rl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Md(t, l) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Rl(t.nextSibling), t === null)) return null;
    return t;
  }
  function ro(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function vo(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Xy(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading")
      l();
    else {
      var u = function() {
        l(), e.removeEventListener("DOMContentLoaded", u);
      };
      e.addEventListener("DOMContentLoaded", u), t._reactRetry = u;
    }
  }
  function Rl(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (l = t.data, l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&" || l === "F!" || l === "F")
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var mo = null;
  function Cd(t) {
    t = t.nextSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0)
            return Rl(t.nextSibling);
          l--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Rd(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else e !== "/$" && e !== "/&" || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Qy(t, l) {
    function e() {
      u = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var u = !1;
    try {
      t.ownerDocument.addEventListener("focus", e, !0), (t.focus || HTMLElement.prototype.focus).call(t, l);
    } finally {
      t.ownerDocument.removeEventListener("focus", e, !0);
    }
    return u;
  }
  function Vy(t) {
    gd(function() {
      gd(function(l) {
        return t(l);
      });
    });
  }
  function Ud(t, l, e) {
    switch (l = Pa(e), t) {
      case "html":
        if (t = l.documentElement, !t) throw Error(r(452));
        return t;
      case "head":
        if (t = l.head, !t) throw Error(r(453));
        return t;
      case "body":
        if (t = l.body, !t) throw Error(r(454));
        return t;
      default:
        throw Error(r(451));
    }
  }
  function xd(t, l, e) {
    for (var u in e) {
      var a = e[u];
      e.hasOwnProperty(u) && a != null && yt(t, l, u, null, gy, a);
    }
    e.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Ll && (t.onclick = null), bn(t);
  }
  function yo(t) {
    for (var l = t.attributes; l.length; )
      t.removeAttributeNode(l[0]);
    bn(t);
  }
  var Ul = /* @__PURE__ */ new Map(), Hd = /* @__PURE__ */ new Set();
  function tn(t) {
    if (typeof t.getRootNode == "function") {
      var l = t.getRootNode();
      if (l.nodeType === 9 || l.nodeType === 11) return l;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var he = V.d;
  V.d = {
    f: Ly,
    r: Zy,
    D: Ky,
    C: wy,
    L: Jy,
    m: $y,
    X: Wy,
    S: Fy,
    M: ky
  };
  function Ly() {
    var t = he.f(), l = _i();
    return t || l;
  }
  function Zy(t) {
    var l = Ou(t);
    l !== null && l.tag === 5 && l.type === "form" ? Br(l) : he.r(t);
  }
  var ia = typeof document > "u" ? null : document;
  function qd(t, l, e) {
    var u = ia;
    if (u && typeof l == "string" && l) {
      var a = Ol(l);
      a = 'link[rel="' + t + '"][href="' + a + '"]', typeof e == "string" && (a += '[crossorigin="' + e + '"]'), Hd.has(a) || (Hd.add(a), t = { rel: t, crossOrigin: e, href: l }, u.querySelector(a) === null && (l = u.createElement("link"), wt(l, "link", t), Bt(l), u.head.appendChild(l)));
    }
  }
  function Ky(t) {
    he.D(t), qd("dns-prefetch", t, null);
  }
  function wy(t, l) {
    he.C(t, l), qd("preconnect", t, l);
  }
  function Jy(t, l, e) {
    he.L(t, l, e);
    var u = ia;
    if (u && t && l) {
      var a = 'link[rel="preload"][as="' + Ol(l) + '"]';
      l === "image" && e && e.imageSrcSet ? (a += '[imagesrcset="' + Ol(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (a += '[imagesizes="' + Ol(
        e.imageSizes
      ) + '"]')) : a += '[href="' + Ol(t) + '"]';
      var n = a;
      switch (l) {
        case "style":
          n = fa(t);
          break;
        case "script":
          n = ca(t);
      }
      if (!(Ul.has(n) || (t = J(
        {
          rel: "preload",
          href: l === "image" && e && e.imageSrcSet ? void 0 : t,
          as: l
        },
        e
      ), Ul.set(n, t), u.querySelector(a) !== null || l === "style" && u.querySelector(ln(n)) || l === "script" && u.querySelector(en(n))))) {
        var i = u.createElement("link");
        wt(i, "link", t), l === "style" && (i[Sn] = !0, i.onload = i.onerror = function() {
          $o(i);
        }), Bt(i), u.head.appendChild(i);
      }
    }
  }
  function $y(t, l) {
    he.m(t, l);
    var e = ia;
    if (e && t) {
      var u = l && typeof l.as == "string" ? l.as : "script", a = 'link[rel="modulepreload"][as="' + Ol(u) + '"][href="' + Ol(t) + '"]', n = a;
      switch (u) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ca(t);
      }
      if (!Ul.has(n) && (t = J({ rel: "modulepreload", href: t }, l), Ul.set(n, t), e.querySelector(a) === null)) {
        switch (u) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(en(n)))
              return;
        }
        u = e.createElement("link"), wt(u, "link", t), Bt(u), e.head.appendChild(u);
      }
    }
  }
  function Fy(t, l, e) {
    he.S(t, l, e);
    var u = ia;
    if (u && t) {
      var a = Au(u).hoistableStyles, n = fa(t);
      l = l || "default";
      var i = a.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = u.querySelector(
          ln(n)
        ))
          f.loading = 5;
        else {
          t = J(
            { rel: "stylesheet", href: t, "data-precedence": l },
            e
          ), (e = Ul.get(n)) && ho(t, e);
          var c = i = u.createElement("link");
          Bt(c), wt(c, "link", t), c._p = new Promise(function(y, b) {
            c.onload = y, c.onerror = b;
          }), c.addEventListener("load", function() {
            f.loading |= 1;
          }), c.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Mi(i, l, u);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, a.set(n, i);
      }
    }
  }
  function Wy(t, l) {
    he.X(t, l);
    var e = ia;
    if (e && t) {
      var u = Au(e).hoistableScripts, a = ca(t), n = u.get(a);
      n || (n = e.querySelector(en(a)), n || (t = J({ src: t, async: !0 }, l), (l = Ul.get(a)) && go(t, l), n = e.createElement("script"), Bt(n), wt(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(a, n));
    }
  }
  function ky(t, l) {
    he.M(t, l);
    var e = ia;
    if (e && t) {
      var u = Au(e).hoistableScripts, a = ca(t), n = u.get(a);
      n || (n = e.querySelector(en(a)), n || (t = J({ src: t, async: !0, type: "module" }, l), (l = Ul.get(a)) && go(t, l), n = e.createElement("script"), Bt(n), wt(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(a, n));
    }
  }
  function Bd(t, l, e, u) {
    var a = (a = be.current) ? tn(a) : null;
    if (!a) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = fa(e.href), l = Au(
          a
        ).hoistableStyles, u = l.get(e), u || (u = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, u)), u) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          t = fa(e.href);
          var n = Au(
            a
          ).hoistableStyles, i = n.get(t);
          if (i || (a = a.ownerDocument || a, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(t, i), (n = a.querySelector(
            ln(t)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Ul.get(t), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Ul.set(t, n)), Iy(
            a,
            t,
            n,
            i.state
          ))), l && u === null)
            throw Error(r(528, ""));
          return i;
        }
        if (l && u !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return l = e.async, e = e.src, typeof e == "string" && l && typeof l != "function" && typeof l != "symbol" ? (e = ca(e), l = Au(
          a
        ).hoistableScripts, u = l.get(e), u || (u = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, u)), u) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, t));
    }
  }
  function fa(t) {
    return 'href="' + Ol(t) + '"';
  }
  function ln(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Yd(t) {
    return J({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Iy(t, l, e, u) {
    if (l = t.querySelector(
      'link[rel="preload"][as="style"][' + l + "]"
    )) {
      if (l[Sn] !== !0) {
        u.loading = 1;
        return;
      }
    } else
      l = t.createElement("link"), l[Sn] = !0, l.onload = l.onerror = $o.bind(null, l), wt(l, "link", e), Bt(l), t.head.appendChild(l);
    u.preload = l, l.addEventListener("load", function() {
      return u.loading |= 1;
    }), l.addEventListener("error", function() {
      return u.loading |= 2;
    });
  }
  function ca(t) {
    return '[src="' + Ol(t) + '"]';
  }
  function en(t) {
    return "script[async]" + t;
  }
  function Gd(t, l, e) {
    if (l.count++, l.instance === null)
      switch (l.type) {
        case "style":
          var u = t.querySelector(
            'style[data-href~="' + Ol(e.href) + '"]'
          );
          if (u)
            return l.instance = u, Bt(u), u;
          var a = J({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return u = (t.ownerDocument || t).createElement(
            "style"
          ), Bt(u), wt(u, "style", a), Mi(u, e.precedence, t), l.instance = u;
        case "stylesheet":
          a = fa(e.href);
          var n = t.querySelector(
            ln(a)
          );
          if (n)
            return l.state.loading |= 4, l.instance = n, Bt(n), n;
          u = Yd(e), (a = Ul.get(a)) && ho(u, a), n = (t.ownerDocument || t).createElement("link"), Bt(n);
          var i = n;
          return i._p = new Promise(function(f, c) {
            i.onload = f, i.onerror = c;
          }), wt(n, "link", u), l.state.loading |= 4, Mi(n, e.precedence, t), l.instance = n;
        case "script":
          return n = ca(e.src), (a = t.querySelector(
            en(n)
          )) ? (l.instance = a, Bt(a), a) : (u = e, (a = Ul.get(n)) && (u = J({}, e), go(u, a)), t = t.ownerDocument || t, a = t.createElement("script"), Bt(a), wt(a, "link", u), t.head.appendChild(a), l.instance = a);
        case "void":
          return null;
        default:
          throw Error(r(443, l.type));
      }
    else
      l.type === "stylesheet" && (l.state.loading & 4) === 0 && (u = l.instance, l.state.loading |= 4, Mi(u, e.precedence, t));
    return l.instance;
  }
  function Mi(t, l, e) {
    for (var u = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = u.length ? u[u.length - 1] : null, n = a, i = 0; i < u.length; i++) {
      var f = u[i];
      if (f.dataset.precedence === l) n = f;
      else if (n !== a) break;
    }
    n ? n.parentNode.insertBefore(t, n.nextSibling) : (l = e.nodeType === 9 ? e.head : e, l.insertBefore(t, l.firstChild));
  }
  function ho(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.title == null && (t.title = l.title);
  }
  function go(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.integrity == null && (t.integrity = l.integrity);
  }
  var Ci = null;
  function jd(t, l, e) {
    if (Ci === null) {
      var u = /* @__PURE__ */ new Map(), a = Ci = /* @__PURE__ */ new Map();
      a.set(e, u);
    } else
      a = Ci, u = a.get(e), u || (u = /* @__PURE__ */ new Map(), a.set(e, u));
    if (u.has(t)) return u;
    for (u.set(t, null), e = e.getElementsByTagName(t), a = 0; a < e.length; a++) {
      var n = e[a];
      if (!(n[ga] || n[Qt] || t === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(l) || "";
        i = t + i;
        var f = u.get(i);
        f ? f.push(n) : u.set(i, [n]);
      }
    }
    return u;
  }
  function So(t, l, e) {
    t = t.ownerDocument || t, t.head.insertBefore(
      e,
      l === "title" ? t.querySelector("head > title") : null
    );
  }
  function Py(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
          break;
        return !0;
      case "link":
        if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
          break;
        switch (l.rel) {
          case "stylesheet":
            return t = l.disabled, typeof l.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
          return !0;
    }
    return !1;
  }
  function Xd(t, l) {
    return t === "img" && l.src != null && l.src !== "" && l.onLoad == null && l.loading !== "lazy";
  }
  function Qd(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Vd(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ld(t, l) {
    typeof l.decode == "function" && (t.imgCount++, l.complete || (t.imgBytes += Vd(l), t.suspenseyImages.push(l)), t = eh.bind(t), l.decode().then(t, t));
  }
  function th(t, l, e, u) {
    if (e.type === "stylesheet" && (typeof u.media != "string" || matchMedia(u.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var a = fa(u.href), n = l.querySelector(
          ln(a)
        );
        if (n) {
          l = n._p, l !== null && typeof l == "object" && typeof l.then == "function" && (t.count++, t = un.bind(t), l.then(t, t)), e.state.loading |= 4, e.instance = n, Bt(n);
          return;
        }
        n = l.ownerDocument || l, u = Yd(u), (a = Ul.get(a)) && ho(u, a), n = n.createElement("link"), Bt(n);
        var i = n;
        i._p = new Promise(function(f, c) {
          i.onload = f, i.onerror = c;
        }), wt(n, "link", u), e.instance = n;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(e, l), (l = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++, e = un.bind(t), l.addEventListener("load", e), l.addEventListener("error", e));
    }
  }
  var Ri = 0;
  function lh(t, l) {
    return t.stylesheets && t.count === 0 && xi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(e) {
      var u = setTimeout(function() {
        if (t.stylesheets && xi(t, t.stylesheets), t.unsuspend) {
          var n = t.unsuspend;
          t.unsuspend = null, n();
        }
      }, 6e4 + l);
      0 < t.imgBytes && Ri === 0 && (Ri = 62500 * by());
      var a = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && xi(t, t.stylesheets), t.unsuspend)) {
            var n = t.unsuspend;
            t.unsuspend = null, n();
          }
        },
        (t.imgBytes > Ri ? 50 : 800) + l
      );
      return t.unsuspend = e, function() {
        t.unsuspend = null, clearTimeout(u), clearTimeout(a);
      };
    } : null;
  }
  function Zd(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) xi(t, t.stylesheets);
      else if (t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }
  }
  function un() {
    this.count--, Zd(this);
  }
  function eh() {
    this.imgCount--, Zd(this);
  }
  var Ui = null;
  function xi(t, l) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ui = /* @__PURE__ */ new Map(), l.forEach(uh, t), Ui = null, un.call(t));
  }
  function uh(t, l) {
    if (!(l.state.loading & 4)) {
      var e = Ui.get(t);
      if (e) var u = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Ui.set(t, e);
        for (var a = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < a.length; n++) {
          var i = a[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), u = i);
        }
        u && e.set(null, u);
      }
      a = l.instance, i = a.getAttribute("data-precedence"), n = e.get(i) || u, n === u && e.set(null, a), e.set(i, a), this.count++, u = un.bind(this), a.addEventListener("load", u), a.addEventListener("error", u), n ? n.parentNode.insertBefore(a, n.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(a, t.firstChild)), l.state.loading |= 4;
    }
  }
  var oa = {
    $$typeof: qt,
    Provider: null,
    Consumer: null,
    _currentValue: le,
    _currentValue2: le,
    _threadCount: 0
  };
  function ah(t, l, e, u, a, n, i, f, c) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wi(0), this.hiddenUpdates = Wi(null), this.identifierPrefix = u, this.onUncaughtError = a, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Kd(t, l, e, u, a, n, i, f, c, y, b, _) {
    return t = new ah(
      t,
      l,
      e,
      i,
      c,
      y,
      b,
      _,
      f
    ), l = 1, n === !0 && (l |= 24), n = ul(3, null, null, l), t.current = n, n.stateNode = t, l = Uf(), l.refCount++, t.pooledCache = l, l.refCount++, n.memoizedState = {
      element: u,
      isDehydrated: e,
      cache: l
    }, Bf(n), t;
  }
  function wd(t) {
    return t ? (t = qu, t) : qu;
  }
  function Jd(t, l, e, u, a, n) {
    a = wd(a), u.context === null ? u.context = a : u.pendingContext = a, u = Ce(l), u.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (u.callback = n), e = Re(t, u, l), e !== null && (fl(e, t, l), Ha(e, t, l));
  }
  function $d(t, l) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function bo(t, l) {
    $d(t, l), (t = t.alternate) && $d(t, l);
  }
  function Fd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = eu(t, 67108864);
      l !== null && fl(l, t, 67108864), bo(t, 67108864);
    }
  }
  function Wd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = El();
      l = ki(l);
      var e = eu(t, l);
      e !== null && fl(e, t, l), bo(t, l);
    }
  }
  var sa = !0;
  function nh(t, l, e, u) {
    var a = H.T;
    H.T = null;
    var n = V.p;
    try {
      V.p = 2, Eo(t, l, e, u);
    } finally {
      V.p = n, H.T = a;
    }
  }
  function ih(t, l, e, u) {
    var a = H.T;
    H.T = null;
    var n = V.p;
    try {
      V.p = 8, Eo(t, l, e, u);
    } finally {
      V.p = n, H.T = a;
    }
  }
  function Eo(t, l, e, u) {
    if (sa) {
      var a = To(u);
      if (a === null)
        to(
          t,
          l,
          u,
          Hi,
          e
        ), Id(t, u);
      else if (ch(
        a,
        t,
        l,
        e,
        u
      ))
        u.stopPropagation();
      else if (Id(t, u), l & 4 && -1 < fh.indexOf(t)) {
        for (; a !== null; ) {
          var n = Ou(a);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = ke(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var c = 1 << 31 - vl(i);
                      f.entanglements[1] |= c, i &= ~c;
                    }
                    Pl(n), (ct & 6) === 0 && (bi = rl() + 500, Wa(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = eu(n, 2), f !== null && fl(f, n, 2), _i(), bo(n, 2);
            }
          if (n = To(u), n === null && to(
            t,
            l,
            u,
            Hi,
            e
          ), n === a) break;
          a = n;
        }
        a !== null && u.stopPropagation();
      } else
        to(
          t,
          l,
          u,
          null,
          e
        );
    }
  }
  function To(t) {
    return t = af(t), _o(t);
  }
  var Hi = null;
  function _o(t) {
    if (Hi = null, t = Ie(t), t !== null) {
      var l = R(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (t = $(l), t !== null) return t;
          t = null;
        } else if (e === 31) {
          if (t = lt(l), t !== null) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return Hi = t, null;
  }
  function kd(t) {
    switch (t) {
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
        switch (bv()) {
          case Bo:
            return 2;
          case Yo:
            return 8;
          case vn:
          case Ev:
            return 32;
          case Go:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var zo = !1, Le = null, Ze = null, Ke = null, an = /* @__PURE__ */ new Map(), nn = /* @__PURE__ */ new Map(), we = [], fh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Id(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        Le = null;
        break;
      case "dragenter":
      case "dragleave":
        Ze = null;
        break;
      case "mouseover":
      case "mouseout":
        Ke = null;
        break;
      case "pointerover":
      case "pointerout":
        an.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        nn.delete(l.pointerId);
    }
  }
  function fn(t, l, e, u, a, n) {
    return t === null || t.nativeEvent !== n ? (t = {
      blockedOn: l,
      domEventName: e,
      eventSystemFlags: u,
      nativeEvent: n,
      targetContainers: [a]
    }, l !== null && (l = Ou(l), l !== null && Fd(l)), t) : (t.eventSystemFlags |= u, l = t.targetContainers, a !== null && l.indexOf(a) === -1 && l.push(a), t);
  }
  function ch(t, l, e, u, a) {
    switch (l) {
      case "focusin":
        return Le = fn(
          Le,
          t,
          l,
          e,
          u,
          a
        ), !0;
      case "dragenter":
        return Ze = fn(
          Ze,
          t,
          l,
          e,
          u,
          a
        ), !0;
      case "mouseover":
        return Ke = fn(
          Ke,
          t,
          l,
          e,
          u,
          a
        ), !0;
      case "pointerover":
        var n = a.pointerId;
        return an.set(
          n,
          fn(
            an.get(n) || null,
            t,
            l,
            e,
            u,
            a
          )
        ), !0;
      case "gotpointercapture":
        return n = a.pointerId, nn.set(
          n,
          fn(
            nn.get(n) || null,
            t,
            l,
            e,
            u,
            a
          )
        ), !0;
    }
    return !1;
  }
  function Pd(t) {
    var l = Ie(t.target);
    if (l !== null) {
      var e = R(l);
      if (e !== null) {
        if (l = e.tag, l === 13) {
          if (l = $(e), l !== null) {
            t.blockedOn = l, Ko(t.priority, function() {
              Wd(e);
            });
            return;
          }
        } else if (l === 31) {
          if (l = lt(e), l !== null) {
            t.blockedOn = l, Ko(t.priority, function() {
              Wd(e);
            });
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function qi(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var e = To(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var u = new e.constructor(
          e.type,
          e
        );
        uf = u, e.target.dispatchEvent(u), uf = null;
      } else
        return l = Ou(e), l !== null && Fd(l), t.blockedOn = e, !1;
      l.shift();
    }
    return !0;
  }
  function tv(t, l, e) {
    qi(t) && e.delete(l);
  }
  function oh() {
    zo = !1, Le !== null && qi(Le) && (Le = null), Ze !== null && qi(Ze) && (Ze = null), Ke !== null && qi(Ke) && (Ke = null), an.forEach(tv), nn.forEach(tv);
  }
  function Bi(t, l) {
    t.blockedOn === l && (t.blockedOn = null, zo || (zo = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      oh
    )));
  }
  var Yi = null;
  function lv(t) {
    Yi !== t && (Yi = t, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        Yi === t && (Yi = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l], u = t[l + 1], a = t[l + 2];
          if (typeof u != "function") {
            if (_o(u || e) === null)
              continue;
            break;
          }
          var n = Ou(e);
          n !== null && (t.splice(l, 3), l -= 3, uc(
            n,
            {
              pending: !0,
              data: a,
              method: e.method,
              action: u
            },
            u,
            a
          ));
        }
      }
    ));
  }
  function ra(t) {
    function l(c) {
      return Bi(c, t);
    }
    Le !== null && Bi(Le, t), Ze !== null && Bi(Ze, t), Ke !== null && Bi(Ke, t), an.forEach(l), nn.forEach(l);
    for (var e = 0; e < we.length; e++) {
      var u = we[e];
      u.blockedOn === t && (u.blockedOn = null);
    }
    for (; 0 < we.length && (e = we[0], e.blockedOn === null); )
      Pd(e), e.blockedOn === null && we.shift();
    if (e = (t.ownerDocument || t).$$reactFormReplay, e != null)
      for (u = 0; u < e.length; u += 3) {
        var a = e[u], n = e[u + 1], i = a[el] || null;
        if (typeof n == "function")
          i || lv(e);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (a = n, i = n[el] || null)
              f = i.formAction;
            else if (_o(a) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? e[u + 1] = f : (e.splice(u, 3), u -= 3), lv(e);
        }
      }
  }
  function ev() {
    function t(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return a = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function l() {
      a !== null && (a(), a = null), u || setTimeout(e, 20);
    }
    function e() {
      if (!u && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var u = !1, a = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", l), navigation.addEventListener("navigateerror", l), setTimeout(e, 100), function() {
        u = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", l), navigation.removeEventListener("navigateerror", l), a !== null && (a(), a = null);
      };
    }
  }
  function Oo(t) {
    this._internalRoot = t;
  }
  Gi.prototype.render = Oo.prototype.render = function(t) {
    var l = this._internalRoot;
    if (l === null) throw Error(r(409));
    var e = l.current, u = El();
    Jd(e, u, t, l, null, null);
  }, Gi.prototype.unmount = Oo.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      Jd(t.current, 2, null, t, null, null), _i(), l[zu] = null;
    }
  };
  function Gi(t) {
    this._internalRoot = t;
  }
  Gi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var l = Zo();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < we.length && l !== 0 && l < we[e].priority; e++) ;
      we.splice(e, 0, t), e === 0 && Pd(t);
    }
  };
  var uv = O.version;
  if (uv !== "19.3.1")
    throw Error(
      r(
        527,
        uv,
        "19.3.1"
      )
    );
  V.findDOMNode = function(t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = Z(l), t = t !== null ? D(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var sh = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: H,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ji = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ji.isDisabled && ji.supportsFiber)
      try {
        ma = ji.inject(
          sh
        ), dl = ji;
      } catch {
      }
  }
  return on.createRoot = function(t, l) {
    if (!x(t)) throw Error(r(299));
    var e = !1, u = "", a = wr, n = Jr, i = $r;
    return l != null && (l.unstable_strictMode === !0 && (e = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (a = l.onUncaughtError), l.onCaughtError !== void 0 && (n = l.onCaughtError), l.onRecoverableError !== void 0 && (i = l.onRecoverableError)), l = Kd(
      t,
      1,
      !1,
      null,
      null,
      e,
      u,
      null,
      a,
      n,
      i,
      ev
    ), t[zu] = l.current, Pc(t), new Oo(l);
  }, on.hydrateRoot = function(t, l, e) {
    if (!x(t)) throw Error(r(299));
    var u = !1, a = "", n = wr, i = Jr, f = $r, c = null;
    return e != null && (e.unstable_strictMode === !0 && (u = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (c = e.formState)), l = Kd(
      t,
      1,
      !0,
      l,
      e ?? null,
      u,
      a,
      c,
      n,
      i,
      f,
      ev
    ), l.context = wd(null), e = l.current, u = El(), u = ki(u), a = Ce(u), a.callback = null, Re(e, a, u), e = u, l.current.lanes = e, ha(l, e), Pl(l), t[zu] = l.current, Pc(t), new Gi(l);
  }, on.version = "19.3.1", on;
}
var mv;
function Xh() {
  if (mv) return No.exports;
  mv = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (O) {
        console.error(O);
      }
  }
  return o(), No.exports = jh(), No.exports;
}
var Qh = Xh();
const Vh = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:48px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 4px 14px #00000059}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;gap:2px}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:12px;line-height:16px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-btn{min-width:44px;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-stage{padding:10px 12px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:13px;line-height:18px;color:var(--mvu-muted)}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:12px;display:flex;flex-direction:column;gap:10px}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:20px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-meta{font-size:11px;color:var(--mvu-muted);margin-bottom:4px}.mvu-composer{display:flex;align-items:flex-end;gap:8px;padding:8px 12px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}";
function Lh(o) {
  const [O, E] = da.useState(o.initialExpanded ?? !1), [r, x] = da.useState(""), [R, $] = da.useState(
    o.initialMessages ?? [
      {
        id: "m0-boot",
        role: "system",
        text: "MVU Core Studio M0 Shadow DOM Shell ready."
      }
    ]
  ), lt = da.useRef(null);
  da.useEffect(() => {
    o.registerController({
      setExpanded: (g) => {
        var p;
        E(g), (p = o.onExpandChange) == null || p.call(o, g);
      }
    });
  }, [o.registerController, o.onExpandChange]), da.useEffect(() => {
    if (!O) return;
    const g = window.visualViewport;
    if (!g) return;
    let p = 0;
    const U = () => {
      p = 0;
      const rt = lt.current;
      rt && (rt.style.height = `${Math.round(g.height)}px`, rt.style.top = `${Math.round(g.offsetTop)}px`);
    }, tt = () => {
      p === 0 && (p = window.requestAnimationFrame(U));
    };
    return U(), g.addEventListener("resize", tt), g.addEventListener("scroll", tt), () => {
      g.removeEventListener("resize", tt), g.removeEventListener("scroll", tt), p !== 0 && window.cancelAnimationFrame(p);
    };
  }, [O]);
  const G = (g) => {
    var p;
    E(g), (p = o.onExpandChange) == null || p.call(o, g);
  }, Z = () => {
    var p;
    const g = r.trim();
    g && ($((U) => [
      ...U,
      { id: `msg-${Date.now()}-${U.length}`, role: "user", text: g }
    ]), x(""), (p = o.onSend) == null || p.call(o, g));
  }, D = (g) => {
    Ch({
      key: g.key,
      shiftKey: g.shiftKey,
      isComposing: g.nativeEvent.isComposing,
      keyCode: g.keyCode,
      isCoarsePointer: Rh()
    }) && (g.preventDefault(), Z());
  };
  return O ? /* @__PURE__ */ kt.jsxs("div", { ref: lt, className: "mvu-overlay", "data-mvu-overlay": "true", children: [
    /* @__PURE__ */ kt.jsxs("header", { className: "mvu-header", children: [
      /* @__PURE__ */ kt.jsxs("div", { className: "mvu-title-group", children: [
        /* @__PURE__ */ kt.jsx("h1", { className: "mvu-title", children: "MVU Core Studio" }),
        /* @__PURE__ */ kt.jsx("p", { className: "mvu-subtitle", children: o.hostLabel })
      ] }),
      /* @__PURE__ */ kt.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn",
          "data-mvu-collapse": "true",
          onClick: () => G(!1),
          children: "返回酒馆"
        }
      )
    ] }),
    /* @__PURE__ */ kt.jsx("section", { className: "mvu-stage", "data-mvu-stage": "true", children: o.stageSummary ?? "NeutralCardStage · M0 Probe Ready" }),
    /* @__PURE__ */ kt.jsx("main", { className: "mvu-feed", "data-mvu-feed": "true", children: R.map((g) => /* @__PURE__ */ kt.jsxs("article", { className: "mvu-card", children: [
      /* @__PURE__ */ kt.jsx("div", { className: "mvu-card-meta", children: g.role }),
      /* @__PURE__ */ kt.jsx("div", { children: g.text })
    ] }, g.id)) }),
    /* @__PURE__ */ kt.jsxs("footer", { className: "mvu-composer", children: [
      /* @__PURE__ */ kt.jsx(
        "textarea",
        {
          className: "mvu-textarea",
          "data-mvu-input": "true",
          rows: 2,
          value: r,
          placeholder: "输入行动指令…",
          onChange: (g) => x(g.target.value),
          onKeyDown: D
        }
      ),
      /* @__PURE__ */ kt.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-primary",
          "data-mvu-send": "true",
          onClick: Z,
          children: "发送"
        }
      )
    ] })
  ] }) : /* @__PURE__ */ kt.jsx(
    "button",
    {
      type: "button",
      className: "mvu-fab",
      "data-mvu-fab": "true",
      "aria-label": "Open MVU Core Studio",
      onClick: () => G(!0),
      children: "MVU"
    }
  );
}
function Zh(o, O) {
  const E = document.createElement("div");
  E.id = "mvu-core-studio-shadow-host", E.setAttribute("data-mvu-shadow-host", "true"), o.appendChild(E);
  const r = E.attachShadow({ mode: "open" }), x = document.createElement("style");
  x.textContent = Vh, r.appendChild(x);
  const R = document.createElement("div");
  R.setAttribute("data-mvu-root", "true"), r.appendChild(R);
  const $ = (D) => {
    D.stopPropagation();
  };
  E.addEventListener("keydown", $, !1), E.addEventListener("keyup", $, !1), E.addEventListener("keypress", $, !1);
  let lt = {
    setExpanded: () => {
    }
  };
  const G = Qh.createRoot(R);
  G.render(
    /* @__PURE__ */ kt.jsx(
      Lh,
      {
        ...O,
        registerController: (D) => {
          lt = D;
        }
      }
    )
  );
  let Z = !1;
  return {
    hostElement: E,
    shadowRoot: r,
    setExpanded(D) {
      Z || lt.setExpanded(D);
    },
    dispose() {
      Z || (Z = !0, E.removeEventListener("keydown", $, !1), E.removeEventListener("keyup", $, !1), E.removeEventListener("keypress", $, !1), G.unmount(), E.remove());
    }
  };
}
function $h() {
  if (typeof globalThis.AbortController != "function")
    return dh();
  const o = new globalThis.AbortController(), O = /* @__PURE__ */ new Map();
  return {
    signal: {
      get aborted() {
        return o.signal.aborted;
      },
      get reason() {
        return o.signal.reason;
      },
      addEventListener(r, x) {
        const R = () => x();
        O.set(x, R), o.signal.addEventListener("abort", R, { once: !0 });
      },
      removeEventListener(r, x) {
        const R = O.get(x);
        R && (o.signal.removeEventListener("abort", R), O.delete(x));
      }
    },
    abort(r) {
      o.abort(r);
    }
  };
}
function Kh(o) {
  return o.eventTypes ?? o.event_types ?? {};
}
function wh(o, O) {
  const E = yv, r = [];
  let x = 0, R = !1;
  const $ = Mh(), lt = $.formatSummary($.initialState()), G = O ? Zh(O, {
    hostLabel: "SillyTavern Bridge (M0)",
    initialExpanded: !1,
    stageSummary: lt
  }) : null, Z = (_t) => {
    typeof o.setExtensionPrompt == "function" && o.setExtensionPrompt(E, _t, 1, 0);
  }, D = (..._t) => {
    const xt = typeof _t[0] == "string" ? _t[0] : "normal", $t = !!_t[2], Ft = yh({
      dryRun: $t,
      rawType: xt,
      quietReentrancyDepth: x
    });
    r.push({
      timestampMs: Date.now(),
      rawType: xt,
      dryRun: $t,
      quietReentrancyDepth: x,
      skippedByGuard: Ft,
      argTypes: _t.map((J) => J === null ? "null" : typeof J)
    });
  }, g = () => {
    Z("");
  }, p = Kh(o), U = p.GENERATION_STARTED ?? "generation_started", tt = p.CHAT_CHANGED ?? "chat_id_changed";
  o.eventSource && (o.eventSource.on(U, D), o.eventSource.on(tt, g));
  const rt = async (_t) => {
    x++;
    try {
      return await _t();
    } finally {
      x--;
    }
  }, dt = (_t) => {
    if (!(_t instanceof CustomEvent)) return;
    const xt = _t.detail;
    if (typeof xt != "object" || xt === null) return;
    const $t = "action" in xt && typeof xt.action == "string" ? xt.action : "", ol = "value" in xt && typeof xt.value == "string" ? xt.value : "";
    $t === "setPrompt" && Z(ol), $t === "getSnapshot" && document.dispatchEvent(
      new CustomEvent("mvu-core-studio:probe-response", {
        detail: {
          promptKey: E,
          disposed: R,
          recordedGenerations: [...r]
        }
      })
    );
  };
  return typeof document < "u" && document.addEventListener("mvu-core-studio:probe-request", dt), {
    promptKey: E,
    getRecordedGenerations: () => [...r],
    setPromptContext: Z,
    runWithQuietReentrancyGuard: rt,
    dispose: () => {
      R || (R = !0, Z(""), o.eventSource && (typeof o.eventSource.removeListener == "function" ? (o.eventSource.removeListener(U, D), o.eventSource.removeListener(tt, g)) : typeof o.eventSource.off == "function" && (o.eventSource.off(U, D), o.eventSource.off(tt, g))), typeof document < "u" && document.removeEventListener("mvu-core-studio:probe-request", dt), G == null || G.dispose());
    }
  };
}
let Xi = null;
function Jh() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const o = window.SillyTavern;
  if (!o || typeof o.getContext != "function")
    return null;
  Xi && Xi.dispose();
  const O = o.getContext();
  return Xi = wh(O, document.body), Xi;
}
if (typeof window < "u" && typeof document < "u") {
  const o = () => {
    Jh();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", o) : o();
}
export {
  Jh as bootHostSt,
  wh as createHostStRuntime,
  $h as createNativeAbortControllerAdapter
};

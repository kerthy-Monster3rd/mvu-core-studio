function i1() {
  let h = !1, x;
  const D = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return h;
      },
      get reason() {
        return x;
      },
      addEventListener(q, Q) {
        if (h) {
          Q();
          return;
        }
        D.add(Q);
      },
      removeEventListener(q, Q) {
        D.delete(Q);
      }
    },
    abort(q) {
      if (h) return;
      h = !0, x = q;
      const Q = [...D];
      D.clear();
      for (const dl of Q)
        dl();
    }
  };
}
const vr = "mvu_core_studio", c1 = 600;
function o1(h) {
  if (typeof h != "object" || h === null || Array.isArray(h))
    return !1;
  const x = Object.getPrototypeOf(h);
  return x === Object.prototype || x === null;
}
function ge(h) {
  const x = /* @__PURE__ */ new Set(), D = (m) => {
    if (!(typeof m != "object" || m === null) && !x.has(m)) {
      if (x.add(m), Array.isArray(m)) {
        for (const q of m)
          D(q);
        Object.freeze(m);
        return;
      }
      if (o1(m)) {
        for (const q of Object.keys(m))
          D(m[q]);
        Object.freeze(m);
        return;
      }
      Object.freeze(m);
    }
  };
  return D(h), h;
}
function v1(h) {
  return h.dryRun || h.rawType === "quiet" || h.quietReentrancyDepth > 0;
}
const d1 = ge({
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
    lockedSwipeDebounceMs: c1
  }
}), s1 = ge({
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
}), r1 = ge({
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
}), m1 = ge({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), y1 = ge({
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
  promptStoreKey: vr,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), h1 = ge({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
ge({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: d1,
  probeB: s1,
  probeC: r1,
  probeD: m1,
  probeE: y1,
  probeF: h1
});
function Ps(h) {
  return typeof h == "object" && h !== null && !Array.isArray(h);
}
function oa(h, x, D) {
  return typeof h == "number" && Number.isFinite(h) && h >= x && h <= D;
}
function g1() {
  return {
    id: "core-stats-ref",
    version: "0.0.1",
    schemaVersion: 1,
    initialState: () => ({
      hp: 100,
      maxHp: 100,
      load: 0,
      maxLoad: 50,
      encumbered: !1
    }),
    migrate(h) {
      return Ps(h) && oa(h.hp, 0, 9999) && oa(h.maxHp, 1, 9999) && oa(h.load, 0, 9999) && oa(h.maxLoad, 1, 9999) ? {
        hp: h.hp,
        maxHp: h.maxHp,
        load: h.load,
        maxLoad: h.maxLoad,
        encumbered: h.load > h.maxLoad
      } : this.initialState();
    },
    extractionSpec: {
      promptHint: "Extract hpDelta (-500..500) and loadDelta (-200..200) for core-stats-ref.",
      collectionCaps: {
        inventory: 40,
        relationships: 20
      },
      validate(h) {
        if (!Ps(h))
          return { ok: !1, reason: "Delta must be an object" };
        const x = h.hpDelta, D = h.loadDelta;
        return x !== void 0 && !oa(x, -500, 500) ? { ok: !1, reason: "hpDelta out of bounds" } : D !== void 0 && !oa(D, -200, 200) ? { ok: !1, reason: "loadDelta out of bounds" } : {
          ok: !0,
          value: {
            ...x !== void 0 ? { hpDelta: x } : {},
            ...D !== void 0 ? { loadDelta: D } : {}
          }
        };
      }
    },
    reduce(h, x, D) {
      const m = Math.max(0, Math.min(h.maxHp, h.hp + (x.hpDelta ?? 0))), q = Math.max(0, h.load + (x.loadDelta ?? 0));
      return {
        ...h,
        hp: m,
        load: q,
        encumbered: q > h.maxLoad
      };
    },
    formatSummary(h) {
      const x = h.encumbered ? " [ENCUMBERED]" : "";
      return `HP ${h.hp}/${h.maxHp} | Load ${h.load}/${h.maxLoad}${x}`;
    }
  };
}
function S1(h) {
  return !(h.key !== "Enter" || h.shiftKey || h.isComposing || h.keyCode === 229 || h.isCoarsePointer);
}
function E1() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(pointer: coarse)").matches;
}
var zo = { exports: {} }, nn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lr;
function b1() {
  if (lr) return nn;
  lr = 1;
  var h = Symbol.for("react.transitional.element"), x = Symbol.for("react.fragment");
  function D(m, q, Q) {
    var dl = null;
    if (Q !== void 0 && (dl = "" + Q), q.key !== void 0 && (dl = "" + q.key), "key" in q) {
      Q = {};
      for (var Nl in q)
        Nl !== "key" && (Q[Nl] = q[Nl]);
    } else Q = q;
    return q = Q.ref, {
      $$typeof: h,
      type: m,
      key: dl,
      ref: q !== void 0 ? q : null,
      props: Q
    };
  }
  return nn.Fragment = x, nn.jsx = D, nn.jsxs = D, nn;
}
var tr;
function T1() {
  return tr || (tr = 1, zo.exports = b1()), zo.exports;
}
var $l = T1(), _o = { exports: {} }, X = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ur;
function z1() {
  if (ur) return X;
  ur = 1;
  var h = Symbol.for("react.transitional.element"), x = Symbol.for("react.portal"), D = Symbol.for("react.fragment"), m = Symbol.for("react.strict_mode"), q = Symbol.for("react.profiler"), Q = Symbol.for("react.consumer"), dl = Symbol.for("react.context"), Nl = Symbol.for("react.forward_ref"), el = Symbol.for("react.suspense"), fl = Symbol.for("react.memo"), M = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), A = Symbol.for("react.view_transition"), sl = Symbol.iterator;
  function zl(v) {
    return v === null || typeof v != "object" ? null : (v = sl && v[sl] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var Dl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, il = Object.assign, it = {};
  function El(v, z, U) {
    this.props = v, this.context = z, this.refs = it, this.updater = U || Dl;
  }
  El.prototype.isReactComponent = {}, El.prototype.setState = function(v, z) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, z, "setState");
  }, El.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function Ul() {
  }
  Ul.prototype = El.prototype;
  function Jl(v, z, U) {
    this.props = v, this.context = z, this.refs = it, this.updater = U || Dl;
  }
  var ct = Jl.prototype = new Ul();
  ct.constructor = Jl, il(ct, El.prototype), ct.isPureReactComponent = !0;
  var Wl = Array.isArray;
  function Z() {
  }
  var ll = { H: null, A: null, T: null, S: null }, jt = Object.prototype.hasOwnProperty;
  function Tt(v, z, U) {
    var H = U.ref;
    return {
      $$typeof: h,
      type: v,
      key: z,
      ref: H !== void 0 ? H : null,
      props: U
    };
  }
  function zt(v, z) {
    return Tt(v.type, z, v.props);
  }
  function ot(v) {
    return typeof v == "object" && v !== null && v.$$typeof === h;
  }
  function hu(v) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(U) {
      return z[U];
    });
  }
  var wu = /\/+/g;
  function xl(v, z) {
    return typeof v == "object" && v !== null && v.key != null ? hu("" + v.key) : z.toString(36);
  }
  function O(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(Z, Z) : (v.status = "pending", v.then(
          function(z) {
            v.status === "pending" && (v.status = "fulfilled", v.value = z);
          },
          function(z) {
            v.status === "pending" && (v.status = "rejected", v.reason = z);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function Y(v, z, U, H, k) {
    var I = typeof v;
    (I === "undefined" || I === "boolean") && (v = null);
    var tl = !1;
    if (v === null) tl = !0;
    else
      switch (I) {
        case "bigint":
        case "string":
        case "number":
          tl = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case h:
            case x:
              tl = !0;
              break;
            case M:
              return tl = v._init, Y(
                tl(v._payload),
                z,
                U,
                H,
                k
              );
          }
      }
    if (tl)
      return k = k(v), tl = H === "" ? "." + xl(v, 0) : H, Wl(k) ? (U = "", tl != null && (U = tl.replace(wu, "$&/") + "/"), Y(k, z, U, "", function(lu) {
        return lu;
      })) : k != null && (ot(k) && (k = zt(
        k,
        U + (k.key == null || v && v.key === k.key ? "" : ("" + k.key).replace(
          wu,
          "$&/"
        ) + "/") + tl
      )), z.push(k)), 1;
    tl = 0;
    var C = H === "" ? "." : H + ":";
    if (Wl(v))
      for (var j = 0; j < v.length; j++)
        H = v[j], I = C + xl(H, j), tl += Y(
          H,
          z,
          U,
          I,
          k
        );
    else if (j = zl(v), typeof j == "function")
      for (v = j.call(v), j = 0; !(H = v.next()).done; )
        H = H.value, I = C + xl(H, j++), tl += Y(
          H,
          z,
          U,
          I,
          k
        );
    else if (I === "object") {
      if (typeof v.then == "function")
        return Y(
          O(v),
          z,
          U,
          H,
          k
        );
      throw z = String(v), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return tl;
  }
  function G(v, z, U) {
    if (v == null) return v;
    var H = [], k = 0;
    return Y(v, H, "", "", function(I) {
      return z.call(U, I, k++);
    }), H;
  }
  function ml(v) {
    if (v._status === -1) {
      var z = v._result, U = z();
      U.then(
        function(H) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = H, U.status === void 0 && (U.status = "fulfilled", U.value = H));
        },
        function(H) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = H, U.status === void 0 && (U.status = "rejected", U.reason = H));
        }
      ), v._status === -1 && (v._status = 0, v._result = U);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var al = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function Ut(v) {
    var z = ll.T, U = {};
    U.types = z !== null ? z.types : null, ll.T = U;
    try {
      var H = v(), k = ll.S;
      k !== null && k(U, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(Z, al);
    } catch (I) {
      al(I);
    } finally {
      z !== null && U.types !== null && (z.types = U.types), ll.T = z;
    }
  }
  function Pt(v) {
    var z = ll.T;
    if (z !== null) {
      var U = z.types;
      U === null ? z.types = [v] : U.indexOf(v) === -1 && U.push(v);
    } else Ut(Pt.bind(null, v));
  }
  var Ju = {
    map: G,
    forEach: function(v, z, U) {
      G(
        v,
        function() {
          z.apply(this, arguments);
        },
        U
      );
    },
    count: function(v) {
      var z = 0;
      return G(v, function() {
        z++;
      }), z;
    },
    toArray: function(v) {
      return G(v, function(z) {
        return z;
      }) || [];
    },
    only: function(v) {
      if (!ot(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return X.Activity = S, X.Children = Ju, X.Component = El, X.Fragment = D, X.Profiler = q, X.PureComponent = Jl, X.StrictMode = m, X.Suspense = el, X.ViewTransition = A, X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ll, X.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return ll.H.useMemoCache(v);
    }
  }, X.addTransitionType = Pt, X.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, X.cacheSignal = function() {
    return null;
  }, X.cloneElement = function(v, z, U) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var H = il({}, v.props), k = v.key;
    if (z != null)
      for (I in z.key !== void 0 && (k = "" + z.key), z)
        !jt.call(z, I) || I === "key" || I === "__self" || I === "__source" || I === "ref" && z.ref === void 0 || (H[I] = z[I]);
    var I = arguments.length - 2;
    if (I === 1) H.children = U;
    else if (1 < I) {
      for (var tl = Array(I), C = 0; C < I; C++)
        tl[C] = arguments[C + 2];
      H.children = tl;
    }
    return Tt(v.type, k, H);
  }, X.createContext = function(v) {
    return v = {
      $$typeof: dl,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: Q,
      _context: v
    }, v;
  }, X.createElement = function(v, z, U) {
    var H, k = {}, I = null;
    if (z != null)
      for (H in z.key !== void 0 && (I = "" + z.key), z)
        jt.call(z, H) && H !== "key" && H !== "__self" && H !== "__source" && (k[H] = z[H]);
    var tl = arguments.length - 2;
    if (tl === 1) k.children = U;
    else if (1 < tl) {
      for (var C = Array(tl), j = 0; j < tl; j++)
        C[j] = arguments[j + 2];
      k.children = C;
    }
    if (v && v.defaultProps)
      for (H in tl = v.defaultProps, tl)
        k[H] === void 0 && (k[H] = tl[H]);
    return Tt(v, I, k);
  }, X.createRef = function() {
    return { current: null };
  }, X.forwardRef = function(v) {
    return { $$typeof: Nl, render: v };
  }, X.isValidElement = ot, X.lazy = function(v) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: v },
      _init: ml
    };
  }, X.memo = function(v, z) {
    return {
      $$typeof: fl,
      type: v,
      compare: z === void 0 ? null : z
    };
  }, X.startTransition = Ut, X.unstable_useCacheRefresh = function() {
    return ll.H.useCacheRefresh();
  }, X.use = function(v) {
    return ll.H.use(v);
  }, X.useActionState = function(v, z, U) {
    return ll.H.useActionState(v, z, U);
  }, X.useCallback = function(v, z) {
    return ll.H.useCallback(v, z);
  }, X.useContext = function(v) {
    return ll.H.useContext(v);
  }, X.useDebugValue = function() {
  }, X.useDeferredValue = function(v, z) {
    return ll.H.useDeferredValue(v, z);
  }, X.useEffect = function(v, z) {
    return ll.H.useEffect(v, z);
  }, X.useEffectEvent = function(v) {
    return ll.H.useEffectEvent(v);
  }, X.useId = function() {
    return ll.H.useId();
  }, X.useImperativeHandle = function(v, z, U) {
    return ll.H.useImperativeHandle(v, z, U);
  }, X.useInsertionEffect = function(v, z) {
    return ll.H.useInsertionEffect(v, z);
  }, X.useLayoutEffect = function(v, z) {
    return ll.H.useLayoutEffect(v, z);
  }, X.useMemo = function(v, z) {
    return ll.H.useMemo(v, z);
  }, X.useOptimistic = function(v, z) {
    return ll.H.useOptimistic(v, z);
  }, X.useReducer = function(v, z, U) {
    return ll.H.useReducer(v, z, U);
  }, X.useRef = function(v) {
    return ll.H.useRef(v);
  }, X.useState = function(v) {
    return ll.H.useState(v);
  }, X.useSyncExternalStore = function(v, z, U) {
    return ll.H.useSyncExternalStore(
      v,
      z,
      U
    );
  }, X.useTransition = function() {
    return ll.H.useTransition();
  }, X.version = "19.3.1", X;
}
var er;
function po() {
  return er || (er = 1, _o.exports = z1()), _o.exports;
}
var va = po(), Oo = { exports: {} }, fn = {}, Ao = { exports: {} }, No = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ar;
function _1() {
  return ar || (ar = 1, (function(h) {
    function x(O, Y) {
      var G = O.length;
      O.push(Y);
      l: for (; 0 < G; ) {
        var ml = G - 1 >>> 1, al = O[ml];
        if (0 < q(al, Y))
          O[ml] = Y, O[G] = al, G = ml;
        else break l;
      }
    }
    function D(O) {
      return O.length === 0 ? null : O[0];
    }
    function m(O) {
      if (O.length === 0) return null;
      var Y = O[0], G = O.pop();
      if (G !== Y) {
        O[0] = G;
        l: for (var ml = 0, al = O.length, Ut = al >>> 1; ml < Ut; ) {
          var Pt = 2 * (ml + 1) - 1, Ju = O[Pt], v = Pt + 1, z = O[v];
          if (0 > q(Ju, G))
            v < al && 0 > q(z, Ju) ? (O[ml] = z, O[v] = G, ml = v) : (O[ml] = Ju, O[Pt] = G, ml = Pt);
          else if (v < al && 0 > q(z, G))
            O[ml] = z, O[v] = G, ml = v;
          else break l;
        }
      }
      return Y;
    }
    function q(O, Y) {
      var G = O.sortIndex - Y.sortIndex;
      return G !== 0 ? G : O.id - Y.id;
    }
    if (h.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Q = performance;
      h.unstable_now = function() {
        return Q.now();
      };
    } else {
      var dl = Date, Nl = dl.now();
      h.unstable_now = function() {
        return dl.now() - Nl;
      };
    }
    var el = [], fl = [], M = 1, S = null, A = 3, sl = !1, zl = !1, Dl = !1, il = !1, it = typeof setTimeout == "function" ? setTimeout : null, El = typeof clearTimeout == "function" ? clearTimeout : null, Ul = typeof setImmediate < "u" ? setImmediate : null;
    function Jl(O) {
      for (var Y = D(fl); Y !== null; ) {
        if (Y.callback === null) m(fl);
        else if (Y.startTime <= O)
          m(fl), Y.sortIndex = Y.expirationTime, x(el, Y);
        else break;
        Y = D(fl);
      }
    }
    function ct(O) {
      if (Dl = !1, Jl(O), !zl)
        if (D(el) !== null)
          zl = !0, Wl || (Wl = !0, ot());
        else {
          var Y = D(fl);
          Y !== null && xl(ct, Y.startTime - O);
        }
    }
    var Wl = !1, Z = -1, ll = 5, jt = -1;
    function Tt() {
      return il ? !0 : !(h.unstable_now() - jt < ll);
    }
    function zt() {
      if (il = !1, Wl) {
        var O = h.unstable_now();
        jt = O;
        var Y = !0;
        try {
          l: {
            zl = !1, Dl && (Dl = !1, El(Z), Z = -1), sl = !0;
            var G = A;
            try {
              t: {
                for (Jl(O), S = D(el); S !== null && !(S.expirationTime > O && Tt()); ) {
                  var ml = S.callback;
                  if (typeof ml == "function") {
                    S.callback = null, A = S.priorityLevel;
                    var al = ml(
                      S.expirationTime <= O
                    );
                    if (O = h.unstable_now(), typeof al == "function") {
                      S.callback = al, Jl(O), Y = !0;
                      break t;
                    }
                    S === D(el) && m(el), Jl(O);
                  } else m(el);
                  S = D(el);
                }
                if (S !== null) Y = !0;
                else {
                  var Ut = D(fl);
                  Ut !== null && xl(
                    ct,
                    Ut.startTime - O
                  ), Y = !1;
                }
              }
              break l;
            } finally {
              S = null, A = G, sl = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? ot() : Wl = !1;
        }
      }
    }
    var ot;
    if (typeof Ul == "function")
      ot = function() {
        Ul(zt);
      };
    else if (typeof MessageChannel < "u") {
      var hu = new MessageChannel(), wu = hu.port2;
      hu.port1.onmessage = zt, ot = function() {
        wu.postMessage(null);
      };
    } else
      ot = function() {
        it(zt, 0);
      };
    function xl(O, Y) {
      Z = it(function() {
        O(h.unstable_now());
      }, Y);
    }
    h.unstable_IdlePriority = 5, h.unstable_ImmediatePriority = 1, h.unstable_LowPriority = 4, h.unstable_NormalPriority = 3, h.unstable_Profiling = null, h.unstable_UserBlockingPriority = 2, h.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, h.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ll = 0 < O ? Math.floor(1e3 / O) : 5;
    }, h.unstable_getCurrentPriorityLevel = function() {
      return A;
    }, h.unstable_next = function(O) {
      switch (A) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = A;
      }
      var G = A;
      A = Y;
      try {
        return O();
      } finally {
        A = G;
      }
    }, h.unstable_requestPaint = function() {
      il = !0;
    }, h.unstable_runWithPriority = function(O, Y) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var G = A;
      A = O;
      try {
        return Y();
      } finally {
        A = G;
      }
    }, h.unstable_scheduleCallback = function(O, Y, G) {
      var ml = h.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? ml + G : ml) : G = ml, O) {
        case 1:
          var al = -1;
          break;
        case 2:
          al = 250;
          break;
        case 5:
          al = 1073741823;
          break;
        case 4:
          al = 1e4;
          break;
        default:
          al = 5e3;
      }
      return al = G + al, O = {
        id: M++,
        callback: Y,
        priorityLevel: O,
        startTime: G,
        expirationTime: al,
        sortIndex: -1
      }, G > ml ? (O.sortIndex = G, x(fl, O), D(el) === null && O === D(fl) && (Dl ? (El(Z), Z = -1) : Dl = !0, xl(ct, G - ml))) : (O.sortIndex = al, x(el, O), zl || sl || (zl = !0, Wl || (Wl = !0, ot()))), O;
    }, h.unstable_shouldYield = Tt, h.unstable_wrapCallback = function(O) {
      var Y = A;
      return function() {
        var G = A;
        A = Y;
        try {
          return O.apply(this, arguments);
        } finally {
          A = G;
        }
      };
    };
  })(No)), No;
}
var nr;
function O1() {
  return nr || (nr = 1, Ao.exports = _1()), Ao.exports;
}
var Do = { exports: {} }, wl = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fr;
function A1() {
  if (fr) return wl;
  fr = 1;
  var h = po();
  function x(M) {
    var S = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var A = 2; A < arguments.length; A++)
        S += "&args[]=" + encodeURIComponent(arguments[A]);
    }
    return "Minified React error #" + M + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function D() {
  }
  var m = {
    d: {
      f: D,
      r: function() {
        throw Error(x(522));
      },
      D,
      C: D,
      L: D,
      m: D,
      X: D,
      S: D,
      M: D
    },
    p: 0,
    findDOMNode: null
  }, q = Symbol.for("react.portal"), Q = Symbol.for("react.recoverable"), dl = Symbol.for("react.optimistic_key");
  function Nl(M, S, A) {
    var sl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: q,
      key: sl == null ? null : sl === dl ? dl : "" + sl,
      children: M,
      containerInfo: S,
      implementation: A
    };
  }
  var el = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function fl(M, S) {
    if (M === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return wl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = m, wl.browser = function(M) {
    return { $$typeof: Q, _reason: M };
  }, wl.createPortal = function(M, S) {
    var A = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(x(299));
    return Nl(M, S, null, A);
  }, wl.flushSync = function(M) {
    var S = el.T, A = m.p;
    try {
      if (el.T = null, m.p = 2, M) return M();
    } finally {
      el.T = S, m.p = A, m.d.f();
    }
  }, wl.preconnect = function(M, S) {
    typeof M == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, m.d.C(M, S));
  }, wl.prefetchDNS = function(M) {
    typeof M == "string" && m.d.D(M);
  }, wl.preinit = function(M, S) {
    if (typeof M == "string" && S && typeof S.as == "string") {
      var A = S.as, sl = fl(A, S.crossOrigin), zl = typeof S.integrity == "string" ? S.integrity : void 0, Dl = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      A === "style" ? m.d.S(
        M,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: sl,
          integrity: zl,
          fetchPriority: Dl
        }
      ) : A === "script" && m.d.X(M, {
        crossOrigin: sl,
        integrity: zl,
        fetchPriority: Dl,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, wl.preinitModule = function(M, S) {
    if (typeof M == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var A = fl(
            S.as,
            S.crossOrigin
          );
          m.d.M(M, {
            crossOrigin: A,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && m.d.M(M);
  }, wl.preload = function(M, S) {
    if (typeof M == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var A = S.as, sl = fl(A, S.crossOrigin);
      m.d.L(M, A, {
        crossOrigin: sl,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, wl.preloadModule = function(M, S) {
    if (typeof M == "string")
      if (S) {
        var A = fl(S.as, S.crossOrigin);
        m.d.m(M, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: A,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else m.d.m(M);
  }, wl.requestFormReset = function(M) {
    m.d.r(M);
  }, wl.unstable_batchedUpdates = function(M, S) {
    return M(S);
  }, wl.useFormState = function(M, S, A) {
    return el.H.useFormState(M, S, A);
  }, wl.useFormStatus = function() {
    return el.H.useHostTransitionStatus();
  }, wl.version = "19.3.1", wl;
}
var ir;
function N1() {
  if (ir) return Do.exports;
  ir = 1;
  function h() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h);
      } catch (x) {
        console.error(x);
      }
  }
  return h(), Do.exports = A1(), Do.exports;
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
var cr;
function D1() {
  if (cr) return fn;
  cr = 1;
  var h = O1(), x = po(), D = N1();
  function m(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function q(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function Q(l) {
    for (var t = l, u = t; u && !u.alternate; )
      t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function dl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Nl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function el(l) {
    if (Q(l) !== l)
      throw Error(m(188));
  }
  function fl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = Q(l), t === null) throw Error(m(188));
      return t !== l ? null : l;
    }
    for (var u = l, e = t; ; ) {
      var a = u.return;
      if (a === null) break;
      var n = a.alternate;
      if (n === null) {
        if (e = a.return, e !== null) {
          u = e;
          continue;
        }
        break;
      }
      if (a.child === n.child) {
        for (n = a.child; n; ) {
          if (n === u) return el(a), l;
          if (n === e) return el(a), t;
          n = n.sibling;
        }
        throw Error(m(188));
      }
      if (u.return !== e.return) u = a, e = n;
      else {
        for (var f = !1, i = a.child; i; ) {
          if (i === u) {
            f = !0, u = a, e = n;
            break;
          }
          if (i === e) {
            f = !0, e = a, u = n;
            break;
          }
          i = i.sibling;
        }
        if (!f) {
          for (i = n.child; i; ) {
            if (i === u) {
              f = !0, u = n, e = a;
              break;
            }
            if (i === e) {
              f = !0, e = n, u = a;
              break;
            }
            i = i.sibling;
          }
          if (!f) throw Error(m(189));
        }
      }
      if (u.alternate !== e) throw Error(m(190));
    }
    if (u.tag !== 3) throw Error(m(188));
    return u.stateNode.current === u ? l : t;
  }
  function M(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = M(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function S(l, t, u, e, a, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && u(l, e, a, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(
        l.child,
        t,
        u,
        e,
        a,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function A(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function sl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function zl(l) {
    var t = [null, null], u = A(l);
    return u === null || Dl(
      t,
      l,
      u.child,
      { foundSelf: !1 }
    ), t;
  }
  function Dl(l, t, u, e) {
    for (; u !== null; ) {
      if (u === t) e.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (e.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && Dl(
        l,
        t,
        u.child,
        e
      ))
        return !0;
      u = u.sibling;
    }
    return !1;
  }
  function il(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(m(559));
    }
  }
  var it = null, El = null;
  function Ul(l, t, u) {
    return l === u ? !0 : l === t ? (it = l, !0) : !1;
  }
  function Jl(l, t, u) {
    return l === u ? (El = l, !1) : l === t ? (El !== null && (it = l), !0) : !1;
  }
  function ct(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function Wl(l, t, u) {
    for (var e = 0, a = l; a; a = u(a)) e++;
    a = 0;
    for (var n = t; n; n = u(n)) a++;
    for (; 0 < e - a; ) l = u(l), e--;
    for (; 0 < a - e; ) t = u(t), a--;
    for (; e--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = u(l), t = u(t);
    }
    return null;
  }
  var Z = Object.assign, ll = Symbol.for("react.element"), jt = Symbol.for("react.transitional.element"), Tt = Symbol.for("react.portal"), zt = Symbol.for("react.fragment"), ot = Symbol.for("react.strict_mode"), hu = Symbol.for("react.profiler"), wu = Symbol.for("react.consumer"), xl = Symbol.for("react.context"), O = Symbol.for("react.forward_ref"), Y = Symbol.for("react.suspense"), G = Symbol.for("react.suspense_list"), ml = Symbol.for("react.memo"), al = Symbol.for("react.lazy"), Ut = Symbol.for("react.activity"), Pt = Symbol.for("react.legacy_hidden"), Ju = Symbol.for("react.memo_cache_sentinel"), v = Symbol.for("react.view_transition"), z = Symbol.for("react.recoverable"), U = Symbol.iterator;
  function H(l) {
    return l === null || typeof l != "object" ? null : (l = U && l[U] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var k = Symbol.for("react.client.reference");
  function I(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === k ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case zt:
        return "Fragment";
      case hu:
        return "Profiler";
      case ot:
        return "StrictMode";
      case Y:
        return "Suspense";
      case G:
        return "SuspenseList";
      case Ut:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Tt:
          return "Portal";
        case xl:
          return l.displayName || "Context";
        case wu:
          return (l._context.displayName || "Context") + ".Consumer";
        case O:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case ml:
          return t = l.displayName || null, t !== null ? t : I(l.type) || "Memo";
        case al:
          t = l._payload, l = l._init;
          try {
            return I(l(t));
          } catch {
          }
      }
    return null;
  }
  var tl = Array.isArray, C = x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = D.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lu = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xf = [], Se = -1;
  function Xt(l) {
    return { current: l };
  }
  function jl(l) {
    0 > Se || (l.current = Xf[Se], Xf[Se] = null, Se--);
  }
  function hl(l, t) {
    Se++, Xf[Se] = l.current, l.current = t;
  }
  var Qt = Xt(null), da = Xt(null), gu = Xt(null), cn = Xt(null);
  function on(l, t) {
    switch (hl(gu, t), hl(da, l), hl(Qt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? cs(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = cs(t), l = os(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    jl(Qt), hl(Qt, l);
  }
  function Ee() {
    jl(Qt), jl(da), jl(gu);
  }
  function Qf(l) {
    var t = l.memoizedState;
    t !== null && (fa._currentValue = t.memoizedState, hl(cn, l)), t = Qt.current;
    var u = os(t, l.type);
    t !== u && (hl(da, l), hl(Qt, u));
  }
  function vn(l) {
    da.current === l && (jl(Qt), jl(da)), cn.current === l && (jl(cn), fa._currentValue = lu);
  }
  var Vf, Mo;
  function Su(l) {
    if (Vf === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Vf = t && t[1] || "", Mo = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Vf + l + Mo;
  }
  var Lf = !1;
  function Zf(l, t) {
    if (!l || Lf) return "";
    Lf = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var e = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var T = function() {
                throw Error();
              };
              if (Object.defineProperty(T.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(T, []);
                } catch (_) {
                  var d = _;
                }
                Reflect.construct(l, [], T);
              } else {
                try {
                  T.call();
                } catch (_) {
                  d = _;
                }
                T = !1;
                try {
                  var g = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), T = !0, new l();
                } finally {
                  T && (g !== void 0 ? Object.defineProperty(l.prototype, "props", g) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (_) {
                d = _;
              }
              (T = l()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (_) {
            if (_ && d && typeof _.stack == "string")
              return [_.stack, d.stack];
          }
          return [null, null];
        }
      };
      e.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        e.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        e.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = e.DetermineComponentFrameRoot(), f = n[0], i = n[1];
      if (f && i) {
        var c = f.split(`
`), r = i.split(`
`);
        for (a = e = 0; e < c.length && !c[e].includes("DetermineComponentFrameRoot"); )
          e++;
        for (; a < r.length && !r[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (e === c.length || a === r.length)
          for (e = c.length - 1, a = r.length - 1; 1 <= e && 0 <= a && c[e] !== r[a]; )
            a--;
        for (; 1 <= e && 0 <= a; e--, a--)
          if (c[e] !== r[a]) {
            if (e !== 1 || a !== 1)
              do
                if (e--, a--, 0 > a || c[e] !== r[a]) {
                  var E = `
` + c[e].replace(" at new ", " at ");
                  return l.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", l.displayName)), E;
                }
              while (1 <= e && 0 <= a);
            break;
          }
      }
    } finally {
      Lf = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? Su(u) : "";
  }
  function dr(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Su(l.type);
      case 16:
        return Su("Lazy");
      case 13:
        return l.child !== t && t !== null ? Su("Suspense Fallback") : Su("Suspense");
      case 19:
        return Su("SuspenseList");
      case 0:
      case 15:
        return Zf(l.type, !1);
      case 11:
        return Zf(l.type.render, !1);
      case 1:
        return Zf(l.type, !0);
      case 31:
        return Su("Activity");
      case 30:
        return Su("ViewTransition");
      default:
        return "";
    }
  }
  function Co(l) {
    try {
      var t = "", u = null;
      do
        t += dr(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (e) {
      return `
Error generating stack: ` + e.message + `
` + e.stack;
    }
  }
  var Kf = Object.prototype.hasOwnProperty, wf = h.unstable_scheduleCallback, Jf = h.unstable_cancelCallback, sr = h.unstable_shouldYield, rr = h.unstable_requestPaint, vt = h.unstable_now, mr = h.unstable_getCurrentPriorityLevel, Ro = h.unstable_ImmediatePriority, Uo = h.unstable_UserBlockingPriority, dn = h.unstable_NormalPriority, yr = h.unstable_LowPriority, Ho = h.unstable_IdlePriority, hr = h.log, gr = h.unstable_setDisableYieldValue, sa = null, dt = null;
  function Eu(l) {
    if (typeof hr == "function" && gr(l), dt && typeof dt.setStrictMode == "function")
      try {
        dt.setStrictMode(sa, l);
      } catch {
      }
  }
  var st = Math.clz32 ? Math.clz32 : br, Sr = Math.log, Er = Math.LN2;
  function br(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Sr(l) / Er | 0) | 0;
  }
  var sn = 256, rn = 262144, mn = 4194304;
  function Wu(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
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
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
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
        return l;
    }
  }
  function yn(l, t, u) {
    var e = l.pendingLanes;
    if (e === 0) return 0;
    var a = 0, n = l.suspendedLanes, f = l.pingedLanes;
    l = l.warmLanes;
    var i = e & 134217727;
    return i !== 0 ? (e = i & ~n, e !== 0 ? a = Wu(e) : (f &= i, f !== 0 ? a = Wu(f) : u || (u = i & ~l, u !== 0 && (a = Wu(u))))) : (i = e & ~n, i !== 0 ? a = Wu(i) : f !== 0 ? a = Wu(f) : u || (u = e & ~l, u !== 0 && (a = Wu(u)))), a === 0 ? 0 : t !== 0 && t !== a && (t & n) === 0 && (n = a & -a, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : a;
  }
  function ra(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function xo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var e = 31 - st(u), a = 1 << e;
        t |= l[e], u &= ~a;
      }
    return t;
  }
  function Tr(l, t) {
    switch (l) {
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
  function Bo() {
    var l = mn;
    return mn <<= 1, (mn & 62914560) === 0 && (mn = 4194304), l;
  }
  function Wf(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function ma(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function zr(l, t, u, e, a, n) {
    var f = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var i = l.entanglements, c = l.expirationTimes, r = l.hiddenUpdates;
    for (u = f & ~u; 0 < u; ) {
      var E = 31 - st(u), T = 1 << E;
      i[E] = 0, c[E] = -1;
      var d = r[E];
      if (d !== null)
        for (r[E] = null, E = 0; E < d.length; E++) {
          var g = d[E];
          g !== null && (g.lane &= -536870913);
        }
      u &= ~T;
    }
    e !== 0 && qo(l, e, 0), n !== 0 && a === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
  }
  function qo(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var e = 31 - st(t);
    l.entangledLanes |= t, l.entanglements[e] = l.entanglements[e] | 1073741824 | u & 261930;
  }
  function Yo(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var e = 31 - st(u), a = 1 << e;
      a & t | l[e] & t && (l[e] |= t), u &= ~a;
    }
  }
  function Go(l, t) {
    var u = t & -t;
    return u = (u & 42) !== 0 ? 1 : Ff(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
  }
  function Ff(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function $f(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function jo() {
    var l = j.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : ws(l.type));
  }
  function Xo(l, t) {
    var u = j.p;
    try {
      return j.p = l, t();
    } finally {
      j.p = u;
    }
  }
  var tu = Math.random().toString(36).slice(2), Xl = "__reactFiber$" + tu, tt = "__reactProps$" + tu, be = "__reactContainer$" + tu, Qo = "__reactEvents$" + tu, _r = "__reactListeners$" + tu, Or = "__reactHandles$" + tu, Vo = "__reactResources$" + tu, ya = "__reactMarker$" + tu, hn = "__reactLoad$" + tu;
  function gn(l) {
    delete l[Xl], delete l[tt], delete l[_r], delete l[Or];
  }
  function Fu(l) {
    var t;
    if (t = l[Xl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[be] || u[Xl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = Ns(l); l !== null; ) {
            if (u = l[Xl]) return u;
            l = Ns(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function Te(l) {
    if (l = l[Xl] || l[be]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function ha(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(m(33));
  }
  function ze(l) {
    var t = l[Vo];
    return t || (t = l[Vo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Bl(l) {
    l[ya] = !0;
  }
  function Lo(l) {
    l[hn] = void 0;
  }
  var Zo = /* @__PURE__ */ new Set(), Ko = {};
  function $u(l, t) {
    _e(l, t), _e(l + "Capture", t);
  }
  function _e(l, t) {
    for (Ko[l] = t, l = 0; l < t.length; l++)
      Zo.add(t[l]);
  }
  var Ar = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), wo = {}, Jo = {};
  function Nr(l) {
    return Kf.call(Jo, l) ? !0 : Kf.call(wo, l) ? !1 : Ar.test(l) ? Jo[l] = !0 : (wo[l] = !0, !1);
  }
  var P = !1;
  function Wo() {
    var l = P;
    return P = !1, l;
  }
  function Sn(l, t, u) {
    if (Nr(t))
      if (u === null) l.removeAttribute(t);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var e = t.toLowerCase().slice(0, 5);
            if (e !== "data-" && e !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, u);
      }
  }
  function En(l, t, u) {
    if (u === null) l.removeAttribute(t);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, u);
    }
  }
  function uu(l, t, u, e) {
    if (e === null) l.removeAttribute(u);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(u);
          return;
      }
      l.setAttributeNS(t, u, e);
    }
  }
  function rt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Fo(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Dr(l, t, u) {
    var e = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof e < "u" && typeof e.get == "function" && typeof e.set == "function") {
      var a = e.get, n = e.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(f) {
          u = "" + f, n.call(this, f);
        }
      }), Object.defineProperty(l, t, {
        enumerable: e.enumerable
      }), {
        getValue: function() {
          return u;
        },
        setValue: function(f) {
          u = "" + f;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function kf(l) {
    if (!l._valueTracker) {
      var t = Fo(l) ? "checked" : "value";
      l._valueTracker = Dr(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function $o(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var u = t.getValue(), e = "";
    return l && (e = Fo(l) ? l.checked ? "true" : "false" : l.value), l = e, l !== u ? (t.setValue(l), !0) : !1;
  }
  var pr = /[\n"\\]/g;
  function _t(l) {
    return l.replace(
      pr,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function If(l, t, u, e, a, n, f, i) {
    l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + rt(t)) : l.value !== "" + rt(t) && (l.value = "" + rt(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? Pf(l, rt(l.value)) : Pf(l, rt(t)) : u != null ? Pf(l, rt(u)) : e != null && l.removeAttribute("value"), a == null && n != null && (l.defaultChecked = !!n), a != null && (l.checked = a && typeof a != "function" && typeof a != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + rt(i) : l.removeAttribute("name");
  }
  function ko(l, t, u, e, a, n, f, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        kf(l);
        return;
      }
      u = u != null ? "" + rt(u) : "", t = t != null ? "" + rt(t) : u, i || t === l.value || (l.value = t), l.defaultValue = t;
    }
    e = e ?? a, e = typeof e != "function" && typeof e != "symbol" && !!e, l.checked = i ? l.checked : !!e, l.defaultChecked = !!e, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), kf(l);
  }
  function Pf(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Oe(l, t, u, e) {
    if (l = l.options, t) {
      t = {};
      for (var a = 0; a < u.length; a++)
        t["$" + u[a]] = !0;
      for (u = 0; u < l.length; u++)
        a = t.hasOwnProperty("$" + l[u].value), l[u].selected !== a && (l[u].selected = a), a && e && (l[u].defaultSelected = !0);
    } else {
      for (u = "" + rt(u), t = null, a = 0; a < l.length; a++) {
        if (l[a].value === u) {
          l[a].selected = !0, e && (l[a].defaultSelected = !0);
          return;
        }
        t !== null || l[a].disabled || (t = l[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Io(l, t, u) {
    if (t != null && (t = "" + rt(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + rt(u) : "";
  }
  function Po(l, t, u, e) {
    if (t == null) {
      if (e != null) {
        if (u != null) throw Error(m(92));
        if (tl(e)) {
          if (1 < e.length) throw Error(m(93));
          e = e[0];
        }
        u = e;
      }
      u == null && (u = ""), t = u;
    }
    u = rt(t), l.defaultValue = u, e = l.textContent, e === u && e !== "" && e !== null && (l.value = e), kf(l);
  }
  function Ae(l, t) {
    if (t) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Mr = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function l0(l, t, u) {
    var e = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? e ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : e ? l.setProperty(t, u) : typeof u != "number" || u === 0 || Mr.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function t0(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(m(62));
    if (l = l.style, u != null) {
      for (var e in u)
        !u.hasOwnProperty(e) || t != null && t.hasOwnProperty(e) || (e.indexOf("--") === 0 ? l.setProperty(e, "") : e === "float" ? l.cssFloat = "" : l[e] = "", P = !0);
      for (var a in t)
        e = t[a], t.hasOwnProperty(a) && u[a] !== e && (l0(l, a, e), P = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && l0(l, n, t[n]);
  }
  function li(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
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
  var Cr = /* @__PURE__ */ new Map([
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
  ]), Rr = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function bn(l) {
    return Rr.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Vt() {
  }
  var ti = null;
  function ui(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ne = null, De = null;
  function u0(l) {
    var t = Te(l);
    if (t && (l = t.stateNode)) {
      var u = l[tt] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (If(
            l,
            u.value,
            u.defaultValue,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name
          ), t = u.name, u.type === "radio" && t != null) {
            for (u = l; u.parentNode; ) u = u.parentNode;
            for (u = u.querySelectorAll(
              'input[name="' + _t(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < u.length; t++) {
              var e = u[t];
              if (e !== l && e.form === l.form) {
                var a = e[tt] || null;
                if (!a) throw Error(m(90));
                If(
                  e,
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
            for (t = 0; t < u.length; t++)
              e = u[t], e.form === l.form && $o(e);
          }
          break l;
        case "textarea":
          Io(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && Oe(l, !!u.multiple, t, !1);
      }
    }
  }
  var ei = !1;
  function e0(l, t, u) {
    if (ei) return l(t, u);
    ei = !0;
    try {
      var e = l(t);
      return e;
    } finally {
      if (ei = !1, (Ne !== null || De !== null) && (Tf(), Ne && (t = Ne, l = De, De = Ne = null, u0(t), l)))
        for (t = 0; t < l.length; t++) u0(l[t]);
    }
  }
  function ga(l, t) {
    var u = l.stateNode;
    if (u === null) return null;
    var e = u[tt] || null;
    if (e === null) return null;
    u = e[t];
    l: switch (t) {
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
        (e = !e.disabled) || (l = l.type, e = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !e;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (u && typeof u != "function")
      throw Error(
        m(231, t, typeof u)
      );
    return u;
  }
  var eu = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ai = !1;
  if (eu)
    try {
      var Sa = {};
      Object.defineProperty(Sa, "passive", {
        get: function() {
          ai = !0;
        }
      }), window.addEventListener("test", Sa, Sa), window.removeEventListener("test", Sa, Sa);
    } catch {
      ai = !1;
    }
  var bu = null, ni = null, Tn = null;
  function a0() {
    if (Tn) return Tn;
    var l, t = ni, u = t.length, e, a = "value" in bu ? bu.value : bu.textContent, n = a.length;
    for (l = 0; l < u && t[l] === a[l]; l++) ;
    var f = u - l;
    for (e = 1; e <= f && t[u - e] === a[n - e]; e++) ;
    return Tn = a.slice(l, 1 < e ? 1 - e : void 0);
  }
  function zn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function _n() {
    return !0;
  }
  function n0() {
    return !1;
  }
  function kl(l) {
    function t(u, e, a, n, f) {
      this._reactName = u, this._targetInst = a, this.type = e, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (u = l[i], this[i] = u ? u(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? _n : n0, this.isPropagationStopped = n0, this;
    }
    return Z(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = _n);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = _n);
      },
      persist: function() {
      },
      isPersistent: _n
    }), t;
  }
  var Tu = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, On = kl(Tu), Ea = Z({}, Tu, { view: 0, detail: 0 }), Ur = kl(Ea), fi, ii, ba, An = Z({}, Ea, {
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
    getModifierState: oi,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== ba && (ba && l.type === "mousemove" ? (fi = l.screenX - ba.screenX, ii = l.screenY - ba.screenY) : ii = fi = 0, ba = l), fi);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ii;
    }
  }), f0 = kl(An), Hr = Z({}, An, { dataTransfer: 0 }), xr = kl(Hr), Br = Z({}, Ea, { relatedTarget: 0 }), ci = kl(Br), qr = Z({}, Tu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Yr = kl(qr), Gr = Z({}, Tu, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), jr = kl(Gr), Xr = Z({}, Tu, { data: 0 }), i0 = kl(Xr), Qr = {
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
  }, Vr = {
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
  }, Lr = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Zr(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Lr[l]) ? !!t[l] : !1;
  }
  function oi() {
    return Zr;
  }
  var Kr = Z({}, Ea, {
    key: function(l) {
      if (l.key) {
        var t = Qr[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = zn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Vr[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: oi,
    charCode: function(l) {
      return l.type === "keypress" ? zn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? zn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), wr = kl(Kr), Jr = Z({}, An, {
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
  }), c0 = kl(Jr), Wr = Z({}, Tu, { submitter: 0 }), Fr = kl(Wr), $r = Z({}, Ea, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: oi
  }), kr = kl($r), Ir = Z({}, Tu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Pr = kl(Ir), lm = Z({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), tm = kl(lm), um = Z({}, Tu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), em = kl(um), am = [9, 13, 27, 32], vi = eu && "CompositionEvent" in window, Ta = null;
  eu && "documentMode" in document && (Ta = document.documentMode);
  var nm = eu && "TextEvent" in window && !Ta, o0 = eu && (!vi || Ta && 8 < Ta && 11 >= Ta), v0 = " ", d0 = !1;
  function s0(l, t) {
    switch (l) {
      case "keyup":
        return am.indexOf(t.keyCode) !== -1;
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
  function r0(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var pe = !1;
  function fm(l, t) {
    switch (l) {
      case "compositionend":
        return r0(t);
      case "keypress":
        return t.which !== 32 ? null : (d0 = !0, v0);
      case "textInput":
        return l = t.data, l === v0 && d0 ? null : l;
      default:
        return null;
    }
  }
  function im(l, t) {
    if (pe)
      return l === "compositionend" || !vi && s0(l, t) ? (l = a0(), Tn = ni = bu = null, pe = !1, l) : null;
    switch (l) {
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
        return o0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var cm = {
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
  function m0(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!cm[l.type] : t === "textarea";
  }
  function y0(l, t, u, e) {
    Ne ? De ? De.push(e) : De = [e] : Ne = e, t = Df(t, "onChange"), 0 < t.length && (u = new On(
      "onChange",
      "change",
      null,
      u,
      e
    ), l.push({ event: u, listeners: t }));
  }
  var za = null, _a = null;
  function om(l) {
    us(l, 0);
  }
  function Nn(l) {
    var t = ha(l);
    if ($o(t)) return l;
  }
  function h0(l, t) {
    if (l === "change") return t;
  }
  var g0 = !1;
  if (eu) {
    var di;
    if (eu) {
      var si = "oninput" in document;
      if (!si) {
        var S0 = document.createElement("div");
        S0.setAttribute("oninput", "return;"), si = typeof S0.oninput == "function";
      }
      di = si;
    } else di = !1;
    g0 = di && (!document.documentMode || 9 < document.documentMode);
  }
  function E0() {
    za && (za.detachEvent("onpropertychange", b0), _a = za = null);
  }
  function b0(l) {
    if (l.propertyName === "value" && Nn(_a)) {
      var t = [];
      y0(
        t,
        _a,
        l,
        ui(l)
      ), e0(om, t);
    }
  }
  function vm(l, t, u) {
    l === "focusin" ? (E0(), za = t, _a = u, za.attachEvent("onpropertychange", b0)) : l === "focusout" && E0();
  }
  function dm(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Nn(_a);
  }
  function sm(l, t) {
    if (l === "click") return Nn(t);
  }
  function rm(l, t) {
    if (l === "input" || l === "change")
      return Nn(t);
  }
  function mm(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var mt = typeof Object.is == "function" ? Object.is : mm;
  function Oa(l, t) {
    if (mt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), e = Object.keys(t);
    if (u.length !== e.length) return !1;
    for (e = 0; e < u.length; e++) {
      var a = u[e];
      if (!Kf.call(t, a) || !mt(l[a], t[a]))
        return !1;
    }
    return !0;
  }
  function ri(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function T0(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function z0(l, t) {
    var u = T0(l);
    l = 0;
    for (var e; u; ) {
      if (u.nodeType === 3) {
        if (e = l + u.textContent.length, l <= t && e >= t)
          return { node: u, offset: t - l };
        l = e;
      }
      l: {
        for (; u; ) {
          if (u.nextSibling) {
            u = u.nextSibling;
            break l;
          }
          u = u.parentNode;
        }
        u = void 0;
      }
      u = T0(u);
    }
  }
  function _0(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _0(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function O0(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = ri(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = ri(l.document);
    }
    return t;
  }
  function mi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var ym = eu && "documentMode" in document && 11 >= document.documentMode, Me = null, yi = null, Aa = null, hi = !1;
  function A0(l, t, u) {
    var e = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    hi || Me == null || Me !== ri(e) || (e = Me, "selectionStart" in e && mi(e) ? e = { start: e.selectionStart, end: e.selectionEnd } : (e = (e.ownerDocument && e.ownerDocument.defaultView || window).getSelection(), e = {
      anchorNode: e.anchorNode,
      anchorOffset: e.anchorOffset,
      focusNode: e.focusNode,
      focusOffset: e.focusOffset
    }), Aa && Oa(Aa, e) || (Aa = e, e = Df(yi, "onSelect"), 0 < e.length && (t = new On(
      "onSelect",
      "select",
      null,
      t,
      u
    ), l.push({ event: t, listeners: e }), t.target = Me)));
  }
  function ku(l, t) {
    var u = {};
    return u[l.toLowerCase()] = t.toLowerCase(), u["Webkit" + l] = "webkit" + t, u["Moz" + l] = "moz" + t, u;
  }
  var Ce = {
    animationend: ku("Animation", "AnimationEnd"),
    animationiteration: ku("Animation", "AnimationIteration"),
    animationstart: ku("Animation", "AnimationStart"),
    transitionrun: ku("Transition", "TransitionRun"),
    transitionstart: ku("Transition", "TransitionStart"),
    transitioncancel: ku("Transition", "TransitionCancel"),
    transitionend: ku("Transition", "TransitionEnd")
  }, gi = {}, N0 = {};
  eu && (N0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ce.animationend.animation, delete Ce.animationiteration.animation, delete Ce.animationstart.animation), "TransitionEvent" in window || delete Ce.transitionend.transition);
  function Iu(l) {
    if (gi[l]) return gi[l];
    if (!Ce[l]) return l;
    var t = Ce[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in N0)
        return gi[l] = t[u];
    return l;
  }
  var D0 = Iu("animationend"), p0 = Iu("animationiteration"), M0 = Iu("animationstart"), hm = Iu("transitionrun"), gm = Iu("transitionstart"), Sm = Iu("transitioncancel"), C0 = Iu("transitionend"), R0 = /* @__PURE__ */ new Map(), Si = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Si.push("scrollEnd");
  function Ht(l, t) {
    R0.set(l, t), $u(t, [l]);
  }
  var Em = 0;
  function au(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Yt.identifierPrefix;
    var u = Em++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function U0(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, u = $e;
    if (u !== null)
      for (var e = 0; e < u.length; e++) {
        var a = l[u[e]];
        if (a != null) {
          if (a === "none") return "none";
          t = t == null ? a : t + (" " + a);
        }
      }
    return t ?? l.default;
  }
  function nu(l, t) {
    return l = U0(l), t = U0(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Dn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, Ot = [], Re = 0, Ei = 0;
  function pn() {
    for (var l = Re, t = Ei = Re = 0; t < l; ) {
      var u = Ot[t];
      Ot[t++] = null;
      var e = Ot[t];
      Ot[t++] = null;
      var a = Ot[t];
      Ot[t++] = null;
      var n = Ot[t];
      if (Ot[t++] = null, e !== null && a !== null) {
        var f = e.pending;
        f === null ? a.next = a : (a.next = f.next, f.next = a), e.pending = a;
      }
      n !== 0 && H0(u, a, n);
    }
  }
  function Mn(l, t, u, e) {
    Ot[Re++] = l, Ot[Re++] = t, Ot[Re++] = u, Ot[Re++] = e, Ei |= e, l.lanes |= e, l = l.alternate, l !== null && (l.lanes |= e);
  }
  function bi(l, t, u, e) {
    return Mn(l, t, u, e), Cn(l);
  }
  function Pu(l, t) {
    return Mn(l, null, null, t), Cn(l);
  }
  function H0(l, t, u) {
    l.lanes |= u;
    var e = l.alternate;
    e !== null && (e.lanes |= u);
    for (var a = !1, n = l.return; n !== null; )
      n.childLanes |= u, e = n.alternate, e !== null && (e.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (a = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, a && t !== null && (a = 31 - st(u), l = n.hiddenUpdates, e = l[a], e === null ? l[a] = [t] : e.push(t), t.lane = u | 536870912), n) : null;
  }
  function Cn(l) {
    if (50 < Ja)
      throw Ja = 0, bf = null, Error(m(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ue = {};
  function bm(l, t, u, e) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = e, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ut(l, t, u, e) {
    return new bm(l, t, u, e);
  }
  function Ti(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function fu(l, t) {
    var u = l.alternate;
    return u === null ? (u = ut(
      l.tag,
      t,
      l.key,
      l.mode
    ), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = t, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 1206910976, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, t = l.dependencies, u.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u;
  }
  function x0(l, t) {
    l.flags &= 1206910978;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Rn(l, t, u, e, a, n) {
    var f = 0;
    if (e = l, typeof e == "function") Ti(e) && (f = 1);
    else if (typeof e == "string")
      f = Wy(
        l,
        u,
        Qt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (e) {
        case Ut:
          return l = ut(31, u, t, a), l.elementType = Ut, l.lanes = n, l;
        case zt:
          return le(u.children, a, n, t);
        case ot:
          f = 8, a |= 24;
          break;
        case hu:
          return l = ut(12, u, t, a | 2), l.elementType = hu, l.lanes = n, l;
        case Y:
          return l = ut(13, u, t, a), l.elementType = Y, l.lanes = n, l;
        case G:
          return l = ut(19, u, t, a), l.elementType = G, l.lanes = n, l;
        case Pt:
        case v:
          return l = a | 32, l = ut(30, u, t, l), l.elementType = v, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case xl:
                f = 10;
                break l;
              case wu:
                f = 9;
                break l;
              case O:
                f = 11;
                break l;
              case ml:
                f = 14;
                break l;
              case al:
                f = 16, e = null;
                break l;
            }
          f = 29, u = Error(
            m(130, l === null ? "null" : typeof l, "")
          ), e = null;
      }
    return t = ut(f, u, t, a), t.elementType = l, t.type = e, t.lanes = n, t;
  }
  function le(l, t, u, e) {
    return l = ut(7, l, e, t), l.lanes = u, l;
  }
  function zi(l, t, u) {
    return l = ut(6, l, null, t), l.lanes = u, l;
  }
  function B0(l) {
    var t = ut(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function _i(l, t, u) {
    return t = ut(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = u, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var q0 = /* @__PURE__ */ new WeakMap();
  function At(l, t) {
    if (typeof l == "object" && l !== null) {
      var u = q0.get(l);
      return u !== void 0 ? u : (t = {
        value: l,
        source: t,
        stack: Co(t)
      }, q0.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Co(t)
    };
  }
  var He = [], xe = 0, Un = null, Na = 0, Nt = [], Dt = 0, zu = null, Lt = 1, Zt = "";
  function iu(l, t) {
    He[xe++] = Na, He[xe++] = Un, Un = l, Na = t;
  }
  function Y0(l, t, u) {
    Nt[Dt++] = Lt, Nt[Dt++] = Zt, Nt[Dt++] = zu, zu = l;
    var e = Lt;
    l = Zt;
    var a = 32 - st(e) - 1;
    e &= ~(1 << a), u += 1;
    var n = 32 - st(t) + a;
    if (30 < n) {
      var f = a - a % 5;
      n = (e & (1 << f) - 1).toString(32), e >>= f, a -= f, Lt = 1 << 32 - st(t) + a | u << a | e, Zt = n + l;
    } else
      Lt = 1 << n | u << a | e, Zt = l;
  }
  function Hn(l) {
    l.return !== null && (iu(l, 1), Y0(l, 1, 0));
  }
  function Oi(l) {
    for (; l === Un; )
      Un = He[--xe], He[xe] = null, Na = He[--xe], He[xe] = null;
    for (; l === zu; )
      zu = Nt[--Dt], Nt[Dt] = null, Zt = Nt[--Dt], Nt[Dt] = null, Lt = Nt[--Dt], Nt[Dt] = null;
  }
  function G0(l, t) {
    Nt[Dt++] = Lt, Nt[Dt++] = Zt, Nt[Dt++] = zu, Lt = t.id, Zt = t.overflow, zu = l;
  }
  var ql = null, gl = null, K = !1, _u = null, pt = !1, Ai = Error(m(519));
  function Ou(l) {
    var t = Error(
      m(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Da(At(t, l)), Ai;
  }
  function j0(l) {
    var t = l.stateNode, u = l.type, e = l.memoizedProps;
    switch (t[Xl] = l, t[tt] = e, u) {
      case "dialog":
        J("cancel", t), J("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        J("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < Fa.length; u++)
          J(Fa[u], t);
        break;
      case "source":
        J("error", t);
        break;
      case "img":
      case "image":
      case "link":
        J("error", t), J("load", t);
        break;
      case "details":
        J("toggle", t);
        break;
      case "input":
        J("invalid", t), ko(
          t,
          e.value,
          e.defaultValue,
          e.checked,
          e.defaultChecked,
          e.type,
          e.name,
          !0
        );
        break;
      case "select":
        J("invalid", t);
        break;
      case "textarea":
        J("invalid", t), Po(t, e.value, e.defaultValue, e.children);
    }
    u = e.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || e.suppressHydrationWarning === !0 || fs(t.textContent, u) ? (e.popover != null && (J("beforetoggle", t), J("toggle", t)), e.onScroll != null && J("scroll", t), e.onScrollEnd != null && J("scrollend", t), e.onClick != null && (t.onclick = Vt), t = !0) : t = !1, t || Ou(l, !0);
  }
  function xn(l) {
    for (ql = l.return; ql; )
      switch (ql.tag) {
        case 5:
        case 31:
        case 13:
          pt = !1;
          return;
        case 27:
        case 3:
          pt = !0;
          return;
        default:
          ql = ql.return;
      }
  }
  function Be(l) {
    if (l !== ql) return !1;
    if (!K) return xn(l), K = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || to(l.type, l.memoizedProps)), u = !u), u && gl && Ou(l), xn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      gl = As(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      gl = As(l);
    } else
      t === 27 ? (t = gl, Xu(l.type) ? (l = vo, vo = null, gl = l) : gl = t) : gl = ql ? Ct(l.stateNode.nextSibling) : null;
    return !0;
  }
  function te() {
    gl = ql = null, K = !1;
  }
  function Ni() {
    var l = _u;
    return l !== null && (nt === null ? nt = l : nt.push.apply(
      nt,
      l
    ), _u = null), l;
  }
  function Da(l) {
    _u === null ? _u = [l] : _u.push(l);
  }
  var Di = Xt(null), ue = null, cu = null;
  function Au(l, t, u) {
    hl(Di, t._currentValue), t._currentValue = u;
  }
  function ou(l) {
    l._currentValue = Di.current, jl(Di);
  }
  function Bn(l, t, u) {
    for (; l !== null; ) {
      var e = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, e !== null && (e.childLanes |= t)) : e !== null && (e.childLanes & t) !== t && (e.childLanes |= t), l === u) break;
      l = l.return;
    }
  }
  function pi(l, t, u, e) {
    var a = l.child;
    for (a !== null && (a.return = l); a !== null; ) {
      var n = a.dependencies;
      if (n !== null) {
        var f = a.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var i = n;
          n = a;
          for (var c = 0; c < t.length; c++)
            if (i.context === t[c]) {
              n.lanes |= u, i = n.alternate, i !== null && (i.lanes |= u), Bn(
                n.return,
                u,
                l
              ), e || (f = null);
              break l;
            }
          n = i.next;
        }
      } else if (a.tag === 18) {
        if (f = a.return, f === null) throw Error(m(341));
        f.lanes |= u, n = f.alternate, n !== null && (n.lanes |= u), Bn(f, u, l), f = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= u, f = a.alternate, f !== null && (f.lanes |= u), Bn(
          a.return,
          u,
          l
        ), f = a.child, f = f !== null ? f.sibling : null) : f = a.child;
      if (f !== null) f.return = a;
      else
        for (f = a; f !== null; ) {
          if (f === l) {
            f = null;
            break;
          }
          if (a = f.sibling, a !== null) {
            a.return = f.return, f = a;
            break;
          }
          f = f.return;
        }
      a = f;
    }
  }
  function ee(l, t, u, e) {
    l = null;
    for (var a = t, n = !1; a !== null; ) {
      if (!n) {
        if ((a.flags & 524288) !== 0) n = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var f = a.alternate;
        if (f === null) throw Error(m(387));
        if (f = f.memoizedProps, f !== null) {
          var i = a.type;
          mt(a.pendingProps.value, f.value) || (l !== null ? l.push(i) : l = [i]);
        }
      } else if (a === cn.current) {
        if (f = a.alternate, f === null) throw Error(m(387));
        f.memoizedState.memoizedState !== a.memoizedState.memoizedState && (l !== null ? l.push(fa) : l = [fa]);
      }
      a = a.return;
    }
    return l !== null && pi(
      t,
      l,
      u,
      e
    ), t.flags |= 262144, l !== null;
  }
  function qn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!mt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ae(l) {
    ue = l, cu = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Ql(l) {
    return X0(ue, l);
  }
  function Yn(l, t) {
    return ue === null && ae(l), X0(l, t);
  }
  function X0(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, cu === null) {
      if (l === null) throw Error(m(308));
      cu = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else cu = cu.next = t;
    return u;
  }
  var Tm = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(u, e) {
        l.push(e);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(u) {
        return u();
      });
    };
  }, zm = h.unstable_scheduleCallback, _m = h.unstable_NormalPriority, pl = {
    $$typeof: xl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Mi() {
    return {
      controller: new Tm(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function pa(l) {
    l.refCount--, l.refCount === 0 && zm(_m, function() {
      l.controller.abort();
    });
  }
  function Q0(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var e = t[l];
        u.indexOf(e) === -1 && u.push(e);
      }
    }
  }
  var Ma = null;
  function Om(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Ca = null, Ci = 0, ne = 0, qe = null;
  function Am(l, t) {
    if (Ca === null) {
      var u = Ca = [];
      Ci = 0, ne = wc(), qe = {
        status: "pending",
        value: void 0,
        then: function(e) {
          u.push(e);
        }
      };
    }
    return Ci++, t.then(V0, V0), t;
  }
  function V0() {
    if (--Ci === 0 && (Ma = null, Ca !== null)) {
      qe !== null && (qe.status = "fulfilled");
      var l = Ca;
      Ca = null, ne = 0, qe = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Nm(l, t) {
    var u = [], e = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        u.push(a);
      }
    };
    return l.then(
      function() {
        e.status = "fulfilled", e.value = t;
        for (var a = 0; a < u.length; a++) (0, u[a])(t);
      },
      function(a) {
        for (e.status = "rejected", e.reason = a, a = 0; a < u.length; a++)
          (0, u[a])(void 0);
      }
    ), e;
  }
  var L0 = C.S;
  C.S = function(l, t) {
    if (Bd = vt(), typeof t == "object" && t !== null && typeof t.then == "function" && Am(l, t), Ma !== null)
      for (var u = la; u !== null; )
        Q0(u, Ma), u = u.next;
    if (u = l.types, u !== null) {
      for (var e = la; e !== null; )
        Q0(e, u), e = e.next;
      if (ne !== 0) {
        e = Ma, e === null && (e = Ma = []);
        for (var a = 0; a < u.length; a++) {
          var n = u[a];
          e.indexOf(n) === -1 && e.push(n);
        }
      }
    }
    L0 !== null && L0(l, t);
  };
  var fe = Xt(null);
  function Ri() {
    var l = fe.current;
    return l !== null ? l : yl.pooledCache;
  }
  function Gn(l, t) {
    t === null ? hl(fe, fe.current) : hl(fe, t.pool);
  }
  function Z0() {
    var l = Ri();
    return l === null ? null : { parent: pl._currentValue, pool: l };
  }
  var Ye = Error(m(460)), Ui = Error(m(474)), jn = Error(m(542)), Xn = { then: function() {
  } };
  function K0(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function w0(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(Vt, Vt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, W0(l), l === void 0 && !("reason" in t) ? Error(m(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Vt, Vt);
        else {
          if (l = yl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(m(482));
          l = t, l.status = "pending", l.then(
            function(e) {
              if (t.status === "pending") {
                var a = t;
                a.status = "fulfilled", a.value = e;
              }
            },
            function(e) {
              if (t.status === "pending") {
                var a = t;
                a.status = "rejected", a.reason = e;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, W0(l), l;
        }
        throw ce = t, Ye;
    }
  }
  function ie(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (ce = u, Ye) : u;
    }
  }
  var ce = null;
  function J0() {
    if (ce === null) throw Error(m(459));
    var l = ce;
    return ce = null, l;
  }
  function W0(l) {
    if (l === Ye || l === jn)
      throw Error(m(483));
  }
  var Ge = null, Ra = 0;
  function Qn(l) {
    var t = Ra;
    return Ra += 1, Ge === null && (Ge = []), w0(Ge, l, t);
  }
  function Nu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === ll ? Error(m(525)) : (l = Object.prototype.toString.call(t), Error(
      m(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function F0(l) {
    function t(s, o) {
      if (l) {
        var y = s.deletions;
        y === null ? (s.deletions = [o], s.flags |= 16) : y.push(o);
      }
    }
    function u(s, o) {
      if (!l) return null;
      for (; o !== null; )
        t(s, o), o = o.sibling;
      return null;
    }
    function e(s) {
      for (var o = /* @__PURE__ */ new Map(); s !== null; )
        s.key === null ? o.set(s.index, s) : o.set(s.key, s), s = s.sibling;
      return o;
    }
    function a(s, o) {
      return s = fu(s, o), s.index = 0, s.sibling = null, s;
    }
    function n(s, o, y) {
      return s.index = y, l ? (y = s.alternate, y !== null ? (y = y.index, y < o ? (s.flags |= 2, o) : y) : (s.flags |= 134217730, o)) : (s.flags |= 1048576, o);
    }
    function f(s) {
      return l && s.alternate === null && (s.flags |= 134217730), s;
    }
    function i(s, o, y, b) {
      return o === null || o.tag !== 6 ? (o = zi(y, s.mode, b), o.return = s, o) : (o = a(o, y), o.return = s, o);
    }
    function c(s, o, y, b) {
      var N = y.type;
      return N === zt ? (s = E(
        s,
        o,
        y.props.children,
        b,
        y.key
      ), Nu(s, y), s) : o !== null && (o.elementType === N || typeof N == "object" && N !== null && N.$$typeof === al && ie(N) === o.type) ? (o = a(o, y.props), Nu(o, y), o.return = s, o) : (o = Rn(
        y.type,
        y.key,
        y.props,
        null,
        s.mode,
        b
      ), Nu(o, y), o.return = s, o);
    }
    function r(s, o, y, b) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== y.containerInfo || o.stateNode.implementation !== y.implementation ? (o = _i(y, s.mode, b), o.return = s, o) : (o = a(o, y.children || []), o.return = s, o);
    }
    function E(s, o, y, b, N) {
      return o === null || o.tag !== 7 ? (o = le(
        y,
        s.mode,
        b,
        N
      ), o.return = s, o) : (o = a(o, y), o.return = s, o);
    }
    function T(s, o, y) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = zi(
          "" + o,
          s.mode,
          y
        ), o.return = s, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case jt:
            return y = Rn(
              o.type,
              o.key,
              o.props,
              null,
              s.mode,
              y
            ), Nu(y, o), y.return = s, y;
          case Tt:
            return o = _i(
              o,
              s.mode,
              y
            ), o.return = s, o;
          case al:
            return o = ie(o), T(s, o, y);
        }
        if (tl(o) || H(o))
          return o = le(
            o,
            s.mode,
            y,
            null
          ), o.return = s, o;
        if (typeof o.then == "function")
          return T(s, Qn(o), y);
        if (o.$$typeof === xl)
          return T(
            s,
            Yn(s, o),
            y
          );
        Vn(s, o);
      }
      return null;
    }
    function d(s, o, y, b) {
      var N = o !== null ? o.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return N !== null ? null : i(s, o, "" + y, b);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case jt:
            return y.key === N ? c(s, o, y, b) : null;
          case Tt:
            return y.key === N ? r(s, o, y, b) : null;
          case al:
            return y = ie(y), d(s, o, y, b);
        }
        if (tl(y) || H(y))
          return N !== null ? null : E(s, o, y, b, null);
        if (typeof y.then == "function")
          return d(
            s,
            o,
            Qn(y),
            b
          );
        if (y.$$typeof === xl)
          return d(
            s,
            o,
            Yn(s, y),
            b
          );
        Vn(s, y);
      }
      return null;
    }
    function g(s, o, y, b, N) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return s = s.get(y) || null, i(o, s, "" + b, N);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case jt:
            return s = s.get(
              b.key === null ? y : b.key
            ) || null, c(o, s, b, N);
          case Tt:
            return s = s.get(
              b.key === null ? y : b.key
            ) || null, r(o, s, b, N);
          case al:
            return b = ie(b), g(
              s,
              o,
              y,
              b,
              N
            );
        }
        if (tl(b) || H(b))
          return s = s.get(y) || null, E(o, s, b, N, null);
        if (typeof b.then == "function")
          return g(
            s,
            o,
            y,
            Qn(b),
            N
          );
        if (b.$$typeof === xl)
          return g(
            s,
            o,
            y,
            Yn(o, b),
            N
          );
        Vn(o, b);
      }
      return null;
    }
    function _(s, o, y, b) {
      for (var N = null, F = null, R = o, B = o = 0, Rl = null; R !== null && B < y.length; B++) {
        R.index > B ? (Rl = R, R = null) : Rl = R.sibling;
        var $ = d(
          s,
          R,
          y[B],
          b
        );
        if ($ === null) {
          R === null && (R = Rl);
          break;
        }
        l && R && $.alternate === null && t(s, R), o = n($, o, B), F === null ? N = $ : F.sibling = $, F = $, R = Rl;
      }
      if (B === y.length)
        return u(s, R), K && iu(s, B), N;
      if (R === null) {
        for (; B < y.length; B++)
          R = T(s, y[B], b), R !== null && (o = n(
            R,
            o,
            B
          ), F === null ? N = R : F.sibling = R, F = R);
        return K && iu(s, B), N;
      }
      for (R = e(R); B < y.length; B++)
        Rl = g(
          R,
          s,
          B,
          y[B],
          b
        ), Rl !== null && (l && ($ = Rl.alternate, $ !== null && R.delete($.key === null ? B : $.key)), o = n(
          Rl,
          o,
          B
        ), F === null ? N = Rl : F.sibling = Rl, F = Rl);
      return l && R.forEach(function(Ku) {
        return t(s, Ku);
      }), K && iu(s, B), N;
    }
    function p(s, o, y, b) {
      if (y == null) throw Error(m(151));
      for (var N = null, F = null, R = o, B = o = 0, Rl = null, $ = y.next(); R !== null && !$.done; B++, $ = y.next()) {
        R.index > B ? (Rl = R, R = null) : Rl = R.sibling;
        var Ku = d(s, R, $.value, b);
        if (Ku === null) {
          R === null && (R = Rl);
          break;
        }
        l && R && Ku.alternate === null && t(s, R), o = n(Ku, o, B), F === null ? N = Ku : F.sibling = Ku, F = Ku, R = Rl;
      }
      if ($.done)
        return u(s, R), K && iu(s, B), N;
      if (R === null) {
        for (; !$.done; B++, $ = y.next())
          $ = T(s, $.value, b), $ !== null && (o = n($, o, B), F === null ? N = $ : F.sibling = $, F = $);
        return K && iu(s, B), N;
      }
      for (R = e(R); !$.done; B++, $ = y.next())
        $ = g(R, s, B, $.value, b), $ !== null && (l && (Rl = $.alternate, Rl !== null && R.delete(
          Rl.key === null ? B : Rl.key
        )), o = n($, o, B), F === null ? N = $ : F.sibling = $, F = $);
      return l && R.forEach(function(f1) {
        return t(s, f1);
      }), K && iu(s, B), N;
    }
    function L(s, o, y, b) {
      if (typeof y == "object" && y !== null && y.type === zt && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case jt:
            l: {
              for (var N = y.key; o !== null; ) {
                if (o.key === N) {
                  if (N = y.type, N === zt) {
                    if (o.tag === 7) {
                      u(
                        s,
                        o.sibling
                      ), b = a(
                        o,
                        y.props.children
                      ), Nu(b, y), b.return = s, s = b;
                      break l;
                    }
                  } else if (o.elementType === N || typeof N == "object" && N !== null && N.$$typeof === al && ie(N) === o.type) {
                    u(
                      s,
                      o.sibling
                    ), b = a(o, y.props), Nu(b, y), b.return = s, s = b;
                    break l;
                  }
                  u(s, o);
                  break;
                } else t(s, o);
                o = o.sibling;
              }
              y.type === zt ? (b = le(
                y.props.children,
                s.mode,
                b,
                y.key
              ), Nu(b, y), b.return = s, s = b) : (b = Rn(
                y.type,
                y.key,
                y.props,
                null,
                s.mode,
                b
              ), Nu(b, y), b.return = s, s = b);
            }
            return f(s);
          case Tt:
            l: {
              for (N = y.key; o !== null; ) {
                if (o.key === N)
                  if (o.tag === 4 && o.stateNode.containerInfo === y.containerInfo && o.stateNode.implementation === y.implementation) {
                    u(
                      s,
                      o.sibling
                    ), b = a(o, y.children || []), b.return = s, s = b;
                    break l;
                  } else {
                    u(s, o);
                    break;
                  }
                else t(s, o);
                o = o.sibling;
              }
              b = _i(y, s.mode, b), b.return = s, s = b;
            }
            return f(s);
          case al:
            return y = ie(y), L(
              s,
              o,
              y,
              b
            );
        }
        if (tl(y))
          return _(
            s,
            o,
            y,
            b
          );
        if (H(y)) {
          if (N = H(y), typeof N != "function") throw Error(m(150));
          return y = N.call(y), p(
            s,
            o,
            y,
            b
          );
        }
        if (typeof y.then == "function")
          return L(
            s,
            o,
            Qn(y),
            b
          );
        if (y.$$typeof === xl)
          return L(
            s,
            o,
            Yn(s, y),
            b
          );
        Vn(s, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, o !== null && o.tag === 6 ? (u(s, o.sibling), b = a(o, y), b.return = s, s = b) : (u(s, o), b = zi(y, s.mode, b), b.return = s, s = b), f(s)) : u(s, o);
    }
    return function(s, o, y, b) {
      try {
        Ra = 0;
        var N = L(
          s,
          o,
          y,
          b
        );
        return Ge = null, N;
      } catch (R) {
        if (R === Ye || R === jn) throw R;
        var F = ut(29, R, null, s.mode);
        return F.lanes = b, F.return = s, F;
      } finally {
      }
    };
  }
  var oe = F0(!0), $0 = F0(!1), Du = !1;
  function Hi(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function xi(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function pu(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Mu(l, t, u) {
    var e = l.updateQueue;
    if (e === null) return null;
    if (e = e.shared, (ul & 2) !== 0) {
      var a = e.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t, t = Cn(l), H0(l, null, u), t;
    }
    return Mn(l, e, t, u), Cn(l);
  }
  function Ua(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var e = t.lanes;
      e &= l.pendingLanes, u |= e, t.lanes = u, Yo(l, u);
    }
  }
  function Bi(l, t) {
    var u = l.updateQueue, e = l.alternate;
    if (e !== null && (e = e.updateQueue, u === e)) {
      var a = null, n = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var f = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          n === null ? a = n = f : n = n.next = f, u = u.next;
        } while (u !== null);
        n === null ? a = n = t : n = n.next = t;
      } else a = n = t;
      u = {
        baseState: e.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: n,
        shared: e.shared,
        callbacks: e.callbacks
      }, l.updateQueue = u;
      return;
    }
    l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = t : l.next = t, u.lastBaseUpdate = t;
  }
  var qi = !1;
  function Ha() {
    if (qi) {
      var l = qe;
      if (l !== null) throw l;
    }
  }
  function xa(l, t, u, e) {
    qi = !1;
    var a = l.updateQueue;
    Du = !1;
    var n = a.firstBaseUpdate, f = a.lastBaseUpdate, i = a.shared.pending;
    if (i !== null) {
      a.shared.pending = null;
      var c = i, r = c.next;
      c.next = null, f === null ? n = r : f.next = r, f = c;
      var E = l.alternate;
      E !== null && (E = E.updateQueue, i = E.lastBaseUpdate, i !== f && (i === null ? E.firstBaseUpdate = r : i.next = r, E.lastBaseUpdate = c));
    }
    if (n !== null) {
      var T = a.baseState;
      f = 0, E = r = c = null, i = n;
      do {
        var d = i.lane & -536870913, g = d !== i.lane;
        if (g ? (W & d) === d : (e & d) === d) {
          d !== 0 && d === ne && (qi = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var _ = l, p = i;
            d = t;
            var L = u;
            switch (p.tag) {
              case 1:
                if (_ = p.payload, typeof _ == "function") {
                  T = _.call(L, T, d);
                  break l;
                }
                T = _;
                break l;
              case 3:
                _.flags = _.flags & -65537 | 128;
              case 0:
                if (_ = p.payload, d = typeof _ == "function" ? _.call(L, T, d) : _, d == null) break l;
                T = Z({}, T, d);
                break l;
              case 2:
                Du = !0;
            }
          }
          d = i.callback, d !== null && (l.flags |= 64, g && (l.flags |= 8192), g = a.callbacks, g === null ? a.callbacks = [d] : g.push(d));
        } else
          g = {
            lane: d,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, E === null ? (r = E = g, c = T) : E = E.next = g, f |= d;
        if (i = i.next, i === null) {
          if (i = a.shared.pending, i === null)
            break;
          g = i, i = g.next, g.next = null, a.lastBaseUpdate = g, a.shared.pending = null;
        }
      } while (!0);
      E === null && (c = T), a.baseState = c, a.firstBaseUpdate = r, a.lastBaseUpdate = E, n === null && (a.shared.lanes = 0), qu |= f, l.lanes = f, l.memoizedState = T;
    }
  }
  function k0(l, t) {
    if (typeof l != "function")
      throw Error(m(191, l));
    l.call(t);
  }
  function I0(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        k0(u[l], t);
  }
  var Cu = Xt(null), Ln = Xt(0);
  function P0(l, t) {
    l = mu, hl(Ln, l), hl(Cu, t), mu = l | t.baseLanes;
  }
  function Yi() {
    hl(Ln, mu), hl(Cu, Cu.current);
  }
  function Gi() {
    mu = Ln.current, jl(Cu), jl(Ln);
  }
  var Vl = Xt(null), Fl = null;
  function Ru(l) {
    var t = l.alternate;
    hl(Ll, Ll.current & 1), hl(Vl, l), Fl === null && (t === null || Cu.current !== null || t.memoizedState !== null) && (Fl = l);
  }
  function ji(l) {
    hl(Ll, Ll.current), hl(Vl, l), Fl === null && (Fl = l);
  }
  function lv(l) {
    l.tag === 22 ? (hl(Ll, Ll.current), hl(Vl, l), Fl === null && (Fl = l)) : Uu();
  }
  function Uu() {
    hl(Ll, Ll.current), hl(Vl, Vl.current);
  }
  function yt(l) {
    jl(Vl), Fl === l && (Fl = null), jl(Ll);
  }
  var Ll = Xt(0);
  function Ba(l, t) {
    hl(Vl, Vl.current), hl(Ll, t);
  }
  function Xi(l) {
    jl(Ll), jl(Vl), Fl === l && (Fl = null);
  }
  function Zn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var u = t.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || co(u) || oo(u)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var vu = 0, V = null, rl = null, Ml = null, Kn = !1, je = !1, ve = !1, wn = 0, qa = 0, Xe = null, Dm = 0;
  function _l() {
    throw Error(m(321));
  }
  function Qi(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!mt(l[u], t[u])) return !1;
    return !0;
  }
  function Vi(l, t, u, e, a, n) {
    return vu = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = l === null || l.memoizedState === null ? Yv : Gv, ve = !1, n = u(e, a), ve = !1, je && (n = uv(
      t,
      u,
      e,
      a
    )), tv(l), n;
  }
  function tv(l) {
    C.H = Pn;
    var t = rl !== null && rl.next !== null;
    if (vu = 0, Ml = rl = V = null, Kn = !1, qa = 0, Xe = null, t) throw Error(m(300));
    l === null || Cl || (l = l.dependencies, l !== null && qn(l) && (Cl = !0));
  }
  function uv(l, t, u, e) {
    V = l;
    var a = 0;
    do {
      if (je && (Xe = null), qa = 0, je = !1, 25 <= a) throw Error(m(301));
      if (a += 1, Ml = rl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      C.H = Bm, n = t(u, e);
    } while (je);
    return n;
  }
  function pm() {
    var l = C.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Ya(t) : t, l = l.useState()[0], (rl !== null ? rl.memoizedState : null) !== l && (V.flags |= 1024), t;
  }
  function Li() {
    var l = wn !== 0;
    return wn = 0, l;
  }
  function Zi(l, t, u) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u;
  }
  function Ki(l) {
    if (Kn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Kn = !1;
    }
    vu = 0, Ml = rl = V = null, je = !1, qa = wn = 0, Xe = null;
  }
  function Il() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ml === null ? V.memoizedState = Ml = l : Ml = Ml.next = l, Ml;
  }
  function Al() {
    if (rl === null) {
      var l = V.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = rl.next;
    var t = Ml === null ? V.memoizedState : Ml.next;
    if (t !== null)
      Ml = t, rl = l;
    else {
      if (l === null)
        throw V.alternate === null ? Error(m(467)) : Error(m(310));
      rl = l, l = {
        memoizedState: rl.memoizedState,
        baseState: rl.baseState,
        baseQueue: rl.baseQueue,
        queue: rl.queue,
        next: null
      }, Ml === null ? V.memoizedState = Ml = l : Ml = Ml.next = l;
    }
    return Ml;
  }
  function Jn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ya(l) {
    var t = qa;
    return qa += 1, Xe === null && (Xe = []), l = w0(Xe, l, t), t = V, (Ml === null ? t.memoizedState : Ml.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? Yv : Gv), l;
  }
  function Wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Ya(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === xl) return Ql(l);
    }
    throw Error(m(438, String(l)));
  }
  function wi(l) {
    var t = null, u = V.updateQueue;
    if (u !== null && (t = u.memoCache), t == null) {
      var e = V.alternate;
      e !== null && (e = e.updateQueue, e !== null && (e = e.memoCache, e != null && (t = {
        data: e.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = Jn(), V.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), e = 0; e < l; e++)
        u[e] = Ju;
    return t.index++, u;
  }
  function du(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fn(l) {
    var t = Al();
    return Ji(t, rl, l);
  }
  function Ji(l, t, u) {
    var e = l.queue;
    if (e === null) throw Error(m(311));
    e.lastRenderedReducer = u;
    var a = l.baseQueue, n = e.pending;
    if (n !== null) {
      if (a !== null) {
        var f = a.next;
        a.next = n.next, n.next = f;
      }
      t.baseQueue = a = n, e.pending = null;
    }
    if (n = l.baseState, a === null) l.memoizedState = n;
    else {
      t = a.next;
      var i = f = null, c = null, r = t, E = !1;
      do {
        var T = r.lane & -536870913;
        if (T !== r.lane ? (W & T) === T : (vu & T) === T) {
          var d = r.revertLane;
          if (d === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }), T === ne && (E = !0);
          else if ((vu & d) === d) {
            r = r.next, d === ne && (E = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: r.revertLane,
              gesture: null,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, c === null ? (i = c = T, f = n) : c = c.next = T, V.lanes |= d, qu |= d;
          T = r.action, ve && u(n, T), n = r.hasEagerState ? r.eagerState : u(n, T);
        } else
          d = {
            lane: T,
            revertLane: r.revertLane,
            gesture: r.gesture,
            action: r.action,
            hasEagerState: r.hasEagerState,
            eagerState: r.eagerState,
            next: null
          }, c === null ? (i = c = d, f = n) : c = c.next = d, V.lanes |= T, qu |= T;
        r = r.next;
      } while (r !== null && r !== t);
      if (c === null ? f = n : c.next = i, !mt(n, l.memoizedState) && (Cl = !0, E && (u = qe, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = f, l.baseQueue = c, e.lastRenderedState = n;
    }
    return a === null && (e.lanes = 0), [l.memoizedState, e.dispatch];
  }
  function Wi(l) {
    var t = Al(), u = t.queue;
    if (u === null) throw Error(m(311));
    u.lastRenderedReducer = l;
    var e = u.dispatch, a = u.pending, n = t.memoizedState;
    if (a !== null) {
      u.pending = null;
      var f = a = a.next;
      do
        n = l(n, f.action), f = f.next;
      while (f !== a);
      mt(n, t.memoizedState) || (Cl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, e];
  }
  function ev(l, t, u) {
    var e = V, a = Al(), n = K;
    if (n) {
      if (u === void 0) throw Error(m(407));
      u = u();
    } else u = t();
    var f = !mt(
      (rl || a).memoizedState,
      u
    );
    if (f && (a.memoizedState = u, Cl = !0), a = a.queue, ki(fv.bind(null, e, a, l), [
      l
    ]), l = a.getSnapshot !== t || f || Ml !== null && (Ml.memoizedState.tag & 1) !== 0, Qe(
      l ? 9 : 8,
      { destroy: void 0 },
      nv.bind(null, e, a, u, t),
      null
    ), l) {
      if (e.flags |= 2048, yl === null) throw Error(m(349));
      n || (vu & 127) !== 0 || av(e, t, u);
    }
    return u;
  }
  function av(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = V.updateQueue, t === null ? (t = Jn(), V.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function nv(l, t, u, e) {
    t.value = u, t.getSnapshot = e, iv(t) && cv(l);
  }
  function fv(l, t, u) {
    return u(function() {
      iv(t) && cv(l);
    });
  }
  function iv(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !mt(l, u);
    } catch {
      return !0;
    }
  }
  function cv(l) {
    var t = Pu(l, 2);
    t !== null && ft(t, l, 2);
  }
  function Fi(l) {
    var t = Il();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), ve) {
        Eu(!0);
        try {
          u();
        } finally {
          Eu(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: du,
      lastRenderedState: l
    }, t;
  }
  function ov(l, t, u, e) {
    return l.baseState = u, Ji(
      l,
      rl,
      typeof e == "function" ? e : du
    );
  }
  function Mm(l, t, u, e, a) {
    if (In(l)) throw Error(m(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: a,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          n.listeners.push(f);
        }
      };
      C.T !== null ? u(!0) : n.isTransition = !1, e(n), u = t.pending, u === null ? (n.next = t.pending = n, vv(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function vv(l, t) {
    var u = t.action, e = t.payload, a = l.state;
    if (t.isTransition) {
      var n = C.T, f = {};
      f.types = n !== null ? n.types : null, C.T = f;
      try {
        var i = u(a, e), c = C.S;
        c !== null && c(f, i), dv(l, t, i);
      } catch (r) {
        $i(l, t, r);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), C.T = n;
      }
    } else
      try {
        n = u(a, e), dv(l, t, n);
      } catch (r) {
        $i(l, t, r);
      }
  }
  function dv(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(e) {
        sv(l, t, e);
      },
      function(e) {
        return $i(l, t, e);
      }
    ) : sv(l, t, u);
  }
  function sv(l, t, u) {
    t.status = "fulfilled", t.value = u, rv(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, vv(l, u)));
  }
  function $i(l, t, u) {
    var e = l.pending;
    if (l.pending = null, e !== null) {
      e = e.next;
      do
        t.status = "rejected", t.reason = u, rv(t), t = t.next;
      while (t !== e);
    }
    l.action = null;
  }
  function rv(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function mv(l, t) {
    return t;
  }
  function yv(l, t) {
    if (K) {
      var u = yl.formState;
      if (u !== null) {
        l: {
          var e = V;
          if (K) {
            if (gl) {
              t: {
                for (var a = gl, n = pt; a.nodeType !== 8; ) {
                  if (!n) {
                    a = null;
                    break t;
                  }
                  if (a = Ct(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break t;
                  }
                }
                n = a.data, a = n === "F!" || n === "F" ? a : null;
              }
              if (a) {
                gl = Ct(
                  a.nextSibling
                ), e = a.data === "F!";
                break l;
              }
            }
            Ou(e);
          }
          e = !1;
        }
        e && (t = u[0]);
      }
    }
    return u = Il(), u.memoizedState = u.baseState = t, e = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: mv,
      lastRenderedState: t
    }, u.queue = e, u = xv.bind(
      null,
      V,
      e
    ), e.dispatch = u, e = Fi(!1), n = uc.bind(
      null,
      V,
      !1,
      e.queue
    ), e = Il(), a = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, e.queue = a, u = Mm.bind(
      null,
      V,
      a,
      n,
      u
    ), a.dispatch = u, e.memoizedState = l, [t, u, !1];
  }
  function hv(l) {
    var t = Al();
    return gv(t, rl, l);
  }
  function gv(l, t, u) {
    if (t = Ji(
      l,
      t,
      mv
    )[0], l = Fn(du)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var e = Ya(t);
      } catch (f) {
        throw f === Ye ? jn : f;
      }
    else e = t;
    t = Al();
    var a = t.queue, n = a.dispatch;
    return u !== t.memoizedState && (V.flags |= 2048, Qe(
      9,
      { destroy: void 0 },
      Cm.bind(null, a, u),
      null
    )), [e, n, l];
  }
  function Cm(l, t) {
    l.action = t;
  }
  function Sv(l) {
    var t = Al(), u = rl;
    if (u !== null)
      return gv(t, u, l);
    Al(), t = t.memoizedState, u = Al();
    var e = u.queue.dispatch;
    return u.memoizedState = l, [t, e, !1];
  }
  function Qe(l, t, u, e) {
    return l = { tag: l, create: u, deps: e, inst: t, next: null }, t = V.updateQueue, t === null && (t = Jn(), V.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (e = u.next, u.next = l, l.next = e, t.lastEffect = l), l;
  }
  function Ev() {
    return Al().memoizedState;
  }
  function $n(l, t, u, e) {
    var a = Il();
    V.flags |= l, a.memoizedState = Qe(
      1 | t,
      { destroy: void 0 },
      u,
      e === void 0 ? null : e
    );
  }
  function kn(l, t, u, e) {
    var a = Al();
    e = e === void 0 ? null : e;
    var n = a.memoizedState.inst;
    rl !== null && e !== null && Qi(e, rl.memoizedState.deps) ? a.memoizedState = Qe(t, n, u, e) : (V.flags |= l, a.memoizedState = Qe(
      1 | t,
      n,
      u,
      e
    ));
  }
  function bv(l, t) {
    $n(8390656, 8, l, t);
  }
  function ki(l, t) {
    kn(2048, 8, l, t);
  }
  function Rm(l) {
    V.flags |= 4;
    var t = V.updateQueue;
    if (t === null)
      t = Jn(), V.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function Tv(l) {
    var t = Al().memoizedState;
    return Rm({ ref: t, nextImpl: l }), function() {
      if ((ul & 2) !== 0) throw Error(m(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function zv(l, t) {
    return kn(4, 2, l, t);
  }
  function _v(l, t) {
    return kn(4, 4, l, t);
  }
  function Ov(l, t) {
    if (typeof t == "function") {
      l = l();
      var u = t(l);
      return function() {
        typeof u == "function" ? u() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Av(l, t, u) {
    u = u != null ? u.concat([l]) : null, kn(4, 4, Ov.bind(null, t, l), u);
  }
  function Ii() {
  }
  function Nv(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var e = u.memoizedState;
    return t !== null && Qi(t, e[1]) ? e[0] : (u.memoizedState = [l, t], l);
  }
  function Dv(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var e = u.memoizedState;
    if (t !== null && Qi(t, e[1]))
      return e[0];
    if (e = l(), ve) {
      Eu(!0);
      try {
        l();
      } finally {
        Eu(!1);
      }
    }
    return u.memoizedState = [e, t], e;
  }
  function Pi(l, t, u) {
    return u === void 0 || (vu & 1073741824) !== 0 && (W & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = Yd(), V.lanes |= l, qu |= l, u);
  }
  function pv(l, t, u, e) {
    return mt(u, t) ? u : Cu.current !== null ? (l = Pi(l, u, e), mt(l, t) || (Cl = !0), l) : (vu & 106) === 0 || (vu & 1073741824) !== 0 && (W & 261930) === 0 ? (Cl = !0, l.memoizedState = u) : (l = Yd(), V.lanes |= l, qu |= l, t);
  }
  function Mv(l, t, u, e, a) {
    var n = j.p;
    j.p = n !== 0 && 8 > n ? n : 8;
    var f = C.T, i = {};
    i.types = f !== null ? f.types : null, C.T = i, uc(l, !1, t, u);
    try {
      var c = a(), r = C.S;
      if (r !== null && r(i, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var E = Nm(
          c,
          e
        );
        Ga(
          l,
          t,
          E,
          Et(l)
        );
      } else
        Ga(
          l,
          t,
          e,
          Et(l)
        );
    } catch (T) {
      Ga(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        Et()
      );
    } finally {
      j.p = n, f !== null && i.types !== null && (f.types = i.types), C.T = f;
    }
  }
  function Um() {
  }
  function lc(l, t, u, e) {
    if (l.tag !== 5) throw Error(m(476));
    var a = Cv(l).queue;
    Mv(
      l,
      a,
      t,
      lu,
      u === null ? Um : function() {
        return Rv(l), u(e);
      }
    );
  }
  function Cv(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: lu,
      baseState: lu,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: du,
        lastRenderedState: lu
      },
      next: null
    };
    var u = {};
    return t.next = {
      memoizedState: u,
      baseState: u,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: du,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Rv(l) {
    var t = Cv(l);
    t.next === null && (t = l.alternate.memoizedState), Ga(
      l,
      t.next.queue,
      {},
      Et()
    );
  }
  function tc() {
    return Ql(fa);
  }
  function Uv() {
    return Al().memoizedState;
  }
  function Hv() {
    return Al().memoizedState;
  }
  function Hm(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = Et();
          l = pu(u);
          var e = Mu(t, l, u);
          e !== null && (ft(e, t, u), Ua(e, t, u)), t = { cache: Mi() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function xm(l, t, u) {
    var e = Et();
    u = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, In(l) ? Bv(t, u) : (u = bi(l, t, u, e), u !== null && (ft(u, l, e), qv(u, t, e)));
  }
  function xv(l, t, u) {
    var e = Et();
    Ga(l, t, u, e);
  }
  function Ga(l, t, u, e) {
    var a = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (In(l)) Bv(t, a);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, i = n(f, u);
          if (a.hasEagerState = !0, a.eagerState = i, mt(i, f))
            return Mn(l, t, a, 0), yl === null && pn(), !1;
        } catch {
        } finally {
        }
      if (u = bi(l, t, a, e), u !== null)
        return ft(u, l, e), qv(u, t, e), !0;
    }
    return !1;
  }
  function uc(l, t, u, e) {
    if (e = {
      lane: 2,
      revertLane: wc(),
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, In(l)) {
      if (t) throw Error(m(479));
    } else
      t = bi(
        l,
        u,
        e,
        2
      ), t !== null && ft(t, l, 2);
  }
  function In(l) {
    var t = l.alternate;
    return l === V || t !== null && t === V;
  }
  function Bv(l, t) {
    je = Kn = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function qv(l, t, u) {
    if ((u & 4194048) !== 0) {
      var e = t.lanes;
      e &= l.pendingLanes, u |= e, t.lanes = u, Yo(l, u);
    }
  }
  var Pn = {
    readContext: Ql,
    use: Wn,
    useCallback: _l,
    useContext: _l,
    useEffect: _l,
    useImperativeHandle: _l,
    useLayoutEffect: _l,
    useInsertionEffect: _l,
    useMemo: _l,
    useReducer: _l,
    useRef: _l,
    useState: _l,
    useDebugValue: _l,
    useDeferredValue: _l,
    useTransition: _l,
    useSyncExternalStore: _l,
    useId: _l,
    useHostTransitionStatus: _l,
    useFormState: _l,
    useActionState: _l,
    useOptimistic: _l,
    useMemoCache: _l,
    useCacheRefresh: _l,
    useEffectEvent: _l
  }, Yv = {
    readContext: Ql,
    use: Wn,
    useCallback: function(l, t) {
      return Il().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Ql,
    useEffect: bv,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, $n(
        4194308,
        4,
        Ov.bind(null, t, l),
        u
      );
    },
    useLayoutEffect: function(l, t) {
      return $n(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      $n(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var u = Il();
      t = t === void 0 ? null : t;
      var e = l();
      if (ve) {
        Eu(!0);
        try {
          l();
        } finally {
          Eu(!1);
        }
      }
      return u.memoizedState = [e, t], e;
    },
    useReducer: function(l, t, u) {
      var e = Il();
      if (u !== void 0) {
        var a = u(t);
        if (ve) {
          Eu(!0);
          try {
            u(t);
          } finally {
            Eu(!1);
          }
        }
      } else a = t;
      return e.memoizedState = e.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: a
      }, e.queue = l, l = l.dispatch = xm.bind(
        null,
        V,
        l
      ), [e.memoizedState, l];
    },
    useRef: function(l) {
      var t = Il();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Fi(l);
      var t = l.queue, u = xv.bind(null, V, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = Il();
      return Pi(u, l, t);
    },
    useTransition: function() {
      var l = Fi(!1);
      return l = Mv.bind(
        null,
        V,
        l.queue,
        !0,
        !1
      ), Il().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, u) {
      var e = V, a = Il();
      if (K) {
        if (u === void 0)
          throw Error(m(407));
        u = u();
      } else {
        if (u = t(), yl === null)
          throw Error(m(349));
        (W & 127) !== 0 || av(e, t, u);
      }
      a.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return a.queue = n, bv(fv.bind(null, e, n, l), [
        l
      ]), e.flags |= 2048, Qe(
        9,
        { destroy: void 0 },
        nv.bind(
          null,
          e,
          n,
          u,
          t
        ),
        null
      ), u;
    },
    useId: function() {
      var l = Il(), t = yl.identifierPrefix;
      if (K) {
        var u = Zt, e = Lt;
        u = (e & ~(1 << 32 - st(e) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = wn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = Dm++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: tc,
    useFormState: yv,
    useActionState: yv,
    useOptimistic: function(l) {
      var t = Il();
      t.memoizedState = t.baseState = l;
      var u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = u, t = uc.bind(
        null,
        V,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: wi,
    useCacheRefresh: function() {
      return Il().memoizedState = Hm.bind(
        null,
        V
      );
    },
    useEffectEvent: function(l) {
      var t = Il(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((ul & 2) !== 0)
          throw Error(m(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Gv = {
    readContext: Ql,
    use: Wn,
    useCallback: Nv,
    useContext: Ql,
    useEffect: ki,
    useImperativeHandle: Av,
    useInsertionEffect: zv,
    useLayoutEffect: _v,
    useMemo: Dv,
    useReducer: Fn,
    useRef: Ev,
    useState: function() {
      return Fn(du);
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = Al();
      return pv(
        u,
        rl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fn(du)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Ya(l),
        t
      ];
    },
    useSyncExternalStore: ev,
    useId: Uv,
    useHostTransitionStatus: tc,
    useFormState: hv,
    useActionState: hv,
    useOptimistic: function(l, t) {
      var u = Al();
      return ov(u, rl, l, t);
    },
    useMemoCache: wi,
    useCacheRefresh: Hv,
    useEffectEvent: Tv
  }, Bm = {
    readContext: Ql,
    use: Wn,
    useCallback: Nv,
    useContext: Ql,
    useEffect: ki,
    useImperativeHandle: Av,
    useInsertionEffect: zv,
    useLayoutEffect: _v,
    useMemo: Dv,
    useReducer: Wi,
    useRef: Ev,
    useState: function() {
      return Wi(du);
    },
    useDebugValue: Ii,
    useDeferredValue: function(l, t) {
      var u = Al();
      return rl === null ? Pi(u, l, t) : pv(
        u,
        rl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wi(du)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Ya(l),
        t
      ];
    },
    useSyncExternalStore: ev,
    useId: Uv,
    useHostTransitionStatus: tc,
    useFormState: Sv,
    useActionState: Sv,
    useOptimistic: function(l, t) {
      var u = Al();
      return rl !== null ? ov(u, rl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: wi,
    useCacheRefresh: Hv,
    useEffectEvent: Tv
  };
  function ec(l, t, u, e) {
    t = l.memoizedState, u = u(e, t), u = u == null ? t : Z({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var ac = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var e = Et(), a = pu(e);
      a.payload = t, u != null && (a.callback = u), t = Mu(l, a, e), t !== null && (ft(t, l, e), Ua(t, l, e));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var e = Et(), a = pu(e);
      a.tag = 1, a.payload = t, u != null && (a.callback = u), t = Mu(l, a, e), t !== null && (ft(t, l, e), Ua(t, l, e));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = Et(), e = pu(u);
      e.tag = 2, t != null && (e.callback = t), t = Mu(l, e, u), t !== null && (ft(t, l, u), Ua(t, l, u));
    }
  };
  function jv(l, t, u, e, a, n, f) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(e, n, f) : t.prototype && t.prototype.isPureReactComponent ? !Oa(u, e) || !Oa(a, n) : !0;
  }
  function Xv(l, t, u, e) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, e), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, e), t.state !== l && ac.enqueueReplaceState(t, t.state, null);
  }
  function de(l, t) {
    var u = t;
    if ("ref" in t) {
      u = {};
      for (var e in t)
        e !== "ref" && (u[e] = t[e]);
    }
    if (l = l.defaultProps) {
      u === t && (u = Z({}, u));
      for (var a in l)
        u[a] === void 0 && (u[a] = l[a]);
    }
    return u;
  }
  function Qv(l) {
    Dn(l);
  }
  function Vv(l) {
    console.error(l);
  }
  function Lv(l) {
    Dn(l);
  }
  function lf(l, t) {
    try {
      var u = l.onUncaughtError;
      u(t.value, { componentStack: t.stack });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function Zv(l, t, u) {
    try {
      var e = l.onCaughtError;
      e(u.value, {
        componentStack: u.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function nc(l, t, u) {
    return u = pu(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      lf(l, t);
    }, u;
  }
  function Kv(l) {
    return l = pu(l), l.tag = 3, l;
  }
  function wv(l, t, u, e) {
    var a = u.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var n = e.value;
      l.payload = function() {
        return a(n);
      }, l.callback = function() {
        Zv(t, u, e);
      };
    }
    var f = u.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (l.callback = function() {
      Zv(t, u, e), typeof a != "function" && (Yu === null ? Yu = /* @__PURE__ */ new Set([this]) : Yu.add(this));
      var i = e.stack;
      this.componentDidCatch(e.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function qm(l, t, u, e, a) {
    if (u.flags |= 32768, e !== null && typeof e == "object" && typeof e.then == "function") {
      if (t = u.alternate, t !== null && ee(
        t,
        u,
        a,
        !0
      ), u = Vl.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return Fl === null ? zf() : u.alternate === null && Ol === 0 && (Ol = 3), u.flags &= -257, u.flags |= 65536, u.lanes = a, e === Xn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([e]) : t.add(e), Lc(l, e, a)), !1;
          case 22:
            return u.flags |= 65536, e === Xn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([e])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([e]) : u.add(e)), Lc(l, e, a)), !1;
        }
        throw Error(m(435, u.tag));
      }
      return Lc(l, e, a), zf(), !1;
    }
    if (K)
      return t = Vl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = a, e !== Ai && (l = Error(m(422), { cause: e }), Da(At(l, u)))) : (e !== Ai && (t = Error(m(423), {
        cause: e
      }), Da(
        At(t, u)
      )), l = l.current.alternate, l.flags |= 65536, a &= -a, l.lanes |= a, e = At(e, u), a = nc(
        l.stateNode,
        e,
        a
      ), Bi(l, a), Ol !== 4 && (Ol = 2)), !1;
    var n = Error(m(520), { cause: e });
    if (n = At(n, u), wa === null ? wa = [n] : wa.push(n), Ol !== 4 && (Ol = 2), t === null) return !0;
    e = At(e, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = a & -a, u.lanes |= l, l = nc(u.stateNode, e, l), Bi(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Yu === null || !Yu.has(n))))
            return u.flags |= 65536, a &= -a, u.lanes |= a, a = Kv(a), wv(
              a,
              l,
              u,
              e
            ), Bi(u, a), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var fc = Error(m(461)), Cl = !1;
  function Hl(l, t, u, e) {
    t.child = l === null ? $0(t, null, u, e) : oe(
      t,
      l.child,
      u,
      e
    );
  }
  function Jv(l, t, u, e, a) {
    u = u.render;
    var n = t.ref;
    if ("ref" in e) {
      var f = {};
      for (var i in e)
        i !== "ref" && (f[i] = e[i]);
    } else f = e;
    return ae(t), e = Vi(
      l,
      t,
      u,
      f,
      n,
      a
    ), i = Li(), l !== null && !Cl ? (Zi(l, t, a), su(l, t, a)) : (K && i && Hn(t), t.flags |= 1, Hl(l, t, e, a), t.child);
  }
  function Wv(l, t, u, e, a) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !Ti(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, Fv(
        l,
        t,
        n,
        e,
        a
      )) : (l = Rn(
        u.type,
        null,
        e,
        t,
        t.mode,
        a
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !mc(l, a)) {
      var f = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : Oa, u(f, e) && l.ref === t.ref)
        return su(l, t, a);
    }
    return t.flags |= 1, l = fu(n, e), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Fv(l, t, u, e, a) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Oa(n, e) && l.ref === t.ref)
        if (Cl = !1, t.pendingProps = e = n, mc(l, a))
          (l.flags & 131072) !== 0 && (Cl = !0);
        else
          return t.lanes = l.lanes, su(l, t, a);
    }
    return ic(
      l,
      t,
      u,
      e,
      a
    );
  }
  function $v(l, t, u, e) {
    var a = e.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | u : u, l !== null) {
          for (e = t.child = l.child, a = 0; e !== null; )
            a = a | e.lanes | e.childLanes, e = e.sibling;
          e = a & ~n;
        } else e = 0, t.child = null;
        return kv(
          l,
          t,
          n,
          u,
          e
        );
      }
      if ((u & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Gn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? P0(t, n) : Yi(), lv(t);
      else
        return e = t.lanes = 536870912, kv(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          e
        );
    } else
      n !== null ? (Gn(t, n.cachePool), P0(t, n), Uu(), t.memoizedState = null) : (l !== null && Gn(t, null), Yi(), Uu());
    return Hl(l, t, a, u), t.child;
  }
  function ja(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function kv(l, t, u, e, a) {
    var n = Ri();
    return n = n === null ? null : { parent: pl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Gn(t, null), Yi(), lv(t), l !== null && ee(l, t, e, !0), t.childLanes = a, null;
  }
  function tf(l, t) {
    return t = uf(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Iv(l, t, u) {
    return oe(t, l.child, null, u), l = tf(t, t.pendingProps), l.flags |= 2, yt(t), t.memoizedState = null, l;
  }
  function Ym(l, t, u) {
    var e = t.pendingProps, a = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (K) {
        if (e.mode === "hidden")
          return l = tf(t, e), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, ja(null, l);
        if (ji(t), (l = gl) ? (l = Os(
          l,
          pt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: zu !== null ? { id: Lt, overflow: Zt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = B0(l), u.return = t, t.child = u, ql = t, gl = null)) : l = null, l === null) throw Ou(t);
        return t.lanes = 536870912, null;
      }
      return tf(t, e);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (ji(t), a)
        if (t.flags & 256)
          t.flags &= -257, t = Iv(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(m(558));
      else if (Cl || ee(l, t, u, !1), a = (u & l.childLanes) !== 0, Cl || a) {
        if (Cu.current === null) {
          if (e = yl, e !== null && (f = Go(e, u), f !== 0 && f !== n.retryLane))
            throw n.retryLane = f, Pu(l, f), ft(e, l, f), fc;
          zf();
        }
        t = Iv(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, gl = Ct(f.nextSibling), ql = t, K = !0, _u = null, pt = !1, l !== null && G0(t, l), t = tf(t, e), t.flags |= 134221824;
      return t;
    }
    return l = fu(l.child, {
      mode: e.mode,
      children: e.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Ve(l, t) {
    var u = t.ref;
    if (u === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(m(284));
      (l === null || l.ref !== u) && (t.flags |= 4194816);
    }
  }
  function ic(l, t, u, e, a) {
    return ae(t), u = Vi(
      l,
      t,
      u,
      e,
      void 0,
      a
    ), e = Li(), l !== null && !Cl ? (Zi(l, t, a), su(l, t, a)) : (K && e && Hn(t), t.flags |= 1, Hl(l, t, u, a), t.child);
  }
  function Pv(l, t, u, e, a, n) {
    return ae(t), t.updateQueue = null, u = uv(
      t,
      e,
      u,
      a
    ), tv(l), e = Li(), l !== null && !Cl ? (Zi(l, t, n), su(l, t, n)) : (K && e && Hn(t), t.flags |= 1, Hl(l, t, u, n), t.child);
  }
  function ld(l, t, u, e, a) {
    if (ae(t), t.stateNode === null) {
      var n = Ue, f = u.contextType;
      typeof f == "object" && f !== null && (n = Ql(f)), n = new u(e, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ac, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = e, n.state = t.memoizedState, n.refs = {}, Hi(t), f = u.contextType, n.context = typeof f == "object" && f !== null ? Ql(f) : Ue, n.state = t.memoizedState, f = u.getDerivedStateFromProps, typeof f == "function" && (ec(
        t,
        u,
        f,
        e
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && ac.enqueueReplaceState(n, n.state, null), xa(t, e, n, a), Ha(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, c = de(u, i);
      n.props = c;
      var r = n.context, E = u.contextType;
      f = Ue, typeof E == "object" && E !== null && (f = Ql(E));
      var T = u.getDerivedStateFromProps;
      E = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || r !== f) && Xv(
        t,
        n,
        e,
        f
      ), Du = !1;
      var d = t.memoizedState;
      n.state = d, xa(t, e, n, a), Ha(), r = t.memoizedState, i || d !== r || Du ? (typeof T == "function" && (ec(
        t,
        u,
        T,
        e
      ), r = t.memoizedState), (c = Du || jv(
        t,
        u,
        c,
        e,
        d,
        r,
        f
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = e, t.memoizedState = r), n.props = e, n.state = r, n.context = f, e = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !1);
    } else {
      n = t.stateNode, xi(l, t), f = t.memoizedProps, E = de(u, f), n.props = E, T = t.pendingProps, d = n.context, r = u.contextType, c = Ue, typeof r == "object" && r !== null && (c = Ql(r)), i = u.getDerivedStateFromProps, (r = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== T || d !== c) && Xv(
        t,
        n,
        e,
        c
      ), Du = !1, d = t.memoizedState, n.state = d, xa(t, e, n, a), Ha();
      var g = t.memoizedState;
      f !== T || d !== g || Du || l !== null && l.dependencies !== null && qn(l.dependencies) ? (typeof i == "function" && (ec(
        t,
        u,
        i,
        e
      ), g = t.memoizedState), (E = Du || jv(
        t,
        u,
        E,
        e,
        d,
        g,
        c
      ) || l !== null && l.dependencies !== null && qn(l.dependencies)) ? (r || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(e, g, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        e,
        g,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), t.memoizedProps = e, t.memoizedState = g), n.props = e, n.state = g, n.context = c, e = E) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), e = !1);
    }
    return n = e, Ve(l, t), e = (t.flags & 128) !== 0, n || e ? (n = t.stateNode, u = e && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && e ? (t.child = oe(
      t,
      l.child,
      null,
      a
    ), t.child = oe(
      t,
      null,
      u,
      a
    )) : Hl(l, t, u, a), t.memoizedState = n.state, l = t.child) : l = su(
      l,
      t,
      a
    ), l;
  }
  function td(l, t, u, e) {
    return te(), t.flags |= 256, Hl(l, t, u, e), t.child;
  }
  var cc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function oc(l) {
    return { baseLanes: l, cachePool: Z0() };
  }
  function vc(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= St), l;
  }
  function ud(l, t, u) {
    var e = t.pendingProps, a = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (Ll.current & 2) !== 0), f && (a = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (K) {
        if (a ? Ru(t) : Uu(), (l = gl) ? (l = Os(
          l,
          pt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: zu !== null ? { id: Lt, overflow: Zt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = B0(l), u.return = t, t.child = u, ql = t, gl = null)) : l = null, l === null) throw Ou(t);
        return oo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = e.children, e = e.fallback, a ? (Uu(), a = t.mode, n = uf(
        { mode: "hidden", children: n },
        a
      ), e = le(
        e,
        a,
        u,
        null
      ), n.return = t, e.return = t, n.sibling = e, t.child = n, e = t.child, e.memoizedState = oc(u), e.childLanes = vc(
        l,
        f,
        u
      ), t.memoizedState = cc, ja(null, e)) : (Ru(t), dc(t, n));
    }
    var i = l.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if (c !== null)
        return Gm(
          l,
          t,
          n,
          f,
          e,
          c,
          i,
          u
        );
    }
    return a ? (Uu(), a = e.fallback, n = t.mode, i = l.child, c = i.sibling, e = fu(i, {
      mode: "hidden",
      children: e.children
    }), e.subtreeFlags = i.subtreeFlags & 1206910976, c !== null ? a = fu(c, a) : (a = le(
      a,
      n,
      u,
      null
    ), a.flags |= 2), a.return = t, e.return = t, e.sibling = a, t.child = e, ja(null, e), e = t.child, a = l.child.memoizedState, a === null ? a = oc(u) : (n = a.cachePool, n !== null ? (i = pl._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = Z0(), a = {
      baseLanes: a.baseLanes | u,
      cachePool: n
    }), e.memoizedState = a, e.childLanes = vc(
      l,
      f,
      u
    ), t.memoizedState = cc, ja(l.child, e)) : (Ru(t), u = l.child, l = u.sibling, u = fu(u, {
      mode: "visible",
      children: e.children
    }), u.return = t, u.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function dc(l, t) {
    return t = uf(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function uf(l, t) {
    return l = ut(22, l, null, t), l.lanes = 0, l;
  }
  function ef(l, t, u) {
    return oe(t, l.child, null, u), l = dc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Gm(l, t, u, e, a, n, f, i) {
    if (u)
      return t.flags & 256 ? (Ru(t), t.flags &= -257, ef(
        l,
        t,
        i
      )) : t.memoizedState !== null ? (Uu(), t.child = l.child, t.flags |= 128, null) : (Uu(), n = a.fallback, f = t.mode, a = uf(
        { mode: "visible", children: a.children },
        f
      ), n = le(
        n,
        f,
        i,
        null
      ), n.flags |= 2, a.return = t, n.return = t, a.sibling = n, t.child = a, oe(t, l.child, null, i), a = t.child, a.memoizedState = oc(i), a.childLanes = vc(
        l,
        e,
        i
      ), t.memoizedState = cc, ja(null, a));
    if (Ru(t), oo(n)) {
      if (e = n.nextSibling && n.nextSibling.dataset, e) var c = e.dgst;
      return e = c, e !== "" && (a = Error(m(419)), a.stack = "", a.digest = e, Da({ value: a, source: null, stack: null })), ef(
        l,
        t,
        i
      );
    }
    if (Cl || ee(l, t, i, !1), e = (i & l.childLanes) !== 0, Cl || e) {
      if (Cu.current !== null)
        return ef(
          l,
          t,
          i
        );
      if (e = yl, e !== null && (a = Go(
        e,
        i
      ), a !== 0 && a !== f.retryLane))
        throw f.retryLane = a, Pu(l, a), ft(e, l, a), fc;
      return co(n) || zf(), ef(
        l,
        t,
        i
      );
    }
    return co(n) ? (t.flags |= 192, t.child = l.child, null) : (l = f.treeContext, gl = Ct(n.nextSibling), ql = t, K = !0, _u = null, pt = !1, l !== null && G0(t, l), t = dc(
      t,
      a.children
    ), t.flags |= 134221824, t);
  }
  function ed(l, t, u) {
    l.lanes |= t;
    var e = l.alternate;
    e !== null && (e.lanes |= t), Bn(l.return, t, u);
  }
  function ad(l) {
    for (var t = null; l !== null; ) {
      var u = l.alternate;
      u !== null && Zn(u) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function af(l, t, u, e, a, n) {
    var f = l.memoizedState;
    f === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: e,
      tail: u,
      tailMode: a,
      treeForkCount: n
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = e, f.tail = u, f.tailMode = a, f.treeForkCount = n);
  }
  function sc(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function rc(l, t, u) {
    var e = t.pendingProps, a = e.revealOrder, n = e.tail;
    e = e.children;
    var f = Ll.current;
    if (t.flags & 128)
      return Ba(t, f), null;
    var i = (f & 2) !== 0;
    if (i ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Ba(t, f), a === "backwards" && l !== null ? (sc(l), Hl(l, t, e, u), sc(l)) : Hl(l, t, e, u), e = K ? Na : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && ed(l, u, t);
        else if (l.tag === 19)
          ed(l, u, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (a) {
      case "backwards":
        u = ad(t.child), u === null ? (a = t.child, t.child = null) : (a = u.sibling, u.sibling = null, sc(t)), af(
          t,
          !0,
          a,
          null,
          n,
          e
        );
        break;
      case "unstable_legacy-backwards":
        for (u = null, a = t.child, t.child = null; a !== null; ) {
          if (l = a.alternate, l !== null && Zn(l) === null) {
            t.child = a;
            break;
          }
          l = a.sibling, a.sibling = u, u = a, a = l;
        }
        af(
          t,
          !0,
          u,
          null,
          n,
          e
        );
        break;
      case "together":
        af(
          t,
          !1,
          null,
          null,
          void 0,
          e
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        u = ad(t.child), u === null ? (a = t.child, t.child = null) : (a = u.sibling, u.sibling = null), af(
          t,
          !1,
          a,
          u,
          n,
          e
        );
    }
    return t.child;
  }
  function nd(l, t, u) {
    var e = t.pendingProps;
    return Au(t, t.type, e.value), Hl(l, t, e.children, u), t.child;
  }
  function su(l, t, u) {
    if (l !== null && (t.dependencies = l.dependencies), qu |= t.lanes, (u & t.childLanes) === 0)
      if (l !== null) {
        if (ee(
          l,
          t,
          u,
          !1
        ), (u & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(m(153));
    if (t.child !== null) {
      for (l = t.child, u = fu(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null; )
        l = l.sibling, u = u.sibling = fu(l, l.pendingProps), u.return = t;
      u.sibling = null;
    }
    return t.child;
  }
  function mc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && qn(l)));
  }
  function jm(l, t, u) {
    switch (t.tag) {
      case 3:
        on(t, t.stateNode.containerInfo), Au(t, pl, l.memoizedState.cache), te();
        break;
      case 27:
      case 5:
        Qf(t);
        break;
      case 4:
        on(t, t.stateNode.containerInfo);
        break;
      case 10:
        Au(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ji(t), null;
        break;
      case 13:
        var e = t.memoizedState;
        if (e !== null) {
          if (e.dehydrated !== null)
            return Ru(t), t.flags |= 128, null;
          e = ee(
            l,
            t,
            u,
            !1
          );
          var a = t.child.childLanes;
          return e || (u & a) !== 0 ? ud(l, t, u) : (Ru(t), l = su(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        Ru(t);
        break;
      case 19:
        if (t.flags & 128)
          return rc(
            l,
            t,
            u
          );
        if (a = (l.flags & 128) !== 0, e = (u & t.childLanes) !== 0, e || (ee(
          l,
          t,
          u,
          !1
        ), e = (u & t.childLanes) !== 0), a) {
          if (e)
            return rc(
              l,
              t,
              u
            );
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Ba(t, Ll.current), e) break;
        return null;
      case 22:
        return t.lanes = 0, $v(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Au(t, pl, l.memoizedState.cache);
    }
    return su(l, t, u);
  }
  function fd(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Cl = !0;
      else {
        if (!mc(l, u) && (t.flags & 128) === 0)
          return Cl = !1, jm(
            l,
            t,
            u
          );
        Cl = (l.flags & 131072) !== 0;
      }
    else
      Cl = !1, K && (t.flags & 1048576) !== 0 && Y0(t, Na, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var e = t.pendingProps;
          if (l = ie(t.elementType), t.type = l, typeof l == "function")
            Ti(l) ? (e = de(l, e), t.tag = 1, t = ld(
              null,
              t,
              l,
              e,
              u
            )) : (t.tag = 0, t = ic(
              null,
              t,
              l,
              e,
              u
            ));
          else {
            if (l != null) {
              var a = l.$$typeof;
              if (a === O) {
                t.tag = 11, t = Jv(
                  null,
                  t,
                  l,
                  e,
                  u
                );
                break l;
              } else if (a === ml) {
                t.tag = 14, t = Wv(
                  null,
                  t,
                  l,
                  e,
                  u
                );
                break l;
              } else if (a === xl) {
                t.tag = 10, t.type = l, t = nd(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = I(l) || l, Error(m(306, t, ""));
          }
        }
        return t;
      case 0:
        return ic(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 1:
        return e = t.type, a = de(
          e,
          t.pendingProps
        ), ld(
          l,
          t,
          e,
          a,
          u
        );
      case 3:
        l: {
          if (on(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(m(387));
          e = t.pendingProps;
          var n = t.memoizedState;
          a = n.element, xi(l, t), xa(t, e, null, u);
          var f = t.memoizedState;
          if (e = f.cache, Au(t, pl, e), e !== n.cache && pi(
            t,
            [pl],
            u,
            !0
          ), Ha(), e = f.element, n.isDehydrated)
            if (n = {
              element: e,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = td(
                l,
                t,
                e,
                u
              );
              break l;
            } else if (e !== a) {
              a = At(
                Error(m(424)),
                t
              ), Da(a), t = td(
                l,
                t,
                e,
                u
              );
              break l;
            } else {
              switch (l = t.stateNode.containerInfo, l.nodeType) {
                case 9:
                  l = l.body;
                  break;
                default:
                  l = l.nodeName === "HTML" ? l.ownerDocument.body : l;
              }
              for (gl = Ct(l.firstChild), ql = t, K = !0, _u = null, pt = !0, u = $0(
                t,
                null,
                e,
                u
              ), t.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
            }
          else {
            if (te(), e === a) {
              t = su(
                l,
                t,
                u
              );
              break l;
            }
            Hl(l, t, e, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ve(l, t), l === null ? (u = Rs(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : K || (t.stateNode = vs(
          t.type,
          t.pendingProps,
          gu.current,
          t
        )) : t.memoizedState = Rs(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qf(t), l === null && K && (e = t.stateNode = Ds(
          t.type,
          t.pendingProps,
          gu.current
        ), ql = t, pt = !0, a = gl, Xu(t.type) ? (vo = a, gl = Ct(e.firstChild)) : gl = a), Hl(
          l,
          t,
          t.pendingProps.children,
          u
        ), Ve(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && K && ((a = e = gl) && (e = Hy(
          e,
          t.type,
          t.pendingProps,
          pt
        ), e !== null ? (t.stateNode = e, ql = t, gl = Ct(e.firstChild), pt = !1, a = !0) : a = !1), a || Ou(t)), Qf(t), a = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, e = n.children, to(a, n) ? e = null : f !== null && to(a, f) && (t.flags |= 32), t.memoizedState !== null && (a = Vi(
          l,
          t,
          pm,
          null,
          null,
          u
        ), fa._currentValue = a), Ve(l, t), Hl(l, t, e, u), t.child;
      case 6:
        return l === null && K && ((l = u = gl) && (u = xy(
          u,
          t.pendingProps,
          pt
        ), u !== null ? (t.stateNode = u, ql = t, gl = null, l = !0) : l = !1), l || Ou(t)), null;
      case 13:
        return ud(l, t, u);
      case 4:
        return on(
          t,
          t.stateNode.containerInfo
        ), e = t.pendingProps, l === null ? t.child = oe(
          t,
          null,
          e,
          u
        ) : Hl(l, t, e, u), t.child;
      case 11:
        return Jv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return e = t.pendingProps, Ve(l, t), Hl(l, t, e, u), t.child;
      case 8:
        return Hl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return Hl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return nd(l, t, u);
      case 9:
        return a = t.type._context, e = t.pendingProps.children, ae(t), a = Ql(a), e = e(a), t.flags |= 1, Hl(l, t, e, u), t.child;
      case 14:
        return Wv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return Fv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return rc(l, t, u);
      case 31:
        return Ym(l, t, u);
      case 22:
        return $v(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return ae(t), e = Ql(pl), l === null ? (a = Ri(), a === null && (a = yl, n = Mi(), a.pooledCache = n, n.refCount++, n !== null && (a.pooledCacheLanes |= u), a = n), t.memoizedState = { parent: e, cache: a }, Hi(t), Au(t, pl, a)) : ((l.lanes & u) !== 0 && (xi(l, t), xa(t, null, null, u), Ha()), a = l.memoizedState, n = t.memoizedState, a.parent !== e ? (a = { parent: e, cache: e }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Au(t, pl, e)) : (e = n.cache, Au(t, pl, e), e !== a.cache && pi(
          t,
          [pl],
          u,
          !0
        ))), Hl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), e = t.pendingProps, e.name != null && e.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : K && Hn(t), l !== null && l.memoizedProps.name !== e.name ? t.flags |= 4194816 : Ve(l, t), Hl(l, t, e.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(m(156, t.tag));
  }
  function ru(l) {
    l.flags |= 4;
  }
  function yc(l, t, u, e, a) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? Bs(t, e) : Bs(t, e) && (e.src !== u.src || e.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (a & 335544128) === a)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Qd()) l.flags |= 8192;
        else
          throw ce = Xn, Ui;
    } else l.flags &= -16777217;
  }
  function id(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !qs(t))
      if (Qd()) l.flags |= 8192;
      else
        throw ce = Xn, Ui;
  }
  function nf(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Bo() : 536870912, l.lanes |= t, Je |= t);
  }
  function Xa(l, t) {
    if (!K)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var u = l.tail, e = null; u !== null; )
            u.alternate !== null && (e = u), u = u.sibling;
          e === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : e.sibling = null;
          break;
        default:
          for (t = l.tail, u = null; t !== null; )
            t.alternate !== null && (u = t), t = t.sibling;
          u === null ? l.tail = null : u.sibling = null;
      }
  }
  function Sl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, u = 0, e = 0;
    if (t)
      for (var a = l.child; a !== null; )
        u |= a.lanes | a.childLanes, e |= a.subtreeFlags & 1206910976, e |= a.flags & 1206910976, a.return = l, a = a.sibling;
    else
      for (a = l.child; a !== null; )
        u |= a.lanes | a.childLanes, e |= a.subtreeFlags, e |= a.flags, a.return = l, a = a.sibling;
    return l.subtreeFlags |= e, l.childLanes = u, t;
  }
  function Xm(l, t, u) {
    var e = t.pendingProps;
    switch (Oi(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Sl(t), null;
      case 1:
        return Sl(t), null;
      case 3:
        return u = t.stateNode, e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), ou(pl), Ee(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (Be(t) ? ru(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ni())), Sl(t), null;
      case 26:
        var a = t.type, n = t.memoizedState;
        return l === null ? (ru(t), n !== null ? (Sl(t), id(t, n)) : (Sl(t), yc(
          t,
          a,
          null,
          e,
          u
        ))) : n ? n !== l.memoizedState ? (ru(t), Sl(t), id(t, n)) : (Sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== e && ru(t), Sl(t), yc(
          t,
          a,
          l,
          e,
          u
        )), null;
      case 27:
        if (vn(t), u = gu.current, a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && ru(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(m(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Qt.current, Be(t) ? j0(t) : (l = Ds(a, e, u), t.stateNode = l, ru(t));
        }
        return Sl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (vn(t), a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && ru(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(m(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Qt.current, Be(t))
            j0(t);
          else {
            var f = ka(
              gu.current
            );
            switch (n) {
              case 1:
                n = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                n = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    n = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    n = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof e.is == "string" ? f.createElement("select", {
                      is: e.is
                    }) : f.createElement("select"), e.multiple ? n.multiple = !0 : e.size && (n.size = e.size);
                    break;
                  default:
                    n = typeof e.is == "string" ? f.createElement(a, { is: e.is }) : f.createElement(a);
                }
            }
            n[Xl] = t, n[tt] = e;
            l: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                n.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break l;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break l;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = n;
            l: switch (Kl(n, a, e), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!e.autoFocus;
                break l;
              case "img":
                e = !0;
                break l;
              default:
                e = !1;
            }
            e && ru(t);
          }
        }
        return Sl(t), t.subtreeFlags &= -33554433, yc(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          u
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== e && ru(t);
        else {
          if (typeof e != "string" && t.stateNode === null)
            throw Error(m(166));
          if (l = gu.current, Be(t)) {
            if (l = t.stateNode, u = t.memoizedProps, e = null, a = ql, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  e = a.memoizedProps;
              }
            l[Xl] = t, l = !!(l.nodeValue === u || e !== null && e.suppressHydrationWarning === !0 || fs(l.nodeValue, u)), l || Ou(t, !0);
          } else
            l = ka(l).createTextNode(
              e
            ), l[Xl] = t, t.stateNode = l;
        }
        return Sl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (e = Be(t), u !== null) {
            if (l === null) {
              if (!e) throw Error(m(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(557));
              l[Xl] = t;
            } else
              te(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), l = !1;
          } else
            u = Ni(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (yt(t), t) : (yt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(m(558));
        }
        return Sl(t), null;
      case 13:
        if (e = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (a = Be(t), e !== null && e.dehydrated !== null) {
            if (l === null) {
              if (!a) throw Error(m(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(m(317));
              a[Xl] = t;
            } else
              te(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), a = !1;
          } else
            a = Ni(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return t.flags & 256 ? (yt(t), t) : (yt(t), null);
        }
        return yt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = e !== null, l = l !== null && l.memoizedState !== null, u && (e = t.child, a = null, e.alternate !== null && e.alternate.memoizedState !== null && e.alternate.memoizedState.cachePool !== null && (a = e.alternate.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== a && (e.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), nf(t, t.updateQueue), Sl(t), null);
      case 4:
        return Ee(), l === null && $c(t.stateNode.containerInfo), t.flags |= 67108864, Sl(t), null;
      case 10:
        return ou(t.type), Sl(t), null;
      case 19:
        if (Xi(t), e = t.memoizedState, e === null) return Sl(t), null;
        if (a = (t.flags & 128) !== 0, n = e.rendering, n === null)
          if (a) Xa(e, !1);
          else {
            if (Ol !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Zn(l), n !== null) {
                  for (t.flags |= 128, Xa(e, !1), l = n.updateQueue, t.updateQueue = l, nf(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    x0(u, l), u = u.sibling;
                  return Ba(
                    t,
                    Ll.current & 1 | 2
                  ), K && iu(t, e.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            e.tail !== null && vt() > Sf && (t.flags |= 128, a = !0, Xa(e, !1), t.lanes = 4194304);
          }
        else {
          if (!a)
            if (l = Zn(n), l !== null) {
              if (t.flags |= 128, a = !0, l = l.updateQueue, t.updateQueue = l, nf(t, l), Xa(e, !0), e.tail === null && e.tailMode !== "collapsed" && e.tailMode !== "visible" && !n.alternate && !K)
                return Sl(t), null;
            } else
              2 * vt() - e.renderingStartTime > Sf && u !== 536870912 && (t.flags |= 128, a = !0, Xa(e, !1), t.lanes = 4194304);
          e.isBackwards ? (n.sibling = t.child, t.child = n) : (l = e.last, l !== null ? l.sibling = n : t.child = n, e.last = n);
        }
        if (e.tail !== null) {
          l = e.tail;
          l: {
            for (u = l; u !== null; ) {
              if (u.alternate !== null) {
                u = !1;
                break l;
              }
              u = u.sibling;
            }
            u = !0;
          }
          return e.rendering = l, e.tail = l.sibling, e.renderingStartTime = vt(), l.sibling = null, n = Ll.current, n = a ? n & 1 | 2 : n & 1, e.tailMode === "visible" || e.tailMode === "collapsed" || !u || K ? Ba(t, n) : (u = n, hl(Vl, t), hl(Ll, u), Fl === null && (Fl = t)), K && iu(t, e.treeForkCount), l;
        }
        return Sl(t), null;
      case 22:
      case 23:
        return yt(t), Gi(), e = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== e && (t.flags |= 8192) : e && (t.flags |= 8192), e ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), u = t.updateQueue, u !== null && nf(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== u && (t.flags |= 2048), l !== null && jl(fe), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), ou(pl), Sl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Sl(t), null;
    }
    throw Error(m(156, t.tag));
  }
  function Qm(l, t) {
    switch (Oi(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return ou(pl), Ee(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return vn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (yt(t), t.alternate === null)
            throw Error(m(340));
          te();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (yt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(m(340));
          te();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xi(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ee(), null;
      case 10:
        return ou(t.type), null;
      case 22:
      case 23:
        return yt(t), Gi(), l !== null && jl(fe), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return ou(pl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cd(l, t) {
    switch (Oi(t), t.tag) {
      case 3:
        ou(pl), Ee();
        break;
      case 26:
      case 27:
      case 5:
        vn(t);
        break;
      case 4:
        Ee();
        break;
      case 31:
        t.memoizedState !== null && yt(t);
        break;
      case 13:
        yt(t);
        break;
      case 19:
        Xi(t);
        break;
      case 10:
        ou(t.type);
        break;
      case 22:
      case 23:
        yt(t), Gi(), l !== null && jl(fe);
        break;
      case 24:
        ou(pl);
    }
  }
  function Qa(l, t) {
    try {
      var u = t.updateQueue, e = u !== null ? u.lastEffect : null;
      if (e !== null) {
        var a = e.next;
        u = a;
        do {
          if ((u.tag & l) === l) {
            e = void 0;
            var n = u.create, f = u.inst;
            e = n(), f.destroy = e;
          }
          u = u.next;
        } while (u !== a);
      }
    } catch (i) {
      ol(t, t.return, i);
    }
  }
  function Hu(l, t, u) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        e = n;
        do {
          if ((e.tag & l) === l) {
            var f = e.inst, i = f.destroy;
            if (i !== void 0) {
              f.destroy = void 0, a = t;
              var c = u, r = i;
              try {
                r();
              } catch (E) {
                ol(
                  a,
                  c,
                  E
                );
              }
            }
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (E) {
      ol(t, t.return, E);
    }
  }
  function od(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        I0(t, u);
      } catch (e) {
        ol(l, l.return, e);
      }
    }
  }
  function vd(l, t, u) {
    u.props = de(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (e) {
      ol(l, t, e);
    }
  }
  function Kt(l, t) {
    try {
      var u = l.ref;
      if (u !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var e = l.stateNode;
            break;
          case 30:
            var a = l.stateNode, n = au(l.memoizedProps, a);
            (a.ref === null || a.ref.name !== n) && (a.ref = gs(n)), e = a.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var f = new bt(l);
              S(
                l.child,
                !1,
                Ry,
                f,
                void 0,
                void 0
              ), l.stateNode = f;
            }
            e = l.stateNode;
            break;
          default:
            e = l.stateNode;
        }
        typeof u == "function" ? l.refCleanup = u(e) : u.current = e;
      }
    } catch (i) {
      ol(l, t, i);
    }
  }
  function Zl(l, t) {
    var u = l.ref, e = l.refCleanup;
    if (u !== null)
      if (typeof e == "function")
        try {
          e();
        } catch (a) {
          ol(l, t, a);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (a) {
          ol(l, t, a);
        }
      else u.current = null;
  }
  function ff(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        _s(
          l.stateNode,
          t[u]
        );
  }
  function dd(l) {
    for (var t = l.return; t !== null && (gc(t) && _s(l.stateNode, t.stateNode), !hc(t)); )
      t = t.return;
  }
  function Va(l) {
    for (var t = l.return; t !== null && (gc(t) && Uy(l.stateNode, t.stateNode), !hc(t)); )
      t = t.return;
  }
  function hc(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function gc(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Sc(l) {
    var t = l.type, u = l.memoizedProps, e = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && e.focus();
          break l;
        case "img":
          u.src ? e.src = u.src : u.srcSet && (e.srcset = u.srcSet);
      }
    } catch (a) {
      ol(l, l.return, a);
    }
  }
  function Ec(l, t, u) {
    try {
      var e = l.stateNode;
      ry(e, l.type, u, t), e[tt] = t;
    } catch (a) {
      ol(l, l.return, a);
    }
  }
  function sd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Xu(l.type) || l.tag === 4;
  }
  function bc(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || sd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Xu(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Tc(l, t, u, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(a, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(a), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = Vt)), ff(l, e), P = !0;
    else if (a !== 4 && (a === 27 && (ff(l, e), e = null, Xu(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
      for (Tc(
        l,
        t,
        u,
        e
      ), l = l.sibling; l !== null; )
        Tc(
          l,
          t,
          u,
          e
        ), l = l.sibling;
  }
  function cf(l, t, u, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? u.insertBefore(a, t) : u.appendChild(a), ff(l, e), P = !0;
    else if (a !== 4 && (a === 27 && (ff(l, e), e = null, Xu(l.type) && (u = l.stateNode)), l = l.child, l !== null))
      for (cf(
        l,
        t,
        u,
        e
      ), l = l.sibling; l !== null; )
        cf(
          l,
          t,
          u,
          e
        ), l = l.sibling;
  }
  function rd(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var e = l.type, a = t.attributes; a.length; )
        t.removeAttributeNode(a[0]);
      Kl(t, e, u), t[Xl] = l, t[tt] = u;
    } catch (n) {
      ol(l, l.return, n);
    }
  }
  var of = !1, ht = null;
  function md(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (of = !0);
  }
  var wt = null;
  function yd() {
    var l = wt;
    return wt = null, l;
  }
  var et = 0;
  function Le(l, t, u, e, a) {
    return et = 0, hd(
      l.child,
      t,
      u,
      e,
      a
    );
  }
  function hd(l, t, u, e, a) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (e !== null) {
          var i = ao(f);
          e.push(i), i.view && (n = !0);
        } else
          n || ao(f).view && (n = !0);
        of = !0, ys(
          f,
          et === 0 ? t : t + "_" + et,
          u
        ), et++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && a || hd(
        l.child,
        t,
        u,
        e,
        a
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Jt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? hs(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Jt(
        l.child,
        t
      )), l = l.sibling;
  }
  function vf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (vf(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(m(544));
          var u = t.name;
          t = nu(t.default, t.share), t !== "none" && (Le(
            l,
            u,
            t,
            null,
            !1
          ) || Jt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function zc(l, t) {
    if (l.tag === 30) {
      var u = l.stateNode, e = l.memoizedProps, a = au(e, u), n = nu(
        e.default,
        u.paired ? e.share : e.enter
      );
      n !== "none" ? Le(l, a, n, null, !1) ? (vf(l), u.paired || t || ke(l, e.onEnter)) : Jt(l.child, !1) : vf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zc(l, t), l = l.sibling;
    else vf(l);
  }
  function _c(l) {
    if (ht !== null && ht.size !== 0) {
      var t = ht;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var u = l.memoizedProps, e = u.name;
              if (e != null && e !== "auto") {
                var a = t.get(e);
                if (a !== void 0) {
                  var n = nu(
                    u.default,
                    u.share
                  );
                  if (n !== "none" && (Le(
                    l,
                    e,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, a.paired = n, n.paired = a, ke(l, u.onShare)) : Jt(l.child, !1)), t.delete(e), t.size === 0) break;
                }
              }
            }
            _c(l);
          }
          l = l.sibling;
        }
    }
  }
  function Oc(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = au(t, l.stateNode), e = ht !== null ? ht.get(u) : void 0, a = nu(
        t.default,
        e !== void 0 ? t.share : t.exit
      );
      a !== "none" && (Le(l, u, a, null, !1) ? e !== void 0 ? (a = l.stateNode, e.paired = a, a.paired = e, ht.delete(u), ke(l, t.onShare)) : ke(l, t.onExit) : Jt(l.child, !1)), ht !== null && _c(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Oc(l), l = l.sibling;
    else
      ht !== null && _c(l);
  }
  function gd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, u = au(t, l.stateNode);
        t = nu(t.default, t.update), l.flags &= -5, t !== "none" && Le(
          l,
          u,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && gd(l);
      l = l.sibling;
    }
  }
  function Ac(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Jt(l.child, !1));
          }
          Ac(l);
        }
        l = l.sibling;
      }
  }
  function df(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Jt(l.child, !1), Ac(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        df(l), l = l.sibling;
    else Ac(l);
  }
  function Sd(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Jt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Sd(l), l = l.sibling;
  }
  function Nc(l, t, u, e, a, n, f) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null && et < n.length) {
          var r = n[et], E = ao(c);
          (r.view || E.view) && (i = !0);
          var T;
          if (T = (l.flags & 4) === 0)
            if (E.clip) T = !0;
            else {
              T = r.rect;
              var d = E.rect;
              T = T.y !== d.y || T.x !== d.x || T.height !== d.height || T.width !== d.width;
            }
          T && (l.flags |= 4), E.abs ? E = !r.abs : (r = r.rect, E = E.rect, E = r.height !== E.height || r.width !== E.width), E && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && ys(
          c,
          et === 0 ? u : u + "_" + et,
          a
        ), i && (l.flags & 4) !== 0 || (wt === null && (wt = []), wt.push(
          c,
          et === 0 ? e : e + "_" + et,
          t.memoizedProps
        )), et++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? l.flags |= t.flags & 32 : Nc(
        l,
        t.child,
        u,
        e,
        a,
        n,
        f
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Ed(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, e = l.stateNode, a = au(u, e), n = nu(u.default, u.update), f;
        f = l.memoizedState, l.memoizedState = null, e = l;
        var i = l.child;
        et = 0, a = Nc(
          e,
          i,
          a,
          a,
          n,
          f,
          !1
        ), (l.flags & 4) !== 0 && a && ke(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ed(l);
      l = l.sibling;
    }
  }
  var Yl = !1, nl = !1, Wt = !1, Dc = !1, bd = typeof WeakSet == "function" ? WeakSet : Set, Gl = null, Ft = !1, La = !1, sf = !1, pc = !1;
  function Vm(l, t, u) {
    if (l = l.containerInfo, Pc = ia, l = O0(l), mi(l)) {
      if ("selectionStart" in l)
        var e = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          e = (e = l.ownerDocument) && e.defaultView || window;
          var a = e.getSelection && e.getSelection();
          if (a && a.rangeCount !== 0) {
            e = a.anchorNode;
            var n = a.anchorOffset, f = a.focusNode;
            a = a.focusOffset;
            try {
              e.nodeType, f.nodeType;
            } catch {
              e = null;
              break l;
            }
            var i = 0, c = -1, r = -1, E = 0, T = 0, d = l, g = null;
            t: for (; ; ) {
              for (var _; d !== e || n !== 0 && d.nodeType !== 3 || (c = i + n), d !== f || a !== 0 && d.nodeType !== 3 || (r = i + a), d.nodeType === 3 && (i += d.nodeValue.length), (_ = d.firstChild) !== null; )
                g = d, d = _;
              for (; ; ) {
                if (d === l) break t;
                if (g === e && ++E === n && (c = i), g === f && ++T === a && (r = i), (_ = d.nextSibling) !== null) break;
                d = g, g = d.parentNode;
              }
              d = _;
            }
            e = c === -1 || r === -1 ? null : { start: c, end: r };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (lo = { focusedElem: l, selectionRange: e }, ia = !1, u = (u & 335544064) === u, Gl = t, t = u ? 9270 : 1024; Gl !== null; ) {
      if (l = Gl, u && (e = l.deletions, e !== null))
        for (n = 0; n < e.length; n++)
          u && Oc(e[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && md(l), rf(u);
      else {
        if (l.tag === 22) {
          if (e = l.alternate, l.memoizedState !== null) {
            e !== null && e.memoizedState === null && u && Oc(e), rf(u);
            continue;
          } else if (e !== null && e.memoizedState !== null) {
            u && md(l), rf(u);
            continue;
          }
        }
        e = l.child, (l.subtreeFlags & t) !== 0 && e !== null ? (e.return = l, Gl = e) : (u && gd(l), rf(u));
      }
    }
    ht = null;
  }
  function rf(l) {
    for (; Gl !== null; ) {
      var t = Gl, u = l, e = t.alternate, a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && e !== null) {
            u = void 0, a = e.memoizedProps, e = e.memoizedState;
            var n = t.stateNode;
            try {
              var f = de(
                t.type,
                a
              );
              u = n.getSnapshotBeforeUpdate(
                f,
                e
              ), n.__reactInternalSnapshotBeforeUpdate = u;
            } catch (i) {
              ol(t, t.return, i);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (e = t.stateNode.containerInfo, u = e.nodeType, u === 9)
              io(e);
            else if (u === 1)
              switch (e.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  io(e);
                  break;
                default:
                  e.textContent = "";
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
          u && e !== null && (u = au(
            e.memoizedProps,
            e.stateNode
          ), a = t.memoizedProps, a = nu(a.default, a.update), a !== "none" && Le(
            e,
            u,
            a,
            e.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(m(163));
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Gl = e;
        break;
      }
      Gl = t.return;
    }
  }
  function Td(l, t, u) {
    var e = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        $t(l, u), e & 4 && Qa(5, u);
        break;
      case 1:
        if ($t(l, u), e & 4)
          if (l = u.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (f) {
              ol(u, u.return, f);
            }
          else {
            var a = de(
              u.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                a,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              ol(
                u,
                u.return,
                f
              );
            }
          }
        e & 64 && od(u), e & 512 && Kt(u, u.return);
        break;
      case 3:
        if ($t(l, u), e & 64 && (l = u.updateQueue, l !== null)) {
          if (t = null, u.child !== null)
            switch (u.child.tag) {
              case 27:
              case 5:
                t = u.child.stateNode;
                break;
              case 1:
                t = u.child.stateNode;
            }
          try {
            I0(l, t);
          } catch (f) {
            ol(u, u.return, f);
          }
        }
        break;
      case 27:
        t === null && e & 4 && rd(u);
      case 26:
      case 5:
        $t(l, u), t === null && e & 4 && Sc(u), e & 512 && Kt(u, u.return);
        break;
      case 12:
        $t(l, u);
        break;
      case 31:
        $t(l, u), e & 4 && Ad(l, u);
        break;
      case 13:
        $t(l, u), e & 4 && Nd(l, u), e & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = ly.bind(
          null,
          u
        ), By(l, u))));
        break;
      case 22:
        if (e = u.memoizedState !== null || Yl, !e) {
          var n = t !== null && t.memoizedState !== null || nl;
          t = Yl, a = nl, Yl = e, (nl = n) && !a ? (e = 2, (u.subtreeFlags & 8772) !== 0 && (e |= 1), qt(
            l,
            u,
            e
          )) : $t(l, u), Yl = t, nl = a;
        }
        break;
      case 30:
        $t(l, u), e & 512 && Kt(u, u.return);
        break;
      case 7:
        e & 512 && Kt(u, u.return);
      default:
        $t(l, u);
    }
  }
  function Mc(l, t) {
    for (l = l.child; l !== null; )
      zd(l, t), l = l.sibling;
  }
  function zd(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var u = l.stateNode;
          if (t) {
            var e = u.style;
            typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
          } else {
            var a = l.stateNode, n = l.memoizedProps.style, f = n != null && n.hasOwnProperty("display") ? n.display : null;
            a.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (c) {
          ol(l, l.return, c);
        }
        Cc(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, P = !0;
        } catch (c) {
          ol(l, l.return, c);
        }
        break;
      case 18:
        try {
          var i = l.stateNode;
          t ? ms(i, !0) : ms(l.stateNode, !1);
        } catch (c) {
          ol(l, l.return, c);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Mc(l, t);
        break;
      default:
        Mc(l, t);
    }
  }
  function Cc(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var u = l, e = t;
          switch (u.tag) {
            case 4:
              zd(u, e);
              break l;
            case 22:
              u.memoizedState === null && Cc(u, e);
              break l;
            default:
              Cc(u, e);
          }
        }
        l = l.sibling;
      }
  }
  function _d(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, _d(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && gn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var bl = null, at = !1;
  function xt(l, t, u) {
    for (u = u.child; u !== null; )
      Od(l, t, u), u = u.sibling;
  }
  function Od(l, t, u) {
    if (dt && typeof dt.onCommitFiberUnmount == "function")
      try {
        dt.onCommitFiberUnmount(sa, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        nl || Zl(u, t), xt(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !nl && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        nl || Zl(u, t), Va(u);
        var e = bl, a = at;
        Xu(u.type) && (bl = u.stateNode, at = !1), xt(
          l,
          t,
          u
        ), ps(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), bl = e, at = a;
        break;
      case 5:
        nl || Zl(u, t), Va(u);
      case 6:
        if (u.tag === 6 && Va(u), e = bl, a = at, bl = null, xt(
          l,
          t,
          u
        ), bl = e, at = a, bl !== null)
          if (at)
            try {
              (bl.nodeType === 9 ? bl.body : bl.nodeName === "HTML" ? bl.ownerDocument.body : bl).removeChild(u.stateNode), P = !0;
            } catch (n) {
              ol(
                u,
                t,
                n
              );
            }
          else
            try {
              bl.removeChild(u.stateNode), P = !0;
            } catch (n) {
              ol(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        bl !== null && (at ? (l = bl, rs(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), ca(l)) : rs(bl, u.stateNode));
        break;
      case 4:
        e = bl, a = at, bl = u.stateNode.containerInfo, at = !0, xt(
          l,
          t,
          u
        ), bl = e, at = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Hu(2, u, t), nl || Hu(4, u, t), xt(
          l,
          t,
          u
        );
        break;
      case 1:
        nl || (Zl(u, t), e = u.stateNode, typeof e.componentWillUnmount == "function" && vd(
          u,
          t,
          e
        )), xt(
          l,
          t,
          u
        );
        break;
      case 21:
        xt(
          l,
          t,
          u
        );
        break;
      case 22:
        nl = (e = nl) || u.memoizedState !== null, xt(
          l,
          t,
          u
        ), nl = e;
        break;
      case 30:
        Zl(u, t), xt(
          l,
          t,
          u
        );
        break;
      case 7:
        nl || Zl(u, t), xt(
          l,
          t,
          u
        );
        break;
      default:
        xt(
          l,
          t,
          u
        );
    }
  }
  function Ad(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ca(l);
      } catch (u) {
        ol(t, t.return, u);
      }
    }
  }
  function Nd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ca(l);
      } catch (u) {
        ol(t, t.return, u);
      }
  }
  function Lm(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new bd()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new bd()), t;
      default:
        throw Error(m(435, l.tag));
    }
  }
  function mf(l, t) {
    var u = Lm(l);
    t.forEach(function(e) {
      if (!u.has(e)) {
        u.add(e);
        var a = ty.bind(null, l, e);
        e.then(a, a);
      }
    });
  }
  function Pl(l, t, u) {
    var e = t.deletions;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = e[a], f = l, i = t, c = i;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Xu(c.type)) {
                bl = c.stateNode, at = !1;
                break l;
              }
              break;
            case 5:
              bl = c.stateNode, at = !1;
              break l;
            case 3:
            case 4:
              bl = c.stateNode.containerInfo, at = !0;
              break l;
          }
          c = c.return;
        }
        if (bl === null) throw Error(m(160));
        Od(f, i, n), bl = null, at = !1, f = n.alternate, f !== null && (f.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Dd(t, l, u), t = t.sibling;
  }
  var Bt = null;
  function Dd(l, t, u) {
    var e = l.alternate, a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (e = l.updateQueue, e = e !== null ? e.events : null, e !== null))
          for (var n = 0; n < e.length; n++) {
            var f = e[n];
            f.ref.impl = f.nextImpl;
          }
        Pl(t, l, u), lt(l), a & 4 && (Hu(3, l, l.return), Qa(3, l), Hu(5, l, l.return));
        break;
      case 1:
        Pl(t, l, u), lt(l), a & 512 && (nl || e === null || Zl(e, e.return)), a & 64 && Yl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = Bt, Pl(t, l, u), lt(l), a & 512 && (nl || e === null || Zl(e, e.return)), a & 4)
          if (a = e !== null ? e.memoizedState : null, u = l.memoizedState, e === null)
            if (u === null)
              if (l.stateNode === null)
                if (Yl)
                  l.stateNode = vs(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, u = l.memoizedProps, a = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        e = a.getElementsByTagName("title")[0], (!e || e[ya] || e[Xl] || e.namespaceURI === "http://www.w3.org/2000/svg" || e.hasAttribute("itemprop")) && (e = a.createElement(t), a.head.insertBefore(
                          e,
                          a.querySelector("head > title")
                        )), Kl(e, t, u), e[Xl] = l, Bl(e), t = e;
                        break l;
                      case "link":
                        if (n = xs(
                          "link",
                          "href",
                          a
                        ).get(t + (u.href || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (e = n[f], e.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && e.getAttribute("rel") === (u.rel == null ? null : u.rel) && e.getAttribute("title") === (u.title == null ? null : u.title) && e.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        e = a.createElement(t), Kl(e, t, u), a.head.appendChild(e);
                        break;
                      case "meta":
                        if (n = xs(
                          "meta",
                          "content",
                          a
                        ).get(t + (u.content || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (e = n[f], e.getAttribute("content") === (u.content == null ? null : "" + u.content) && e.getAttribute("name") === (u.name == null ? null : u.name) && e.getAttribute("property") === (u.property == null ? null : u.property) && e.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && e.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        e = a.createElement(t), Kl(e, t, u), a.head.appendChild(e);
                        break;
                      default:
                        throw Error(m(468, t));
                    }
                    e[Xl] = l, Bl(e), t = e;
                  }
                  l.stateNode = t;
                }
              else
                Yl || yo(n, l.type, l.stateNode);
            else
              l.stateNode = Hs(
                n,
                u,
                l.memoizedProps
              );
          else
            a !== u ? (a === null ? (t = e.stateNode, t === null || nl || t.parentNode.removeChild(t)) : a.count--, u === null ? Yl || yo(n, l.type, l.stateNode) : Hs(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && Ec(
              l,
              l.memoizedProps,
              e.memoizedProps
            );
        break;
      case 27:
        Pl(t, l, u), lt(l), a & 512 && (nl || e === null || Zl(e, e.return)), e !== null && a & 4 && Ec(
          l,
          l.memoizedProps,
          e.memoizedProps
        );
        break;
      case 5:
        if (n = Wt, Wt = !1, Pl(t, l, u), Wt = n, lt(l), a & 512 && (nl || e === null || Zl(e, e.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Ae(t, ""), P = !0;
          } catch (E) {
            ol(l, l.return, E);
          }
        }
        a & 4 && l.stateNode != null && (t = l.memoizedProps, Ec(
          l,
          t,
          e !== null ? e.memoizedProps : t
        )), a & 1024 && (Dc = !0);
        break;
      case 6:
        if (Pl(t, l, u), lt(l), a & 4) {
          if (l.stateNode === null)
            throw Error(m(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, P = !0;
          } catch (E) {
            ol(l, l.return, E);
          }
        }
        break;
      case 3:
        if (P = !1, Mf = null, n = Bt, Bt = Ia(t.containerInfo), Pl(t, l, u), Bt = n, lt(l), a & 4 && e !== null && e.memoizedState.isDehydrated)
          try {
            ca(t.containerInfo);
          } catch (E) {
            ol(l, l.return, E);
          }
        Dc && (Dc = !1, pd(l)), P = !1;
        break;
      case 4:
        a = Wt, Wt = Yl, e = Wo(), n = Bt, Bt = Ia(
          l.stateNode.containerInfo
        ), Pl(t, l, u), lt(l), Bt = n, P && La && (sf = !0), P = e, Wt = a;
        break;
      case 12:
        Pl(t, l, u), lt(l);
        break;
      case 31:
        Pl(t, l, u), lt(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mf(l, t)));
        break;
      case 13:
        Pl(t, l, u), lt(l), l.child.flags & 8192 && l.memoizedState !== null != (e !== null && e.memoizedState !== null) && (gf = vt()), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mf(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, f = e !== null && e.memoizedState !== null;
        var i = Yl, c = nl, r = Wt;
        Yl = i || n, Wt = r || n, nl = c || f, Pl(t, l, u), nl = c, Wt = r, Yl = i, lt(l), a & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || e === null || f || Yl || nl || (t = f || nl, u = Yl, e = nl, Yl = n || Yl, nl = t, xu(l, 2), Yl = u, nl = e), !n && Wt || Mc(l, n)), a & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, mf(l, u))));
        break;
      case 19:
        Pl(t, l, u), lt(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mf(l, t)));
        break;
      case 30:
        a & 512 && (nl || e === null || Zl(e, e.return)), a = Wo(), n = La, f = (u & 335544064) === u, i = l.memoizedProps, La = f && nu(
          i.default,
          i.update
        ) !== "none", Pl(t, l, u), lt(l), f && e !== null && P && (l.flags |= 4), La = n, P = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (nl || e === null || Zl(e, e.return)), e && e.stateNode !== null && (e.stateNode._fragmentFiber = l);
      default:
        Pl(t, l, u), lt(l);
    }
  }
  function lt(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, e = l.return; e !== null; ) {
          if (sd(e)) {
            u = e;
            break;
          }
          e = e.return;
        }
        e = null;
        for (var a = l.return; a !== null; ) {
          if (gc(a)) {
            var n = a.stateNode;
            e === null ? e = [n] : e.push(n);
          }
          if (hc(a)) break;
          a = a.return;
        }
        var f = e;
        if (u == null) throw Error(m(160));
        switch (u.tag) {
          case 27:
            var i = u.stateNode, c = bc(l);
            cf(
              l,
              c,
              i,
              f
            );
            break;
          case 5:
            var r = u.stateNode;
            u.flags & 32 && (Ae(r, ""), u.flags &= -33);
            var E = bc(l);
            cf(
              l,
              E,
              r,
              f
            );
            break;
          case 3:
          case 4:
            var T = u.stateNode.containerInfo, d = bc(l);
            Tc(
              l,
              d,
              T,
              f
            );
            break;
          default:
            throw Error(m(161));
        }
      } catch (g) {
        ol(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function pd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        pd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ia = !0, t.reset(), ia = !1), l = l.sibling;
      }
  }
  function Ze(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Md(t, l), t = t.sibling;
    else Ed(t);
  }
  function Md(l, t) {
    var u = l.alternate;
    if (u === null) zc(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (pc = Ft = !1, yd(), Ze(t, l), !Ft && !sf) {
            if (l = wt, l !== null)
              for (var e = 0; e < l.length; e += 3) {
                u = l[e];
                var a = l[e + 1];
                hs(u, l[e + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), pc = !0;
          }
          wt = null;
          break;
        case 5:
          Ze(t, l);
          break;
        case 4:
          e = Ft, Ft = !1, Ze(t, l), Ft && (sf = !0), Ft = e;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? zc(l, !1) : Ze(t, l));
          break;
        case 30:
          e = Ft, a = yd(), Ft = !1, Ze(t, l), Ft && (l.flags |= 4);
          var n = l.memoizedProps, f = l.stateNode;
          t = au(n, f), f = au(u.memoizedProps, f);
          var i = nu(n.default, n.update);
          i === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, et = 0, t = Nc(
            l,
            u,
            t,
            f,
            i,
            n,
            !0
          ), et !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (ke(
            l,
            l.memoizedProps.onUpdate
          ), wt = a) : a !== null && (a.push.apply(a, wt), wt = a), Ft = (l.flags & 32) !== 0 ? !0 : e;
          break;
        default:
          Ze(t, l);
      }
  }
  function $t(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Td(l, t.alternate, t), t = t.sibling;
  }
  function xu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, e = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Hu(4, u, u.return), xu(
            u,
            e
          );
          break;
        case 1:
          Zl(u, u.return);
          var a = u.stateNode;
          typeof a.componentWillUnmount == "function" && vd(
            u,
            u.return,
            a
          ), xu(
            u,
            e
          );
          break;
        case 27:
          (e & 2) !== 0 && ps(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Zl(u, u.return), u.tag !== 5 && u.tag !== 27 || Va(u), xu(
            u,
            e
          );
          break;
        case 6:
          Va(u);
          break;
        case 26:
          Zl(u, u.return), a = u.stateNode, u.memoizedState !== null || a === null || nl || a.parentNode.removeChild(a), xu(
            u,
            e
          );
          break;
        case 22:
          u.memoizedState === null && xu(
            u,
            e
          );
          break;
        case 30:
          Zl(u, u.return), xu(
            u,
            e
          );
          break;
        case 7:
          Zl(u, u.return);
        default:
          xu(
            u,
            e
          );
      }
      l = l.sibling;
    }
  }
  function qt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var e = t.alternate, a = l, n = t, f = n.flags, i = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          qt(
            a,
            n,
            u
          ), Qa(4, n);
          break;
        case 1:
          if (qt(
            a,
            n,
            u
          ), e = n, a = e.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (E) {
              ol(e, e.return, E);
            }
          if (e = n, a = e.updateQueue, a !== null) {
            var c = e.stateNode;
            try {
              var r = a.shared.hiddenCallbacks;
              if (r !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < r.length; a++)
                  k0(r[a], c);
            } catch (E) {
              ol(e, e.return, E);
            }
          }
          i && f & 64 && od(n), Kt(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && rd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || dd(n), qt(
            a,
            n,
            u
          ), i && e === null && f & 4 && Sc(n), Kt(n, n.return);
          break;
        case 6:
          dd(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || Yl || yo(
            Ia(c.ownerDocument),
            n.type,
            c
          ), qt(
            a,
            n,
            u
          ), i && e === null && f & 4 && Sc(n), Kt(n, n.return);
          break;
        case 12:
          qt(
            a,
            n,
            u
          );
          break;
        case 31:
          qt(
            a,
            n,
            u
          ), i && f & 4 && Ad(a, n);
          break;
        case 13:
          qt(
            a,
            n,
            u
          ), i && f & 4 && Nd(a, n);
          break;
        case 22:
          n.memoizedState === null && qt(
            a,
            n,
            u
          ), Kt(n, n.return);
          break;
        case 30:
          qt(
            a,
            n,
            u
          ), Kt(n, n.return);
          break;
        case 7:
          Kt(n, n.return);
        default:
          qt(
            a,
            n,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Rc(l, t) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && pa(u));
  }
  function Uc(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && pa(l));
  }
  function Mt(l, t, u, e) {
    var a = (u & 335544064) === u;
    if (t.subtreeFlags & (a ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Cd(
          l,
          t,
          u,
          e
        ), t = t.sibling;
    else a && Sd(t);
  }
  function Cd(l, t, u, e) {
    var a = (u & 335544064) === u;
    a && t.alternate === null && t.return !== null && t.return.alternate !== null && df(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Mt(
          l,
          t,
          u,
          e
        ), n & 2048 && Qa(9, t);
        break;
      case 1:
        Mt(
          l,
          t,
          u,
          e
        );
        break;
      case 3:
        Mt(
          l,
          t,
          u,
          e
        ), a && pc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && pa(n)));
        break;
      case 12:
        if (n & 2048) {
          Mt(
            l,
            t,
            u,
            e
          ), n = t.stateNode;
          try {
            var f = t.memoizedProps, i = f.id, c = f.onPostCommit;
            typeof c == "function" && c(
              i,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (r) {
            ol(t, t.return, r);
          }
        } else
          Mt(
            l,
            t,
            u,
            e
          );
        break;
      case 31:
        Mt(
          l,
          t,
          u,
          e
        );
        break;
      case 13:
        Mt(
          l,
          t,
          u,
          e
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, i = t.alternate, t.memoizedState !== null ? (a && i !== null && i.memoizedState === null && df(i), f._visibility & 2 ? Mt(
          l,
          t,
          u,
          e
        ) : Za(
          l,
          t
        )) : (a && i !== null && i.memoizedState !== null && df(t), f._visibility & 2 ? Mt(
          l,
          t,
          u,
          e
        ) : (f._visibility |= 2, Ke(
          l,
          t,
          u,
          e,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Rc(i, t);
        break;
      case 24:
        Mt(
          l,
          t,
          u,
          e
        ), n & 2048 && Uc(t.alternate, t);
        break;
      case 30:
        a && (n = t.alternate, n !== null && (Jt(n.child, !0), Jt(t.child, !0))), Mt(
          l,
          t,
          u,
          e
        );
        break;
      default:
        Mt(
          l,
          t,
          u,
          e
        );
    }
  }
  function Ke(l, t, u, e, a) {
    for (a = a && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, f = t, i = u, c = e, r = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Ke(
            n,
            f,
            i,
            c,
            a
          ), Qa(8, f);
          break;
        case 23:
          break;
        case 22:
          var E = f.stateNode;
          f.memoizedState !== null ? E._visibility & 2 ? Ke(
            n,
            f,
            i,
            c,
            a
          ) : Za(
            n,
            f
          ) : (E._visibility |= 2, Ke(
            n,
            f,
            i,
            c,
            a
          )), a && r & 2048 && Rc(
            f.alternate,
            f
          );
          break;
        case 24:
          Ke(
            n,
            f,
            i,
            c,
            a
          ), a && r & 2048 && Uc(f.alternate, f);
          break;
        default:
          Ke(
            n,
            f,
            i,
            c,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Za(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var u = l, e = t, a = e.flags;
        switch (e.tag) {
          case 22:
            Za(u, e), a & 2048 && Rc(
              e.alternate,
              e
            );
            break;
          case 24:
            Za(u, e), a & 2048 && Uc(e.alternate, e);
            break;
          default:
            Za(u, e);
        }
        t = t.sibling;
      }
  }
  var se = 8192;
  function re(l, t, u) {
    if (l.subtreeFlags & se)
      for (l = l.child; l !== null; )
        Rd(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function Rd(l, t, u) {
    switch (l.tag) {
      case 26:
        re(
          l,
          t,
          u
        ), l.flags & se && (l.memoizedState !== null ? Fy(
          u,
          Bt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Gs(u, l)));
        break;
      case 5:
        re(
          l,
          t,
          u
        ), l.flags & se && (l = l.stateNode, (t & 335544128) === t && Gs(u, l));
        break;
      case 3:
      case 4:
        var e = Bt;
        Bt = Ia(l.stateNode.containerInfo), re(
          l,
          t,
          u
        ), Bt = e;
        break;
      case 22:
        l.memoizedState === null && (e = l.alternate, e !== null && e.memoizedState !== null ? (e = se, se = 16777216, re(
          l,
          t,
          u
        ), se = e) : re(
          l,
          t,
          u
        ));
        break;
      case 30:
        if ((l.flags & se) !== 0 && (e = l.memoizedProps.name, e != null && e !== "auto")) {
          var a = l.stateNode;
          a.paired = null, ht === null && (ht = /* @__PURE__ */ new Map()), ht.set(e, a);
        }
        re(
          l,
          t,
          u
        );
        break;
      default:
        re(
          l,
          t,
          u
        );
    }
  }
  function Ud(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Ka(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var e = t[u];
          Gl = e, xd(
            e,
            l
          );
        }
      Ud(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Hd(l), l = l.sibling;
  }
  function Hd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ka(l), l.flags & 2048 && Hu(9, l, l.return);
        break;
      case 3:
        Ka(l);
        break;
      case 12:
        Ka(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yf(l)) : Ka(l);
        break;
      default:
        Ka(l);
    }
  }
  function yf(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var e = t[u];
          Gl = e, xd(
            e,
            l
          );
        }
      Ud(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Hu(8, t, t.return), yf(t);
          break;
        case 22:
          u = t.stateNode, u._visibility & 2 && (u._visibility &= -3, yf(t));
          break;
        default:
          yf(t);
      }
      l = l.sibling;
    }
  }
  function xd(l, t) {
    for (; Gl !== null; ) {
      var u = Gl;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Hu(8, u, t);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var e = u.memoizedState.cachePool.pool;
            e != null && e.refCount++;
          }
          break;
        case 24:
          pa(u.memoizedState.cache);
      }
      if (e = u.child, e !== null) e.return = u, Gl = e;
      else
        l: for (u = l; Gl !== null; ) {
          e = Gl;
          var a = e.sibling, n = e.return;
          if (_d(e), e === u) {
            Gl = null;
            break l;
          }
          if (a !== null) {
            a.return = n, Gl = a;
            break l;
          }
          Gl = n;
        }
    }
  }
  var Zm = {
    getCacheForType: function(l) {
      var t = Ql(pl), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return Ql(pl).controller.signal;
    }
  }, Km = typeof WeakMap == "function" ? WeakMap : Map, ul = 0, yl = null, w = null, W = 0, cl = 0, gt = null, Bu = !1, we = !1, Hc = !1, mu = 0, Ol = 0, qu = 0, me = 0, hf = 0, St = 0, Je = 0, wa = null, nt = null, xc = !1, gf = 0, Bd = 0, Sf = 1 / 0, Ef = null, Yu = null, Tl = 0, Yt = null, ye = null, kt = 0, Bc = 0, qc = null, qd = null, We = null, Fe = null, $e = null, Ja = 0, bf = null;
  function Et() {
    return (ul & 2) !== 0 && W !== 0 ? W & -W : C.T !== null ? wc() : jo();
  }
  function Yd() {
    if (St === 0)
      if ((W & 536870912) === 0 || K) {
        var l = rn;
        rn <<= 1, (rn & 3932160) === 0 && (rn = 262144), St = l;
      } else St = 536870912;
    return l = Vl.current, l !== null && (l.flags |= 32), St;
  }
  function ke(l, t) {
    if (t != null) {
      var u = l.stateNode, e = u.ref;
      e === null && (e = u.ref = gs(
        au(l.memoizedProps, u)
      )), Fe === null && (Fe = []), Fe.push(t.bind(null, e));
    }
  }
  function ft(l, t, u) {
    (l === yl && (cl === 2 || cl === 9) || l.cancelPendingCommit !== null) && (Ie(l, 0), Gu(
      l,
      W,
      St,
      !1
    )), ma(l, u), ((ul & 2) === 0 || l !== yl) && (l === yl && ((ul & 2) === 0 && (me |= u), Ol === 4 && Gu(
      l,
      W,
      St,
      !1
    )), It(l));
  }
  function Gd(l, t, u) {
    if ((ul & 6) !== 0) throw Error(m(327));
    var e = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ra(l, t), a = e ? Wm(l, t) : Gc(l, t, !0), n = e;
    do {
      if (a === 0) {
        we && !e && Gu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !wm(u)) {
          a = Gc(l, t, !1), n = !1;
          continue;
        }
        if (a === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var f = 0;
          else
            f = l.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            l: {
              var i = l;
              a = wa;
              var c = i.current.memoizedState.isDehydrated;
              if (c && (Ie(i, f).flags |= 256), f = Gc(
                i,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Hc && !c) {
                  i.errorRecoveryDisabledLanes |= n, me |= n, a = 4;
                  break l;
                }
                n = nt, nt = a, n !== null && (nt === null ? nt = n : nt.push.apply(
                  nt,
                  n
                ));
              }
              a = f;
            }
            if (n = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          Ie(l, 0), Gu(l, t, 0, !0);
          break;
        }
        l: {
          switch (e = l, n = a, n) {
            case 0:
            case 1:
              throw Error(m(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Gu(
                e,
                t,
                St,
                !Bu
              );
              break l;
            case 2:
              nt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(m(329));
          }
          if ((t & 62914560) === t && (a = gf + 300 - vt(), 10 < a)) {
            if (Gu(
              e,
              t,
              St,
              !Bu
            ), yn(e, 0, !0) !== 0) break l;
            kt = t, e.timeoutHandle = eo(
              jd.bind(
                null,
                e,
                u,
                nt,
                Ef,
                xc,
                t,
                St,
                me,
                Je,
                Bu,
                n,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break l;
          }
          jd(
            e,
            u,
            nt,
            Ef,
            xc,
            t,
            St,
            me,
            Je,
            Bu,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    It(l);
  }
  function jd(l, t, u, e, a, n, f, i, c, r, E, T, d, g) {
    l.timeoutHandle = -1;
    var _ = t.subtreeFlags, p = (n & 335544064) === n;
    if (T = null, (p || _ & 8192 || (_ & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Vt
    }, ht = null, Rd(
      t,
      n,
      T
    ), p && (_ = T, p = l.containerInfo, p = (p.nodeType === 9 ? p : p.ownerDocument).__reactViewTransition, p != null && (_.count++, _.waitingForViewTransition = !0, _ = tn.bind(_), p.finished.then(_, _))), _ = (n & 62914560) === n ? gf - vt() : (n & 4194048) === n ? Bd - vt() : 0, _ = $y(
      T,
      _
    ), _ !== null)) {
      kt = n, l.cancelPendingCommit = _(
        Jd.bind(
          null,
          l,
          t,
          n,
          u,
          e,
          a,
          f,
          i,
          c,
          r,
          E,
          T,
          null,
          d,
          g
        )
      ), Gu(l, n, f, !r);
      return;
    }
    Jd(
      l,
      t,
      n,
      u,
      e,
      a,
      f,
      i,
      c,
      r,
      E,
      T
    );
  }
  function wm(l) {
    for (var t = l; ; ) {
      var u = t.tag;
      if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var e = 0; e < u.length; e++) {
          var a = u[e], n = a.getSnapshot;
          a = a.value;
          try {
            if (!mt(n(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (u = t.child, t.subtreeFlags & 16384 && u !== null)
        u.return = t, t = u;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Gu(l, t, u, e) {
    t = xo(l, t), t &= ~hf, t &= ~me, l.suspendedLanes |= t, l.pingedLanes &= ~t, e && (l.warmLanes |= t), e = l.expirationTimes;
    for (var a = t; 0 < a; ) {
      var n = 31 - st(a), f = 1 << n;
      e[n] = -1, a &= ~f;
    }
    u !== 0 && qo(l, u, t);
  }
  function Tf() {
    return (ul & 6) === 0 ? (Wa(0), !1) : !0;
  }
  function Yc() {
    if (w !== null) {
      if (cl === 0)
        var l = w.return;
      else
        l = w, cu = ue = null, Ki(l), Ge = null, Ra = 0, l = w;
      for (; l !== null; )
        cd(l.alternate, l), l = l.return;
      w = null;
    }
  }
  function Ie(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, hy(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), kt = 0, Yc(), yl = l, w = u = fu(l.current, null), W = t, cl = 0, gt = null, Bu = !1, we = ra(l, t), Hc = !1, Je = St = hf = me = qu = Ol = 0, nt = wa = null, xc = !1, mu = xo(l, t), pn(), u;
  }
  function Xd(l, t) {
    V = null, C.H = Pn, t === Ye || t === jn ? (t = J0(), cl = 3) : t === Ui ? (t = J0(), cl = 4) : cl = t === fc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, gt = t, w === null && (Ol = 1, lf(
      l,
      At(t, l.current)
    ));
  }
  function Qd() {
    var l = Vl.current;
    return l === null ? !0 : (W & 4194048) === W ? Fl === null : (W & 62914560) === W || (W & 536870912) !== 0 ? l === Fl : !1;
  }
  function Vd() {
    var l = C.H;
    return C.H = Pn, l === null ? Pn : l;
  }
  function Ld() {
    var l = C.A;
    return C.A = Zm, l;
  }
  function zf() {
    Ol = 4, Bu || (W & 4194048) !== W && Vl.current !== null || (we = !0), (qu & 134217727) === 0 && (me & 134217727) === 0 || yl === null || Gu(
      yl,
      W,
      St,
      !1
    );
  }
  function Gc(l, t, u) {
    var e = ul;
    ul |= 2;
    var a = Vd(), n = Ld();
    (yl !== l || W !== t) && (Ef = null, Ie(l, t)), t = !1;
    var f = Ol;
    l: do
      try {
        if (cl !== 0 && w !== null) {
          var i = w, c = gt;
          switch (cl) {
            case 8:
              Yc(), f = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Vl.current === null && (t = !0);
              var r = cl;
              if (cl = 0, gt = null, Pe(l, i, c, r), u && we) {
                f = 0;
                break l;
              }
              break;
            default:
              r = cl, cl = 0, gt = null, Pe(l, i, c, r);
          }
        }
        Jm(), f = Ol;
        break;
      } catch (E) {
        Xd(l, E);
      }
    while (!0);
    return t && l.shellSuspendCounter++, cu = ue = null, ul = e, C.H = a, C.A = n, w === null && (yl = null, W = 0, pn()), f;
  }
  function Jm() {
    for (; w !== null; ) Zd(w);
  }
  function Wm(l, t) {
    var u = ul;
    ul |= 2;
    var e = Vd(), a = Ld();
    yl !== l || W !== t ? (Ef = null, Sf = vt() + 500, Ie(l, t)) : we = ra(
      l,
      t
    );
    l: do
      try {
        if (cl !== 0 && w !== null) {
          t = w;
          var n = gt;
          t: switch (cl) {
            case 1:
              cl = 0, gt = null, Pe(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (K0(n)) {
                cl = 0, gt = null, Kd(t);
                break;
              }
              t = function() {
                cl !== 2 && cl !== 9 || yl !== l || (cl = 7), It(l);
              }, n.then(t, t);
              break l;
            case 3:
              cl = 7;
              break l;
            case 4:
              cl = 5;
              break l;
            case 7:
              K0(n) ? (cl = 0, gt = null, Kd(t)) : (cl = 0, gt = null, Pe(l, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (w.tag) {
                case 26:
                  f = w.memoizedState;
                case 5:
                case 27:
                  var i = w;
                  if (f ? qs(f) : i.stateNode.complete) {
                    cl = 0, gt = null;
                    var c = i.sibling;
                    if (c !== null) w = c;
                    else {
                      var r = i.return;
                      r !== null ? (w = r, _f(r)) : w = null;
                    }
                    break t;
                  }
              }
              cl = 0, gt = null, Pe(l, t, n, 5);
              break;
            case 6:
              cl = 0, gt = null, Pe(l, t, n, 6);
              break;
            case 8:
              Yc(), Ol = 6;
              break l;
            default:
              throw Error(m(462));
          }
        }
        Fm();
        break;
      } catch (E) {
        Xd(l, E);
      }
    while (!0);
    return cu = ue = null, C.H = e, C.A = a, ul = u, w !== null ? 0 : (yl = null, W = 0, pn(), Ol);
  }
  function Fm() {
    for (; w !== null && !sr(); )
      Zd(w);
  }
  function Zd(l) {
    var t = fd(l.alternate, l, mu);
    l.memoizedProps = l.pendingProps, t === null ? _f(l) : w = t;
  }
  function Kd(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Pv(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          W
        );
        break;
      case 11:
        t = Pv(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          W
        );
        break;
      case 5:
        Ki(t);
        var e = t;
        e === ql && (K ? (xn(e), e.tag === 5 && e.stateNode != null && (gl = e.stateNode)) : (xn(e), K = !0));
      default:
        cd(u, t), t = w = x0(t, mu), t = fd(u, t, mu);
    }
    l.memoizedProps = l.pendingProps, t === null ? _f(l) : w = t;
  }
  function Pe(l, t, u, e) {
    cu = ue = null, Ki(t), Ge = null, Ra = 0;
    var a = t.return;
    try {
      if (qm(
        l,
        a,
        t,
        u,
        W
      )) {
        Ol = 1, lf(
          l,
          At(u, l.current)
        ), w = null;
        return;
      }
    } catch (n) {
      if (a !== null) throw w = a, n;
      Ol = 1, lf(
        l,
        At(u, l.current)
      ), w = null;
      return;
    }
    t.flags & 32768 ? (K || e === 1 ? l = !0 : we || (W & 536870912) !== 0 ? l = !1 : (Bu = l = !0, (e === 2 || e === 9 || e === 3 || e === 6) && (e = Vl.current, e !== null && e.tag === 13 && (e.flags |= 16384))), wd(t, l)) : _f(t);
  }
  function _f(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        wd(
          t,
          Bu
        );
        return;
      }
      l = t.return;
      var u = Xm(
        t.alternate,
        t,
        mu
      );
      if (u !== null) {
        w = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        w = t;
        return;
      }
      w = t = l;
    } while (t !== null);
    Ol === 0 && (Ol = 5);
  }
  function wd(l, t) {
    do {
      var u = Qm(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, w = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        w = l;
        return;
      }
      w = l = u;
    } while (l !== null);
    Ol = 6, w = null;
  }
  function Jd(l, t, u, e, a, n, f, i, c, r, E, T) {
    l.cancelPendingCommit = null;
    do
      Of();
    while (Tl !== 0);
    if ((ul & 6) !== 0) throw Error(m(327));
    if (t !== null) {
      if (t === l.current) throw Error(m(177));
      l === yl && (w = yl = null, W = 0), ye = t, Yt = l, kt = u, qc = a, qd = e, $m(
        l,
        t,
        u,
        f,
        i,
        c,
        T
      );
    }
  }
  function $m(l, t, u, e, a, n, f) {
    var i = t.lanes | t.childLanes;
    if (Bc = i, i |= Ei, zr(
      l,
      u,
      i,
      e,
      a,
      n
    ), Fe = null, (u & 335544064) === u ? ($e = Om(l), e = 10262) : ($e = null, e = 10256), (t.subtreeFlags & e) !== 0 || (t.flags & e) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, uy(dn, function() {
      return Vc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), of = !1, e = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || e) {
      e = C.T, C.T = null, a = j.p, j.p = 2, n = ul, ul |= 4;
      try {
        Vm(l, t, u);
      } finally {
        ul = n, j.p = a, C.T = e;
      }
    }
    Tl = 1, of ? We = zy(
      f,
      l.containerInfo,
      $e,
      jc,
      Xc,
      Im,
      Qc,
      Vc,
      km
    ) : (jc(), Xc(), Qc());
  }
  function km(l) {
    if (Tl !== 0) {
      var t = Yt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Im() {
    Tl === 3 && (Tl = 0, Md(ye, Yt), Tl = 4);
  }
  function jc() {
    if (Tl === 1) {
      Tl = 0;
      var l = Yt, t = ye, u = kt, e = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || e) {
        e = C.T, C.T = null;
        var a = j.p;
        j.p = 2;
        var n = ul;
        ul |= 4;
        try {
          La = sf = !1, Dd(t, l, u), u = lo;
          var f = O0(l.containerInfo), i = u.focusedElem, c = u.selectionRange;
          if (f !== i && i && i.ownerDocument && _0(
            i.ownerDocument.documentElement,
            i
          )) {
            if (c !== null && mi(i)) {
              var r = c.start, E = c.end;
              if (E === void 0 && (E = r), "selectionStart" in i)
                i.selectionStart = r, i.selectionEnd = Math.min(
                  E,
                  i.value.length
                );
              else {
                var T = i.ownerDocument || document, d = T && T.defaultView || window;
                if (d.getSelection) {
                  var g = d.getSelection(), _ = i.textContent.length, p = Math.min(c.start, _), L = c.end === void 0 ? p : Math.min(c.end, _);
                  !g.extend && p > L && (f = L, L = p, p = f);
                  var s = z0(
                    i,
                    p
                  ), o = z0(
                    i,
                    L
                  );
                  if (s && o && (g.rangeCount !== 1 || g.anchorNode !== s.node || g.anchorOffset !== s.offset || g.focusNode !== o.node || g.focusOffset !== o.offset)) {
                    var y = T.createRange();
                    y.setStart(s.node, s.offset), g.removeAllRanges(), p > L ? (g.addRange(y), g.extend(o.node, o.offset)) : (y.setEnd(o.node, o.offset), g.addRange(y));
                  }
                }
              }
            }
            for (T = [], g = i; g = g.parentNode; )
              g.nodeType === 1 && T.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < T.length; i++) {
              var b = T[i];
              b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
            }
          }
          ia = !!Pc, lo = Pc = null;
        } finally {
          ul = n, j.p = a, C.T = e;
        }
      }
      l.current = t, Tl = 2;
    }
  }
  function Xc() {
    if (Tl === 2) {
      Tl = 0;
      var l = Yt, t = ye, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = C.T, C.T = null;
        var e = j.p;
        j.p = 2;
        var a = ul;
        ul |= 4;
        try {
          Td(l, t.alternate, t);
        } finally {
          ul = a, j.p = e, C.T = u;
        }
      }
      Tl = 3;
    }
  }
  function Qc() {
    if (Tl === 4 || Tl === 3) {
      Tl = 0;
      var l = We;
      We = null, rr();
      var t = Yt, u = ye, e = kt, a = qd, n = (e & 335544064) === e ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? Tl = 5 : (Tl = 0, ye = Yt = null, Wd(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Yu = null), $f(e), u = u.stateNode, dt && typeof dt.onCommitFiberRoot == "function")
        try {
          dt.onCommitFiberRoot(
            sa,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        u = C.T, n = j.p, j.p = 2, C.T = null;
        try {
          for (var f = t.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            f(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          C.T = u, j.p = n;
        }
      }
      if (a = Fe, f = $e, $e = null, a !== null && (Fe = null, f === null && (f = []), l !== null))
        for (c = 0; c < a.length; c++)
          u = (0, a[c])(
            f
          ), u !== void 0 && l.finished.finally(u);
      (kt & 3) !== 0 && Of(), It(t), n = t.pendingLanes, (e & 261930) !== 0 && (n & 42) !== 0 ? t === bf ? Ja++ : (Ja = 0, bf = t) : (Ja = 0, bf = null), Wa(0);
    }
  }
  function Wd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, pa(t)));
  }
  function Of() {
    return We !== null && (We.skipTransition(), We = null), jc(), Xc(), Qc(), Vc();
  }
  function Vc() {
    if (Tl !== 5) return !1;
    var l = Yt, t = Bc;
    Bc = 0;
    var u = $f(kt), e = C.T, a = j.p;
    try {
      j.p = 32 > u ? 32 : u, C.T = null, u = qc, qc = null;
      var n = Yt, f = kt;
      if (Tl = 0, ye = Yt = null, kt = 0, (ul & 6) !== 0) throw Error(m(331));
      var i = ul;
      if (ul |= 4, Hd(n.current), Cd(
        n,
        n.current,
        f,
        u
      ), ul = i, Wa(0, !1), dt && typeof dt.onPostCommitFiberRoot == "function")
        try {
          dt.onPostCommitFiberRoot(sa, n);
        } catch {
        }
      return !0;
    } finally {
      j.p = a, C.T = e, Wd(l, t);
    }
  }
  function Fd(l, t, u) {
    t = At(u, t), t = nc(l.stateNode, t, 2), l = Mu(l, t, 2), l !== null && (ma(l, 2), It(l));
  }
  function ol(l, t, u) {
    if (l.tag === 3)
      Fd(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Fd(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var e = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof e.componentDidCatch == "function" && (Yu === null || !Yu.has(e))) {
            l = At(u, l), u = Kv(2), e = Mu(t, u, 2), e !== null && (wv(
              u,
              e,
              t,
              l
            ), ma(e, 2), It(e));
            break;
          }
        }
        t = t.return;
      }
  }
  function Lc(l, t, u) {
    var e = l.pingCache;
    if (e === null) {
      e = l.pingCache = new Km();
      var a = /* @__PURE__ */ new Set();
      e.set(t, a);
    } else
      a = e.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), e.set(t, a));
    a.has(u) || (Hc = !0, a.add(u), l = Pm.bind(null, l, t, u), t.then(l, l));
  }
  function Pm(l, t, u) {
    var e = l.pingCache;
    e !== null && e.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, yl === l && (W & u) === u && ((Ol === 4 || Ol === 3 && (W & 62914560) === W && 300 > vt() - gf) && (ul & 2) === 0 ? Ie(l, 0) : hf |= u, Je === W && (Je = 0)), It(l);
  }
  function $d(l, t) {
    t === 0 && (t = Bo()), l = Pu(l, t), l !== null && (ma(l, t), It(l));
  }
  function ly(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), $d(l, u);
  }
  function ty(l, t) {
    var u = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var e = l.stateNode, a = l.memoizedState;
        a !== null && (u = a.retryLane);
        break;
      case 19:
        e = l.stateNode;
        break;
      case 22:
        e = l.stateNode._retryCache;
        break;
      default:
        throw Error(m(314));
    }
    e !== null && e.delete(t), $d(l, u);
  }
  function uy(l, t) {
    return wf(l, t);
  }
  var la = null, ta = null, Zc = !1, Af = !1, Kc = !1, ju = 0;
  function It(l) {
    l !== ta && l.next === null && (ta === null ? la = ta = l : ta = ta.next = l), Af = !0, Zc || (Zc = !0, ay());
  }
  function Wa(l, t) {
    if (!Kc && Af) {
      Kc = !0;
      do
        for (var u = !1, e = la; e !== null; ) {
          if (l !== 0) {
            var a = e.pendingLanes;
            if (a === 0) var n = 0;
            else {
              var f = e.suspendedLanes, i = e.pingedLanes;
              n = (1 << 31 - st(42 | l) + 1) - 1, n &= a & ~(f & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, ls(e, n));
          } else
            n = W, n = yn(
              e,
              e === yl ? n : 0,
              e.cancelPendingCommit !== null || e.timeoutHandle !== -1
            ), (n & 3) === 0 || ra(e, n) || (u = !0, ls(e, n));
          e = e.next;
        }
      while (u);
      Kc = !1;
    }
  }
  function ey() {
    kd();
  }
  function kd() {
    Af = Zc = !1;
    var l = 0;
    ju !== 0 && yy() && (l = ju);
    for (var t = vt(), u = null, e = la; e !== null; ) {
      var a = e.next, n = Id(e, t);
      n === 0 ? (e.next = null, u === null ? la = a : u.next = a, a === null && (ta = u)) : (u = e, (l !== 0 || (n & 3) !== 0) && (Af = !0)), e = a;
    }
    Tl !== 0 && Tl !== 5 || Wa(l), ju !== 0 && (ju = 0);
  }
  function Id(l, t) {
    for (var u = l.suspendedLanes, e = l.pingedLanes, a = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - st(n), i = 1 << f, c = a[f];
      c === -1 ? ((i & u) === 0 || (i & e) !== 0) && (a[f] = Tr(i, t)) : c <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = yl, u = W, u = yn(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e = l.callbackNode, u === 0 || l === t && (cl === 2 || cl === 9) || l.cancelPendingCommit !== null)
      return e !== null && e !== null && Jf(e), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || ra(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (e !== null && Jf(e), $f(u)) {
        case 2:
        case 8:
          u = Uo;
          break;
        case 32:
          u = dn;
          break;
        case 268435456:
          u = Ho;
          break;
        default:
          u = dn;
      }
      return e = Pd.bind(null, l), u = wf(u, e), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return e !== null && e !== null && Jf(e), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function Pd(l, t) {
    if (Tl !== 0 && Tl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Of() && l.callbackNode !== u)
      return null;
    var e = W;
    return e = yn(
      l,
      l === yl ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e === 0 ? null : (Gd(l, e, t), Id(l, vt()), l.callbackNode != null && l.callbackNode === u ? Pd.bind(null, l) : null);
  }
  function ls(l, t) {
    if (Of()) return null;
    Gd(l, t, !0);
  }
  function ay() {
    gy(function() {
      (ul & 6) !== 0 ? wf(
        Ro,
        ey
      ) : kd();
    });
  }
  function wc() {
    if (ju === 0) {
      var l = ne;
      l === 0 && (l = sn, sn <<= 1, (sn & 261888) === 0 && (sn = 256)), ju = l;
    }
    return ju;
  }
  function ts(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : bn(l);
  }
  function ny(l, t, u, e, a) {
    if (t === "submit" && u && u.stateNode === a) {
      var n = ts(
        (a[tt] || null).action
      ), f = e.submitter;
      f && (t = (t = f[tt] || null) ? ts(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var i = new On(
        "action",
        "action",
        null,
        e,
        a
      );
      l.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (e.defaultPrevented) {
                if (ju !== 0) {
                  var c = new FormData(a, f);
                  lc(
                    u,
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
                typeof n == "function" && (i.preventDefault(), c = new FormData(a, f), lc(
                  u,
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
  for (var Jc = 0; Jc < Si.length; Jc++) {
    var Wc = Si[Jc], fy = Wc.toLowerCase(), iy = Wc[0].toUpperCase() + Wc.slice(1);
    Ht(
      fy,
      "on" + iy
    );
  }
  Ht(D0, "onAnimationEnd"), Ht(p0, "onAnimationIteration"), Ht(M0, "onAnimationStart"), Ht("dblclick", "onDoubleClick"), Ht("focusin", "onFocus"), Ht("focusout", "onBlur"), Ht(hm, "onTransitionRun"), Ht(gm, "onTransitionStart"), Ht(Sm, "onTransitionCancel"), Ht(C0, "onTransitionEnd"), _e("onMouseEnter", ["mouseout", "mouseover"]), _e("onMouseLeave", ["mouseout", "mouseover"]), _e("onPointerEnter", ["pointerout", "pointerover"]), _e("onPointerLeave", ["pointerout", "pointerover"]), $u(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), $u(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), $u("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), $u(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), $u(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), $u(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Fa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), cy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fa)
  );
  function us(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var e = l[u], a = e.event;
      e = e.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var f = e.length - 1; 0 <= f; f--) {
            var i = e[f], c = i.instance, r = i.currentTarget;
            if (i = i.listener, c !== n && a.isPropagationStopped())
              break l;
            n = i, a.currentTarget = r;
            try {
              n(a);
            } catch (E) {
              Dn(E);
            }
            a.currentTarget = null, n = c;
          }
        else
          for (f = 0; f < e.length; f++) {
            if (i = e[f], c = i.instance, r = i.currentTarget, i = i.listener, c !== n && a.isPropagationStopped())
              break l;
            n = i, a.currentTarget = r;
            try {
              n(a);
            } catch (E) {
              Dn(E);
            }
            a.currentTarget = null, n = c;
          }
      }
    }
  }
  function J(l, t) {
    var u = t[Qo];
    u === void 0 && (u = t[Qo] = /* @__PURE__ */ new Set());
    var e = l + "__bubble";
    u.has(e) || (es(t, l, 2, !1), u.add(e));
  }
  function Fc(l, t, u) {
    var e = 0;
    t && (e |= 4), es(
      u,
      l,
      e,
      t
    );
  }
  var Nf = "_reactListening" + Math.random().toString(36).slice(2);
  function $c(l) {
    if (!l[Nf]) {
      l[Nf] = !0, Zo.forEach(function(u) {
        u !== "selectionchange" && (cy.has(u) || Fc(u, !1, l), Fc(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Nf] || (t[Nf] = !0, Fc("selectionchange", !1, t));
    }
  }
  function es(l, t, u, e) {
    switch (ws(t)) {
      case 2:
        var a = l1;
        break;
      case 8:
        a = t1;
        break;
      default:
        a = go;
    }
    u = a.bind(
      null,
      t,
      u,
      l
    ), a = void 0, !ai || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), e ? a !== void 0 ? l.addEventListener(t, u, {
      capture: !0,
      passive: a
    }) : l.addEventListener(t, u, !0) : a !== void 0 ? l.addEventListener(t, u, {
      passive: a
    }) : l.addEventListener(t, u, !1);
  }
  function kc(l, t, u, e, a) {
    var n = e;
    if ((t & 1) === 0 && (t & 2) === 0 && e !== null)
      l: for (; ; ) {
        if (e === null) return;
        var f = e.tag;
        if (f === 3 || f === 4) {
          var i = e.stateNode.containerInfo;
          if (i === a) break;
          if (f === 4)
            for (f = e.return; f !== null; ) {
              var c = f.tag;
              if ((c === 3 || c === 4) && f.stateNode.containerInfo === a)
                return;
              f = f.return;
            }
          for (; i !== null; ) {
            if (f = Fu(i), f === null) return;
            if (c = f.tag, c === 5 || c === 6 || c === 26 || c === 27) {
              e = n = f;
              continue l;
            }
            i = i.parentNode;
          }
        }
        e = e.return;
      }
    e0(function() {
      var r = n, E = ui(u), T = [];
      l: {
        var d = R0.get(l);
        if (d !== void 0) {
          var g = On, _ = l;
          switch (l) {
            case "keypress":
              if (zn(u) === 0) break l;
            case "keydown":
            case "keyup":
              g = wr;
              break;
            case "focusin":
              _ = "focus", g = ci;
              break;
            case "focusout":
              _ = "blur", g = ci;
              break;
            case "beforeblur":
            case "afterblur":
              g = ci;
              break;
            case "click":
              if (u.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = f0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = xr;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = kr;
              break;
            case D0:
            case p0:
            case M0:
              g = Yr;
              break;
            case C0:
              g = Pr;
              break;
            case "scroll":
            case "scrollend":
              g = Ur;
              break;
            case "wheel":
              g = tm;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = jr;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = c0;
              break;
            case "submit":
              g = Fr;
              break;
            case "toggle":
            case "beforetoggle":
              g = em;
          }
          var p = (t & 4) !== 0, L = !p && (l === "scroll" || l === "scrollend"), s = p ? d !== null ? d + "Capture" : null : d;
          p = [];
          for (var o = r, y; o !== null; ) {
            var b = o;
            if (y = b.stateNode, b = b.tag, b !== 5 && b !== 26 && b !== 27 || y === null || s === null || (b = ga(o, s), b != null && p.push(
              $a(o, b, y)
            )), L) break;
            o = o.return;
          }
          0 < p.length && (d = new g(
            d,
            _,
            null,
            u,
            E
          ), T.push({ event: d, listeners: p }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", d = l === "mouseout" || l === "pointerout", g && u !== ti && (_ = u.relatedTarget || u.fromElement) && (Fu(_) || _[be]))
            break l;
          (d || g) && (_ = E.window === E ? E : (g = E.ownerDocument) ? g.defaultView || g.parentWindow : window, d ? (g = u.relatedTarget || u.toElement, d = r, g = g ? Fu(g) : null, g !== null && (L = Q(g), p = g.tag, g !== L || p !== 5 && p !== 27 && p !== 6) && (g = null)) : (d = null, g = r), d !== g && (p = f0, b = "onMouseLeave", s = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (p = c0, b = "onPointerLeave", s = "onPointerEnter", o = "pointer"), L = d == null ? _ : ha(d), y = g == null ? _ : ha(g), _ = new p(
            b,
            o + "leave",
            d,
            u,
            E
          ), _.target = L, _.relatedTarget = y, b = null, Fu(E) === r && (p = new p(
            s,
            o + "enter",
            g,
            u,
            E
          ), p.target = y, p.relatedTarget = L, b = p), L = b, p = d && g ? Wl(
            d,
            g,
            oy
          ) : null, d !== null && as(
            T,
            _,
            d,
            p,
            !1
          ), g !== null && L !== null && as(
            T,
            L,
            g,
            p,
            !0
          )));
        }
        l: {
          if (d = r ? ha(r) : window, g = d.nodeName && d.nodeName.toLowerCase(), g === "select" || g === "input" && d.type === "file")
            var N = h0;
          else if (m0(d))
            if (g0)
              N = rm;
            else {
              N = dm;
              var F = vm;
            }
          else
            g = d.nodeName, !g || g.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? r && li(r.elementType) && (N = h0) : N = sm;
          if (N && (N = N(l, r))) {
            y0(
              T,
              N,
              u,
              E
            );
            break l;
          }
          F && F(l, d, r);
        }
        switch (F = r ? ha(r) : window, l) {
          case "focusin":
            (m0(F) || F.contentEditable === "true") && (Me = F, yi = r, Aa = null);
            break;
          case "focusout":
            Aa = yi = Me = null;
            break;
          case "mousedown":
            hi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            hi = !1, A0(T, u, E);
            break;
          case "selectionchange":
            if (ym) break;
          case "keydown":
          case "keyup":
            A0(T, u, E);
        }
        var R;
        if (vi)
          l: {
            switch (l) {
              case "compositionstart":
                var B = "onCompositionStart";
                break l;
              case "compositionend":
                B = "onCompositionEnd";
                break l;
              case "compositionupdate":
                B = "onCompositionUpdate";
                break l;
            }
            B = void 0;
          }
        else
          pe ? s0(l, u) && (B = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (B = "onCompositionStart");
        B && (o0 && u.locale !== "ko" && (pe || B !== "onCompositionStart" ? B === "onCompositionEnd" && pe && (R = a0()) : (bu = E, ni = "value" in bu ? bu.value : bu.textContent, pe = !0)), F = Df(r, B), 0 < F.length && (B = new i0(
          B,
          l,
          null,
          u,
          E
        ), T.push({ event: B, listeners: F }), R ? B.data = R : (R = r0(u), R !== null && (B.data = R)))), (R = nm ? fm(l, u) : im(l, u)) && (B = Df(r, "onBeforeInput"), 0 < B.length && (F = new i0(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          E
        ), T.push({
          event: F,
          listeners: B
        }), F.data = R)), ny(
          T,
          l,
          r,
          u,
          E
        );
      }
      us(T, t);
    });
  }
  function $a(l, t, u) {
    return {
      instance: l,
      listener: t,
      currentTarget: u
    };
  }
  function Df(l, t) {
    for (var u = t + "Capture", e = []; l !== null; ) {
      var a = l, n = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || n === null || (a = ga(l, u), a != null && e.unshift(
        $a(l, a, n)
      ), a = ga(l, t), a != null && e.push(
        $a(l, a, n)
      )), l.tag === 3) return e;
      l = l.return;
    }
    return [];
  }
  function oy(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function as(l, t, u, e, a) {
    for (var n = t._reactName, f = []; u !== null && u !== e; ) {
      var i = u, c = i.alternate, r = i.stateNode;
      if (i = i.tag, c !== null && c === e) break;
      i !== 5 && i !== 26 && i !== 27 || r === null || (c = r, a ? (r = ga(u, n), r != null && f.unshift(
        $a(u, r, c)
      )) : a || (r = ga(u, n), r != null && f.push(
        $a(u, r, c)
      ))), u = u.return;
    }
    f.length !== 0 && l.push({ event: t, listeners: f });
  }
  var vy = /\r\n?/g, dy = /\u0000|\uFFFD/g;
  function ns(l) {
    return (typeof l == "string" ? l : "" + l).replace(vy, `
`).replace(dy, "");
  }
  function fs(l, t) {
    return t = ns(t), ns(l) === t;
  }
  function vl(l, t, u, e, a, n) {
    switch (u) {
      case "children":
        if (typeof e == "string")
          t === "body" || t === "textarea" && e === "" || Ae(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          t !== "body" && Ae(l, "" + e);
        else return;
        break;
      case "className":
        En(l, "class", e);
        break;
      case "tabIndex":
        En(l, "tabindex", e);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        En(l, u, e);
        break;
      case "style":
        t0(l, e, n);
        return;
      case "data":
        if (t !== "object") {
          En(l, "data", e);
          break;
        }
      case "src":
      case "href":
        if (e === "" && (t !== "a" || u !== "href")) {
          l.removeAttribute(u);
          break;
        }
        if (e == null || typeof e == "function" || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(u);
          break;
        }
        e = bn(e), l.setAttribute(u, e);
        break;
      case "action":
      case "formAction":
        if (typeof e == "function") {
          l.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (u === "formAction" ? (t !== "input" && vl(l, t, "name", a.name, a, null), vl(
            l,
            t,
            "formEncType",
            a.formEncType,
            a,
            null
          ), vl(
            l,
            t,
            "formMethod",
            a.formMethod,
            a,
            null
          ), vl(
            l,
            t,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (vl(l, t, "encType", a.encType, a, null), vl(l, t, "method", a.method, a, null), vl(l, t, "target", a.target, a, null)));
        if (e == null || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(u);
          break;
        }
        e = bn(e), l.setAttribute(u, e);
        break;
      case "onClick":
        e != null && (l.onclick = Vt);
        return;
      case "onScroll":
        e != null && J("scroll", l);
        return;
      case "onScrollEnd":
        e != null && J("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(m(61));
          if (u = e.__html, u != null) {
            if (a.children != null) throw Error(m(60));
            (n != null ? n.__html : void 0) !== u && (l.innerHTML = u);
          }
        }
        break;
      case "multiple":
        l.multiple = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "muted":
        l.muted = e && typeof e != "function" && typeof e != "symbol";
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
        if (e == null || typeof e == "function" || typeof e == "boolean" || typeof e == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        u = bn(e), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          u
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
        e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(u, e) : l.removeAttribute(u);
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
        e && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
        break;
      case "capture":
      case "download":
        e === !0 ? l.setAttribute(u, "") : e !== !1 && e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(u, e) : l.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        e != null && typeof e != "function" && typeof e != "symbol" && !isNaN(e) && 1 <= e ? l.setAttribute(u, e) : l.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        e == null || typeof e == "function" || typeof e == "symbol" || isNaN(e) ? l.removeAttribute(u) : l.setAttribute(u, e);
        break;
      case "popover":
        J("beforetoggle", l), J("toggle", l), Sn(l, "popover", e);
        break;
      case "xlinkActuate":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          e
        );
        break;
      case "xlinkArcrole":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          e
        );
        break;
      case "xlinkRole":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          e
        );
        break;
      case "xlinkShow":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          e
        );
        break;
      case "xlinkTitle":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          e
        );
        break;
      case "xlinkType":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          e
        );
        break;
      case "xmlBase":
        uu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          e
        );
        break;
      case "xmlLang":
        uu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          e
        );
        break;
      case "xmlSpace":
        uu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          e
        );
        break;
      case "is":
        Sn(l, "is", e);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = Cr.get(u) || u, Sn(l, u, e);
        else return;
    }
    P = !0;
  }
  function Ic(l, t, u, e, a, n) {
    switch (u) {
      case "style":
        t0(l, e, n);
        return;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(m(61));
          if (u = e.__html, u != null) {
            if (a.children != null) throw Error(m(60));
            (n != null ? n.__html : void 0) !== u && (l.innerHTML = u);
          }
        }
        break;
      case "children":
        if (typeof e == "string") Ae(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          Ae(l, "" + e);
        else return;
        break;
      case "onScroll":
        e != null && J("scroll", l);
        return;
      case "onScrollEnd":
        e != null && J("scrollend", l);
        return;
      case "onClick":
        e != null && (l.onclick = Vt);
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
        if (!Ko.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (a = u.endsWith("Capture"), n = u.slice(2, a ? u.length - 7 : void 0), t = l[tt] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, a), typeof e == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, e, a);
              break l;
            }
            P = !0, u in l ? l[u] = e : e === !0 ? l.setAttribute(u, "") : Sn(l, u, e);
          }
        return;
    }
    P = !0;
  }
  function Kl(l, t, u) {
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
        J("error", l), J("load", l);
        var e = !1, a = !1, n;
        for (n in u)
          if (u.hasOwnProperty(n)) {
            var f = u[n];
            if (f != null)
              switch (n) {
                case "src":
                  e = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(m(137, t));
                default:
                  vl(l, t, n, f, u, null);
              }
          }
        a && vl(l, t, "srcSet", u.srcSet, u, null), e && vl(l, t, "src", u.src, u, null);
        return;
      case "input":
        J("invalid", l);
        var i = n = f = a = null, c = null, r = null;
        for (e in u)
          if (u.hasOwnProperty(e)) {
            var E = u[e];
            if (E != null)
              switch (e) {
                case "name":
                  a = E;
                  break;
                case "type":
                  f = E;
                  break;
                case "checked":
                  c = E;
                  break;
                case "defaultChecked":
                  r = E;
                  break;
                case "value":
                  n = E;
                  break;
                case "defaultValue":
                  i = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(m(137, t));
                  break;
                default:
                  vl(l, t, e, E, u, null);
              }
          }
        ko(
          l,
          n,
          i,
          c,
          r,
          f,
          a,
          !1
        );
        return;
      case "select":
        J("invalid", l), e = f = n = null;
        for (a in u)
          if (u.hasOwnProperty(a) && (i = u[a], i != null))
            switch (a) {
              case "value":
                n = i;
                break;
              case "defaultValue":
                f = i;
                break;
              case "multiple":
                e = i;
              default:
                vl(l, t, a, i, u, null);
            }
        t = n, u = f, l.multiple = !!e, t != null ? Oe(l, !!e, t, !1) : u != null && Oe(l, !!e, u, !0);
        return;
      case "textarea":
        J("invalid", l), n = a = e = null;
        for (f in u)
          if (u.hasOwnProperty(f) && (i = u[f], i != null))
            switch (f) {
              case "value":
                e = i;
                break;
              case "defaultValue":
                a = i;
                break;
              case "children":
                n = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(m(91));
                break;
              default:
                vl(l, t, f, i, u, null);
            }
        Po(l, e, a, n);
        return;
      case "option":
        for (c in u)
          if (u.hasOwnProperty(c) && (e = u[c], e != null))
            switch (c) {
              case "selected":
                l.selected = e && typeof e != "function" && typeof e != "symbol";
                break;
              default:
                vl(l, t, c, e, u, null);
            }
        return;
      case "dialog":
        J("beforetoggle", l), J("toggle", l), J("cancel", l), J("close", l);
        break;
      case "iframe":
      case "object":
        J("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Fa.length; e++)
          J(Fa[e], l);
        break;
      case "image":
        J("error", l), J("load", l);
        break;
      case "details":
        J("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        J("error", l), J("load", l);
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
        for (r in u)
          if (u.hasOwnProperty(r) && (e = u[r], e != null))
            switch (r) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(m(137, t));
              default:
                vl(l, t, r, e, u, null);
            }
        return;
      default:
        if (li(t)) {
          for (E in u)
            u.hasOwnProperty(E) && (e = u[E], e !== void 0 && Ic(
              l,
              t,
              E,
              e,
              u,
              void 0
            ));
          return;
        }
    }
    for (i in u)
      u.hasOwnProperty(i) && (e = u[i], e != null && vl(l, t, i, e, u, null));
  }
  var sy = {};
  function ry(l, t, u, e) {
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
        var a = null, n = null, f = null, i = null, c = null, r = null, E = null;
        for (g in u) {
          var T = u[g];
          if (u.hasOwnProperty(g) && T != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                c = T;
              default:
                e.hasOwnProperty(g) || vl(l, t, g, null, e, T);
            }
        }
        for (var d in e) {
          var g = e[d];
          if (T = u[d], e.hasOwnProperty(d) && (g != null || T != null))
            switch (d) {
              case "type":
                g !== T && (P = !0), n = g;
                break;
              case "name":
                g !== T && (P = !0), a = g;
                break;
              case "checked":
                g !== T && (P = !0), r = g;
                break;
              case "defaultChecked":
                g !== T && (P = !0), E = g;
                break;
              case "value":
                g !== T && (P = !0), f = g;
                break;
              case "defaultValue":
                g !== T && (P = !0), i = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(m(137, t));
                break;
              default:
                g !== T && vl(
                  l,
                  t,
                  d,
                  g,
                  e,
                  T
                );
            }
        }
        If(
          l,
          f,
          i,
          c,
          r,
          E,
          n,
          a
        );
        return;
      case "select":
        g = f = i = d = null;
        for (n in u)
          if (c = u[n], u.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = c;
              default:
                e.hasOwnProperty(n) || vl(
                  l,
                  t,
                  n,
                  null,
                  e,
                  c
                );
            }
        for (a in e)
          if (n = e[a], c = u[a], e.hasOwnProperty(a) && (n != null || c != null))
            switch (a) {
              case "value":
                n !== c && (P = !0), d = n;
                break;
              case "defaultValue":
                n !== c && (P = !0), i = n;
                break;
              case "multiple":
                n !== c && (P = !0), f = n;
              default:
                n !== c && vl(
                  l,
                  t,
                  a,
                  n,
                  e,
                  c
                );
            }
        t = i, u = f, e = g, d != null ? Oe(l, !!u, d, !1) : !!e != !!u && (t != null ? Oe(l, !!u, t, !0) : Oe(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        g = d = null;
        for (i in u)
          if (a = u[i], u.hasOwnProperty(i) && a != null && !e.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                vl(l, t, i, null, e, a);
            }
        for (f in e)
          if (a = e[f], n = u[f], e.hasOwnProperty(f) && (a != null || n != null))
            switch (f) {
              case "value":
                a !== n && (P = !0), d = a;
                break;
              case "defaultValue":
                a !== n && (P = !0), g = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(m(91));
                break;
              default:
                a !== n && vl(l, t, f, a, e, n);
            }
        Io(l, d, g);
        return;
      case "option":
        for (var _ in u)
          if (d = u[_], u.hasOwnProperty(_) && d != null && !e.hasOwnProperty(_))
            switch (_) {
              case "selected":
                l.selected = !1;
                break;
              default:
                vl(
                  l,
                  t,
                  _,
                  null,
                  e,
                  d
                );
            }
        for (c in e)
          if (d = e[c], g = u[c], e.hasOwnProperty(c) && d !== g && (d != null || g != null))
            switch (c) {
              case "selected":
                d !== g && (P = !0), l.selected = d && typeof d != "function" && typeof d != "symbol";
                break;
              default:
                vl(
                  l,
                  t,
                  c,
                  d,
                  e,
                  g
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
        for (var p in u)
          d = u[p], u.hasOwnProperty(p) && d != null && !e.hasOwnProperty(p) && vl(l, t, p, null, e, d);
        for (r in e)
          if (d = e[r], g = u[r], e.hasOwnProperty(r) && d !== g && (d != null || g != null))
            switch (r) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null)
                  throw Error(m(137, t));
                break;
              default:
                vl(
                  l,
                  t,
                  r,
                  d,
                  e,
                  g
                );
            }
        return;
      default:
        if (li(t)) {
          for (var L in u)
            d = u[L], u.hasOwnProperty(L) && d !== void 0 && !e.hasOwnProperty(L) && Ic(
              l,
              t,
              L,
              void 0,
              e,
              d
            );
          for (E in e)
            d = e[E], g = u[E], !e.hasOwnProperty(E) || d === g || d === void 0 && g === void 0 || Ic(
              l,
              t,
              E,
              d,
              e,
              g
            );
          return;
        }
    }
    for (var s in u)
      d = u[s], u.hasOwnProperty(s) && d != null && !e.hasOwnProperty(s) && vl(l, t, s, null, e, d);
    for (T in e)
      d = e[T], g = u[T], !e.hasOwnProperty(T) || d === g || d == null && g == null || vl(l, t, T, d, e, g);
  }
  function is(l) {
    switch (l) {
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
  function my() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), e = 0; e < u.length; e++) {
        var a = u[e], n = a.transferSize, f = a.initiatorType, i = a.duration;
        if (n && i && is(f)) {
          for (f = 0, i = a.responseEnd, e += 1; e < u.length; e++) {
            var c = u[e], r = c.startTime;
            if (r > i) break;
            var E = c.transferSize, T = c.initiatorType;
            E && is(T) && (c = c.responseEnd, f += E * (c < i ? 1 : (i - r) / (c - r)));
          }
          if (--e, t += 8 * (n + f) / (a.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Pc = null, lo = null;
  function ka(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function cs(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function os(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function vs(l, t, u, e) {
    return u = ka(
      u
    ).createElement(l), u[Xl] = e, u[tt] = t, Kl(u, l, t), Bl(u), u;
  }
  function to(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var uo = null;
  function yy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === uo ? !1 : (uo = l, !0) : (uo = null, !1);
  }
  var eo = typeof setTimeout == "function" ? setTimeout : void 0, hy = typeof clearTimeout == "function" ? clearTimeout : void 0, ds = typeof Promise == "function" ? Promise : void 0, ss = typeof requestAnimationFrame == "function" ? requestAnimationFrame : eo, gy = typeof queueMicrotask == "function" ? queueMicrotask : typeof ds < "u" ? function(l) {
    return ds.resolve(null).then(l).catch(Sy);
  } : eo;
  function Sy(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Xu(l) {
    return l === "head";
  }
  function rs(l, t) {
    var u = t, e = 0;
    do {
      var a = u.nextSibling;
      if (l.removeChild(u), a && a.nodeType === 8)
        if (u = a.data, u === "/$" || u === "/&") {
          if (e === 0) {
            l.removeChild(a), ca(t);
            return;
          }
          e--;
        } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
          e++;
        else if (u === "html")
          so(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, so(u);
          for (var n = u.firstChild; n; ) {
            var f = n.nextSibling, i = n.nodeName;
            n[ya] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = f;
          }
        } else
          u === "body" && so(l.ownerDocument.body);
      u = a;
    } while (u);
    ca(t);
  }
  function ms(l, t) {
    var u = l;
    l = 0;
    do {
      var e = u.nextSibling;
      if (u.nodeType === 1 ? t ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (t ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), e && e.nodeType === 8)
        if (u = e.data, u === "/$") {
          if (l === 0) break;
          l--;
        } else
          u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
      u = e;
    } while (u);
  }
  function ys(l, t, u) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, u != null && (l.style.viewTransitionClass = u), u = getComputedStyle(l), u.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var e = 1;
      else
        for (var a = e = 0; a < t.length; a++) {
          var n = t[a];
          0 < n.width && 0 < n.height && e++;
        }
      e === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + u.paddingTop, l.marginBottom = "-" + u.paddingBottom);
    }
  }
  function hs(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Ey(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function ao(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return Ey(t, u, l);
  }
  function by(l) {
    return l.documentElement.clientHeight;
  }
  function Ty(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function zy(l, t, u, e, a, n, f, i, c) {
    var r = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var E = r.startViewTransition({
        update: function() {
          var d = r.defaultView, g = d.navigation && d.navigation.transition, _ = r.fonts.status;
          e();
          var p = [];
          if (_ === "loaded" && (by(r), r.fonts.status === "loading" && p.push(r.fonts.ready)), _ = p.length, l !== null)
            for (var L = l.suspenseyImages, s = 0, o = 0; o < L.length; o++) {
              var y = L[o];
              if (!y.complete) {
                var b = y.getBoundingClientRect();
                if (0 < b.bottom && 0 < b.right && b.top < d.innerHeight && b.left < d.innerWidth) {
                  if (s += Ys(y), s > Cf) {
                    p.length = _;
                    break;
                  }
                  y = new Promise(
                    Ty.bind(y)
                  ), p.push(y);
                }
              }
            }
          if (0 < p.length)
            return d = Promise.race([
              Promise.all(p),
              new Promise(function(N) {
                return setTimeout(N, 500);
              })
            ]).then(a, a), (g ? Promise.allSettled([g.finished, d]) : d).then(n, n);
          if (a(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: u
      });
      r.__reactViewTransition = E;
      var T = [];
      return E.ready.then(
        function() {
          for (var d = r.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < d.length; g++) {
            var _ = d[g], p = _.effect, L = p.pseudoElement;
            if (L != null && L.startsWith("::view-transition")) {
              T.push(_), _ = p.getKeyframes();
              for (var s = L = void 0, o = !0, y = 0; y < _.length; y++) {
                var b = _[y], N = b.width;
                if (L === void 0) L = N;
                else if (L !== N) {
                  o = !1;
                  break;
                }
                if (N = b.height, s === void 0) s = N;
                else if (s !== N) {
                  o = !1;
                  break;
                }
                delete b.width, delete b.height, b.transform === "none" && delete b.transform;
              }
              o && L !== void 0 && s !== void 0 && (p.setKeyframes(_), o = getComputedStyle(
                p.target,
                p.pseudoElement
              ), o.width !== L || o.height !== s) && (o = _[0], o.width = L, o.height = s, o = _[_.length - 1], o.width = L, o.height = s, p.setKeyframes(_));
            }
          }
          f();
        },
        function(d) {
          r.__reactViewTransition === E && (r.__reactViewTransition = null);
          try {
            if (typeof d == "object" && d !== null)
              switch (d.name) {
                case "InvalidStateError":
                  (d.message === "View transition was skipped because document visibility state is hidden." || d.message === "Skipping view transition because document visibility state has become hidden." || d.message === "Skipping view transition because viewport size changed." || d.message === "Transition was aborted because of invalid state") && (d = null);
              }
            d !== null && c(d);
          } finally {
            e(), a(), f();
          }
        }
      ), E.finished.finally(function() {
        for (var d = 0; d < T.length; d++)
          T[d].cancel();
        r.__reactViewTransition === E && (r.__reactViewTransition = null), i();
      }), E;
    } catch {
      return e(), a(), f(), null;
    }
  }
  function he(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  he.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : Z({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, he.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), e = [], a = 0; a < u.length; a++) {
      var n = u[a].effect;
      n !== null && n.target === l && n.pseudoElement === t && e.push(u[a]);
    }
    return e;
  }, he.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function gs(l) {
    return {
      name: l,
      group: new he("group", l),
      imagePair: new he("image-pair", l),
      old: new he("old", l),
      new: new he("new", l)
    };
  }
  function bt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  bt.prototype.addEventListener = function(l, t, u) {
    var e = null, a = null;
    if (!(u != null && typeof u != "boolean" && (e = u.signal || null, e !== null && e.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Es(n, l, t, u) === -1) {
        var f = this, i = t;
        u != null && typeof u != "boolean" && u.once === !0 && (i = function(c) {
          f.removeEventListener(
            l,
            t,
            u
          ), typeof t == "function" ? t.call(this, c) : t.handleEvent(c);
        }), e !== null && (a = f.removeEventListener.bind(
          f,
          l,
          t,
          u
        ), e.addEventListener("abort", a, { once: !0 }), a = e.removeEventListener.bind(e, "abort", a)), e = ua(u), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: u,
          attachedListener: i,
          cleanup: a
        }), S(
          this._fragmentFiber.child,
          !1,
          _y,
          l,
          i,
          e
        );
      }
      this._eventListeners = n;
    }
  };
  function _y(l, t, u, e) {
    return il(l).addEventListener(
      t,
      u,
      e
    ), !1;
  }
  bt.prototype.removeEventListener = function(l, t, u) {
    var e = this._eventListeners;
    if (e !== null && (t = Es(
      e,
      l,
      t,
      u
    ), t !== -1)) {
      var a = e[t];
      u = a.attachedListener;
      var n = a.cleanup;
      a = ua(a.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        Oy,
        l,
        u,
        a
      ), e.splice(t, 1), n !== null && n();
    }
  };
  function Oy(l, t, u, e) {
    return il(l).removeEventListener(
      t,
      u,
      e
    ), !1;
  }
  function ua(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Ss(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Es(l, t, u, e) {
    if (l.length === 0) return -1;
    e = Ss(e);
    for (var a = 0; a < l.length; a++) {
      var n = l[a];
      if (n.type === t && n.listener === u && Ss(n.optionsOrUseCapture) === e)
        return a;
    }
    return -1;
  }
  bt.prototype.dispatchEvent = function(l) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = il(t);
    var u = this._eventListeners;
    if (u !== null && 0 < u.length || !l.bubbles) {
      var e = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (u)
        for (var a = 0; a < u.length; a++) {
          var n = u[a];
          e.addEventListener(
            n.type,
            n.attachedListener,
            ua(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(e), l = e.dispatchEvent(l), u)
        for (a = 0; a < u.length; a++)
          n = u[a], e.removeEventListener(
            n.type,
            n.attachedListener,
            ua(n.optionsOrUseCapture)
          );
      return t.removeChild(e), l;
    }
    return t.dispatchEvent(l);
  }, bt.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      bs,
      l,
      void 0,
      void 0
    );
  };
  function bs(l, t) {
    return l.tag === 6 ? !1 : (l = il(l), qy(l, t));
  }
  bt.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      no,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !bs(t[u], l); u--) ;
  };
  function no(l, t) {
    return t.push(l), !1;
  }
  bt.prototype.blur = function() {
    var l = A(
      this._fragmentFiber
    );
    l !== null && (l = il(l), l = ka(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      Ay,
      l,
      void 0,
      void 0
    ));
  };
  function Ay(l, t) {
    return l.tag === 6 ? !1 : (l = il(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  bt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      Ny,
      l,
      void 0,
      void 0
    );
  };
  function Ny(l, t) {
    return l.tag === 6 || (l = il(l), t.observe(l)), !1;
  }
  bt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        Dy,
        l,
        void 0,
        void 0
      );
      for (var u = t = 0; u < Gt.length; u++) {
        var e = Gt[u];
        e.fragmentInstance === this && e.observer === l ? l.unobserve(e.instance) : Gt[t++] = e;
      }
      Gt.length = t;
    }
  };
  function Dy(l, t) {
    return l.tag === 6 || (l = il(l), t.unobserve(l)), !1;
  }
  var Gt = [], fo = !1;
  function py(l, t, u) {
    Gt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), fo || (fo = !0, Yy(function() {
      fo = !1;
      var e = Gt;
      Gt = [];
      for (var a = 0; a < e.length; a++) {
        var n = e[a];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  bt.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      My,
      l,
      void 0,
      void 0
    ), l;
  };
  function My(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = il(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  bt.prototype.getRootNode = function(l) {
    var t = A(
      this._fragmentFiber
    );
    return t === null ? this : il(t).getRootNode(l);
  }, bt.prototype.compareDocumentPosition = function(l) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    S(
      this._fragmentFiber.child,
      !1,
      no,
      u,
      void 0,
      void 0
    );
    var e = il(t);
    if (u.length === 0) {
      if (u = e, sl(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (u = t);
      }
      t = this._fragmentFiber;
      var a = e = u.compareDocumentPosition(l);
      return u === l ? a = Node.DOCUMENT_POSITION_CONTAINS : e & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = zl(t)[1], u === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (l = il(u).compareDocumentPosition(
        l
      ), a = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = il(u[0]), a = il(u[u.length - 1]);
    var n = sl(this._fragmentFiber) ? t.parentElement : e;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    e = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(l), i = a.compareDocumentPosition(l), c = f & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = e && n && f & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = e && t === l || n && a === l || c || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !e && t === l || !n && a === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Cy(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Cy(l, t, u, e, a) {
    var n = Fu(a);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (u = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              u = !0;
              break l;
            }
            n = n.return;
          }
          u = !1;
        }
      return u;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = a.ownerDocument, a === n || a === n.documentElement || a === n.body;
      l: {
        for (n = t, t = A(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = Wl(
      u,
      n,
      ct
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Ul,
      n,
      u
    ), n = it, it = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === e) && (t = Wl(
      e,
      n,
      ct
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Jl,
      n,
      e
    ), n = it, El = it = null, t = n !== null)), t) : !1;
  }
  function Ts(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  bt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(m(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      no,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var e = zl(
        this._fragmentFiber
      );
      if (e = u ? e[1] || e[0] || A(this._fragmentFiber) : e[0] || e[1], e === null) return;
      if (e.tag === 6) {
        l = il(e), Ts(l, u);
        return;
      }
      if (e = il(e), e.nodeType !== 9) {
        if (e.nodeType === 11) {
          u = "host" in e ? e.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        e.scrollIntoView(l);
      }
    }
    for (e = u ? t.length - 1 : 0; e !== (u ? -1 : t.length); ) {
      var a = t[e];
      a.tag === 6 ? (a = il(a), Ts(a, u)) : il(a).scrollIntoView(l), e += u ? -1 : 1;
    }
  };
  function Ry(l, t) {
    return l = il(l), zs(l, t), !1;
  }
  function zs(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function _s(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var e = 0; e < u.length; e++) {
        var a = u[e];
        l.addEventListener(
          a.type,
          a.attachedListener,
          ua(a.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      for (var f = 0, i = 0; i < Gt.length; i++) {
        var c = Gt[i];
        (c.fragmentInstance !== t || c.observer !== n || c.instance !== l) && (Gt[f++] = c);
      }
      Gt.length = f, n.observe(l);
    }), zs(l, t));
  }
  function Uy(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var e = 0; e < u.length; e++) {
        var a = u[e];
        l.removeEventListener(
          a.type,
          a.attachedListener,
          ua(a.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      typeof n.rootMargin == "string" ? py(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function io(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          io(u), gn(u);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (u.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(u);
    }
  }
  function Hy(l, t, u, e) {
    for (; l.nodeType === 1; ) {
      var a = u;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!e && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (e) {
        if (!l[ya])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== a.rel || l.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || l.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || l.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (a.src == null ? null : a.src) || l.getAttribute("type") !== (a.type == null ? null : a.type) || l.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Ct(l.nextSibling), l === null) break;
    }
    return null;
  }
  function xy(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Ct(l.nextSibling), l === null)) return null;
    return l;
  }
  function Os(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ct(l.nextSibling), l === null)) return null;
    return l;
  }
  function co(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function oo(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function By(l, t) {
    var u = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || u.readyState !== "loading")
      t();
    else {
      var e = function() {
        t(), u.removeEventListener("DOMContentLoaded", e);
      };
      u.addEventListener("DOMContentLoaded", e), l._reactRetry = e;
    }
  }
  function Ct(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var vo = null;
  function As(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return Ct(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Ns(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
          if (t === 0) return l;
          t--;
        } else u !== "/$" && u !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function qy(l, t) {
    function u() {
      e = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var e = !1;
    try {
      l.ownerDocument.addEventListener("focus", u, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", u, !0);
    }
    return e;
  }
  function Yy(l) {
    ss(function() {
      ss(function(t) {
        return l(t);
      });
    });
  }
  function Ds(l, t, u) {
    switch (t = ka(u), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(m(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(m(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(m(454));
        return l;
      default:
        throw Error(m(451));
    }
  }
  function ps(l, t, u) {
    for (var e in u) {
      var a = u[e];
      u.hasOwnProperty(e) && a != null && vl(l, t, e, null, sy, a);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Vt && (l.onclick = null), gn(l);
  }
  function so(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    gn(l);
  }
  var Rt = /* @__PURE__ */ new Map(), Ms = /* @__PURE__ */ new Set();
  function Ia(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var yu = j.d;
  j.d = {
    f: Gy,
    r: jy,
    D: Xy,
    C: Qy,
    L: Vy,
    m: Ly,
    X: Ky,
    S: Zy,
    M: wy
  };
  function Gy() {
    var l = yu.f(), t = Tf();
    return l || t;
  }
  function jy(l) {
    var t = Te(l);
    t !== null && t.tag === 5 && t.type === "form" ? Rv(t) : yu.r(l);
  }
  var ea = typeof document > "u" ? null : document;
  function Cs(l, t, u) {
    var e = ea;
    if (e && typeof t == "string" && t) {
      var a = _t(t);
      a = 'link[rel="' + l + '"][href="' + a + '"]', typeof u == "string" && (a += '[crossorigin="' + u + '"]'), Ms.has(a) || (Ms.add(a), l = { rel: l, crossOrigin: u, href: t }, e.querySelector(a) === null && (t = e.createElement("link"), Kl(t, "link", l), Bl(t), e.head.appendChild(t)));
    }
  }
  function Xy(l) {
    yu.D(l), Cs("dns-prefetch", l, null);
  }
  function Qy(l, t) {
    yu.C(l, t), Cs("preconnect", l, t);
  }
  function Vy(l, t, u) {
    yu.L(l, t, u);
    var e = ea;
    if (e && l && t) {
      var a = 'link[rel="preload"][as="' + _t(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (a += '[imagesrcset="' + _t(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (a += '[imagesizes="' + _t(
        u.imageSizes
      ) + '"]')) : a += '[href="' + _t(l) + '"]';
      var n = a;
      switch (t) {
        case "style":
          n = aa(l);
          break;
        case "script":
          n = na(l);
      }
      if (!(Rt.has(n) || (l = Z(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Rt.set(n, l), e.querySelector(a) !== null || t === "style" && e.querySelector(Pa(n)) || t === "script" && e.querySelector(ln(n))))) {
        var f = e.createElement("link");
        Kl(f, "link", l), t === "style" && (f[hn] = !0, f.onload = f.onerror = function() {
          Lo(f);
        }), Bl(f), e.head.appendChild(f);
      }
    }
  }
  function Ly(l, t) {
    yu.m(l, t);
    var u = ea;
    if (u && l) {
      var e = t && typeof t.as == "string" ? t.as : "script", a = 'link[rel="modulepreload"][as="' + _t(e) + '"][href="' + _t(l) + '"]', n = a;
      switch (e) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = na(l);
      }
      if (!Rt.has(n) && (l = Z({ rel: "modulepreload", href: l }, t), Rt.set(n, l), u.querySelector(a) === null)) {
        switch (e) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(ln(n)))
              return;
        }
        e = u.createElement("link"), Kl(e, "link", l), Bl(e), u.head.appendChild(e);
      }
    }
  }
  function Zy(l, t, u) {
    yu.S(l, t, u);
    var e = ea;
    if (e && l) {
      var a = ze(e).hoistableStyles, n = aa(l);
      t = t || "default";
      var f = a.get(n);
      if (!f) {
        var i = { loading: 0, preload: null };
        if (f = e.querySelector(
          Pa(n)
        ))
          i.loading = 5;
        else {
          l = Z(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Rt.get(n)) && ro(l, u);
          var c = f = e.createElement("link");
          Bl(c), Kl(c, "link", l), c._p = new Promise(function(r, E) {
            c.onload = r, c.onerror = E;
          }), c.addEventListener("load", function() {
            i.loading |= 1;
          }), c.addEventListener("error", function() {
            i.loading |= 2;
          }), i.loading |= 4, pf(f, t, e);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: i
        }, a.set(n, f);
      }
    }
  }
  function Ky(l, t) {
    yu.X(l, t);
    var u = ea;
    if (u && l) {
      var e = ze(u).hoistableScripts, a = na(l), n = e.get(a);
      n || (n = u.querySelector(ln(a)), n || (l = Z({ src: l, async: !0 }, t), (t = Rt.get(a)) && mo(l, t), n = u.createElement("script"), Bl(n), Kl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(a, n));
    }
  }
  function wy(l, t) {
    yu.M(l, t);
    var u = ea;
    if (u && l) {
      var e = ze(u).hoistableScripts, a = na(l), n = e.get(a);
      n || (n = u.querySelector(ln(a)), n || (l = Z({ src: l, async: !0, type: "module" }, t), (t = Rt.get(a)) && mo(l, t), n = u.createElement("script"), Bl(n), Kl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(a, n));
    }
  }
  function Rs(l, t, u, e) {
    var a = (a = gu.current) ? Ia(a) : null;
    if (!a) throw Error(m(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = aa(u.href), t = ze(
          a
        ).hoistableStyles, e = t.get(u), e || (e = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, e)), e) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = aa(u.href);
          var n = ze(
            a
          ).hoistableStyles, f = n.get(l);
          if (f || (a = a.ownerDocument || a, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, f), (n = a.querySelector(
            Pa(l)
          )) ? n._p || (f.instance = n, f.state.loading = 5) : (n = Rt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Rt.set(l, n)), Jy(
            a,
            l,
            n,
            f.state
          ))), t && e === null)
            throw Error(m(528, ""));
          return f;
        }
        if (t && e !== null)
          throw Error(m(529, ""));
        return null;
      case "script":
        return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = na(u), t = ze(
          a
        ).hoistableScripts, e = t.get(u), e || (e = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, e)), e) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(m(444, l));
    }
  }
  function aa(l) {
    return 'href="' + _t(l) + '"';
  }
  function Pa(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Us(l) {
    return Z({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Jy(l, t, u, e) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[hn] !== !0) {
        e.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[hn] = !0, t.onload = t.onerror = Lo.bind(null, t), Kl(t, "link", u), Bl(t), l.head.appendChild(t);
    e.preload = t, t.addEventListener("load", function() {
      return e.loading |= 1;
    }), t.addEventListener("error", function() {
      return e.loading |= 2;
    });
  }
  function na(l) {
    return '[src="' + _t(l) + '"]';
  }
  function ln(l) {
    return "script[async]" + l;
  }
  function Hs(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var e = l.querySelector(
            'style[data-href~="' + _t(u.href) + '"]'
          );
          if (e)
            return t.instance = e, Bl(e), e;
          var a = Z({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return e = (l.ownerDocument || l).createElement(
            "style"
          ), Bl(e), Kl(e, "style", a), pf(e, u.precedence, l), t.instance = e;
        case "stylesheet":
          a = aa(u.href);
          var n = l.querySelector(
            Pa(a)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Bl(n), n;
          e = Us(u), (a = Rt.get(a)) && ro(e, a), n = (l.ownerDocument || l).createElement("link"), Bl(n);
          var f = n;
          return f._p = new Promise(function(i, c) {
            f.onload = i, f.onerror = c;
          }), Kl(n, "link", e), t.state.loading |= 4, pf(n, u.precedence, l), t.instance = n;
        case "script":
          return n = na(u.src), (a = l.querySelector(
            ln(n)
          )) ? (t.instance = a, Bl(a), a) : (e = u, (a = Rt.get(n)) && (e = Z({}, u), mo(e, a)), l = l.ownerDocument || l, a = l.createElement("script"), Bl(a), Kl(a, "link", e), l.head.appendChild(a), t.instance = a);
        case "void":
          return null;
        default:
          throw Error(m(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (e = t.instance, t.state.loading |= 4, pf(e, u.precedence, l));
    return t.instance;
  }
  function pf(l, t, u) {
    for (var e = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = e.length ? e[e.length - 1] : null, n = a, f = 0; f < e.length; f++) {
      var i = e[f];
      if (i.dataset.precedence === t) n = i;
      else if (n !== a) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
  }
  function ro(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function mo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Mf = null;
  function xs(l, t, u) {
    if (Mf === null) {
      var e = /* @__PURE__ */ new Map(), a = Mf = /* @__PURE__ */ new Map();
      a.set(u, e);
    } else
      a = Mf, e = a.get(u), e || (e = /* @__PURE__ */ new Map(), a.set(u, e));
    if (e.has(l)) return e;
    for (e.set(l, null), u = u.getElementsByTagName(l), a = 0; a < u.length; a++) {
      var n = u[a];
      if (!(n[ya] || n[Xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = l + f;
        var i = e.get(f);
        i ? i.push(n) : e.set(f, [n]);
      }
    }
    return e;
  }
  function yo(l, t, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Wy(l, t, u) {
    if (u === 1 || t.itemProp != null) return !1;
    switch (l) {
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
            return l = t.disabled, typeof t.precedence == "string" && l == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Bs(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function qs(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Ys(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Gs(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Ys(t), l.suspenseyImages.push(t)), l = ky.bind(l), t.decode().then(l, l));
  }
  function Fy(l, t, u, e) {
    if (u.type === "stylesheet" && (typeof e.media != "string" || matchMedia(e.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var a = aa(e.href), n = t.querySelector(
          Pa(a)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = tn.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, Bl(n);
          return;
        }
        n = t.ownerDocument || t, e = Us(e), (a = Rt.get(a)) && ro(e, a), n = n.createElement("link"), Bl(n);
        var f = n;
        f._p = new Promise(function(i, c) {
          f.onload = i, f.onerror = c;
        }), Kl(n, "link", e), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = tn.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Cf = 0;
  function $y(l, t) {
    return l.stylesheets && l.count === 0 && Uf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var e = setTimeout(function() {
        if (l.stylesheets && Uf(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Cf === 0 && (Cf = 62500 * my());
      var a = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Uf(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Cf ? 50 : 800) + t
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(e), clearTimeout(a);
      };
    } : null;
  }
  function js(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Uf(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function tn() {
    this.count--, js(this);
  }
  function ky() {
    this.imgCount--, js(this);
  }
  var Rf = null;
  function Uf(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Rf = /* @__PURE__ */ new Map(), t.forEach(Iy, l), Rf = null, tn.call(l));
  }
  function Iy(l, t) {
    if (!(t.state.loading & 4)) {
      var u = Rf.get(l);
      if (u) var e = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Rf.set(l, u);
        for (var a = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < a.length; n++) {
          var f = a[n];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (u.set(f.dataset.precedence, f), e = f);
        }
        e && u.set(null, e);
      }
      a = t.instance, f = a.getAttribute("data-precedence"), n = u.get(f) || e, n === e && u.set(null, a), u.set(f, a), this.count++, e = tn.bind(this), a.addEventListener("load", e), a.addEventListener("error", e), n ? n.parentNode.insertBefore(a, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(a, l.firstChild)), t.state.loading |= 4;
    }
  }
  var fa = {
    $$typeof: xl,
    Provider: null,
    Consumer: null,
    _currentValue: lu,
    _currentValue2: lu,
    _threadCount: 0
  };
  function Py(l, t, u, e, a, n, f, i, c) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wf(0), this.hiddenUpdates = Wf(null), this.identifierPrefix = e, this.onUncaughtError = a, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xs(l, t, u, e, a, n, f, i, c, r, E, T) {
    return l = new Py(
      l,
      t,
      u,
      f,
      c,
      r,
      E,
      T,
      i
    ), t = 1, n === !0 && (t |= 24), n = ut(3, null, null, t), l.current = n, n.stateNode = l, t = Mi(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: e,
      isDehydrated: u,
      cache: t
    }, Hi(n), l;
  }
  function Qs(l) {
    return l ? (l = Ue, l) : Ue;
  }
  function Vs(l, t, u, e, a, n) {
    a = Qs(a), e.context === null ? e.context = a : e.pendingContext = a, e = pu(t), e.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (e.callback = n), u = Mu(l, e, t), u !== null && (ft(u, l, t), Ua(u, l, t));
  }
  function Ls(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function ho(l, t) {
    Ls(l, t), (l = l.alternate) && Ls(l, t);
  }
  function Zs(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Pu(l, 67108864);
      t !== null && ft(t, l, 67108864), ho(l, 67108864);
    }
  }
  function Ks(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Et();
      t = Ff(t);
      var u = Pu(l, t);
      u !== null && ft(u, l, t), ho(l, t);
    }
  }
  var ia = !0;
  function l1(l, t, u, e) {
    var a = C.T;
    C.T = null;
    var n = j.p;
    try {
      j.p = 2, go(l, t, u, e);
    } finally {
      j.p = n, C.T = a;
    }
  }
  function t1(l, t, u, e) {
    var a = C.T;
    C.T = null;
    var n = j.p;
    try {
      j.p = 8, go(l, t, u, e);
    } finally {
      j.p = n, C.T = a;
    }
  }
  function go(l, t, u, e) {
    if (ia) {
      var a = So(e);
      if (a === null)
        kc(
          l,
          t,
          e,
          Hf,
          u
        ), Js(l, e);
      else if (e1(
        a,
        l,
        t,
        u,
        e
      ))
        e.stopPropagation();
      else if (Js(l, e), t & 4 && -1 < u1.indexOf(l)) {
        for (; a !== null; ) {
          var n = Te(a);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var f = Wu(n.pendingLanes);
                  if (f !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; f; ) {
                      var c = 1 << 31 - st(f);
                      i.entanglements[1] |= c, f &= ~c;
                    }
                    It(n), (ul & 6) === 0 && (Sf = vt() + 500, Wa(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = Pu(n, 2), i !== null && ft(i, n, 2), Tf(), ho(n, 2);
            }
          if (n = So(e), n === null && kc(
            l,
            t,
            e,
            Hf,
            u
          ), n === a) break;
          a = n;
        }
        a !== null && e.stopPropagation();
      } else
        kc(
          l,
          t,
          e,
          null,
          u
        );
    }
  }
  function So(l) {
    return l = ui(l), Eo(l);
  }
  var Hf = null;
  function Eo(l) {
    if (Hf = null, l = Fu(l), l !== null) {
      var t = Q(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = dl(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = Nl(t), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Hf = l, null;
  }
  function ws(l) {
    switch (l) {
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
        switch (mr()) {
          case Ro:
            return 2;
          case Uo:
            return 8;
          case dn:
          case yr:
            return 32;
          case Ho:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var bo = !1, Qu = null, Vu = null, Lu = null, un = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map(), Zu = [], u1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Js(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Qu = null;
        break;
      case "dragenter":
      case "dragleave":
        Vu = null;
        break;
      case "mouseover":
      case "mouseout":
        Lu = null;
        break;
      case "pointerover":
      case "pointerout":
        un.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        en.delete(t.pointerId);
    }
  }
  function an(l, t, u, e, a, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: u,
      eventSystemFlags: e,
      nativeEvent: n,
      targetContainers: [a]
    }, t !== null && (t = Te(t), t !== null && Zs(t)), l) : (l.eventSystemFlags |= e, t = l.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), l);
  }
  function e1(l, t, u, e, a) {
    switch (t) {
      case "focusin":
        return Qu = an(
          Qu,
          l,
          t,
          u,
          e,
          a
        ), !0;
      case "dragenter":
        return Vu = an(
          Vu,
          l,
          t,
          u,
          e,
          a
        ), !0;
      case "mouseover":
        return Lu = an(
          Lu,
          l,
          t,
          u,
          e,
          a
        ), !0;
      case "pointerover":
        var n = a.pointerId;
        return un.set(
          n,
          an(
            un.get(n) || null,
            l,
            t,
            u,
            e,
            a
          )
        ), !0;
      case "gotpointercapture":
        return n = a.pointerId, en.set(
          n,
          an(
            en.get(n) || null,
            l,
            t,
            u,
            e,
            a
          )
        ), !0;
    }
    return !1;
  }
  function Ws(l) {
    var t = Fu(l.target);
    if (t !== null) {
      var u = Q(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = dl(u), t !== null) {
            l.blockedOn = t, Xo(l.priority, function() {
              Ks(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Nl(u), t !== null) {
            l.blockedOn = t, Xo(l.priority, function() {
              Ks(u);
            });
            return;
          }
        } else if (t === 3 && u.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function xf(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = So(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var e = new u.constructor(
          u.type,
          u
        );
        ti = e, u.target.dispatchEvent(e), ti = null;
      } else
        return t = Te(u), t !== null && Zs(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function Fs(l, t, u) {
    xf(l) && u.delete(t);
  }
  function a1() {
    bo = !1, Qu !== null && xf(Qu) && (Qu = null), Vu !== null && xf(Vu) && (Vu = null), Lu !== null && xf(Lu) && (Lu = null), un.forEach(Fs), en.forEach(Fs);
  }
  function Bf(l, t) {
    l.blockedOn === t && (l.blockedOn = null, bo || (bo = !0, h.unstable_scheduleCallback(
      h.unstable_NormalPriority,
      a1
    )));
  }
  var qf = null;
  function $s(l) {
    qf !== l && (qf = l, h.unstable_scheduleCallback(
      h.unstable_NormalPriority,
      function() {
        qf === l && (qf = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], e = l[t + 1], a = l[t + 2];
          if (typeof e != "function") {
            if (Eo(e || u) === null)
              continue;
            break;
          }
          var n = Te(u);
          n !== null && (l.splice(t, 3), t -= 3, lc(
            n,
            {
              pending: !0,
              data: a,
              method: u.method,
              action: e
            },
            e,
            a
          ));
        }
      }
    ));
  }
  function ca(l) {
    function t(c) {
      return Bf(c, l);
    }
    Qu !== null && Bf(Qu, l), Vu !== null && Bf(Vu, l), Lu !== null && Bf(Lu, l), un.forEach(t), en.forEach(t);
    for (var u = 0; u < Zu.length; u++) {
      var e = Zu[u];
      e.blockedOn === l && (e.blockedOn = null);
    }
    for (; 0 < Zu.length && (u = Zu[0], u.blockedOn === null); )
      Ws(u), u.blockedOn === null && Zu.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (e = 0; e < u.length; e += 3) {
        var a = u[e], n = u[e + 1], f = a[tt] || null;
        if (typeof n == "function")
          f || $s(u);
        else if (f) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (a = n, f = n[tt] || null)
              i = f.formAction;
            else if (Eo(a) !== null) continue;
          } else i = f.action;
          typeof i == "function" ? u[e + 1] = i : (u.splice(e, 3), e -= 3), $s(u);
        }
      }
  }
  function ks() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(f) {
            return a = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      a !== null && (a(), a = null), e || setTimeout(u, 20);
    }
    function u() {
      if (!e && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var e = !1, a = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(u, 100), function() {
        e = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), a !== null && (a(), a = null);
      };
    }
  }
  function To(l) {
    this._internalRoot = l;
  }
  Yf.prototype.render = To.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(m(409));
    var u = t.current, e = Et();
    Vs(u, e, l, t, null, null);
  }, Yf.prototype.unmount = To.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Vs(l.current, 2, null, l, null, null), Tf(), t[be] = null;
    }
  };
  function Yf(l) {
    this._internalRoot = l;
  }
  Yf.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = jo();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < Zu.length && t !== 0 && t < Zu[u].priority; u++) ;
      Zu.splice(u, 0, l), u === 0 && Ws(l);
    }
  };
  var Is = x.version;
  if (Is !== "19.3.1")
    throw Error(
      m(
        527,
        Is,
        "19.3.1"
      )
    );
  j.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(m(188)) : (l = Object.keys(l).join(","), Error(m(268, l)));
    return l = fl(t), l = l !== null ? M(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var n1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gf.isDisabled && Gf.supportsFiber)
      try {
        sa = Gf.inject(
          n1
        ), dt = Gf;
      } catch {
      }
  }
  return fn.createRoot = function(l, t) {
    if (!q(l)) throw Error(m(299));
    var u = !1, e = "", a = Qv, n = Vv, f = Lv;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (e = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Xs(
      l,
      1,
      !1,
      null,
      null,
      u,
      e,
      null,
      a,
      n,
      f,
      ks
    ), l[be] = t.current, $c(l), new To(t);
  }, fn.hydrateRoot = function(l, t, u) {
    if (!q(l)) throw Error(m(299));
    var e = !1, a = "", n = Qv, f = Vv, i = Lv, c = null;
    return u != null && (u.unstable_strictMode === !0 && (e = !0), u.identifierPrefix !== void 0 && (a = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (f = u.onCaughtError), u.onRecoverableError !== void 0 && (i = u.onRecoverableError), u.formState !== void 0 && (c = u.formState)), t = Xs(
      l,
      1,
      !0,
      t,
      u ?? null,
      e,
      a,
      c,
      n,
      f,
      i,
      ks
    ), t.context = Qs(null), u = t.current, e = Et(), e = Ff(e), a = pu(e), a.callback = null, Mu(u, a, e), u = e, t.current.lanes = u, ma(t, u), It(t), l[be] = t.current, $c(l), new Yf(t);
  }, fn.version = "19.3.1", fn;
}
var or;
function p1() {
  if (or) return Oo.exports;
  or = 1;
  function h() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h);
      } catch (x) {
        console.error(x);
      }
  }
  return h(), Oo.exports = D1(), Oo.exports;
}
var M1 = p1();
const C1 = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:48px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 4px 14px #00000059}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;gap:2px}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:12px;line-height:16px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-btn{min-width:44px;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-stage{padding:10px 12px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:13px;line-height:18px;color:var(--mvu-muted)}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:12px;display:flex;flex-direction:column;gap:10px}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:20px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-meta{font-size:11px;color:var(--mvu-muted);margin-bottom:4px}.mvu-composer{display:flex;align-items:flex-end;gap:8px;padding:8px 12px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}";
function R1(h) {
  const [x, D] = va.useState(h.initialExpanded ?? !1), [m, q] = va.useState(""), [Q, dl] = va.useState(
    h.initialMessages ?? [
      {
        id: "m0-boot",
        role: "system",
        text: "MVU Core Studio M0 Shadow DOM Shell ready."
      }
    ]
  ), Nl = va.useRef(null);
  va.useEffect(() => {
    h.registerController({
      setExpanded: (S) => {
        var A;
        D(S), (A = h.onExpandChange) == null || A.call(h, S);
      }
    });
  }, [h.registerController, h.onExpandChange]), va.useEffect(() => {
    if (!x) return;
    const S = window.visualViewport;
    if (!S) return;
    let A = 0;
    const sl = () => {
      A = 0;
      const Dl = Nl.current;
      Dl && (Dl.style.height = `${Math.round(S.height)}px`, Dl.style.top = `${Math.round(S.offsetTop)}px`);
    }, zl = () => {
      A === 0 && (A = window.requestAnimationFrame(sl));
    };
    return sl(), S.addEventListener("resize", zl), S.addEventListener("scroll", zl), () => {
      S.removeEventListener("resize", zl), S.removeEventListener("scroll", zl), A !== 0 && window.cancelAnimationFrame(A);
    };
  }, [x]);
  const el = (S) => {
    var A;
    D(S), (A = h.onExpandChange) == null || A.call(h, S);
  }, fl = () => {
    var A;
    const S = m.trim();
    S && (dl((sl) => [
      ...sl,
      { id: `msg-${Date.now()}-${sl.length}`, role: "user", text: S }
    ]), q(""), (A = h.onSend) == null || A.call(h, S));
  }, M = (S) => {
    S1({
      key: S.key,
      shiftKey: S.shiftKey,
      isComposing: S.nativeEvent.isComposing,
      keyCode: S.keyCode,
      isCoarsePointer: E1()
    }) && (S.preventDefault(), fl());
  };
  return x ? /* @__PURE__ */ $l.jsxs("div", { ref: Nl, className: "mvu-overlay", "data-mvu-overlay": "true", children: [
    /* @__PURE__ */ $l.jsxs("header", { className: "mvu-header", children: [
      /* @__PURE__ */ $l.jsxs("div", { className: "mvu-title-group", children: [
        /* @__PURE__ */ $l.jsx("h1", { className: "mvu-title", children: "MVU Core Studio" }),
        /* @__PURE__ */ $l.jsx("p", { className: "mvu-subtitle", children: h.hostLabel })
      ] }),
      /* @__PURE__ */ $l.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn",
          "data-mvu-collapse": "true",
          onClick: () => el(!1),
          children: "返回酒馆"
        }
      )
    ] }),
    /* @__PURE__ */ $l.jsx("section", { className: "mvu-stage", "data-mvu-stage": "true", children: h.stageSummary ?? "NeutralCardStage · M0 Probe Ready" }),
    /* @__PURE__ */ $l.jsx("main", { className: "mvu-feed", "data-mvu-feed": "true", children: Q.map((S) => /* @__PURE__ */ $l.jsxs("article", { className: "mvu-card", children: [
      /* @__PURE__ */ $l.jsx("div", { className: "mvu-card-meta", children: S.role }),
      /* @__PURE__ */ $l.jsx("div", { children: S.text })
    ] }, S.id)) }),
    /* @__PURE__ */ $l.jsxs("footer", { className: "mvu-composer", children: [
      /* @__PURE__ */ $l.jsx(
        "textarea",
        {
          className: "mvu-textarea",
          "data-mvu-input": "true",
          rows: 2,
          value: m,
          placeholder: "输入行动指令…",
          onChange: (S) => q(S.target.value),
          onKeyDown: M
        }
      ),
      /* @__PURE__ */ $l.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-primary",
          "data-mvu-send": "true",
          onClick: fl,
          children: "发送"
        }
      )
    ] })
  ] }) : /* @__PURE__ */ $l.jsx(
    "button",
    {
      type: "button",
      className: "mvu-fab",
      "data-mvu-fab": "true",
      "aria-label": "Open MVU Core Studio",
      onClick: () => el(!0),
      children: "MVU"
    }
  );
}
function U1(h, x) {
  const D = document.createElement("div");
  D.id = "mvu-core-studio-shadow-host", D.setAttribute("data-mvu-shadow-host", "true"), h.appendChild(D);
  const m = D.attachShadow({ mode: "open" }), q = document.createElement("style");
  q.textContent = C1, m.appendChild(q);
  const Q = document.createElement("div");
  Q.setAttribute("data-mvu-root", "true"), m.appendChild(Q);
  const dl = (M) => {
    M.stopPropagation();
  };
  D.addEventListener("keydown", dl, !1), D.addEventListener("keyup", dl, !1), D.addEventListener("keypress", dl, !1);
  let Nl = {
    setExpanded: () => {
    }
  };
  const el = M1.createRoot(Q);
  el.render(
    /* @__PURE__ */ $l.jsx(
      R1,
      {
        ...x,
        registerController: (M) => {
          Nl = M;
        }
      }
    )
  );
  let fl = !1;
  return {
    hostElement: D,
    shadowRoot: m,
    setExpanded(M) {
      fl || Nl.setExpanded(M);
    },
    dispose() {
      fl || (fl = !0, D.removeEventListener("keydown", dl, !1), D.removeEventListener("keyup", dl, !1), D.removeEventListener("keypress", dl, !1), el.unmount(), D.remove());
    }
  };
}
function q1() {
  if (typeof globalThis.AbortController != "function")
    return i1();
  const h = new globalThis.AbortController(), x = /* @__PURE__ */ new Map();
  return {
    signal: {
      get aborted() {
        return h.signal.aborted;
      },
      get reason() {
        return h.signal.reason;
      },
      addEventListener(m, q) {
        const Q = () => q();
        x.set(q, Q), h.signal.addEventListener("abort", Q, { once: !0 });
      },
      removeEventListener(m, q) {
        const Q = x.get(q);
        Q && (h.signal.removeEventListener("abort", Q), x.delete(q));
      }
    },
    abort(m) {
      h.abort(m);
    }
  };
}
function H1(h) {
  return h.eventTypes ?? h.event_types ?? {};
}
function x1(h, x) {
  const D = vr, m = [];
  let q = 0, Q = !1;
  const dl = g1(), Nl = dl.formatSummary(dl.initialState()), el = x ? U1(x, {
    hostLabel: "SillyTavern Bridge (M0)",
    initialExpanded: !1,
    stageSummary: Nl
  }) : null, fl = (El) => {
    typeof h.setExtensionPrompt == "function" && h.setExtensionPrompt(D, El, 1, 0);
  }, M = (...El) => {
    const Ul = typeof El[0] == "string" ? El[0] : "normal", Jl = !!El[2], Wl = v1({
      dryRun: Jl,
      rawType: Ul,
      quietReentrancyDepth: q
    });
    m.push({
      timestampMs: Date.now(),
      rawType: Ul,
      dryRun: Jl,
      quietReentrancyDepth: q,
      skippedByGuard: Wl,
      argTypes: El.map((Z) => Z === null ? "null" : typeof Z)
    });
  }, S = () => {
    fl("");
  }, A = H1(h), sl = A.GENERATION_STARTED ?? "generation_started", zl = A.CHAT_CHANGED ?? "chat_id_changed";
  h.eventSource && (h.eventSource.on(sl, M), h.eventSource.on(zl, S));
  const Dl = async (El) => {
    q++;
    try {
      return await El();
    } finally {
      q--;
    }
  }, il = (El) => {
    if (!(El instanceof CustomEvent)) return;
    const Ul = El.detail;
    if (typeof Ul != "object" || Ul === null) return;
    const Jl = "action" in Ul && typeof Ul.action == "string" ? Ul.action : "", ct = "value" in Ul && typeof Ul.value == "string" ? Ul.value : "";
    Jl === "setPrompt" && fl(ct), Jl === "getSnapshot" && document.dispatchEvent(
      new CustomEvent("mvu-core-studio:probe-response", {
        detail: {
          promptKey: D,
          disposed: Q,
          recordedGenerations: [...m]
        }
      })
    );
  };
  return typeof document < "u" && document.addEventListener("mvu-core-studio:probe-request", il), {
    promptKey: D,
    getRecordedGenerations: () => [...m],
    setPromptContext: fl,
    runWithQuietReentrancyGuard: Dl,
    dispose: () => {
      Q || (Q = !0, fl(""), h.eventSource && (typeof h.eventSource.removeListener == "function" ? (h.eventSource.removeListener(sl, M), h.eventSource.removeListener(zl, S)) : typeof h.eventSource.off == "function" && (h.eventSource.off(sl, M), h.eventSource.off(zl, S))), typeof document < "u" && document.removeEventListener("mvu-core-studio:probe-request", il), el == null || el.dispose());
    }
  };
}
let jf = null;
function B1() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const h = window.SillyTavern;
  if (!h || typeof h.getContext != "function")
    return null;
  jf && jf.dispose();
  const x = h.getContext();
  return jf = x1(x, document.body), jf;
}
if (typeof window < "u" && typeof document < "u") {
  const h = () => {
    B1();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", h) : h();
}
export {
  B1 as bootHostSt,
  x1 as createHostStRuntime,
  q1 as createNativeAbortControllerAdapter
};

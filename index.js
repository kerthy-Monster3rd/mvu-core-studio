function n1() {
  let g = !1, Y;
  const M = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return g;
      },
      get reason() {
        return Y;
      },
      addEventListener(X, Q) {
        if (g) {
          Q();
          return;
        }
        M.add(Q);
      },
      removeEventListener(X, Q) {
        M.delete(Q);
      }
    },
    abort(X) {
      if (g) return;
      g = !0, Y = X;
      const Q = [...M];
      M.clear();
      for (const dl of Q)
        dl();
    }
  };
}
const f1 = "mvu_core_studio";
function i1(g) {
  return g.dryRun || g.rawType === "quiet" || g.quietReentrancyDepth > 0;
}
function Im(g) {
  return typeof g == "object" && g !== null && !Array.isArray(g);
}
function ce(g, Y, M) {
  return typeof g == "number" && Number.isFinite(g) && g >= Y && g <= M;
}
function c1() {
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
    migrate(g) {
      return Im(g) && ce(g.hp, 0, 9999) && ce(g.maxHp, 1, 9999) && ce(g.load, 0, 9999) && ce(g.maxLoad, 1, 9999) ? {
        hp: g.hp,
        maxHp: g.maxHp,
        load: g.load,
        maxLoad: g.maxLoad,
        encumbered: g.load > g.maxLoad
      } : this.initialState();
    },
    extractionSpec: {
      promptHint: "Extract hpDelta (-500..500) and loadDelta (-200..200) for core-stats-ref.",
      collectionCaps: {
        inventory: 40,
        relationships: 20
      },
      validate(g) {
        if (!Im(g))
          return { ok: !1, reason: "Delta must be an object" };
        const Y = g.hpDelta, M = g.loadDelta;
        return Y !== void 0 && !ce(Y, -500, 500) ? { ok: !1, reason: "hpDelta out of bounds" } : M !== void 0 && !ce(M, -200, 200) ? { ok: !1, reason: "loadDelta out of bounds" } : {
          ok: !0,
          value: {
            ...Y !== void 0 ? { hpDelta: Y } : {},
            ...M !== void 0 ? { loadDelta: M } : {}
          }
        };
      }
    },
    reduce(g, Y, M) {
      const r = Math.max(0, Math.min(g.maxHp, g.hp + (Y.hpDelta ?? 0))), X = Math.max(0, g.load + (Y.loadDelta ?? 0));
      return {
        ...g,
        hp: r,
        load: X,
        encumbered: X > g.maxLoad
      };
    },
    formatSummary(g) {
      const Y = g.encumbered ? " [ENCUMBERED]" : "";
      return `HP ${g.hp}/${g.maxHp} | Load ${g.load}/${g.maxLoad}${Y}`;
    }
  };
}
function o1(g) {
  return !(g.key !== "Enter" || g.shiftKey || g.isComposing || g.keyCode === 229 || g.isCoarsePointer);
}
function v1() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(pointer: coarse)").matches;
}
var bo = { exports: {} }, en = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pm;
function d1() {
  if (Pm) return en;
  Pm = 1;
  var g = Symbol.for("react.transitional.element"), Y = Symbol.for("react.fragment");
  function M(r, X, Q) {
    var dl = null;
    if (Q !== void 0 && (dl = "" + Q), X.key !== void 0 && (dl = "" + X.key), "key" in X) {
      Q = {};
      for (var Nl in X)
        Nl !== "key" && (Q[Nl] = X[Nl]);
    } else Q = X;
    return X = Q.ref, {
      $$typeof: g,
      type: r,
      key: dl,
      ref: X !== void 0 ? X : null,
      props: Q
    };
  }
  return en.Fragment = Y, en.jsx = M, en.jsxs = M, en;
}
var ls;
function m1() {
  return ls || (ls = 1, bo.exports = d1()), bo.exports;
}
var Fl = m1(), zo = { exports: {} }, j = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ts;
function s1() {
  if (ts) return j;
  ts = 1;
  var g = Symbol.for("react.transitional.element"), Y = Symbol.for("react.portal"), M = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), X = Symbol.for("react.profiler"), Q = Symbol.for("react.consumer"), dl = Symbol.for("react.context"), Nl = Symbol.for("react.forward_ref"), al = Symbol.for("react.suspense"), fl = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), A = Symbol.for("react.view_transition"), ml = Symbol.iterator;
  function zl(v) {
    return v === null || typeof v != "object" ? null : (v = ml && v[ml] || v["@@iterator"], typeof v == "function" ? v : null);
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
  function Tl(v, z, H) {
    this.props = v, this.context = z, this.refs = it, this.updater = H || Dl;
  }
  Tl.prototype.isReactComponent = {}, Tl.prototype.setState = function(v, z) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, z, "setState");
  }, Tl.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function Hl() {
  }
  Hl.prototype = Tl.prototype;
  function wl(v, z, H) {
    this.props = v, this.context = z, this.refs = it, this.updater = H || Dl;
  }
  var ct = wl.prototype = new Hl();
  ct.constructor = wl, il(ct, Tl.prototype), ct.isPureReactComponent = !0;
  var $l = Array.isArray;
  function L() {
  }
  var ll = { H: null, A: null, T: null, S: null }, jt = Object.prototype.hasOwnProperty;
  function bt(v, z, H) {
    var p = H.ref;
    return {
      $$typeof: g,
      type: v,
      key: z,
      ref: p !== void 0 ? p : null,
      props: H
    };
  }
  function zt(v, z) {
    return bt(v.type, z, v.props);
  }
  function ot(v) {
    return typeof v == "object" && v !== null && v.$$typeof === g;
  }
  function hu(v) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(H) {
      return z[H];
    });
  }
  var Ju = /\/+/g;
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
        switch (typeof v.status == "string" ? v.then(L, L) : (v.status = "pending", v.then(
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
  function q(v, z, H, p, k) {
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
            case g:
            case Y:
              tl = !0;
              break;
            case C:
              return tl = v._init, q(
                tl(v._payload),
                z,
                H,
                p,
                k
              );
          }
      }
    if (tl)
      return k = k(v), tl = p === "" ? "." + xl(v, 0) : p, $l(k) ? (H = "", tl != null && (H = tl.replace(Ju, "$&/") + "/"), q(k, z, H, "", function(lu) {
        return lu;
      })) : k != null && (ot(k) && (k = zt(
        k,
        H + (k.key == null || v && v.key === k.key ? "" : ("" + k.key).replace(
          Ju,
          "$&/"
        ) + "/") + tl
      )), z.push(k)), 1;
    tl = 0;
    var U = p === "" ? "." : p + ":";
    if ($l(v))
      for (var G = 0; G < v.length; G++)
        p = v[G], I = U + xl(p, G), tl += q(
          p,
          z,
          H,
          I,
          k
        );
    else if (G = zl(v), typeof G == "function")
      for (v = G.call(v), G = 0; !(p = v.next()).done; )
        p = p.value, I = U + xl(p, G++), tl += q(
          p,
          z,
          H,
          I,
          k
        );
    else if (I === "object") {
      if (typeof v.then == "function")
        return q(
          O(v),
          z,
          H,
          p,
          k
        );
      throw z = String(v), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return tl;
  }
  function B(v, z, H) {
    if (v == null) return v;
    var p = [], k = 0;
    return q(v, p, "", "", function(I) {
      return z.call(H, I, k++);
    }), p;
  }
  function yl(v) {
    if (v._status === -1) {
      var z = v._result, H = z();
      H.then(
        function(p) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = p, H.status === void 0 && (H.status = "fulfilled", H.value = p));
        },
        function(p) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = p, H.status === void 0 && (H.status = "rejected", H.reason = p));
        }
      ), v._status === -1 && (v._status = 0, v._result = H);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var el = typeof reportError == "function" ? reportError : function(v) {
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
  function Ht(v) {
    var z = ll.T, H = {};
    H.types = z !== null ? z.types : null, ll.T = H;
    try {
      var p = v(), k = ll.S;
      k !== null && k(H, p), typeof p == "object" && p !== null && typeof p.then == "function" && p.then(L, el);
    } catch (I) {
      el(I);
    } finally {
      z !== null && H.types !== null && (z.types = H.types), ll.T = z;
    }
  }
  function Pt(v) {
    var z = ll.T;
    if (z !== null) {
      var H = z.types;
      H === null ? z.types = [v] : H.indexOf(v) === -1 && H.push(v);
    } else Ht(Pt.bind(null, v));
  }
  var wu = {
    map: B,
    forEach: function(v, z, H) {
      B(
        v,
        function() {
          z.apply(this, arguments);
        },
        H
      );
    },
    count: function(v) {
      var z = 0;
      return B(v, function() {
        z++;
      }), z;
    },
    toArray: function(v) {
      return B(v, function(z) {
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
  return j.Activity = S, j.Children = wu, j.Component = Tl, j.Fragment = M, j.Profiler = X, j.PureComponent = wl, j.StrictMode = r, j.Suspense = al, j.ViewTransition = A, j.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ll, j.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return ll.H.useMemoCache(v);
    }
  }, j.addTransitionType = Pt, j.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, j.cacheSignal = function() {
    return null;
  }, j.cloneElement = function(v, z, H) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var p = il({}, v.props), k = v.key;
    if (z != null)
      for (I in z.key !== void 0 && (k = "" + z.key), z)
        !jt.call(z, I) || I === "key" || I === "__self" || I === "__source" || I === "ref" && z.ref === void 0 || (p[I] = z[I]);
    var I = arguments.length - 2;
    if (I === 1) p.children = H;
    else if (1 < I) {
      for (var tl = Array(I), U = 0; U < I; U++)
        tl[U] = arguments[U + 2];
      p.children = tl;
    }
    return bt(v.type, k, p);
  }, j.createContext = function(v) {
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
  }, j.createElement = function(v, z, H) {
    var p, k = {}, I = null;
    if (z != null)
      for (p in z.key !== void 0 && (I = "" + z.key), z)
        jt.call(z, p) && p !== "key" && p !== "__self" && p !== "__source" && (k[p] = z[p]);
    var tl = arguments.length - 2;
    if (tl === 1) k.children = H;
    else if (1 < tl) {
      for (var U = Array(tl), G = 0; G < tl; G++)
        U[G] = arguments[G + 2];
      k.children = U;
    }
    if (v && v.defaultProps)
      for (p in tl = v.defaultProps, tl)
        k[p] === void 0 && (k[p] = tl[p]);
    return bt(v, I, k);
  }, j.createRef = function() {
    return { current: null };
  }, j.forwardRef = function(v) {
    return { $$typeof: Nl, render: v };
  }, j.isValidElement = ot, j.lazy = function(v) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: v },
      _init: yl
    };
  }, j.memo = function(v, z) {
    return {
      $$typeof: fl,
      type: v,
      compare: z === void 0 ? null : z
    };
  }, j.startTransition = Ht, j.unstable_useCacheRefresh = function() {
    return ll.H.useCacheRefresh();
  }, j.use = function(v) {
    return ll.H.use(v);
  }, j.useActionState = function(v, z, H) {
    return ll.H.useActionState(v, z, H);
  }, j.useCallback = function(v, z) {
    return ll.H.useCallback(v, z);
  }, j.useContext = function(v) {
    return ll.H.useContext(v);
  }, j.useDebugValue = function() {
  }, j.useDeferredValue = function(v, z) {
    return ll.H.useDeferredValue(v, z);
  }, j.useEffect = function(v, z) {
    return ll.H.useEffect(v, z);
  }, j.useEffectEvent = function(v) {
    return ll.H.useEffectEvent(v);
  }, j.useId = function() {
    return ll.H.useId();
  }, j.useImperativeHandle = function(v, z, H) {
    return ll.H.useImperativeHandle(v, z, H);
  }, j.useInsertionEffect = function(v, z) {
    return ll.H.useInsertionEffect(v, z);
  }, j.useLayoutEffect = function(v, z) {
    return ll.H.useLayoutEffect(v, z);
  }, j.useMemo = function(v, z) {
    return ll.H.useMemo(v, z);
  }, j.useOptimistic = function(v, z) {
    return ll.H.useOptimistic(v, z);
  }, j.useReducer = function(v, z, H) {
    return ll.H.useReducer(v, z, H);
  }, j.useRef = function(v) {
    return ll.H.useRef(v);
  }, j.useState = function(v) {
    return ll.H.useState(v);
  }, j.useSyncExternalStore = function(v, z, H) {
    return ll.H.useSyncExternalStore(
      v,
      z,
      H
    );
  }, j.useTransition = function() {
    return ll.H.useTransition();
  }, j.version = "19.3.1", j;
}
var us;
function Do() {
  return us || (us = 1, zo.exports = s1()), zo.exports;
}
var oe = Do(), _o = { exports: {} }, nn = {}, Oo = { exports: {} }, Ao = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var as;
function y1() {
  return as || (as = 1, (function(g) {
    function Y(O, q) {
      var B = O.length;
      O.push(q);
      l: for (; 0 < B; ) {
        var yl = B - 1 >>> 1, el = O[yl];
        if (0 < X(el, q))
          O[yl] = q, O[B] = el, B = yl;
        else break l;
      }
    }
    function M(O) {
      return O.length === 0 ? null : O[0];
    }
    function r(O) {
      if (O.length === 0) return null;
      var q = O[0], B = O.pop();
      if (B !== q) {
        O[0] = B;
        l: for (var yl = 0, el = O.length, Ht = el >>> 1; yl < Ht; ) {
          var Pt = 2 * (yl + 1) - 1, wu = O[Pt], v = Pt + 1, z = O[v];
          if (0 > X(wu, B))
            v < el && 0 > X(z, wu) ? (O[yl] = z, O[v] = B, yl = v) : (O[yl] = wu, O[Pt] = B, yl = Pt);
          else if (v < el && 0 > X(z, B))
            O[yl] = z, O[v] = B, yl = v;
          else break l;
        }
      }
      return q;
    }
    function X(O, q) {
      var B = O.sortIndex - q.sortIndex;
      return B !== 0 ? B : O.id - q.id;
    }
    if (g.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Q = performance;
      g.unstable_now = function() {
        return Q.now();
      };
    } else {
      var dl = Date, Nl = dl.now();
      g.unstable_now = function() {
        return dl.now() - Nl;
      };
    }
    var al = [], fl = [], C = 1, S = null, A = 3, ml = !1, zl = !1, Dl = !1, il = !1, it = typeof setTimeout == "function" ? setTimeout : null, Tl = typeof clearTimeout == "function" ? clearTimeout : null, Hl = typeof setImmediate < "u" ? setImmediate : null;
    function wl(O) {
      for (var q = M(fl); q !== null; ) {
        if (q.callback === null) r(fl);
        else if (q.startTime <= O)
          r(fl), q.sortIndex = q.expirationTime, Y(al, q);
        else break;
        q = M(fl);
      }
    }
    function ct(O) {
      if (Dl = !1, wl(O), !zl)
        if (M(al) !== null)
          zl = !0, $l || ($l = !0, ot());
        else {
          var q = M(fl);
          q !== null && xl(ct, q.startTime - O);
        }
    }
    var $l = !1, L = -1, ll = 5, jt = -1;
    function bt() {
      return il ? !0 : !(g.unstable_now() - jt < ll);
    }
    function zt() {
      if (il = !1, $l) {
        var O = g.unstable_now();
        jt = O;
        var q = !0;
        try {
          l: {
            zl = !1, Dl && (Dl = !1, Tl(L), L = -1), ml = !0;
            var B = A;
            try {
              t: {
                for (wl(O), S = M(al); S !== null && !(S.expirationTime > O && bt()); ) {
                  var yl = S.callback;
                  if (typeof yl == "function") {
                    S.callback = null, A = S.priorityLevel;
                    var el = yl(
                      S.expirationTime <= O
                    );
                    if (O = g.unstable_now(), typeof el == "function") {
                      S.callback = el, wl(O), q = !0;
                      break t;
                    }
                    S === M(al) && r(al), wl(O);
                  } else r(al);
                  S = M(al);
                }
                if (S !== null) q = !0;
                else {
                  var Ht = M(fl);
                  Ht !== null && xl(
                    ct,
                    Ht.startTime - O
                  ), q = !1;
                }
              }
              break l;
            } finally {
              S = null, A = B, ml = !1;
            }
            q = void 0;
          }
        } finally {
          q ? ot() : $l = !1;
        }
      }
    }
    var ot;
    if (typeof Hl == "function")
      ot = function() {
        Hl(zt);
      };
    else if (typeof MessageChannel < "u") {
      var hu = new MessageChannel(), Ju = hu.port2;
      hu.port1.onmessage = zt, ot = function() {
        Ju.postMessage(null);
      };
    } else
      ot = function() {
        it(zt, 0);
      };
    function xl(O, q) {
      L = it(function() {
        O(g.unstable_now());
      }, q);
    }
    g.unstable_IdlePriority = 5, g.unstable_ImmediatePriority = 1, g.unstable_LowPriority = 4, g.unstable_NormalPriority = 3, g.unstable_Profiling = null, g.unstable_UserBlockingPriority = 2, g.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, g.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ll = 0 < O ? Math.floor(1e3 / O) : 5;
    }, g.unstable_getCurrentPriorityLevel = function() {
      return A;
    }, g.unstable_next = function(O) {
      switch (A) {
        case 1:
        case 2:
        case 3:
          var q = 3;
          break;
        default:
          q = A;
      }
      var B = A;
      A = q;
      try {
        return O();
      } finally {
        A = B;
      }
    }, g.unstable_requestPaint = function() {
      il = !0;
    }, g.unstable_runWithPriority = function(O, q) {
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
      var B = A;
      A = O;
      try {
        return q();
      } finally {
        A = B;
      }
    }, g.unstable_scheduleCallback = function(O, q, B) {
      var yl = g.unstable_now();
      switch (typeof B == "object" && B !== null ? (B = B.delay, B = typeof B == "number" && 0 < B ? yl + B : yl) : B = yl, O) {
        case 1:
          var el = -1;
          break;
        case 2:
          el = 250;
          break;
        case 5:
          el = 1073741823;
          break;
        case 4:
          el = 1e4;
          break;
        default:
          el = 5e3;
      }
      return el = B + el, O = {
        id: C++,
        callback: q,
        priorityLevel: O,
        startTime: B,
        expirationTime: el,
        sortIndex: -1
      }, B > yl ? (O.sortIndex = B, Y(fl, O), M(al) === null && O === M(fl) && (Dl ? (Tl(L), L = -1) : Dl = !0, xl(ct, B - yl))) : (O.sortIndex = el, Y(al, O), zl || ml || (zl = !0, $l || ($l = !0, ot()))), O;
    }, g.unstable_shouldYield = bt, g.unstable_wrapCallback = function(O) {
      var q = A;
      return function() {
        var B = A;
        A = q;
        try {
          return O.apply(this, arguments);
        } finally {
          A = B;
        }
      };
    };
  })(Ao)), Ao;
}
var es;
function r1() {
  return es || (es = 1, Oo.exports = y1()), Oo.exports;
}
var No = { exports: {} }, Jl = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ns;
function h1() {
  if (ns) return Jl;
  ns = 1;
  var g = Do();
  function Y(C) {
    var S = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var A = 2; A < arguments.length; A++)
        S += "&args[]=" + encodeURIComponent(arguments[A]);
    }
    return "Minified React error #" + C + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function M() {
  }
  var r = {
    d: {
      f: M,
      r: function() {
        throw Error(Y(522));
      },
      D: M,
      C: M,
      L: M,
      m: M,
      X: M,
      S: M,
      M
    },
    p: 0,
    findDOMNode: null
  }, X = Symbol.for("react.portal"), Q = Symbol.for("react.recoverable"), dl = Symbol.for("react.optimistic_key");
  function Nl(C, S, A) {
    var ml = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: X,
      key: ml == null ? null : ml === dl ? dl : "" + ml,
      children: C,
      containerInfo: S,
      implementation: A
    };
  }
  var al = g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function fl(C, S) {
    if (C === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return Jl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Jl.browser = function(C) {
    return { $$typeof: Q, _reason: C };
  }, Jl.createPortal = function(C, S) {
    var A = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(Y(299));
    return Nl(C, S, null, A);
  }, Jl.flushSync = function(C) {
    var S = al.T, A = r.p;
    try {
      if (al.T = null, r.p = 2, C) return C();
    } finally {
      al.T = S, r.p = A, r.d.f();
    }
  }, Jl.preconnect = function(C, S) {
    typeof C == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, r.d.C(C, S));
  }, Jl.prefetchDNS = function(C) {
    typeof C == "string" && r.d.D(C);
  }, Jl.preinit = function(C, S) {
    if (typeof C == "string" && S && typeof S.as == "string") {
      var A = S.as, ml = fl(A, S.crossOrigin), zl = typeof S.integrity == "string" ? S.integrity : void 0, Dl = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      A === "style" ? r.d.S(
        C,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: ml,
          integrity: zl,
          fetchPriority: Dl
        }
      ) : A === "script" && r.d.X(C, {
        crossOrigin: ml,
        integrity: zl,
        fetchPriority: Dl,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, Jl.preinitModule = function(C, S) {
    if (typeof C == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var A = fl(
            S.as,
            S.crossOrigin
          );
          r.d.M(C, {
            crossOrigin: A,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && r.d.M(C);
  }, Jl.preload = function(C, S) {
    if (typeof C == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var A = S.as, ml = fl(A, S.crossOrigin);
      r.d.L(C, A, {
        crossOrigin: ml,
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
  }, Jl.preloadModule = function(C, S) {
    if (typeof C == "string")
      if (S) {
        var A = fl(S.as, S.crossOrigin);
        r.d.m(C, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: A,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else r.d.m(C);
  }, Jl.requestFormReset = function(C) {
    r.d.r(C);
  }, Jl.unstable_batchedUpdates = function(C, S) {
    return C(S);
  }, Jl.useFormState = function(C, S, A) {
    return al.H.useFormState(C, S, A);
  }, Jl.useFormStatus = function() {
    return al.H.useHostTransitionStatus();
  }, Jl.version = "19.3.1", Jl;
}
var fs;
function g1() {
  if (fs) return No.exports;
  fs = 1;
  function g() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g);
      } catch (Y) {
        console.error(Y);
      }
  }
  return g(), No.exports = h1(), No.exports;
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
var is;
function S1() {
  if (is) return nn;
  is = 1;
  var g = r1(), Y = Do(), M = g1();
  function r(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function X(l) {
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
  function al(l) {
    if (Q(l) !== l)
      throw Error(r(188));
  }
  function fl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = Q(l), t === null) throw Error(r(188));
      return t !== l ? null : l;
    }
    for (var u = l, a = t; ; ) {
      var e = u.return;
      if (e === null) break;
      var n = e.alternate;
      if (n === null) {
        if (a = e.return, a !== null) {
          u = a;
          continue;
        }
        break;
      }
      if (e.child === n.child) {
        for (n = e.child; n; ) {
          if (n === u) return al(e), l;
          if (n === a) return al(e), t;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (u.return !== a.return) u = e, a = n;
      else {
        for (var f = !1, i = e.child; i; ) {
          if (i === u) {
            f = !0, u = e, a = n;
            break;
          }
          if (i === a) {
            f = !0, a = e, u = n;
            break;
          }
          i = i.sibling;
        }
        if (!f) {
          for (i = n.child; i; ) {
            if (i === u) {
              f = !0, u = n, a = e;
              break;
            }
            if (i === a) {
              f = !0, a = n, u = e;
              break;
            }
            i = i.sibling;
          }
          if (!f) throw Error(r(189));
        }
      }
      if (u.alternate !== a) throw Error(r(190));
    }
    if (u.tag !== 3) throw Error(r(188));
    return u.stateNode.current === u ? l : t;
  }
  function C(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = C(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function S(l, t, u, a, e, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && u(l, a, e, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(
        l.child,
        t,
        u,
        a,
        e,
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
  function ml(l) {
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
  function Dl(l, t, u, a) {
    for (; u !== null; ) {
      if (u === t) a.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (a.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && Dl(
        l,
        t,
        u.child,
        a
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
        throw Error(r(559));
    }
  }
  var it = null, Tl = null;
  function Hl(l, t, u) {
    return l === u ? !0 : l === t ? (it = l, !0) : !1;
  }
  function wl(l, t, u) {
    return l === u ? (Tl = l, !1) : l === t ? (Tl !== null && (it = l), !0) : !1;
  }
  function ct(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function $l(l, t, u) {
    for (var a = 0, e = l; e; e = u(e)) a++;
    e = 0;
    for (var n = t; n; n = u(n)) e++;
    for (; 0 < a - e; ) l = u(l), a--;
    for (; 0 < e - a; ) t = u(t), e--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = u(l), t = u(t);
    }
    return null;
  }
  var L = Object.assign, ll = Symbol.for("react.element"), jt = Symbol.for("react.transitional.element"), bt = Symbol.for("react.portal"), zt = Symbol.for("react.fragment"), ot = Symbol.for("react.strict_mode"), hu = Symbol.for("react.profiler"), Ju = Symbol.for("react.consumer"), xl = Symbol.for("react.context"), O = Symbol.for("react.forward_ref"), q = Symbol.for("react.suspense"), B = Symbol.for("react.suspense_list"), yl = Symbol.for("react.memo"), el = Symbol.for("react.lazy"), Ht = Symbol.for("react.activity"), Pt = Symbol.for("react.legacy_hidden"), wu = Symbol.for("react.memo_cache_sentinel"), v = Symbol.for("react.view_transition"), z = Symbol.for("react.recoverable"), H = Symbol.iterator;
  function p(l) {
    return l === null || typeof l != "object" ? null : (l = H && l[H] || l["@@iterator"], typeof l == "function" ? l : null);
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
      case q:
        return "Suspense";
      case B:
        return "SuspenseList";
      case Ht:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case bt:
          return "Portal";
        case xl:
          return l.displayName || "Context";
        case Ju:
          return (l._context.displayName || "Context") + ".Consumer";
        case O:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case yl:
          return t = l.displayName || null, t !== null ? t : I(l.type) || "Memo";
        case el:
          t = l._payload, l = l._init;
          try {
            return I(l(t));
          } catch {
          }
      }
    return null;
  }
  var tl = Array.isArray, U = Y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = M.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lu = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, jf = [], ga = -1;
  function Xt(l) {
    return { current: l };
  }
  function jl(l) {
    0 > ga || (l.current = jf[ga], jf[ga] = null, ga--);
  }
  function hl(l, t) {
    ga++, jf[ga] = l.current, l.current = t;
  }
  var Qt = Xt(null), ve = Xt(null), gu = Xt(null), fn = Xt(null);
  function cn(l, t) {
    switch (hl(gu, t), hl(ve, l), hl(Qt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? im(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = im(t), l = cm(t, l);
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
  function Sa() {
    jl(Qt), jl(ve), jl(gu);
  }
  function Xf(l) {
    var t = l.memoizedState;
    t !== null && (ne._currentValue = t.memoizedState, hl(fn, l)), t = Qt.current;
    var u = cm(t, l.type);
    t !== u && (hl(ve, l), hl(Qt, u));
  }
  function on(l) {
    ve.current === l && (jl(Qt), jl(ve)), fn.current === l && (jl(fn), ne._currentValue = lu);
  }
  var Qf, Mo;
  function Su(l) {
    if (Qf === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Qf = t && t[1] || "", Mo = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qf + l + Mo;
  }
  var Vf = !1;
  function Zf(l, t) {
    if (!l || Vf) return "";
    Vf = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var b = function() {
                throw Error();
              };
              if (Object.defineProperty(b.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(b, []);
                } catch (_) {
                  var d = _;
                }
                Reflect.construct(l, [], b);
              } else {
                try {
                  b.call();
                } catch (_) {
                  d = _;
                }
                b = !1;
                try {
                  var h = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), b = !0, new l();
                } finally {
                  b && (h !== void 0 ? Object.defineProperty(l.prototype, "props", h) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (_) {
                d = _;
              }
              (b = l()) && typeof b.catch == "function" && b.catch(function() {
              });
            }
          } catch (_) {
            if (_ && d && typeof _.stack == "string")
              return [_.stack, d.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var e = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      e && e.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), f = n[0], i = n[1];
      if (f && i) {
        var c = f.split(`
`), s = i.split(`
`);
        for (e = a = 0; a < c.length && !c[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; e < s.length && !s[e].includes(
          "DetermineComponentFrameRoot"
        ); )
          e++;
        if (a === c.length || e === s.length)
          for (a = c.length - 1, e = s.length - 1; 1 <= a && 0 <= e && c[a] !== s[e]; )
            e--;
        for (; 1 <= a && 0 <= e; a--, e--)
          if (c[a] !== s[e]) {
            if (a !== 1 || e !== 1)
              do
                if (a--, e--, 0 > e || c[a] !== s[e]) {
                  var T = `
` + c[a].replace(" at new ", " at ");
                  return l.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", l.displayName)), T;
                }
              while (1 <= a && 0 <= e);
            break;
          }
      }
    } finally {
      Vf = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? Su(u) : "";
  }
  function os(l, t) {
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
        t += os(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Lf = Object.prototype.hasOwnProperty, Kf = g.unstable_scheduleCallback, Jf = g.unstable_cancelCallback, vs = g.unstable_shouldYield, ds = g.unstable_requestPaint, vt = g.unstable_now, ms = g.unstable_getCurrentPriorityLevel, Uo = g.unstable_ImmediatePriority, Ro = g.unstable_UserBlockingPriority, vn = g.unstable_NormalPriority, ss = g.unstable_LowPriority, Ho = g.unstable_IdlePriority, ys = g.log, rs = g.unstable_setDisableYieldValue, de = null, dt = null;
  function Tu(l) {
    if (typeof ys == "function" && rs(l), dt && typeof dt.setStrictMode == "function")
      try {
        dt.setStrictMode(de, l);
      } catch {
      }
  }
  var mt = Math.clz32 ? Math.clz32 : Ss, hs = Math.log, gs = Math.LN2;
  function Ss(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (hs(l) / gs | 0) | 0;
  }
  var dn = 256, mn = 262144, sn = 4194304;
  function $u(l) {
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
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var e = 0, n = l.suspendedLanes, f = l.pingedLanes;
    l = l.warmLanes;
    var i = a & 134217727;
    return i !== 0 ? (a = i & ~n, a !== 0 ? e = $u(a) : (f &= i, f !== 0 ? e = $u(f) : u || (u = i & ~l, u !== 0 && (e = $u(u))))) : (i = a & ~n, i !== 0 ? e = $u(i) : f !== 0 ? e = $u(f) : u || (u = a & ~l, u !== 0 && (e = $u(u)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : e;
  }
  function me(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function po(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var a = 31 - mt(u), e = 1 << a;
        t |= l[a], u &= ~e;
      }
    return t;
  }
  function Ts(l, t) {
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
  function xo() {
    var l = sn;
    return sn <<= 1, (sn & 62914560) === 0 && (sn = 4194304), l;
  }
  function wf(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function se(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Es(l, t, u, a, e, n) {
    var f = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var i = l.entanglements, c = l.expirationTimes, s = l.hiddenUpdates;
    for (u = f & ~u; 0 < u; ) {
      var T = 31 - mt(u), b = 1 << T;
      i[T] = 0, c[T] = -1;
      var d = s[T];
      if (d !== null)
        for (s[T] = null, T = 0; T < d.length; T++) {
          var h = d[T];
          h !== null && (h.lane &= -536870913);
        }
      u &= ~b;
    }
    a !== 0 && qo(l, a, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
  }
  function qo(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - mt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | u & 261930;
  }
  function Yo(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var a = 31 - mt(u), e = 1 << a;
      e & t | l[a] & t && (l[a] |= t), u &= ~e;
    }
  }
  function Bo(l, t) {
    var u = t & -t;
    return u = (u & 42) !== 0 ? 1 : $f(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
  }
  function $f(l) {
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
  function Wf(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Go() {
    var l = G.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Km(l.type));
  }
  function jo(l, t) {
    var u = G.p;
    try {
      return G.p = l, t();
    } finally {
      G.p = u;
    }
  }
  var tu = Math.random().toString(36).slice(2), Xl = "__reactFiber$" + tu, tt = "__reactProps$" + tu, Ta = "__reactContainer$" + tu, Xo = "__reactEvents$" + tu, bs = "__reactListeners$" + tu, zs = "__reactHandles$" + tu, Qo = "__reactResources$" + tu, ye = "__reactMarker$" + tu, rn = "__reactLoad$" + tu;
  function hn(l) {
    delete l[Xl], delete l[tt], delete l[bs], delete l[zs];
  }
  function Wu(l) {
    var t;
    if (t = l[Xl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[Ta] || u[Xl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = Am(l); l !== null; ) {
            if (u = l[Xl]) return u;
            l = Am(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function Ea(l) {
    if (l = l[Xl] || l[Ta]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function re(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(r(33));
  }
  function ba(l) {
    var t = l[Qo];
    return t || (t = l[Qo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ql(l) {
    l[ye] = !0;
  }
  function Vo(l) {
    l[rn] = void 0;
  }
  var Zo = /* @__PURE__ */ new Set(), Lo = {};
  function Fu(l, t) {
    za(l, t), za(l + "Capture", t);
  }
  function za(l, t) {
    for (Lo[l] = t, l = 0; l < t.length; l++)
      Zo.add(t[l]);
  }
  var _s = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ko = {}, Jo = {};
  function Os(l) {
    return Lf.call(Jo, l) ? !0 : Lf.call(Ko, l) ? !1 : _s.test(l) ? Jo[l] = !0 : (Ko[l] = !0, !1);
  }
  var P = !1;
  function wo() {
    var l = P;
    return P = !1, l;
  }
  function gn(l, t, u) {
    if (Os(t))
      if (u === null) l.removeAttribute(t);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, u);
      }
  }
  function Sn(l, t, u) {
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
  function uu(l, t, u, a) {
    if (a === null) l.removeAttribute(u);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(u);
          return;
      }
      l.setAttributeNS(t, u, a);
    }
  }
  function st(l) {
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
  function $o(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function As(l, t, u) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var e = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return e.call(this);
        },
        set: function(f) {
          u = "" + f, n.call(this, f);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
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
  function Ff(l) {
    if (!l._valueTracker) {
      var t = $o(l) ? "checked" : "value";
      l._valueTracker = As(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function Wo(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var u = t.getValue(), a = "";
    return l && (a = $o(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== u ? (t.setValue(l), !0) : !1;
  }
  var Ns = /[\n"\\]/g;
  function _t(l) {
    return l.replace(
      Ns,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function kf(l, t, u, a, e, n, f, i) {
    l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + st(t)) : l.value !== "" + st(t) && (l.value = "" + st(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? If(l, st(l.value)) : If(l, st(t)) : u != null ? If(l, st(u)) : a != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + st(i) : l.removeAttribute("name");
  }
  function Fo(l, t, u, a, e, n, f, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ff(l);
        return;
      }
      u = u != null ? "" + st(u) : "", t = t != null ? "" + st(t) : u, i || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? e, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = i ? l.checked : !!a, l.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), Ff(l);
  }
  function If(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function _a(l, t, u, a) {
    if (l = l.options, t) {
      t = {};
      for (var e = 0; e < u.length; e++)
        t["$" + u[e]] = !0;
      for (u = 0; u < l.length; u++)
        e = t.hasOwnProperty("$" + l[u].value), l[u].selected !== e && (l[u].selected = e), e && a && (l[u].defaultSelected = !0);
    } else {
      for (u = "" + st(u), t = null, e = 0; e < l.length; e++) {
        if (l[e].value === u) {
          l[e].selected = !0, a && (l[e].defaultSelected = !0);
          return;
        }
        t !== null || l[e].disabled || (t = l[e]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ko(l, t, u) {
    if (t != null && (t = "" + st(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + st(u) : "";
  }
  function Io(l, t, u, a) {
    if (t == null) {
      if (a != null) {
        if (u != null) throw Error(r(92));
        if (tl(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        u = a;
      }
      u == null && (u = ""), t = u;
    }
    u = st(t), l.defaultValue = u, a = l.textContent, a === u && a !== "" && a !== null && (l.value = a), Ff(l);
  }
  function Oa(l, t) {
    if (t) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Ds = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Po(l, t, u) {
    var a = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, u) : typeof u != "number" || u === 0 || Ds.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function l0(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (l = l.style, u != null) {
      for (var a in u)
        !u.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", P = !0);
      for (var e in t)
        a = t[e], t.hasOwnProperty(e) && u[e] !== a && (Po(l, e, a), P = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && Po(l, n, t[n]);
  }
  function Pf(l) {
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
  var Ms = /* @__PURE__ */ new Map([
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
  ]), Cs = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Tn(l) {
    return Cs.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Vt() {
  }
  var li = null;
  function ti(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Aa = null, Na = null;
  function t0(l) {
    var t = Ea(l);
    if (t && (l = t.stateNode)) {
      var u = l[tt] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (kf(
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
              var a = u[t];
              if (a !== l && a.form === l.form) {
                var e = a[tt] || null;
                if (!e) throw Error(r(90));
                kf(
                  a,
                  e.value,
                  e.defaultValue,
                  e.defaultValue,
                  e.checked,
                  e.defaultChecked,
                  e.type,
                  e.name
                );
              }
            }
            for (t = 0; t < u.length; t++)
              a = u[t], a.form === l.form && Wo(a);
          }
          break l;
        case "textarea":
          ko(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && _a(l, !!u.multiple, t, !1);
      }
    }
  }
  var ui = !1;
  function u0(l, t, u) {
    if (ui) return l(t, u);
    ui = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ui = !1, (Aa !== null || Na !== null) && (Ef(), Aa && (t = Aa, l = Na, Na = Aa = null, t0(t), l)))
        for (t = 0; t < l.length; t++) t0(l[t]);
    }
  }
  function he(l, t) {
    var u = l.stateNode;
    if (u === null) return null;
    var a = u[tt] || null;
    if (a === null) return null;
    u = a[t];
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (u && typeof u != "function")
      throw Error(
        r(231, t, typeof u)
      );
    return u;
  }
  var au = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ai = !1;
  if (au)
    try {
      var ge = {};
      Object.defineProperty(ge, "passive", {
        get: function() {
          ai = !0;
        }
      }), window.addEventListener("test", ge, ge), window.removeEventListener("test", ge, ge);
    } catch {
      ai = !1;
    }
  var Eu = null, ei = null, En = null;
  function a0() {
    if (En) return En;
    var l, t = ei, u = t.length, a, e = "value" in Eu ? Eu.value : Eu.textContent, n = e.length;
    for (l = 0; l < u && t[l] === e[l]; l++) ;
    var f = u - l;
    for (a = 1; a <= f && t[u - a] === e[n - a]; a++) ;
    return En = e.slice(l, 1 < a ? 1 - a : void 0);
  }
  function bn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function zn() {
    return !0;
  }
  function e0() {
    return !1;
  }
  function kl(l) {
    function t(u, a, e, n, f) {
      this._reactName = u, this._targetInst = e, this.type = a, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (u = l[i], this[i] = u ? u(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? zn : e0, this.isPropagationStopped = e0, this;
    }
    return L(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = zn);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = zn);
      },
      persist: function() {
      },
      isPersistent: zn
    }), t;
  }
  var bu = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, _n = kl(bu), Se = L({}, bu, { view: 0, detail: 0 }), Us = kl(Se), ni, fi, Te, On = L({}, Se, {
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
    getModifierState: ci,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Te && (Te && l.type === "mousemove" ? (ni = l.screenX - Te.screenX, fi = l.screenY - Te.screenY) : fi = ni = 0, Te = l), ni);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : fi;
    }
  }), n0 = kl(On), Rs = L({}, On, { dataTransfer: 0 }), Hs = kl(Rs), ps = L({}, Se, { relatedTarget: 0 }), ii = kl(ps), xs = L({}, bu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), qs = kl(xs), Ys = L({}, bu, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Bs = kl(Ys), Gs = L({}, bu, { data: 0 }), f0 = kl(Gs), js = {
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
  }, Xs = {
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
  }, Qs = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Vs(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Qs[l]) ? !!t[l] : !1;
  }
  function ci() {
    return Vs;
  }
  var Zs = L({}, Se, {
    key: function(l) {
      if (l.key) {
        var t = js[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = bn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Xs[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ci,
    charCode: function(l) {
      return l.type === "keypress" ? bn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? bn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Ls = kl(Zs), Ks = L({}, On, {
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
  }), i0 = kl(Ks), Js = L({}, bu, { submitter: 0 }), ws = kl(Js), $s = L({}, Se, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ci
  }), Ws = kl($s), Fs = L({}, bu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ks = kl(Fs), Is = L({}, On, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ps = kl(Is), ly = L({}, bu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ty = kl(ly), uy = [9, 13, 27, 32], oi = au && "CompositionEvent" in window, Ee = null;
  au && "documentMode" in document && (Ee = document.documentMode);
  var ay = au && "TextEvent" in window && !Ee, c0 = au && (!oi || Ee && 8 < Ee && 11 >= Ee), o0 = " ", v0 = !1;
  function d0(l, t) {
    switch (l) {
      case "keyup":
        return uy.indexOf(t.keyCode) !== -1;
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
  function m0(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Da = !1;
  function ey(l, t) {
    switch (l) {
      case "compositionend":
        return m0(t);
      case "keypress":
        return t.which !== 32 ? null : (v0 = !0, o0);
      case "textInput":
        return l = t.data, l === o0 && v0 ? null : l;
      default:
        return null;
    }
  }
  function ny(l, t) {
    if (Da)
      return l === "compositionend" || !oi && d0(l, t) ? (l = a0(), En = ei = Eu = null, Da = !1, l) : null;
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
        return c0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var fy = {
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
  function s0(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!fy[l.type] : t === "textarea";
  }
  function y0(l, t, u, a) {
    Aa ? Na ? Na.push(a) : Na = [a] : Aa = a, t = Nf(t, "onChange"), 0 < t.length && (u = new _n(
      "onChange",
      "change",
      null,
      u,
      a
    ), l.push({ event: u, listeners: t }));
  }
  var be = null, ze = null;
  function iy(l) {
    tm(l, 0);
  }
  function An(l) {
    var t = re(l);
    if (Wo(t)) return l;
  }
  function r0(l, t) {
    if (l === "change") return t;
  }
  var h0 = !1;
  if (au) {
    var vi;
    if (au) {
      var di = "oninput" in document;
      if (!di) {
        var g0 = document.createElement("div");
        g0.setAttribute("oninput", "return;"), di = typeof g0.oninput == "function";
      }
      vi = di;
    } else vi = !1;
    h0 = vi && (!document.documentMode || 9 < document.documentMode);
  }
  function S0() {
    be && (be.detachEvent("onpropertychange", T0), ze = be = null);
  }
  function T0(l) {
    if (l.propertyName === "value" && An(ze)) {
      var t = [];
      y0(
        t,
        ze,
        l,
        ti(l)
      ), u0(iy, t);
    }
  }
  function cy(l, t, u) {
    l === "focusin" ? (S0(), be = t, ze = u, be.attachEvent("onpropertychange", T0)) : l === "focusout" && S0();
  }
  function oy(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return An(ze);
  }
  function vy(l, t) {
    if (l === "click") return An(t);
  }
  function dy(l, t) {
    if (l === "input" || l === "change")
      return An(t);
  }
  function my(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var yt = typeof Object.is == "function" ? Object.is : my;
  function _e(l, t) {
    if (yt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), a = Object.keys(t);
    if (u.length !== a.length) return !1;
    for (a = 0; a < u.length; a++) {
      var e = u[a];
      if (!Lf.call(t, e) || !yt(l[e], t[e]))
        return !1;
    }
    return !0;
  }
  function mi(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function E0(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function b0(l, t) {
    var u = E0(l);
    l = 0;
    for (var a; u; ) {
      if (u.nodeType === 3) {
        if (a = l + u.textContent.length, l <= t && a >= t)
          return { node: u, offset: t - l };
        l = a;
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
      u = E0(u);
    }
  }
  function z0(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? z0(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function _0(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = mi(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = mi(l.document);
    }
    return t;
  }
  function si(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var sy = au && "documentMode" in document && 11 >= document.documentMode, Ma = null, yi = null, Oe = null, ri = !1;
  function O0(l, t, u) {
    var a = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    ri || Ma == null || Ma !== mi(a) || (a = Ma, "selectionStart" in a && si(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Oe && _e(Oe, a) || (Oe = a, a = Nf(yi, "onSelect"), 0 < a.length && (t = new _n(
      "onSelect",
      "select",
      null,
      t,
      u
    ), l.push({ event: t, listeners: a }), t.target = Ma)));
  }
  function ku(l, t) {
    var u = {};
    return u[l.toLowerCase()] = t.toLowerCase(), u["Webkit" + l] = "webkit" + t, u["Moz" + l] = "moz" + t, u;
  }
  var Ca = {
    animationend: ku("Animation", "AnimationEnd"),
    animationiteration: ku("Animation", "AnimationIteration"),
    animationstart: ku("Animation", "AnimationStart"),
    transitionrun: ku("Transition", "TransitionRun"),
    transitionstart: ku("Transition", "TransitionStart"),
    transitioncancel: ku("Transition", "TransitionCancel"),
    transitionend: ku("Transition", "TransitionEnd")
  }, hi = {}, A0 = {};
  au && (A0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ca.animationend.animation, delete Ca.animationiteration.animation, delete Ca.animationstart.animation), "TransitionEvent" in window || delete Ca.transitionend.transition);
  function Iu(l) {
    if (hi[l]) return hi[l];
    if (!Ca[l]) return l;
    var t = Ca[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in A0)
        return hi[l] = t[u];
    return l;
  }
  var N0 = Iu("animationend"), D0 = Iu("animationiteration"), M0 = Iu("animationstart"), yy = Iu("transitionrun"), ry = Iu("transitionstart"), hy = Iu("transitioncancel"), C0 = Iu("transitionend"), U0 = /* @__PURE__ */ new Map(), gi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  gi.push("scrollEnd");
  function pt(l, t) {
    U0.set(l, t), Fu(t, [l]);
  }
  var gy = 0;
  function eu(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Bt.identifierPrefix;
    var u = gy++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function R0(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, u = Wa;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = l[u[a]];
        if (e != null) {
          if (e === "none") return "none";
          t = t == null ? e : t + (" " + e);
        }
      }
    return t ?? l.default;
  }
  function nu(l, t) {
    return l = R0(l), t = R0(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Nn = typeof reportError == "function" ? reportError : function(l) {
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
  }, Ot = [], Ua = 0, Si = 0;
  function Dn() {
    for (var l = Ua, t = Si = Ua = 0; t < l; ) {
      var u = Ot[t];
      Ot[t++] = null;
      var a = Ot[t];
      Ot[t++] = null;
      var e = Ot[t];
      Ot[t++] = null;
      var n = Ot[t];
      if (Ot[t++] = null, a !== null && e !== null) {
        var f = a.pending;
        f === null ? e.next = e : (e.next = f.next, f.next = e), a.pending = e;
      }
      n !== 0 && H0(u, e, n);
    }
  }
  function Mn(l, t, u, a) {
    Ot[Ua++] = l, Ot[Ua++] = t, Ot[Ua++] = u, Ot[Ua++] = a, Si |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ti(l, t, u, a) {
    return Mn(l, t, u, a), Cn(l);
  }
  function Pu(l, t) {
    return Mn(l, null, null, t), Cn(l);
  }
  function H0(l, t, u) {
    l.lanes |= u;
    var a = l.alternate;
    a !== null && (a.lanes |= u);
    for (var e = !1, n = l.return; n !== null; )
      n.childLanes |= u, a = n.alternate, a !== null && (a.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - mt(u), l = n.hiddenUpdates, a = l[e], a === null ? l[e] = [t] : a.push(t), t.lane = u | 536870912), n) : null;
  }
  function Cn(l) {
    if (50 < Je)
      throw Je = 0, Tf = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ra = {};
  function Sy(l, t, u, a) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ut(l, t, u, a) {
    return new Sy(l, t, u, a);
  }
  function Ei(l) {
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
  function p0(l, t) {
    l.flags &= 1206910978;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Un(l, t, u, a, e, n) {
    var f = 0;
    if (a = l, typeof a == "function") Ei(a) && (f = 1);
    else if (typeof a == "string")
      f = Jr(
        l,
        u,
        Qt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Ht:
          return l = ut(31, u, t, e), l.elementType = Ht, l.lanes = n, l;
        case zt:
          return la(u.children, e, n, t);
        case ot:
          f = 8, e |= 24;
          break;
        case hu:
          return l = ut(12, u, t, e | 2), l.elementType = hu, l.lanes = n, l;
        case q:
          return l = ut(13, u, t, e), l.elementType = q, l.lanes = n, l;
        case B:
          return l = ut(19, u, t, e), l.elementType = B, l.lanes = n, l;
        case Pt:
        case v:
          return l = e | 32, l = ut(30, u, t, l), l.elementType = v, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case xl:
                f = 10;
                break l;
              case Ju:
                f = 9;
                break l;
              case O:
                f = 11;
                break l;
              case yl:
                f = 14;
                break l;
              case el:
                f = 16, a = null;
                break l;
            }
          f = 29, u = Error(
            r(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = ut(f, u, t, e), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function la(l, t, u, a) {
    return l = ut(7, l, a, t), l.lanes = u, l;
  }
  function bi(l, t, u) {
    return l = ut(6, l, null, t), l.lanes = u, l;
  }
  function x0(l) {
    var t = ut(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function zi(l, t, u) {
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
  var Ha = [], pa = 0, Rn = null, Ae = 0, Nt = [], Dt = 0, zu = null, Zt = 1, Lt = "";
  function iu(l, t) {
    Ha[pa++] = Ae, Ha[pa++] = Rn, Rn = l, Ae = t;
  }
  function Y0(l, t, u) {
    Nt[Dt++] = Zt, Nt[Dt++] = Lt, Nt[Dt++] = zu, zu = l;
    var a = Zt;
    l = Lt;
    var e = 32 - mt(a) - 1;
    a &= ~(1 << e), u += 1;
    var n = 32 - mt(t) + e;
    if (30 < n) {
      var f = e - e % 5;
      n = (a & (1 << f) - 1).toString(32), a >>= f, e -= f, Zt = 1 << 32 - mt(t) + e | u << e | a, Lt = n + l;
    } else
      Zt = 1 << n | u << e | a, Lt = l;
  }
  function Hn(l) {
    l.return !== null && (iu(l, 1), Y0(l, 1, 0));
  }
  function _i(l) {
    for (; l === Rn; )
      Rn = Ha[--pa], Ha[pa] = null, Ae = Ha[--pa], Ha[pa] = null;
    for (; l === zu; )
      zu = Nt[--Dt], Nt[Dt] = null, Lt = Nt[--Dt], Nt[Dt] = null, Zt = Nt[--Dt], Nt[Dt] = null;
  }
  function B0(l, t) {
    Nt[Dt++] = Zt, Nt[Dt++] = Lt, Nt[Dt++] = zu, Zt = t.id, Lt = t.overflow, zu = l;
  }
  var Yl = null, gl = null, K = !1, _u = null, Mt = !1, Oi = Error(r(519));
  function Ou(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ne(At(t, l)), Oi;
  }
  function G0(l) {
    var t = l.stateNode, u = l.type, a = l.memoizedProps;
    switch (t[Xl] = l, t[tt] = a, u) {
      case "dialog":
        w("cancel", t), w("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        w("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < $e.length; u++)
          w($e[u], t);
        break;
      case "source":
        w("error", t);
        break;
      case "img":
      case "image":
      case "link":
        w("error", t), w("load", t);
        break;
      case "details":
        w("toggle", t);
        break;
      case "input":
        w("invalid", t), Fo(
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
        w("invalid", t);
        break;
      case "textarea":
        w("invalid", t), Io(t, a.value, a.defaultValue, a.children);
    }
    u = a.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || a.suppressHydrationWarning === !0 || nm(t.textContent, u) ? (a.popover != null && (w("beforetoggle", t), w("toggle", t)), a.onScroll != null && w("scroll", t), a.onScrollEnd != null && w("scrollend", t), a.onClick != null && (t.onclick = Vt), t = !0) : t = !1, t || Ou(l, !0);
  }
  function pn(l) {
    for (Yl = l.return; Yl; )
      switch (Yl.tag) {
        case 5:
        case 31:
        case 13:
          Mt = !1;
          return;
        case 27:
        case 3:
          Mt = !0;
          return;
        default:
          Yl = Yl.return;
      }
  }
  function xa(l) {
    if (l !== Yl) return !1;
    if (!K) return pn(l), K = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || lo(l.type, l.memoizedProps)), u = !u), u && gl && Ou(l), pn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      gl = Om(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      gl = Om(l);
    } else
      t === 27 ? (t = gl, Xu(l.type) ? (l = oo, oo = null, gl = l) : gl = t) : gl = Yl ? Ut(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ta() {
    gl = Yl = null, K = !1;
  }
  function Ai() {
    var l = _u;
    return l !== null && (nt === null ? nt = l : nt.push.apply(
      nt,
      l
    ), _u = null), l;
  }
  function Ne(l) {
    _u === null ? _u = [l] : _u.push(l);
  }
  var Ni = Xt(null), ua = null, cu = null;
  function Au(l, t, u) {
    hl(Ni, t._currentValue), t._currentValue = u;
  }
  function ou(l) {
    l._currentValue = Ni.current, jl(Ni);
  }
  function xn(l, t, u) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === u) break;
      l = l.return;
    }
  }
  function Di(l, t, u, a) {
    var e = l.child;
    for (e !== null && (e.return = l); e !== null; ) {
      var n = e.dependencies;
      if (n !== null) {
        var f = e.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var i = n;
          n = e;
          for (var c = 0; c < t.length; c++)
            if (i.context === t[c]) {
              n.lanes |= u, i = n.alternate, i !== null && (i.lanes |= u), xn(
                n.return,
                u,
                l
              ), a || (f = null);
              break l;
            }
          n = i.next;
        }
      } else if (e.tag === 18) {
        if (f = e.return, f === null) throw Error(r(341));
        f.lanes |= u, n = f.alternate, n !== null && (n.lanes |= u), xn(f, u, l), f = null;
      } else
        e.tag === 13 && e.memoizedState !== null && e.memoizedState.dehydrated === null ? (e.lanes |= u, f = e.alternate, f !== null && (f.lanes |= u), xn(
          e.return,
          u,
          l
        ), f = e.child, f = f !== null ? f.sibling : null) : f = e.child;
      if (f !== null) f.return = e;
      else
        for (f = e; f !== null; ) {
          if (f === l) {
            f = null;
            break;
          }
          if (e = f.sibling, e !== null) {
            e.return = f.return, f = e;
            break;
          }
          f = f.return;
        }
      e = f;
    }
  }
  function aa(l, t, u, a) {
    l = null;
    for (var e = t, n = !1; e !== null; ) {
      if (!n) {
        if ((e.flags & 524288) !== 0) n = !0;
        else if ((e.flags & 262144) !== 0) break;
      }
      if (e.tag === 10) {
        var f = e.alternate;
        if (f === null) throw Error(r(387));
        if (f = f.memoizedProps, f !== null) {
          var i = e.type;
          yt(e.pendingProps.value, f.value) || (l !== null ? l.push(i) : l = [i]);
        }
      } else if (e === fn.current) {
        if (f = e.alternate, f === null) throw Error(r(387));
        f.memoizedState.memoizedState !== e.memoizedState.memoizedState && (l !== null ? l.push(ne) : l = [ne]);
      }
      e = e.return;
    }
    return l !== null && Di(
      t,
      l,
      u,
      a
    ), t.flags |= 262144, l !== null;
  }
  function qn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!yt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ea(l) {
    ua = l, cu = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Ql(l) {
    return j0(ua, l);
  }
  function Yn(l, t) {
    return ua === null && ea(l), j0(l, t);
  }
  function j0(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, cu === null) {
      if (l === null) throw Error(r(308));
      cu = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else cu = cu.next = t;
    return u;
  }
  var Ty = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(u, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(u) {
        return u();
      });
    };
  }, Ey = g.unstable_scheduleCallback, by = g.unstable_NormalPriority, Ml = {
    $$typeof: xl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Mi() {
    return {
      controller: new Ty(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function De(l) {
    l.refCount--, l.refCount === 0 && Ey(by, function() {
      l.controller.abort();
    });
  }
  function X0(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        u.indexOf(a) === -1 && u.push(a);
      }
    }
  }
  var Me = null;
  function zy(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Ce = null, Ci = 0, na = 0, qa = null;
  function _y(l, t) {
    if (Ce === null) {
      var u = Ce = [];
      Ci = 0, na = Kc(), qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          u.push(a);
        }
      };
    }
    return Ci++, t.then(Q0, Q0), t;
  }
  function Q0() {
    if (--Ci === 0 && (Me = null, Ce !== null)) {
      qa !== null && (qa.status = "fulfilled");
      var l = Ce;
      Ce = null, na = 0, qa = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Oy(l, t) {
    var u = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(e) {
        u.push(e);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var e = 0; e < u.length; e++) (0, u[e])(t);
      },
      function(e) {
        for (a.status = "rejected", a.reason = e, e = 0; e < u.length; e++)
          (0, u[e])(void 0);
      }
    ), a;
  }
  var V0 = U.S;
  U.S = function(l, t) {
    if (xd = vt(), typeof t == "object" && t !== null && typeof t.then == "function" && _y(l, t), Me !== null)
      for (var u = Pa; u !== null; )
        X0(u, Me), u = u.next;
    if (u = l.types, u !== null) {
      for (var a = Pa; a !== null; )
        X0(a, u), a = a.next;
      if (na !== 0) {
        a = Me, a === null && (a = Me = []);
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    V0 !== null && V0(l, t);
  };
  var fa = Xt(null);
  function Ui() {
    var l = fa.current;
    return l !== null ? l : rl.pooledCache;
  }
  function Bn(l, t) {
    t === null ? hl(fa, fa.current) : hl(fa, t.pool);
  }
  function Z0() {
    var l = Ui();
    return l === null ? null : { parent: Ml._currentValue, pool: l };
  }
  var Ya = Error(r(460)), Ri = Error(r(474)), Gn = Error(r(542)), jn = { then: function() {
  } };
  function L0(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function K0(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(Vt, Vt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, w0(l), l === void 0 && !("reason" in t) ? Error(r(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Vt, Vt);
        else {
          if (l = rl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(r(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "fulfilled", e.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "rejected", e.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, w0(l), l;
        }
        throw ca = t, Ya;
    }
  }
  function ia(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (ca = u, Ya) : u;
    }
  }
  var ca = null;
  function J0() {
    if (ca === null) throw Error(r(459));
    var l = ca;
    return ca = null, l;
  }
  function w0(l) {
    if (l === Ya || l === Gn)
      throw Error(r(483));
  }
  var Ba = null, Ue = 0;
  function Xn(l) {
    var t = Ue;
    return Ue += 1, Ba === null && (Ba = []), K0(Ba, l, t);
  }
  function Nu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Qn(l, t) {
    throw t.$$typeof === ll ? Error(r(525)) : (l = Object.prototype.toString.call(t), Error(
      r(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function $0(l) {
    function t(m, o) {
      if (l) {
        var y = m.deletions;
        y === null ? (m.deletions = [o], m.flags |= 16) : y.push(o);
      }
    }
    function u(m, o) {
      if (!l) return null;
      for (; o !== null; )
        t(m, o), o = o.sibling;
      return null;
    }
    function a(m) {
      for (var o = /* @__PURE__ */ new Map(); m !== null; )
        m.key === null ? o.set(m.index, m) : o.set(m.key, m), m = m.sibling;
      return o;
    }
    function e(m, o) {
      return m = fu(m, o), m.index = 0, m.sibling = null, m;
    }
    function n(m, o, y) {
      return m.index = y, l ? (y = m.alternate, y !== null ? (y = y.index, y < o ? (m.flags |= 2, o) : y) : (m.flags |= 134217730, o)) : (m.flags |= 1048576, o);
    }
    function f(m) {
      return l && m.alternate === null && (m.flags |= 134217730), m;
    }
    function i(m, o, y, E) {
      return o === null || o.tag !== 6 ? (o = bi(y, m.mode, E), o.return = m, o) : (o = e(o, y), o.return = m, o);
    }
    function c(m, o, y, E) {
      var N = y.type;
      return N === zt ? (m = T(
        m,
        o,
        y.props.children,
        E,
        y.key
      ), Nu(m, y), m) : o !== null && (o.elementType === N || typeof N == "object" && N !== null && N.$$typeof === el && ia(N) === o.type) ? (o = e(o, y.props), Nu(o, y), o.return = m, o) : (o = Un(
        y.type,
        y.key,
        y.props,
        null,
        m.mode,
        E
      ), Nu(o, y), o.return = m, o);
    }
    function s(m, o, y, E) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== y.containerInfo || o.stateNode.implementation !== y.implementation ? (o = zi(y, m.mode, E), o.return = m, o) : (o = e(o, y.children || []), o.return = m, o);
    }
    function T(m, o, y, E, N) {
      return o === null || o.tag !== 7 ? (o = la(
        y,
        m.mode,
        E,
        N
      ), o.return = m, o) : (o = e(o, y), o.return = m, o);
    }
    function b(m, o, y) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = bi(
          "" + o,
          m.mode,
          y
        ), o.return = m, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case jt:
            return y = Un(
              o.type,
              o.key,
              o.props,
              null,
              m.mode,
              y
            ), Nu(y, o), y.return = m, y;
          case bt:
            return o = zi(
              o,
              m.mode,
              y
            ), o.return = m, o;
          case el:
            return o = ia(o), b(m, o, y);
        }
        if (tl(o) || p(o))
          return o = la(
            o,
            m.mode,
            y,
            null
          ), o.return = m, o;
        if (typeof o.then == "function")
          return b(m, Xn(o), y);
        if (o.$$typeof === xl)
          return b(
            m,
            Yn(m, o),
            y
          );
        Qn(m, o);
      }
      return null;
    }
    function d(m, o, y, E) {
      var N = o !== null ? o.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return N !== null ? null : i(m, o, "" + y, E);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case jt:
            return y.key === N ? c(m, o, y, E) : null;
          case bt:
            return y.key === N ? s(m, o, y, E) : null;
          case el:
            return y = ia(y), d(m, o, y, E);
        }
        if (tl(y) || p(y))
          return N !== null ? null : T(m, o, y, E, null);
        if (typeof y.then == "function")
          return d(
            m,
            o,
            Xn(y),
            E
          );
        if (y.$$typeof === xl)
          return d(
            m,
            o,
            Yn(m, y),
            E
          );
        Qn(m, y);
      }
      return null;
    }
    function h(m, o, y, E, N) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return m = m.get(y) || null, i(o, m, "" + E, N);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case jt:
            return m = m.get(
              E.key === null ? y : E.key
            ) || null, c(o, m, E, N);
          case bt:
            return m = m.get(
              E.key === null ? y : E.key
            ) || null, s(o, m, E, N);
          case el:
            return E = ia(E), h(
              m,
              o,
              y,
              E,
              N
            );
        }
        if (tl(E) || p(E))
          return m = m.get(y) || null, T(o, m, E, N, null);
        if (typeof E.then == "function")
          return h(
            m,
            o,
            y,
            Xn(E),
            N
          );
        if (E.$$typeof === xl)
          return h(
            m,
            o,
            y,
            Yn(o, E),
            N
          );
        Qn(o, E);
      }
      return null;
    }
    function _(m, o, y, E) {
      for (var N = null, W = null, R = o, x = o = 0, Rl = null; R !== null && x < y.length; x++) {
        R.index > x ? (Rl = R, R = null) : Rl = R.sibling;
        var F = d(
          m,
          R,
          y[x],
          E
        );
        if (F === null) {
          R === null && (R = Rl);
          break;
        }
        l && R && F.alternate === null && t(m, R), o = n(F, o, x), W === null ? N = F : W.sibling = F, W = F, R = Rl;
      }
      if (x === y.length)
        return u(m, R), K && iu(m, x), N;
      if (R === null) {
        for (; x < y.length; x++)
          R = b(m, y[x], E), R !== null && (o = n(
            R,
            o,
            x
          ), W === null ? N = R : W.sibling = R, W = R);
        return K && iu(m, x), N;
      }
      for (R = a(R); x < y.length; x++)
        Rl = h(
          R,
          m,
          x,
          y[x],
          E
        ), Rl !== null && (l && (F = Rl.alternate, F !== null && R.delete(F.key === null ? x : F.key)), o = n(
          Rl,
          o,
          x
        ), W === null ? N = Rl : W.sibling = Rl, W = Rl);
      return l && R.forEach(function(Ku) {
        return t(m, Ku);
      }), K && iu(m, x), N;
    }
    function D(m, o, y, E) {
      if (y == null) throw Error(r(151));
      for (var N = null, W = null, R = o, x = o = 0, Rl = null, F = y.next(); R !== null && !F.done; x++, F = y.next()) {
        R.index > x ? (Rl = R, R = null) : Rl = R.sibling;
        var Ku = d(m, R, F.value, E);
        if (Ku === null) {
          R === null && (R = Rl);
          break;
        }
        l && R && Ku.alternate === null && t(m, R), o = n(Ku, o, x), W === null ? N = Ku : W.sibling = Ku, W = Ku, R = Rl;
      }
      if (F.done)
        return u(m, R), K && iu(m, x), N;
      if (R === null) {
        for (; !F.done; x++, F = y.next())
          F = b(m, F.value, E), F !== null && (o = n(F, o, x), W === null ? N = F : W.sibling = F, W = F);
        return K && iu(m, x), N;
      }
      for (R = a(R); !F.done; x++, F = y.next())
        F = h(R, m, x, F.value, E), F !== null && (l && (Rl = F.alternate, Rl !== null && R.delete(
          Rl.key === null ? x : Rl.key
        )), o = n(F, o, x), W === null ? N = F : W.sibling = F, W = F);
      return l && R.forEach(function(e1) {
        return t(m, e1);
      }), K && iu(m, x), N;
    }
    function Z(m, o, y, E) {
      if (typeof y == "object" && y !== null && y.type === zt && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case jt:
            l: {
              for (var N = y.key; o !== null; ) {
                if (o.key === N) {
                  if (N = y.type, N === zt) {
                    if (o.tag === 7) {
                      u(
                        m,
                        o.sibling
                      ), E = e(
                        o,
                        y.props.children
                      ), Nu(E, y), E.return = m, m = E;
                      break l;
                    }
                  } else if (o.elementType === N || typeof N == "object" && N !== null && N.$$typeof === el && ia(N) === o.type) {
                    u(
                      m,
                      o.sibling
                    ), E = e(o, y.props), Nu(E, y), E.return = m, m = E;
                    break l;
                  }
                  u(m, o);
                  break;
                } else t(m, o);
                o = o.sibling;
              }
              y.type === zt ? (E = la(
                y.props.children,
                m.mode,
                E,
                y.key
              ), Nu(E, y), E.return = m, m = E) : (E = Un(
                y.type,
                y.key,
                y.props,
                null,
                m.mode,
                E
              ), Nu(E, y), E.return = m, m = E);
            }
            return f(m);
          case bt:
            l: {
              for (N = y.key; o !== null; ) {
                if (o.key === N)
                  if (o.tag === 4 && o.stateNode.containerInfo === y.containerInfo && o.stateNode.implementation === y.implementation) {
                    u(
                      m,
                      o.sibling
                    ), E = e(o, y.children || []), E.return = m, m = E;
                    break l;
                  } else {
                    u(m, o);
                    break;
                  }
                else t(m, o);
                o = o.sibling;
              }
              E = zi(y, m.mode, E), E.return = m, m = E;
            }
            return f(m);
          case el:
            return y = ia(y), Z(
              m,
              o,
              y,
              E
            );
        }
        if (tl(y))
          return _(
            m,
            o,
            y,
            E
          );
        if (p(y)) {
          if (N = p(y), typeof N != "function") throw Error(r(150));
          return y = N.call(y), D(
            m,
            o,
            y,
            E
          );
        }
        if (typeof y.then == "function")
          return Z(
            m,
            o,
            Xn(y),
            E
          );
        if (y.$$typeof === xl)
          return Z(
            m,
            o,
            Yn(m, y),
            E
          );
        Qn(m, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, o !== null && o.tag === 6 ? (u(m, o.sibling), E = e(o, y), E.return = m, m = E) : (u(m, o), E = bi(y, m.mode, E), E.return = m, m = E), f(m)) : u(m, o);
    }
    return function(m, o, y, E) {
      try {
        Ue = 0;
        var N = Z(
          m,
          o,
          y,
          E
        );
        return Ba = null, N;
      } catch (R) {
        if (R === Ya || R === Gn) throw R;
        var W = ut(29, R, null, m.mode);
        return W.lanes = E, W.return = m, W;
      } finally {
      }
    };
  }
  var oa = $0(!0), W0 = $0(!1), Du = !1;
  function Hi(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function pi(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Mu(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Cu(l, t, u) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ul & 2) !== 0) {
      var e = a.pending;
      return e === null ? t.next = t : (t.next = e.next, e.next = t), a.pending = t, t = Cn(l), H0(l, null, u), t;
    }
    return Mn(l, a, t, u), Cn(l);
  }
  function Re(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Yo(l, u);
    }
  }
  function xi(l, t) {
    var u = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, u === a)) {
      var e = null, n = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var f = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          n === null ? e = n = f : n = n.next = f, u = u.next;
        } while (u !== null);
        n === null ? e = n = t : n = n.next = t;
      } else e = n = t;
      u = {
        baseState: a.baseState,
        firstBaseUpdate: e,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = u;
      return;
    }
    l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = t : l.next = t, u.lastBaseUpdate = t;
  }
  var qi = !1;
  function He() {
    if (qi) {
      var l = qa;
      if (l !== null) throw l;
    }
  }
  function pe(l, t, u, a) {
    qi = !1;
    var e = l.updateQueue;
    Du = !1;
    var n = e.firstBaseUpdate, f = e.lastBaseUpdate, i = e.shared.pending;
    if (i !== null) {
      e.shared.pending = null;
      var c = i, s = c.next;
      c.next = null, f === null ? n = s : f.next = s, f = c;
      var T = l.alternate;
      T !== null && (T = T.updateQueue, i = T.lastBaseUpdate, i !== f && (i === null ? T.firstBaseUpdate = s : i.next = s, T.lastBaseUpdate = c));
    }
    if (n !== null) {
      var b = e.baseState;
      f = 0, T = s = c = null, i = n;
      do {
        var d = i.lane & -536870913, h = d !== i.lane;
        if (h ? ($ & d) === d : (a & d) === d) {
          d !== 0 && d === na && (qi = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var _ = l, D = i;
            d = t;
            var Z = u;
            switch (D.tag) {
              case 1:
                if (_ = D.payload, typeof _ == "function") {
                  b = _.call(Z, b, d);
                  break l;
                }
                b = _;
                break l;
              case 3:
                _.flags = _.flags & -65537 | 128;
              case 0:
                if (_ = D.payload, d = typeof _ == "function" ? _.call(Z, b, d) : _, d == null) break l;
                b = L({}, b, d);
                break l;
              case 2:
                Du = !0;
            }
          }
          d = i.callback, d !== null && (l.flags |= 64, h && (l.flags |= 8192), h = e.callbacks, h === null ? e.callbacks = [d] : h.push(d));
        } else
          h = {
            lane: d,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, T === null ? (s = T = h, c = b) : T = T.next = h, f |= d;
        if (i = i.next, i === null) {
          if (i = e.shared.pending, i === null)
            break;
          h = i, i = h.next, h.next = null, e.lastBaseUpdate = h, e.shared.pending = null;
        }
      } while (!0);
      T === null && (c = b), e.baseState = c, e.firstBaseUpdate = s, e.lastBaseUpdate = T, n === null && (e.shared.lanes = 0), Yu |= f, l.lanes = f, l.memoizedState = b;
    }
  }
  function F0(l, t) {
    if (typeof l != "function")
      throw Error(r(191, l));
    l.call(t);
  }
  function k0(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        F0(u[l], t);
  }
  var Uu = Xt(null), Vn = Xt(0);
  function I0(l, t) {
    l = yu, hl(Vn, l), hl(Uu, t), yu = l | t.baseLanes;
  }
  function Yi() {
    hl(Vn, yu), hl(Uu, Uu.current);
  }
  function Bi() {
    yu = Vn.current, jl(Uu), jl(Vn);
  }
  var Vl = Xt(null), Wl = null;
  function Ru(l) {
    var t = l.alternate;
    hl(Zl, Zl.current & 1), hl(Vl, l), Wl === null && (t === null || Uu.current !== null || t.memoizedState !== null) && (Wl = l);
  }
  function Gi(l) {
    hl(Zl, Zl.current), hl(Vl, l), Wl === null && (Wl = l);
  }
  function P0(l) {
    l.tag === 22 ? (hl(Zl, Zl.current), hl(Vl, l), Wl === null && (Wl = l)) : Hu();
  }
  function Hu() {
    hl(Zl, Zl.current), hl(Vl, Vl.current);
  }
  function rt(l) {
    jl(Vl), Wl === l && (Wl = null), jl(Zl);
  }
  var Zl = Xt(0);
  function xe(l, t) {
    hl(Vl, Vl.current), hl(Zl, t);
  }
  function ji(l) {
    jl(Zl), jl(Vl), Wl === l && (Wl = null);
  }
  function Zn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var u = t.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || io(u) || co(u)))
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
  var vu = 0, V = null, sl = null, Cl = null, Ln = !1, Ga = !1, va = !1, Kn = 0, qe = 0, ja = null, Ay = 0;
  function _l() {
    throw Error(r(321));
  }
  function Xi(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!yt(l[u], t[u])) return !1;
    return !0;
  }
  function Qi(l, t, u, a, e, n) {
    return vu = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = l === null || l.memoizedState === null ? Yv : Bv, va = !1, n = u(a, e), va = !1, Ga && (n = tv(
      t,
      u,
      a,
      e
    )), lv(l), n;
  }
  function lv(l) {
    U.H = In;
    var t = sl !== null && sl.next !== null;
    if (vu = 0, Cl = sl = V = null, Ln = !1, qe = 0, ja = null, t) throw Error(r(300));
    l === null || Ul || (l = l.dependencies, l !== null && qn(l) && (Ul = !0));
  }
  function tv(l, t, u, a) {
    V = l;
    var e = 0;
    do {
      if (Ga && (ja = null), qe = 0, Ga = !1, 25 <= e) throw Error(r(301));
      if (e += 1, Cl = sl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = py, n = t(u, a);
    } while (Ga);
    return n;
  }
  function Ny() {
    var l = U.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Ye(t) : t, l = l.useState()[0], (sl !== null ? sl.memoizedState : null) !== l && (V.flags |= 1024), t;
  }
  function Vi() {
    var l = Kn !== 0;
    return Kn = 0, l;
  }
  function Zi(l, t, u) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u;
  }
  function Li(l) {
    if (Ln) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Ln = !1;
    }
    vu = 0, Cl = sl = V = null, Ga = !1, qe = Kn = 0, ja = null;
  }
  function Il() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Cl === null ? V.memoizedState = Cl = l : Cl = Cl.next = l, Cl;
  }
  function Al() {
    if (sl === null) {
      var l = V.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = sl.next;
    var t = Cl === null ? V.memoizedState : Cl.next;
    if (t !== null)
      Cl = t, sl = l;
    else {
      if (l === null)
        throw V.alternate === null ? Error(r(467)) : Error(r(310));
      sl = l, l = {
        memoizedState: sl.memoizedState,
        baseState: sl.baseState,
        baseQueue: sl.baseQueue,
        queue: sl.queue,
        next: null
      }, Cl === null ? V.memoizedState = Cl = l : Cl = Cl.next = l;
    }
    return Cl;
  }
  function Jn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ye(l) {
    var t = qe;
    return qe += 1, ja === null && (ja = []), l = K0(ja, l, t), t = V, (Cl === null ? t.memoizedState : Cl.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? Yv : Bv), l;
  }
  function wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Ye(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === xl) return Ql(l);
    }
    throw Error(r(438, String(l)));
  }
  function Ki(l) {
    var t = null, u = V.updateQueue;
    if (u !== null && (t = u.memoCache), t == null) {
      var a = V.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(e) {
          return e.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = Jn(), V.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), a = 0; a < l; a++)
        u[a] = wu;
    return t.index++, u;
  }
  function du(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function $n(l) {
    var t = Al();
    return Ji(t, sl, l);
  }
  function Ji(l, t, u) {
    var a = l.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = u;
    var e = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (e !== null) {
        var f = e.next;
        e.next = n.next, n.next = f;
      }
      t.baseQueue = e = n, a.pending = null;
    }
    if (n = l.baseState, e === null) l.memoizedState = n;
    else {
      t = e.next;
      var i = f = null, c = null, s = t, T = !1;
      do {
        var b = s.lane & -536870913;
        if (b !== s.lane ? ($ & b) === b : (vu & b) === b) {
          var d = s.revertLane;
          if (d === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: s.action,
              hasEagerState: s.hasEagerState,
              eagerState: s.eagerState,
              next: null
            }), b === na && (T = !0);
          else if ((vu & d) === d) {
            s = s.next, d === na && (T = !0);
            continue;
          } else
            b = {
              lane: 0,
              revertLane: s.revertLane,
              gesture: null,
              action: s.action,
              hasEagerState: s.hasEagerState,
              eagerState: s.eagerState,
              next: null
            }, c === null ? (i = c = b, f = n) : c = c.next = b, V.lanes |= d, Yu |= d;
          b = s.action, va && u(n, b), n = s.hasEagerState ? s.eagerState : u(n, b);
        } else
          d = {
            lane: b,
            revertLane: s.revertLane,
            gesture: s.gesture,
            action: s.action,
            hasEagerState: s.hasEagerState,
            eagerState: s.eagerState,
            next: null
          }, c === null ? (i = c = d, f = n) : c = c.next = d, V.lanes |= b, Yu |= b;
        s = s.next;
      } while (s !== null && s !== t);
      if (c === null ? f = n : c.next = i, !yt(n, l.memoizedState) && (Ul = !0, T && (u = qa, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = f, l.baseQueue = c, a.lastRenderedState = n;
    }
    return e === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function wi(l) {
    var t = Al(), u = t.queue;
    if (u === null) throw Error(r(311));
    u.lastRenderedReducer = l;
    var a = u.dispatch, e = u.pending, n = t.memoizedState;
    if (e !== null) {
      u.pending = null;
      var f = e = e.next;
      do
        n = l(n, f.action), f = f.next;
      while (f !== e);
      yt(n, t.memoizedState) || (Ul = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, a];
  }
  function uv(l, t, u) {
    var a = V, e = Al(), n = K;
    if (n) {
      if (u === void 0) throw Error(r(407));
      u = u();
    } else u = t();
    var f = !yt(
      (sl || e).memoizedState,
      u
    );
    if (f && (e.memoizedState = u, Ul = !0), e = e.queue, Fi(nv.bind(null, a, e, l), [
      l
    ]), l = e.getSnapshot !== t || f || Cl !== null && (Cl.memoizedState.tag & 1) !== 0, Xa(
      l ? 9 : 8,
      { destroy: void 0 },
      ev.bind(null, a, e, u, t),
      null
    ), l) {
      if (a.flags |= 2048, rl === null) throw Error(r(349));
      n || (vu & 127) !== 0 || av(a, t, u);
    }
    return u;
  }
  function av(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = V.updateQueue, t === null ? (t = Jn(), V.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function ev(l, t, u, a) {
    t.value = u, t.getSnapshot = a, fv(t) && iv(l);
  }
  function nv(l, t, u) {
    return u(function() {
      fv(t) && iv(l);
    });
  }
  function fv(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !yt(l, u);
    } catch {
      return !0;
    }
  }
  function iv(l) {
    var t = Pu(l, 2);
    t !== null && ft(t, l, 2);
  }
  function $i(l) {
    var t = Il();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), va) {
        Tu(!0);
        try {
          u();
        } finally {
          Tu(!1);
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
  function cv(l, t, u, a) {
    return l.baseState = u, Ji(
      l,
      sl,
      typeof a == "function" ? a : du
    );
  }
  function Dy(l, t, u, a, e) {
    if (kn(l)) throw Error(r(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: e,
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
      U.T !== null ? u(!0) : n.isTransition = !1, a(n), u = t.pending, u === null ? (n.next = t.pending = n, ov(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function ov(l, t) {
    var u = t.action, a = t.payload, e = l.state;
    if (t.isTransition) {
      var n = U.T, f = {};
      f.types = n !== null ? n.types : null, U.T = f;
      try {
        var i = u(e, a), c = U.S;
        c !== null && c(f, i), vv(l, t, i);
      } catch (s) {
        Wi(l, t, s);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), U.T = n;
      }
    } else
      try {
        n = u(e, a), vv(l, t, n);
      } catch (s) {
        Wi(l, t, s);
      }
  }
  function vv(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(a) {
        dv(l, t, a);
      },
      function(a) {
        return Wi(l, t, a);
      }
    ) : dv(l, t, u);
  }
  function dv(l, t, u) {
    t.status = "fulfilled", t.value = u, mv(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, ov(l, u)));
  }
  function Wi(l, t, u) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = u, mv(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function mv(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function sv(l, t) {
    return t;
  }
  function yv(l, t) {
    if (K) {
      var u = rl.formState;
      if (u !== null) {
        l: {
          var a = V;
          if (K) {
            if (gl) {
              t: {
                for (var e = gl, n = Mt; e.nodeType !== 8; ) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (e = Ut(
                    e.nextSibling
                  ), e === null) {
                    e = null;
                    break t;
                  }
                }
                n = e.data, e = n === "F!" || n === "F" ? e : null;
              }
              if (e) {
                gl = Ut(
                  e.nextSibling
                ), a = e.data === "F!";
                break l;
              }
            }
            Ou(a);
          }
          a = !1;
        }
        a && (t = u[0]);
      }
    }
    return u = Il(), u.memoizedState = u.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: sv,
      lastRenderedState: t
    }, u.queue = a, u = pv.bind(
      null,
      V,
      a
    ), a.dispatch = u, a = $i(!1), n = tc.bind(
      null,
      V,
      !1,
      a.queue
    ), a = Il(), e = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = e, u = Dy.bind(
      null,
      V,
      e,
      n,
      u
    ), e.dispatch = u, a.memoizedState = l, [t, u, !1];
  }
  function rv(l) {
    var t = Al();
    return hv(t, sl, l);
  }
  function hv(l, t, u) {
    if (t = Ji(
      l,
      t,
      sv
    )[0], l = $n(du)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Ye(t);
      } catch (f) {
        throw f === Ya ? Gn : f;
      }
    else a = t;
    t = Al();
    var e = t.queue, n = e.dispatch;
    return u !== t.memoizedState && (V.flags |= 2048, Xa(
      9,
      { destroy: void 0 },
      My.bind(null, e, u),
      null
    )), [a, n, l];
  }
  function My(l, t) {
    l.action = t;
  }
  function gv(l) {
    var t = Al(), u = sl;
    if (u !== null)
      return hv(t, u, l);
    Al(), t = t.memoizedState, u = Al();
    var a = u.queue.dispatch;
    return u.memoizedState = l, [t, a, !1];
  }
  function Xa(l, t, u, a) {
    return l = { tag: l, create: u, deps: a, inst: t, next: null }, t = V.updateQueue, t === null && (t = Jn(), V.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (a = u.next, u.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Sv() {
    return Al().memoizedState;
  }
  function Wn(l, t, u, a) {
    var e = Il();
    V.flags |= l, e.memoizedState = Xa(
      1 | t,
      { destroy: void 0 },
      u,
      a === void 0 ? null : a
    );
  }
  function Fn(l, t, u, a) {
    var e = Al();
    a = a === void 0 ? null : a;
    var n = e.memoizedState.inst;
    sl !== null && a !== null && Xi(a, sl.memoizedState.deps) ? e.memoizedState = Xa(t, n, u, a) : (V.flags |= l, e.memoizedState = Xa(
      1 | t,
      n,
      u,
      a
    ));
  }
  function Tv(l, t) {
    Wn(8390656, 8, l, t);
  }
  function Fi(l, t) {
    Fn(2048, 8, l, t);
  }
  function Cy(l) {
    V.flags |= 4;
    var t = V.updateQueue;
    if (t === null)
      t = Jn(), V.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function Ev(l) {
    var t = Al().memoizedState;
    return Cy({ ref: t, nextImpl: l }), function() {
      if ((ul & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function bv(l, t) {
    return Fn(4, 2, l, t);
  }
  function zv(l, t) {
    return Fn(4, 4, l, t);
  }
  function _v(l, t) {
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
  function Ov(l, t, u) {
    u = u != null ? u.concat([l]) : null, Fn(4, 4, _v.bind(null, t, l), u);
  }
  function ki() {
  }
  function Av(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    return t !== null && Xi(t, a[1]) ? a[0] : (u.memoizedState = [l, t], l);
  }
  function Nv(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    if (t !== null && Xi(t, a[1]))
      return a[0];
    if (a = l(), va) {
      Tu(!0);
      try {
        l();
      } finally {
        Tu(!1);
      }
    }
    return u.memoizedState = [a, t], a;
  }
  function Ii(l, t, u) {
    return u === void 0 || (vu & 1073741824) !== 0 && ($ & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = Yd(), V.lanes |= l, Yu |= l, u);
  }
  function Dv(l, t, u, a) {
    return yt(u, t) ? u : Uu.current !== null ? (l = Ii(l, u, a), yt(l, t) || (Ul = !0), l) : (vu & 106) === 0 || (vu & 1073741824) !== 0 && ($ & 261930) === 0 ? (Ul = !0, l.memoizedState = u) : (l = Yd(), V.lanes |= l, Yu |= l, t);
  }
  function Mv(l, t, u, a, e) {
    var n = G.p;
    G.p = n !== 0 && 8 > n ? n : 8;
    var f = U.T, i = {};
    i.types = f !== null ? f.types : null, U.T = i, tc(l, !1, t, u);
    try {
      var c = e(), s = U.S;
      if (s !== null && s(i, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var T = Oy(
          c,
          a
        );
        Be(
          l,
          t,
          T,
          Tt(l)
        );
      } else
        Be(
          l,
          t,
          a,
          Tt(l)
        );
    } catch (b) {
      Be(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: b },
        Tt()
      );
    } finally {
      G.p = n, f !== null && i.types !== null && (f.types = i.types), U.T = f;
    }
  }
  function Uy() {
  }
  function Pi(l, t, u, a) {
    if (l.tag !== 5) throw Error(r(476));
    var e = Cv(l).queue;
    Mv(
      l,
      e,
      t,
      lu,
      u === null ? Uy : function() {
        return Uv(l), u(a);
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
  function Uv(l) {
    var t = Cv(l);
    t.next === null && (t = l.alternate.memoizedState), Be(
      l,
      t.next.queue,
      {},
      Tt()
    );
  }
  function lc() {
    return Ql(ne);
  }
  function Rv() {
    return Al().memoizedState;
  }
  function Hv() {
    return Al().memoizedState;
  }
  function Ry(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = Tt();
          l = Mu(u);
          var a = Cu(t, l, u);
          a !== null && (ft(a, t, u), Re(a, t, u)), t = { cache: Mi() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Hy(l, t, u) {
    var a = Tt();
    u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kn(l) ? xv(t, u) : (u = Ti(l, t, u, a), u !== null && (ft(u, l, a), qv(u, t, a)));
  }
  function pv(l, t, u) {
    var a = Tt();
    Be(l, t, u, a);
  }
  function Be(l, t, u, a) {
    var e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (kn(l)) xv(t, e);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, i = n(f, u);
          if (e.hasEagerState = !0, e.eagerState = i, yt(i, f))
            return Mn(l, t, e, 0), rl === null && Dn(), !1;
        } catch {
        } finally {
        }
      if (u = Ti(l, t, e, a), u !== null)
        return ft(u, l, a), qv(u, t, a), !0;
    }
    return !1;
  }
  function tc(l, t, u, a) {
    if (a = {
      lane: 2,
      revertLane: Kc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kn(l)) {
      if (t) throw Error(r(479));
    } else
      t = Ti(
        l,
        u,
        a,
        2
      ), t !== null && ft(t, l, 2);
  }
  function kn(l) {
    var t = l.alternate;
    return l === V || t !== null && t === V;
  }
  function xv(l, t) {
    Ga = Ln = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function qv(l, t, u) {
    if ((u & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Yo(l, u);
    }
  }
  var In = {
    readContext: Ql,
    use: wn,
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
    use: wn,
    useCallback: function(l, t) {
      return Il().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Ql,
    useEffect: Tv,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, Wn(
        4194308,
        4,
        _v.bind(null, t, l),
        u
      );
    },
    useLayoutEffect: function(l, t) {
      return Wn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Wn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var u = Il();
      t = t === void 0 ? null : t;
      var a = l();
      if (va) {
        Tu(!0);
        try {
          l();
        } finally {
          Tu(!1);
        }
      }
      return u.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, u) {
      var a = Il();
      if (u !== void 0) {
        var e = u(t);
        if (va) {
          Tu(!0);
          try {
            u(t);
          } finally {
            Tu(!1);
          }
        }
      } else e = t;
      return a.memoizedState = a.baseState = e, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: e
      }, a.queue = l, l = l.dispatch = Hy.bind(
        null,
        V,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = Il();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = $i(l);
      var t = l.queue, u = pv.bind(null, V, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: ki,
    useDeferredValue: function(l, t) {
      var u = Il();
      return Ii(u, l, t);
    },
    useTransition: function() {
      var l = $i(!1);
      return l = Mv.bind(
        null,
        V,
        l.queue,
        !0,
        !1
      ), Il().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, u) {
      var a = V, e = Il();
      if (K) {
        if (u === void 0)
          throw Error(r(407));
        u = u();
      } else {
        if (u = t(), rl === null)
          throw Error(r(349));
        ($ & 127) !== 0 || av(a, t, u);
      }
      e.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return e.queue = n, Tv(nv.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Xa(
        9,
        { destroy: void 0 },
        ev.bind(
          null,
          a,
          n,
          u,
          t
        ),
        null
      ), u;
    },
    useId: function() {
      var l = Il(), t = rl.identifierPrefix;
      if (K) {
        var u = Lt, a = Zt;
        u = (a & ~(1 << 32 - mt(a) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = Kn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = Ay++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: lc,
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
      return t.queue = u, t = tc.bind(
        null,
        V,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: Ki,
    useCacheRefresh: function() {
      return Il().memoizedState = Ry.bind(
        null,
        V
      );
    },
    useEffectEvent: function(l) {
      var t = Il(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((ul & 2) !== 0)
          throw Error(r(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Bv = {
    readContext: Ql,
    use: wn,
    useCallback: Av,
    useContext: Ql,
    useEffect: Fi,
    useImperativeHandle: Ov,
    useInsertionEffect: bv,
    useLayoutEffect: zv,
    useMemo: Nv,
    useReducer: $n,
    useRef: Sv,
    useState: function() {
      return $n(du);
    },
    useDebugValue: ki,
    useDeferredValue: function(l, t) {
      var u = Al();
      return Dv(
        u,
        sl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $n(du)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Ye(l),
        t
      ];
    },
    useSyncExternalStore: uv,
    useId: Rv,
    useHostTransitionStatus: lc,
    useFormState: rv,
    useActionState: rv,
    useOptimistic: function(l, t) {
      var u = Al();
      return cv(u, sl, l, t);
    },
    useMemoCache: Ki,
    useCacheRefresh: Hv,
    useEffectEvent: Ev
  }, py = {
    readContext: Ql,
    use: wn,
    useCallback: Av,
    useContext: Ql,
    useEffect: Fi,
    useImperativeHandle: Ov,
    useInsertionEffect: bv,
    useLayoutEffect: zv,
    useMemo: Nv,
    useReducer: wi,
    useRef: Sv,
    useState: function() {
      return wi(du);
    },
    useDebugValue: ki,
    useDeferredValue: function(l, t) {
      var u = Al();
      return sl === null ? Ii(u, l, t) : Dv(
        u,
        sl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = wi(du)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Ye(l),
        t
      ];
    },
    useSyncExternalStore: uv,
    useId: Rv,
    useHostTransitionStatus: lc,
    useFormState: gv,
    useActionState: gv,
    useOptimistic: function(l, t) {
      var u = Al();
      return sl !== null ? cv(u, sl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: Ki,
    useCacheRefresh: Hv,
    useEffectEvent: Ev
  };
  function uc(l, t, u, a) {
    t = l.memoizedState, u = u(a, t), u = u == null ? t : L({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var ac = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var a = Tt(), e = Mu(a);
      e.payload = t, u != null && (e.callback = u), t = Cu(l, e, a), t !== null && (ft(t, l, a), Re(t, l, a));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var a = Tt(), e = Mu(a);
      e.tag = 1, e.payload = t, u != null && (e.callback = u), t = Cu(l, e, a), t !== null && (ft(t, l, a), Re(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = Tt(), a = Mu(u);
      a.tag = 2, t != null && (a.callback = t), t = Cu(l, a, u), t !== null && (ft(t, l, u), Re(t, l, u));
    }
  };
  function Gv(l, t, u, a, e, n, f) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, f) : t.prototype && t.prototype.isPureReactComponent ? !_e(u, a) || !_e(e, n) : !0;
  }
  function jv(l, t, u, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, a), t.state !== l && ac.enqueueReplaceState(t, t.state, null);
  }
  function da(l, t) {
    var u = t;
    if ("ref" in t) {
      u = {};
      for (var a in t)
        a !== "ref" && (u[a] = t[a]);
    }
    if (l = l.defaultProps) {
      u === t && (u = L({}, u));
      for (var e in l)
        u[e] === void 0 && (u[e] = l[e]);
    }
    return u;
  }
  function Xv(l) {
    Nn(l);
  }
  function Qv(l) {
    console.error(l);
  }
  function Vv(l) {
    Nn(l);
  }
  function Pn(l, t) {
    try {
      var u = l.onUncaughtError;
      u(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Zv(l, t, u) {
    try {
      var a = l.onCaughtError;
      a(u.value, {
        componentStack: u.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function ec(l, t, u) {
    return u = Mu(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      Pn(l, t);
    }, u;
  }
  function Lv(l) {
    return l = Mu(l), l.tag = 3, l;
  }
  function Kv(l, t, u, a) {
    var e = u.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = a.value;
      l.payload = function() {
        return e(n);
      }, l.callback = function() {
        Zv(t, u, a);
      };
    }
    var f = u.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (l.callback = function() {
      Zv(t, u, a), typeof e != "function" && (Bu === null ? Bu = /* @__PURE__ */ new Set([this]) : Bu.add(this));
      var i = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function xy(l, t, u, a, e) {
    if (u.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = u.alternate, t !== null && aa(
        t,
        u,
        e,
        !0
      ), u = Vl.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return Wl === null ? bf() : u.alternate === null && Ol === 0 && (Ol = 3), u.flags &= -257, u.flags |= 65536, u.lanes = e, a === jn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Vc(l, a, e)), !1;
          case 22:
            return u.flags |= 65536, a === jn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : u.add(a)), Vc(l, a, e)), !1;
        }
        throw Error(r(435, u.tag));
      }
      return Vc(l, a, e), bf(), !1;
    }
    if (K)
      return t = Vl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, a !== Oi && (l = Error(r(422), { cause: a }), Ne(At(l, u)))) : (a !== Oi && (t = Error(r(423), {
        cause: a
      }), Ne(
        At(t, u)
      )), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, a = At(a, u), e = ec(
        l.stateNode,
        a,
        e
      ), xi(l, e), Ol !== 4 && (Ol = 2)), !1;
    var n = Error(r(520), { cause: a });
    if (n = At(n, u), Ke === null ? Ke = [n] : Ke.push(n), Ol !== 4 && (Ol = 2), t === null) return !0;
    a = At(a, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = e & -e, u.lanes |= l, l = ec(u.stateNode, a, l), xi(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Bu === null || !Bu.has(n))))
            return u.flags |= 65536, e &= -e, u.lanes |= e, e = Lv(e), Kv(
              e,
              l,
              u,
              a
            ), xi(u, e), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var nc = Error(r(461)), Ul = !1;
  function pl(l, t, u, a) {
    t.child = l === null ? W0(t, null, u, a) : oa(
      t,
      l.child,
      u,
      a
    );
  }
  function Jv(l, t, u, a, e) {
    u = u.render;
    var n = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var i in a)
        i !== "ref" && (f[i] = a[i]);
    } else f = a;
    return ea(t), a = Qi(
      l,
      t,
      u,
      f,
      n,
      e
    ), i = Vi(), l !== null && !Ul ? (Zi(l, t, e), mu(l, t, e)) : (K && i && Hn(t), t.flags |= 1, pl(l, t, a, e), t.child);
  }
  function wv(l, t, u, a, e) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !Ei(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, $v(
        l,
        t,
        n,
        a,
        e
      )) : (l = Un(
        u.type,
        null,
        a,
        t,
        t.mode,
        e
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !sc(l, e)) {
      var f = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : _e, u(f, a) && l.ref === t.ref)
        return mu(l, t, e);
    }
    return t.flags |= 1, l = fu(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function $v(l, t, u, a, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (_e(n, a) && l.ref === t.ref)
        if (Ul = !1, t.pendingProps = a = n, sc(l, e))
          (l.flags & 131072) !== 0 && (Ul = !0);
        else
          return t.lanes = l.lanes, mu(l, t, e);
    }
    return fc(
      l,
      t,
      u,
      a,
      e
    );
  }
  function Wv(l, t, u, a) {
    var e = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | u : u, l !== null) {
          for (a = t.child = l.child, e = 0; a !== null; )
            e = e | a.lanes | a.childLanes, a = a.sibling;
          a = e & ~n;
        } else a = 0, t.child = null;
        return Fv(
          l,
          t,
          n,
          u,
          a
        );
      }
      if ((u & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Bn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? I0(t, n) : Yi(), P0(t);
      else
        return a = t.lanes = 536870912, Fv(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          a
        );
    } else
      n !== null ? (Bn(t, n.cachePool), I0(t, n), Hu(), t.memoizedState = null) : (l !== null && Bn(t, null), Yi(), Hu());
    return pl(l, t, e, u), t.child;
  }
  function Ge(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Fv(l, t, u, a, e) {
    var n = Ui();
    return n = n === null ? null : { parent: Ml._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Bn(t, null), Yi(), P0(t), l !== null && aa(l, t, a, !0), t.childLanes = e, null;
  }
  function lf(l, t) {
    return t = tf(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function kv(l, t, u) {
    return oa(t, l.child, null, u), l = lf(t, t.pendingProps), l.flags |= 2, rt(t), t.memoizedState = null, l;
  }
  function qy(l, t, u) {
    var a = t.pendingProps, e = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (K) {
        if (a.mode === "hidden")
          return l = lf(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Ge(null, l);
        if (Gi(t), (l = gl) ? (l = _m(
          l,
          Mt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: zu !== null ? { id: Zt, overflow: Lt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = x0(l), u.return = t, t.child = u, Yl = t, gl = null)) : l = null, l === null) throw Ou(t);
        return t.lanes = 536870912, null;
      }
      return lf(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (Gi(t), e)
        if (t.flags & 256)
          t.flags &= -257, t = kv(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (Ul || aa(l, t, u, !1), e = (u & l.childLanes) !== 0, Ul || e) {
        if (Uu.current === null) {
          if (a = rl, a !== null && (f = Bo(a, u), f !== 0 && f !== n.retryLane))
            throw n.retryLane = f, Pu(l, f), ft(a, l, f), nc;
          bf();
        }
        t = kv(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, gl = Ut(f.nextSibling), Yl = t, K = !0, _u = null, Mt = !1, l !== null && B0(t, l), t = lf(t, a), t.flags |= 134221824;
      return t;
    }
    return l = fu(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Qa(l, t) {
    var u = t.ref;
    if (u === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(r(284));
      (l === null || l.ref !== u) && (t.flags |= 4194816);
    }
  }
  function fc(l, t, u, a, e) {
    return ea(t), u = Qi(
      l,
      t,
      u,
      a,
      void 0,
      e
    ), a = Vi(), l !== null && !Ul ? (Zi(l, t, e), mu(l, t, e)) : (K && a && Hn(t), t.flags |= 1, pl(l, t, u, e), t.child);
  }
  function Iv(l, t, u, a, e, n) {
    return ea(t), t.updateQueue = null, u = tv(
      t,
      a,
      u,
      e
    ), lv(l), a = Vi(), l !== null && !Ul ? (Zi(l, t, n), mu(l, t, n)) : (K && a && Hn(t), t.flags |= 1, pl(l, t, u, n), t.child);
  }
  function Pv(l, t, u, a, e) {
    if (ea(t), t.stateNode === null) {
      var n = Ra, f = u.contextType;
      typeof f == "object" && f !== null && (n = Ql(f)), n = new u(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ac, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Hi(t), f = u.contextType, n.context = typeof f == "object" && f !== null ? Ql(f) : Ra, n.state = t.memoizedState, f = u.getDerivedStateFromProps, typeof f == "function" && (uc(
        t,
        u,
        f,
        a
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && ac.enqueueReplaceState(n, n.state, null), pe(t, a, n, e), He(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, c = da(u, i);
      n.props = c;
      var s = n.context, T = u.contextType;
      f = Ra, typeof T == "object" && T !== null && (f = Ql(T));
      var b = u.getDerivedStateFromProps;
      T = typeof b == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, T || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || s !== f) && jv(
        t,
        n,
        a,
        f
      ), Du = !1;
      var d = t.memoizedState;
      n.state = d, pe(t, a, n, e), He(), s = t.memoizedState, i || d !== s || Du ? (typeof b == "function" && (uc(
        t,
        u,
        b,
        a
      ), s = t.memoizedState), (c = Du || Gv(
        t,
        u,
        c,
        a,
        d,
        s,
        f
      )) ? (T || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = s), n.props = a, n.state = s, n.context = f, a = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, pi(l, t), f = t.memoizedProps, T = da(u, f), n.props = T, b = t.pendingProps, d = n.context, s = u.contextType, c = Ra, typeof s == "object" && s !== null && (c = Ql(s)), i = u.getDerivedStateFromProps, (s = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== b || d !== c) && jv(
        t,
        n,
        a,
        c
      ), Du = !1, d = t.memoizedState, n.state = d, pe(t, a, n, e), He();
      var h = t.memoizedState;
      f !== b || d !== h || Du || l !== null && l.dependencies !== null && qn(l.dependencies) ? (typeof i == "function" && (uc(
        t,
        u,
        i,
        a
      ), h = t.memoizedState), (T = Du || Gv(
        t,
        u,
        T,
        a,
        d,
        h,
        c
      ) || l !== null && l.dependencies !== null && qn(l.dependencies)) ? (s || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, h, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        h,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = c, a = T) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Qa(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, u = a && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = oa(
      t,
      l.child,
      null,
      e
    ), t.child = oa(
      t,
      null,
      u,
      e
    )) : pl(l, t, u, e), t.memoizedState = n.state, l = t.child) : l = mu(
      l,
      t,
      e
    ), l;
  }
  function ld(l, t, u, a) {
    return ta(), t.flags |= 256, pl(l, t, u, a), t.child;
  }
  var ic = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function cc(l) {
    return { baseLanes: l, cachePool: Z0() };
  }
  function oc(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= St), l;
  }
  function td(l, t, u) {
    var a = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (Zl.current & 2) !== 0), f && (e = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (K) {
        if (e ? Ru(t) : Hu(), (l = gl) ? (l = _m(
          l,
          Mt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: zu !== null ? { id: Zt, overflow: Lt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = x0(l), u.return = t, t.child = u, Yl = t, gl = null)) : l = null, l === null) throw Ou(t);
        return co(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, e ? (Hu(), e = t.mode, n = tf(
        { mode: "hidden", children: n },
        e
      ), a = la(
        a,
        e,
        u,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = cc(u), a.childLanes = oc(
        l,
        f,
        u
      ), t.memoizedState = ic, Ge(null, a)) : (Ru(t), vc(t, n));
    }
    var i = l.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if (c !== null)
        return Yy(
          l,
          t,
          n,
          f,
          a,
          c,
          i,
          u
        );
    }
    return e ? (Hu(), e = a.fallback, n = t.mode, i = l.child, c = i.sibling, a = fu(i, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = i.subtreeFlags & 1206910976, c !== null ? e = fu(c, e) : (e = la(
      e,
      n,
      u,
      null
    ), e.flags |= 2), e.return = t, a.return = t, a.sibling = e, t.child = a, Ge(null, a), a = t.child, e = l.child.memoizedState, e === null ? e = cc(u) : (n = e.cachePool, n !== null ? (i = Ml._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = Z0(), e = {
      baseLanes: e.baseLanes | u,
      cachePool: n
    }), a.memoizedState = e, a.childLanes = oc(
      l,
      f,
      u
    ), t.memoizedState = ic, Ge(l.child, a)) : (Ru(t), u = l.child, l = u.sibling, u = fu(u, {
      mode: "visible",
      children: a.children
    }), u.return = t, u.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function vc(l, t) {
    return t = tf(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function tf(l, t) {
    return l = ut(22, l, null, t), l.lanes = 0, l;
  }
  function uf(l, t, u) {
    return oa(t, l.child, null, u), l = vc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Yy(l, t, u, a, e, n, f, i) {
    if (u)
      return t.flags & 256 ? (Ru(t), t.flags &= -257, uf(
        l,
        t,
        i
      )) : t.memoizedState !== null ? (Hu(), t.child = l.child, t.flags |= 128, null) : (Hu(), n = e.fallback, f = t.mode, e = tf(
        { mode: "visible", children: e.children },
        f
      ), n = la(
        n,
        f,
        i,
        null
      ), n.flags |= 2, e.return = t, n.return = t, e.sibling = n, t.child = e, oa(t, l.child, null, i), e = t.child, e.memoizedState = cc(i), e.childLanes = oc(
        l,
        a,
        i
      ), t.memoizedState = ic, Ge(null, e));
    if (Ru(t), co(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var c = a.dgst;
      return a = c, a !== "" && (e = Error(r(419)), e.stack = "", e.digest = a, Ne({ value: e, source: null, stack: null })), uf(
        l,
        t,
        i
      );
    }
    if (Ul || aa(l, t, i, !1), a = (i & l.childLanes) !== 0, Ul || a) {
      if (Uu.current !== null)
        return uf(
          l,
          t,
          i
        );
      if (a = rl, a !== null && (e = Bo(
        a,
        i
      ), e !== 0 && e !== f.retryLane))
        throw f.retryLane = e, Pu(l, e), ft(a, l, e), nc;
      return io(n) || bf(), uf(
        l,
        t,
        i
      );
    }
    return io(n) ? (t.flags |= 192, t.child = l.child, null) : (l = f.treeContext, gl = Ut(n.nextSibling), Yl = t, K = !0, _u = null, Mt = !1, l !== null && B0(t, l), t = vc(
      t,
      e.children
    ), t.flags |= 134221824, t);
  }
  function ud(l, t, u) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), xn(l.return, t, u);
  }
  function ad(l) {
    for (var t = null; l !== null; ) {
      var u = l.alternate;
      u !== null && Zn(u) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function af(l, t, u, a, e, n) {
    var f = l.memoizedState;
    f === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: u,
      tailMode: e,
      treeForkCount: n
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = u, f.tailMode = e, f.treeForkCount = n);
  }
  function dc(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function mc(l, t, u) {
    var a = t.pendingProps, e = a.revealOrder, n = a.tail;
    a = a.children;
    var f = Zl.current;
    if (t.flags & 128)
      return xe(t, f), null;
    var i = (f & 2) !== 0;
    if (i ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, xe(t, f), e === "backwards" && l !== null ? (dc(l), pl(l, t, a, u), dc(l)) : pl(l, t, a, u), a = K ? Ae : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && ud(l, u, t);
        else if (l.tag === 19)
          ud(l, u, t);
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
    switch (e) {
      case "backwards":
        u = ad(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null, dc(t)), af(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (u = null, e = t.child, t.child = null; e !== null; ) {
          if (l = e.alternate, l !== null && Zn(l) === null) {
            t.child = e;
            break;
          }
          l = e.sibling, e.sibling = u, u = e, e = l;
        }
        af(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "together":
        af(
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
        u = ad(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null), af(
          t,
          !1,
          e,
          u,
          n,
          a
        );
    }
    return t.child;
  }
  function ed(l, t, u) {
    var a = t.pendingProps;
    return Au(t, t.type, a.value), pl(l, t, a.children, u), t.child;
  }
  function mu(l, t, u) {
    if (l !== null && (t.dependencies = l.dependencies), Yu |= t.lanes, (u & t.childLanes) === 0)
      if (l !== null) {
        if (aa(
          l,
          t,
          u,
          !1
        ), (u & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (l = t.child, u = fu(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null; )
        l = l.sibling, u = u.sibling = fu(l, l.pendingProps), u.return = t;
      u.sibling = null;
    }
    return t.child;
  }
  function sc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && qn(l)));
  }
  function By(l, t, u) {
    switch (t.tag) {
      case 3:
        cn(t, t.stateNode.containerInfo), Au(t, Ml, l.memoizedState.cache), ta();
        break;
      case 27:
      case 5:
        Xf(t);
        break;
      case 4:
        cn(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Gi(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ru(t), t.flags |= 128, null;
          a = aa(
            l,
            t,
            u,
            !1
          );
          var e = t.child.childLanes;
          return a || (u & e) !== 0 ? td(l, t, u) : (Ru(t), l = mu(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        Ru(t);
        break;
      case 19:
        if (t.flags & 128)
          return mc(
            l,
            t,
            u
          );
        if (e = (l.flags & 128) !== 0, a = (u & t.childLanes) !== 0, a || (aa(
          l,
          t,
          u,
          !1
        ), a = (u & t.childLanes) !== 0), e) {
          if (a)
            return mc(
              l,
              t,
              u
            );
          t.flags |= 128;
        }
        if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), xe(t, Zl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Wv(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Au(t, Ml, l.memoizedState.cache);
    }
    return mu(l, t, u);
  }
  function nd(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ul = !0;
      else {
        if (!sc(l, u) && (t.flags & 128) === 0)
          return Ul = !1, By(
            l,
            t,
            u
          );
        Ul = (l.flags & 131072) !== 0;
      }
    else
      Ul = !1, K && (t.flags & 1048576) !== 0 && Y0(t, Ae, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = ia(t.elementType), t.type = l, typeof l == "function")
            Ei(l) ? (a = da(l, a), t.tag = 1, t = Pv(
              null,
              t,
              l,
              a,
              u
            )) : (t.tag = 0, t = fc(
              null,
              t,
              l,
              a,
              u
            ));
          else {
            if (l != null) {
              var e = l.$$typeof;
              if (e === O) {
                t.tag = 11, t = Jv(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === yl) {
                t.tag = 14, t = wv(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === xl) {
                t.tag = 10, t.type = l, t = ed(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = I(l) || l, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return fc(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 1:
        return a = t.type, e = da(
          a,
          t.pendingProps
        ), Pv(
          l,
          t,
          a,
          e,
          u
        );
      case 3:
        l: {
          if (cn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(r(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          e = n.element, pi(l, t), pe(t, a, null, u);
          var f = t.memoizedState;
          if (a = f.cache, Au(t, Ml, a), a !== n.cache && Di(
            t,
            [Ml],
            u,
            !0
          ), He(), a = f.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ld(
                l,
                t,
                a,
                u
              );
              break l;
            } else if (a !== e) {
              e = At(
                Error(r(424)),
                t
              ), Ne(e), t = ld(
                l,
                t,
                a,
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
              for (gl = Ut(l.firstChild), Yl = t, K = !0, _u = null, Mt = !0, u = W0(
                t,
                null,
                a,
                u
              ), t.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
            }
          else {
            if (ta(), a === e) {
              t = mu(
                l,
                t,
                u
              );
              break l;
            }
            pl(l, t, a, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Qa(l, t), l === null ? (u = Um(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : K || (t.stateNode = om(
          t.type,
          t.pendingProps,
          gu.current,
          t
        )) : t.memoizedState = Um(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Xf(t), l === null && K && (a = t.stateNode = Nm(
          t.type,
          t.pendingProps,
          gu.current
        ), Yl = t, Mt = !0, e = gl, Xu(t.type) ? (oo = e, gl = Ut(a.firstChild)) : gl = e), pl(
          l,
          t,
          t.pendingProps.children,
          u
        ), Qa(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && K && ((e = a = gl) && (a = Rr(
          a,
          t.type,
          t.pendingProps,
          Mt
        ), a !== null ? (t.stateNode = a, Yl = t, gl = Ut(a.firstChild), Mt = !1, e = !0) : e = !1), e || Ou(t)), Xf(t), e = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, a = n.children, lo(e, n) ? a = null : f !== null && lo(e, f) && (t.flags |= 32), t.memoizedState !== null && (e = Qi(
          l,
          t,
          Ny,
          null,
          null,
          u
        ), ne._currentValue = e), Qa(l, t), pl(l, t, a, u), t.child;
      case 6:
        return l === null && K && ((l = u = gl) && (u = Hr(
          u,
          t.pendingProps,
          Mt
        ), u !== null ? (t.stateNode = u, Yl = t, gl = null, l = !0) : l = !1), l || Ou(t)), null;
      case 13:
        return td(l, t, u);
      case 4:
        return cn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = oa(
          t,
          null,
          a,
          u
        ) : pl(l, t, a, u), t.child;
      case 11:
        return Jv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return a = t.pendingProps, Qa(l, t), pl(l, t, a, u), t.child;
      case 8:
        return pl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return pl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return ed(l, t, u);
      case 9:
        return e = t.type._context, a = t.pendingProps.children, ea(t), e = Ql(e), a = a(e), t.flags |= 1, pl(l, t, a, u), t.child;
      case 14:
        return wv(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return $v(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return mc(l, t, u);
      case 31:
        return qy(l, t, u);
      case 22:
        return Wv(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return ea(t), a = Ql(Ml), l === null ? (e = Ui(), e === null && (e = rl, n = Mi(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= u), e = n), t.memoizedState = { parent: a, cache: e }, Hi(t), Au(t, Ml, e)) : ((l.lanes & u) !== 0 && (pi(l, t), pe(t, null, null, u), He()), e = l.memoizedState, n = t.memoizedState, e.parent !== a ? (e = { parent: a, cache: a }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), Au(t, Ml, a)) : (a = n.cache, Au(t, Ml, a), a !== e.cache && Di(
          t,
          [Ml],
          u,
          !0
        ))), pl(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : K && Hn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Qa(l, t), pl(l, t, a.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function su(l) {
    l.flags |= 4;
  }
  function yc(l, t, u, a, e) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? xm(t, a) : xm(t, a) && (a.src !== u.src || a.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (e & 335544128) === e)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Xd()) l.flags |= 8192;
        else
          throw ca = jn, Ri;
    } else l.flags &= -16777217;
  }
  function fd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !qm(t))
      if (Xd()) l.flags |= 8192;
      else
        throw ca = jn, Ri;
  }
  function ef(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? xo() : 536870912, l.lanes |= t, Ja |= t);
  }
  function je(l, t) {
    if (!K)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var u = l.tail, a = null; u !== null; )
            u.alternate !== null && (a = u), u = u.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, u = null; t !== null; )
            t.alternate !== null && (u = t), t = t.sibling;
          u === null ? l.tail = null : u.sibling = null;
      }
  }
  function Sl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, u = 0, a = 0;
    if (t)
      for (var e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags & 1206910976, a |= e.flags & 1206910976, e.return = l, e = e.sibling;
    else
      for (e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags, a |= e.flags, e.return = l, e = e.sibling;
    return l.subtreeFlags |= a, l.childLanes = u, t;
  }
  function Gy(l, t, u) {
    var a = t.pendingProps;
    switch (_i(t), t.tag) {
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
        return u = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ou(Ml), Sa(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (xa(t) ? su(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ai())), Sl(t), null;
      case 26:
        var e = t.type, n = t.memoizedState;
        return l === null ? (su(t), n !== null ? (Sl(t), fd(t, n)) : (Sl(t), yc(
          t,
          e,
          null,
          a,
          u
        ))) : n ? n !== l.memoizedState ? (su(t), Sl(t), fd(t, n)) : (Sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && su(t), Sl(t), yc(
          t,
          e,
          l,
          a,
          u
        )), null;
      case 27:
        if (on(t), u = gu.current, e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && su(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Qt.current, xa(t) ? G0(t) : (l = Nm(e, a, u), t.stateNode = l, su(t));
        }
        return Sl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (on(t), e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && su(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Qt.current, xa(t))
            G0(t);
          else {
            var f = Fe(
              gu.current
            );
            switch (n) {
              case 1:
                n = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  e
                );
                break;
              case 2:
                n = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  e
                );
                break;
              default:
                switch (e) {
                  case "svg":
                    n = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      e
                    );
                    break;
                  case "math":
                    n = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      e
                    );
                    break;
                  case "script":
                    n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? f.createElement(e, { is: a.is }) : f.createElement(e);
                }
            }
            n[Xl] = t, n[tt] = a;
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
            l: switch (Kl(n, e, a), e) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && su(t);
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
          l.memoizedProps !== a && su(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (l = gu.current, xa(t)) {
            if (l = t.stateNode, u = t.memoizedProps, a = null, e = Yl, e !== null)
              switch (e.tag) {
                case 27:
                case 5:
                  a = e.memoizedProps;
              }
            l[Xl] = t, l = !!(l.nodeValue === u || a !== null && a.suppressHydrationWarning === !0 || nm(l.nodeValue, u)), l || Ou(t, !0);
          } else
            l = Fe(l).createTextNode(
              a
            ), l[Xl] = t, t.stateNode = l;
        }
        return Sl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = xa(t), u !== null) {
            if (l === null) {
              if (!a) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[Xl] = t;
            } else
              ta(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), l = !1;
          } else
            u = Ai(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (rt(t), t) : (rt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Sl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (e = xa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!e) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
              e[Xl] = t;
            } else
              ta(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), e = !1;
          } else
            e = Ai(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
          if (!e)
            return t.flags & 256 ? (rt(t), t) : (rt(t), null);
        }
        return rt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = a !== null, l = l !== null && l.memoizedState !== null, u && (a = t.child, e = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (e = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== e && (a.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), ef(t, t.updateQueue), Sl(t), null);
      case 4:
        return Sa(), l === null && Wc(t.stateNode.containerInfo), t.flags |= 67108864, Sl(t), null;
      case 10:
        return ou(t.type), Sl(t), null;
      case 19:
        if (ji(t), a = t.memoizedState, a === null) return Sl(t), null;
        if (e = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (e) je(a, !1);
          else {
            if (Ol !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Zn(l), n !== null) {
                  for (t.flags |= 128, je(a, !1), l = n.updateQueue, t.updateQueue = l, ef(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    p0(u, l), u = u.sibling;
                  return xe(
                    t,
                    Zl.current & 1 | 2
                  ), K && iu(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && vt() > gf && (t.flags |= 128, e = !0, je(a, !1), t.lanes = 4194304);
          }
        else {
          if (!e)
            if (l = Zn(n), l !== null) {
              if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, ef(t, l), je(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !K)
                return Sl(t), null;
            } else
              2 * vt() - a.renderingStartTime > gf && u !== 536870912 && (t.flags |= 128, e = !0, je(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = vt(), l.sibling = null, n = Zl.current, n = e ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !u || K ? xe(t, n) : (u = n, hl(Vl, t), hl(Zl, u), Wl === null && (Wl = t)), K && iu(t, a.treeForkCount), l;
        }
        return Sl(t), null;
      case 22:
      case 23:
        return rt(t), Bi(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), u = t.updateQueue, u !== null && ef(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== u && (t.flags |= 2048), l !== null && jl(fa), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), ou(Ml), Sl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Sl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function jy(l, t) {
    switch (_i(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return ou(Ml), Sa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return on(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (rt(t), t.alternate === null)
            throw Error(r(340));
          ta();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (rt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          ta();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return ji(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sa(), null;
      case 10:
        return ou(t.type), null;
      case 22:
      case 23:
        return rt(t), Bi(), l !== null && jl(fa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return ou(Ml), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function id(l, t) {
    switch (_i(t), t.tag) {
      case 3:
        ou(Ml), Sa();
        break;
      case 26:
      case 27:
      case 5:
        on(t);
        break;
      case 4:
        Sa();
        break;
      case 31:
        t.memoizedState !== null && rt(t);
        break;
      case 13:
        rt(t);
        break;
      case 19:
        ji(t);
        break;
      case 10:
        ou(t.type);
        break;
      case 22:
      case 23:
        rt(t), Bi(), l !== null && jl(fa);
        break;
      case 24:
        ou(Ml);
    }
  }
  function Xe(l, t) {
    try {
      var u = t.updateQueue, a = u !== null ? u.lastEffect : null;
      if (a !== null) {
        var e = a.next;
        u = e;
        do {
          if ((u.tag & l) === l) {
            a = void 0;
            var n = u.create, f = u.inst;
            a = n(), f.destroy = a;
          }
          u = u.next;
        } while (u !== e);
      }
    } catch (i) {
      ol(t, t.return, i);
    }
  }
  function pu(l, t, u) {
    try {
      var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var n = e.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var f = a.inst, i = f.destroy;
            if (i !== void 0) {
              f.destroy = void 0, e = t;
              var c = u, s = i;
              try {
                s();
              } catch (T) {
                ol(
                  e,
                  c,
                  T
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (T) {
      ol(t, t.return, T);
    }
  }
  function cd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        k0(t, u);
      } catch (a) {
        ol(l, l.return, a);
      }
    }
  }
  function od(l, t, u) {
    u.props = da(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (a) {
      ol(l, t, a);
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
            var a = l.stateNode;
            break;
          case 30:
            var e = l.stateNode, n = eu(l.memoizedProps, e);
            (e.ref === null || e.ref.name !== n) && (e.ref = hm(n)), a = e.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var f = new Et(l);
              S(
                l.child,
                !1,
                Cr,
                f,
                void 0,
                void 0
              ), l.stateNode = f;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof u == "function" ? l.refCleanup = u(a) : u.current = a;
      }
    } catch (i) {
      ol(l, t, i);
    }
  }
  function Ll(l, t) {
    var u = l.ref, a = l.refCleanup;
    if (u !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (e) {
          ol(l, t, e);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (e) {
          ol(l, t, e);
        }
      else u.current = null;
  }
  function nf(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        zm(
          l.stateNode,
          t[u]
        );
  }
  function vd(l) {
    for (var t = l.return; t !== null && (hc(t) && zm(l.stateNode, t.stateNode), !rc(t)); )
      t = t.return;
  }
  function Qe(l) {
    for (var t = l.return; t !== null && (hc(t) && Ur(l.stateNode, t.stateNode), !rc(t)); )
      t = t.return;
  }
  function rc(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function hc(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function gc(l) {
    var t = l.type, u = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && a.focus();
          break l;
        case "img":
          u.src ? a.src = u.src : u.srcSet && (a.srcset = u.srcSet);
      }
    } catch (e) {
      ol(l, l.return, e);
    }
  }
  function Sc(l, t, u) {
    try {
      var a = l.stateNode;
      dr(a, l.type, u, t), a[tt] = t;
    } catch (e) {
      ol(l, l.return, e);
    }
  }
  function dd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Xu(l.type) || l.tag === 4;
  }
  function Tc(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || dd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Xu(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Ec(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(e, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(e), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = Vt)), nf(l, a), P = !0;
    else if (e !== 4 && (e === 27 && (nf(l, a), a = null, Xu(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
      for (Ec(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        Ec(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function ff(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? u.insertBefore(e, t) : u.appendChild(e), nf(l, a), P = !0;
    else if (e !== 4 && (e === 27 && (nf(l, a), a = null, Xu(l.type) && (u = l.stateNode)), l = l.child, l !== null))
      for (ff(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        ff(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function md(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var a = l.type, e = t.attributes; e.length; )
        t.removeAttributeNode(e[0]);
      Kl(t, a, u), t[Xl] = l, t[tt] = u;
    } catch (n) {
      ol(l, l.return, n);
    }
  }
  var cf = !1, ht = null;
  function sd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (cf = !0);
  }
  var Jt = null;
  function yd() {
    var l = Jt;
    return Jt = null, l;
  }
  var at = 0;
  function Va(l, t, u, a, e) {
    return at = 0, rd(
      l.child,
      t,
      u,
      a,
      e
    );
  }
  function rd(l, t, u, a, e) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (a !== null) {
          var i = ao(f);
          a.push(i), i.view && (n = !0);
        } else
          n || ao(f).view && (n = !0);
        cf = !0, ym(
          f,
          at === 0 ? t : t + "_" + at,
          u
        ), at++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && e || rd(
        l.child,
        t,
        u,
        a,
        e
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function wt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? rm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || wt(
        l.child,
        t
      )), l = l.sibling;
  }
  function of(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (of(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var u = t.name;
          t = nu(t.default, t.share), t !== "none" && (Va(
            l,
            u,
            t,
            null,
            !1
          ) || wt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function bc(l, t) {
    if (l.tag === 30) {
      var u = l.stateNode, a = l.memoizedProps, e = eu(a, u), n = nu(
        a.default,
        u.paired ? a.share : a.enter
      );
      n !== "none" ? Va(l, e, n, null, !1) ? (of(l), u.paired || t || Fa(l, a.onEnter)) : wt(l.child, !1) : of(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        bc(l, t), l = l.sibling;
    else of(l);
  }
  function zc(l) {
    if (ht !== null && ht.size !== 0) {
      var t = ht;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var u = l.memoizedProps, a = u.name;
              if (a != null && a !== "auto") {
                var e = t.get(a);
                if (e !== void 0) {
                  var n = nu(
                    u.default,
                    u.share
                  );
                  if (n !== "none" && (Va(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, e.paired = n, n.paired = e, Fa(l, u.onShare)) : wt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            zc(l);
          }
          l = l.sibling;
        }
    }
  }
  function _c(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = eu(t, l.stateNode), a = ht !== null ? ht.get(u) : void 0, e = nu(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      e !== "none" && (Va(l, u, e, null, !1) ? a !== void 0 ? (e = l.stateNode, a.paired = e, e.paired = a, ht.delete(u), Fa(l, t.onShare)) : Fa(l, t.onExit) : wt(l.child, !1)), ht !== null && zc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _c(l), l = l.sibling;
    else
      ht !== null && zc(l);
  }
  function hd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, u = eu(t, l.stateNode);
        t = nu(t.default, t.update), l.flags &= -5, t !== "none" && Va(
          l,
          u,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && hd(l);
      l = l.sibling;
    }
  }
  function Oc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, wt(l.child, !1));
          }
          Oc(l);
        }
        l = l.sibling;
      }
  }
  function vf(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, wt(l.child, !1), Oc(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        vf(l), l = l.sibling;
    else Oc(l);
  }
  function gd(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? wt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && gd(l), l = l.sibling;
  }
  function Ac(l, t, u, a, e, n, f) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null && at < n.length) {
          var s = n[at], T = ao(c);
          (s.view || T.view) && (i = !0);
          var b;
          if (b = (l.flags & 4) === 0)
            if (T.clip) b = !0;
            else {
              b = s.rect;
              var d = T.rect;
              b = b.y !== d.y || b.x !== d.x || b.height !== d.height || b.width !== d.width;
            }
          b && (l.flags |= 4), T.abs ? T = !s.abs : (s = s.rect, T = T.rect, T = s.height !== T.height || s.width !== T.width), T && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && ym(
          c,
          at === 0 ? u : u + "_" + at,
          e
        ), i && (l.flags & 4) !== 0 || (Jt === null && (Jt = []), Jt.push(
          c,
          at === 0 ? a : a + "_" + at,
          t.memoizedProps
        )), at++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? l.flags |= t.flags & 32 : Ac(
        l,
        t.child,
        u,
        a,
        e,
        n,
        f
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Sd(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, a = l.stateNode, e = eu(u, a), n = nu(u.default, u.update), f;
        f = l.memoizedState, l.memoizedState = null, a = l;
        var i = l.child;
        at = 0, e = Ac(
          a,
          i,
          e,
          e,
          n,
          f,
          !1
        ), (l.flags & 4) !== 0 && e && Fa(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Sd(l);
      l = l.sibling;
    }
  }
  var Bl = !1, nl = !1, $t = !1, Nc = !1, Td = typeof WeakSet == "function" ? WeakSet : Set, Gl = null, Wt = !1, Ve = !1, df = !1, Dc = !1;
  function Xy(l, t, u) {
    if (l = l.containerInfo, Ic = fe, l = _0(l), si(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var e = a.getSelection && a.getSelection();
          if (e && e.rangeCount !== 0) {
            a = e.anchorNode;
            var n = e.anchorOffset, f = e.focusNode;
            e = e.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break l;
            }
            var i = 0, c = -1, s = -1, T = 0, b = 0, d = l, h = null;
            t: for (; ; ) {
              for (var _; d !== a || n !== 0 && d.nodeType !== 3 || (c = i + n), d !== f || e !== 0 && d.nodeType !== 3 || (s = i + e), d.nodeType === 3 && (i += d.nodeValue.length), (_ = d.firstChild) !== null; )
                h = d, d = _;
              for (; ; ) {
                if (d === l) break t;
                if (h === a && ++T === n && (c = i), h === f && ++b === e && (s = i), (_ = d.nextSibling) !== null) break;
                d = h, h = d.parentNode;
              }
              d = _;
            }
            a = c === -1 || s === -1 ? null : { start: c, end: s };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Pc = { focusedElem: l, selectionRange: a }, fe = !1, u = (u & 335544064) === u, Gl = t, t = u ? 9270 : 1024; Gl !== null; ) {
      if (l = Gl, u && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          u && _c(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && sd(l), mf(u);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && u && _c(a), mf(u);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            u && sd(l), mf(u);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Gl = a) : (u && hd(l), mf(u));
      }
    }
    ht = null;
  }
  function mf(l) {
    for (; Gl !== null; ) {
      var t = Gl, u = l, a = t.alternate, e = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((e & 1024) !== 0 && a !== null) {
            u = void 0, e = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var f = da(
                t.type,
                e
              );
              u = n.getSnapshotBeforeUpdate(
                f,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = u;
            } catch (i) {
              ol(t, t.return, i);
            }
          }
          break;
        case 3:
          if ((e & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, u = a.nodeType, u === 9)
              fo(a);
            else if (u === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  fo(a);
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
          u && a !== null && (u = eu(
            a.memoizedProps,
            a.stateNode
          ), e = t.memoizedProps, e = nu(e.default, e.update), e !== "none" && Va(
            a,
            u,
            e,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((e & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Gl = a;
        break;
      }
      Gl = t.return;
    }
  }
  function Ed(l, t, u) {
    var a = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        Ft(l, u), a & 4 && Xe(5, u);
        break;
      case 1:
        if (Ft(l, u), a & 4)
          if (l = u.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (f) {
              ol(u, u.return, f);
            }
          else {
            var e = da(
              u.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                e,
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
        a & 64 && cd(u), a & 512 && Kt(u, u.return);
        break;
      case 3:
        if (Ft(l, u), a & 64 && (l = u.updateQueue, l !== null)) {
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
            k0(l, t);
          } catch (f) {
            ol(u, u.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && md(u);
      case 26:
      case 5:
        Ft(l, u), t === null && a & 4 && gc(u), a & 512 && Kt(u, u.return);
        break;
      case 12:
        Ft(l, u);
        break;
      case 31:
        Ft(l, u), a & 4 && Od(l, u);
        break;
      case 13:
        Ft(l, u), a & 4 && Ad(l, u), a & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = Iy.bind(
          null,
          u
        ), pr(l, u))));
        break;
      case 22:
        if (a = u.memoizedState !== null || Bl, !a) {
          var n = t !== null && t.memoizedState !== null || nl;
          t = Bl, e = nl, Bl = a, (nl = n) && !e ? (a = 2, (u.subtreeFlags & 8772) !== 0 && (a |= 1), Yt(
            l,
            u,
            a
          )) : Ft(l, u), Bl = t, nl = e;
        }
        break;
      case 30:
        Ft(l, u), a & 512 && Kt(u, u.return);
        break;
      case 7:
        a & 512 && Kt(u, u.return);
      default:
        Ft(l, u);
    }
  }
  function Mc(l, t) {
    for (l = l.child; l !== null; )
      bd(l, t), l = l.sibling;
  }
  function bd(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var u = l.stateNode;
          if (t) {
            var a = u.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var e = l.stateNode, n = l.memoizedProps.style, f = n != null && n.hasOwnProperty("display") ? n.display : null;
            e.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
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
          t ? sm(i, !0) : sm(l.stateNode, !1);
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
          var u = l, a = t;
          switch (u.tag) {
            case 4:
              bd(u, a);
              break l;
            case 22:
              u.memoizedState === null && Cc(u, a);
              break l;
            default:
              Cc(u, a);
          }
        }
        l = l.sibling;
      }
  }
  function zd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, zd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && hn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var El = null, et = !1;
  function xt(l, t, u) {
    for (u = u.child; u !== null; )
      _d(l, t, u), u = u.sibling;
  }
  function _d(l, t, u) {
    if (dt && typeof dt.onCommitFiberUnmount == "function")
      try {
        dt.onCommitFiberUnmount(de, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        nl || Ll(u, t), xt(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !nl && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        nl || Ll(u, t), Qe(u);
        var a = El, e = et;
        Xu(u.type) && (El = u.stateNode, et = !1), xt(
          l,
          t,
          u
        ), Dm(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), El = a, et = e;
        break;
      case 5:
        nl || Ll(u, t), Qe(u);
      case 6:
        if (u.tag === 6 && Qe(u), a = El, e = et, El = null, xt(
          l,
          t,
          u
        ), El = a, et = e, El !== null)
          if (et)
            try {
              (El.nodeType === 9 ? El.body : El.nodeName === "HTML" ? El.ownerDocument.body : El).removeChild(u.stateNode), P = !0;
            } catch (n) {
              ol(
                u,
                t,
                n
              );
            }
          else
            try {
              El.removeChild(u.stateNode), P = !0;
            } catch (n) {
              ol(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        El !== null && (et ? (l = El, mm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), ie(l)) : mm(El, u.stateNode));
        break;
      case 4:
        a = El, e = et, El = u.stateNode.containerInfo, et = !0, xt(
          l,
          t,
          u
        ), El = a, et = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        pu(2, u, t), nl || pu(4, u, t), xt(
          l,
          t,
          u
        );
        break;
      case 1:
        nl || (Ll(u, t), a = u.stateNode, typeof a.componentWillUnmount == "function" && od(
          u,
          t,
          a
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
        nl = (a = nl) || u.memoizedState !== null, xt(
          l,
          t,
          u
        ), nl = a;
        break;
      case 30:
        Ll(u, t), xt(
          l,
          t,
          u
        );
        break;
      case 7:
        nl || Ll(u, t), xt(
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
  function Od(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ie(l);
      } catch (u) {
        ol(t, t.return, u);
      }
    }
  }
  function Ad(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ie(l);
      } catch (u) {
        ol(t, t.return, u);
      }
  }
  function Qy(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Td()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Td()), t;
      default:
        throw Error(r(435, l.tag));
    }
  }
  function sf(l, t) {
    var u = Qy(l);
    t.forEach(function(a) {
      if (!u.has(a)) {
        u.add(a);
        var e = Py.bind(null, l, a);
        a.then(e, e);
      }
    });
  }
  function Pl(l, t, u) {
    var a = t.deletions;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var n = a[e], f = l, i = t, c = i;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Xu(c.type)) {
                El = c.stateNode, et = !1;
                break l;
              }
              break;
            case 5:
              El = c.stateNode, et = !1;
              break l;
            case 3:
            case 4:
              El = c.stateNode.containerInfo, et = !0;
              break l;
          }
          c = c.return;
        }
        if (El === null) throw Error(r(160));
        _d(f, i, n), El = null, et = !1, f = n.alternate, f !== null && (f.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Nd(t, l, u), t = t.sibling;
  }
  var qt = null;
  function Nd(l, t, u) {
    var a = l.alternate, e = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (e & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var f = a[n];
            f.ref.impl = f.nextImpl;
          }
        Pl(t, l, u), lt(l), e & 4 && (pu(3, l, l.return), Xe(3, l), pu(5, l, l.return));
        break;
      case 1:
        Pl(t, l, u), lt(l), e & 512 && (nl || a === null || Ll(a, a.return)), e & 64 && Bl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = qt, Pl(t, l, u), lt(l), e & 512 && (nl || a === null || Ll(a, a.return)), e & 4)
          if (e = a !== null ? a.memoizedState : null, u = l.memoizedState, a === null)
            if (u === null)
              if (l.stateNode === null)
                if (Bl)
                  l.stateNode = om(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, u = l.memoizedProps, e = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = e.getElementsByTagName("title")[0], (!a || a[ye] || a[Xl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = e.createElement(t), e.head.insertBefore(
                          a,
                          e.querySelector("head > title")
                        )), Kl(a, t, u), a[Xl] = l, ql(a), t = a;
                        break l;
                      case "link":
                        if (n = pm(
                          "link",
                          "href",
                          e
                        ).get(t + (u.href || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && a.getAttribute("rel") === (u.rel == null ? null : u.rel) && a.getAttribute("title") === (u.title == null ? null : u.title) && a.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Kl(a, t, u), e.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = pm(
                          "meta",
                          "content",
                          e
                        ).get(t + (u.content || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("content") === (u.content == null ? null : "" + u.content) && a.getAttribute("name") === (u.name == null ? null : u.name) && a.getAttribute("property") === (u.property == null ? null : u.property) && a.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && a.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Kl(a, t, u), e.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[Xl] = l, ql(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Bl || yo(n, l.type, l.stateNode);
            else
              l.stateNode = Hm(
                n,
                u,
                l.memoizedProps
              );
          else
            e !== u ? (e === null ? (t = a.stateNode, t === null || nl || t.parentNode.removeChild(t)) : e.count--, u === null ? Bl || yo(n, l.type, l.stateNode) : Hm(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && Sc(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Pl(t, l, u), lt(l), e & 512 && (nl || a === null || Ll(a, a.return)), a !== null && e & 4 && Sc(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = $t, $t = !1, Pl(t, l, u), $t = n, lt(l), e & 512 && (nl || a === null || Ll(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Oa(t, ""), P = !0;
          } catch (T) {
            ol(l, l.return, T);
          }
        }
        e & 4 && l.stateNode != null && (t = l.memoizedProps, Sc(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), e & 1024 && (Nc = !0);
        break;
      case 6:
        if (Pl(t, l, u), lt(l), e & 4) {
          if (l.stateNode === null)
            throw Error(r(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, P = !0;
          } catch (T) {
            ol(l, l.return, T);
          }
        }
        break;
      case 3:
        if (P = !1, Mf = null, n = qt, qt = ke(t.containerInfo), Pl(t, l, u), qt = n, lt(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ie(t.containerInfo);
          } catch (T) {
            ol(l, l.return, T);
          }
        Nc && (Nc = !1, Dd(l)), P = !1;
        break;
      case 4:
        e = $t, $t = Bl, a = wo(), n = qt, qt = ke(
          l.stateNode.containerInfo
        ), Pl(t, l, u), lt(l), qt = n, P && Ve && (df = !0), P = a, $t = e;
        break;
      case 12:
        Pl(t, l, u), lt(l);
        break;
      case 31:
        Pl(t, l, u), lt(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, sf(l, t)));
        break;
      case 13:
        Pl(t, l, u), lt(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (hf = vt()), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, sf(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var i = Bl, c = nl, s = $t;
        Bl = i || n, $t = s || n, nl = c || f, Pl(t, l, u), nl = c, $t = s, Bl = i, lt(l), e & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || f || Bl || nl || (t = f || nl, u = Bl, a = nl, Bl = n || Bl, nl = t, xu(l, 2), Bl = u, nl = a), !n && $t || Mc(l, n)), e & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, sf(l, u))));
        break;
      case 19:
        Pl(t, l, u), lt(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, sf(l, t)));
        break;
      case 30:
        e & 512 && (nl || a === null || Ll(a, a.return)), e = wo(), n = Ve, f = (u & 335544064) === u, i = l.memoizedProps, Ve = f && nu(
          i.default,
          i.update
        ) !== "none", Pl(t, l, u), lt(l), f && a !== null && P && (l.flags |= 4), Ve = n, P = e;
        break;
      case 21:
        break;
      case 7:
        e & 512 && (nl || a === null || Ll(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        Pl(t, l, u), lt(l);
    }
  }
  function lt(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, a = l.return; a !== null; ) {
          if (dd(a)) {
            u = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var e = l.return; e !== null; ) {
          if (hc(e)) {
            var n = e.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (rc(e)) break;
          e = e.return;
        }
        var f = a;
        if (u == null) throw Error(r(160));
        switch (u.tag) {
          case 27:
            var i = u.stateNode, c = Tc(l);
            ff(
              l,
              c,
              i,
              f
            );
            break;
          case 5:
            var s = u.stateNode;
            u.flags & 32 && (Oa(s, ""), u.flags &= -33);
            var T = Tc(l);
            ff(
              l,
              T,
              s,
              f
            );
            break;
          case 3:
          case 4:
            var b = u.stateNode.containerInfo, d = Tc(l);
            Ec(
              l,
              d,
              b,
              f
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (h) {
        ol(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Dd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Dd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fe = !0, t.reset(), fe = !1), l = l.sibling;
      }
  }
  function Za(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Md(t, l), t = t.sibling;
    else Sd(t);
  }
  function Md(l, t) {
    var u = l.alternate;
    if (u === null) bc(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Dc = Wt = !1, yd(), Za(t, l), !Wt && !df) {
            if (l = Jt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                u = l[a];
                var e = l[a + 1];
                rm(u, l[a + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + e + ")"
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
            )), Dc = !0;
          }
          Jt = null;
          break;
        case 5:
          Za(t, l);
          break;
        case 4:
          a = Wt, Wt = !1, Za(t, l), Wt && (df = !0), Wt = a;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? bc(l, !1) : Za(t, l));
          break;
        case 30:
          a = Wt, e = yd(), Wt = !1, Za(t, l), Wt && (l.flags |= 4);
          var n = l.memoizedProps, f = l.stateNode;
          t = eu(n, f), f = eu(u.memoizedProps, f);
          var i = nu(n.default, n.update);
          i === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, at = 0, t = Ac(
            l,
            u,
            t,
            f,
            i,
            n,
            !0
          ), at !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Fa(
            l,
            l.memoizedProps.onUpdate
          ), Jt = e) : e !== null && (e.push.apply(e, Jt), Jt = e), Wt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Za(t, l);
      }
  }
  function Ft(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ed(l, t.alternate, t), t = t.sibling;
  }
  function xu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, a = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          pu(4, u, u.return), xu(
            u,
            a
          );
          break;
        case 1:
          Ll(u, u.return);
          var e = u.stateNode;
          typeof e.componentWillUnmount == "function" && od(
            u,
            u.return,
            e
          ), xu(
            u,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Dm(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Ll(u, u.return), u.tag !== 5 && u.tag !== 27 || Qe(u), xu(
            u,
            a
          );
          break;
        case 6:
          Qe(u);
          break;
        case 26:
          Ll(u, u.return), e = u.stateNode, u.memoizedState !== null || e === null || nl || e.parentNode.removeChild(e), xu(
            u,
            a
          );
          break;
        case 22:
          u.memoizedState === null && xu(
            u,
            a
          );
          break;
        case 30:
          Ll(u, u.return), xu(
            u,
            a
          );
          break;
        case 7:
          Ll(u, u.return);
        default:
          xu(
            u,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Yt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var a = t.alternate, e = l, n = t, f = n.flags, i = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Yt(
            e,
            n,
            u
          ), Xe(4, n);
          break;
        case 1:
          if (Yt(
            e,
            n,
            u
          ), a = n, e = a.stateNode, typeof e.componentDidMount == "function")
            try {
              e.componentDidMount();
            } catch (T) {
              ol(a, a.return, T);
            }
          if (a = n, e = a.updateQueue, e !== null) {
            var c = a.stateNode;
            try {
              var s = e.shared.hiddenCallbacks;
              if (s !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < s.length; e++)
                  F0(s[e], c);
            } catch (T) {
              ol(a, a.return, T);
            }
          }
          i && f & 64 && cd(n), Kt(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && md(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || vd(n), Yt(
            e,
            n,
            u
          ), i && a === null && f & 4 && gc(n), Kt(n, n.return);
          break;
        case 6:
          vd(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || Bl || yo(
            ke(c.ownerDocument),
            n.type,
            c
          ), Yt(
            e,
            n,
            u
          ), i && a === null && f & 4 && gc(n), Kt(n, n.return);
          break;
        case 12:
          Yt(
            e,
            n,
            u
          );
          break;
        case 31:
          Yt(
            e,
            n,
            u
          ), i && f & 4 && Od(e, n);
          break;
        case 13:
          Yt(
            e,
            n,
            u
          ), i && f & 4 && Ad(e, n);
          break;
        case 22:
          n.memoizedState === null && Yt(
            e,
            n,
            u
          ), Kt(n, n.return);
          break;
        case 30:
          Yt(
            e,
            n,
            u
          ), Kt(n, n.return);
          break;
        case 7:
          Kt(n, n.return);
        default:
          Yt(
            e,
            n,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Uc(l, t) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && De(u));
  }
  function Rc(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && De(l));
  }
  function Ct(l, t, u, a) {
    var e = (u & 335544064) === u;
    if (t.subtreeFlags & (e ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Cd(
          l,
          t,
          u,
          a
        ), t = t.sibling;
    else e && gd(t);
  }
  function Cd(l, t, u, a) {
    var e = (u & 335544064) === u;
    e && t.alternate === null && t.return !== null && t.return.alternate !== null && vf(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ct(
          l,
          t,
          u,
          a
        ), n & 2048 && Xe(9, t);
        break;
      case 1:
        Ct(
          l,
          t,
          u,
          a
        );
        break;
      case 3:
        Ct(
          l,
          t,
          u,
          a
        ), e && Dc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && De(n)));
        break;
      case 12:
        if (n & 2048) {
          Ct(
            l,
            t,
            u,
            a
          ), n = t.stateNode;
          try {
            var f = t.memoizedProps, i = f.id, c = f.onPostCommit;
            typeof c == "function" && c(
              i,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (s) {
            ol(t, t.return, s);
          }
        } else
          Ct(
            l,
            t,
            u,
            a
          );
        break;
      case 31:
        Ct(
          l,
          t,
          u,
          a
        );
        break;
      case 13:
        Ct(
          l,
          t,
          u,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, i = t.alternate, t.memoizedState !== null ? (e && i !== null && i.memoizedState === null && vf(i), f._visibility & 2 ? Ct(
          l,
          t,
          u,
          a
        ) : Ze(
          l,
          t
        )) : (e && i !== null && i.memoizedState !== null && vf(t), f._visibility & 2 ? Ct(
          l,
          t,
          u,
          a
        ) : (f._visibility |= 2, La(
          l,
          t,
          u,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Uc(i, t);
        break;
      case 24:
        Ct(
          l,
          t,
          u,
          a
        ), n & 2048 && Rc(t.alternate, t);
        break;
      case 30:
        e && (n = t.alternate, n !== null && (wt(n.child, !0), wt(t.child, !0))), Ct(
          l,
          t,
          u,
          a
        );
        break;
      default:
        Ct(
          l,
          t,
          u,
          a
        );
    }
  }
  function La(l, t, u, a, e) {
    for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, f = t, i = u, c = a, s = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          La(
            n,
            f,
            i,
            c,
            e
          ), Xe(8, f);
          break;
        case 23:
          break;
        case 22:
          var T = f.stateNode;
          f.memoizedState !== null ? T._visibility & 2 ? La(
            n,
            f,
            i,
            c,
            e
          ) : Ze(
            n,
            f
          ) : (T._visibility |= 2, La(
            n,
            f,
            i,
            c,
            e
          )), e && s & 2048 && Uc(
            f.alternate,
            f
          );
          break;
        case 24:
          La(
            n,
            f,
            i,
            c,
            e
          ), e && s & 2048 && Rc(f.alternate, f);
          break;
        default:
          La(
            n,
            f,
            i,
            c,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Ze(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var u = l, a = t, e = a.flags;
        switch (a.tag) {
          case 22:
            Ze(u, a), e & 2048 && Uc(
              a.alternate,
              a
            );
            break;
          case 24:
            Ze(u, a), e & 2048 && Rc(a.alternate, a);
            break;
          default:
            Ze(u, a);
        }
        t = t.sibling;
      }
  }
  var ma = 8192;
  function sa(l, t, u) {
    if (l.subtreeFlags & ma)
      for (l = l.child; l !== null; )
        Ud(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function Ud(l, t, u) {
    switch (l.tag) {
      case 26:
        sa(
          l,
          t,
          u
        ), l.flags & ma && (l.memoizedState !== null ? wr(
          u,
          qt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Bm(u, l)));
        break;
      case 5:
        sa(
          l,
          t,
          u
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && Bm(u, l));
        break;
      case 3:
      case 4:
        var a = qt;
        qt = ke(l.stateNode.containerInfo), sa(
          l,
          t,
          u
        ), qt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ma, ma = 16777216, sa(
          l,
          t,
          u
        ), ma = a) : sa(
          l,
          t,
          u
        ));
        break;
      case 30:
        if ((l.flags & ma) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var e = l.stateNode;
          e.paired = null, ht === null && (ht = /* @__PURE__ */ new Map()), ht.set(a, e);
        }
        sa(
          l,
          t,
          u
        );
        break;
      default:
        sa(
          l,
          t,
          u
        );
    }
  }
  function Rd(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Le(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Gl = a, pd(
            a,
            l
          );
        }
      Rd(l);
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
        Le(l), l.flags & 2048 && pu(9, l, l.return);
        break;
      case 3:
        Le(l);
        break;
      case 12:
        Le(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yf(l)) : Le(l);
        break;
      default:
        Le(l);
    }
  }
  function yf(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Gl = a, pd(
            a,
            l
          );
        }
      Rd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          pu(8, t, t.return), yf(t);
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
  function pd(l, t) {
    for (; Gl !== null; ) {
      var u = Gl;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          pu(8, u, t);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var a = u.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          De(u.memoizedState.cache);
      }
      if (a = u.child, a !== null) a.return = u, Gl = a;
      else
        l: for (u = l; Gl !== null; ) {
          a = Gl;
          var e = a.sibling, n = a.return;
          if (zd(a), a === u) {
            Gl = null;
            break l;
          }
          if (e !== null) {
            e.return = n, Gl = e;
            break l;
          }
          Gl = n;
        }
    }
  }
  var Vy = {
    getCacheForType: function(l) {
      var t = Ql(Ml), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return Ql(Ml).controller.signal;
    }
  }, Zy = typeof WeakMap == "function" ? WeakMap : Map, ul = 0, rl = null, J = null, $ = 0, cl = 0, gt = null, qu = !1, Ka = !1, Hc = !1, yu = 0, Ol = 0, Yu = 0, ya = 0, rf = 0, St = 0, Ja = 0, Ke = null, nt = null, pc = !1, hf = 0, xd = 0, gf = 1 / 0, Sf = null, Bu = null, bl = 0, Bt = null, ra = null, kt = 0, xc = 0, qc = null, qd = null, wa = null, $a = null, Wa = null, Je = 0, Tf = null;
  function Tt() {
    return (ul & 2) !== 0 && $ !== 0 ? $ & -$ : U.T !== null ? Kc() : Go();
  }
  function Yd() {
    if (St === 0)
      if (($ & 536870912) === 0 || K) {
        var l = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), St = l;
      } else St = 536870912;
    return l = Vl.current, l !== null && (l.flags |= 32), St;
  }
  function Fa(l, t) {
    if (t != null) {
      var u = l.stateNode, a = u.ref;
      a === null && (a = u.ref = hm(
        eu(l.memoizedProps, u)
      )), $a === null && ($a = []), $a.push(t.bind(null, a));
    }
  }
  function ft(l, t, u) {
    (l === rl && (cl === 2 || cl === 9) || l.cancelPendingCommit !== null) && (ka(l, 0), Gu(
      l,
      $,
      St,
      !1
    )), se(l, u), ((ul & 2) === 0 || l !== rl) && (l === rl && ((ul & 2) === 0 && (ya |= u), Ol === 4 && Gu(
      l,
      $,
      St,
      !1
    )), It(l));
  }
  function Bd(l, t, u) {
    if ((ul & 6) !== 0) throw Error(r(327));
    var a = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || me(l, t), e = a ? Jy(l, t) : Bc(l, t, !0), n = a;
    do {
      if (e === 0) {
        Ka && !a && Gu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !Ly(u)) {
          e = Bc(l, t, !1), n = !1;
          continue;
        }
        if (e === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var f = 0;
          else
            f = l.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            l: {
              var i = l;
              e = Ke;
              var c = i.current.memoizedState.isDehydrated;
              if (c && (ka(i, f).flags |= 256), f = Bc(
                i,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Hc && !c) {
                  i.errorRecoveryDisabledLanes |= n, ya |= n, e = 4;
                  break l;
                }
                n = nt, nt = e, n !== null && (nt === null ? nt = n : nt.push.apply(
                  nt,
                  n
                ));
              }
              e = f;
            }
            if (n = !1, e !== 2) continue;
          }
        }
        if (e === 1) {
          ka(l, 0), Gu(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = e, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Gu(
                a,
                t,
                St,
                !qu
              );
              break l;
            case 2:
              nt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (e = hf + 300 - vt(), 10 < e)) {
            if (Gu(
              a,
              t,
              St,
              !qu
            ), yn(a, 0, !0) !== 0) break l;
            kt = t, a.timeoutHandle = uo(
              Gd.bind(
                null,
                a,
                u,
                nt,
                Sf,
                pc,
                t,
                St,
                ya,
                Ja,
                qu,
                n,
                "Throttled",
                -0,
                0
              ),
              e
            );
            break l;
          }
          Gd(
            a,
            u,
            nt,
            Sf,
            pc,
            t,
            St,
            ya,
            Ja,
            qu,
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
  function Gd(l, t, u, a, e, n, f, i, c, s, T, b, d, h) {
    l.timeoutHandle = -1;
    var _ = t.subtreeFlags, D = (n & 335544064) === n;
    if (b = null, (D || _ & 8192 || (_ & 16785408) === 16785408) && (b = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Vt
    }, ht = null, Ud(
      t,
      n,
      b
    ), D && (_ = b, D = l.containerInfo, D = (D.nodeType === 9 ? D : D.ownerDocument).__reactViewTransition, D != null && (_.count++, _.waitingForViewTransition = !0, _ = ln.bind(_), D.finished.then(_, _))), _ = (n & 62914560) === n ? hf - vt() : (n & 4194048) === n ? xd - vt() : 0, _ = $r(
      b,
      _
    ), _ !== null)) {
      kt = n, l.cancelPendingCommit = _(
        Jd.bind(
          null,
          l,
          t,
          n,
          u,
          a,
          e,
          f,
          i,
          c,
          s,
          T,
          b,
          null,
          d,
          h
        )
      ), Gu(l, n, f, !s);
      return;
    }
    Jd(
      l,
      t,
      n,
      u,
      a,
      e,
      f,
      i,
      c,
      s,
      T,
      b
    );
  }
  function Ly(l) {
    for (var t = l; ; ) {
      var u = t.tag;
      if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var a = 0; a < u.length; a++) {
          var e = u[a], n = e.getSnapshot;
          e = e.value;
          try {
            if (!yt(n(), e)) return !1;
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
  function Gu(l, t, u, a) {
    t = po(l, t), t &= ~rf, t &= ~ya, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var e = t; 0 < e; ) {
      var n = 31 - mt(e), f = 1 << n;
      a[n] = -1, e &= ~f;
    }
    u !== 0 && qo(l, u, t);
  }
  function Ef() {
    return (ul & 6) === 0 ? (we(0), !1) : !0;
  }
  function Yc() {
    if (J !== null) {
      if (cl === 0)
        var l = J.return;
      else
        l = J, cu = ua = null, Li(l), Ba = null, Ue = 0, l = J;
      for (; l !== null; )
        id(l.alternate, l), l = l.return;
      J = null;
    }
  }
  function ka(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, yr(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), kt = 0, Yc(), rl = l, J = u = fu(l.current, null), $ = t, cl = 0, gt = null, qu = !1, Ka = me(l, t), Hc = !1, Ja = St = rf = ya = Yu = Ol = 0, nt = Ke = null, pc = !1, yu = po(l, t), Dn(), u;
  }
  function jd(l, t) {
    V = null, U.H = In, t === Ya || t === Gn ? (t = J0(), cl = 3) : t === Ri ? (t = J0(), cl = 4) : cl = t === nc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, gt = t, J === null && (Ol = 1, Pn(
      l,
      At(t, l.current)
    ));
  }
  function Xd() {
    var l = Vl.current;
    return l === null ? !0 : ($ & 4194048) === $ ? Wl === null : ($ & 62914560) === $ || ($ & 536870912) !== 0 ? l === Wl : !1;
  }
  function Qd() {
    var l = U.H;
    return U.H = In, l === null ? In : l;
  }
  function Vd() {
    var l = U.A;
    return U.A = Vy, l;
  }
  function bf() {
    Ol = 4, qu || ($ & 4194048) !== $ && Vl.current !== null || (Ka = !0), (Yu & 134217727) === 0 && (ya & 134217727) === 0 || rl === null || Gu(
      rl,
      $,
      St,
      !1
    );
  }
  function Bc(l, t, u) {
    var a = ul;
    ul |= 2;
    var e = Qd(), n = Vd();
    (rl !== l || $ !== t) && (Sf = null, ka(l, t)), t = !1;
    var f = Ol;
    l: do
      try {
        if (cl !== 0 && J !== null) {
          var i = J, c = gt;
          switch (cl) {
            case 8:
              Yc(), f = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Vl.current === null && (t = !0);
              var s = cl;
              if (cl = 0, gt = null, Ia(l, i, c, s), u && Ka) {
                f = 0;
                break l;
              }
              break;
            default:
              s = cl, cl = 0, gt = null, Ia(l, i, c, s);
          }
        }
        Ky(), f = Ol;
        break;
      } catch (T) {
        jd(l, T);
      }
    while (!0);
    return t && l.shellSuspendCounter++, cu = ua = null, ul = a, U.H = e, U.A = n, J === null && (rl = null, $ = 0, Dn()), f;
  }
  function Ky() {
    for (; J !== null; ) Zd(J);
  }
  function Jy(l, t) {
    var u = ul;
    ul |= 2;
    var a = Qd(), e = Vd();
    rl !== l || $ !== t ? (Sf = null, gf = vt() + 500, ka(l, t)) : Ka = me(
      l,
      t
    );
    l: do
      try {
        if (cl !== 0 && J !== null) {
          t = J;
          var n = gt;
          t: switch (cl) {
            case 1:
              cl = 0, gt = null, Ia(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (L0(n)) {
                cl = 0, gt = null, Ld(t);
                break;
              }
              t = function() {
                cl !== 2 && cl !== 9 || rl !== l || (cl = 7), It(l);
              }, n.then(t, t);
              break l;
            case 3:
              cl = 7;
              break l;
            case 4:
              cl = 5;
              break l;
            case 7:
              L0(n) ? (cl = 0, gt = null, Ld(t)) : (cl = 0, gt = null, Ia(l, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (J.tag) {
                case 26:
                  f = J.memoizedState;
                case 5:
                case 27:
                  var i = J;
                  if (f ? qm(f) : i.stateNode.complete) {
                    cl = 0, gt = null;
                    var c = i.sibling;
                    if (c !== null) J = c;
                    else {
                      var s = i.return;
                      s !== null ? (J = s, zf(s)) : J = null;
                    }
                    break t;
                  }
              }
              cl = 0, gt = null, Ia(l, t, n, 5);
              break;
            case 6:
              cl = 0, gt = null, Ia(l, t, n, 6);
              break;
            case 8:
              Yc(), Ol = 6;
              break l;
            default:
              throw Error(r(462));
          }
        }
        wy();
        break;
      } catch (T) {
        jd(l, T);
      }
    while (!0);
    return cu = ua = null, U.H = a, U.A = e, ul = u, J !== null ? 0 : (rl = null, $ = 0, Dn(), Ol);
  }
  function wy() {
    for (; J !== null && !vs(); )
      Zd(J);
  }
  function Zd(l) {
    var t = nd(l.alternate, l, yu);
    l.memoizedProps = l.pendingProps, t === null ? zf(l) : J = t;
  }
  function Ld(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Iv(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          $
        );
        break;
      case 11:
        t = Iv(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          $
        );
        break;
      case 5:
        Li(t);
        var a = t;
        a === Yl && (K ? (pn(a), a.tag === 5 && a.stateNode != null && (gl = a.stateNode)) : (pn(a), K = !0));
      default:
        id(u, t), t = J = p0(t, yu), t = nd(u, t, yu);
    }
    l.memoizedProps = l.pendingProps, t === null ? zf(l) : J = t;
  }
  function Ia(l, t, u, a) {
    cu = ua = null, Li(t), Ba = null, Ue = 0;
    var e = t.return;
    try {
      if (xy(
        l,
        e,
        t,
        u,
        $
      )) {
        Ol = 1, Pn(
          l,
          At(u, l.current)
        ), J = null;
        return;
      }
    } catch (n) {
      if (e !== null) throw J = e, n;
      Ol = 1, Pn(
        l,
        At(u, l.current)
      ), J = null;
      return;
    }
    t.flags & 32768 ? (K || a === 1 ? l = !0 : Ka || ($ & 536870912) !== 0 ? l = !1 : (qu = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Vl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Kd(t, l)) : zf(t);
  }
  function zf(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Kd(
          t,
          qu
        );
        return;
      }
      l = t.return;
      var u = Gy(
        t.alternate,
        t,
        yu
      );
      if (u !== null) {
        J = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        J = t;
        return;
      }
      J = t = l;
    } while (t !== null);
    Ol === 0 && (Ol = 5);
  }
  function Kd(l, t) {
    do {
      var u = jy(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, J = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        J = l;
        return;
      }
      J = l = u;
    } while (l !== null);
    Ol = 6, J = null;
  }
  function Jd(l, t, u, a, e, n, f, i, c, s, T, b) {
    l.cancelPendingCommit = null;
    do
      _f();
    while (bl !== 0);
    if ((ul & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === rl && (J = rl = null, $ = 0), ra = t, Bt = l, kt = u, qc = e, qd = a, $y(
        l,
        t,
        u,
        f,
        i,
        c,
        b
      );
    }
  }
  function $y(l, t, u, a, e, n, f) {
    var i = t.lanes | t.childLanes;
    if (xc = i, i |= Si, Es(
      l,
      u,
      i,
      a,
      e,
      n
    ), $a = null, (u & 335544064) === u ? (Wa = zy(l), a = 10262) : (Wa = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, lr(vn, function() {
      return Qc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), cf = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = U.T, U.T = null, e = G.p, G.p = 2, n = ul, ul |= 4;
      try {
        Xy(l, t, u);
      } finally {
        ul = n, G.p = e, U.T = a;
      }
    }
    bl = 1, cf ? wa = Er(
      f,
      l.containerInfo,
      Wa,
      Gc,
      jc,
      Fy,
      Xc,
      Qc,
      Wy
    ) : (Gc(), jc(), Xc());
  }
  function Wy(l) {
    if (bl !== 0) {
      var t = Bt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Fy() {
    bl === 3 && (bl = 0, Md(ra, Bt), bl = 4);
  }
  function Gc() {
    if (bl === 1) {
      bl = 0;
      var l = Bt, t = ra, u = kt, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = U.T, U.T = null;
        var e = G.p;
        G.p = 2;
        var n = ul;
        ul |= 4;
        try {
          Ve = df = !1, Nd(t, l, u), u = Pc;
          var f = _0(l.containerInfo), i = u.focusedElem, c = u.selectionRange;
          if (f !== i && i && i.ownerDocument && z0(
            i.ownerDocument.documentElement,
            i
          )) {
            if (c !== null && si(i)) {
              var s = c.start, T = c.end;
              if (T === void 0 && (T = s), "selectionStart" in i)
                i.selectionStart = s, i.selectionEnd = Math.min(
                  T,
                  i.value.length
                );
              else {
                var b = i.ownerDocument || document, d = b && b.defaultView || window;
                if (d.getSelection) {
                  var h = d.getSelection(), _ = i.textContent.length, D = Math.min(c.start, _), Z = c.end === void 0 ? D : Math.min(c.end, _);
                  !h.extend && D > Z && (f = Z, Z = D, D = f);
                  var m = b0(
                    i,
                    D
                  ), o = b0(
                    i,
                    Z
                  );
                  if (m && o && (h.rangeCount !== 1 || h.anchorNode !== m.node || h.anchorOffset !== m.offset || h.focusNode !== o.node || h.focusOffset !== o.offset)) {
                    var y = b.createRange();
                    y.setStart(m.node, m.offset), h.removeAllRanges(), D > Z ? (h.addRange(y), h.extend(o.node, o.offset)) : (y.setEnd(o.node, o.offset), h.addRange(y));
                  }
                }
              }
            }
            for (b = [], h = i; h = h.parentNode; )
              h.nodeType === 1 && b.push({
                element: h,
                left: h.scrollLeft,
                top: h.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < b.length; i++) {
              var E = b[i];
              E.element.scrollLeft = E.left, E.element.scrollTop = E.top;
            }
          }
          fe = !!Ic, Pc = Ic = null;
        } finally {
          ul = n, G.p = e, U.T = a;
        }
      }
      l.current = t, bl = 2;
    }
  }
  function jc() {
    if (bl === 2) {
      bl = 0;
      var l = Bt, t = ra, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = U.T, U.T = null;
        var a = G.p;
        G.p = 2;
        var e = ul;
        ul |= 4;
        try {
          Ed(l, t.alternate, t);
        } finally {
          ul = e, G.p = a, U.T = u;
        }
      }
      bl = 3;
    }
  }
  function Xc() {
    if (bl === 4 || bl === 3) {
      bl = 0;
      var l = wa;
      wa = null, ds();
      var t = Bt, u = ra, a = kt, e = qd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? bl = 5 : (bl = 0, ra = Bt = null, wd(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Bu = null), Wf(a), u = u.stateNode, dt && typeof dt.onCommitFiberRoot == "function")
        try {
          dt.onCommitFiberRoot(
            de,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        u = U.T, n = G.p, G.p = 2, U.T = null;
        try {
          for (var f = t.onRecoverableError, i = 0; i < e.length; i++) {
            var c = e[i];
            f(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          U.T = u, G.p = n;
        }
      }
      if (e = $a, f = Wa, Wa = null, e !== null && ($a = null, f === null && (f = []), l !== null))
        for (c = 0; c < e.length; c++)
          u = (0, e[c])(
            f
          ), u !== void 0 && l.finished.finally(u);
      (kt & 3) !== 0 && _f(), It(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Tf ? Je++ : (Je = 0, Tf = t) : (Je = 0, Tf = null), we(0);
    }
  }
  function wd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, De(t)));
  }
  function _f() {
    return wa !== null && (wa.skipTransition(), wa = null), Gc(), jc(), Xc(), Qc();
  }
  function Qc() {
    if (bl !== 5) return !1;
    var l = Bt, t = xc;
    xc = 0;
    var u = Wf(kt), a = U.T, e = G.p;
    try {
      G.p = 32 > u ? 32 : u, U.T = null, u = qc, qc = null;
      var n = Bt, f = kt;
      if (bl = 0, ra = Bt = null, kt = 0, (ul & 6) !== 0) throw Error(r(331));
      var i = ul;
      if (ul |= 4, Hd(n.current), Cd(
        n,
        n.current,
        f,
        u
      ), ul = i, we(0, !1), dt && typeof dt.onPostCommitFiberRoot == "function")
        try {
          dt.onPostCommitFiberRoot(de, n);
        } catch {
        }
      return !0;
    } finally {
      G.p = e, U.T = a, wd(l, t);
    }
  }
  function $d(l, t, u) {
    t = At(u, t), t = ec(l.stateNode, t, 2), l = Cu(l, t, 2), l !== null && (se(l, 2), It(l));
  }
  function ol(l, t, u) {
    if (l.tag === 3)
      $d(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          $d(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Bu === null || !Bu.has(a))) {
            l = At(u, l), u = Lv(2), a = Cu(t, u, 2), a !== null && (Kv(
              u,
              a,
              t,
              l
            ), se(a, 2), It(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vc(l, t, u) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Zy();
      var e = /* @__PURE__ */ new Set();
      a.set(t, e);
    } else
      e = a.get(t), e === void 0 && (e = /* @__PURE__ */ new Set(), a.set(t, e));
    e.has(u) || (Hc = !0, e.add(u), l = ky.bind(null, l, t, u), t.then(l, l));
  }
  function ky(l, t, u) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, rl === l && ($ & u) === u && ((Ol === 4 || Ol === 3 && ($ & 62914560) === $ && 300 > vt() - hf) && (ul & 2) === 0 ? ka(l, 0) : rf |= u, Ja === $ && (Ja = 0)), It(l);
  }
  function Wd(l, t) {
    t === 0 && (t = xo()), l = Pu(l, t), l !== null && (se(l, t), It(l));
  }
  function Iy(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), Wd(l, u);
  }
  function Py(l, t) {
    var u = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, e = l.memoizedState;
        e !== null && (u = e.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), Wd(l, u);
  }
  function lr(l, t) {
    return Kf(l, t);
  }
  var Pa = null, le = null, Zc = !1, Of = !1, Lc = !1, ju = 0;
  function It(l) {
    l !== le && l.next === null && (le === null ? Pa = le = l : le = le.next = l), Of = !0, Zc || (Zc = !0, ur());
  }
  function we(l, t) {
    if (!Lc && Of) {
      Lc = !0;
      do
        for (var u = !1, a = Pa; a !== null; ) {
          if (l !== 0) {
            var e = a.pendingLanes;
            if (e === 0) var n = 0;
            else {
              var f = a.suspendedLanes, i = a.pingedLanes;
              n = (1 << 31 - mt(42 | l) + 1) - 1, n &= e & ~(f & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, Pd(a, n));
          } else
            n = $, n = yn(
              a,
              a === rl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || me(a, n) || (u = !0, Pd(a, n));
          a = a.next;
        }
      while (u);
      Lc = !1;
    }
  }
  function tr() {
    Fd();
  }
  function Fd() {
    Of = Zc = !1;
    var l = 0;
    ju !== 0 && sr() && (l = ju);
    for (var t = vt(), u = null, a = Pa; a !== null; ) {
      var e = a.next, n = kd(a, t);
      n === 0 ? (a.next = null, u === null ? Pa = e : u.next = e, e === null && (le = u)) : (u = a, (l !== 0 || (n & 3) !== 0) && (Of = !0)), a = e;
    }
    bl !== 0 && bl !== 5 || we(l), ju !== 0 && (ju = 0);
  }
  function kd(l, t) {
    for (var u = l.suspendedLanes, a = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - mt(n), i = 1 << f, c = e[f];
      c === -1 ? ((i & u) === 0 || (i & a) !== 0) && (e[f] = Ts(i, t)) : c <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = rl, u = $, u = yn(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, u === 0 || l === t && (cl === 2 || cl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Jf(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || me(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (a !== null && Jf(a), Wf(u)) {
        case 2:
        case 8:
          u = Ro;
          break;
        case 32:
          u = vn;
          break;
        case 268435456:
          u = Ho;
          break;
        default:
          u = vn;
      }
      return a = Id.bind(null, l), u = Kf(u, a), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return a !== null && a !== null && Jf(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function Id(l, t) {
    if (bl !== 0 && bl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (_f() && l.callbackNode !== u)
      return null;
    var a = $;
    return a = yn(
      l,
      l === rl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Bd(l, a, t), kd(l, vt()), l.callbackNode != null && l.callbackNode === u ? Id.bind(null, l) : null);
  }
  function Pd(l, t) {
    if (_f()) return null;
    Bd(l, t, !0);
  }
  function ur() {
    rr(function() {
      (ul & 6) !== 0 ? Kf(
        Uo,
        tr
      ) : Fd();
    });
  }
  function Kc() {
    if (ju === 0) {
      var l = na;
      l === 0 && (l = dn, dn <<= 1, (dn & 261888) === 0 && (dn = 256)), ju = l;
    }
    return ju;
  }
  function lm(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Tn(l);
  }
  function ar(l, t, u, a, e) {
    if (t === "submit" && u && u.stateNode === e) {
      var n = lm(
        (e[tt] || null).action
      ), f = a.submitter;
      f && (t = (t = f[tt] || null) ? lm(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var i = new _n(
        "action",
        "action",
        null,
        a,
        e
      );
      l.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ju !== 0) {
                  var c = new FormData(e, f);
                  Pi(
                    u,
                    {
                      pending: !0,
                      data: c,
                      method: e.method,
                      action: n
                    },
                    null,
                    c
                  );
                }
              } else
                typeof n == "function" && (i.preventDefault(), c = new FormData(e, f), Pi(
                  u,
                  {
                    pending: !0,
                    data: c,
                    method: e.method,
                    action: n
                  },
                  n,
                  c
                ));
            },
            currentTarget: e
          }
        ]
      });
    }
  }
  for (var Jc = 0; Jc < gi.length; Jc++) {
    var wc = gi[Jc], er = wc.toLowerCase(), nr = wc[0].toUpperCase() + wc.slice(1);
    pt(
      er,
      "on" + nr
    );
  }
  pt(N0, "onAnimationEnd"), pt(D0, "onAnimationIteration"), pt(M0, "onAnimationStart"), pt("dblclick", "onDoubleClick"), pt("focusin", "onFocus"), pt("focusout", "onBlur"), pt(yy, "onTransitionRun"), pt(ry, "onTransitionStart"), pt(hy, "onTransitionCancel"), pt(C0, "onTransitionEnd"), za("onMouseEnter", ["mouseout", "mouseover"]), za("onMouseLeave", ["mouseout", "mouseover"]), za("onPointerEnter", ["pointerout", "pointerover"]), za("onPointerLeave", ["pointerout", "pointerover"]), Fu(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Fu(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Fu("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Fu(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Fu(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Fu(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var $e = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), fr = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($e)
  );
  function tm(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var a = l[u], e = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var i = a[f], c = i.instance, s = i.currentTarget;
            if (i = i.listener, c !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = s;
            try {
              n(e);
            } catch (T) {
              Nn(T);
            }
            e.currentTarget = null, n = c;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (i = a[f], c = i.instance, s = i.currentTarget, i = i.listener, c !== n && e.isPropagationStopped())
              break l;
            n = i, e.currentTarget = s;
            try {
              n(e);
            } catch (T) {
              Nn(T);
            }
            e.currentTarget = null, n = c;
          }
      }
    }
  }
  function w(l, t) {
    var u = t[Xo];
    u === void 0 && (u = t[Xo] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    u.has(a) || (um(t, l, 2, !1), u.add(a));
  }
  function $c(l, t, u) {
    var a = 0;
    t && (a |= 4), um(
      u,
      l,
      a,
      t
    );
  }
  var Af = "_reactListening" + Math.random().toString(36).slice(2);
  function Wc(l) {
    if (!l[Af]) {
      l[Af] = !0, Zo.forEach(function(u) {
        u !== "selectionchange" && (fr.has(u) || $c(u, !1, l), $c(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Af] || (t[Af] = !0, $c("selectionchange", !1, t));
    }
  }
  function um(l, t, u, a) {
    switch (Km(t)) {
      case 2:
        var e = Ir;
        break;
      case 8:
        e = Pr;
        break;
      default:
        e = ho;
    }
    u = e.bind(
      null,
      t,
      u,
      l
    ), e = void 0, !ai || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (e = !0), a ? e !== void 0 ? l.addEventListener(t, u, {
      capture: !0,
      passive: e
    }) : l.addEventListener(t, u, !0) : e !== void 0 ? l.addEventListener(t, u, {
      passive: e
    }) : l.addEventListener(t, u, !1);
  }
  function Fc(l, t, u, a, e) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var i = a.stateNode.containerInfo;
          if (i === e) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var c = f.tag;
              if ((c === 3 || c === 4) && f.stateNode.containerInfo === e)
                return;
              f = f.return;
            }
          for (; i !== null; ) {
            if (f = Wu(i), f === null) return;
            if (c = f.tag, c === 5 || c === 6 || c === 26 || c === 27) {
              a = n = f;
              continue l;
            }
            i = i.parentNode;
          }
        }
        a = a.return;
      }
    u0(function() {
      var s = n, T = ti(u), b = [];
      l: {
        var d = U0.get(l);
        if (d !== void 0) {
          var h = _n, _ = l;
          switch (l) {
            case "keypress":
              if (bn(u) === 0) break l;
            case "keydown":
            case "keyup":
              h = Ls;
              break;
            case "focusin":
              _ = "focus", h = ii;
              break;
            case "focusout":
              _ = "blur", h = ii;
              break;
            case "beforeblur":
            case "afterblur":
              h = ii;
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
              h = n0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = Hs;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = Ws;
              break;
            case N0:
            case D0:
            case M0:
              h = qs;
              break;
            case C0:
              h = ks;
              break;
            case "scroll":
            case "scrollend":
              h = Us;
              break;
            case "wheel":
              h = Ps;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = Bs;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = i0;
              break;
            case "submit":
              h = ws;
              break;
            case "toggle":
            case "beforetoggle":
              h = ty;
          }
          var D = (t & 4) !== 0, Z = !D && (l === "scroll" || l === "scrollend"), m = D ? d !== null ? d + "Capture" : null : d;
          D = [];
          for (var o = s, y; o !== null; ) {
            var E = o;
            if (y = E.stateNode, E = E.tag, E !== 5 && E !== 26 && E !== 27 || y === null || m === null || (E = he(o, m), E != null && D.push(
              We(o, E, y)
            )), Z) break;
            o = o.return;
          }
          0 < D.length && (d = new h(
            d,
            _,
            null,
            u,
            T
          ), b.push({ event: d, listeners: D }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", d = l === "mouseout" || l === "pointerout", h && u !== li && (_ = u.relatedTarget || u.fromElement) && (Wu(_) || _[Ta]))
            break l;
          (d || h) && (_ = T.window === T ? T : (h = T.ownerDocument) ? h.defaultView || h.parentWindow : window, d ? (h = u.relatedTarget || u.toElement, d = s, h = h ? Wu(h) : null, h !== null && (Z = Q(h), D = h.tag, h !== Z || D !== 5 && D !== 27 && D !== 6) && (h = null)) : (d = null, h = s), d !== h && (D = n0, E = "onMouseLeave", m = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (D = i0, E = "onPointerLeave", m = "onPointerEnter", o = "pointer"), Z = d == null ? _ : re(d), y = h == null ? _ : re(h), _ = new D(
            E,
            o + "leave",
            d,
            u,
            T
          ), _.target = Z, _.relatedTarget = y, E = null, Wu(T) === s && (D = new D(
            m,
            o + "enter",
            h,
            u,
            T
          ), D.target = y, D.relatedTarget = Z, E = D), Z = E, D = d && h ? $l(
            d,
            h,
            ir
          ) : null, d !== null && am(
            b,
            _,
            d,
            D,
            !1
          ), h !== null && Z !== null && am(
            b,
            Z,
            h,
            D,
            !0
          )));
        }
        l: {
          if (d = s ? re(s) : window, h = d.nodeName && d.nodeName.toLowerCase(), h === "select" || h === "input" && d.type === "file")
            var N = r0;
          else if (s0(d))
            if (h0)
              N = dy;
            else {
              N = oy;
              var W = cy;
            }
          else
            h = d.nodeName, !h || h.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? s && Pf(s.elementType) && (N = r0) : N = vy;
          if (N && (N = N(l, s))) {
            y0(
              b,
              N,
              u,
              T
            );
            break l;
          }
          W && W(l, d, s);
        }
        switch (W = s ? re(s) : window, l) {
          case "focusin":
            (s0(W) || W.contentEditable === "true") && (Ma = W, yi = s, Oe = null);
            break;
          case "focusout":
            Oe = yi = Ma = null;
            break;
          case "mousedown":
            ri = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ri = !1, O0(b, u, T);
            break;
          case "selectionchange":
            if (sy) break;
          case "keydown":
          case "keyup":
            O0(b, u, T);
        }
        var R;
        if (oi)
          l: {
            switch (l) {
              case "compositionstart":
                var x = "onCompositionStart";
                break l;
              case "compositionend":
                x = "onCompositionEnd";
                break l;
              case "compositionupdate":
                x = "onCompositionUpdate";
                break l;
            }
            x = void 0;
          }
        else
          Da ? d0(l, u) && (x = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (x = "onCompositionStart");
        x && (c0 && u.locale !== "ko" && (Da || x !== "onCompositionStart" ? x === "onCompositionEnd" && Da && (R = a0()) : (Eu = T, ei = "value" in Eu ? Eu.value : Eu.textContent, Da = !0)), W = Nf(s, x), 0 < W.length && (x = new f0(
          x,
          l,
          null,
          u,
          T
        ), b.push({ event: x, listeners: W }), R ? x.data = R : (R = m0(u), R !== null && (x.data = R)))), (R = ay ? ey(l, u) : ny(l, u)) && (x = Nf(s, "onBeforeInput"), 0 < x.length && (W = new f0(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          T
        ), b.push({
          event: W,
          listeners: x
        }), W.data = R)), ar(
          b,
          l,
          s,
          u,
          T
        );
      }
      tm(b, t);
    });
  }
  function We(l, t, u) {
    return {
      instance: l,
      listener: t,
      currentTarget: u
    };
  }
  function Nf(l, t) {
    for (var u = t + "Capture", a = []; l !== null; ) {
      var e = l, n = e.stateNode;
      if (e = e.tag, e !== 5 && e !== 26 && e !== 27 || n === null || (e = he(l, u), e != null && a.unshift(
        We(l, e, n)
      ), e = he(l, t), e != null && a.push(
        We(l, e, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function ir(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function am(l, t, u, a, e) {
    for (var n = t._reactName, f = []; u !== null && u !== a; ) {
      var i = u, c = i.alternate, s = i.stateNode;
      if (i = i.tag, c !== null && c === a) break;
      i !== 5 && i !== 26 && i !== 27 || s === null || (c = s, e ? (s = he(u, n), s != null && f.unshift(
        We(u, s, c)
      )) : e || (s = he(u, n), s != null && f.push(
        We(u, s, c)
      ))), u = u.return;
    }
    f.length !== 0 && l.push({ event: t, listeners: f });
  }
  var cr = /\r\n?/g, or = /\u0000|\uFFFD/g;
  function em(l) {
    return (typeof l == "string" ? l : "" + l).replace(cr, `
`).replace(or, "");
  }
  function nm(l, t) {
    return t = em(t), em(l) === t;
  }
  function vl(l, t, u, a, e, n) {
    switch (u) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Oa(l, "" + a);
        else return;
        break;
      case "className":
        Sn(l, "class", a);
        break;
      case "tabIndex":
        Sn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Sn(l, u, a);
        break;
      case "style":
        l0(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Sn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || u !== "href")) {
          l.removeAttribute(u);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = Tn(a), l.setAttribute(u, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (u === "formAction" ? (t !== "input" && vl(l, t, "name", e.name, e, null), vl(
            l,
            t,
            "formEncType",
            e.formEncType,
            e,
            null
          ), vl(
            l,
            t,
            "formMethod",
            e.formMethod,
            e,
            null
          ), vl(
            l,
            t,
            "formTarget",
            e.formTarget,
            e,
            null
          )) : (vl(l, t, "encType", e.encType, e, null), vl(l, t, "method", e.method, e, null), vl(l, t, "target", e.target, e, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = Tn(a), l.setAttribute(u, a);
        break;
      case "onClick":
        a != null && (l.onclick = Vt);
        return;
      case "onScroll":
        a != null && w("scroll", l);
        return;
      case "onScrollEnd":
        a != null && w("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(r(60));
            (n != null ? n.__html : void 0) !== u && (l.innerHTML = u);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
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
          l.removeAttribute("xlink:href");
          break;
        }
        u = Tn(a), l.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(u, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(u) : l.setAttribute(u, a);
        break;
      case "popover":
        w("beforetoggle", l), w("toggle", l), gn(l, "popover", a);
        break;
      case "xlinkActuate":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        uu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        uu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        uu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        uu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        gn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = Ms.get(u) || u, gn(l, u, a);
        else return;
    }
    P = !0;
  }
  function kc(l, t, u, a, e, n) {
    switch (u) {
      case "style":
        l0(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(r(60));
            (n != null ? n.__html : void 0) !== u && (l.innerHTML = u);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Oa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && w("scroll", l);
        return;
      case "onScrollEnd":
        a != null && w("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Vt);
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
        if (!Lo.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (e = u.endsWith("Capture"), n = u.slice(2, e ? u.length - 7 : void 0), t = l[tt] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof a == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, a, e);
              break l;
            }
            P = !0, u in l ? l[u] = a : a === !0 ? l.setAttribute(u, "") : gn(l, u, a);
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
        w("error", l), w("load", l);
        var a = !1, e = !1, n;
        for (n in u)
          if (u.hasOwnProperty(n)) {
            var f = u[n];
            if (f != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  vl(l, t, n, f, u, null);
              }
          }
        e && vl(l, t, "srcSet", u.srcSet, u, null), a && vl(l, t, "src", u.src, u, null);
        return;
      case "input":
        w("invalid", l);
        var i = n = f = e = null, c = null, s = null;
        for (a in u)
          if (u.hasOwnProperty(a)) {
            var T = u[a];
            if (T != null)
              switch (a) {
                case "name":
                  e = T;
                  break;
                case "type":
                  f = T;
                  break;
                case "checked":
                  c = T;
                  break;
                case "defaultChecked":
                  s = T;
                  break;
                case "value":
                  n = T;
                  break;
                case "defaultValue":
                  i = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(r(137, t));
                  break;
                default:
                  vl(l, t, a, T, u, null);
              }
          }
        Fo(
          l,
          n,
          i,
          c,
          s,
          f,
          e,
          !1
        );
        return;
      case "select":
        w("invalid", l), a = f = n = null;
        for (e in u)
          if (u.hasOwnProperty(e) && (i = u[e], i != null))
            switch (e) {
              case "value":
                n = i;
                break;
              case "defaultValue":
                f = i;
                break;
              case "multiple":
                a = i;
              default:
                vl(l, t, e, i, u, null);
            }
        t = n, u = f, l.multiple = !!a, t != null ? _a(l, !!a, t, !1) : u != null && _a(l, !!a, u, !0);
        return;
      case "textarea":
        w("invalid", l), n = e = a = null;
        for (f in u)
          if (u.hasOwnProperty(f) && (i = u[f], i != null))
            switch (f) {
              case "value":
                a = i;
                break;
              case "defaultValue":
                e = i;
                break;
              case "children":
                n = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(r(91));
                break;
              default:
                vl(l, t, f, i, u, null);
            }
        Io(l, a, e, n);
        return;
      case "option":
        for (c in u)
          if (u.hasOwnProperty(c) && (a = u[c], a != null))
            switch (c) {
              case "selected":
                l.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                vl(l, t, c, a, u, null);
            }
        return;
      case "dialog":
        w("beforetoggle", l), w("toggle", l), w("cancel", l), w("close", l);
        break;
      case "iframe":
      case "object":
        w("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < $e.length; a++)
          w($e[a], l);
        break;
      case "image":
        w("error", l), w("load", l);
        break;
      case "details":
        w("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        w("error", l), w("load", l);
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
        for (s in u)
          if (u.hasOwnProperty(s) && (a = u[s], a != null))
            switch (s) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                vl(l, t, s, a, u, null);
            }
        return;
      default:
        if (Pf(t)) {
          for (T in u)
            u.hasOwnProperty(T) && (a = u[T], a !== void 0 && kc(
              l,
              t,
              T,
              a,
              u,
              void 0
            ));
          return;
        }
    }
    for (i in u)
      u.hasOwnProperty(i) && (a = u[i], a != null && vl(l, t, i, a, u, null));
  }
  var vr = {};
  function dr(l, t, u, a) {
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
        var e = null, n = null, f = null, i = null, c = null, s = null, T = null;
        for (h in u) {
          var b = u[h];
          if (u.hasOwnProperty(h) && b != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                c = b;
              default:
                a.hasOwnProperty(h) || vl(l, t, h, null, a, b);
            }
        }
        for (var d in a) {
          var h = a[d];
          if (b = u[d], a.hasOwnProperty(d) && (h != null || b != null))
            switch (d) {
              case "type":
                h !== b && (P = !0), n = h;
                break;
              case "name":
                h !== b && (P = !0), e = h;
                break;
              case "checked":
                h !== b && (P = !0), s = h;
                break;
              case "defaultChecked":
                h !== b && (P = !0), T = h;
                break;
              case "value":
                h !== b && (P = !0), f = h;
                break;
              case "defaultValue":
                h !== b && (P = !0), i = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(r(137, t));
                break;
              default:
                h !== b && vl(
                  l,
                  t,
                  d,
                  h,
                  a,
                  b
                );
            }
        }
        kf(
          l,
          f,
          i,
          c,
          s,
          T,
          n,
          e
        );
        return;
      case "select":
        h = f = i = d = null;
        for (n in u)
          if (c = u[n], u.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = c;
              default:
                a.hasOwnProperty(n) || vl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  c
                );
            }
        for (e in a)
          if (n = a[e], c = u[e], a.hasOwnProperty(e) && (n != null || c != null))
            switch (e) {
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
                  e,
                  n,
                  a,
                  c
                );
            }
        t = i, u = f, a = h, d != null ? _a(l, !!u, d, !1) : !!a != !!u && (t != null ? _a(l, !!u, t, !0) : _a(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        h = d = null;
        for (i in u)
          if (e = u[i], u.hasOwnProperty(i) && e != null && !a.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                vl(l, t, i, null, a, e);
            }
        for (f in a)
          if (e = a[f], n = u[f], a.hasOwnProperty(f) && (e != null || n != null))
            switch (f) {
              case "value":
                e !== n && (P = !0), d = e;
                break;
              case "defaultValue":
                e !== n && (P = !0), h = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(r(91));
                break;
              default:
                e !== n && vl(l, t, f, e, a, n);
            }
        ko(l, d, h);
        return;
      case "option":
        for (var _ in u)
          if (d = u[_], u.hasOwnProperty(_) && d != null && !a.hasOwnProperty(_))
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
                  a,
                  d
                );
            }
        for (c in a)
          if (d = a[c], h = u[c], a.hasOwnProperty(c) && d !== h && (d != null || h != null))
            switch (c) {
              case "selected":
                d !== h && (P = !0), l.selected = d && typeof d != "function" && typeof d != "symbol";
                break;
              default:
                vl(
                  l,
                  t,
                  c,
                  d,
                  a,
                  h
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
        for (var D in u)
          d = u[D], u.hasOwnProperty(D) && d != null && !a.hasOwnProperty(D) && vl(l, t, D, null, a, d);
        for (s in a)
          if (d = a[s], h = u[s], a.hasOwnProperty(s) && d !== h && (d != null || h != null))
            switch (s) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null)
                  throw Error(r(137, t));
                break;
              default:
                vl(
                  l,
                  t,
                  s,
                  d,
                  a,
                  h
                );
            }
        return;
      default:
        if (Pf(t)) {
          for (var Z in u)
            d = u[Z], u.hasOwnProperty(Z) && d !== void 0 && !a.hasOwnProperty(Z) && kc(
              l,
              t,
              Z,
              void 0,
              a,
              d
            );
          for (T in a)
            d = a[T], h = u[T], !a.hasOwnProperty(T) || d === h || d === void 0 && h === void 0 || kc(
              l,
              t,
              T,
              d,
              a,
              h
            );
          return;
        }
    }
    for (var m in u)
      d = u[m], u.hasOwnProperty(m) && d != null && !a.hasOwnProperty(m) && vl(l, t, m, null, a, d);
    for (b in a)
      d = a[b], h = u[b], !a.hasOwnProperty(b) || d === h || d == null && h == null || vl(l, t, b, d, a, h);
  }
  function fm(l) {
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
  function mr() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), a = 0; a < u.length; a++) {
        var e = u[a], n = e.transferSize, f = e.initiatorType, i = e.duration;
        if (n && i && fm(f)) {
          for (f = 0, i = e.responseEnd, a += 1; a < u.length; a++) {
            var c = u[a], s = c.startTime;
            if (s > i) break;
            var T = c.transferSize, b = c.initiatorType;
            T && fm(b) && (c = c.responseEnd, f += T * (c < i ? 1 : (i - s) / (c - s)));
          }
          if (--a, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Ic = null, Pc = null;
  function Fe(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function im(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function cm(l, t) {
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
  function om(l, t, u, a) {
    return u = Fe(
      u
    ).createElement(l), u[Xl] = a, u[tt] = t, Kl(u, l, t), ql(u), u;
  }
  function lo(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var to = null;
  function sr() {
    var l = window.event;
    return l && l.type === "popstate" ? l === to ? !1 : (to = l, !0) : (to = null, !1);
  }
  var uo = typeof setTimeout == "function" ? setTimeout : void 0, yr = typeof clearTimeout == "function" ? clearTimeout : void 0, vm = typeof Promise == "function" ? Promise : void 0, dm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : uo, rr = typeof queueMicrotask == "function" ? queueMicrotask : typeof vm < "u" ? function(l) {
    return vm.resolve(null).then(l).catch(hr);
  } : uo;
  function hr(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Xu(l) {
    return l === "head";
  }
  function mm(l, t) {
    var u = t, a = 0;
    do {
      var e = u.nextSibling;
      if (l.removeChild(u), e && e.nodeType === 8)
        if (u = e.data, u === "/$" || u === "/&") {
          if (a === 0) {
            l.removeChild(e), ie(t);
            return;
          }
          a--;
        } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
          a++;
        else if (u === "html")
          vo(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, vo(u);
          for (var n = u.firstChild; n; ) {
            var f = n.nextSibling, i = n.nodeName;
            n[ye] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = f;
          }
        } else
          u === "body" && vo(l.ownerDocument.body);
      u = e;
    } while (u);
    ie(t);
  }
  function sm(l, t) {
    var u = l;
    l = 0;
    do {
      var a = u.nextSibling;
      if (u.nodeType === 1 ? t ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (t ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), a && a.nodeType === 8)
        if (u = a.data, u === "/$") {
          if (l === 0) break;
          l--;
        } else
          u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
      u = a;
    } while (u);
  }
  function ym(l, t, u) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, u != null && (l.style.viewTransitionClass = u), u = getComputedStyle(l), u.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var e = a = 0; e < t.length; e++) {
          var n = t[e];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + u.paddingTop, l.marginBottom = "-" + u.paddingBottom);
    }
  }
  function rm(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function gr(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function ao(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return gr(t, u, l);
  }
  function Sr(l) {
    return l.documentElement.clientHeight;
  }
  function Tr(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Er(l, t, u, a, e, n, f, i, c) {
    var s = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var T = s.startViewTransition({
        update: function() {
          var d = s.defaultView, h = d.navigation && d.navigation.transition, _ = s.fonts.status;
          a();
          var D = [];
          if (_ === "loaded" && (Sr(s), s.fonts.status === "loading" && D.push(s.fonts.ready)), _ = D.length, l !== null)
            for (var Z = l.suspenseyImages, m = 0, o = 0; o < Z.length; o++) {
              var y = Z[o];
              if (!y.complete) {
                var E = y.getBoundingClientRect();
                if (0 < E.bottom && 0 < E.right && E.top < d.innerHeight && E.left < d.innerWidth) {
                  if (m += Ym(y), m > Cf) {
                    D.length = _;
                    break;
                  }
                  y = new Promise(
                    Tr.bind(y)
                  ), D.push(y);
                }
              }
            }
          if (0 < D.length)
            return d = Promise.race([
              Promise.all(D),
              new Promise(function(N) {
                return setTimeout(N, 500);
              })
            ]).then(e, e), (h ? Promise.allSettled([h.finished, d]) : d).then(n, n);
          if (e(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: u
      });
      s.__reactViewTransition = T;
      var b = [];
      return T.ready.then(
        function() {
          for (var d = s.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < d.length; h++) {
            var _ = d[h], D = _.effect, Z = D.pseudoElement;
            if (Z != null && Z.startsWith("::view-transition")) {
              b.push(_), _ = D.getKeyframes();
              for (var m = Z = void 0, o = !0, y = 0; y < _.length; y++) {
                var E = _[y], N = E.width;
                if (Z === void 0) Z = N;
                else if (Z !== N) {
                  o = !1;
                  break;
                }
                if (N = E.height, m === void 0) m = N;
                else if (m !== N) {
                  o = !1;
                  break;
                }
                delete E.width, delete E.height, E.transform === "none" && delete E.transform;
              }
              o && Z !== void 0 && m !== void 0 && (D.setKeyframes(_), o = getComputedStyle(
                D.target,
                D.pseudoElement
              ), o.width !== Z || o.height !== m) && (o = _[0], o.width = Z, o.height = m, o = _[_.length - 1], o.width = Z, o.height = m, D.setKeyframes(_));
            }
          }
          f();
        },
        function(d) {
          s.__reactViewTransition === T && (s.__reactViewTransition = null);
          try {
            if (typeof d == "object" && d !== null)
              switch (d.name) {
                case "InvalidStateError":
                  (d.message === "View transition was skipped because document visibility state is hidden." || d.message === "Skipping view transition because document visibility state has become hidden." || d.message === "Skipping view transition because viewport size changed." || d.message === "Transition was aborted because of invalid state") && (d = null);
              }
            d !== null && c(d);
          } finally {
            a(), e(), f();
          }
        }
      ), T.finished.finally(function() {
        for (var d = 0; d < b.length; d++)
          b[d].cancel();
        s.__reactViewTransition === T && (s.__reactViewTransition = null), i();
      }), T;
    } catch {
      return a(), e(), f(), null;
    }
  }
  function ha(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ha.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : L({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ha.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), a = [], e = 0; e < u.length; e++) {
      var n = u[e].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(u[e]);
    }
    return a;
  }, ha.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function hm(l) {
    return {
      name: l,
      group: new ha("group", l),
      imagePair: new ha("image-pair", l),
      old: new ha("old", l),
      new: new ha("new", l)
    };
  }
  function Et(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Et.prototype.addEventListener = function(l, t, u) {
    var a = null, e = null;
    if (!(u != null && typeof u != "boolean" && (a = u.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Sm(n, l, t, u) === -1) {
        var f = this, i = t;
        u != null && typeof u != "boolean" && u.once === !0 && (i = function(c) {
          f.removeEventListener(
            l,
            t,
            u
          ), typeof t == "function" ? t.call(this, c) : t.handleEvent(c);
        }), a !== null && (e = f.removeEventListener.bind(
          f,
          l,
          t,
          u
        ), a.addEventListener("abort", e, { once: !0 }), e = a.removeEventListener.bind(a, "abort", e)), a = te(u), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: u,
          attachedListener: i,
          cleanup: e
        }), S(
          this._fragmentFiber.child,
          !1,
          br,
          l,
          i,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function br(l, t, u, a) {
    return il(l).addEventListener(
      t,
      u,
      a
    ), !1;
  }
  Et.prototype.removeEventListener = function(l, t, u) {
    var a = this._eventListeners;
    if (a !== null && (t = Sm(
      a,
      l,
      t,
      u
    ), t !== -1)) {
      var e = a[t];
      u = e.attachedListener;
      var n = e.cleanup;
      e = te(e.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        zr,
        l,
        u,
        e
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function zr(l, t, u, a) {
    return il(l).removeEventListener(
      t,
      u,
      a
    ), !1;
  }
  function te(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function gm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Sm(l, t, u, a) {
    if (l.length === 0) return -1;
    a = gm(a);
    for (var e = 0; e < l.length; e++) {
      var n = l[e];
      if (n.type === t && n.listener === u && gm(n.optionsOrUseCapture) === a)
        return e;
    }
    return -1;
  }
  Et.prototype.dispatchEvent = function(l) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = il(t);
    var u = this._eventListeners;
    if (u !== null && 0 < u.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (u)
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.addEventListener(
            n.type,
            n.attachedListener,
            te(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), u)
        for (e = 0; e < u.length; e++)
          n = u[e], a.removeEventListener(
            n.type,
            n.attachedListener,
            te(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, Et.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      Tm,
      l,
      void 0,
      void 0
    );
  };
  function Tm(l, t) {
    return l.tag === 6 ? !1 : (l = il(l), xr(l, t));
  }
  Et.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      eo,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !Tm(t[u], l); u--) ;
  };
  function eo(l, t) {
    return t.push(l), !1;
  }
  Et.prototype.blur = function() {
    var l = A(
      this._fragmentFiber
    );
    l !== null && (l = il(l), l = Fe(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      _r,
      l,
      void 0,
      void 0
    ));
  };
  function _r(l, t) {
    return l.tag === 6 ? !1 : (l = il(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Et.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      Or,
      l,
      void 0,
      void 0
    );
  };
  function Or(l, t) {
    return l.tag === 6 || (l = il(l), t.observe(l)), !1;
  }
  Et.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        Ar,
        l,
        void 0,
        void 0
      );
      for (var u = t = 0; u < Gt.length; u++) {
        var a = Gt[u];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Gt[t++] = a;
      }
      Gt.length = t;
    }
  };
  function Ar(l, t) {
    return l.tag === 6 || (l = il(l), t.unobserve(l)), !1;
  }
  var Gt = [], no = !1;
  function Nr(l, t, u) {
    Gt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), no || (no = !0, qr(function() {
      no = !1;
      var a = Gt;
      Gt = [];
      for (var e = 0; e < a.length; e++) {
        var n = a[e];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Et.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Dr,
      l,
      void 0,
      void 0
    ), l;
  };
  function Dr(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = il(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Et.prototype.getRootNode = function(l) {
    var t = A(
      this._fragmentFiber
    );
    return t === null ? this : il(t).getRootNode(l);
  }, Et.prototype.compareDocumentPosition = function(l) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    S(
      this._fragmentFiber.child,
      !1,
      eo,
      u,
      void 0,
      void 0
    );
    var a = il(t);
    if (u.length === 0) {
      if (u = a, ml(this._fragmentFiber)) {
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
      var e = a = u.compareDocumentPosition(l);
      return u === l ? e = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = zl(t)[1], u === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = il(u).compareDocumentPosition(
        l
      ), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = il(u[0]), e = il(u[u.length - 1]);
    var n = ml(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(l), i = e.compareDocumentPosition(l), c = f & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = a && n && f & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && e === l || c || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Mr(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Mr(l, t, u, a, e) {
    var n = Wu(e);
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
        return n = e.ownerDocument, e === n || e === n.documentElement || e === n.body;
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = $l(
      u,
      n,
      ct
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Hl,
      n,
      u
    ), n = it, it = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = $l(
      a,
      n,
      ct
    ), t === null ? t = !1 : (S(
      t,
      !0,
      wl,
      n,
      a
    ), n = it, Tl = it = null, t = n !== null)), t) : !1;
  }
  function Em(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Et.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(r(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      eo,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var a = zl(
        this._fragmentFiber
      );
      if (a = u ? a[1] || a[0] || A(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = il(a), Em(l, u);
        return;
      }
      if (a = il(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          u = "host" in a ? a.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = u ? t.length - 1 : 0; a !== (u ? -1 : t.length); ) {
      var e = t[a];
      e.tag === 6 ? (e = il(e), Em(e, u)) : il(e).scrollIntoView(l), a += u ? -1 : 1;
    }
  };
  function Cr(l, t) {
    return l = il(l), bm(l, t), !1;
  }
  function bm(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function zm(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.addEventListener(
          e.type,
          e.attachedListener,
          te(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      for (var f = 0, i = 0; i < Gt.length; i++) {
        var c = Gt[i];
        (c.fragmentInstance !== t || c.observer !== n || c.instance !== l) && (Gt[f++] = c);
      }
      Gt.length = f, n.observe(l);
    }), bm(l, t));
  }
  function Ur(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.removeEventListener(
          e.type,
          e.attachedListener,
          te(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      typeof n.rootMargin == "string" ? Nr(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function fo(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          fo(u), hn(u);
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
  function Rr(l, t, u, a) {
    for (; l.nodeType === 1; ) {
      var e = u;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[ye])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== e.rel || l.getAttribute("href") !== (e.href == null || e.href === "" ? null : e.href) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin) || l.getAttribute("title") !== (e.title == null ? null : e.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (e.src == null ? null : e.src) || l.getAttribute("type") !== (e.type == null ? null : e.type) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = e.name == null ? null : "" + e.name;
        if (e.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Ut(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Hr(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Ut(l.nextSibling), l === null)) return null;
    return l;
  }
  function _m(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ut(l.nextSibling), l === null)) return null;
    return l;
  }
  function io(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function co(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function pr(l, t) {
    var u = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || u.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), u.removeEventListener("DOMContentLoaded", a);
      };
      u.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Ut(l) {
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
  var oo = null;
  function Om(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return Ut(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Am(l) {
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
  function xr(l, t) {
    function u() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", u, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", u, !0);
    }
    return a;
  }
  function qr(l) {
    dm(function() {
      dm(function(t) {
        return l(t);
      });
    });
  }
  function Nm(l, t, u) {
    switch (t = Fe(u), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(r(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(r(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(r(454));
        return l;
      default:
        throw Error(r(451));
    }
  }
  function Dm(l, t, u) {
    for (var a in u) {
      var e = u[a];
      u.hasOwnProperty(a) && e != null && vl(l, t, a, null, vr, e);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Vt && (l.onclick = null), hn(l);
  }
  function vo(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    hn(l);
  }
  var Rt = /* @__PURE__ */ new Map(), Mm = /* @__PURE__ */ new Set();
  function ke(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var ru = G.d;
  G.d = {
    f: Yr,
    r: Br,
    D: Gr,
    C: jr,
    L: Xr,
    m: Qr,
    X: Zr,
    S: Vr,
    M: Lr
  };
  function Yr() {
    var l = ru.f(), t = Ef();
    return l || t;
  }
  function Br(l) {
    var t = Ea(l);
    t !== null && t.tag === 5 && t.type === "form" ? Uv(t) : ru.r(l);
  }
  var ue = typeof document > "u" ? null : document;
  function Cm(l, t, u) {
    var a = ue;
    if (a && typeof t == "string" && t) {
      var e = _t(t);
      e = 'link[rel="' + l + '"][href="' + e + '"]', typeof u == "string" && (e += '[crossorigin="' + u + '"]'), Mm.has(e) || (Mm.add(e), l = { rel: l, crossOrigin: u, href: t }, a.querySelector(e) === null && (t = a.createElement("link"), Kl(t, "link", l), ql(t), a.head.appendChild(t)));
    }
  }
  function Gr(l) {
    ru.D(l), Cm("dns-prefetch", l, null);
  }
  function jr(l, t) {
    ru.C(l, t), Cm("preconnect", l, t);
  }
  function Xr(l, t, u) {
    ru.L(l, t, u);
    var a = ue;
    if (a && l && t) {
      var e = 'link[rel="preload"][as="' + _t(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (e += '[imagesrcset="' + _t(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (e += '[imagesizes="' + _t(
        u.imageSizes
      ) + '"]')) : e += '[href="' + _t(l) + '"]';
      var n = e;
      switch (t) {
        case "style":
          n = ae(l);
          break;
        case "script":
          n = ee(l);
      }
      if (!(Rt.has(n) || (l = L(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Rt.set(n, l), a.querySelector(e) !== null || t === "style" && a.querySelector(Ie(n)) || t === "script" && a.querySelector(Pe(n))))) {
        var f = a.createElement("link");
        Kl(f, "link", l), t === "style" && (f[rn] = !0, f.onload = f.onerror = function() {
          Vo(f);
        }), ql(f), a.head.appendChild(f);
      }
    }
  }
  function Qr(l, t) {
    ru.m(l, t);
    var u = ue;
    if (u && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + _t(a) + '"][href="' + _t(l) + '"]', n = e;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ee(l);
      }
      if (!Rt.has(n) && (l = L({ rel: "modulepreload", href: l }, t), Rt.set(n, l), u.querySelector(e) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(Pe(n)))
              return;
        }
        a = u.createElement("link"), Kl(a, "link", l), ql(a), u.head.appendChild(a);
      }
    }
  }
  function Vr(l, t, u) {
    ru.S(l, t, u);
    var a = ue;
    if (a && l) {
      var e = ba(a).hoistableStyles, n = ae(l);
      t = t || "default";
      var f = e.get(n);
      if (!f) {
        var i = { loading: 0, preload: null };
        if (f = a.querySelector(
          Ie(n)
        ))
          i.loading = 5;
        else {
          l = L(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Rt.get(n)) && mo(l, u);
          var c = f = a.createElement("link");
          ql(c), Kl(c, "link", l), c._p = new Promise(function(s, T) {
            c.onload = s, c.onerror = T;
          }), c.addEventListener("load", function() {
            i.loading |= 1;
          }), c.addEventListener("error", function() {
            i.loading |= 2;
          }), i.loading |= 4, Df(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: i
        }, e.set(n, f);
      }
    }
  }
  function Zr(l, t) {
    ru.X(l, t);
    var u = ue;
    if (u && l) {
      var a = ba(u).hoistableScripts, e = ee(l), n = a.get(e);
      n || (n = u.querySelector(Pe(e)), n || (l = L({ src: l, async: !0 }, t), (t = Rt.get(e)) && so(l, t), n = u.createElement("script"), ql(n), Kl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function Lr(l, t) {
    ru.M(l, t);
    var u = ue;
    if (u && l) {
      var a = ba(u).hoistableScripts, e = ee(l), n = a.get(e);
      n || (n = u.querySelector(Pe(e)), n || (l = L({ src: l, async: !0, type: "module" }, t), (t = Rt.get(e)) && so(l, t), n = u.createElement("script"), ql(n), Kl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function Um(l, t, u, a) {
    var e = (e = gu.current) ? ke(e) : null;
    if (!e) throw Error(r(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = ae(u.href), t = ba(
          e
        ).hoistableStyles, a = t.get(u), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = ae(u.href);
          var n = ba(
            e
          ).hoistableStyles, f = n.get(l);
          if (f || (e = e.ownerDocument || e, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, f), (n = e.querySelector(
            Ie(l)
          )) ? n._p || (f.instance = n, f.state.loading = 5) : (n = Rt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Rt.set(l, n)), Kr(
            e,
            l,
            n,
            f.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = ee(u), t = ba(
          e
        ).hoistableScripts, a = t.get(u), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, l));
    }
  }
  function ae(l) {
    return 'href="' + _t(l) + '"';
  }
  function Ie(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Rm(l) {
    return L({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Kr(l, t, u, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[rn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[rn] = !0, t.onload = t.onerror = Vo.bind(null, t), Kl(t, "link", u), ql(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function ee(l) {
    return '[src="' + _t(l) + '"]';
  }
  function Pe(l) {
    return "script[async]" + l;
  }
  function Hm(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + _t(u.href) + '"]'
          );
          if (a)
            return t.instance = a, ql(a), a;
          var e = L({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), ql(a), Kl(a, "style", e), Df(a, u.precedence, l), t.instance = a;
        case "stylesheet":
          e = ae(u.href);
          var n = l.querySelector(
            Ie(e)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, ql(n), n;
          a = Rm(u), (e = Rt.get(e)) && mo(a, e), n = (l.ownerDocument || l).createElement("link"), ql(n);
          var f = n;
          return f._p = new Promise(function(i, c) {
            f.onload = i, f.onerror = c;
          }), Kl(n, "link", a), t.state.loading |= 4, Df(n, u.precedence, l), t.instance = n;
        case "script":
          return n = ee(u.src), (e = l.querySelector(
            Pe(n)
          )) ? (t.instance = e, ql(e), e) : (a = u, (e = Rt.get(n)) && (a = L({}, u), so(a, e)), l = l.ownerDocument || l, e = l.createElement("script"), ql(e), Kl(e, "link", a), l.head.appendChild(e), t.instance = e);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Df(a, u.precedence, l));
    return t.instance;
  }
  function Df(l, t, u) {
    for (var a = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), e = a.length ? a[a.length - 1] : null, n = e, f = 0; f < a.length; f++) {
      var i = a[f];
      if (i.dataset.precedence === t) n = i;
      else if (n !== e) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
  }
  function mo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function so(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Mf = null;
  function pm(l, t, u) {
    if (Mf === null) {
      var a = /* @__PURE__ */ new Map(), e = Mf = /* @__PURE__ */ new Map();
      e.set(u, a);
    } else
      e = Mf, a = e.get(u), a || (a = /* @__PURE__ */ new Map(), e.set(u, a));
    if (a.has(l)) return a;
    for (a.set(l, null), u = u.getElementsByTagName(l), e = 0; e < u.length; e++) {
      var n = u[e];
      if (!(n[ye] || n[Xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = l + f;
        var i = a.get(f);
        i ? i.push(n) : a.set(f, [n]);
      }
    }
    return a;
  }
  function yo(l, t, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Jr(l, t, u) {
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
  function xm(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function qm(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Ym(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Bm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Ym(t), l.suspenseyImages.push(t)), l = Wr.bind(l), t.decode().then(l, l));
  }
  function wr(l, t, u, a) {
    if (u.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var e = ae(a.href), n = t.querySelector(
          Ie(e)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, ql(n);
          return;
        }
        n = t.ownerDocument || t, a = Rm(a), (e = Rt.get(e)) && mo(a, e), n = n.createElement("link"), ql(n);
        var f = n;
        f._p = new Promise(function(i, c) {
          f.onload = i, f.onerror = c;
        }), Kl(n, "link", a), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = ln.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Cf = 0;
  function $r(l, t) {
    return l.stylesheets && l.count === 0 && Rf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var a = setTimeout(function() {
        if (l.stylesheets && Rf(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Cf === 0 && (Cf = 62500 * mr());
      var e = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Rf(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Cf ? 50 : 800) + t
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(e);
      };
    } : null;
  }
  function Gm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Rf(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Gm(this);
  }
  function Wr() {
    this.imgCount--, Gm(this);
  }
  var Uf = null;
  function Rf(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Uf = /* @__PURE__ */ new Map(), t.forEach(Fr, l), Uf = null, ln.call(l));
  }
  function Fr(l, t) {
    if (!(t.state.loading & 4)) {
      var u = Uf.get(l);
      if (u) var a = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Uf.set(l, u);
        for (var e = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < e.length; n++) {
          var f = e[n];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (u.set(f.dataset.precedence, f), a = f);
        }
        a && u.set(null, a);
      }
      e = t.instance, f = e.getAttribute("data-precedence"), n = u.get(f) || a, n === a && u.set(null, e), u.set(f, e), this.count++, a = ln.bind(this), e.addEventListener("load", a), e.addEventListener("error", a), n ? n.parentNode.insertBefore(e, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(e, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ne = {
    $$typeof: xl,
    Provider: null,
    Consumer: null,
    _currentValue: lu,
    _currentValue2: lu,
    _threadCount: 0
  };
  function kr(l, t, u, a, e, n, f, i, c) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wf(0), this.hiddenUpdates = wf(null), this.identifierPrefix = a, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function jm(l, t, u, a, e, n, f, i, c, s, T, b) {
    return l = new kr(
      l,
      t,
      u,
      f,
      c,
      s,
      T,
      b,
      i
    ), t = 1, n === !0 && (t |= 24), n = ut(3, null, null, t), l.current = n, n.stateNode = l, t = Mi(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: u,
      cache: t
    }, Hi(n), l;
  }
  function Xm(l) {
    return l ? (l = Ra, l) : Ra;
  }
  function Qm(l, t, u, a, e, n) {
    e = Xm(e), a.context === null ? a.context = e : a.pendingContext = e, a = Mu(t), a.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (a.callback = n), u = Cu(l, a, t), u !== null && (ft(u, l, t), Re(u, l, t));
  }
  function Vm(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function ro(l, t) {
    Vm(l, t), (l = l.alternate) && Vm(l, t);
  }
  function Zm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Pu(l, 67108864);
      t !== null && ft(t, l, 67108864), ro(l, 67108864);
    }
  }
  function Lm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Tt();
      t = $f(t);
      var u = Pu(l, t);
      u !== null && ft(u, l, t), ro(l, t);
    }
  }
  var fe = !0;
  function Ir(l, t, u, a) {
    var e = U.T;
    U.T = null;
    var n = G.p;
    try {
      G.p = 2, ho(l, t, u, a);
    } finally {
      G.p = n, U.T = e;
    }
  }
  function Pr(l, t, u, a) {
    var e = U.T;
    U.T = null;
    var n = G.p;
    try {
      G.p = 8, ho(l, t, u, a);
    } finally {
      G.p = n, U.T = e;
    }
  }
  function ho(l, t, u, a) {
    if (fe) {
      var e = go(a);
      if (e === null)
        Fc(
          l,
          t,
          a,
          Hf,
          u
        ), Jm(l, a);
      else if (t1(
        e,
        l,
        t,
        u,
        a
      ))
        a.stopPropagation();
      else if (Jm(l, a), t & 4 && -1 < l1.indexOf(l)) {
        for (; e !== null; ) {
          var n = Ea(e);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var f = $u(n.pendingLanes);
                  if (f !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; f; ) {
                      var c = 1 << 31 - mt(f);
                      i.entanglements[1] |= c, f &= ~c;
                    }
                    It(n), (ul & 6) === 0 && (gf = vt() + 500, we(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = Pu(n, 2), i !== null && ft(i, n, 2), Ef(), ro(n, 2);
            }
          if (n = go(a), n === null && Fc(
            l,
            t,
            a,
            Hf,
            u
          ), n === e) break;
          e = n;
        }
        e !== null && a.stopPropagation();
      } else
        Fc(
          l,
          t,
          a,
          null,
          u
        );
    }
  }
  function go(l) {
    return l = ti(l), So(l);
  }
  var Hf = null;
  function So(l) {
    if (Hf = null, l = Wu(l), l !== null) {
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
  function Km(l) {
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
        switch (ms()) {
          case Uo:
            return 2;
          case Ro:
            return 8;
          case vn:
          case ss:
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
  var To = !1, Qu = null, Vu = null, Zu = null, tn = /* @__PURE__ */ new Map(), un = /* @__PURE__ */ new Map(), Lu = [], l1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Jm(l, t) {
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
        Zu = null;
        break;
      case "pointerover":
      case "pointerout":
        tn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        un.delete(t.pointerId);
    }
  }
  function an(l, t, u, a, e, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: u,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [e]
    }, t !== null && (t = Ea(t), t !== null && Zm(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l);
  }
  function t1(l, t, u, a, e) {
    switch (t) {
      case "focusin":
        return Qu = an(
          Qu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "dragenter":
        return Vu = an(
          Vu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "mouseover":
        return Zu = an(
          Zu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "pointerover":
        var n = e.pointerId;
        return tn.set(
          n,
          an(
            tn.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
      case "gotpointercapture":
        return n = e.pointerId, un.set(
          n,
          an(
            un.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
    }
    return !1;
  }
  function wm(l) {
    var t = Wu(l.target);
    if (t !== null) {
      var u = Q(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = dl(u), t !== null) {
            l.blockedOn = t, jo(l.priority, function() {
              Lm(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Nl(u), t !== null) {
            l.blockedOn = t, jo(l.priority, function() {
              Lm(u);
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
  function pf(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = go(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var a = new u.constructor(
          u.type,
          u
        );
        li = a, u.target.dispatchEvent(a), li = null;
      } else
        return t = Ea(u), t !== null && Zm(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function $m(l, t, u) {
    pf(l) && u.delete(t);
  }
  function u1() {
    To = !1, Qu !== null && pf(Qu) && (Qu = null), Vu !== null && pf(Vu) && (Vu = null), Zu !== null && pf(Zu) && (Zu = null), tn.forEach($m), un.forEach($m);
  }
  function xf(l, t) {
    l.blockedOn === t && (l.blockedOn = null, To || (To = !0, g.unstable_scheduleCallback(
      g.unstable_NormalPriority,
      u1
    )));
  }
  var qf = null;
  function Wm(l) {
    qf !== l && (qf = l, g.unstable_scheduleCallback(
      g.unstable_NormalPriority,
      function() {
        qf === l && (qf = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], a = l[t + 1], e = l[t + 2];
          if (typeof a != "function") {
            if (So(a || u) === null)
              continue;
            break;
          }
          var n = Ea(u);
          n !== null && (l.splice(t, 3), t -= 3, Pi(
            n,
            {
              pending: !0,
              data: e,
              method: u.method,
              action: a
            },
            a,
            e
          ));
        }
      }
    ));
  }
  function ie(l) {
    function t(c) {
      return xf(c, l);
    }
    Qu !== null && xf(Qu, l), Vu !== null && xf(Vu, l), Zu !== null && xf(Zu, l), tn.forEach(t), un.forEach(t);
    for (var u = 0; u < Lu.length; u++) {
      var a = Lu[u];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Lu.length && (u = Lu[0], u.blockedOn === null); )
      wm(u), u.blockedOn === null && Lu.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (a = 0; a < u.length; a += 3) {
        var e = u[a], n = u[a + 1], f = e[tt] || null;
        if (typeof n == "function")
          f || Wm(u);
        else if (f) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (e = n, f = n[tt] || null)
              i = f.formAction;
            else if (So(e) !== null) continue;
          } else i = f.action;
          typeof i == "function" ? u[a + 1] = i : (u.splice(a, 3), a -= 3), Wm(u);
        }
      }
  }
  function Fm() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(f) {
            return e = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      e !== null && (e(), e = null), a || setTimeout(u, 20);
    }
    function u() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, e = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(u, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), e !== null && (e(), e = null);
      };
    }
  }
  function Eo(l) {
    this._internalRoot = l;
  }
  Yf.prototype.render = Eo.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var u = t.current, a = Tt();
    Qm(u, a, l, t, null, null);
  }, Yf.prototype.unmount = Eo.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Qm(l.current, 2, null, l, null, null), Ef(), t[Ta] = null;
    }
  };
  function Yf(l) {
    this._internalRoot = l;
  }
  Yf.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Go();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < Lu.length && t !== 0 && t < Lu[u].priority; u++) ;
      Lu.splice(u, 0, l), u === 0 && wm(l);
    }
  };
  var km = Y.version;
  if (km !== "19.3.1")
    throw Error(
      r(
        527,
        km,
        "19.3.1"
      )
    );
  G.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(r(188)) : (l = Object.keys(l).join(","), Error(r(268, l)));
    return l = fl(t), l = l !== null ? C(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var a1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bf.isDisabled && Bf.supportsFiber)
      try {
        de = Bf.inject(
          a1
        ), dt = Bf;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!X(l)) throw Error(r(299));
    var u = !1, a = "", e = Xv, n = Qv, f = Vv;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = jm(
      l,
      1,
      !1,
      null,
      null,
      u,
      a,
      null,
      e,
      n,
      f,
      Fm
    ), l[Ta] = t.current, Wc(l), new Eo(t);
  }, nn.hydrateRoot = function(l, t, u) {
    if (!X(l)) throw Error(r(299));
    var a = !1, e = "", n = Xv, f = Qv, i = Vv, c = null;
    return u != null && (u.unstable_strictMode === !0 && (a = !0), u.identifierPrefix !== void 0 && (e = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (f = u.onCaughtError), u.onRecoverableError !== void 0 && (i = u.onRecoverableError), u.formState !== void 0 && (c = u.formState)), t = jm(
      l,
      1,
      !0,
      t,
      u ?? null,
      a,
      e,
      c,
      n,
      f,
      i,
      Fm
    ), t.context = Xm(null), u = t.current, a = Tt(), a = $f(a), e = Mu(a), e.callback = null, Cu(u, e, a), u = a, t.current.lanes = u, se(t, u), It(t), l[Ta] = t.current, Wc(l), new Yf(t);
  }, nn.version = "19.3.1", nn;
}
var cs;
function T1() {
  if (cs) return _o.exports;
  cs = 1;
  function g() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g);
      } catch (Y) {
        console.error(Y);
      }
  }
  return g(), _o.exports = S1(), _o.exports;
}
var E1 = T1();
const b1 = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:48px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 4px 14px #00000059}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;gap:2px}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:12px;line-height:16px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-btn{min-width:44px;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-stage{padding:10px 12px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:13px;line-height:18px;color:var(--mvu-muted)}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:12px;display:flex;flex-direction:column;gap:10px}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:20px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-meta{font-size:11px;color:var(--mvu-muted);margin-bottom:4px}.mvu-composer{display:flex;align-items:flex-end;gap:8px;padding:8px 12px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}";
function z1(g) {
  const [Y, M] = oe.useState(g.initialExpanded ?? !1), [r, X] = oe.useState(""), [Q, dl] = oe.useState(
    g.initialMessages ?? [
      {
        id: "m0-boot",
        role: "system",
        text: "MVU Core Studio M0 Shadow DOM Shell ready."
      }
    ]
  ), Nl = oe.useRef(null);
  oe.useEffect(() => {
    g.registerController({
      setExpanded: (S) => {
        var A;
        M(S), (A = g.onExpandChange) == null || A.call(g, S);
      }
    });
  }, [g.registerController, g.onExpandChange]), oe.useEffect(() => {
    if (!Y) return;
    const S = window.visualViewport;
    if (!S) return;
    let A = 0;
    const ml = () => {
      A = 0;
      const Dl = Nl.current;
      Dl && (Dl.style.height = `${Math.round(S.height)}px`, Dl.style.top = `${Math.round(S.offsetTop)}px`);
    }, zl = () => {
      A === 0 && (A = window.requestAnimationFrame(ml));
    };
    return ml(), S.addEventListener("resize", zl), S.addEventListener("scroll", zl), () => {
      S.removeEventListener("resize", zl), S.removeEventListener("scroll", zl), A !== 0 && window.cancelAnimationFrame(A);
    };
  }, [Y]);
  const al = (S) => {
    var A;
    M(S), (A = g.onExpandChange) == null || A.call(g, S);
  }, fl = () => {
    var A;
    const S = r.trim();
    S && (dl((ml) => [
      ...ml,
      { id: `msg-${Date.now()}-${ml.length}`, role: "user", text: S }
    ]), X(""), (A = g.onSend) == null || A.call(g, S));
  }, C = (S) => {
    o1({
      key: S.key,
      shiftKey: S.shiftKey,
      isComposing: S.nativeEvent.isComposing,
      keyCode: S.keyCode,
      isCoarsePointer: v1()
    }) && (S.preventDefault(), fl());
  };
  return Y ? /* @__PURE__ */ Fl.jsxs("div", { ref: Nl, className: "mvu-overlay", "data-mvu-overlay": "true", children: [
    /* @__PURE__ */ Fl.jsxs("header", { className: "mvu-header", children: [
      /* @__PURE__ */ Fl.jsxs("div", { className: "mvu-title-group", children: [
        /* @__PURE__ */ Fl.jsx("h1", { className: "mvu-title", children: "MVU Core Studio" }),
        /* @__PURE__ */ Fl.jsx("p", { className: "mvu-subtitle", children: g.hostLabel })
      ] }),
      /* @__PURE__ */ Fl.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn",
          "data-mvu-collapse": "true",
          onClick: () => al(!1),
          children: "返回酒馆"
        }
      )
    ] }),
    /* @__PURE__ */ Fl.jsx("section", { className: "mvu-stage", "data-mvu-stage": "true", children: g.stageSummary ?? "NeutralCardStage · M0 Probe Ready" }),
    /* @__PURE__ */ Fl.jsx("main", { className: "mvu-feed", "data-mvu-feed": "true", children: Q.map((S) => /* @__PURE__ */ Fl.jsxs("article", { className: "mvu-card", children: [
      /* @__PURE__ */ Fl.jsx("div", { className: "mvu-card-meta", children: S.role }),
      /* @__PURE__ */ Fl.jsx("div", { children: S.text })
    ] }, S.id)) }),
    /* @__PURE__ */ Fl.jsxs("footer", { className: "mvu-composer", children: [
      /* @__PURE__ */ Fl.jsx(
        "textarea",
        {
          className: "mvu-textarea",
          "data-mvu-input": "true",
          rows: 2,
          value: r,
          placeholder: "输入行动指令…",
          onChange: (S) => X(S.target.value),
          onKeyDown: C
        }
      ),
      /* @__PURE__ */ Fl.jsx(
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
  ] }) : /* @__PURE__ */ Fl.jsx(
    "button",
    {
      type: "button",
      className: "mvu-fab",
      "data-mvu-fab": "true",
      "aria-label": "Open MVU Core Studio",
      onClick: () => al(!0),
      children: "MVU"
    }
  );
}
function _1(g, Y) {
  const M = document.createElement("div");
  M.id = "mvu-core-studio-shadow-host", M.setAttribute("data-mvu-shadow-host", "true"), g.appendChild(M);
  const r = M.attachShadow({ mode: "open" }), X = document.createElement("style");
  X.textContent = b1, r.appendChild(X);
  const Q = document.createElement("div");
  Q.setAttribute("data-mvu-root", "true"), r.appendChild(Q);
  const dl = (C) => {
    C.stopPropagation();
  };
  M.addEventListener("keydown", dl, !1), M.addEventListener("keyup", dl, !1), M.addEventListener("keypress", dl, !1);
  let Nl = {
    setExpanded: () => {
    }
  };
  const al = E1.createRoot(Q);
  al.render(
    /* @__PURE__ */ Fl.jsx(
      z1,
      {
        ...Y,
        registerController: (C) => {
          Nl = C;
        }
      }
    )
  );
  let fl = !1;
  return {
    hostElement: M,
    shadowRoot: r,
    setExpanded(C) {
      fl || Nl.setExpanded(C);
    },
    dispose() {
      fl || (fl = !0, M.removeEventListener("keydown", dl, !1), M.removeEventListener("keyup", dl, !1), M.removeEventListener("keypress", dl, !1), al.unmount(), M.remove());
    }
  };
}
function D1() {
  if (typeof globalThis.AbortController != "function")
    return n1();
  const g = new globalThis.AbortController(), Y = /* @__PURE__ */ new Map();
  return {
    signal: {
      get aborted() {
        return g.signal.aborted;
      },
      get reason() {
        return g.signal.reason;
      },
      addEventListener(r, X) {
        const Q = () => X();
        Y.set(X, Q), g.signal.addEventListener("abort", Q, { once: !0 });
      },
      removeEventListener(r, X) {
        const Q = Y.get(X);
        Q && (g.signal.removeEventListener("abort", Q), Y.delete(X));
      }
    },
    abort(r) {
      g.abort(r);
    }
  };
}
function O1(g) {
  return g.eventTypes ?? g.event_types ?? {};
}
function A1(g, Y) {
  const M = f1, r = [];
  let X = 0, Q = !1;
  const dl = c1(), Nl = dl.formatSummary(dl.initialState()), al = Y ? _1(Y, {
    hostLabel: "SillyTavern Bridge (M0)",
    initialExpanded: !1,
    stageSummary: Nl
  }) : null, fl = (Tl) => {
    typeof g.setExtensionPrompt == "function" && g.setExtensionPrompt(M, Tl, 1, 0);
  }, C = (...Tl) => {
    const Hl = typeof Tl[0] == "string" ? Tl[0] : "normal", wl = !!Tl[2], $l = i1({
      dryRun: wl,
      rawType: Hl,
      quietReentrancyDepth: X
    });
    r.push({
      timestampMs: Date.now(),
      rawType: Hl,
      dryRun: wl,
      quietReentrancyDepth: X,
      skippedByGuard: $l,
      argTypes: Tl.map((L) => L === null ? "null" : typeof L)
    });
  }, S = () => {
    fl("");
  }, A = O1(g), ml = A.GENERATION_STARTED ?? "generation_started", zl = A.CHAT_CHANGED ?? "chat_id_changed";
  g.eventSource && (g.eventSource.on(ml, C), g.eventSource.on(zl, S));
  const Dl = async (Tl) => {
    X++;
    try {
      return await Tl();
    } finally {
      X--;
    }
  }, il = (Tl) => {
    if (!(Tl instanceof CustomEvent)) return;
    const Hl = Tl.detail;
    if (typeof Hl != "object" || Hl === null) return;
    const wl = "action" in Hl && typeof Hl.action == "string" ? Hl.action : "", ct = "value" in Hl && typeof Hl.value == "string" ? Hl.value : "";
    wl === "setPrompt" && fl(ct), wl === "getSnapshot" && document.dispatchEvent(
      new CustomEvent("mvu-core-studio:probe-response", {
        detail: {
          promptKey: M,
          disposed: Q,
          recordedGenerations: [...r]
        }
      })
    );
  };
  return typeof document < "u" && document.addEventListener("mvu-core-studio:probe-request", il), {
    promptKey: M,
    getRecordedGenerations: () => [...r],
    setPromptContext: fl,
    runWithQuietReentrancyGuard: Dl,
    dispose: () => {
      Q || (Q = !0, fl(""), g.eventSource && (typeof g.eventSource.removeListener == "function" ? (g.eventSource.removeListener(ml, C), g.eventSource.removeListener(zl, S)) : typeof g.eventSource.off == "function" && (g.eventSource.off(ml, C), g.eventSource.off(zl, S))), typeof document < "u" && document.removeEventListener("mvu-core-studio:probe-request", il), al == null || al.dispose());
    }
  };
}
let Gf = null;
function N1() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const g = window.SillyTavern;
  if (!g || typeof g.getContext != "function")
    return null;
  Gf && Gf.dispose();
  const Y = g.getContext();
  return Gf = A1(Y, document.body), Gf;
}
if (typeof window < "u" && typeof document < "u") {
  const g = () => {
    N1();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", g) : g();
}
export {
  N1 as bootHostSt,
  A1 as createHostStRuntime,
  D1 as createNativeAbortControllerAdapter
};

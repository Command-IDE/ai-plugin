var ea = Object.defineProperty;
var ta = (i, p, c) => p in i ? ea(i, p, { enumerable: !0, configurable: !0, writable: !0, value: c }) : i[p] = c;
var xe = (i, p, c) => ta(i, typeof p != "symbol" ? p + "" : p, c);
function ra(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Ht = { exports: {} }, rt = {}, Gt = { exports: {} }, T = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Er;
function aa() {
  if (Er) return T;
  Er = 1;
  var i = Symbol.for("react.element"), p = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), d = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), C = Symbol.for("react.provider"), j = Symbol.for("react.context"), I = Symbol.for("react.forward_ref"), _ = Symbol.for("react.suspense"), P = Symbol.for("react.memo"), k = Symbol.for("react.lazy"), y = Symbol.iterator;
  function z(a) {
    return a === null || typeof a != "object" ? null : (a = y && a[y] || a["@@iterator"], typeof a == "function" ? a : null);
  }
  var re = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, de = Object.assign, _e = {};
  function oe(a, u, O) {
    this.props = a, this.context = u, this.refs = _e, this.updater = O || re;
  }
  oe.prototype.isReactComponent = {}, oe.prototype.setState = function(a, u) {
    if (typeof a != "object" && typeof a != "function" && a != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, a, u, "setState");
  }, oe.prototype.forceUpdate = function(a) {
    this.updater.enqueueForceUpdate(this, a, "forceUpdate");
  };
  function m() {
  }
  m.prototype = oe.prototype;
  function E(a, u, O) {
    this.props = a, this.context = u, this.refs = _e, this.updater = O || re;
  }
  var ie = E.prototype = new m();
  ie.constructor = E, de(ie, oe.prototype), ie.isPureReactComponent = !0;
  var fe = Array.isArray, J = Object.prototype.hasOwnProperty, ne = { current: null }, me = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ve(a, u, O) {
    var N, F = {}, B = null, W = null;
    if (u != null) for (N in u.ref !== void 0 && (W = u.ref), u.key !== void 0 && (B = "" + u.key), u) J.call(u, N) && !me.hasOwnProperty(N) && (F[N] = u[N]);
    var L = arguments.length - 2;
    if (L === 1) F.children = O;
    else if (1 < L) {
      for (var $ = Array(L), X = 0; X < L; X++) $[X] = arguments[X + 2];
      F.children = $;
    }
    if (a && a.defaultProps) for (N in L = a.defaultProps, L) F[N] === void 0 && (F[N] = L[N]);
    return { $$typeof: i, type: a, key: B, ref: W, props: F, _owner: ne.current };
  }
  function je(a, u) {
    return { $$typeof: i, type: a.type, key: u, ref: a.ref, props: a.props, _owner: a._owner };
  }
  function Se(a) {
    return typeof a == "object" && a !== null && a.$$typeof === i;
  }
  function qe(a) {
    var u = { "=": "=0", ":": "=2" };
    return "$" + a.replace(/[=:]/g, function(O) {
      return u[O];
    });
  }
  var Te = /\/+/g;
  function se(a, u) {
    return typeof a == "object" && a !== null && a.key != null ? qe("" + a.key) : u.toString(36);
  }
  function le(a, u, O, N, F) {
    var B = typeof a;
    (B === "undefined" || B === "boolean") && (a = null);
    var W = !1;
    if (a === null) W = !0;
    else switch (B) {
      case "string":
      case "number":
        W = !0;
        break;
      case "object":
        switch (a.$$typeof) {
          case i:
          case p:
            W = !0;
        }
    }
    if (W) return W = a, F = F(W), a = N === "" ? "." + se(W, 0) : N, fe(F) ? (O = "", a != null && (O = a.replace(Te, "$&/") + "/"), le(F, u, O, "", function(X) {
      return X;
    })) : F != null && (Se(F) && (F = je(F, O + (!F.key || W && W.key === F.key ? "" : ("" + F.key).replace(Te, "$&/") + "/") + a)), u.push(F)), 1;
    if (W = 0, N = N === "" ? "." : N + ":", fe(a)) for (var L = 0; L < a.length; L++) {
      B = a[L];
      var $ = N + se(B, L);
      W += le(B, u, O, $, F);
    }
    else if ($ = z(a), typeof $ == "function") for (a = $.call(a), L = 0; !(B = a.next()).done; ) B = B.value, $ = N + se(B, L++), W += le(B, u, O, $, F);
    else if (B === "object") throw u = String(a), Error("Objects are not valid as a React child (found: " + (u === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : u) + "). If you meant to render a collection of children, use an array instead.");
    return W;
  }
  function Z(a, u, O) {
    if (a == null) return a;
    var N = [], F = 0;
    return le(a, N, "", "", function(B) {
      return u.call(O, B, F++);
    }), N;
  }
  function pe(a) {
    if (a._status === -1) {
      var u = a._result;
      u = u(), u.then(function(O) {
        (a._status === 0 || a._status === -1) && (a._status = 1, a._result = O);
      }, function(O) {
        (a._status === 0 || a._status === -1) && (a._status = 2, a._result = O);
      }), a._status === -1 && (a._status = 0, a._result = u);
    }
    if (a._status === 1) return a._result.default;
    throw a._result;
  }
  var x = { current: null }, he = { transition: null }, Oe = { ReactCurrentDispatcher: x, ReactCurrentBatchConfig: he, ReactCurrentOwner: ne };
  function be() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return T.Children = { map: Z, forEach: function(a, u, O) {
    Z(a, function() {
      u.apply(this, arguments);
    }, O);
  }, count: function(a) {
    var u = 0;
    return Z(a, function() {
      u++;
    }), u;
  }, toArray: function(a) {
    return Z(a, function(u) {
      return u;
    }) || [];
  }, only: function(a) {
    if (!Se(a)) throw Error("React.Children.only expected to receive a single React element child.");
    return a;
  } }, T.Component = oe, T.Fragment = c, T.Profiler = h, T.PureComponent = E, T.StrictMode = d, T.Suspense = _, T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Oe, T.act = be, T.cloneElement = function(a, u, O) {
    if (a == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
    var N = de({}, a.props), F = a.key, B = a.ref, W = a._owner;
    if (u != null) {
      if (u.ref !== void 0 && (B = u.ref, W = ne.current), u.key !== void 0 && (F = "" + u.key), a.type && a.type.defaultProps) var L = a.type.defaultProps;
      for ($ in u) J.call(u, $) && !me.hasOwnProperty($) && (N[$] = u[$] === void 0 && L !== void 0 ? L[$] : u[$]);
    }
    var $ = arguments.length - 2;
    if ($ === 1) N.children = O;
    else if (1 < $) {
      L = Array($);
      for (var X = 0; X < $; X++) L[X] = arguments[X + 2];
      N.children = L;
    }
    return { $$typeof: i, type: a.type, key: F, ref: B, props: N, _owner: W };
  }, T.createContext = function(a) {
    return a = { $$typeof: j, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, a.Provider = { $$typeof: C, _context: a }, a.Consumer = a;
  }, T.createElement = ve, T.createFactory = function(a) {
    var u = ve.bind(null, a);
    return u.type = a, u;
  }, T.createRef = function() {
    return { current: null };
  }, T.forwardRef = function(a) {
    return { $$typeof: I, render: a };
  }, T.isValidElement = Se, T.lazy = function(a) {
    return { $$typeof: k, _payload: { _status: -1, _result: a }, _init: pe };
  }, T.memo = function(a, u) {
    return { $$typeof: P, type: a, compare: u === void 0 ? null : u };
  }, T.startTransition = function(a) {
    var u = he.transition;
    he.transition = {};
    try {
      a();
    } finally {
      he.transition = u;
    }
  }, T.unstable_act = be, T.useCallback = function(a, u) {
    return x.current.useCallback(a, u);
  }, T.useContext = function(a) {
    return x.current.useContext(a);
  }, T.useDebugValue = function() {
  }, T.useDeferredValue = function(a) {
    return x.current.useDeferredValue(a);
  }, T.useEffect = function(a, u) {
    return x.current.useEffect(a, u);
  }, T.useId = function() {
    return x.current.useId();
  }, T.useImperativeHandle = function(a, u, O) {
    return x.current.useImperativeHandle(a, u, O);
  }, T.useInsertionEffect = function(a, u) {
    return x.current.useInsertionEffect(a, u);
  }, T.useLayoutEffect = function(a, u) {
    return x.current.useLayoutEffect(a, u);
  }, T.useMemo = function(a, u) {
    return x.current.useMemo(a, u);
  }, T.useReducer = function(a, u, O) {
    return x.current.useReducer(a, u, O);
  }, T.useRef = function(a) {
    return x.current.useRef(a);
  }, T.useState = function(a) {
    return x.current.useState(a);
  }, T.useSyncExternalStore = function(a, u, O) {
    return x.current.useSyncExternalStore(a, u, O);
  }, T.useTransition = function() {
    return x.current.useTransition();
  }, T.version = "18.3.1", T;
}
var nt = { exports: {} };
/**
 * @license React
 * react.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
nt.exports;
var Cr;
function na() {
  return Cr || (Cr = 1, function(i, p) {
    process.env.NODE_ENV !== "production" && function() {
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
      var c = "18.3.1", d = Symbol.for("react.element"), h = Symbol.for("react.portal"), C = Symbol.for("react.fragment"), j = Symbol.for("react.strict_mode"), I = Symbol.for("react.profiler"), _ = Symbol.for("react.provider"), P = Symbol.for("react.context"), k = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), z = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), de = Symbol.for("react.lazy"), _e = Symbol.for("react.offscreen"), oe = Symbol.iterator, m = "@@iterator";
      function E(e) {
        if (e === null || typeof e != "object")
          return null;
        var t = oe && e[oe] || e[m];
        return typeof t == "function" ? t : null;
      }
      var ie = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, fe = {
        transition: null
      }, J = {
        current: null,
        // Used to reproduce behavior of `batchedUpdates` in legacy mode.
        isBatchingLegacy: !1,
        didScheduleLegacyUpdate: !1
      }, ne = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, me = {}, ve = null;
      function je(e) {
        ve = e;
      }
      me.setExtraStackFrame = function(e) {
        ve = e;
      }, me.getCurrentStack = null, me.getStackAddendum = function() {
        var e = "";
        ve && (e += ve);
        var t = me.getCurrentStack;
        return t && (e += t() || ""), e;
      };
      var Se = !1, qe = !1, Te = !1, se = !1, le = !1, Z = {
        ReactCurrentDispatcher: ie,
        ReactCurrentBatchConfig: fe,
        ReactCurrentOwner: ne
      };
      Z.ReactDebugCurrentFrame = me, Z.ReactCurrentActQueue = J;
      function pe(e) {
        {
          for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++)
            n[o - 1] = arguments[o];
          he("warn", e, n);
        }
      }
      function x(e) {
        {
          for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++)
            n[o - 1] = arguments[o];
          he("error", e, n);
        }
      }
      function he(e, t, n) {
        {
          var o = Z.ReactDebugCurrentFrame, f = o.getStackAddendum();
          f !== "" && (t += "%s", n = n.concat([f]));
          var w = n.map(function(b) {
            return String(b);
          });
          w.unshift("Warning: " + t), Function.prototype.apply.call(console[e], console, w);
        }
      }
      var Oe = {};
      function be(e, t) {
        {
          var n = e.constructor, o = n && (n.displayName || n.name) || "ReactClass", f = o + "." + t;
          if (Oe[f])
            return;
          x("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", t, o), Oe[f] = !0;
        }
      }
      var a = {
        /**
         * Checks whether or not this composite component is mounted.
         * @param {ReactClass} publicInstance The instance we want to test.
         * @return {boolean} True if mounted, false otherwise.
         * @protected
         * @final
         */
        isMounted: function(e) {
          return !1;
        },
        /**
         * Forces an update. This should only be invoked when it is known with
         * certainty that we are **not** in a DOM transaction.
         *
         * You may want to call this when you know that some deeper aspect of the
         * component's state has changed but `setState` was not called.
         *
         * This will not invoke `shouldComponentUpdate`, but it will invoke
         * `componentWillUpdate` and `componentDidUpdate`.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {?function} callback Called after component is updated.
         * @param {?string} callerName name of the calling function in the public API.
         * @internal
         */
        enqueueForceUpdate: function(e, t, n) {
          be(e, "forceUpdate");
        },
        /**
         * Replaces all of the state. Always use this or `setState` to mutate state.
         * You should treat `this.state` as immutable.
         *
         * There is no guarantee that `this.state` will be immediately updated, so
         * accessing `this.state` after calling this method may return the old value.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {object} completeState Next state.
         * @param {?function} callback Called after component is updated.
         * @param {?string} callerName name of the calling function in the public API.
         * @internal
         */
        enqueueReplaceState: function(e, t, n, o) {
          be(e, "replaceState");
        },
        /**
         * Sets a subset of the state. This only exists because _pendingState is
         * internal. This provides a merging strategy that is not available to deep
         * properties which is confusing. TODO: Expose pendingState or don't use it
         * during the merge.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {object} partialState Next partial state to be merged with state.
         * @param {?function} callback Called after component is updated.
         * @param {?string} Name of the calling function in the public API.
         * @internal
         */
        enqueueSetState: function(e, t, n, o) {
          be(e, "setState");
        }
      }, u = Object.assign, O = {};
      Object.freeze(O);
      function N(e, t, n) {
        this.props = e, this.context = t, this.refs = O, this.updater = n || a;
      }
      N.prototype.isReactComponent = {}, N.prototype.setState = function(e, t) {
        if (typeof e != "object" && typeof e != "function" && e != null)
          throw new Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, e, t, "setState");
      }, N.prototype.forceUpdate = function(e) {
        this.updater.enqueueForceUpdate(this, e, "forceUpdate");
      };
      {
        var F = {
          isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
          replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
        }, B = function(e, t) {
          Object.defineProperty(N.prototype, e, {
            get: function() {
              pe("%s(...) is deprecated in plain JavaScript React classes. %s", t[0], t[1]);
            }
          });
        };
        for (var W in F)
          F.hasOwnProperty(W) && B(W, F[W]);
      }
      function L() {
      }
      L.prototype = N.prototype;
      function $(e, t, n) {
        this.props = e, this.context = t, this.refs = O, this.updater = n || a;
      }
      var X = $.prototype = new L();
      X.constructor = $, u(X, N.prototype), X.isPureReactComponent = !0;
      function Ct() {
        var e = {
          current: null
        };
        return Object.seal(e), e;
      }
      var it = Array.isArray;
      function Me(e) {
        return it(e);
      }
      function Rt(e) {
        {
          var t = typeof Symbol == "function" && Symbol.toStringTag, n = t && e[Symbol.toStringTag] || e.constructor.name || "Object";
          return n;
        }
      }
      function $e(e) {
        try {
          return we(e), !1;
        } catch {
          return !0;
        }
      }
      function we(e) {
        return "" + e;
      }
      function Pe(e) {
        if ($e(e))
          return x("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Rt(e)), we(e);
      }
      function st(e, t, n) {
        var o = e.displayName;
        if (o)
          return o;
        var f = t.displayName || t.name || "";
        return f !== "" ? n + "(" + f + ")" : n;
      }
      function Ae(e) {
        return e.displayName || "Context";
      }
      function ge(e) {
        if (e == null)
          return null;
        if (typeof e.tag == "number" && x("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
          return e.displayName || e.name || null;
        if (typeof e == "string")
          return e;
        switch (e) {
          case C:
            return "Fragment";
          case h:
            return "Portal";
          case I:
            return "Profiler";
          case j:
            return "StrictMode";
          case y:
            return "Suspense";
          case z:
            return "SuspenseList";
        }
        if (typeof e == "object")
          switch (e.$$typeof) {
            case P:
              var t = e;
              return Ae(t) + ".Consumer";
            case _:
              var n = e;
              return Ae(n._context) + ".Provider";
            case k:
              return st(e, e.render, "ForwardRef");
            case re:
              var o = e.displayName || null;
              return o !== null ? o : ge(e.type) || "Memo";
            case de: {
              var f = e, w = f._payload, b = f._init;
              try {
                return ge(b(w));
              } catch {
                return null;
              }
            }
          }
        return null;
      }
      var Ne = Object.prototype.hasOwnProperty, Ue = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
      }, lt, ct, ze;
      ze = {};
      function He(e) {
        if (Ne.call(e, "ref")) {
          var t = Object.getOwnPropertyDescriptor(e, "ref").get;
          if (t && t.isReactWarning)
            return !1;
        }
        return e.ref !== void 0;
      }
      function Ge(e) {
        if (Ne.call(e, "key")) {
          var t = Object.getOwnPropertyDescriptor(e, "key").get;
          if (t && t.isReactWarning)
            return !1;
        }
        return e.key !== void 0;
      }
      function kt(e, t) {
        var n = function() {
          lt || (lt = !0, x("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", t));
        };
        n.isReactWarning = !0, Object.defineProperty(e, "key", {
          get: n,
          configurable: !0
        });
      }
      function ut(e, t) {
        var n = function() {
          ct || (ct = !0, x("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", t));
        };
        n.isReactWarning = !0, Object.defineProperty(e, "ref", {
          get: n,
          configurable: !0
        });
      }
      function dt(e) {
        if (typeof e.ref == "string" && ne.current && e.__self && ne.current.stateNode !== e.__self) {
          var t = ge(ne.current.type);
          ze[t] || (x('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', t, e.ref), ze[t] = !0);
        }
      }
      var Je = function(e, t, n, o, f, w, b) {
        var R = {
          // This tag allows us to uniquely identify this as a React Element
          $$typeof: d,
          // Built-in properties that belong on the element
          type: e,
          key: t,
          ref: n,
          props: b,
          // Record the component responsible for creating this element.
          _owner: w
        };
        return R._store = {}, Object.defineProperty(R._store, "validated", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: !1
        }), Object.defineProperty(R, "_self", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: o
        }), Object.defineProperty(R, "_source", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: f
        }), Object.freeze && (Object.freeze(R.props), Object.freeze(R)), R;
      };
      function jt(e, t, n) {
        var o, f = {}, w = null, b = null, R = null, D = null;
        if (t != null) {
          He(t) && (b = t.ref, dt(t)), Ge(t) && (Pe(t.key), w = "" + t.key), R = t.__self === void 0 ? null : t.__self, D = t.__source === void 0 ? null : t.__source;
          for (o in t)
            Ne.call(t, o) && !Ue.hasOwnProperty(o) && (f[o] = t[o]);
        }
        var V = arguments.length - 2;
        if (V === 1)
          f.children = n;
        else if (V > 1) {
          for (var Y = Array(V), K = 0; K < V; K++)
            Y[K] = arguments[K + 2];
          Object.freeze && Object.freeze(Y), f.children = Y;
        }
        if (e && e.defaultProps) {
          var H = e.defaultProps;
          for (o in H)
            f[o] === void 0 && (f[o] = H[o]);
        }
        if (w || b) {
          var Q = typeof e == "function" ? e.displayName || e.name || "Unknown" : e;
          w && kt(f, Q), b && ut(f, Q);
        }
        return Je(e, w, b, R, D, ne.current, f);
      }
      function St(e, t) {
        var n = Je(e.type, t, e.ref, e._self, e._source, e._owner, e.props);
        return n;
      }
      function Tt(e, t, n) {
        if (e == null)
          throw new Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
        var o, f = u({}, e.props), w = e.key, b = e.ref, R = e._self, D = e._source, V = e._owner;
        if (t != null) {
          He(t) && (b = t.ref, V = ne.current), Ge(t) && (Pe(t.key), w = "" + t.key);
          var Y;
          e.type && e.type.defaultProps && (Y = e.type.defaultProps);
          for (o in t)
            Ne.call(t, o) && !Ue.hasOwnProperty(o) && (t[o] === void 0 && Y !== void 0 ? f[o] = Y[o] : f[o] = t[o]);
        }
        var K = arguments.length - 2;
        if (K === 1)
          f.children = n;
        else if (K > 1) {
          for (var H = Array(K), Q = 0; Q < K; Q++)
            H[Q] = arguments[Q + 2];
          f.children = H;
        }
        return Je(e.type, w, b, R, D, V, f);
      }
      function Ee(e) {
        return typeof e == "object" && e !== null && e.$$typeof === d;
      }
      var ft = ".", Ot = ":";
      function Xe(e) {
        var t = /[=:]/g, n = {
          "=": "=0",
          ":": "=2"
        }, o = e.replace(t, function(f) {
          return n[f];
        });
        return "$" + o;
      }
      var Qe = !1, Ce = /\/+/g;
      function Le(e) {
        return e.replace(Ce, "$&/");
      }
      function De(e, t) {
        return typeof e == "object" && e !== null && e.key != null ? (Pe(e.key), Xe("" + e.key)) : t.toString(36);
      }
      function Ie(e, t, n, o, f) {
        var w = typeof e;
        (w === "undefined" || w === "boolean") && (e = null);
        var b = !1;
        if (e === null)
          b = !0;
        else
          switch (w) {
            case "string":
            case "number":
              b = !0;
              break;
            case "object":
              switch (e.$$typeof) {
                case d:
                case h:
                  b = !0;
              }
          }
        if (b) {
          var R = e, D = f(R), V = o === "" ? ft + De(R, 0) : o;
          if (Me(D)) {
            var Y = "";
            V != null && (Y = Le(V) + "/"), Ie(D, t, Y, "", function(Zr) {
              return Zr;
            });
          } else D != null && (Ee(D) && (D.key && (!R || R.key !== D.key) && Pe(D.key), D = St(
            D,
            // Keep both the (mapped) and old keys if they differ, just as
            // traverseAllChildren used to do for objects as children
            n + // $FlowFixMe Flow incorrectly thinks React.Portal doesn't have a key
            (D.key && (!R || R.key !== D.key) ? (
              // $FlowFixMe Flow incorrectly thinks existing element's key can be a number
              // eslint-disable-next-line react-internal/safe-string-coercion
              Le("" + D.key) + "/"
            ) : "") + V
          )), t.push(D));
          return 1;
        }
        var K, H, Q = 0, te = o === "" ? ft : o + Ot;
        if (Me(e))
          for (var wt = 0; wt < e.length; wt++)
            K = e[wt], H = te + De(K, wt), Q += Ie(K, t, n, H, f);
        else {
          var Kt = E(e);
          if (typeof Kt == "function") {
            var yr = e;
            Kt === yr.entries && (Qe || pe("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), Qe = !0);
            for (var Xr = Kt.call(yr), xr, Qr = 0; !(xr = Xr.next()).done; )
              K = xr.value, H = te + De(K, Qr++), Q += Ie(K, t, n, H, f);
          } else if (w === "object") {
            var wr = String(e);
            throw new Error("Objects are not valid as a React child (found: " + (wr === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : wr) + "). If you meant to render a collection of children, use an array instead.");
          }
        }
        return Q;
      }
      function We(e, t, n) {
        if (e == null)
          return e;
        var o = [], f = 0;
        return Ie(e, o, "", "", function(w) {
          return t.call(n, w, f++);
        }), o;
      }
      function pt(e) {
        var t = 0;
        return We(e, function() {
          t++;
        }), t;
      }
      function Pt(e, t, n) {
        We(e, function() {
          t.apply(this, arguments);
        }, n);
      }
      function mt(e) {
        return We(e, function(t) {
          return t;
        }) || [];
      }
      function ht(e) {
        if (!Ee(e))
          throw new Error("React.Children.only expected to receive a single React element child.");
        return e;
      }
      function At(e) {
        var t = {
          $$typeof: P,
          // As a workaround to support multiple concurrent renderers, we categorize
          // some renderers as primary and others as secondary. We only expect
          // there to be two concurrent renderers at most: React Native (primary) and
          // Fabric (secondary); React DOM (primary) and React ART (secondary).
          // Secondary renderers store their context values on separate fields.
          _currentValue: e,
          _currentValue2: e,
          // Used to track how many concurrent renderers this context currently
          // supports within in a single renderer. Such as parallel server rendering.
          _threadCount: 0,
          // These are circular
          Provider: null,
          Consumer: null,
          // Add these to use same hidden class in VM as ServerContext
          _defaultValue: null,
          _globalName: null
        };
        t.Provider = {
          $$typeof: _,
          _context: t
        };
        var n = !1, o = !1, f = !1;
        {
          var w = {
            $$typeof: P,
            _context: t
          };
          Object.defineProperties(w, {
            Provider: {
              get: function() {
                return o || (o = !0, x("Rendering <Context.Consumer.Provider> is not supported and will be removed in a future major release. Did you mean to render <Context.Provider> instead?")), t.Provider;
              },
              set: function(b) {
                t.Provider = b;
              }
            },
            _currentValue: {
              get: function() {
                return t._currentValue;
              },
              set: function(b) {
                t._currentValue = b;
              }
            },
            _currentValue2: {
              get: function() {
                return t._currentValue2;
              },
              set: function(b) {
                t._currentValue2 = b;
              }
            },
            _threadCount: {
              get: function() {
                return t._threadCount;
              },
              set: function(b) {
                t._threadCount = b;
              }
            },
            Consumer: {
              get: function() {
                return n || (n = !0, x("Rendering <Context.Consumer.Consumer> is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?")), t.Consumer;
              }
            },
            displayName: {
              get: function() {
                return t.displayName;
              },
              set: function(b) {
                f || (pe("Setting `displayName` on Context.Consumer has no effect. You should set it directly on the context with Context.displayName = '%s'.", b), f = !0);
              }
            }
          }), t.Consumer = w;
        }
        return t._currentRenderer = null, t._currentRenderer2 = null, t;
      }
      var Fe = -1, Ve = 0, Ze = 1, Nt = 2;
      function Dt(e) {
        if (e._status === Fe) {
          var t = e._result, n = t();
          if (n.then(function(w) {
            if (e._status === Ve || e._status === Fe) {
              var b = e;
              b._status = Ze, b._result = w;
            }
          }, function(w) {
            if (e._status === Ve || e._status === Fe) {
              var b = e;
              b._status = Nt, b._result = w;
            }
          }), e._status === Fe) {
            var o = e;
            o._status = Ve, o._result = n;
          }
        }
        if (e._status === Ze) {
          var f = e._result;
          return f === void 0 && x(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`, f), "default" in f || x(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`, f), f.default;
        } else
          throw e._result;
      }
      function It(e) {
        var t = {
          // We use these fields to store the result.
          _status: Fe,
          _result: e
        }, n = {
          $$typeof: de,
          _payload: t,
          _init: Dt
        };
        {
          var o, f;
          Object.defineProperties(n, {
            defaultProps: {
              configurable: !0,
              get: function() {
                return o;
              },
              set: function(w) {
                x("React.lazy(...): It is not supported to assign `defaultProps` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), o = w, Object.defineProperty(n, "defaultProps", {
                  enumerable: !0
                });
              }
            },
            propTypes: {
              configurable: !0,
              get: function() {
                return f;
              },
              set: function(w) {
                x("React.lazy(...): It is not supported to assign `propTypes` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), f = w, Object.defineProperty(n, "propTypes", {
                  enumerable: !0
                });
              }
            }
          });
        }
        return n;
      }
      function Ft(e) {
        e != null && e.$$typeof === re ? x("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof e != "function" ? x("forwardRef requires a render function but was given %s.", e === null ? "null" : typeof e) : e.length !== 0 && e.length !== 2 && x("forwardRef render functions accept exactly two parameters: props and ref. %s", e.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."), e != null && (e.defaultProps != null || e.propTypes != null) && x("forwardRef render functions do not support propTypes or defaultProps. Did you accidentally pass a React component?");
        var t = {
          $$typeof: k,
          render: e
        };
        {
          var n;
          Object.defineProperty(t, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return n;
            },
            set: function(o) {
              n = o, !e.name && !e.displayName && (e.displayName = o);
            }
          });
        }
        return t;
      }
      var r;
      r = Symbol.for("react.module.reference");
      function l(e) {
        return !!(typeof e == "string" || typeof e == "function" || e === C || e === I || le || e === j || e === y || e === z || se || e === _e || Se || qe || Te || typeof e == "object" && e !== null && (e.$$typeof === de || e.$$typeof === re || e.$$typeof === _ || e.$$typeof === P || e.$$typeof === k || // This needs to include all possible module reference object
        // types supported by any Flight configuration anywhere since
        // we don't know which Flight build this will end up being used
        // with.
        e.$$typeof === r || e.getModuleId !== void 0));
      }
      function g(e, t) {
        l(e) || x("memo: The first argument must be a component. Instead received: %s", e === null ? "null" : typeof e);
        var n = {
          $$typeof: re,
          type: e,
          compare: t === void 0 ? null : t
        };
        {
          var o;
          Object.defineProperty(n, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return o;
            },
            set: function(f) {
              o = f, !e.name && !e.displayName && (e.displayName = f);
            }
          });
        }
        return n;
      }
      function v() {
        var e = ie.current;
        return e === null && x(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.`), e;
      }
      function M(e) {
        var t = v();
        if (e._context !== void 0) {
          var n = e._context;
          n.Consumer === e ? x("Calling useContext(Context.Consumer) is not supported, may cause bugs, and will be removed in a future major release. Did you mean to call useContext(Context) instead?") : n.Provider === e && x("Calling useContext(Context.Provider) is not supported. Did you mean to call useContext(Context) instead?");
        }
        return t.useContext(e);
      }
      function U(e) {
        var t = v();
        return t.useState(e);
      }
      function A(e, t, n) {
        var o = v();
        return o.useReducer(e, t, n);
      }
      function S(e) {
        var t = v();
        return t.useRef(e);
      }
      function ee(e, t) {
        var n = v();
        return n.useEffect(e, t);
      }
      function q(e, t) {
        var n = v();
        return n.useInsertionEffect(e, t);
      }
      function G(e, t) {
        var n = v();
        return n.useLayoutEffect(e, t);
      }
      function ce(e, t) {
        var n = v();
        return n.useCallback(e, t);
      }
      function Re(e, t) {
        var n = v();
        return n.useMemo(e, t);
      }
      function ye(e, t, n) {
        var o = v();
        return o.useImperativeHandle(e, t, n);
      }
      function ae(e, t) {
        {
          var n = v();
          return n.useDebugValue(e, t);
        }
      }
      function et() {
        var e = v();
        return e.useTransition();
      }
      function Mt(e) {
        var t = v();
        return t.useDeferredValue(e);
      }
      function $t() {
        var e = v();
        return e.useId();
      }
      function Ar(e, t, n) {
        var o = v();
        return o.useSyncExternalStore(e, t, n);
      }
      var tt = 0, Zt, er, tr, rr, ar, nr, or;
      function ir() {
      }
      ir.__reactDisabledLog = !0;
      function Nr() {
        {
          if (tt === 0) {
            Zt = console.log, er = console.info, tr = console.warn, rr = console.error, ar = console.group, nr = console.groupCollapsed, or = console.groupEnd;
            var e = {
              configurable: !0,
              enumerable: !0,
              value: ir,
              writable: !0
            };
            Object.defineProperties(console, {
              info: e,
              log: e,
              warn: e,
              error: e,
              group: e,
              groupCollapsed: e,
              groupEnd: e
            });
          }
          tt++;
        }
      }
      function Dr() {
        {
          if (tt--, tt === 0) {
            var e = {
              configurable: !0,
              enumerable: !0,
              writable: !0
            };
            Object.defineProperties(console, {
              log: u({}, e, {
                value: Zt
              }),
              info: u({}, e, {
                value: er
              }),
              warn: u({}, e, {
                value: tr
              }),
              error: u({}, e, {
                value: rr
              }),
              group: u({}, e, {
                value: ar
              }),
              groupCollapsed: u({}, e, {
                value: nr
              }),
              groupEnd: u({}, e, {
                value: or
              })
            });
          }
          tt < 0 && x("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
        }
      }
      var Ut = Z.ReactCurrentDispatcher, zt;
      function gt(e, t, n) {
        {
          if (zt === void 0)
            try {
              throw Error();
            } catch (f) {
              var o = f.stack.trim().match(/\n( *(at )?)/);
              zt = o && o[1] || "";
            }
          return `
` + zt + e;
        }
      }
      var Lt = !1, _t;
      {
        var Ir = typeof WeakMap == "function" ? WeakMap : Map;
        _t = new Ir();
      }
      function sr(e, t) {
        if (!e || Lt)
          return "";
        {
          var n = _t.get(e);
          if (n !== void 0)
            return n;
        }
        var o;
        Lt = !0;
        var f = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        var w;
        w = Ut.current, Ut.current = null, Nr();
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
              } catch (te) {
                o = te;
              }
              Reflect.construct(e, [], b);
            } else {
              try {
                b.call();
              } catch (te) {
                o = te;
              }
              e.call(b.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (te) {
              o = te;
            }
            e();
          }
        } catch (te) {
          if (te && o && typeof te.stack == "string") {
            for (var R = te.stack.split(`
`), D = o.stack.split(`
`), V = R.length - 1, Y = D.length - 1; V >= 1 && Y >= 0 && R[V] !== D[Y]; )
              Y--;
            for (; V >= 1 && Y >= 0; V--, Y--)
              if (R[V] !== D[Y]) {
                if (V !== 1 || Y !== 1)
                  do
                    if (V--, Y--, Y < 0 || R[V] !== D[Y]) {
                      var K = `
` + R[V].replace(" at new ", " at ");
                      return e.displayName && K.includes("<anonymous>") && (K = K.replace("<anonymous>", e.displayName)), typeof e == "function" && _t.set(e, K), K;
                    }
                  while (V >= 1 && Y >= 0);
                break;
              }
          }
        } finally {
          Lt = !1, Ut.current = w, Dr(), Error.prepareStackTrace = f;
        }
        var H = e ? e.displayName || e.name : "", Q = H ? gt(H) : "";
        return typeof e == "function" && _t.set(e, Q), Q;
      }
      function Fr(e, t, n) {
        return sr(e, !1);
      }
      function Mr(e) {
        var t = e.prototype;
        return !!(t && t.isReactComponent);
      }
      function vt(e, t, n) {
        if (e == null)
          return "";
        if (typeof e == "function")
          return sr(e, Mr(e));
        if (typeof e == "string")
          return gt(e);
        switch (e) {
          case y:
            return gt("Suspense");
          case z:
            return gt("SuspenseList");
        }
        if (typeof e == "object")
          switch (e.$$typeof) {
            case k:
              return Fr(e.render);
            case re:
              return vt(e.type, t, n);
            case de: {
              var o = e, f = o._payload, w = o._init;
              try {
                return vt(w(f), t, n);
              } catch {
              }
            }
          }
        return "";
      }
      var lr = {}, cr = Z.ReactDebugCurrentFrame;
      function bt(e) {
        if (e) {
          var t = e._owner, n = vt(e.type, e._source, t ? t.type : null);
          cr.setExtraStackFrame(n);
        } else
          cr.setExtraStackFrame(null);
      }
      function $r(e, t, n, o, f) {
        {
          var w = Function.call.bind(Ne);
          for (var b in e)
            if (w(e, b)) {
              var R = void 0;
              try {
                if (typeof e[b] != "function") {
                  var D = Error((o || "React class") + ": " + n + " type `" + b + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[b] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                  throw D.name = "Invariant Violation", D;
                }
                R = e[b](t, b, o, n, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
              } catch (V) {
                R = V;
              }
              R && !(R instanceof Error) && (bt(f), x("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", o || "React class", n, b, typeof R), bt(null)), R instanceof Error && !(R.message in lr) && (lr[R.message] = !0, bt(f), x("Failed %s type: %s", n, R.message), bt(null));
            }
        }
      }
      function Be(e) {
        if (e) {
          var t = e._owner, n = vt(e.type, e._source, t ? t.type : null);
          je(n);
        } else
          je(null);
      }
      var Wt;
      Wt = !1;
      function ur() {
        if (ne.current) {
          var e = ge(ne.current.type);
          if (e)
            return `

Check the render method of \`` + e + "`.";
        }
        return "";
      }
      function Ur(e) {
        if (e !== void 0) {
          var t = e.fileName.replace(/^.*[\\\/]/, ""), n = e.lineNumber;
          return `

Check your code at ` + t + ":" + n + ".";
        }
        return "";
      }
      function zr(e) {
        return e != null ? Ur(e.__source) : "";
      }
      var dr = {};
      function Lr(e) {
        var t = ur();
        if (!t) {
          var n = typeof e == "string" ? e : e.displayName || e.name;
          n && (t = `

Check the top-level render call using <` + n + ">.");
        }
        return t;
      }
      function fr(e, t) {
        if (!(!e._store || e._store.validated || e.key != null)) {
          e._store.validated = !0;
          var n = Lr(t);
          if (!dr[n]) {
            dr[n] = !0;
            var o = "";
            e && e._owner && e._owner !== ne.current && (o = " It was passed a child from " + ge(e._owner.type) + "."), Be(e), x('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', n, o), Be(null);
          }
        }
      }
      function pr(e, t) {
        if (typeof e == "object") {
          if (Me(e))
            for (var n = 0; n < e.length; n++) {
              var o = e[n];
              Ee(o) && fr(o, t);
            }
          else if (Ee(e))
            e._store && (e._store.validated = !0);
          else if (e) {
            var f = E(e);
            if (typeof f == "function" && f !== e.entries)
              for (var w = f.call(e), b; !(b = w.next()).done; )
                Ee(b.value) && fr(b.value, t);
          }
        }
      }
      function mr(e) {
        {
          var t = e.type;
          if (t == null || typeof t == "string")
            return;
          var n;
          if (typeof t == "function")
            n = t.propTypes;
          else if (typeof t == "object" && (t.$$typeof === k || // Note: Memo only checks outer props here.
          // Inner props are checked in the reconciler.
          t.$$typeof === re))
            n = t.propTypes;
          else
            return;
          if (n) {
            var o = ge(t);
            $r(n, e.props, "prop", o, e);
          } else if (t.PropTypes !== void 0 && !Wt) {
            Wt = !0;
            var f = ge(t);
            x("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", f || "Unknown");
          }
          typeof t.getDefaultProps == "function" && !t.getDefaultProps.isReactClassApproved && x("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
        }
      }
      function Wr(e) {
        {
          for (var t = Object.keys(e.props), n = 0; n < t.length; n++) {
            var o = t[n];
            if (o !== "children" && o !== "key") {
              Be(e), x("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", o), Be(null);
              break;
            }
          }
          e.ref !== null && (Be(e), x("Invalid attribute `ref` supplied to `React.Fragment`."), Be(null));
        }
      }
      function hr(e, t, n) {
        var o = l(e);
        if (!o) {
          var f = "";
          (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (f += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var w = zr(t);
          w ? f += w : f += ur();
          var b;
          e === null ? b = "null" : Me(e) ? b = "array" : e !== void 0 && e.$$typeof === d ? (b = "<" + (ge(e.type) || "Unknown") + " />", f = " Did you accidentally export a JSX literal instead of a component?") : b = typeof e, x("React.createElement: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", b, f);
        }
        var R = jt.apply(this, arguments);
        if (R == null)
          return R;
        if (o)
          for (var D = 2; D < arguments.length; D++)
            pr(arguments[D], e);
        return e === C ? Wr(R) : mr(R), R;
      }
      var gr = !1;
      function Vr(e) {
        var t = hr.bind(null, e);
        return t.type = e, gr || (gr = !0, pe("React.createFactory() is deprecated and will be removed in a future major release. Consider using JSX or use React.createElement() directly instead.")), Object.defineProperty(t, "type", {
          enumerable: !1,
          get: function() {
            return pe("Factory.type is deprecated. Access the class directly before passing it to createFactory."), Object.defineProperty(this, "type", {
              value: e
            }), e;
          }
        }), t;
      }
      function Br(e, t, n) {
        for (var o = Tt.apply(this, arguments), f = 2; f < arguments.length; f++)
          pr(arguments[f], o.type);
        return mr(o), o;
      }
      function Yr(e, t) {
        var n = fe.transition;
        fe.transition = {};
        var o = fe.transition;
        fe.transition._updatedFibers = /* @__PURE__ */ new Set();
        try {
          e();
        } finally {
          if (fe.transition = n, n === null && o._updatedFibers) {
            var f = o._updatedFibers.size;
            f > 10 && pe("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."), o._updatedFibers.clear();
          }
        }
      }
      var _r = !1, yt = null;
      function Kr(e) {
        if (yt === null)
          try {
            var t = ("require" + Math.random()).slice(0, 7), n = i && i[t];
            yt = n.call(i, "timers").setImmediate;
          } catch {
            yt = function(f) {
              _r === !1 && (_r = !0, typeof MessageChannel > "u" && x("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
              var w = new MessageChannel();
              w.port1.onmessage = f, w.port2.postMessage(void 0);
            };
          }
        return yt(e);
      }
      var Ye = 0, vr = !1;
      function br(e) {
        {
          var t = Ye;
          Ye++, J.current === null && (J.current = []);
          var n = J.isBatchingLegacy, o;
          try {
            if (J.isBatchingLegacy = !0, o = e(), !n && J.didScheduleLegacyUpdate) {
              var f = J.current;
              f !== null && (J.didScheduleLegacyUpdate = !1, Yt(f));
            }
          } catch (H) {
            throw xt(t), H;
          } finally {
            J.isBatchingLegacy = n;
          }
          if (o !== null && typeof o == "object" && typeof o.then == "function") {
            var w = o, b = !1, R = {
              then: function(H, Q) {
                b = !0, w.then(function(te) {
                  xt(t), Ye === 0 ? Vt(te, H, Q) : H(te);
                }, function(te) {
                  xt(t), Q(te);
                });
              }
            };
            return !vr && typeof Promise < "u" && Promise.resolve().then(function() {
            }).then(function() {
              b || (vr = !0, x("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
            }), R;
          } else {
            var D = o;
            if (xt(t), Ye === 0) {
              var V = J.current;
              V !== null && (Yt(V), J.current = null);
              var Y = {
                then: function(H, Q) {
                  J.current === null ? (J.current = [], Vt(D, H, Q)) : H(D);
                }
              };
              return Y;
            } else {
              var K = {
                then: function(H, Q) {
                  H(D);
                }
              };
              return K;
            }
          }
        }
      }
      function xt(e) {
        e !== Ye - 1 && x("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), Ye = e;
      }
      function Vt(e, t, n) {
        {
          var o = J.current;
          if (o !== null)
            try {
              Yt(o), Kr(function() {
                o.length === 0 ? (J.current = null, t(e)) : Vt(e, t, n);
              });
            } catch (f) {
              n(f);
            }
          else
            t(e);
        }
      }
      var Bt = !1;
      function Yt(e) {
        if (!Bt) {
          Bt = !0;
          var t = 0;
          try {
            for (; t < e.length; t++) {
              var n = e[t];
              do
                n = n(!0);
              while (n !== null);
            }
            e.length = 0;
          } catch (o) {
            throw e = e.slice(t + 1), o;
          } finally {
            Bt = !1;
          }
        }
      }
      var qr = hr, Hr = Br, Gr = Vr, Jr = {
        map: We,
        forEach: Pt,
        count: pt,
        toArray: mt,
        only: ht
      };
      p.Children = Jr, p.Component = N, p.Fragment = C, p.Profiler = I, p.PureComponent = $, p.StrictMode = j, p.Suspense = y, p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Z, p.act = br, p.cloneElement = Hr, p.createContext = At, p.createElement = qr, p.createFactory = Gr, p.createRef = Ct, p.forwardRef = Ft, p.isValidElement = Ee, p.lazy = It, p.memo = g, p.startTransition = Yr, p.unstable_act = br, p.useCallback = ce, p.useContext = M, p.useDebugValue = ae, p.useDeferredValue = Mt, p.useEffect = ee, p.useId = $t, p.useImperativeHandle = ye, p.useInsertionEffect = q, p.useLayoutEffect = G, p.useMemo = Re, p.useReducer = A, p.useRef = S, p.useState = U, p.useSyncExternalStore = Ar, p.useTransition = et, p.version = c, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
    }();
  }(nt, nt.exports)), nt.exports;
}
process.env.NODE_ENV === "production" ? Gt.exports = aa() : Gt.exports = na();
var Xt = Gt.exports;
const Rr = /* @__PURE__ */ ra(Xt);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kr;
function oa() {
  if (kr) return rt;
  kr = 1;
  var i = Xt, p = Symbol.for("react.element"), c = Symbol.for("react.fragment"), d = Object.prototype.hasOwnProperty, h = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, C = { key: !0, ref: !0, __self: !0, __source: !0 };
  function j(I, _, P) {
    var k, y = {}, z = null, re = null;
    P !== void 0 && (z = "" + P), _.key !== void 0 && (z = "" + _.key), _.ref !== void 0 && (re = _.ref);
    for (k in _) d.call(_, k) && !C.hasOwnProperty(k) && (y[k] = _[k]);
    if (I && I.defaultProps) for (k in _ = I.defaultProps, _) y[k] === void 0 && (y[k] = _[k]);
    return { $$typeof: p, type: I, key: z, ref: re, props: y, _owner: h.current };
  }
  return rt.Fragment = c, rt.jsx = j, rt.jsxs = j, rt;
}
var at = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jr;
function ia() {
  return jr || (jr = 1, process.env.NODE_ENV !== "production" && function() {
    var i = Xt, p = Symbol.for("react.element"), c = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), C = Symbol.for("react.profiler"), j = Symbol.for("react.provider"), I = Symbol.for("react.context"), _ = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), y = Symbol.for("react.memo"), z = Symbol.for("react.lazy"), re = Symbol.for("react.offscreen"), de = Symbol.iterator, _e = "@@iterator";
    function oe(r) {
      if (r === null || typeof r != "object")
        return null;
      var l = de && r[de] || r[_e];
      return typeof l == "function" ? l : null;
    }
    var m = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function E(r) {
      {
        for (var l = arguments.length, g = new Array(l > 1 ? l - 1 : 0), v = 1; v < l; v++)
          g[v - 1] = arguments[v];
        ie("error", r, g);
      }
    }
    function ie(r, l, g) {
      {
        var v = m.ReactDebugCurrentFrame, M = v.getStackAddendum();
        M !== "" && (l += "%s", g = g.concat([M]));
        var U = g.map(function(A) {
          return String(A);
        });
        U.unshift("Warning: " + l), Function.prototype.apply.call(console[r], console, U);
      }
    }
    var fe = !1, J = !1, ne = !1, me = !1, ve = !1, je;
    je = Symbol.for("react.module.reference");
    function Se(r) {
      return !!(typeof r == "string" || typeof r == "function" || r === d || r === C || ve || r === h || r === P || r === k || me || r === re || fe || J || ne || typeof r == "object" && r !== null && (r.$$typeof === z || r.$$typeof === y || r.$$typeof === j || r.$$typeof === I || r.$$typeof === _ || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      r.$$typeof === je || r.getModuleId !== void 0));
    }
    function qe(r, l, g) {
      var v = r.displayName;
      if (v)
        return v;
      var M = l.displayName || l.name || "";
      return M !== "" ? g + "(" + M + ")" : g;
    }
    function Te(r) {
      return r.displayName || "Context";
    }
    function se(r) {
      if (r == null)
        return null;
      if (typeof r.tag == "number" && E("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof r == "function")
        return r.displayName || r.name || null;
      if (typeof r == "string")
        return r;
      switch (r) {
        case d:
          return "Fragment";
        case c:
          return "Portal";
        case C:
          return "Profiler";
        case h:
          return "StrictMode";
        case P:
          return "Suspense";
        case k:
          return "SuspenseList";
      }
      if (typeof r == "object")
        switch (r.$$typeof) {
          case I:
            var l = r;
            return Te(l) + ".Consumer";
          case j:
            var g = r;
            return Te(g._context) + ".Provider";
          case _:
            return qe(r, r.render, "ForwardRef");
          case y:
            var v = r.displayName || null;
            return v !== null ? v : se(r.type) || "Memo";
          case z: {
            var M = r, U = M._payload, A = M._init;
            try {
              return se(A(U));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var le = Object.assign, Z = 0, pe, x, he, Oe, be, a, u;
    function O() {
    }
    O.__reactDisabledLog = !0;
    function N() {
      {
        if (Z === 0) {
          pe = console.log, x = console.info, he = console.warn, Oe = console.error, be = console.group, a = console.groupCollapsed, u = console.groupEnd;
          var r = {
            configurable: !0,
            enumerable: !0,
            value: O,
            writable: !0
          };
          Object.defineProperties(console, {
            info: r,
            log: r,
            warn: r,
            error: r,
            group: r,
            groupCollapsed: r,
            groupEnd: r
          });
        }
        Z++;
      }
    }
    function F() {
      {
        if (Z--, Z === 0) {
          var r = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: le({}, r, {
              value: pe
            }),
            info: le({}, r, {
              value: x
            }),
            warn: le({}, r, {
              value: he
            }),
            error: le({}, r, {
              value: Oe
            }),
            group: le({}, r, {
              value: be
            }),
            groupCollapsed: le({}, r, {
              value: a
            }),
            groupEnd: le({}, r, {
              value: u
            })
          });
        }
        Z < 0 && E("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var B = m.ReactCurrentDispatcher, W;
    function L(r, l, g) {
      {
        if (W === void 0)
          try {
            throw Error();
          } catch (M) {
            var v = M.stack.trim().match(/\n( *(at )?)/);
            W = v && v[1] || "";
          }
        return `
` + W + r;
      }
    }
    var $ = !1, X;
    {
      var Ct = typeof WeakMap == "function" ? WeakMap : Map;
      X = new Ct();
    }
    function it(r, l) {
      if (!r || $)
        return "";
      {
        var g = X.get(r);
        if (g !== void 0)
          return g;
      }
      var v;
      $ = !0;
      var M = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var U;
      U = B.current, B.current = null, N();
      try {
        if (l) {
          var A = function() {
            throw Error();
          };
          if (Object.defineProperty(A.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(A, []);
            } catch (ae) {
              v = ae;
            }
            Reflect.construct(r, [], A);
          } else {
            try {
              A.call();
            } catch (ae) {
              v = ae;
            }
            r.call(A.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (ae) {
            v = ae;
          }
          r();
        }
      } catch (ae) {
        if (ae && v && typeof ae.stack == "string") {
          for (var S = ae.stack.split(`
`), ee = v.stack.split(`
`), q = S.length - 1, G = ee.length - 1; q >= 1 && G >= 0 && S[q] !== ee[G]; )
            G--;
          for (; q >= 1 && G >= 0; q--, G--)
            if (S[q] !== ee[G]) {
              if (q !== 1 || G !== 1)
                do
                  if (q--, G--, G < 0 || S[q] !== ee[G]) {
                    var ce = `
` + S[q].replace(" at new ", " at ");
                    return r.displayName && ce.includes("<anonymous>") && (ce = ce.replace("<anonymous>", r.displayName)), typeof r == "function" && X.set(r, ce), ce;
                  }
                while (q >= 1 && G >= 0);
              break;
            }
        }
      } finally {
        $ = !1, B.current = U, F(), Error.prepareStackTrace = M;
      }
      var Re = r ? r.displayName || r.name : "", ye = Re ? L(Re) : "";
      return typeof r == "function" && X.set(r, ye), ye;
    }
    function Me(r, l, g) {
      return it(r, !1);
    }
    function Rt(r) {
      var l = r.prototype;
      return !!(l && l.isReactComponent);
    }
    function $e(r, l, g) {
      if (r == null)
        return "";
      if (typeof r == "function")
        return it(r, Rt(r));
      if (typeof r == "string")
        return L(r);
      switch (r) {
        case P:
          return L("Suspense");
        case k:
          return L("SuspenseList");
      }
      if (typeof r == "object")
        switch (r.$$typeof) {
          case _:
            return Me(r.render);
          case y:
            return $e(r.type, l, g);
          case z: {
            var v = r, M = v._payload, U = v._init;
            try {
              return $e(U(M), l, g);
            } catch {
            }
          }
        }
      return "";
    }
    var we = Object.prototype.hasOwnProperty, Pe = {}, st = m.ReactDebugCurrentFrame;
    function Ae(r) {
      if (r) {
        var l = r._owner, g = $e(r.type, r._source, l ? l.type : null);
        st.setExtraStackFrame(g);
      } else
        st.setExtraStackFrame(null);
    }
    function ge(r, l, g, v, M) {
      {
        var U = Function.call.bind(we);
        for (var A in r)
          if (U(r, A)) {
            var S = void 0;
            try {
              if (typeof r[A] != "function") {
                var ee = Error((v || "React class") + ": " + g + " type `" + A + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof r[A] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw ee.name = "Invariant Violation", ee;
              }
              S = r[A](l, A, v, g, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (q) {
              S = q;
            }
            S && !(S instanceof Error) && (Ae(M), E("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", v || "React class", g, A, typeof S), Ae(null)), S instanceof Error && !(S.message in Pe) && (Pe[S.message] = !0, Ae(M), E("Failed %s type: %s", g, S.message), Ae(null));
          }
      }
    }
    var Ne = Array.isArray;
    function Ue(r) {
      return Ne(r);
    }
    function lt(r) {
      {
        var l = typeof Symbol == "function" && Symbol.toStringTag, g = l && r[Symbol.toStringTag] || r.constructor.name || "Object";
        return g;
      }
    }
    function ct(r) {
      try {
        return ze(r), !1;
      } catch {
        return !0;
      }
    }
    function ze(r) {
      return "" + r;
    }
    function He(r) {
      if (ct(r))
        return E("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", lt(r)), ze(r);
    }
    var Ge = m.ReactCurrentOwner, kt = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, ut, dt;
    function Je(r) {
      if (we.call(r, "ref")) {
        var l = Object.getOwnPropertyDescriptor(r, "ref").get;
        if (l && l.isReactWarning)
          return !1;
      }
      return r.ref !== void 0;
    }
    function jt(r) {
      if (we.call(r, "key")) {
        var l = Object.getOwnPropertyDescriptor(r, "key").get;
        if (l && l.isReactWarning)
          return !1;
      }
      return r.key !== void 0;
    }
    function St(r, l) {
      typeof r.ref == "string" && Ge.current;
    }
    function Tt(r, l) {
      {
        var g = function() {
          ut || (ut = !0, E("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", l));
        };
        g.isReactWarning = !0, Object.defineProperty(r, "key", {
          get: g,
          configurable: !0
        });
      }
    }
    function Ee(r, l) {
      {
        var g = function() {
          dt || (dt = !0, E("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", l));
        };
        g.isReactWarning = !0, Object.defineProperty(r, "ref", {
          get: g,
          configurable: !0
        });
      }
    }
    var ft = function(r, l, g, v, M, U, A) {
      var S = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: p,
        // Built-in properties that belong on the element
        type: r,
        key: l,
        ref: g,
        props: A,
        // Record the component responsible for creating this element.
        _owner: U
      };
      return S._store = {}, Object.defineProperty(S._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(S, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: v
      }), Object.defineProperty(S, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: M
      }), Object.freeze && (Object.freeze(S.props), Object.freeze(S)), S;
    };
    function Ot(r, l, g, v, M) {
      {
        var U, A = {}, S = null, ee = null;
        g !== void 0 && (He(g), S = "" + g), jt(l) && (He(l.key), S = "" + l.key), Je(l) && (ee = l.ref, St(l, M));
        for (U in l)
          we.call(l, U) && !kt.hasOwnProperty(U) && (A[U] = l[U]);
        if (r && r.defaultProps) {
          var q = r.defaultProps;
          for (U in q)
            A[U] === void 0 && (A[U] = q[U]);
        }
        if (S || ee) {
          var G = typeof r == "function" ? r.displayName || r.name || "Unknown" : r;
          S && Tt(A, G), ee && Ee(A, G);
        }
        return ft(r, S, ee, M, v, Ge.current, A);
      }
    }
    var Xe = m.ReactCurrentOwner, Qe = m.ReactDebugCurrentFrame;
    function Ce(r) {
      if (r) {
        var l = r._owner, g = $e(r.type, r._source, l ? l.type : null);
        Qe.setExtraStackFrame(g);
      } else
        Qe.setExtraStackFrame(null);
    }
    var Le;
    Le = !1;
    function De(r) {
      return typeof r == "object" && r !== null && r.$$typeof === p;
    }
    function Ie() {
      {
        if (Xe.current) {
          var r = se(Xe.current.type);
          if (r)
            return `

Check the render method of \`` + r + "`.";
        }
        return "";
      }
    }
    function We(r) {
      return "";
    }
    var pt = {};
    function Pt(r) {
      {
        var l = Ie();
        if (!l) {
          var g = typeof r == "string" ? r : r.displayName || r.name;
          g && (l = `

Check the top-level render call using <` + g + ">.");
        }
        return l;
      }
    }
    function mt(r, l) {
      {
        if (!r._store || r._store.validated || r.key != null)
          return;
        r._store.validated = !0;
        var g = Pt(l);
        if (pt[g])
          return;
        pt[g] = !0;
        var v = "";
        r && r._owner && r._owner !== Xe.current && (v = " It was passed a child from " + se(r._owner.type) + "."), Ce(r), E('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', g, v), Ce(null);
      }
    }
    function ht(r, l) {
      {
        if (typeof r != "object")
          return;
        if (Ue(r))
          for (var g = 0; g < r.length; g++) {
            var v = r[g];
            De(v) && mt(v, l);
          }
        else if (De(r))
          r._store && (r._store.validated = !0);
        else if (r) {
          var M = oe(r);
          if (typeof M == "function" && M !== r.entries)
            for (var U = M.call(r), A; !(A = U.next()).done; )
              De(A.value) && mt(A.value, l);
        }
      }
    }
    function At(r) {
      {
        var l = r.type;
        if (l == null || typeof l == "string")
          return;
        var g;
        if (typeof l == "function")
          g = l.propTypes;
        else if (typeof l == "object" && (l.$$typeof === _ || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        l.$$typeof === y))
          g = l.propTypes;
        else
          return;
        if (g) {
          var v = se(l);
          ge(g, r.props, "prop", v, r);
        } else if (l.PropTypes !== void 0 && !Le) {
          Le = !0;
          var M = se(l);
          E("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", M || "Unknown");
        }
        typeof l.getDefaultProps == "function" && !l.getDefaultProps.isReactClassApproved && E("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function Fe(r) {
      {
        for (var l = Object.keys(r.props), g = 0; g < l.length; g++) {
          var v = l[g];
          if (v !== "children" && v !== "key") {
            Ce(r), E("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", v), Ce(null);
            break;
          }
        }
        r.ref !== null && (Ce(r), E("Invalid attribute `ref` supplied to `React.Fragment`."), Ce(null));
      }
    }
    var Ve = {};
    function Ze(r, l, g, v, M, U) {
      {
        var A = Se(r);
        if (!A) {
          var S = "";
          (r === void 0 || typeof r == "object" && r !== null && Object.keys(r).length === 0) && (S += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var ee = We();
          ee ? S += ee : S += Ie();
          var q;
          r === null ? q = "null" : Ue(r) ? q = "array" : r !== void 0 && r.$$typeof === p ? (q = "<" + (se(r.type) || "Unknown") + " />", S = " Did you accidentally export a JSX literal instead of a component?") : q = typeof r, E("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", q, S);
        }
        var G = Ot(r, l, g, M, U);
        if (G == null)
          return G;
        if (A) {
          var ce = l.children;
          if (ce !== void 0)
            if (v)
              if (Ue(ce)) {
                for (var Re = 0; Re < ce.length; Re++)
                  ht(ce[Re], r);
                Object.freeze && Object.freeze(ce);
              } else
                E("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              ht(ce, r);
        }
        if (we.call(l, "key")) {
          var ye = se(r), ae = Object.keys(l).filter(function($t) {
            return $t !== "key";
          }), et = ae.length > 0 ? "{key: someKey, " + ae.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!Ve[ye + et]) {
            var Mt = ae.length > 0 ? "{" + ae.join(": ..., ") + ": ...}" : "{}";
            E(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, et, ye, Mt, ye), Ve[ye + et] = !0;
          }
        }
        return r === d ? Fe(G) : At(G), G;
      }
    }
    function Nt(r, l, g) {
      return Ze(r, l, g, !0);
    }
    function Dt(r, l, g) {
      return Ze(r, l, g, !1);
    }
    var It = Dt, Ft = Nt;
    at.Fragment = d, at.jsx = It, at.jsxs = Ft;
  }()), at;
}
process.env.NODE_ENV === "production" ? Ht.exports = oa() : Ht.exports = ia();
var s = Ht.exports;
const Pr = "ai-plugin:chat-manager", Qt = "http://localhost:11434", ot = "New chat", sa = `
.aim{height:100%;background:#1c1c1e;color:#aeaeb2;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',system-ui,sans-serif;font-size:12px;display:flex;flex-direction:column;overflow:hidden}
.aim *{box-sizing:border-box}
.aim__layout{display:flex;flex:1;min-height:0;overflow:hidden}

/* ── Sidebar ── */
.aim__sidebar{width:260px;min-width:260px;display:flex;flex-direction:column;border-right:1px solid rgba(255,255,255,.08);background:#252527;overflow:hidden}
.aim__sidebar-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.08);min-height:42px;flex-shrink:0;gap:8px}
.aim__brand{font-size:12px;font-weight:600;color:#c7c7cc;letter-spacing:.01em;white-space:nowrap}
.aim__status{display:flex;align-items:center;gap:5px;font-size:11px;color:#636366;flex-shrink:0;white-space:nowrap}
.aim__status-dot{width:6px;height:6px;border-radius:50%;background:#636366;flex-shrink:0;transition:background 180ms ease}
.aim__status--online .aim__status-dot{background:#30D158}
.aim__status--offline .aim__status-dot{background:#FF453A}
.aim__status--loading .aim__status-dot{background:#FF9F0A}

.aim__sidebar-controls{padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;gap:8px;flex-shrink:0}
.aim__label{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#636366;margin-bottom:3px;display:block}

.aim__input{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:6px;color:#aeaeb2;padding:5px 10px;font-size:12px;font-family:inherit;outline:none;transition:border-color 100ms ease}
.aim__input:focus{border-color:rgba(10,132,255,.5)}
.aim__input::placeholder{color:#636366}

.aim__running{display:flex;flex-wrap:wrap;gap:4px;min-height:20px;align-items:center}
.aim__chip{display:inline-flex;align-items:center;padding:2px 7px;border-radius:4px;font-size:10.5px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);color:#aeaeb2;line-height:1.4}
.aim__chip--active{background:rgba(48,209,88,.1);border-color:rgba(48,209,88,.25);color:#30D158}

.aim__sidebar-actions{display:flex;gap:6px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.08);flex-shrink:0;flex-wrap:wrap}

.aim__chat-list{flex:1;overflow-y:auto;padding:6px 8px 12px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.13) transparent}
.aim__chat-list-head{display:flex;align-items:center;justify-content:space-between;padding:5px 4px 7px}
.aim__section-title{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#636366;font-weight:600}

.aim__chat-item{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;border:1px solid transparent;padding:8px 8px 8px 10px;border-radius:6px;background:none;color:inherit;margin-bottom:2px;cursor:pointer;transition:background 100ms ease,border-color 100ms ease;font-family:inherit;font-size:inherit}
.aim__chat-item:hover{background:rgba(255,255,255,.07)}
.aim__chat-item--active{background:rgba(10,132,255,.14);border-color:rgba(10,132,255,.35)}
.aim__chat-item--active:hover{background:rgba(10,132,255,.18)}
.aim__chat-item-body{flex:1;min-width:0}
.aim__chat-item-title{font-size:12px;font-weight:500;color:#c7c7cc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px;line-height:1.3}
.aim__chat-item--active .aim__chat-item-title{color:#fff}
.aim__chat-item-meta{display:flex;align-items:center;gap:4px;font-size:10.5px;color:#636366;line-height:1.3}
.aim__chat-item-dot{opacity:.4}
.aim__chat-item-preview{font-size:11px;color:#636366;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3}
.aim__chat-item-del{padding:2px 6px;border-radius:4px;border:none;background:none;color:#636366;cursor:pointer;font-size:12px;font-family:inherit;opacity:0;transition:opacity 100ms ease,color 100ms ease,background 100ms ease;flex-shrink:0;line-height:1;align-self:center}
.aim__chat-item:hover .aim__chat-item-del{opacity:.6}
.aim__chat-item-del:hover{opacity:1 !important;color:#FF453A;background:rgba(255,69,58,.12)}

.aim__chat-list-empty{padding:14px 4px;font-size:11px;color:#636366;line-height:1.5}

/* ── Buttons ── */
.aim__btn{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:6px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:#aeaeb2;font-size:11.5px;font-family:inherit;cursor:pointer;transition:background 100ms ease,border-color 100ms ease,color 100ms ease;white-space:nowrap;line-height:1}
.aim__btn:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.13);color:#c7c7cc}
.aim__btn:disabled{opacity:.4;cursor:not-allowed;pointer-events:none}
.aim__btn--primary{background:rgba(10,132,255,.15);border-color:rgba(10,132,255,.35);color:#409CFF}
.aim__btn--primary:hover{background:rgba(10,132,255,.25);border-color:rgba(10,132,255,.5);color:#fff}
.aim__btn--danger:hover{background:rgba(255,69,58,.12);border-color:rgba(255,69,58,.3);color:#FF453A}
.aim__btn--sm{padding:3px 9px;font-size:11px;border-radius:4px}
.aim__btn--ghost{background:none;border-color:transparent;color:#636366}
.aim__btn--ghost:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.08);color:#aeaeb2}

/* ── Main area ── */
.aim__main{flex:1;min-width:0;display:flex;flex-direction:column;background:#1c1c1e}

.aim__toolbar{display:flex;align-items:center;gap:8px;padding:6px 14px;border-bottom:1px solid rgba(255,255,255,.08);min-height:42px;flex-shrink:0;flex-wrap:wrap;background:#252527}
.aim__toolbar-title{background:none;border:1px solid transparent;border-radius:4px;color:#c7c7cc;font-size:12.5px;font-weight:600;font-family:inherit;padding:3px 6px;outline:none;transition:border-color 100ms ease,background 100ms ease;flex:0 1 200px;min-width:80px}
.aim__toolbar-title:hover{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.08)}
.aim__toolbar-title:focus{border-color:rgba(10,132,255,.5);background:rgba(255,255,255,.04)}
.aim__toolbar-sep{width:1px;height:14px;background:rgba(255,255,255,.08);flex-shrink:0}
.aim__toolbar-right{display:flex;align-items:center;gap:6px;margin-left:auto;flex-shrink:0;flex-wrap:wrap}
.aim__meta-badge{display:inline-flex;align-items:center;padding:2px 7px;border-radius:4px;font-size:10.5px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);color:#636366;white-space:nowrap}

.aim__model-input{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:6px;color:#aeaeb2;padding:3px 8px;font-size:11.5px;font-family:inherit;outline:none;transition:border-color 100ms ease;width:160px}
.aim__model-input:focus{border-color:rgba(10,132,255,.5)}
.aim__model-input::placeholder{color:#636366}

/* ── System prompt panel ── */
.aim__system-prompt{padding:8px 14px 10px;border-bottom:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.012);flex-shrink:0}
.aim__textarea{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:6px;color:#aeaeb2;padding:7px 10px;font-size:12px;font-family:inherit;outline:none;resize:vertical;line-height:1.5;transition:border-color 100ms ease}
.aim__textarea:focus{border-color:rgba(10,132,255,.5)}
.aim__textarea::placeholder{color:#636366}

/* ── Messages ── */
.aim__messages{flex:1;min-height:0;overflow-y:auto;padding:14px 16px 10px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.13) transparent}

.aim__empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center}
.aim__empty-icon{font-size:28px;opacity:.3;margin-bottom:4px}
.aim__empty-title{font-size:13px;font-weight:600;color:#8e8e93;margin-bottom:4px}
.aim__empty-text{font-size:11.5px;line-height:1.6;color:#636366;max-width:300px}
.aim__empty-models{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:360px;margin-top:2px}

.aim__msg{display:flex;gap:10px;align-items:flex-start}
.aim__msg--user{flex-direction:row-reverse}
.aim__msg-avatar{width:22px;height:22px;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;letter-spacing:.05em;flex-shrink:0;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:#8e8e93;margin-top:2px}
.aim__msg--assistant .aim__msg-avatar{background:rgba(10,132,255,.14);border-color:rgba(10,132,255,.25);color:#409CFF}
.aim__msg--user .aim__msg-avatar{background:rgba(255,159,10,.14);border-color:rgba(255,159,10,.25);color:#FF9F0A}
.aim__msg-body{flex:1;min-width:0;max-width:min(76ch,100%)}
.aim__msg--user .aim__msg-body{display:flex;flex-direction:column;align-items:flex-end}
.aim__msg-meta{display:flex;align-items:center;gap:5px;margin-bottom:4px;font-size:10.5px;color:#636366}
.aim__msg--user .aim__msg-meta{justify-content:flex-end}
.aim__msg-bubble{padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:#c7c7cc;word-break:break-word;font-size:12.5px}
.aim__msg--user .aim__msg-bubble{background:rgba(10,132,255,.14);border-color:rgba(10,132,255,.25);color:#ddeeff}
.aim__msg--error .aim__msg-bubble{background:rgba(255,69,58,.08);border-color:rgba(255,69,58,.2);color:#ff8a80}
.aim__msg-text{white-space:pre-wrap;line-height:1.65}

.aim__thinking{margin-top:8px;padding:7px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.02)}
.aim__thinking-label{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#636366;margin-bottom:4px}
.aim__thinking-body{font-size:11.5px;line-height:1.55;color:#636366;white-space:pre-wrap}

.aim__code{margin-top:8px;border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:#0d0d0f;font-family:'Cascadia Code','SF Mono','Fira Code','JetBrains Mono',Menlo,Monaco,monospace;white-space:normal}
.aim__code-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 10px;border-bottom:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.02)}
.aim__code-lang{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#636366}
.aim__code-pre{margin:0;padding:10px 14px;overflow-x:auto;font-size:11.5px;line-height:1.6;color:#c7c7cc;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.13) transparent}

.aim__spinner{display:flex;align-items:center;gap:7px;font-size:11.5px;color:#636366;padding:2px 0;line-height:1.65}
.aim__spinner::before{content:'';width:10px;height:10px;border-radius:50%;border:1.5px solid rgba(255,255,255,.1);border-top-color:#0A84FF;animation:aim-spin .7s linear infinite;flex-shrink:0}
@keyframes aim-spin{to{transform:rotate(360deg)}}

.aim__error{font-size:11.5px;line-height:1.5;color:#FF453A;background:rgba(255,69,58,.08);border:1px solid rgba(255,69,58,.18);padding:7px 10px;border-radius:6px}
.aim__hint{font-size:10.5px;color:#636366;line-height:1.5}

/* ── Composer ── */
.aim__composer{padding:10px 14px 14px;border-top:1px solid rgba(255,255,255,.08);flex-shrink:0}
.aim__composer-box{border:1px solid rgba(255,255,255,.08);border-radius:10px;background:rgba(255,255,255,.03);overflow:hidden;transition:border-color 100ms ease}
.aim__composer-box:focus-within{border-color:rgba(10,132,255,.4)}
.aim__composer-input{width:100%;min-height:70px;max-height:180px;background:none;border:none;color:#c7c7cc;padding:10px 12px;font-size:12.5px;font-family:inherit;outline:none;resize:none;line-height:1.55;display:block}
.aim__composer-input::placeholder{color:#636366}
.aim__composer-footer{display:flex;align-items:center;justify-content:space-between;padding:5px 8px 5px 10px;border-top:1px solid rgba(255,255,255,.06)}
.aim__kbd{display:inline-flex;align-items:center;padding:1px 5px;border-radius:3px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);font-size:10px;color:#636366}
.aim__composer-hints{display:flex;align-items:center;gap:5px;font-size:10.5px;color:#636366}
.aim__composer-actions{display:flex;align-items:center;gap:6px}

/* ── Responsive ── */
@media (max-width:860px){
  .aim__layout{flex-direction:column}
  .aim__sidebar{width:100%;min-width:0;border-right:none;border-bottom:1px solid rgba(255,255,255,.08);max-height:44%;flex-shrink:0}
  .aim__chat-list{max-height:140px}
}
`;
let Sr = !1;
function la() {
  if (Sr || typeof document > "u") return;
  Sr = !0;
  const i = document.createElement("style");
  i.textContent = sa, document.head.appendChild(i);
}
function Ke() {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
function ue() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function Et(i) {
  const p = i.trim();
  return p ? p.replace(/\/+$/, "") : Qt;
}
function ca(i) {
  const p = i.replace(/\s+/g, " ").trim();
  return p ? p.length > 42 ? `${p.slice(0, 39)}...` : p : ot;
}
function Jt(i = "") {
  const p = ue();
  return {
    id: Ke(),
    title: ot,
    model: i,
    systemPrompt: "",
    draft: "",
    messages: [],
    createdAt: p,
    updatedAt: p
  };
}
function ua(i) {
  return !i || i.role !== "user" && i.role !== "assistant" ? null : {
    id: typeof i.id == "string" ? i.id : Ke(),
    role: i.role,
    content: typeof i.content == "string" ? i.content : "",
    thinking: typeof i.thinking == "string" ? i.thinking : void 0,
    createdAt: typeof i.createdAt == "string" ? i.createdAt : ue(),
    error: !!i.error
  };
}
function da(i, p) {
  if (!i || typeof i != "object") return null;
  const c = typeof i.createdAt == "string" ? i.createdAt : ue(), d = typeof i.updatedAt == "string" ? i.updatedAt : c, h = Array.isArray(i.messages) ? i.messages.map(ua).filter(Boolean) : [];
  return {
    id: typeof i.id == "string" ? i.id : Ke(),
    title: typeof i.title == "string" && i.title.trim() ? i.title : ot,
    model: typeof i.model == "string" ? i.model : p,
    systemPrompt: typeof i.systemPrompt == "string" ? i.systemPrompt : "",
    draft: typeof i.draft == "string" ? i.draft : "",
    messages: h,
    createdAt: c,
    updatedAt: d
  };
}
function ke(i) {
  const p = Et((i == null ? void 0 : i.baseUrl) ?? Qt), c = typeof (i == null ? void 0 : i.defaultModel) == "string" ? i.defaultModel : "", d = Array.isArray(i == null ? void 0 : i.chats) ? i.chats.map((j) => da(j, c)).filter(Boolean) : [], h = d.length > 0 ? d : [Jt(c)], C = h.some((j) => j.id === (i == null ? void 0 : i.selectedChatId)) ? (i == null ? void 0 : i.selectedChatId) ?? h[0].id : h[0].id;
  return {
    baseUrl: p,
    defaultModel: c,
    selectedChatId: C,
    chats: h
  };
}
function fa() {
  try {
    const i = localStorage.getItem(Pr);
    return ke(i ? JSON.parse(i) : null);
  } catch {
    return ke(null);
  }
}
function pa(i) {
  try {
    localStorage.setItem(Pr, JSON.stringify(i));
  } catch {
  }
}
function Tr(i) {
  const p = new Date(i).getTime();
  if (!Number.isFinite(p)) return "just now";
  const c = Math.round((Date.now() - p) / 6e4);
  if (c <= 1) return "just now";
  if (c < 60) return `${c}m ago`;
  const d = Math.round(c / 60);
  return d < 24 ? `${d}h ago` : `${Math.round(d / 24)}d ago`;
}
function Or(i) {
  if (!i || !Number.isFinite(i)) return "";
  const p = ["B", "KB", "MB", "GB", "TB"];
  let c = i, d = 0;
  for (; c >= 1024 && d < p.length - 1; )
    c /= 1024, d += 1;
  return `${c >= 10 || d === 0 ? c.toFixed(0) : c.toFixed(1)} ${p[d]}`;
}
function ma(i) {
  const p = [...i.messages].reverse().find((c) => c.content.trim());
  return p ? p.content : i.draft.trim() ? i.draft.trim() : "No messages yet";
}
function ha(i, p) {
  var j, I;
  const c = [...i.matchAll(/```([\w-]*)\n?([\s\S]*?)```/g)];
  if (c.length === 0) return i;
  const d = [];
  let h = 0, C = 0;
  for (const _ of c) {
    const P = _.index ?? 0;
    P > h && d.push(/* @__PURE__ */ s.jsx("span", { children: i.slice(h, P) }, `text-${C++}`));
    const k = ((j = _[1]) == null ? void 0 : j.trim()) || "code", y = ((I = _[2]) == null ? void 0 : I.trim()) ?? "";
    d.push(
      /* @__PURE__ */ s.jsxs("div", { className: "aim__code", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "aim__code-header", children: [
          /* @__PURE__ */ s.jsx("span", { className: "aim__code-lang", children: k }),
          p && y && /* @__PURE__ */ s.jsx("button", { className: "aim__btn aim__btn--ghost aim__btn--sm", onClick: () => p(y), children: "Run in terminal" })
        ] }),
        /* @__PURE__ */ s.jsx("pre", { className: "aim__code-pre", children: y })
      ] }, `code-${C++}`)
    ), h = P + _[0].length;
  }
  return h < i.length && d.push(/* @__PURE__ */ s.jsx("span", { children: i.slice(h) }, `text-${C++}`)), d;
}
async function qt(i, p) {
  const c = await fetch(i, p);
  if (!c.ok) {
    let d = "";
    try {
      const h = await c.json();
      d = (h == null ? void 0 : h.error) ?? (h == null ? void 0 : h.message) ?? "";
    } catch {
      try {
        d = await c.text();
      } catch {
        d = "";
      }
    }
    throw new Error(`HTTP ${c.status}${d ? `: ${d}` : ""}`);
  }
  return c.json();
}
class ga extends Rr.Component {
  constructor(c) {
    super(c);
    xe(this, "bottomRef", Rr.createRef());
    xe(this, "abortController", null);
    xe(this, "selectChat", (c) => {
      const d = this.state.data.chats.find((h) => h.id === c);
      this.updateData((h) => ({
        ...h,
        selectedChatId: c
      }), {
        showSystemPrompt: !!(d != null && d.systemPrompt)
      });
    });
    xe(this, "createNewChat", () => {
      var d;
      const c = Jt(this.state.data.defaultModel || ((d = this.state.models[0]) == null ? void 0 : d.name) || "");
      this.updateData((h) => ({
        ...h,
        selectedChatId: c.id,
        chats: [c, ...h.chats]
      }), {
        showSystemPrompt: !1
      });
    });
    xe(this, "deleteChat", (c) => {
      this.setState((d) => {
        var I;
        const h = d.data.chats.filter((_) => _.id !== c);
        let C, j = !1;
        if (h.length === 0) {
          const _ = Jt(d.data.defaultModel || ((I = d.models[0]) == null ? void 0 : I.name) || "");
          C = ke({
            ...d.data,
            selectedChatId: _.id,
            chats: [_]
          });
        } else {
          const _ = d.data.selectedChatId === c ? h[0].id : d.data.selectedChatId;
          C = ke({
            ...d.data,
            selectedChatId: _,
            chats: h
          });
          const P = h.find((k) => k.id === _) ?? h[0];
          j = !!(P != null && P.systemPrompt);
        }
        return {
          data: C,
          showSystemPrompt: j
        };
      });
    });
    xe(this, "commitBaseUrl", (c = this.state.baseUrlDraft) => {
      const d = Et(c);
      return this.setState((h) => ({
        baseUrlDraft: d,
        data: ke({
          ...h.data,
          baseUrl: d
        })
      })), d;
    });
    xe(this, "refreshModels", async (c) => {
      const d = Et(c ?? this.state.data.baseUrl);
      this.setState({ connectionState: "loading", modelsError: "" });
      try {
        const [h, C] = await Promise.all([
          qt(`${d}/api/tags`),
          qt(`${d}/api/ps`).catch(() => ({ models: [] }))
        ]), j = Array.isArray(h == null ? void 0 : h.models) ? h.models : [], I = Array.isArray(C == null ? void 0 : C.models) ? C.models.map((_) => typeof (_ == null ? void 0 : _.name) == "string" ? _.name : "").filter(Boolean) : [];
        this.setState((_) => {
          var y;
          const P = _.data.defaultModel && j.some((z) => z.name === _.data.defaultModel) ? _.data.defaultModel : ((y = j[0]) == null ? void 0 : y.name) ?? _.data.defaultModel, k = _.data.chats.map((z) => z.model ? z : { ...z, model: P });
          return {
            baseUrlDraft: d,
            models: j,
            runningModels: I,
            connectionState: "online",
            modelsError: "",
            data: ke({
              ..._.data,
              baseUrl: d,
              defaultModel: P,
              chats: k
            })
          };
        });
      } catch (h) {
        this.setState({
          connectionState: "offline",
          modelsError: (h == null ? void 0 : h.message) ?? "Unable to reach Ollama."
        });
      }
    });
    xe(this, "sendMessage", async () => {
      var I;
      const c = this.getActiveChat();
      if (!c || this.state.sendingChatId) return;
      const d = c.draft.trim(), h = c.model.trim() || this.state.data.defaultModel || ((I = this.state.models[0]) == null ? void 0 : I.name) || "";
      if (!d || !h) return;
      const C = {
        id: Ke(),
        role: "user",
        content: d,
        createdAt: ue()
      }, j = {
        ...c,
        title: c.title === ot && c.messages.length === 0 ? ca(d) : c.title,
        model: h,
        draft: "",
        updatedAt: ue(),
        messages: [...c.messages, C]
      };
      this.abortController = new AbortController(), this.setState((_) => ({
        sendingChatId: c.id,
        data: ke({
          ..._.data,
          chats: _.data.chats.map((P) => P.id === c.id ? j : P)
        })
      }));
      try {
        const _ = [
          ...j.systemPrompt.trim() ? [{ role: "system", content: j.systemPrompt.trim() }] : [],
          ...j.messages.map((z) => ({
            role: z.role,
            content: z.content
          }))
        ], P = await qt(`${Et(this.state.data.baseUrl)}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model: h, stream: !1, messages: _ }),
          signal: this.abortController.signal
        }), k = (P == null ? void 0 : P.message) ?? {}, y = {
          id: Ke(),
          role: "assistant",
          content: typeof k.content == "string" && k.content.trim() ? k.content : "Ollama returned an empty response.",
          thinking: typeof k.thinking == "string" ? k.thinking : void 0,
          createdAt: ue()
        };
        this.updateChat(c.id, (z) => ({
          ...z,
          updatedAt: ue(),
          messages: [...z.messages, y]
        }), { sendingChatId: null }), this.abortController = null, this.refreshModels().catch(() => {
        });
      } catch (_) {
        const P = {
          id: Ke(),
          role: "assistant",
          content: (_ == null ? void 0 : _.name) === "AbortError" ? "Request cancelled." : `Error: ${(_ == null ? void 0 : _.message) ?? "Unknown Ollama error."}`,
          createdAt: ue(),
          error: !0
        };
        this.updateChat(c.id, (k) => ({
          ...k,
          updatedAt: ue(),
          messages: [...k.messages, P]
        }), { sendingChatId: null }), this.abortController = null;
      }
    });
    la();
    const d = fa(), h = d.chats.find((C) => C.id === d.selectedChatId) ?? d.chats[0];
    this.state = {
      data: d,
      baseUrlDraft: d.baseUrl,
      models: [],
      runningModels: [],
      connectionState: "idle",
      modelsError: "",
      sendingChatId: null,
      showSystemPrompt: !!(h != null && h.systemPrompt)
    };
  }
  componentDidMount() {
    this.refreshModels(this.state.data.baseUrl).catch(() => {
    });
  }
  componentDidUpdate(c, d) {
    d.data !== this.state.data && pa(this.state.data);
    const h = this.getActiveChat(d.data), C = this.getActiveChat(), j = (h == null ? void 0 : h.messages.length) ?? 0, I = (C == null ? void 0 : C.messages.length) ?? 0;
    (j !== I || d.sendingChatId !== this.state.sendingChatId) && window.setTimeout(() => {
      var _;
      (_ = this.bottomRef.current) == null || _.scrollIntoView({ behavior: "smooth" });
    }, 0);
  }
  componentWillUnmount() {
    var c;
    (c = this.abortController) == null || c.abort();
  }
  getActiveChat(c = this.state.data) {
    return c.chats.find((d) => d.id === c.selectedChatId) ?? c.chats[0] ?? null;
  }
  updateData(c, d) {
    this.setState((h) => ({
      ...h,
      ...d,
      data: ke(c(h.data))
    }));
  }
  updateChat(c, d, h) {
    this.updateData((C) => ({
      ...C,
      chats: C.chats.map((j) => j.id === c ? d(j) : j)
    }), h);
  }
  render() {
    var _e, oe;
    const { context: c } = this.props, { data: d, baseUrlDraft: h, models: C, runningModels: j, connectionState: I, modelsError: _, sendingChatId: P, showSystemPrompt: k } = this.state, y = this.getActiveChat(), z = [...d.chats].sort(
      (m, E) => new Date(E.updatedAt).getTime() - new Date(m.updatedAt).getTime()
    ), re = I === "online" ? "Ollama online" : I === "offline" ? "Offline" : I === "loading" ? "Connecting…" : "Not connected", de = !!(y != null && y.draft.trim() && (y != null && y.model.trim() || d.defaultModel || (_e = C[0]) != null && _e.name));
    return /* @__PURE__ */ s.jsx("div", { className: "aim", children: /* @__PURE__ */ s.jsxs("div", { className: "aim__layout", children: [
      /* @__PURE__ */ s.jsxs("aside", { className: "aim__sidebar", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "aim__sidebar-head", children: [
          /* @__PURE__ */ s.jsx("span", { className: "aim__brand", children: "AI Chat" }),
          /* @__PURE__ */ s.jsxs("div", { className: `aim__status aim__status--${I}`, children: [
            /* @__PURE__ */ s.jsx("span", { className: "aim__status-dot" }),
            /* @__PURE__ */ s.jsx("span", { children: re })
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "aim__sidebar-controls", children: [
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx("label", { className: "aim__label", children: "Ollama endpoint" }),
            /* @__PURE__ */ s.jsx(
              "input",
              {
                className: "aim__input",
                value: h,
                placeholder: Qt,
                onChange: (m) => this.setState({ baseUrlDraft: m.target.value }),
                onBlur: () => {
                  const m = this.commitBaseUrl();
                  this.refreshModels(m).catch(() => {
                  });
                },
                onKeyDown: (m) => {
                  if (m.key === "Enter") {
                    const E = this.commitBaseUrl();
                    this.refreshModels(E).catch(() => {
                    });
                  }
                }
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx("label", { className: "aim__label", children: "Running" }),
            /* @__PURE__ */ s.jsx("div", { className: "aim__running", children: j.length > 0 ? j.map((m) => /* @__PURE__ */ s.jsx("span", { className: "aim__chip aim__chip--active", children: m }, m)) : /* @__PURE__ */ s.jsx("span", { className: "aim__hint", children: "None active" }) })
          ] }),
          _ && /* @__PURE__ */ s.jsx("div", { className: "aim__error", children: _ })
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "aim__sidebar-actions", children: [
          /* @__PURE__ */ s.jsx("button", { className: "aim__btn aim__btn--primary aim__btn--sm", onClick: this.createNewChat, children: "+ New chat" }),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              className: "aim__btn aim__btn--sm",
              onClick: () => this.refreshModels().catch(() => {
              }),
              disabled: I === "loading",
              children: "Refresh"
            }
          ),
          c.executeCommand && /* @__PURE__ */ s.jsx(
            "button",
            {
              className: "aim__btn aim__btn--ghost aim__btn--sm",
              onClick: () => {
                var m;
                return (m = c.executeCommand) == null ? void 0 : m.call(c, "ollama list");
              },
              children: "ollama list"
            }
          )
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "aim__chat-list", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "aim__chat-list-head", children: [
            /* @__PURE__ */ s.jsx("span", { className: "aim__section-title", children: "Chats" }),
            /* @__PURE__ */ s.jsx("span", { className: "aim__hint", children: d.chats.length })
          ] }),
          z.length === 0 ? /* @__PURE__ */ s.jsx("div", { className: "aim__chat-list-empty", children: 'No chats yet — click "+ New chat" to get started.' }) : z.map((m) => /* @__PURE__ */ s.jsxs(
            "button",
            {
              className: `aim__chat-item${m.id === (y == null ? void 0 : y.id) ? " aim__chat-item--active" : ""}`,
              onClick: () => this.selectChat(m.id),
              children: [
                /* @__PURE__ */ s.jsxs("div", { className: "aim__chat-item-body", children: [
                  /* @__PURE__ */ s.jsx("div", { className: "aim__chat-item-title", children: m.title }),
                  /* @__PURE__ */ s.jsxs("div", { className: "aim__chat-item-meta", children: [
                    /* @__PURE__ */ s.jsx("span", { children: m.model || "—" }),
                    /* @__PURE__ */ s.jsx("span", { className: "aim__chat-item-dot", children: "·" }),
                    /* @__PURE__ */ s.jsxs("span", { children: [
                      m.messages.length,
                      " msgs"
                    ] }),
                    /* @__PURE__ */ s.jsx("span", { className: "aim__chat-item-dot", children: "·" }),
                    /* @__PURE__ */ s.jsx("span", { children: Tr(m.updatedAt) })
                  ] }),
                  /* @__PURE__ */ s.jsx("div", { className: "aim__chat-item-preview", children: ma(m) })
                ] }),
                /* @__PURE__ */ s.jsx(
                  "span",
                  {
                    className: "aim__chat-item-del",
                    role: "button",
                    "aria-label": "Delete chat",
                    onClick: (E) => {
                      E.preventDefault(), E.stopPropagation(), this.deleteChat(m.id);
                    },
                    children: "✕"
                  }
                )
              ]
            },
            m.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ s.jsx("section", { className: "aim__main", children: y && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("div", { className: "aim__toolbar", children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              className: "aim__toolbar-title",
              value: y.title,
              title: "Click to rename this chat",
              onChange: (m) => this.updateChat(y.id, (E) => ({
                ...E,
                title: m.target.value || ot,
                updatedAt: ue()
              }))
            }
          ),
          /* @__PURE__ */ s.jsx("div", { className: "aim__toolbar-sep" }),
          /* @__PURE__ */ s.jsxs("span", { className: "aim__meta-badge", children: [
            y.messages.length,
            " msgs"
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "aim__toolbar-right", children: [
            /* @__PURE__ */ s.jsx(
              "input",
              {
                className: "aim__model-input",
                list: "aim-models-list",
                value: y.model,
                placeholder: d.defaultModel || ((oe = C[0]) == null ? void 0 : oe.name) || "model",
                title: "Select or type a model name",
                onChange: (m) => this.updateChat(y.id, (E) => ({
                  ...E,
                  model: m.target.value,
                  updatedAt: ue()
                })),
                onBlur: (m) => this.updateData((E) => ({
                  ...E,
                  defaultModel: m.target.value.trim() || E.defaultModel
                }))
              }
            ),
            /* @__PURE__ */ s.jsx("datalist", { id: "aim-models-list", children: C.map((m) => {
              var E, ie;
              return /* @__PURE__ */ s.jsx("option", { value: m.name, children: [(E = m.details) == null ? void 0 : E.parameter_size, (ie = m.details) == null ? void 0 : ie.quantization_level, Or(m.size)].filter(Boolean).join(" · ") }, m.name);
            }) }),
            /* @__PURE__ */ s.jsx(
              "button",
              {
                className: "aim__btn aim__btn--sm",
                onClick: () => this.setState({ showSystemPrompt: !k }),
                children: k ? "Hide system" : "System"
              }
            ),
            /* @__PURE__ */ s.jsx(
              "button",
              {
                className: "aim__btn aim__btn--sm aim__btn--danger",
                onClick: () => this.updateChat(y.id, (m) => ({
                  ...m,
                  messages: [],
                  updatedAt: ue()
                })),
                disabled: y.messages.length === 0,
                children: "Clear"
              }
            )
          ] })
        ] }),
        k && /* @__PURE__ */ s.jsxs("div", { className: "aim__system-prompt", children: [
          /* @__PURE__ */ s.jsx("label", { className: "aim__label", children: "System prompt" }),
          /* @__PURE__ */ s.jsx(
            "textarea",
            {
              className: "aim__textarea",
              rows: 3,
              placeholder: "Optional instructions prepended to every request in this chat…",
              value: y.systemPrompt,
              onChange: (m) => this.updateChat(y.id, (E) => ({
                ...E,
                systemPrompt: m.target.value,
                updatedAt: ue()
              }))
            }
          )
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "aim__messages", children: y.messages.length === 0 ? /* @__PURE__ */ s.jsxs("div", { className: "aim__empty", children: [
          /* @__PURE__ */ s.jsx("div", { className: "aim__empty-icon", children: "◎" }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx("div", { className: "aim__empty-title", children: "Start a conversation" }),
            /* @__PURE__ */ s.jsx("div", { className: "aim__empty-text", children: "Pick a model, type a message, and send. Chats are stored locally and persist between sessions." })
          ] }),
          C.length > 0 && /* @__PURE__ */ s.jsx("div", { className: "aim__empty-models", children: C.map((m) => {
            var E;
            return /* @__PURE__ */ s.jsxs("span", { className: "aim__chip", children: [
              m.name,
              (E = m.details) != null && E.parameter_size ? ` · ${m.details.parameter_size}` : "",
              m.size ? ` · ${Or(m.size)}` : ""
            ] }, m.name);
          }) })
        ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          y.messages.map((m) => /* @__PURE__ */ s.jsxs(
            "div",
            {
              className: `aim__msg aim__msg--${m.role}${m.error ? " aim__msg--error" : ""}`,
              children: [
                /* @__PURE__ */ s.jsx("div", { className: "aim__msg-avatar", children: m.role === "assistant" ? "AI" : "YOU" }),
                /* @__PURE__ */ s.jsxs("div", { className: "aim__msg-body", children: [
                  /* @__PURE__ */ s.jsxs("div", { className: "aim__msg-meta", children: [
                    /* @__PURE__ */ s.jsx("span", { children: m.role === "assistant" ? "Assistant" : "You" }),
                    /* @__PURE__ */ s.jsx("span", { children: "·" }),
                    /* @__PURE__ */ s.jsx("span", { children: Tr(m.createdAt) })
                  ] }),
                  /* @__PURE__ */ s.jsxs("div", { className: "aim__msg-bubble", children: [
                    /* @__PURE__ */ s.jsx("div", { className: "aim__msg-text", children: m.role === "assistant" ? ha(
                      m.content,
                      c.executeCommand ? (E) => {
                        var ie;
                        return (ie = c.executeCommand) == null ? void 0 : ie.call(c, E);
                      } : void 0
                    ) : m.content }),
                    m.thinking && /* @__PURE__ */ s.jsxs("div", { className: "aim__thinking", children: [
                      /* @__PURE__ */ s.jsx("div", { className: "aim__thinking-label", children: "Thinking" }),
                      /* @__PURE__ */ s.jsx("div", { className: "aim__thinking-body", children: m.thinking })
                    ] })
                  ] })
                ] })
              ]
            },
            m.id
          )),
          P === y.id && /* @__PURE__ */ s.jsxs("div", { className: "aim__msg aim__msg--assistant", children: [
            /* @__PURE__ */ s.jsx("div", { className: "aim__msg-avatar", children: "AI" }),
            /* @__PURE__ */ s.jsxs("div", { className: "aim__msg-body", children: [
              /* @__PURE__ */ s.jsx("div", { className: "aim__msg-meta", children: /* @__PURE__ */ s.jsx("span", { children: "Assistant" }) }),
              /* @__PURE__ */ s.jsx("div", { className: "aim__msg-bubble", children: /* @__PURE__ */ s.jsx("div", { className: "aim__spinner", children: "Waiting for Ollama…" }) })
            ] })
          ] }),
          /* @__PURE__ */ s.jsx("div", { ref: this.bottomRef })
        ] }) }),
        /* @__PURE__ */ s.jsx("div", { className: "aim__composer", children: /* @__PURE__ */ s.jsxs("div", { className: "aim__composer-box", children: [
          /* @__PURE__ */ s.jsx(
            "textarea",
            {
              className: "aim__composer-input",
              placeholder: `Message ${y.model || "your model"}…`,
              value: y.draft,
              onChange: (m) => this.updateChat(y.id, (E) => ({
                ...E,
                draft: m.target.value
              })),
              onKeyDown: (m) => {
                m.key === "Enter" && !m.shiftKey && (m.preventDefault(), this.sendMessage().catch(() => {
                }));
              }
            }
          ),
          /* @__PURE__ */ s.jsxs("div", { className: "aim__composer-footer", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "aim__composer-hints", children: [
              /* @__PURE__ */ s.jsx("span", { className: "aim__kbd", children: "↵" }),
              /* @__PURE__ */ s.jsx("span", { children: "send" }),
              /* @__PURE__ */ s.jsx("span", { className: "aim__kbd", style: { marginLeft: 5 }, children: "⇧↵" }),
              /* @__PURE__ */ s.jsx("span", { children: "newline" })
            ] }),
            /* @__PURE__ */ s.jsx("div", { className: "aim__composer-actions", children: P === y.id ? /* @__PURE__ */ s.jsx(
              "button",
              {
                className: "aim__btn aim__btn--sm aim__btn--danger",
                onClick: () => {
                  var m;
                  return (m = this.abortController) == null ? void 0 : m.abort();
                },
                children: "Stop"
              }
            ) : /* @__PURE__ */ s.jsx(
              "button",
              {
                className: "aim__btn aim__btn--sm aim__btn--primary",
                onClick: () => this.sendMessage().catch(() => {
                }),
                disabled: !de,
                children: "Send"
              }
            ) })
          ] })
        ] }) })
      ] }) })
    ] }) });
  }
}
const va = {
  id: "ai",
  name: "AI Chat Manager",
  description: "Local Ollama chat manager with a two-panel workspace and persistent multi-chat sessions.",
  author: "Command-IDE",
  version: "1.0.0",
  tabType: "ai",
  tabTitle: "AI Chat Manager",
  TabComponent: ga,
  commands: [
    {
      name: "ai",
      description: "Open AI Chat Manager"
    }
  ],
  checkRequirements: () => null
};
export {
  va as default
};

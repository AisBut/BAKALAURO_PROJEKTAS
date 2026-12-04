import { g as $, p as a, a1 as be, n as ee, c as q, a2 as _e, r as w, t as te, a4 as k, a3 as xe, e as ye, d as I, x as ae, f as M, A as c, l as z, j as y, k as e, m as Ve, v as C, C as f, ba as X, B as Y, s as E, I as Z, o as Se, b as Ne, J as p } from "./index-DwUFKeC2.js";
import { F as ke } from "./Field-BPkJ1gq2.js";
var ze = M('<div class="svelte-jcxieg"><input type="range" class="svelte-jcxieg"/></div>');
function Ce(B, t) {
  $(t, !1);
  let o = a(t, "value", 8, 0), m = a(t, "id", 8, null), h = a(t, "disabled", 8, !1), D = a(t, "min", 8, 0), R = a(t, "max", 8, 100), d = a(t, "step", 8, 1);
  const v = be(), b = (A) => {
    const L = A.target;
    v("change", L.value);
  };
  ee();
  var g = ze(), i = q(g);
  _e(i), w(g), te(() => {
    k(i, "min", D()), k(i, "max", R()), k(i, "step", d()), xe(i, o()), i.disabled = h(), k(i, "id", m());
  }), ye("change", i, b), I(B, g), ae();
}
var Ie = M('<div class="slider svelte-7n16nn"><!></div>'), Me = M('<p class="value-text svelte-7n16nn"> </p>'), Be = M('<div class="field svelte-7n16nn"><!> <!> <!> <!></div>');
function Ae(B, t) {
  $(t, !1);
  const o = c(), m = c(), h = c();
  let D = a(t, "field", 8), R = a(t, "label", 8), d = a(t, "min", 8, 0), v = a(t, "max", 8, 100), b = a(t, "step", 8, 1), g = a(t, "defValue", 8), i = a(t, "value", 24, () => g() === 0 || g() ? g() : Math.floor((v() + d()) / 2)), A = a(t, "disabled", 8, !1), L = a(t, "readonly", 8, !1), le = a(t, "validation", 8), J = a(t, "onChange", 8), ne = a(t, "span", 8, 6), ie = a(t, "helpText", 24, () => {
  }), P = a(t, "iconLeft", 8), U = a(t, "iconRight", 8), V = a(t, "iconIncDec", 8, !0), re = a(t, "displayValue", 8), se = a(t, "iconLeftSize", 8, "M"), de = a(t, "iconRightSize", 8, "M"), r = c(), S = c(), G = c(), _ = c(d()), N = c(v());
  const T = (l) => {
    if (typeof l == "number" && !Number.isNaN(l))
      return l;
    if (typeof l == "string") {
      const u = Number(l);
      if (!Number.isNaN(u))
        return u;
    }
    return e(_);
  }, j = (l) => l < e(_) ? e(_) : l > e(N) ? e(N) : l, H = (l) => {
    const u = j(l), x = e(S)?.setValue(u);
    J() && x && J()({ value: u });
  }, ue = (l) => {
    const u = T(l.detail);
    H(u);
  }, K = (l) => {
    !e(S) || e(h) || H(e(m) + l);
  }, ce = () => K(-b()), fe = () => K(b());
  z(() => (y(d()), y(v())), () => {
    f(_, Math.min(d(), v())), f(N, Math.max(d(), v()));
  }), z(() => (y(i()), y(d())), () => {
    f(o, j(i() != null ? T(i()) : d()));
  }), z(() => (e(r), e(o)), () => {
    f(m, e(r) ? j(T(e(r).value ?? e(o))) : e(o));
  }), z(() => e(r), () => {
    f(h, !!(e(r)?.disabled || e(r)?.readonly));
  }), Ve(), ee(), ke(B, {
    get label() {
      return R();
    },
    get field() {
      return D();
    },
    get disabled() {
      return A();
    },
    get readonly() {
      return L();
    },
    get validation() {
      return le();
    },
    get span() {
      return ne();
    },
    get helpText() {
      return ie();
    },
    get type() {
      return y(X), Y(() => X.NUMBER);
    },
    get defaultValue() {
      return e(o);
    },
    get fieldState() {
      return e(r);
    },
    set fieldState(l) {
      f(r, l);
    },
    get fieldApi() {
      return e(S);
    },
    set fieldApi(l) {
      f(S, l);
    },
    get fieldSchema() {
      return e(G);
    },
    set fieldSchema(l) {
      f(G, l);
    },
    children: (l, u) => {
      var x = Be(), O = q(x);
      {
        var oe = (n) => {
          {
            let s = p(() => !V());
            Z(n, {
              get name() {
                return P();
              },
              get size() {
                return se();
              },
              get hoverable() {
                return V();
              },
              get disabled() {
                return e(s);
              },
              $$events: { click: ce }
            });
          }
        };
        C(O, (n) => {
          P() && n(oe);
        });
      }
      var Q = E(O, 2);
      {
        var ve = (n) => {
          var s = Ie(), F = q(s);
          Ce(F, {
            get min() {
              return e(_);
            },
            get max() {
              return e(N);
            },
            get step() {
              return b();
            },
            get value() {
              return e(m);
            },
            get disabled() {
              return e(h);
            },
            get id() {
              return e(r), Y(() => e(r).fieldId);
            },
            $$events: { change: ue }
          }), w(s), I(n, s);
        };
        C(Q, (n) => {
          e(r) && n(ve);
        });
      }
      var W = E(Q, 2);
      {
        var ge = (n) => {
          {
            let s = p(() => !V());
            Z(n, {
              get name() {
                return U();
              },
              get size() {
                return de();
              },
              get hoverable() {
                return V();
              },
              get disabled() {
                return e(s);
              },
              $$events: { click: fe }
            });
          }
        };
        C(W, (n) => {
          U() && n(ge);
        });
      }
      var me = E(W, 2);
      {
        var he = (n) => {
          var s = Me(), F = Se(s, !0);
          te(() => Ne(F, e(m))), I(n, s);
        };
        C(me, (n) => {
          re() && n(he);
        });
      }
      w(x), I(l, x);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), ae();
}
export {
  Ae as default
};

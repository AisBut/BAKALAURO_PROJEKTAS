import { g as K, h, p as a, l as k, j as x, m as N, n as O, q as c, u as d, v as Q, d as l, x as T, z as W, B as g, k as s, U as X, F as Y, J as Z, V as $, s as ee, c as te, r as ae, t as se, b as re, y as oe, A, f as ne, C as P } from "./index-DwUFKeC2.js";
import le from "./Placeholder-COkd2zSG.js";
import ie from "./Container-CLvowR6E.js";
var ce = ne('<div class="noRows svelte-1kdie20"><i class="ri-list-check-2 svelte-1kdie20"></i> </div>');
function _e(w, e) {
  K(e, !1);
  const f = () => oe(q, "$component", b), [b, y] = W(), o = A(), u = A(), { Provider: C, ContextScopes: R } = h("sdk"), q = h("component");
  let n = a(e, "dataProvider", 8), v = a(e, "noRowsMessage", 8), M = a(e, "direction", 8), j = a(e, "hAlign", 8), z = a(e, "vAlign", 8), B = a(e, "gap", 8), F = a(e, "scope", 24, () => R.Local);
  k(() => x(n()), () => {
    P(o, n()?.rows ?? []);
  }), k(() => x(n()), () => {
    P(u, n()?.loaded ?? !0);
  }), N(), O(), ie(w, {
    get direction() {
      return M();
    },
    get hAlign() {
      return j();
    },
    get vAlign() {
      return z();
    },
    get gap() {
      return B();
    },
    wrap: !0,
    children: (J, de) => {
      var _ = c(), L = d(_);
      {
        var S = (t) => {
          le(t, {});
        }, U = (t) => {
          var r = c(), i = d(r);
          X(i, 1, () => s(o), $, (D, m, E) => {
            {
              let G = Z(() => (s(m), g(() => ({ ...s(m), index: E }))));
              C(D, {
                get data() {
                  return s(G);
                },
                get scope() {
                  return F();
                },
                children: (H, ge) => {
                  var p = c(), I = d(p);
                  Y(I, e, "default", {}, null), l(H, p);
                },
                $$slots: { default: !0 }
              });
            }
          }), l(t, r);
        }, V = (t) => {
          var r = ce(), i = ee(te(r), 1, !0);
          ae(r), se(() => re(i, v())), l(t, r);
        };
        Q(L, (t) => {
          f(), g(() => f().empty) ? t(S) : (s(o), g(() => s(o).length > 0) ? t(U, 1) : s(u) && v() && t(V, 2));
        });
      }
      l(J, _);
    },
    $$slots: { default: !0 }
  }), T(), y();
}
export {
  _e as default
};

import { g as O, p as g, h as x, l as w, j as _, k as t, m as Q, n as U, q as P, u as A, v as I, d as m, x as V, z as W, A as f, C as e, c as q, r as C, w as X, f as F, y as Y, s as Z, t as ee, b as te, F as ae, J as se } from "./index-DwUFKeC2.js";
var oe = F('<div class="noRows svelte-b5lk4t"><i class="ri-list-check-2 svelte-b5lk4t"></i> </div>'), le = F('<div class="svelte-b5lk4t"><!></div>');
function ce(M, n) {
  O(n, !1);
  const S = () => Y(J, "$component", j), [j, z] = W(), c = f(), b = f();
  let l = g(n, "datasource", 8), u = g(n, "rowId", 8), D = g(n, "noRowMessage", 8);
  const J = x("component"), { styleable: N, API: T, Provider: $, ActionTypes: B } = x("sdk");
  let i = f(), v = f(!0), d = f(!1);
  const h = async (r, s) => {
    if (!r || !s) {
      e(i, void 0), e(d, !0), e(v, !1);
      return;
    }
    e(v, !0), e(d, !1);
    try {
      e(i, await T.fetchRow(r, s, !0)), e(d, t(i) == null);
    } catch {
      e(i, void 0), e(d, !0);
    } finally {
      e(v, !1);
    }
  };
  w(() => _(l()), () => {
    e(c, l().type === "table" ? l().tableId : l().id);
  }), w(() => (t(c), _(u())), () => {
    h(t(c), u());
  }), w(
    () => (t(c), _(u()), _(l())),
    () => {
      e(b, [
        {
          type: B.RefreshDatasource,
          callback: () => h(t(c), u()),
          metadata: { dataSource: l() }
        }
      ]);
    }
  ), Q(), U();
  var y = P(), E = A(y);
  {
    var G = (r) => {
      var s = le(), k = q(s);
      {
        var H = (a) => {
          var o = oe(), p = Z(q(o), 1, !0);
          C(o), ee(() => te(p, D() ?? "No row found")), m(a, o);
        }, K = (a) => {
          {
            let o = se(() => t(i) ?? null);
            $(a, {
              get actions() {
                return t(b);
              },
              get data() {
                return t(o);
              },
              children: (p, re) => {
                var R = P(), L = A(R);
                ae(L, n, "default", {}, null), m(p, R);
              },
              $$slots: { default: !0 }
            });
          }
        };
        I(k, (a) => {
          t(d) ? a(H) : a(K, -1);
        });
      }
      C(s), X(s, (a, o) => N?.(a, o), () => S().styles), m(r, s);
    };
    I(E, (r) => {
      t(v) || r(G);
    });
  }
  m(M, y), V(), z();
}
export {
  ce as default
};

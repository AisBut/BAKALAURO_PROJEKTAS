import { g as V, p as t, h as i, n as W, S as X, T as k, q as C, u as R, v as Z, d as S, C as $, k as o, J as w, a0 as ee, x as te, z as ae, A as oe, aY as P, B as y, F as re, j as r, cE as B, y as ne } from "./index-DwUFKeC2.js";
import se from "./Placeholder-COkd2zSG.js";
function ue(b, e) {
  V(e, !1);
  const d = () => ne(p, "$component", M), [M, O] = ae();
  let q = t(e, "dataSource", 8), D = t(e, "filter", 8), j = t(e, "sortColumn", 8), z = t(e, "sortOrder", 8), E = t(e, "limit", 8), F = t(e, "paginate", 8), c = t(e, "noRowsMessage", 8), u = t(e, "direction", 8), g = t(e, "hAlign", 8), m = t(e, "vAlign", 8), f = t(e, "gap", 8), G = t(e, "autoRefresh", 8);
  const p = i("component"), I = i("context"), { generateGoldenSample: J } = i("sdk");
  let n = oe();
  const v = () => {
    const s = P(I)[o(n)]?.rows || [], h = J(s);
    return { [`${P(p).id}-repeater`]: h };
  };
  var T = { getAdditionalDataContext: v };
  W(), X(b, {
    children: (s, h) => {
      {
        let _ = w(() => ({
          dataSource: q(),
          filter: D(),
          sortColumn: j(),
          sortOrder: z(),
          limit: E(),
          paginate: F(),
          autoRefresh: G()
        }));
        k(s, {
          type: "dataprovider",
          context: "provider",
          get props() {
            return o(_);
          },
          get id() {
            return o(n);
          },
          set id(l) {
            $(n, l);
          },
          children: (l, le) => {
            var x = C(), H = R(x);
            {
              var K = (a) => {
                se(a, {});
              }, L = (a) => {
                {
                  let N = w(() => (r(B), o(n), r(c()), r(u()), r(g()), r(m()), r(f()), y(() => ({
                    dataProvider: `{{ literal ${B(o(n))} }}`,
                    noRowsMessage: c(),
                    direction: u(),
                    hAlign: g(),
                    vAlign: m(),
                    gap: f()
                  }))));
                  k(a, {
                    type: "repeater",
                    context: "repeater",
                    containsSlot: !0,
                    get props() {
                      return o(N);
                    },
                    children: (Q, ie) => {
                      var A = C(), U = R(A);
                      re(U, e, "default", {}, null), S(Q, A);
                    },
                    $$slots: { default: !0 }
                  });
                }
              };
              Z(H, (a) => {
                d(), y(() => d().empty) ? a(K) : a(L, -1);
              });
            }
            S(l, x);
          },
          $$slots: { default: !0 },
          $$legacy: !0
        });
      }
    },
    $$slots: { default: !0 }
  }), ee(e, "getAdditionalDataContext", v);
  var Y = te(T);
  return O(), Y;
}
export {
  ue as default
};

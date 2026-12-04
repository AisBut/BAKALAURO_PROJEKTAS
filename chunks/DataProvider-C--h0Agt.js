import { p as i, c as A, I as K, r as k, s as G, o as he, t as Pe, a as V, b as _e, e as W, d as N, f as C, g as ye, h as X, i as be, l as d, j as l, k as e, m as xe, n as Ne, q as Ae, u as Y, v as Z, w as ke, x as Ee, y as U, z as Oe, A as g, B as P, C as v, D as De, E as Be, P as qe, F as Ce, L as $, G as Re, H as Se, J as je } from "./index-DwUFKeC2.js";
import { c as Te } from "./autoRefresh-DITnPTDZ.js";
var we = C('<nav class="spectrum-Pagination spectrum-Pagination--explicit"><div><!></div> <span class="spectrum-Body--secondary spectrum-Pagination-counter svelte-1hbel5n"> </span> <div><!></div></nav>');
function ze(Q, n) {
  let t = i(n, "page", 8), E = i(n, "goToPrevPage", 8), O = i(n, "goToNextPage", 8), f = i(n, "hasPrevPage", 8, !0), R = i(n, "hasNextPage", 8, !0);
  var m = we(), c = A(m);
  let r;
  var D = A(c);
  K(D, { name: "caret-left", size: "M" }), k(c);
  var _ = G(c, 2), S = he(_), p = G(_, 2);
  let u;
  var j = A(p);
  K(j, { name: "caret-right", size: "M" }), k(p), k(m), Pe(() => {
    r = V(c, 1, "spectrum-ActionButton spectrum-ActionButton--sizeM spectrum-ActionButton--quiet spectrum-Pagination-prevButton svelte-1hbel5n", null, r, { "is-disabled": !f() }), _e(S, `Page ${t() ?? ""}`), u = V(p, 1, "spectrum-ActionButton spectrum-ActionButton--sizeM spectrum-ActionButton--quiet spectrum-Pagination-nextButton svelte-1hbel5n", null, u, { "is-disabled": !R() });
  }), W("click", c, function(...h) {
    (f() ? E() : null)?.apply(this, h);
  }), W("click", p, function(...h) {
    (R() ? O() : null)?.apply(this, h);
  }), N(Q, m);
}
var Qe = C('<div class="loading svelte-1o2jk3v"><!></div>'), Fe = C('<div class="pagination svelte-1o2jk3v"><!></div>'), Ie = C("<!> <!>", 1), Me = C('<div class="container svelte-1o2jk3v"><!></div>');
function Ge(Q, n) {
  ye(n, !1);
  const t = () => U(e(r), "$fetch", f), E = () => U(se, "$builderStore", f), O = () => U(re, "$component", f), [f, R] = Oe(), m = g(), c = g(), r = g(), D = g(), _ = g(), S = g(), p = g();
  let u = i(n, "dataSource", 8), j = i(n, "filter", 8), h = i(n, "sortColumn", 8), F = i(n, "sortOrder", 8), B = i(n, "limit", 8), q = i(n, "paginate", 8), H = i(n, "autoRefresh", 8);
  const { styleable: ee, Provider: te, ActionTypes: T, API: ae, builderStore: se } = X("sdk"), re = X("component"), J = Te();
  let y = g({});
  const ne = (a) => Se({
    API: ae,
    datasource: a,
    options: {
      query: e(c),
      sortColumn: h(),
      sortOrder: F(),
      limit: B(),
      paginate: q()
    }
  }), oe = (a) => {
    if (!a)
      return a;
    let s = { ...a };
    return Object.entries(s).forEach(([o, I]) => {
      I.visible === !1 && delete s[o];
    }), s;
  }, ie = (a, s) => {
    !a || !s || v(y, { ...e(y), [a]: s });
  }, le = (a) => {
    if (!a)
      return;
    const s = { ...e(y) };
    delete s[a], v(y, s);
  }, ce = (a, s) => {
    if (!Object.keys(s).length)
      return a;
    const o = {
      [$.AND]: {
        conditions: [
          ...a ? [a] : [],
          ...Object.values(s || {})
        ]
      },
      onEmptyFilter: Re.RETURN_NONE
    };
    return (o[$.AND]?.conditions?.length ?? 0) > 0 ? o : {};
  };
  be(() => {
    J.clear();
  }), d(() => l(j()), () => {
    v(m, De(j()));
  }), d(() => (e(m), e(y)), () => {
    v(c, ce(e(m), e(y)));
  }), d(() => l(u()), () => {
    Be(v(r, ne(u())), "$fetch", f);
  }), d(
    () => (e(r), e(c), l(h()), l(F()), l(B()), l(q())),
    () => {
      e(r).update({
        query: e(c),
        sortColumn: h(),
        sortOrder: F(),
        limit: B(),
        paginate: q()
      });
    }
  ), d(() => t(), () => {
    v(D, oe(t().schema));
  }), d(() => E(), () => {
    v(_, !E().inBuilder || !E().selectedComponentId);
  }), d(
    () => (e(_), l(H()), e(r)),
    () => {
      J.setUp(e(_) ? H() : null, e(r).refresh);
    }
  ), d(() => (e(r), l(u())), () => {
    v(S, [
      {
        type: T.RefreshDatasource,
        callback: () => e(r).refresh(),
        metadata: { dataSource: u() }
      },
      {
        type: T.AddDataProviderQueryExtension,
        callback: ie
      },
      {
        type: T.RemoveDataProviderQueryExtension,
        callback: le
      },
      {
        type: T.SetDataProviderSorting,
        callback: ({ column: a, order: s }) => {
          let o = {};
          a && (o.sortColumn = a), s && (o.sortOrder = s), Object.keys(o)?.length && e(r).update(o);
        }
      }
    ]);
  }), d(
    () => (t(), l(u()), e(D), O(), l(B())),
    () => {
      v(p, {
        rows: t().rows,
        info: t().info,
        datasource: u() || {},
        schema: e(D),
        rowsLength: t().rows.length,
        pageNumber: t().pageNumber + 1,
        id: O()?.id,
        state: { query: t().query },
        limit: B(),
        primaryDisplay: t().definition?.primaryDisplay,
        loaded: t().loaded
      });
    }
  ), xe(), Ne();
  var w = Me(), ue = A(w);
  te(ue, {
    get actions() {
      return e(S);
    },
    get data() {
      return e(p);
    },
    children: (a, s) => {
      var o = Ae(), I = Y(o);
      {
        var de = (b) => {
          var x = Qe(), z = A(x);
          qe(z, {}), k(x), N(b, x);
        }, ve = (b) => {
          var x = Ie(), z = Y(x);
          Ce(z, n, "default", {}, null);
          var ge = G(z, 2);
          {
            var fe = (M) => {
              var L = Fe(), me = A(L);
              {
                let pe = je(() => (t(), P(() => t().pageNumber + 1)));
                ze(me, {
                  get page() {
                    return e(pe);
                  },
                  get hasPrevPage() {
                    return t(), P(() => t().hasPrevPage);
                  },
                  get hasNextPage() {
                    return t(), P(() => t().hasNextPage);
                  },
                  get goToPrevPage() {
                    return e(r), P(() => e(r).prevPage);
                  },
                  get goToNextPage() {
                    return e(r), P(() => e(r).nextPage);
                  }
                });
              }
              k(L), N(M, L);
            };
            Z(ge, (M) => {
              l(q()), t(), P(() => q() && t().supportsPagination) && M(fe);
            });
          }
          N(b, x);
        };
        Z(I, (b) => {
          t(), P(() => !t().loaded) ? b(de) : b(ve, -1);
        });
      }
      N(a, o);
    },
    $$slots: { default: !0 }
  }), k(w), ke(w, (a, s) => ee?.(a, s), () => O().styles), N(Q, w), Ee(), R();
}
export {
  Ge as default
};

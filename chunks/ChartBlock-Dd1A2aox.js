import { g as re, p as t, n as fe, S as xe, T as ee, q as be, u as ve, v as ke, d as Ae, C as we, k as a, J as te, x as Le, A as ye, j as l, cE as le, B as Se } from "./index-DwUFKeC2.js";
function Te(ae, e) {
  re(e, !1);
  let ie = t(e, "filter", 8), ne = t(e, "sortColumn", 8), ue = t(e, "sortOrder", 8), me = t(e, "limit", 8), ce = t(e, "autoRefresh", 8), m = t(e, "chartTitle", 8), c = t(e, "chartType", 8), de = t(e, "dataSource", 8), d = t(e, "palette", 8), o = t(e, "c1", 8), h = t(e, "c2", 8), g = t(e, "c3", 8), s = t(e, "c4", 8), C = t(e, "c5", 8), r = t(e, "labelColumn", 8), f = t(e, "legend", 8), x = t(e, "animate", 8), b = t(e, "dataLabels", 8), v = t(e, "height", 8), k = t(e, "width", 8), A = t(e, "valueColumn", 8), w = t(e, "stacked", 8), L = t(e, "horizontal", 8), y = t(e, "valueColumns", 8), S = t(e, "valueUnits", 8), z = t(e, "yAxisLabel", 8), U = t(e, "xAxisLabel", 8), P = t(e, "yAxisUnits", 8), T = t(e, "curve", 8), _ = t(e, "gradient", 8), R = t(e, "closeColumn", 8), V = t(e, "openColumn", 8), B = t(e, "highColumn", 8), I = t(e, "lowColumn", 8), H = t(e, "dateColumn", 8), M = t(e, "bucketCount", 8), O = t(e, "autoMaxValue", 8), W = t(e, "maxValue", 8), X = t(e, "startAngle", 8), Y = t(e, "endAngle", 8), q = t(e, "showTrack", 8), j = t(e, "lineCap", 8), E = t(e, "barLabels", 8), J = t(e, "offsetX", 8), D = t(e, "offsetY", 8), F = t(e, "textSize", 8), G = t(e, "showImage", 8), K = t(e, "imageURL", 8), N = t(e, "imageWidth", 8), Q = t(e, "imageHeight", 8), Z = t(e, "titleSize", 8), p = t(e, "showPercentage", 8), i = ye();
  fe(), xe(ae, {
    children: (oe, ze) => {
      {
        let he = te(() => ({
          dataSource: de(),
          filter: ie(),
          sortColumn: ne(),
          sortOrder: ue(),
          limit: me(),
          autoRefresh: ce()
        }));
        ee(oe, {
          type: "dataprovider",
          context: "provider",
          get props() {
            return a(he);
          },
          get id() {
            return a(i);
          },
          set id(n) {
            we(i, n);
          },
          children: (n, Ue) => {
            var $ = be(), ge = ve($);
            {
              var se = (u) => {
                {
                  let Ce = te(() => (l(le), a(i), l(v()), l(k()), l(m()), l(r()), l(A()), l(y()), l(d()), l(b()), l(f()), l(x()), l(S()), l(z()), l(U()), l(P()), l(w()), l(L()), l(T()), l(_()), l(R()), l(V()), l(B()), l(I()), l(H()), l(M()), l(o()), l(h()), l(g()), l(s()), l(C()), l(O()), l(W()), l(X()), l(Y()), l(q()), l(j()), l(E()), l(J()), l(D()), l(F()), l(G()), l(K()), l(N()), l(Q()), l(Z()), l(p()), Se(() => ({
                    dataProvider: `{{ literal ${le(a(i))} }}`,
                    height: v(),
                    width: k(),
                    title: m(),
                    labelColumn: r(),
                    valueColumn: A(),
                    valueColumns: y(),
                    palette: d(),
                    dataLabels: b(),
                    legend: f(),
                    animate: x(),
                    valueUnits: S(),
                    yAxisLabel: z(),
                    xAxisLabel: U(),
                    yAxisUnits: P(),
                    stacked: w(),
                    horizontal: L(),
                    curve: T(),
                    gradient: _(),
                    closeColumn: R(),
                    openColumn: V(),
                    highColumn: B(),
                    lowColumn: I(),
                    dateColumn: H(),
                    bucketCount: M(),
                    c1: o(),
                    c2: h(),
                    c3: g(),
                    c4: s(),
                    c5: C(),
                    autoMaxValue: O(),
                    maxValue: W(),
                    startAngle: X(),
                    endAngle: Y(),
                    showTrack: q(),
                    lineCap: j(),
                    barLabels: E(),
                    offsetX: J(),
                    offsetY: D(),
                    textSize: F(),
                    showImage: G(),
                    imageURL: K(),
                    imageWidth: N(),
                    imageHeight: Q(),
                    titleSize: Z(),
                    showPercentage: p()
                  }))));
                  ee(u, {
                    get type() {
                      return c();
                    },
                    get props() {
                      return a(Ce);
                    }
                  });
                }
              };
              ke(ge, (u) => {
                a(i) && c() && u(se);
              });
            }
            Ae(n, $);
          },
          $$slots: { default: !0 },
          $$legacy: !0
        });
      }
    },
    $$slots: { default: !0 }
  }), Le();
}
export {
  Te as default
};

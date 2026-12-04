import { g as H, p as a, l as m, j as e, k as o, m as J, n as K, x as M, A as h, C as g } from "./index-DwUFKeC2.js";
import { A as O, p as Q, f as R } from "./ApexChart-BBVbzAW1.js";
function Y(p, t) {
  H(t, !1);
  const C = h(), y = h(), x = h(), v = h(), A = h();
  let F = a(t, "title", 8), l = a(t, "dataProvider", 8), f = a(t, "labelColumn", 8), u = a(t, "valueColumn", 8), w = a(t, "height", 8), b = a(t, "width", 8), V = a(t, "animate", 8), L = a(t, "dataLabels", 8), P = a(t, "legend", 8), _ = a(t, "palette", 8), D = a(t, "c1", 8), N = a(t, "c2", 8), z = a(t, "c3", 8), I = a(t, "c4", 8), j = a(t, "c5", 8), S = a(t, "onClick", 8);
  function T(s, i, c) {
    S()?.({ segment: s, index: i, percentage: c });
  }
  const Z = (s, i) => (s.rows ?? []).map((d) => {
    const n = d?.[i];
    if (s?.schema?.[i]?.type === "datetime" && n)
      return Date.parse(n);
    const r = parseFloat(n);
    return isNaN(r) ? 0 : r;
  }), q = (s, i, c) => (s.rows ?? []).map((n) => {
    const r = n?.[i];
    if (["string", "number", "boolean"].includes(typeof r)) {
      if (c === "datetime")
        return R.Datetime(r);
    } else return "";
    return r;
  });
  m(
    () => (e(l()), e(f())),
    () => {
      g(C, l()?.schema?.[f()]?.type === "datetime" ? "datetime" : "category");
    }
  ), m(
    () => (e(l()), e(u())),
    () => {
      g(y, Z(l(), u()));
    }
  ), m(
    () => (e(l()), e(f()), o(C)),
    () => {
      g(x, q(l(), f(), o(C)));
    }
  ), m(() => e(S()), () => {
    g(v, typeof S() == "function");
  }), m(
    () => (o(y), o(x), e(_()), e(D()), e(N()), e(z()), e(I()), e(j()), e(P()), e(F()), e(L()), e(w()), e(b()), e(V()), e(l()), e(u())),
    () => {
      g(A, {
        series: o(y),
        labels: o(x),
        colors: _() === "Custom" ? [D(), N(), z(), I(), j()] : [],
        theme: { palette: Q(_()) },
        legend: {
          show: P(),
          position: "right",
          horizontalAlign: "right",
          showForSingleSeries: !0,
          showForNullSeries: !0,
          showForZeroSeries: !0
        },
        title: { text: F() },
        dataLabels: { enabled: L() },
        chart: {
          height: w() == null || w() === "" ? "auto" : w(),
          width: b() == null || b() === "" ? "100%" : b(),
          type: "donut",
          animations: { enabled: V() },
          toolbar: { show: !1 },
          zoom: { enabled: !1 },
          events: {
            dataPointSelection: function(s, i, c) {
              const d = c.dataPointIndex, n = l().rows[d], B = l().rows.map((k) => k[u()]).reduce((k, G) => k + G, 0), E = (n[u()] / B * 100).toFixed(1);
              T(n, d + 1, E);
            }
          }
        }
      });
    }
  ), J(), K(), O(p, {
    get options() {
      return o(A);
    },
    get hasClickAction() {
      return o(v);
    }
  }), M();
}
export {
  Y as default
};

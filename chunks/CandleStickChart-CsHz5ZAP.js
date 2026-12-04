import { g as E, p as a, l as C, j as e, k as d, m as G, n as H, x as J, A as g, C as y } from "./index-DwUFKeC2.js";
import { A as K, f as j } from "./ApexChart-BBVbzAW1.js";
function R(z, t) {
  E(t, !1);
  const h = g(), A = g(), N = g();
  let b = a(t, "title", 8), o = a(t, "dataProvider", 8), k = a(t, "dateColumn", 8), w = a(t, "openColumn", 8), _ = a(t, "highColumn", 8), p = a(t, "lowColumn", 8), v = a(t, "closeColumn", 8), F = a(t, "xAxisLabel", 8), L = a(t, "yAxisLabel", 8), m = a(t, "height", 8), f = a(t, "width", 8), S = a(t, "animate", 8), D = a(t, "yAxisUnits", 8), x = a(t, "onClick", 8);
  function V(l) {
    x()?.({ candlestick: l });
  }
  const q = (l, r, c) => {
    const n = c[r];
    if (o()?.schema?.[r]?.type === "datetime")
      return Date.parse(n);
    if (typeof n == "number")
      return n;
    const s = typeof n == "string";
    if (s && n.includes("-")) {
      const i = Date.parse(n);
      return isNaN(i) ? null : i;
    }
    if (s) {
      const i = parseInt(n, 10);
      return isNaN(i) ? null : i;
    }
    return null;
  }, B = (l, r, c, n, s, i) => [
    {
      data: (l.rows ?? []).map((u) => {
        const I = parseFloat(u[c]), P = parseFloat(u[n]), T = parseFloat(u[s]), U = parseFloat(u[i]);
        return [
          q(l, r, u),
          isNaN(I) ? 0 : I,
          isNaN(P) ? 0 : P,
          isNaN(T) ? 0 : T,
          isNaN(U) ? 0 : U
        ];
      })
    }
  ];
  C(
    () => (e(o()), e(k()), e(w()), e(_()), e(p()), e(v())),
    () => {
      y(h, B(o(), k(), w(), _(), p(), v()));
    }
  ), C(() => e(x()), () => {
    y(A, typeof x() == "function");
  }), C(
    () => (d(h), e(b()), e(m()), e(f()), e(S()), e(o()), e(F()), e(D()), e(L())),
    () => {
      y(N, {
        series: d(h),
        title: { text: b() },
        chart: {
          height: m() == null || m() === "" ? "auto" : m(),
          width: f() == null || f() === "" ? "100%" : f(),
          type: "candlestick",
          animations: { enabled: S() },
          toolbar: { show: !1 },
          zoom: { enabled: !1 },
          events: {
            dataPointSelection: function(l, r, c) {
              const n = c.dataPointIndex, s = o().rows[n];
              V(s);
            }
          }
        },
        xaxis: {
          tooltip: { formatter: j.Datetime },
          type: "datetime",
          title: { text: F() }
        },
        yaxis: {
          labels: { formatter: j[D()] },
          title: { text: L() }
        }
      });
    }
  ), G(), H(), K(z, {
    get options() {
      return d(N);
    },
    get hasClickAction() {
      return d(A);
    }
  }), J();
}
export {
  R as default
};

import { g as Y, p as n, l as g, j as t, k as m, m as Z, n as p, x as $, A as k, C as y } from "./index-DwUFKeC2.js";
import { A as tt, p as et } from "./ApexChart-BBVbzAW1.js";
function lt(U, a) {
  Y(a, !1);
  const L = k(), F = k(), I = k(), B = k(), N = k();
  let w = n(a, "dataProvider", 8), A = n(a, "valueColumn", 8), S = n(a, "title", 8), R = n(a, "xAxisLabel", 8), E = n(a, "yAxisLabel", 8), v = n(a, "height", 8), C = n(a, "width", 8), H = n(a, "dataLabels", 8), O = n(a, "animate", 8), V = n(a, "stacked", 8), P = n(a, "palette", 8), j = n(a, "c1", 8), q = n(a, "c2", 8), D = n(a, "c3", 8), G = n(a, "c4", 8), J = n(a, "c5", 8), x = n(a, "horizontal", 8), M = n(a, "bucketCount", 8, 10), z = n(a, "onClick", 8);
  function W(s, o, e) {
    z()?.({ rowsInBucket: s, lowerLimit: o, upperLimit: e });
  }
  const X = (s, o, e) => {
    const u = (s.rows ?? []).map((i) => parseFloat(i[o])).filter((i) => !isNaN(i)), [h, c] = K(u), r = Q(h, c, e), f = Array(e).fill(0);
    return u.forEach((i) => {
      const l = r.findIndex((_) => _.min <= i && i <= _.max);
      f[l]++;
    }), [{ data: r.map((i, l) => ({ x: `${i.min} – ${i.max}`, y: f[l] })) }];
  }, K = (s) => {
    const o = Math.floor(Math.min(...s)), e = Math.ceil(Math.max(...s));
    return [o, e];
  }, Q = (s, o, e) => {
    e = e < 2 ? 2 : Math.floor(e);
    const b = o - s, u = Math.floor(b / e), h = b - u * e, c = [];
    for (let r = 0; r < e; r++) {
      const f = c?.[c.length - 1]?.max ?? s, d = r < h ? 1 : 0;
      c.push({
        min: f,
        max: f + u + d
      });
    }
    return c;
  }, T = (s, o) => s && o === "x" || !s && o === "y" ? (e) => Math.floor(e) === e ? e : " " : (e) => e;
  g(
    () => (t(w()), t(A()), t(M())),
    () => {
      y(L, X(w(), A(), M()));
    }
  ), g(() => t(x()), () => {
    y(F, T(x(), "x"));
  }), g(() => t(x()), () => {
    y(I, T(x(), "y"));
  }), g(() => t(z()), () => {
    y(B, typeof z() == "function");
  }), g(
    () => (m(L), t(P()), t(j()), t(q()), t(D()), t(G()), t(J()), t(S()), t(H()), t(v()), t(C()), t(V()), t(O()), t(w()), t(A()), t(M()), t(x()), t(R()), m(F), t(E()), m(I)),
    () => {
      y(N, {
        series: m(L),
        colors: P() === "Custom" ? [j(), q(), D(), G(), J()] : [],
        theme: { palette: et(P()) },
        title: { text: S() },
        dataLabels: { enabled: H(), dropShadow: { enabled: !0 } },
        chart: {
          height: v() == null || v() === "" ? "auto" : v(),
          width: C() == null || C() === "" ? "100%" : C(),
          type: "bar",
          stacked: V(),
          animations: { enabled: O() },
          toolbar: { show: !1 },
          zoom: { enabled: !1 },
          events: {
            dataPointSelection: function(s, o, e) {
              const b = e.dataPointIndex, h = (w().rows || []).map((l, _) => ({ row: l, value: parseFloat(l[A()]), i: _ })).filter((l) => !isNaN(l.value)), [c, r] = K(h.map((l) => l.value)), d = Q(c, r, M())[b], i = h.filter((l) => l.value >= d.min && l.value <= d.max).map((l) => l.row);
              W(i, d.min, d.max);
            }
          }
        },
        plotOptions: { bar: { horizontal: x() } },
        xaxis: {
          type: "category",
          title: { text: R() },
          labels: { formatter: m(F) }
        },
        yaxis: {
          decimalsInFloat: 0,
          title: { text: E() },
          labels: { formatter: m(I) }
        }
      });
    }
  ), Z(), p(), tt(U, {
    get options() {
      return m(N);
    },
    get hasClickAction() {
      return m(B);
    }
  }), $();
}
export {
  lt as default
};

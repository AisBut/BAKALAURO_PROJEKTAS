import { g as R, p as a, l as r, j as e, k as l, m as V, n as W, x as X, A as o, C as c } from "./index-DwUFKeC2.js";
import { A as Y, p, f as F } from "./ApexChart-BBVbzAW1.js";
function te(K, t) {
  R(t, !1);
  const w = o(), y = o(), f = o(), A = o(), L = o(), h = o(), S = o(), P = o();
  let D = a(t, "title", 8), i = a(t, "dataProvider", 8), x = a(t, "labelColumn", 8), z = a(t, "valueColumns", 8), I = a(t, "xAxisLabel", 8), U = a(t, "yAxisLabel", 8), g = a(t, "height", 8), b = a(t, "width", 8), j = a(t, "animate", 8), N = a(t, "dataLabels", 8), T = a(t, "curve", 8), Z = a(t, "legend", 8), C = a(t, "yAxisUnits", 8), v = a(t, "palette", 8), q = a(t, "c1", 8), B = a(t, "c2", 8), E = a(t, "c3", 8), G = a(t, "c4", 8), H = a(t, "c5", 8), k = a(t, "onClick", 8);
  function M(n) {
    k()?.({ marker: n });
  }
  const O = (n, u = []) => {
    const m = n.rows ?? [];
    return u.map((s) => ({
      name: s,
      data: m.map((d) => {
        const _ = d?.[s];
        return n?.schema?.[s]?.type === "datetime" && _ ? Date.parse(_) : _;
      })
    }));
  }, Q = (n, u) => (n.rows ?? []).map((s) => {
    const d = s?.[u];
    return ["string", "number", "boolean"].includes(typeof d) ? d : "";
  }), J = (n, u, m) => {
    const s = m === "x";
    return n === "datetime" && s ? F.Datetime : s ? F.Default : F[u];
  };
  r(
    () => (e(i()), e(z())),
    () => {
      c(w, O(i(), z()));
    }
  ), r(
    () => (e(i()), e(x())),
    () => {
      c(y, Q(i(), x()));
    }
  ), r(
    () => (e(i()), e(x())),
    () => {
      c(f, i()?.schema?.[x()]?.type === "datetime" ? "datetime" : "category");
    }
  ), r(() => (l(f), e(C())), () => {
    c(A, J(l(f), C(), "x"));
  }), r(() => (l(f), e(C())), () => {
    c(L, J(l(f), C(), "y"));
  }), r(() => e(k()), () => {
    c(h, typeof k() == "function");
  }), r(() => l(h), () => {
    c(S, l(h));
  }), r(
    () => (l(w), e(T()), e(v()), e(q()), e(B()), e(E()), e(G()), e(H()), e(Z()), e(D()), e(N()), e(g()), e(b()), e(j()), e(i()), l(y), l(A), e(I()), l(L), e(U())),
    () => {
      c(P, {
        series: l(w),
        stroke: { curve: T().toLowerCase() },
        colors: v() === "Custom" ? [q(), B(), E(), G(), H()] : [],
        theme: { palette: p(v()) },
        legend: {
          show: Z(),
          position: "top",
          horizontalAlign: "right",
          showForSingleSeries: !0,
          showForNullSeries: !0,
          showForZeroSeries: !0
        },
        title: { text: D() },
        dataLabels: { enabled: N() },
        chart: {
          height: g() == null || g() === "" ? "auto" : g(),
          width: b() == null || b() === "" ? "100%" : b(),
          type: "line",
          animations: { enabled: j() },
          toolbar: { show: !1 },
          zoom: { enabled: !1 },
          events: {
            markerClick: function(n, u, m) {
              const s = m.dataPointIndex, d = i().rows[s];
              M(d);
            }
          }
        },
        xaxis: {
          categories: l(y),
          labels: { formatter: l(A) },
          title: { text: I() }
        },
        yaxis: {
          labels: { formatter: l(L) },
          title: { text: U() }
        }
      });
    }
  ), V(), W(), Y(K, {
    get options() {
      return l(P);
    },
    get hasClickAction() {
      return l(h);
    },
    get fullCursor() {
      return l(S);
    }
  }), X();
}
export {
  te as default
};

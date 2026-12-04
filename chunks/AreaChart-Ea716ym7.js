import { g as Y, p as a, l as i, j as e, k as l, m as p, n as $, x as ee, A as r, C as o } from "./index-DwUFKeC2.js";
import { A as te, p as ae, f as S } from "./ApexChart-BBVbzAW1.js";
function ne(Q, t) {
  Y(t, !1);
  const C = r(), w = r(), f = r(), A = r(), k = r(), v = r(), g = r(), P = r(), D = r();
  let I = a(t, "title", 8), c = a(t, "dataProvider", 8), h = a(t, "labelColumn", 8), z = a(t, "valueColumns", 8), T = a(t, "xAxisLabel", 8), U = a(t, "yAxisLabel", 8), x = a(t, "height", 8), y = a(t, "width", 8), j = a(t, "animate", 8), N = a(t, "dataLabels", 8), Z = a(t, "curve", 8), q = a(t, "legend", 8), b = a(t, "yAxisUnits", 8), L = a(t, "palette", 8), B = a(t, "c1", 8), E = a(t, "c2", 8), G = a(t, "c3", 8), H = a(t, "c4", 8), J = a(t, "c5", 8), K = a(t, "stacked", 8), M = a(t, "gradient", 8), F = a(t, "onClick", 8);
  function R(s) {
    F()?.({ marker: s });
  }
  const V = (s, u = []) => {
    const d = s.rows ?? [];
    return u.map((n) => ({
      name: n,
      data: d.map((m) => {
        const _ = m?.[n];
        return s?.schema?.[n]?.type === "datetime" && _ ? Date.parse(_) : _;
      })
    }));
  }, W = (s, u) => (s.rows ?? []).map((n) => {
    const m = n?.[u];
    return ["string", "number", "boolean"].includes(typeof m) ? m : "";
  }), O = (s, u, d) => {
    const n = d === "x";
    return s === "datetime" && n ? S.Datetime : n ? S.Default : S[u];
  }, X = (s) => s ? {
    type: "gradient",
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.7,
      opacityTo: 0.9,
      stops: [0, 90, 100]
    }
  } : { type: "solid" };
  i(
    () => (e(c()), e(z())),
    () => {
      o(C, V(c(), z()));
    }
  ), i(
    () => (e(c()), e(h())),
    () => {
      o(w, W(c(), h()));
    }
  ), i(
    () => (e(c()), e(h())),
    () => {
      o(f, c()?.schema?.[h()]?.type === "datetime" ? "datetime" : "category");
    }
  ), i(() => (l(f), e(b())), () => {
    o(A, O(l(f), b(), "x"));
  }), i(() => (l(f), e(b())), () => {
    o(k, O(l(f), b(), "y"));
  }), i(() => e(M()), () => {
    o(v, X(M()));
  }), i(() => e(F()), () => {
    o(g, typeof F() == "function");
  }), i(() => l(g), () => {
    o(P, l(g));
  }), i(
    () => (l(C), e(Z()), e(L()), e(B()), e(E()), e(G()), e(H()), e(J()), l(v), e(q()), e(I()), e(N()), e(x()), e(y()), e(K()), e(j()), e(c()), l(w), l(A), e(T()), l(k), e(U())),
    () => {
      o(D, {
        series: l(C),
        stroke: { curve: Z().toLowerCase() },
        colors: L() === "Custom" ? [B(), E(), G(), H(), J()] : [],
        theme: { palette: ae(L()) },
        fill: l(v),
        legend: {
          show: q(),
          position: "top",
          horizontalAlign: "right",
          showForSingleSeries: !0,
          showForNullSeries: !0,
          showForZeroSeries: !0
        },
        title: { text: I() },
        dataLabels: { enabled: N() },
        chart: {
          height: x() == null || x() === "" ? "auto" : x(),
          width: y() == null || y() === "" ? "100%" : y(),
          type: "area",
          stacked: K(),
          animations: { enabled: j() },
          toolbar: { show: !1 },
          zoom: { enabled: !1 },
          events: {
            markerClick: function(s, u, d) {
              const n = d.dataPointIndex, m = c().rows[n];
              R(m);
            }
          }
        },
        xaxis: {
          categories: l(w),
          labels: { formatter: l(A) },
          title: { text: T() }
        },
        yaxis: {
          labels: { formatter: l(k) },
          title: { text: U() }
        }
      });
    }
  ), p(), $(), te(Q, {
    get options() {
      return l(D);
    },
    get hasClickAction() {
      return l(g);
    },
    get fullCursor() {
      return l(P);
    }
  }), ee();
}
export {
  ne as default
};

import { g as R, p as a, l as c, j as e, k as l, m as V, n as W, x as X, A as u, C as d } from "./index-DwUFKeC2.js";
import { A as Y, p, f as S } from "./ApexChart-BBVbzAW1.js";
function te(J, t) {
  R(t, !1);
  const w = u(), A = u(), f = u(), C = u(), k = u(), F = u(), z = u();
  let o = a(t, "dataProvider", 8), x = a(t, "labelColumn", 8), P = a(t, "valueColumns", 8), D = a(t, "title", 8), B = a(t, "xAxisLabel", 8), I = a(t, "yAxisLabel", 8), b = a(t, "height", 8), g = a(t, "width", 8), U = a(t, "dataLabels", 8), j = a(t, "animate", 8), N = a(t, "legend", 8), O = a(t, "stacked", 8), y = a(t, "yAxisUnits", 8), L = a(t, "palette", 8), T = a(t, "c1", 8), Z = a(t, "c2", 8), q = a(t, "c3", 8), E = a(t, "c4", 8), G = a(t, "c5", 8), m = a(t, "horizontal", 8), _ = a(t, "onClick", 8);
  function K(s) {
    _()?.({ bar: s });
  }
  const M = (s, h = []) => {
    const r = s.rows ?? [];
    return h.map((n) => ({
      name: n,
      data: r.map((i) => {
        const v = i?.[n];
        return s?.schema?.[n]?.type === "datetime" && v ? Date.parse(v) : v;
      })
    }));
  }, Q = (s, h) => (s.rows ?? []).map((n) => {
    const i = n?.[h];
    return ["string", "number", "boolean"].includes(typeof i) ? i : "";
  }), H = (s, h, r, n) => {
    const i = n === "y" && r || n === "x" && !r;
    return s === "datetime" && i ? S.Datetime : i ? S.Default : S[h];
  };
  c(
    () => (e(o()), e(P())),
    () => {
      d(w, M(o(), P()));
    }
  ), c(
    () => (e(o()), e(x())),
    () => {
      d(A, Q(o(), x()));
    }
  ), c(
    () => (e(o()), e(x())),
    () => {
      d(f, o()?.schema?.[x()]?.type === "datetime" ? "datetime" : "category");
    }
  ), c(
    () => (l(f), e(y()), e(m())),
    () => {
      d(C, H(l(f), y(), m(), "x"));
    }
  ), c(
    () => (l(f), e(y()), e(m())),
    () => {
      d(k, H(l(f), y(), m(), "y"));
    }
  ), c(() => e(_()), () => {
    d(F, typeof _() == "function");
  }), c(
    () => (l(w), e(L()), e(T()), e(Z()), e(q()), e(E()), e(G()), e(N()), e(D()), e(U()), e(b()), e(g()), e(O()), e(j()), e(o()), e(m()), l(A), l(C), e(B()), l(k), e(I())),
    () => {
      d(z, {
        series: l(w),
        colors: L() === "Custom" ? [T(), Z(), q(), E(), G()] : [],
        theme: { palette: p(L()) },
        legend: {
          show: N(),
          position: "top",
          horizontalAlign: "right",
          showForSingleSeries: !0,
          showForNullSeries: !0,
          showForZeroSeries: !0
        },
        title: { text: D() },
        dataLabels: { enabled: U(), dropShadow: { enabled: !0 } },
        chart: {
          height: b() == null || b() === "" ? "auto" : b(),
          width: g() == null || g() === "" ? "100%" : g(),
          type: "bar",
          stacked: O(),
          animations: { enabled: j() },
          toolbar: { show: !1 },
          zoom: { enabled: !1 },
          events: {
            dataPointSelection: function(s, h, r) {
              const n = r.dataPointIndex, i = o().rows[n];
              K(i);
            }
          }
        },
        plotOptions: { bar: { horizontal: m() } },
        // We can just always provide the categories to the xaxis and horizontal mode automatically handles "tranposing" the categories to the yaxis, but certain things like labels need to be manually put on a certain axis based on the selected mode. Titles do not need to be handled this way, they are exposed to the user as "X axis" and Y Axis" so flipping them would be confusing.
        xaxis: {
          categories: l(A),
          labels: { formatter: l(C) },
          title: { text: B() }
        },
        // Providing `type: "datetime"` normally makes Apex Charts parse unix time nicely with no additonal config, but bar charts in horizontal mode don't have a default setting for parsing the labels of dates, and will just spit out the unix time value. It also doesn't seem to respect any date based formatting properties passed in. So we'll just manually format the labels, the chart still sorts the dates correctly in any case
        yaxis: {
          labels: { formatter: l(k) },
          title: { text: I() }
        }
      });
    }
  ), V(), W(), Y(J, {
    get options() {
      return l(z);
    },
    get hasClickAction() {
      return l(F);
    }
  }), X();
}
export {
  te as default
};

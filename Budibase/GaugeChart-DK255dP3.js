import { g as ae, p as a, l as h, j as e, k as m, m as ne, n as le, x as ie, A as b, C as x } from "./index-DwUFKeC2.js";
import { A as re, p as oe } from "./ApexChart-BBVbzAW1.js";
function ue(p, t) {
  ae(t, !1);
  const A = b(), w = b(), C = b(), k = b();
  let c = a(t, "dataProvider", 8), V = a(t, "labelColumn", 8), M = a(t, "valueColumn", 8), P = a(t, "autoMaxValue", 8), z = a(t, "maxValue", 8), S = a(t, "onClick", 8), L = a(t, "title", 8), y = a(t, "palette", 8), _ = a(t, "c1", 8), N = a(t, "c2", 8), I = a(t, "c3", 8), W = a(t, "c4", 8), E = a(t, "c5", 8), d = a(t, "animate", 8), F = a(t, "startAngle", 8), H = a(t, "endAngle", 8), X = a(t, "showTrack", 8), Y = a(t, "lineCap", 8), q = a(t, "dataLabels", 8), B = a(t, "offsetX", 8), G = a(t, "offsetY", 8), R = a(t, "textSize", 8), T = a(t, "showImage", 8), U = a(t, "imageURL", 8), j = a(t, "imageWidth", 8), D = a(t, "imageHeight", 8), O = a(t, "height", 8), J = a(t, "width", 8), K = a(t, "titleSize", 8), v = a(t, "showPercentage", 8);
  const Q = (n) => {
    const l = Number(n);
    return Number.isFinite(l) ? `${l.toFixed(2)}%` : "";
  }, Z = (n, l) => {
    if (!v() || !(Array.isArray(n?.config?.series) && n.config.series.length === 1))
      return;
    const i = n?.globals?.dom?.baseEl?.querySelector(".apexcharts-datalabels-group");
    if (!i)
      return;
    const o = i.querySelector(".apexcharts-datalabel-value");
    o && (o.textContent = l == null ? "" : Q(l));
  }, $ = (n, l, r, i) => {
    const s = (n?.rows ?? []).map((u) => {
      const g = u?.[l];
      if (n?.schema?.[l]?.type === "datetime" && g)
        return Date.parse(g);
      const f = parseFloat(g);
      return isNaN(f) || f <= 0 ? 0 : f;
    });
    if (r) {
      let u = Math.max(...s);
      return u <= 0 && (u = 1), s.map((f) => f / u * 100);
    }
    return !r && Number(i) ? s.map((g) => g / i * 100) : s;
  }, ee = (n, l) => (n?.rows ?? []).map((o) => {
    const s = o?.[l];
    return ["string", "number", "boolean"].includes(typeof s) ? s : "";
  });
  function te(n, l) {
    S()?.({ line: n, index: l });
  }
  h(() => e(S()), () => {
    x(A, typeof S() == "function");
  }), h(
    () => (e(c()), e(M()), e(P()), e(z())),
    () => {
      x(w, $(c(), M(), P(), z()));
    }
  ), h(
    () => (e(c()), e(V())),
    () => {
      x(C, ee(c(), V()));
    }
  ), h(
    () => (m(w), e(O()), e(J()), e(d()), e(c()), e(F()), e(H()), e(v()), e(L()), e(K()), e(q()), e(B()), e(G()), e(R()), e(X()), e(T()), e(U()), e(j()), e(D()), m(C), e(y()), e(_()), e(N()), e(I()), e(W()), e(E()), e(Y())),
    () => {
      x(k, {
        series: m(w),
        chart: {
          height: Number(O()),
          width: J(),
          type: "radialBar",
          animations: {
            enabled: d() ?? !0,
            animateGradually: { enabled: d() ?? !0 },
            dynamicAnimation: { enabled: d() ?? !0 }
          },
          events: {
            dataPointSelection: function(n, l, r) {
              const i = r?.dataPointIndex, o = c()?.rows?.[i];
              te(o, i);
            },
            dataPointMouseEnter: function(n, l, r) {
              const i = r?.w, o = r?.seriesIndex, s = i?.config?.series?.[o];
              Z(i, s);
            },
            dataPointMouseLeave: function(n, l, r) {
              Z(r?.w, null);
            }
          }
        },
        plotOptions: {
          radialBar: {
            startAngle: F(),
            endAngle: H(),
            dataLabels: {
              name: { show: !0, fontSize: "22px" },
              value: {
                show: v(),
                fontSize: "16px",
                formatter: function(n) {
                  return Q(n);
                },
                color: "var(--spectrum-global-color-gray-600)"
              },
              total: {
                show: !0,
                label: L(),
                // Nothingburger function to override default behaviour
                formatter: function() {
                },
                fontSize: `${K()}px`,
                color: "var(--spectrum-global-color-gray-600)"
              }
            },
            barLabels: {
              enabled: q(),
              useSeriesColors: !0,
              offsetX: B(),
              offsetY: G(),
              fontSize: `${R()}px`
            },
            track: {
              show: X(),
              strokeWidth: "25%",
              background: "#808080",
              opacity: 0.5
            },
            hollow: {
              margin: 15,
              image: T() ? U() : "",
              imageClipped: !1,
              imageWidth: j(),
              imageHeight: D(),
              position: "back"
            }
          }
        },
        labels: m(C),
        colors: y() === "Custom" ? [_(), N(), I(), W(), E()] : [],
        theme: { palette: oe(y()) },
        stroke: { lineCap: Y() }
      });
    }
  ), ne(), le(), re(p, {
    get options() {
      return m(k);
    },
    get hasClickAction() {
      return m(A);
    }
  }), ie();
}
export {
  ue as default
};

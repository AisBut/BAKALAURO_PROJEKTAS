import { g as V, aN as s, p, h as E, A as r, i as $, l as d, j as P, k as t, m as q, n as z, aO as I, C as c, w as N, d as O, x as S, y as T, z as B, c as F, f as G, r as H } from "./index-DwUFKeC2.js";
import { u as J } from "./utc-DcyCAlzx.js";
var K = G("<div><!></div>");
function W(A, i) {
  V(i, !1);
  const l = () => T(w, "$component", D), [D, k] = B(), n = r(), f = r(), h = r(), m = r();
  s.extend(J);
  let g = p(i, "dataProvider", 8), L = p(i, "field", 8), _ = p(i, "defaultValue", 8);
  const w = E("component"), { styleable: Q, ActionTypes: v, getAction: x } = E("sdk"), b = [
    "Last 1 day",
    "Last 7 days",
    "Last 30 days",
    "Last 3 months",
    "Last 6 months",
    "Last 1 year"
  ];
  let u = r(b.includes(_()) ? _() : "Last 30 days");
  const j = (a, e) => {
    if (!a || !e)
      return null;
    let o = s.utc().subtract(1, "year"), R = s.utc().add(1, "day");
    return e === "Last 1 day" ? o = s.utc().subtract(1, "day") : e === "Last 7 days" ? o = s.utc().subtract(7, "days") : e === "Last 30 days" ? o = s.utc().subtract(30, "days") : e === "Last 3 months" ? o = s.utc().subtract(3, "months") : e === "Last 6 months" && (o = s.utc().subtract(6, "months")), {
      range: { [a]: { low: o.format(), high: R.format() } }
    };
  };
  $(() => {
    t(h)?.(l().id);
  }), d(() => P(g()), () => {
    c(n, g()?.id);
  }), d(() => t(n), () => {
    c(f, x(t(n), v.AddDataProviderQueryExtension));
  }), d(() => t(n), () => {
    c(h, x(t(n), v.RemoveDataProviderQueryExtension));
  }), d(() => (P(L()), t(u)), () => {
    c(m, j(L(), t(u)));
  }), d(() => (t(f), l(), t(m)), () => {
    t(f)?.(l().id, t(m));
  }), q(), z();
  var y = K(), C = F(y);
  I(C, {
    placeholder: null,
    get options() {
      return b;
    },
    get value() {
      return t(u);
    },
    $$events: { change: (a) => c(u, a.detail) }
  }), H(y), N(y, (a, e) => Q?.(a, e), () => l().styles), O(A, y), S(), k();
}
export {
  W as default
};

import { g as Z, h as g, p as S, Y as E, k as r, l as G, m as H, n as I, F as J, v as K, Z as L, w as N, t as z, d as f, x as Q, z as T, A as v, C as _, c as C, s as X, f as $, r as O, j as w, B as k, a as x, y as M, q as ee, u as te, U as se, V as ae } from "./index-DwUFKeC2.js";
import ne from "./Placeholder-COkd2zSG.js";
var re = $("<div><!></div>"), oe = $("<div><!> <!></div>");
function de(j, o) {
  Z(o, !1);
  const n = () => M(q, "$component", p), A = () => M(W, "$builderStore", p), [p, B] = T(), b = v(), { styleable: R, builderStore: W } = g("sdk"), q = g("component");
  let s = S(o, "type", 8, "mainSidebar"), D = S(o, "minSize", 8, 250), l = {
    mainSidebar: 2,
    sidebarMain: 2,
    oneColumn: 1,
    twoColumns: 2,
    threeColumns: 3
  }, d = v(), u = v();
  const F = (e) => {
    const t = new ResizeObserver((i) => {
      if (!i?.[0])
        return;
      const m = i[0].target;
      _(u, m.clientWidth);
    });
    return t.observe(e), t;
  };
  function P(e) {
    const t = Math.floor(e / D()) || 100;
    if (l[s()] <= t)
      return !1;
    if (l[s()] > t)
      return t;
  }
  E(() => {
    let e = F(r(d));
    return () => {
      e.disconnect();
    };
  }), G(() => r(u), () => {
    _(b, P(r(u)));
  }), H(), I();
  var a = oe(), h = C(a);
  J(h, o, "default", {}, null);
  var U = X(h, 2);
  {
    var V = (e) => {
      var t = ee(), i = te(t);
      se(
        i,
        1,
        () => (w(s()), n(), k(() => new Array(l[s()] - n().children))),
        ae,
        (m, le) => {
          var c = re();
          let y;
          var Y = C(c);
          ne(Y, {}), O(c), z(() => y = x(c, 1, "svelte-145y9cj", null, y, { placeholder: A().inBuilder })), f(m, c);
        }
      ), f(e, t);
    };
    K(U, (e) => {
      w(s()), n(), k(() => l[s()] - n().children > 0) && e(V);
    });
  }
  O(a), L(a, (e) => _(d, e), () => r(d)), N(a, (e, t) => R?.(e, t), () => n().styles), z(() => x(a, 1, `${s() ?? ""} columns-${r(b) ?? ""}`, "svelte-145y9cj")), f(j, a), Q(), B();
}
export {
  de as default
};

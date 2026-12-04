import { g as J, p as n, h as g, l as m, j as o, m as M, n as N, ci as O, k as _, w as S, d as V, x as q, y as B, z as D, A as v, c as E, f as F, r as G, C as y } from "./index-DwUFKeC2.js";
var H = F('<div class="svelte-a67ia9"><!></div>');
function K(x, t) {
  J(t, !1);
  const r = () => B(k, "$component", h), [h, z] = D(), i = v(), l = v();
  let c = n(t, "text", 8, ""), f = n(t, "color", 24, () => {
  }), d = n(t, "align", 8, "left"), u = n(t, "size", 8, "14px");
  const k = g("component"), { styleable: w } = g("sdk"), b = (e, s, j, A) => {
    let p = { "text-align": j, "font-size": A || "14px" };
    return s && (p.color = s), { ...e, normal: { ...e.normal, ...p } };
  }, C = (e) => {
    if (e == null)
      return "";
    if (typeof e != "string")
      try {
        return JSON.stringify(e);
      } catch {
        return "";
      }
    return e;
  };
  m(
    () => (r(), o(f()), o(d()), o(u())),
    () => {
      y(i, b(r().styles, f(), d(), u()));
    }
  ), m(() => o(c()), () => {
    y(l, C(c()));
  }), M(), N();
  var a = H(), T = E(a);
  O(T, {
    get value() {
      return _(l);
    }
  }), G(a), S(a, (e, s) => w?.(e, s), () => _(i)), V(x, a), q(), z();
}
export {
  K as default
};

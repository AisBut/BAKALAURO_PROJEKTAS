import { g as z, h as p, p as a, n as S, w as j, t as q, d as A, a0 as B, x as D, z as E, f as F, c as G, o as s, s as c, r as H, b as l, y as I } from "./index-DwUFKeC2.js";
var J = F('<div class="container svelte-20bmpo"><p class="title svelte-20bmpo"> </p> <h3 class="value svelte-20bmpo"> </h3> <p class="label svelte-20bmpo"> </p></div>');
function L(v, t) {
  z(t, !1);
  const i = () => I(d, "$component", m), [m, u] = E(), { styleable: b } = p("sdk"), d = p("component"), o = "";
  let _ = a(t, "title", 8, ""), f = a(t, "value", 8, ""), h = a(t, "label", 8, "");
  var x = { className: o };
  S();
  var e = J(), n = G(e), g = s(n, !0), r = c(n, 2), y = s(r, !0), C = c(r, 2), N = s(C, !0);
  H(e), j(e, (k, w) => b?.(k, w), () => i().styles), q(() => {
    l(g, _()), l(y, f()), l(N, h());
  }), A(v, e), B(t, "className", o);
  var $ = D(x);
  return u(), $;
}
export {
  L as default
};

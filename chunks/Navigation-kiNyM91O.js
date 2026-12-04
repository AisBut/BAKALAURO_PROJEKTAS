import { g as z, h as v, p as c, n as C, v as F, F as N, w as d, d as f, x as q, z as A, s as B, c as o, f as g, r as l, y as D, o as E, t as G, a4 as H } from "./index-DwUFKeC2.js";
var I = g('<div class="nav__top svelte-rjmfhw"><a href="/"><img class="logo svelte-rjmfhw" alt="logo" height="48"/></a></div>'), J = g('<div class="nav svelte-rjmfhw"><!> <div class="nav__menu svelte-rjmfhw"><!></div></div>');
function M(m, t) {
  z(t, !1);
  const _ = () => D(w, "$component", h), [h, p] = A(), { linkable: u, styleable: b } = v("sdk"), w = v("component");
  let j = c(t, "logoUrl", 8), y = c(t, "hideLogo", 8);
  C();
  var e = J(), n = o(e);
  {
    var k = (a) => {
      var s = I(), r = o(s), L = E(r);
      d(r, (U) => u?.(U)), l(s), G(() => H(L, "src", j() || "/builder/bblogo.png")), f(a, s);
    };
    F(n, (a) => {
      y() || a(k);
    });
  }
  var i = B(n, 2), x = o(i);
  N(x, t, "default", {}, null), l(i), l(e), d(e, (a, s) => b?.(a, s), () => _().styles), f(m, e), q(), p();
}
export {
  M as default
};

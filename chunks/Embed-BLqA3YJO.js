import { g as w, h as v, p as B, n as q, q as z, u as C, v as E, d as o, x as L, z as P, B as j, y as p, aL as A, r as u, w as f, c as D, f as b } from "./index-DwUFKeC2.js";
import F from "./Placeholder-COkd2zSG.js";
var G = b('<div class="embed svelte-g2wi45"></div>'), H = b("<div><!></div>");
function K(_, r) {
  w(r, !1);
  const n = () => p(y, "$component", d), i = () => p(g, "$builderStore", d), [d, h] = P(), { styleable: l, builderStore: g } = v("sdk"), y = v("component");
  let c = B(r, "embed", 8);
  q();
  var m = z(), $ = C(m);
  {
    var k = (t) => {
      var e = G();
      A(e, c, !0), u(e), f(e, (s, a) => l?.(s, a), () => n().styles), o(t, e);
    }, x = (t) => {
      var e = H(), s = D(e);
      F(s, {}), u(e), f(e, (a, S) => l?.(a, S), () => ({ ...n().styles, empty: !0 })), o(t, e);
    };
    E($, (t) => {
      c() ? t(k) : (i(), j(() => i().inBuilder) && t(x, 1));
    });
  }
  o(_, m), L(), h();
}
export {
  K as default
};

import { g as $, h as t, p as k, n as g, q as S, u as y, v as B, d, x as P, z as j, B as i, y as p, o as q, t as z, b as C, j as w, f as A } from "./index-DwUFKeC2.js";
var D = A('<div class="svelte-1s9p0c1"> </div>');
function F(m, s) {
  $(s, !1);
  const a = () => p(u, "$builderStore", n), o = () => p(v, "$component", n), [n, f] = j(), { builderStore: u } = t("sdk"), v = t("component"), _ = t("block");
  let r = k(s, "text", 8, void 0);
  g();
  var c = S(), b = y(c);
  {
    var h = (e) => {
      var l = D(), x = q(l, !0);
      z(() => C(x, (w(r()), o(), i(() => r() || _?.name || o().name || "Placeholder")))), d(e, l);
    };
    B(b, (e) => {
      a(), i(() => a().inBuilder) && e(h);
    });
  }
  d(m, c), P(), f();
}
export {
  F as default
};

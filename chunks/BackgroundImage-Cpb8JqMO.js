import { g as x, h as r, p as c, l as q, j as i, k as a, m as C, n as $, F as j, w, t as z, d as A, x as B, z as F, A as I, c as d, f as D, r as p, au as E, y as G, C as u } from "./index-DwUFKeC2.js";
var H = D('<div class="outer svelte-162qrll"><div class="inner svelte-162qrll"><!></div></div>');
function K(f, s) {
  x(s, !1);
  const _ = () => G(y, "$component", m), [m, v] = F(), { styleable: g } = r("sdk"), y = r("component");
  let o = c(s, "url", 8), l = c(s, "position", 8), e = I("");
  q(
    () => (i(o()), a(e), i(l())),
    () => {
      o() && u(e, a(e) + `background-image: url("${o()}");`), l() && u(e, a(e) + `background-position: ${l()};`);
    }
  ), C(), $();
  var t = H(), n = d(t), k = d(n);
  j(k, s, "default", {}, null), p(n), p(t), w(t, (b, h) => g?.(b, h), () => _().styles), z(() => E(n, a(e))), A(f, t), B(), v();
}
export {
  K as default
};

import { g as z, h as d, p as B, n as w, q as C, u as I, v as K, d as r, x as P, z as j, B as u, y as v, w as f, t as A, a4 as _, aK as D, c as E, r as F, f as g } from "./index-DwUFKeC2.js";
import G from "./Placeholder-COkd2zSG.js";
var H = g("<img/>"), J = g('<div class="placeholder svelte-q8zycx"><!></div>');
function N(h, l) {
  z(l, !1);
  const a = () => v(x, "$component", c), n = () => v(b, "$builderStore", c), [c, y] = j(), { styleable: i, builderStore: b } = d("sdk"), x = d("component");
  let m = B(l, "url", 8);
  w();
  var p = C(), $ = I(p);
  {
    var k = (t) => {
      var e = H();
      f(e, (s, o) => i?.(s, o), () => a().styles), A(() => {
        _(e, "src", m()), _(e, "alt", (a(), u(() => a().name)));
      }), D(e), r(t, e);
    }, S = (t) => {
      var e = J(), s = E(e);
      G(s, {}), F(e), f(e, (o, q) => i?.(o, q), () => ({ ...a().styles, empty: !0 })), r(t, e);
    };
    K($, (t) => {
      m() ? t(k) : (n(), u(() => n().inBuilder) && t(S, 1));
    });
  }
  r(h, p), P(), y();
}
export {
  N as default
};

import { g as Z, h as x, p as t, l as y, j as C, m as $, n as ee, v as te, w as b, t as p, d as H, a0 as ae, x as se, y as le, z as ie, f as A, c as U, s as n, o as c, r as w, k as N, b as v, au as T, a4 as W, A as j, C as z } from "./index-DwUFKeC2.js";
var re = A('<img class="image svelte-1l8fiug" alt=""/>'), oe = A('<div class="container svelte-1l8fiug"><!> <div class="content svelte-1l8fiug"><h2 class="heading svelte-1l8fiug"> </h2> <h4 class="text svelte-1l8fiug"> </h4> <a class="svelte-1l8fiug"> </a></div></div>');
function ce(I, e) {
  Z(e, !1);
  const r = () => le(E, "$component", S), [S, q] = ie(), d = j(), g = j(), { styleable: B, linkable: D } = x("sdk"), E = x("component"), m = "";
  let o = t(e, "imageUrl", 8, ""), F = t(e, "heading", 8, ""), G = t(e, "description", 8, ""), J = t(e, "linkText", 8, ""), K = t(e, "linkUrl", 8), L = t(e, "linkColor", 8), M = t(e, "linkHoverColor", 8), O = t(e, "imageHeight", 8), h = t(e, "cardWidth", 8);
  y(() => (r(), C(h())), () => {
    z(d, {
      ...r().styles,
      normal: { ...r().styles.normal, width: h() }
    });
  }), y(() => C(o()), () => {
    z(g, !!o());
  }), $();
  var P = { className: m };
  ee();
  var l = oe(), _ = U(l);
  {
    var Q = (a) => {
      var s = re();
      p(() => {
        T(s, `--imageHeight: ${O() ?? ""}`), W(s, "src", o());
      }), H(a, s);
    };
    te(_, (a) => {
      N(g) && a(Q);
    });
  }
  var f = n(_, 2), u = U(f), R = c(u, !0), k = n(u, 2), V = c(k, !0), i = n(k, 2), X = c(i, !0);
  b(i, (a) => D?.(a)), w(f), w(l), b(l, (a, s) => B?.(a, s), () => N(d)), p(() => {
    v(R, F()), v(V, G()), T(i, `--linkColor: ${L() ?? ""}; --linkHoverColor: ${M() ?? ""}`), W(i, "href", K() || "/"), v(X, J());
  }), H(I, l), ae(e, "className", m);
  var Y = se(P);
  return q(), Y;
}
export {
  ce as default
};

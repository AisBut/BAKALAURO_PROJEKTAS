import { g as H, h as b, p as v, l as J, j as K, m as M, n as N, v as O, w as m, t as f, d as u, x as P, z as Q, s as p, f as y, c as l, o as d, r as o, k as R, a4 as k, b as x, A as T, y as V, C as W } from "./index-DwUFKeC2.js";
var X = y('<div class="image-block svelte-16vobh5"><img class="image svelte-16vobh5" alt=""/></div>'), Y = y('<div class="container svelte-16vobh5"><a class="svelte-16vobh5"><div class="stackedlist svelte-16vobh5"><!> <div class="content svelte-16vobh5"><div class="heading svelte-16vobh5"> </div> <div class="subheading svelte-16vobh5"> </div></div></div></a></div>');
function $(U, a) {
  H(a, !1);
  const w = () => V(I, "$component", C), [C, j] = Q(), r = T(), { styleable: z, linkable: A } = b("sdk"), I = b("component");
  let n = v(a, "imageUrl", 8, ""), L = v(a, "heading", 8, ""), S = v(a, "subheading", 8, ""), q = v(a, "destinationUrl", 8, "/");
  J(() => K(n()), () => {
    W(r, !!n());
  }), M(), N();
  var s = Y(), t = l(s), c = l(t), _ = l(c);
  {
    var B = (e) => {
      var i = X(), G = d(i);
      f(() => k(G, "src", n())), u(e, i);
    };
    O(_, (e) => {
      R(r) && e(B);
    });
  }
  var h = p(_, 2), g = l(h), D = d(g, !0), E = p(g, 2), F = d(E, !0);
  o(h), o(c), o(t), m(t, (e) => A?.(e)), o(s), m(s, (e, i) => z?.(e, i), () => w().styles), f(() => {
    k(t, "href", q()), x(D, L()), x(F, S());
  }), u(U, s), P(), j();
}
export {
  $ as default
};

import { g as Z, h as b, p as t, l as $, j as ee, m as te, n as ae, v as se, w as p, t as C, d as y, a0 as le, x as ie, z as re, f as W, c as r, s as o, o as n, r as c, k as oe, au as m, b as v, a4 as H, A as ne, y as ce, C as ve } from "./index-DwUFKeC2.js";
var de = W('<img class="image svelte-jj0hac" alt=""/>'), he = W('<div class="container svelte-jj0hac"><!> <div class="content svelte-jj0hac"><main><h2 class="heading svelte-jj0hac"> </h2> <p class="text svelte-jj0hac"> </p></main> <footer class="svelte-jj0hac"><p class="subtext svelte-jj0hac"> </p> <a class="svelte-jj0hac"> </a></footer></div></div>');
function ge(U, e) {
  Z(e, !1);
  const w = () => ce(I, "$component", z), [z, N] = re(), g = ne(), { styleable: T, linkable: A } = b("sdk"), I = b("component"), _ = "";
  let d = t(e, "imageUrl", 8, ""), q = t(e, "heading", 8, ""), B = t(e, "description", 8, ""), D = t(e, "subtext", 8, ""), E = t(e, "linkText", 8, ""), F = t(e, "linkUrl", 8), G = t(e, "linkColor", 8), J = t(e, "linkHoverColor", 8), K = t(e, "cardWidth", 8), L = t(e, "imageWidth", 8), M = t(e, "imageHeight", 8);
  $(() => ee(d()), () => {
    ve(g, !!d());
  }), te();
  var O = { className: _ };
  ae();
  var s = he(), f = r(s);
  {
    var P = (a) => {
      var l = de();
      C(() => {
        m(l, `--imageWidth: ${L() ?? ""}; --imageHeight: ${M() ?? ""}`), H(l, "src", d());
      }), y(a, l);
    };
    se(f, (a) => {
      oe(g) && a(P);
    });
  }
  var j = o(f, 2), h = r(j), u = r(h), Q = n(u, !0), R = o(u, 2), S = n(R, !0);
  c(h);
  var x = o(h, 2), k = r(x), V = n(k, !0), i = o(k, 2), X = n(i, !0);
  p(i, (a) => A?.(a)), c(x), c(j), c(s), p(s, (a, l) => T?.(a, l), () => w().styles), C(() => {
    m(s, `--cardWidth: ${K() ?? ""}`), v(Q, q()), v(S, B()), v(V, D()), m(i, `--linkColor: ${G() ?? ""}; --linkHoverColor: ${J() ?? ""}`), H(i, "href", F() || "/"), v(X, E());
  }), y(U, s), le(e, "className", _);
  var Y = ie(O);
  return N(), Y;
}
export {
  ge as default
};

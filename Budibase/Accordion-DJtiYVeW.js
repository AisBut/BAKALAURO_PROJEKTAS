import { g as B, p as a, A as F, I as J, k as s, F as P, t as L, j as D, B as E, a4 as q, a as H, au as A, b as G, e as K, d as w, a0 as z, x as Q, C as x, c as n, J as y, s as C, f as R, r, q as T, u as U } from "./index-DwUFKeC2.js";
var V = R('<div class="spectrum-Accordion"><div><h3 class="spectrum-Accordion-itemHeading"><button type="button"><!> </button></h3> <div class="spectrum-Accordion-itemContent svelte-qflk65"><!></div></div></div>');
function W(v, e) {
  B(e, !1);
  let d = a(e, "itemName", 24, () => {
  }), b = a(e, "initialOpen", 8, !1), _ = a(e, "header", 8), o = a(e, "headerSize", 8, "S"), g = a(e, "bold", 8, !0), h = a(e, "noPadding", 8, !1), t = F(b());
  function c() {
    x(t, !0);
  }
  function S() {
    x(t, !1);
  }
  function I(i) {
    return i === "S" ? "spectrum-Accordion-itemHeaderS" : i === "M" ? "spectrum-Accordion-itemHeaderM" : "spectrum-Accordion-itemHeaderL";
  }
  var M = { open: c, close: S }, u = V(), p = n(u);
  let k;
  var m = n(p), l = n(m), O = n(l);
  {
    let i = y(() => s(t) ? "caret-down" : "caret-right");
    J(O, {
      get name() {
        return s(i);
      },
      size: "S"
    });
  }
  var N = C(O);
  r(l), r(m);
  var f = C(m, 2), j = n(f);
  return P(j, e, "default", {}, null), r(f), r(p), r(u), L(
    (i) => {
      q(u, "role", d()), k = H(p, 1, "spectrum-Accordion-item svelte-qflk65", null, k, { "is-open": s(t) }), A(m, h() ? "margin-bottom: -10px;" : ""), H(l, 1, i, "svelte-qflk65"), A(l, `--font-weight: ${g() ? "bold" : "normal"}`), G(N, ` ${_() ?? ""}`), q(f, "role", d()), A(f, h() ? "padding-left: 0; padding-bottom: 0;" : "padding-left: 30px;");
    },
    [
      () => (D(o()), E(() => `spectrum-Accordion-itemHeader ${I(o())}`))
    ]
  ), K("click", l, () => x(t, !s(t))), w(v, u), z(e, "open", c), z(e, "close", S), Q(M);
}
function Y(v, e) {
  let d = a(e, "bold", 8), b = a(e, "initialOpen", 8), _ = a(e, "label", 8);
  {
    let o = y(() => _() || "");
    W(v, {
      get header() {
        return s(o);
      },
      get bold() {
        return d();
      },
      get initialOpen() {
        return b();
      },
      children: (g, h) => {
        var t = T(), c = U(t);
        P(c, e, "default", {}, null), w(g, t);
      },
      $$slots: { default: !0 }
    });
  }
}
export {
  Y as default
};

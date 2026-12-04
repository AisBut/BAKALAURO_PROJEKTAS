import { g as E, p as a, h as g, l as b, j as r, m as F, n as G, v as H, w as I, t as J, d as K, x as L, y as v, z as N, s as O, f as Q, c as R, o as U, r as V, k, a as W, b as X, A as x, C as h, aP as Y } from "./index-DwUFKeC2.js";
var Z = Q('<div><span class="spectrum-Tag-label svelte-1g7kpdk"> </span> <!></div>');
function ee(C, s) {
  E(s, !1);
  const l = () => v(S, "$component", i), c = () => v(P, "$builderStore", i), [i, y] = N(), u = x(), d = x();
  let T = a(s, "onClick", 8), m = a(s, "text", 8, ""), p = a(s, "color", 8), f = a(s, "textColor", 8), z = a(s, "closable", 8, !1), w = a(s, "size", 8, "M");
  const S = g("component"), { styleable: B, builderStore: P } = g("sdk"), j = (e, t, n) => !t.inBuilder || n.editing ? e || " " : e || n.name || "Placeholder text", A = (e, t, n) => t ? {
    ...e,
    normal: {
      ...e?.normal,
      "background-color": t,
      "border-color": t,
      color: n || "white",
      "--spectrum-clearbutton-medium-icon-color": "white"
    }
  } : e;
  b(
    () => (l(), r(p()), r(f())),
    () => {
      h(u, A(l().styles, p(), f()));
    }
  ), b(() => (r(m()), c(), l()), () => {
    h(d, j(m(), c(), l()));
  }), F(), G();
  var o = Z(), _ = R(o), M = U(_, !0), q = O(_, 2);
  {
    var D = (e) => {
      Y(e, {
        $$events: {
          click: function(...t) {
            T()?.apply(this, t);
          }
        }
      });
    };
    H(q, (e) => {
      z() && e(D);
    });
  }
  V(o), I(o, (e, t) => B?.(e, t), () => k(u)), J(() => {
    W(o, 1, `spectrum-Tag spectrum-Tag--size${w() ?? ""}`, "svelte-1g7kpdk"), X(M, k(d));
  }), K(C, o), L(), y();
}
export {
  ee as default
};

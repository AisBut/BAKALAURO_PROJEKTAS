import { g as z, p, h as m, $ as A, n as G, v as S, w as $, t as j, d as n, x as B, z as D, f as E, c as d, r as u, a as H, y as I, q as f, u as _, F as b } from "./index-DwUFKeC2.js";
import J from "./Section-2ouCugPm.js";
var K = E('<div class="wrapper svelte-penoqt"><div><!></div></div>');
function N(g, s) {
  z(s, !1);
  const h = () => I(F, "$component", y), [y, x] = D();
  let a = p(s, "labelPosition", 8, "above"), r = p(s, "type", 8, "oneColumn");
  const { styleable: C } = m("sdk"), F = m("component");
  A("field-group", { labelPosition: a() }), G();
  var o = K(), l = d(o);
  let i;
  var P = d(l);
  {
    var q = (e) => {
      J(e, {
        get type() {
          return r();
        },
        children: (t, c) => {
          var v = f(), w = _(v);
          b(w, s, "default", {}, null), n(t, v);
        },
        $$slots: { default: !0 }
      });
    }, k = (e) => {
      var t = f(), c = _(t);
      b(c, s, "default", {}, null), n(e, t);
    };
    S(P, (e) => {
      a() === "above" && r() !== "oneColumn" ? e(q) : e(k, -1);
    });
  }
  u(l), u(o), $(o, (e, t) => C?.(e, t), () => h().styles), j(() => i = H(l, 1, "spectrum-Form svelte-penoqt", null, i, { "spectrum-Form--labelsAbove": a() === "above" })), n(g, o), B(), x();
}
export {
  N as default
};

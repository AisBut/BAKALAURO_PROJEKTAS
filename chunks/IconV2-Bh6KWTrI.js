import { g as E, h as w, p as c, l as m, j as r, m as F, n as G, q as H, u as J, v as K, d, x as L, y as C, z as O, B as Q, C as z, w as $, k as u, a8 as R, e as T, t as S, a as U, aM as X, au as j, c as Y, r as Z, A as B, f as P } from "./index-DwUFKeC2.js";
import ee from "./Placeholder-COkd2zSG.js";
import { l as I } from "./phosphorIconLoader-BKB9PScS.js";
var te = P("<i></i>"), se = P("<div><!></div>");
function re(q, s) {
  E(s, !1);
  const p = () => C(N, "$component", g), _ = () => C(M, "$builderStore", g), [g, A] = O(), f = B(), v = B(), { styleable: y, builderStore: M } = w("sdk"), N = w("component");
  let a = c(s, "icon", 8), o = c(s, "size", 8, 24), l = c(s, "weight", 8, "regular"), x = c(s, "color", 8), b = c(s, "onClick", 8);
  m(
    () => (r(l()), r(a()), I),
    () => {
      l() && a() && I(l());
    }
  ), m(
    () => (p(), r(x()), r(o())),
    () => {
      z(f, {
        ...p().styles,
        normal: {
          ...p().styles.normal,
          color: x() || "var(--spectrum-global-color-gray-900)",
          "font-size": `${o()}px`
        }
      });
    }
  ), m(() => (r(a()), r(l())), () => {
    z(v, a() ? (() => {
      const t = a().replace(/^ph-/, "");
      return l() === "regular" ? `ph ph-${t}` : `ph-${l()} ph-${t}`;
    })() : "");
  }), F(), G();
  var k = H(), V = J(k);
  {
    var W = (t) => {
      var e = te();
      let i;
      $(e, (n, h) => y?.(n, h), () => u(f)), R(() => T("click", e, function(...n) {
        b()?.apply(this, n);
      })), S(() => {
        i = U(e, 1, X(u(v)), "svelte-n5dl3n", i, { hoverable: b() != null }), j(e, `width: ${o() ?? ""}px; height: ${o() ?? ""}px; display: inline-flex; align-items: center; justify-content: center;`);
      }), d(t, e);
    }, D = (t) => {
      var e = se(), i = Y(e);
      ee(i, {}), Z(e), $(e, (n, h) => y?.(n, h), () => u(f)), S(() => j(e, `width: ${o() ?? ""}px; height: ${o() ?? ""}px;`)), d(t, e);
    };
    K(V, (t) => {
      a() ? t(W) : (_(), Q(() => _().inBuilder) && t(D, 1));
    });
  }
  d(q, k), L(), A();
}
export {
  re as default
};

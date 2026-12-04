import { g as E, h as z, p as i, l, j as m, k as t, m as F, n as G, q as H, u as J, v as K, d as _, x as M, y as P, z as O, A as p, B as Q, C as f, w as S, a8 as R, e as T, t as U, a as V, c as X, r as Y, f as N } from "./index-DwUFKeC2.js";
import Z from "./Placeholder-COkd2zSG.js";
import { l as B } from "./phosphorIconLoader-BKB9PScS.js";
var ee = N("<i></i>"), se = N("<div><!></div>");
function re(W, a) {
  E(a, !1);
  const d = () => P(w, "$component", y), g = () => P(q, "$builderStore", y), [y, j] = O(), u = p(), r = p(), b = p(), h = p(), { styleable: k, builderStore: q } = z("sdk"), w = z("component");
  let e = i(a, "icon", 8), A = i(a, "size", 8), C = i(a, "color", 8), x = i(a, "onClick", 8);
  l(() => m(e()), () => {
    f(u, e() && (e().startsWith("ri-") || e().includes("remix")));
  }), l(() => (m(e()), t(u)), () => {
    f(r, e() && !t(u));
  }), l(() => (t(r), B), () => {
    t(r) && B("regular");
  }), l(() => (t(r), m(e())), () => {
    f(b, t(r) ? `ph ph-${e().replace(/^ph-/, "")}` : e());
  }), l(() => (d(), m(C())), () => {
    f(h, {
      ...d().styles,
      normal: {
        ...d().styles.normal,
        color: C() || "var(--spectrum-global-color-gray-900)"
      }
    });
  }), F(), G();
  var I = H(), L = J(I);
  {
    var $ = (o) => {
      var s = ee();
      let n;
      S(s, (c, v) => k?.(c, v), () => t(h)), R(() => T("click", s, function(...c) {
        x()?.apply(this, c);
      })), U(() => n = V(s, 1, `${t(b) ?? ""} ${A() ?? ""}`, "svelte-1oybrp7", n, { hoverable: x() != null })), _(o, s);
    }, D = (o) => {
      var s = se(), n = X(s);
      Z(n, {}), Y(s), S(s, (c, v) => k?.(c, v), () => t(h)), _(o, s);
    };
    K(L, (o) => {
      e() ? o($) : (g(), Q(() => g().inBuilder) && o(D, 1));
    });
  }
  _(W, I), M(), j();
}
export {
  re as default
};

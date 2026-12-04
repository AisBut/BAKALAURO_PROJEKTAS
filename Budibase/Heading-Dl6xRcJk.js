import { g as Q, h as H, p as i, l as r, k as n, j as u, m as R, n as U, q as V, u as W, ar as X, Z as Y, w as $, a8 as S, t as ee, d as T, B as P, x as te, y as j, z as ae, A as o, f as ne, o as se, C as l, e as q, a4 as le, a as ie, b as oe } from "./index-DwUFKeC2.js";
var re = ne("<h1> </h1>");
function de(A, s) {
  Q(s, !1);
  const e = () => j(D, "$component", p), f = () => j(C, "$builderStore", p), [p, M] = ae(), h = o(), b = o(), x = o(), v = o(), y = o(), { styleable: Z, builderStore: C } = H("sdk"), D = H("component");
  let g = i(s, "text", 8), z = i(s, "color", 8), k = i(s, "align", 8), E = i(s, "bold", 8), F = i(s, "italic", 8), G = i(s, "underline", 8), w = i(s, "size", 8), m = o(), _ = o(!1);
  const I = (a, t, c) => !t.inBuilder || c.editing ? a || "" : a || c.name || "Placeholder text", J = (a, t) => t ? { ...a, normal: { ...a?.normal, color: t } } : a, K = (a) => {
    n(_) && C.actions.updateProp("text", a.target.textContent), l(_, !1);
  };
  r(() => (e(), n(m)), () => {
    e().editing && n(m)?.focus();
  }), r(() => (f(), u(g()), e()), () => {
    l(h, f().inBuilder && !g() && !e().editing);
  }), r(() => (u(g()), f(), e()), () => {
    l(b, I(g(), f(), e()));
  }), r(() => u(w()), () => {
    l(x, `spectrum-Heading--size${w() || "M"}`);
  }), r(() => u(k()), () => {
    l(v, `align--${k() || "left"}`);
  }), r(() => (e(), u(z())), () => {
    l(y, J(e().styles, z()));
  }), R(), U();
  var B = V(), L = W(B);
  X(L, () => (e(), P(() => e().editing)), (a) => {
    var t = re();
    let c;
    var N = se(t, !0);
    Y(t, (d) => l(m, d), () => n(m)), $(t, (d, O) => Z?.(d, O), () => n(y)), S(() => q("blur", t, function(...d) {
      (e().editing ? K : null)?.apply(this, d);
    })), S(() => q("input", t, () => l(_, !0))), ee(() => {
      le(t, "contenteditable", (e(), P(() => e().editing))), c = ie(t, 1, `spectrum-Heading ${n(x) ?? ""} ${n(v) ?? ""}`, "svelte-w2bvtw", c, {
        placeholder: n(h),
        bold: E(),
        italic: F(),
        underline: G()
      }), oe(N, n(b));
    }), T(a, t);
  }), T(A, B), te(), M();
}
export {
  de as default
};

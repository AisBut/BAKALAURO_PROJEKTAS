import { g as Q, h as S, p as o, l as r, k as s, j as u, m as R, n as U, q as V, u as W, ar as X, Z as Y, w as $, a8 as j, t as ee, d as P, B as q, x as te, y as w, z as ae, A as i, f as se, o as ne, C as l, e as A, a4 as le, a as oe, b as ie } from "./index-DwUFKeC2.js";
var re = se("<p> </p>");
function de(M, n) {
  Q(n, !1);
  const e = () => w(E, "$component", g), f = () => w(C, "$builderStore", g), [g, Z] = ae(), b = i(), x = i(), h = i(), y = i(), v = i(), { styleable: D, builderStore: C } = S("sdk"), E = S("component");
  let m = o(n, "text", 8), z = o(n, "color", 8), B = o(n, "align", 8), F = o(n, "bold", 8), G = o(n, "italic", 8), H = o(n, "underline", 8), k = o(n, "size", 8), p = i(), _ = i(!1);
  const I = (a, t, c) => !t.inBuilder || c.editing ? a || "" : a || c.name || "Placeholder text", J = (a, t) => t ? { ...a, normal: { ...a?.normal, color: t } } : a, K = (a) => {
    s(_) && C.actions.updateProp("text", a.target.textContent), l(_, !1);
  };
  r(() => (e(), s(p)), () => {
    e().editing && s(p)?.focus();
  }), r(() => (f(), u(m()), e()), () => {
    l(b, f().inBuilder && !m() && !e().editing);
  }), r(() => (u(m()), f(), e()), () => {
    l(x, I(m(), f(), e()));
  }), r(() => u(k()), () => {
    l(h, `spectrum-Body--size${k() || "M"}`);
  }), r(() => u(B()), () => {
    l(y, `align--${B() || "left"}`);
  }), r(() => (e(), u(z())), () => {
    l(v, J(e().styles, z()));
  }), R(), U();
  var T = V(), L = W(T);
  X(L, () => (e(), q(() => e().editing)), (a) => {
    var t = re();
    let c;
    var N = ne(t, !0);
    Y(t, (d) => l(p, d), () => s(p)), $(t, (d, O) => D?.(d, O), () => s(v)), j(() => A("blur", t, function(...d) {
      (e().editing ? K : null)?.apply(this, d);
    })), j(() => A("input", t, () => l(_, !0))), ee(() => {
      le(t, "contenteditable", (e(), q(() => e().editing))), c = oe(t, 1, `spectrum-Body ${s(h) ?? ""} ${s(y) ?? ""}`, "svelte-ji8sc1", c, {
        placeholder: s(b),
        bold: F(),
        italic: G(),
        underline: H()
      }), ie(N, s(x));
    }), P(a, t);
  }), P(M, T), te(), Z();
}
export {
  de as default
};

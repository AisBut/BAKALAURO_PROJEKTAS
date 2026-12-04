import { g as et, h as M, p as l, l as u, j as m, k as t, m as at, n as st, q as nt, u as ot, ar as it, v as lt, w as ct, Z as rt, a8 as v, t as N, d as y, B as O, x as ut, y as W, z as dt, A as c, f as Z, c as ft, s as mt, r as gt, C as o, e as k, a as A, a4 as pt, b as _t } from "./index-DwUFKeC2.js";
import { l as L } from "./phosphorIconLoader-BKB9PScS.js";
var bt = Z("<i></i>"), ht = Z("<button><!> </button>");
function kt(D, n) {
  et(n, !1);
  const e = () => W(G, "$component", C), x = () => W(z, "$builderStore", C), [C, E] = dt(), _ = c(), d = c(), B = c(), q = c(), w = c(), { styleable: F, builderStore: z } = M("sdk"), G = M("component");
  let H = l(n, "disabled", 8, !1), P = l(n, "text", 8, ""), j = l(n, "onClick", 8), I = l(n, "size", 8, "M"), J = l(n, "type", 8, "cta"), K = l(n, "quiet", 8, !1), a = l(n, "icon", 8, null), Q = l(n, "gap", 8, "M"), R = l(n, "active", 8, !1), g = c(), b = c(!1), h = c(!1);
  const U = (r, s, f) => f.editing ? r || " " : r || f.name || "Placeholder text", V = (r) => {
    t(b) && z.actions.updateProp("text", r.target.textContent), o(b, !1);
  }, X = async () => {
    o(h, !0), j() && await j()(), o(h, !1);
  };
  u(() => m(a()), () => {
    o(_, a() && (a().startsWith("ri-") || a().includes("remix")));
  }), u(() => (m(a()), t(_)), () => {
    o(d, a() && !t(_));
  }), u(() => (t(d), L), () => {
    t(d) && L("regular");
  }), u(() => (t(d), m(a())), () => {
    o(B, t(d) ? `ph ph-${a().replace(/^ph-/, "")}` : a());
  }), u(() => (e(), t(g)), () => {
    e().editing && t(g)?.focus();
  }), u(() => (m(P()), x(), e()), () => {
    o(q, U(P(), x(), e()));
  }), u(() => e(), () => {
    o(w, e().styles?.normal?.background || e().styles?.normal?.["background-image"]);
  }), at(), st();
  var S = nt(), Y = ot(S);
  it(Y, () => (e(), O(() => e().editing)), (r) => {
    var s = ht();
    let f;
    var T = ft(s);
    {
      var $ = (i) => {
        var p = bt();
        N(() => A(p, 1, `${t(B) ?? ""} ${I() ?? ""}`, "svelte-1iwj5yk")), y(i, p);
      };
      lt(T, (i) => {
        a() && i($);
      });
    }
    var tt = mt(T);
    gt(s), ct(s, (i, p) => F?.(i, p), () => e().styles), rt(s, (i) => o(g, i), () => t(g)), v(() => k("click", s, X)), v(() => k("blur", s, function(...i) {
      (e().editing ? V : null)?.apply(this, i);
    })), v(() => k("input", s, () => o(b, !0))), N(() => {
      f = A(s, 1, `spectrum-Button spectrum-Button--size${I()} spectrum-Button--${J()} gap-${Q()}`, "svelte-1iwj5yk", f, {
        "spectrum-Button--quiet": K(),
        custom: t(w),
        active: R()
      }), s.disabled = H() || t(h), pt(s, "contenteditable", (e(), m(a()), O(() => e().editing && !a()))), _t(tt, ` ${t(q) ?? ""}`);
    }), y(r, s);
  }), y(D, S), ut(), E();
}
export {
  kt as default
};

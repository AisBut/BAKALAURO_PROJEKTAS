import { g as Q, h as E, p as h, l as i, k as e, j as B, m as R, n as T, ar as U, q as V, u as W, F as Z, d as q, w as A, t as ee, x as te, y as b, z as ne, A as f, c as se, f as oe, r as ie, a as ae, aX as le, aY as re, C as u } from "./index-DwUFKeC2.js";
var ce = oe("<div><!></div>");
function fe(F, g) {
  Q(g, !1);
  const n = () => b(M, "$component", k), m = () => b(Y, "$builderStore", k), a = () => b(l, "$sidePanelStore", k), z = () => b(G, "$dndIsDragging", k), [k, K] = ne(), o = f(), d = f(), y = f(), P = f(), I = f(), D = f(), M = E("component"), { styleable: X, sidePanelStore: l, builderStore: Y, dndIsDragging: G } = E("sdk");
  let O = h(g, "onClose", 8), j = h(g, "ignoreClicksOutside", 8), C = h(g, "size", 8), _ = h(g, "position", 8);
  const H = _() === ":default" ? null : _();
  l.actions.registerDefaultPosition(n().id, H);
  let $ = f(null);
  const J = async () => {
    O() && await O()();
  };
  function w(t, s, r) {
    const c = document.getElementById("side-panel-container");
    c && (t && (s || r) ? (s ? c.style.background = s : c.style.removeProperty("background"), r ? c.style.backgroundImage = r : c.style.removeProperty("background-image")) : (c.style.removeProperty("background"), c.style.removeProperty("background-image")));
  }
  const L = (t, s) => {
    const r = (c) => {
      const v = document.getElementById("side-panel-container"), S = t;
      c ? v.contains(S) || v.appendChild(S) : v.contains(S) && (v.removeChild(S), J(), le().then(() => {
        re(l).contentId || w(!1, "", "");
      }));
    };
    return r(s), { update: r, destroy: () => r(!1) };
  };
  i(
    () => (m(), n(), a(), z()),
    () => {
      m().inBuilder && (n().inSelectedPath && a().contentId !== n().id ? l.actions.open(n().id) : !n().inSelectedPath && a().contentId === n().id && !z() && l.actions.close());
    }
  ), i(() => (a(), n()), () => {
    u(o, a().contentId === n().id);
  }), i(() => (e(o), B(j())), () => {
    e(o) && (l.actions.setIgnoreClicksOutside(j()), u($, Math.random()));
  }), i(
    () => (B(C()), e(o), m(), a()),
    () => {
      const t = C() === ":default" ? null : C();
      e(o) && t && (m().inBuilder ? a().size !== t && l.actions.setSize(t) : a().size == null && l.actions.setSize(t));
    }
  ), i(
    () => (B(_()), n(), e(o), m(), a()),
    () => {
      const t = _() === ":default" ? null : _();
      l.actions.registerDefaultPosition(n().id, t), e(o) && t && m().inBuilder && a().position !== t && l.actions.setPosition(t);
    }
  ), i(() => n(), () => {
    u(d, n().styles?.normal || {});
  }), i(() => e(d), () => {
    u(y, e(d).background || "");
  }), i(() => e(d), () => {
    u(P, (e(d)["background-image"] || "").replace(/;\s*$/, ""));
  }), i(() => (e(y), e(P)), () => {
    u(I, !!(e(y) || e(P)));
  }), i(() => (e(I), n(), e(d)), () => {
    u(D, e(I) ? {
      ...n().styles,
      normal: Object.fromEntries(Object.entries(e(d)).filter(([t]) => t !== "background" && t !== "background-image"))
    } : n().styles);
  }), i(() => (e(o), e(y), e(P)), () => {
    w(e(o), e(y), e(P));
  }), R(), T();
  var p = ce();
  let x;
  var N = se(p);
  U(N, () => e($), (t) => {
    var s = V(), r = W(s);
    Z(r, g, "default", {}, null), q(t, s);
  }), ie(p), A(p, (t, s) => X?.(t, s), () => e(D)), A(p, (t, s) => L?.(t, s), () => e(o)), ee(() => x = ae(p, 1, "side-panel svelte-hyrpaj", null, x, { open: e(o) })), q(F, p), te(), K();
}
export {
  fe as default
};

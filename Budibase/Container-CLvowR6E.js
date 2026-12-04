import { g as J, z as ve, p as h, h as H, bo as xe, Y as ze, k as e, C as a, l, cz as N, cA as G, m as K, n as ue, c as fe, v as le, s as ie, r as Q, Z as $e, w as me, a8 as pe, e as ge, t as he, a as be, a4 as Y, d as C, x as T, y as S, A as n, ab as Ae, u as U, U as re, V as ce, q as Z, F as X, f as I, j, aM as qe, bQ as Ee, bC as Me, cB as Oe } from "./index-DwUFKeC2.js";
var Le = I('<div class="placeholder-h svelte-18tp3wn"></div>'), Ne = I('<div class="placeholder-v svelte-18tp3wn"></div>'), Se = I('<div class="underlay-h svelte-18tp3wn"></div> <div class="underlay-v svelte-18tp3wn"></div>', 1), je = I("<div><!> <!></div>");
function Be(B, o) {
  J(o, !1);
  const M = () => S(y, "$builderStore", d), c = () => S(V, "$component", d), R = () => S(W, "$children", d), p = () => S(P, "$context", d), x = () => S(te, "$styles", d), [d, z] = ve(), u = n(), $ = n(), v = n(), A = n(), q = n(), b = n(), _ = n(), w = n();
  let O = h(o, "onClick", 8);
  const V = H("component"), { styleable: D, builderStore: y } = H("sdk"), P = H("context");
  let F = n(), E = n(), k = n(), W = Ae({}), ee = n(!1), te = xe({});
  const _e = (t, s, i) => {
    const m = s ? "mobileRowEnd" : "desktopRowEnd";
    let r = 2;
    for (let g of Object.keys(t))
      t[g][m] > r && (r = t[g][m]);
    let L = r - 1;
    return i ? Math.ceil((L + 10) / 10) * 10 : L;
  }, se = (t) => {
    W.update((s) => ({
      ...s,
      [t.dataset.id]: {
        desktopRowEnd: parseInt(t.dataset.gridDesktopRowEnd),
        mobileRowEnd: parseInt(t.dataset.gridMobileRowEnd)
      }
    }));
  }, we = (t) => {
    W.update((s) => (delete s[t.dataset.id], { ...s }));
  }, ye = (t) => {
    const s = new ResizeObserver((i) => {
      if (!i?.[0])
        return;
      const m = i[0].target;
      a(F, m.clientWidth), a(E, m.clientHeight);
    });
    return s.observe(t), s;
  };
  ze(() => {
    let t, s;
    return s = ye(e(k)), t = new MutationObserver((i) => {
      for (let m of i) {
        const { target: r, type: L, addedNodes: g, removedNodes: oe } = m;
        r === e(k) ? g[0]?.classList?.contains("component") ? se(g[0]) : oe[0]?.classList?.contains("component") && we(oe[0]) : L === "attributes" && r.parentNode === e(k) && r.classList.contains("component") && se(r);
      }
    }), t.observe(e(k), {
      childList: !0,
      attributes: !0,
      subtree: !0,
      attributeFilter: ["data-grid-desktop-row-end", "data-grid-mobile-row-end"]
    }), a(ee, !0), () => {
      t?.disconnect(), s?.disconnect();
    };
  }), l(() => M(), () => {
    a(u, M().inBuilder);
  }), l(() => (c(), e(u)), () => {
    a($, c().isRoot && e(u));
  }), l(() => p(), () => {
    a(_, p().device.mobile);
  }), l(() => (R(), e(_), e($)), () => {
    a(v, _e(R(), e(_), e($)));
  }), l(() => (e(v), N), () => {
    a(A, e(v) * N);
  }), l(() => (e(E), N), () => {
    a(q, Math.floor(e(E) / N));
  }), l(() => (e(v), e(q)), () => {
    a(b, Math.max(e(v), e(q)));
  }), l(() => (e(F), G), () => {
    a(w, e(F) / G);
  }), l(
    () => (c(), e(A), e(b), e(w), N),
    () => {
      te.set({
        ...c().styles,
        normal: {
          ...c().styles?.normal,
          "--height": `${e(A)}px`,
          "--min-height": c().styles?.normal?.height || 0,
          "--cols": G,
          "--rows": e(b),
          "--col-size": e(w),
          "--row-size": N
        }
      });
    }
  ), K(), ue();
  var f = je();
  let ae;
  var ne = fe(f);
  {
    var ke = (t) => {
      var s = Se(), i = U(s);
      re(i, 5, () => ({ length: e(b) }), ce, (r, L) => {
        var g = Le();
        C(r, g);
      }), Q(i);
      var m = ie(i, 2);
      re(m, 5, () => ({ length: G }), ce, (r, L) => {
        var g = Ne();
        C(r, g);
      }), Q(m), C(t, s);
    };
    le(ne, (t) => {
      e(u) && t(ke);
    });
  }
  var Ce = ie(ne, 2);
  {
    var Re = (t) => {
      var s = Z(), i = U(s);
      X(i, o, "default", {}, null), C(t, s);
    };
    le(Ce, (t) => {
      e(ee) && t(Re);
    });
  }
  Q(f), $e(f, (t) => a(k, t), () => e(k)), me(f, (t, s) => D?.(t, s), x), pe(() => ge("click", f, function(...t) {
    O()?.apply(this, t);
  })), he(() => {
    ae = be(f, 1, "grid svelte-18tp3wn", null, ae, { mobile: e(_), clickable: !!O() }), Y(f, "data-cols", G), Y(f, "data-col-size", e(w)), Y(f, "data-required-rows", e(v));
  }), C(B, f), T(), z();
}
var Fe = I("<div><!></div>");
function de(B, o) {
  J(o, !1);
  const M = () => S(A, "$component", c), [c, R] = ve(), p = n(), x = n(), d = n(), z = n(), u = n(), $ = n(), { styleable: v } = H("sdk"), A = H("component");
  let q = h(o, "direction", 8), b = h(o, "hAlign", 8), _ = h(o, "vAlign", 8), w = h(o, "size", 8), O = h(o, "gap", 8), V = h(o, "wrap", 8), D = h(o, "onClick", 8);
  l(() => j(q()), () => {
    a(p, q() ? `flex-container direction-${q()}` : "");
  }), l(() => j(b()), () => {
    a(x, b() ? `hAlign-${b()}` : "");
  }), l(() => j(_()), () => {
    a(d, _() ? `vAlign-${_()}` : "");
  }), l(() => j(w()), () => {
    a(z, w() ? `size-${w()}` : "");
  }), l(() => j(O()), () => {
    a(u, O() ? `gap-${O()}` : "");
  }), l(
    () => (e(p), e(x), e(d), e(z), e(u)),
    () => {
      a($, [
        e(p),
        e(x),
        e(d),
        e(z),
        e(u)
      ].join(" "));
    }
  ), K(), ue();
  var y = Fe();
  let P;
  var F = fe(y);
  X(F, o, "default", {}, null), Q(y), me(y, (E, k) => v?.(E, k), () => M().styles), pe(() => ge("click", y, function(...E) {
    D()?.apply(this, E);
  })), he(() => P = be(y, 1, qe(e($)), "svelte-11rnque", P, { clickable: !!D(), wrap: V() })), C(B, y), T(), R();
}
function He(B, o) {
  const M = Ee(o, ["children", "$$slots", "$$events", "$$legacy"]);
  J(o, !1);
  const c = n();
  let R = h(o, "layout", 8, "flex");
  l(() => (j(R()), de), () => {
    a(c, R() === "grid" ? Be : de);
  }), K();
  var p = Z(), x = U(p);
  Me(x, () => e(c), (d, z) => {
    z(d, Oe(() => M, {
      children: (u, $) => {
        var v = Z(), A = U(v);
        X(A, o, "default", {}, null), C(u, v);
      },
      $$slots: { default: !0 }
    }));
  }), C(B, p), T();
}
export {
  He as default
};

import { g as G, h as D, p as y, l as h, j as H, k as e, m as J, n as Q, q as R, u as M, ar as V, w as S, Z as W, v as X, t as Y, d as _, B as F, x as tt, z as et, A as b, f as B, s as at, C as g, a as st, c as ot, I as nt, a5 as rt, r as ct, y as T } from "./index-DwUFKeC2.js";
const ut = {
  Default: (t) => t,
  Thousands: (t) => `${Math.round(t / 1e3)}K`,
  Millions: (t) => `${Math.round(t / 1e6)}M`,
  Datetime: (t) => new Date(t).toLocaleString()
}, pt = (t) => {
  if (t === "Custom")
    return null;
  const [r, o] = t.split(" ");
  return `palette${o}`;
}, C = (t) => {
  const r = ["string", "boolean", "number", "function", "symbol"];
  if (t === null)
    return null;
  if (t !== void 0) {
    if (r.includes(typeof t))
      return t;
    if (Array.isArray(t))
      return t.map((o) => C(o));
    if (typeof t == "object" && t.constructor.name === "Object") {
      const o = {};
      return Object.entries(t).forEach(([p, f]) => {
        o[p] = C(f);
      }), o;
    }
    throw `Unsupported value: "${t}" of type: "${typeof t}"`;
  }
};
var it = B('<div class="component-placeholder svelte-mbw0de"><!> Add rows to your data source to start using your component</div>'), lt = B("<div></div> <!>", 1);
function ft(t, r) {
  G(r, !1);
  const o = () => T(U, "$component", f), p = () => T(O, "$builderStore", f), [f, I] = et(), i = b(), { styleable: v, builderStore: O } = D("sdk"), U = D("component");
  let x = y(r, "options", 8), A = y(r, "hasClickAction", 8, !1), q = y(r, "fullCursor", 8, !1), s = b(), u = b(), m, w = null;
  const z = async (a) => {
    if (a?.xaxis?.type && a.xaxis.type !== w)
      await k(e(u));
    else {
      const n = a?.chart?.animations?.enabled ?? !0;
      await m?.updateOptions(a, !1, n);
    }
  }, k = async (a) => {
    if (a)
      try {
        await m?.destroy();
        const { default: n } = await import("./apexcharts.common-Dnaf5SGt.js").then((l) => l.a);
        m = new n(a, e(s)), w = e(s)?.xaxis?.type, await m.render();
      } catch (n) {
        if (n.message !== "Cannot read properties of undefined (reading 'parentNode')")
          throw n;
      }
  };
  h(() => H(x()), () => {
    const a = C(x());
    g(s, a && {
      ...a,
      chart: {
        ...a.chart,
        fontFamily: a.chart?.fontFamily || "var(--font-sans)"
      }
    });
  }), h(() => e(s), () => {
    g(i, e(s) == null || e(s)?.series?.length === 0);
  }), h(() => (e(u), e(i)), () => {
    k(e(u), e(i));
  }), h(() => e(s), () => {
    z(e(s));
  }), J(), Q();
  var $ = R(), E = M($);
  V(
    E,
    () => (e(s), F(() => e(s)?.customColor)),
    (a) => {
      var n = lt(), l = M(n);
      let j;
      S(l, (c, d) => v?.(c, d), () => o().styles), W(l, (c) => g(u, c), () => e(u));
      var K = at(l, 2);
      {
        var L = (c) => {
          var d = it(), N = ot(d);
          nt(N, {
            name: "warning",
            color: "var(--spectrum-global-color-static-red-600)"
          }), rt(), ct(d), S(d, (P, Z) => v?.(P, Z), () => ({
            ...o().styles,
            normal: {},
            custom: null,
            empty: !0
          })), _(c, d);
        };
        X(K, (c) => {
          p(), e(i), F(() => p().inBuilder && e(i)) && c(L);
        });
      }
      Y(() => j = st(l, 1, "svelte-mbw0de", null, j, {
        hide: e(i),
        hasClickAction: A(),
        hasClickActionFull: A() && q()
      })), _(a, n);
    }
  ), _(t, $), tt(), I();
}
export {
  ft as A,
  ut as f,
  pt as p
};

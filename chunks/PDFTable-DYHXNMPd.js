import { g as oe, p as d, h as T, l as i, j as v, k as e, m as ne, n as le, v as ie, w as ce, t as q, d as _, x as de, y as U, z as ve, A as m, f as C, c as V, r as G, au as me, a as ue, C as u, D as fe, E as _e, dh as he, u as J, U as z, o as K, b as L, B as O, V as D, s as ye, q as pe, H as be } from "./index-DwUFKeC2.js";
var ge = C('<div class="cell header svelte-mdsd2n"> </div>'), Oe = C('<div class="cell svelte-mdsd2n"> </div>'), Ce = C("<!> <!>", 1), ke = C('<div class="vars svelte-mdsd2n"><div><!></div></div>');
function je(M, l) {
  oe(l, !1);
  const c = () => U(e(y), "$fetch", k), S = () => U(X, "$component", k), [k, W] = ve(), h = m(), y = m(), t = m(), A = m(), E = m(), F = m();
  let P = d(l, "datasource", 8), R = d(l, "filter", 24, () => {
  }), x = d(l, "sortColumn", 24, () => {
  }), j = d(l, "sortOrder", 24, () => {
  }), B = d(l, "columns", 24, () => {
  }), w = d(l, "limit", 8, 20);
  const X = T("component"), { styleable: Y, API: Z } = T("sdk"), $ = (s) => be({
    API: Z,
    datasource: s,
    options: {
      query: e(h),
      sortColumn: x(),
      sortOrder: j(),
      limit: w(),
      paginate: !1
    }
  }), ee = (s, o) => {
    if (!s)
      return {};
    let r = {};
    Object.entries(s).forEach(([a, n]) => {
      n.visible !== !1 && (r[a] = { ...n, displayName: a });
    }), o?.length || (o = Object.values(r).slice(0, 3));
    let g = {};
    for (let a of o)
      r[a.name] && (g[a.name] = {
        ...r[a.name],
        displayName: a.displayName || r[a.name].displayName
      });
    return r = g, r;
  };
  i(() => v(R()), () => {
    u(h, fe(R()));
  }), i(() => v(P()), () => {
    _e(u(y, $(P())), "$fetch", k);
  }), i(
    () => (e(y), e(h), v(x()), v(j()), v(w())),
    () => {
      e(y).update({
        query: e(h),
        sortColumn: x(),
        sortOrder: j(),
        limit: w()
      });
    }
  ), i(() => (c(), v(B())), () => {
    u(t, ee(c().schema, B()));
  }), i(() => e(t), () => {
    u(A, Object.keys(e(t)).length);
  }), i(() => c(), () => {
    u(E, c().rows?.length || 0);
  }), i(() => (c(), e(t)), () => {
    u(F, (c()?.rows || []).map((s) => he(s, e(t))));
  }), ne(), le();
  var p = ke(), b = V(p);
  let H;
  var te = V(b);
  {
    var se = (s) => {
      var o = Ce(), r = J(o);
      z(r, 1, () => (e(t), O(() => Object.keys(e(t)))), D, (a, n) => {
        var f = ge(), N = K(f, !0);
        q(() => L(N, (e(t), e(n), O(() => e(t)[e(n)].displayName)))), _(a, f);
      });
      var g = ye(r, 2);
      z(g, 1, () => e(F), D, (a, n) => {
        var f = pe(), N = J(f);
        z(N, 1, () => (e(t), O(() => Object.keys(e(t)))), D, (ae, I) => {
          var Q = Oe(), re = K(Q, !0);
          q(() => L(re, (e(n), e(I), O(() => e(n)[e(I)])))), _(ae, Q);
        }), _(a, f);
      }), _(s, o);
    };
    ie(te, (s) => {
      e(t) && s(se);
    });
  }
  G(b), ce(b, (s, o) => Y?.(s, o), () => S().styles), G(p), q(() => {
    me(p, `--cols:${e(A) ?? ""}; --rows:${e(E) ?? ""};`), H = ue(b, 1, "table svelte-mdsd2n", null, H, { valid: !!e(t) });
  }), _(M, p), de(), W();
}
export {
  je as default
};

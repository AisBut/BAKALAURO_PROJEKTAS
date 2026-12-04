import { g as be, p as n, a1 as ge, l as x, j as s, k as e, m as fe, n as xe, c as i, v as W, B as b, s as k, r as d, t as D, a as y, au as ke, d as L, x as ye, A as C, a2 as X, I as Y, o as Z, a4 as $, cI as ee, b as ae, e as se, q as Ce, u as Ae, U as Ge, J as E, V as Se, az as ze, f as te, C as A } from "./index-DwUFKeC2.js";
var le = te('<div><label class="spectrum-Checkbox spectrum-Checkbox--sizeM spectrum-FieldGroup-item svelte-1srh935"><input type="checkbox" class="spectrum-Checkbox-input svelte-1srh935"/> <span class="spectrum-Checkbox-box"><span><!></span></span> <span class="spectrum-Checkbox-label"> </span></label></div>'), Fe = te("<div><!> <!></div>");
function Oe(ce, r) {
  be(r, !1);
  const m = C(), V = C(), q = C(), G = C(), J = C();
  let B = n(r, "direction", 8, "vertical"), o = n(r, "value", 24, () => []), l = n(r, "options", 24, () => []), M = n(r, "disabled", 8, !1), U = n(r, "readonly", 8, !1), T = n(r, "columns", 8, 1), S = n(r, "getOptionLabel", 8, (a) => `${a}`), v = n(r, "getOptionValue", 8, (a) => a), H = n(r, "showSelectAll", 8, !1), K = n(r, "selectAllText", 8, "Select all");
  const z = ge(), re = (a) => {
    o().includes(a) ? z("change", o().filter((t) => t !== a)) : z("change", [...o(), a]);
  }, ne = () => {
    if (e(m))
      z("change", []);
    else {
      const a = l().map((t) => v()(t));
      z("change", a);
    }
  };
  x(
    () => (s(l()), s(o()), s(v())),
    () => {
      A(m, l().length > 0 && l().every((a) => o().includes(v()(a))));
    }
  ), x(
    () => (s(l()), s(o()), s(v())),
    () => {
      A(V, l().length === 0 || l().every((a) => !o().includes(v()(a))));
    }
  ), x(() => (e(m), e(V)), () => {
    A(q, !e(m) && !e(V));
  }), x(() => (s(B()), s(T())), () => {
    A(G, B() === "horizontal" && T() > 1 ? `repeat(${T()}, minmax(0, 1fr))` : void 0);
  }), x(() => e(G), () => {
    A(J, !!e(G));
  }), fe(), xe();
  var g = Fe();
  let N, P;
  var Q = i(g);
  {
    var oe = (a) => {
      var t = le();
      let F;
      var w = i(t), c = i(w);
      X(c);
      var h = k(c, 2), p = i(h);
      let u;
      var O = i(p);
      {
        let f = E(() => e(q) ? "minus" : "check");
        Y(O, {
          get name() {
            return e(f);
          },
          weight: "bold",
          color: "var(--spectrum-global-color-gray-50)"
        });
      }
      d(p), d(h);
      var I = k(h, 2), _ = Z(I, !0);
      d(w), d(t), D(() => {
        $(t, "title", K()), F = y(t, 1, "spectrum-Checkbox spectrum-FieldGroup-item select-all-checkbox svelte-1srh935", null, F, { readonly: U() }), ee(c, e(m)), c.disabled = M(), u = y(p, 1, "icon svelte-1srh935", null, u, { checked: e(m) || e(q) }), ae(_, K());
      }), se("change", c, ne), L(a, t);
    };
    W(Q, (a) => {
      s(H()), s(l()), b(() => H() && l()?.length > 0) && a(oe);
    });
  }
  var ie = k(Q, 2);
  {
    var de = (a) => {
      var t = Ce(), F = Ae(t);
      Ge(F, 1, l, Se, (w, c) => {
        const h = E(() => (s(v()), e(c), b(() => v()(e(c))))), p = E(() => (s(o()), s(e(h)), b(() => o().includes(e(h)))));
        var u = le();
        let O;
        var I = i(u), _ = i(I);
        X(_);
        var f = k(_, 2), j = i(f);
        let R;
        var ve = i(j);
        Y(ve, {
          name: "check",
          weight: "bold",
          color: "var(--spectrum-global-color-gray-50)"
        }), d(j), d(f);
        var he = k(f, 2), _e = Z(he, !0);
        d(I), d(u), D(
          (me, pe) => {
            $(u, "title", me), O = y(u, 1, "spectrum-Checkbox spectrum-FieldGroup-item svelte-1srh935", null, O, { readonly: U() }), ee(_, e(p)), _.disabled = M(), R = y(j, 1, "icon svelte-1srh935", null, R, { checked: e(p) }), ae(_e, pe);
          },
          [
            () => (s(S()), e(c), b(() => S()(e(c)))),
            () => (s(S()), e(c), b(() => S()(e(c))))
          ]
        ), se("change", _, () => re(e(h))), L(w, u);
      }), L(a, t);
    }, ue = ze(() => (s(l()), b(() => l() && Array.isArray(l()))));
    W(ie, (a) => {
      e(ue) && a(de);
    });
  }
  d(g), D(() => {
    N = y(g, 1, `spectrum-FieldGroup spectrum-FieldGroup--${B()}`, "svelte-1srh935", N, { horizontal: e(J) }), P = ke(g, "", P, { "grid-template-columns": e(G) });
  }), L(ce, g), ye();
}
export {
  Oe as C
};

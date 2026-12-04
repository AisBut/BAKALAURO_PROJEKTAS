import { g as se, p as l, a1 as le, l as re, j as r, m as ie, n as ne, c as R, v as j, k as e, r as A, t as D, a as E, d as g, x as de, q as ue, u as ce, U as oe, a2 as ve, s as U, o as w, B as n, a4 as _e, b as H, e as be, cJ as fe, J as G, V as pe, az as ge, f as S, A as me, C as ye } from "./index-DwUFKeC2.js";
var he = S('<span class="radio-label-subtitle svelte-1ay82uf"> </span>'), Oe = S('<div><input type="radio" class="spectrum-Radio-input svelte-1ay82uf"/> <span class="spectrum-Radio-button"></span> <label for="" class="spectrum-Radio-label radio-label"><span class="radio-label-text"> </span> <!></label></div>'), xe = S("<div><!></div>");
function Ae(I, s) {
  se(s, !1);
  const d = me(), K = [];
  let M = l(s, "direction", 8, "vertical"), k = l(s, "value", 12, null), F = l(s, "options", 24, () => []), V = l(s, "disabled", 8, !1), N = l(s, "readonly", 8, !1), v = l(s, "getOptionLabel", 8, (a) => a), _ = l(s, "getOptionValue", 8, (a) => a), q = l(s, "getOptionTitle", 8, (a) => a), z = l(s, "getOptionSubtitle", 8, (a) => a?.subtitle ?? void 0), B = l(s, "getOptionDisabled", 8, (a) => a?.disabled ?? !1), C = l(s, "sort", 8, !1);
  const P = le(), Q = (a) => P("change", a.target.value), W = (a, u, m) => !a?.length || !Array.isArray(a) ? [] : m ? [...a].sort((y, t) => {
    const h = u(y), f = u(t);
    return h > f ? 1 : -1;
  }) : a;
  re(
    () => (r(F()), r(v()), r(C())),
    () => {
      ye(d, W(F(), v(), C()));
    }
  ), ie(), ne();
  var b = xe(), X = R(b);
  {
    var Y = (a) => {
      var u = ue(), m = ce(u);
      oe(m, 1, () => e(d), pe, (y, t) => {
        const h = G(() => (r(V()), r(B()), e(t), n(() => V() || B()(e(t))))), f = G(() => (r(v()), e(t), n(() => v()(e(t))))), O = G(() => (r(z()), e(t), n(() => z()(e(t)))));
        var c = Oe();
        let J;
        var i = R(c);
        ve(i);
        var x, L = U(i, 4), T = R(L), $ = w(T, !0), ee = U(T, 2);
        {
          var ae = (o) => {
            var p = he(), te = w(p, !0);
            D(() => H(te, e(O))), g(o, p);
          };
          j(ee, (o) => {
            e(O) && e(O) !== e(f) && o(ae);
          });
        }
        A(L), A(c), D(
          (o, p) => {
            _e(c, "title", o), J = E(c, 1, "spectrum-Radio spectrum-FieldGroup-item spectrum-Radio--emphasized svelte-1ay82uf", null, J, { readonly: N() }), i.disabled = e(h), x !== (x = p) && (i.value = (i.__value = x) ?? ""), H($, e(f));
          },
          [
            () => (r(q()), e(t), n(() => q()(e(t)))),
            () => (r(_()), e(t), n(() => _()(e(t))))
          ]
        ), be("change", i, Q), fe(
          K,
          [],
          i,
          () => (r(_()), e(t), n(() => _()(e(t))), k()),
          k
        ), g(y, c);
      }), g(a, u);
    }, Z = ge(() => (e(d), n(() => e(d) && Array.isArray(e(d)))));
    j(X, (a) => {
      e(Z) && a(Y);
    });
  }
  A(b), D(() => E(b, 1, `spectrum-FieldGroup spectrum-FieldGroup--${M()}`, "svelte-1ay82uf")), g(I, b), de();
}
export {
  Ae as R
};

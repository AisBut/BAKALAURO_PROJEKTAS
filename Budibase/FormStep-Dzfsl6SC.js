import { g as E, p as D, h as m, ab as G, $ as H, l as r, j as v, m as I, n as J, q as K, u as L, v as M, d as b, x as N, y as n, k as $, z as O, A as g, E as Q, C as h, c as R, F as T, r as U, w as V, f as W } from "./index-DwUFKeC2.js";
import X from "./Placeholder-COkd2zSG.js";
var Y = W("<div><!></div>");
function et(x, c) {
  E(c, !1);
  const l = () => n($(d), "$formState", o), f = () => n(k, "$builderStore", o), i = () => n(w, "$componentStore", o), p = () => n(F, "$component", o), [o, y] = O(), d = g(), u = g();
  let t = D(c, "step", 8, 1);
  const { styleable: C, builderStore: k, componentStore: w } = m("sdk"), F = m("component"), s = m("form"), S = G(t() || 1);
  H("form-step", S), r(() => v(t()), () => {
    S.set(t() || 1);
  }), r(() => {
  }, () => {
    Q(h(d, s?.formState), "$formState", o);
  }), r(() => l(), () => {
    h(u, l()?.currentStep);
  }), r(
    () => (f(), i(), p(), v(t())),
    () => {
      s && f().inBuilder && i().selectedComponentPath?.includes(p().id) && s.formApi.setStep(t());
    }
  ), I(), J();
  var _ = K(), A = L(_);
  {
    var P = (e) => {
      X(e, { text: "Form steps need to be wrapped in a form" });
    }, j = (e) => {
      var a = Y(), q = R(a);
      T(q, c, "default", {}, null), U(a), V(a, (z, B) => C?.(z, B), () => p().styles), b(e, a);
    };
    M(A, (e) => {
      s ? t() === $(u) && e(j, 1) : e(P);
    });
  }
  b(x, _), N(), y();
}
export {
  et as default
};

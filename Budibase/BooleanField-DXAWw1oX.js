import { g as S, p as l, n as p, q, u as B, v as j, d as w, C as o, k as e, x as I, A as c, J, j as L, B as d, d8 as P } from "./index-DwUFKeC2.js";
import { F as D } from "./Field-BPkJ1gq2.js";
function K(h, a) {
  S(a, !1);
  let b = l(a, "field", 8), v = l(a, "label", 8), x = l(a, "text", 8), y = l(a, "disabled", 8, !1), m = l(a, "readonly", 8, !1), _ = l(a, "size", 8), C = l(a, "validation", 8), s = l(a, "defaultValue", 8), f = l(a, "onChange", 8), k = l(a, "span", 8), A = l(a, "helpText", 8, null), t = c(), i = c();
  const T = (r) => r ? r === !0 || typeof r == "string" && r.toLowerCase() === "true" : !1, V = (r) => {
    const n = e(i).setValue(r.detail);
    f() && n && f()({ value: r.detail });
  };
  p();
  {
    let r = J(() => (L(s()), d(() => T(s()))));
    D(h, {
      get label() {
        return v();
      },
      get field() {
        return b();
      },
      get disabled() {
        return y();
      },
      get readonly() {
        return m();
      },
      get validation() {
        return C();
      },
      get span() {
        return k();
      },
      get helpText() {
        return A();
      },
      get defaultValue() {
        return e(r);
      },
      type: "boolean",
      get fieldState() {
        return e(t);
      },
      set fieldState(n) {
        o(t, n);
      },
      get fieldApi() {
        return e(i);
      },
      set fieldApi(n) {
        o(i, n);
      },
      children: (n, E) => {
        var g = q(), z = B(g);
        {
          var F = (u) => {
            P(u, {
              get value() {
                return e(t), d(() => e(t).value);
              },
              get disabled() {
                return e(t), d(() => e(t).disabled);
              },
              get readonly() {
                return e(t), d(() => e(t).readonly);
              },
              get error() {
                return e(t), d(() => e(t).error);
              },
              get id() {
                return e(t), d(() => e(t).fieldId);
              },
              get size() {
                return _();
              },
              get text() {
                return x();
              },
              $$events: { change: V }
            });
          };
          j(z, (u) => {
            e(t) && u(F);
          });
        }
        w(n, g);
      },
      $$slots: { default: !0 },
      $$legacy: !0
    });
  }
  I();
}
export {
  K as default
};

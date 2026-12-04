import { g as B, p as t, n as J, q as P, u as j, v as w, d as z, C as o, k as l, x as D, A as c, J as E, d6 as G, B as r } from "./index-DwUFKeC2.js";
import { F as H } from "./Field-BPkJ1gq2.js";
function N(h, e) {
  B(e, !1);
  let v = t(e, "field", 8), m = t(e, "label", 8), b = t(e, "placeholder", 8), g = t(e, "type", 8, "text"), y = t(e, "disabled", 8, !1), p = t(e, "readonly", 8, !1), x = t(e, "validation", 8), _ = t(e, "defaultValue", 8, ""), C = t(e, "align", 8), s = t(e, "onChange", 8), A = t(e, "runOnInput", 8, !1), F = t(e, "span", 8), I = t(e, "helpText", 8, null), S = t(e, "autocomplete", 8), a = c(), u = c();
  const T = (n) => {
    l(u).setValue(n.detail) && s()?.({ value: n.detail });
  }, V = (n) => {
    s()?.({ value: n.target.value });
  };
  J();
  {
    let n = E(() => g() === "number" ? "number" : "string");
    H(h, {
      get label() {
        return m();
      },
      get field() {
        return v();
      },
      get disabled() {
        return y();
      },
      get readonly() {
        return p();
      },
      get validation() {
        return x();
      },
      get defaultValue() {
        return _();
      },
      get span() {
        return F();
      },
      get helpText() {
        return I();
      },
      get type() {
        return l(n);
      },
      get fieldState() {
        return l(a);
      },
      set fieldState(d) {
        o(a, d);
      },
      get fieldApi() {
        return l(u);
      },
      set fieldApi(d) {
        o(u, d);
      },
      children: (d, K) => {
        var f = P(), k = j(f);
        {
          var O = (i) => {
            G(i, {
              updateOnChange: !1,
              get value() {
                return l(a), r(() => l(a).value);
              },
              get disabled() {
                return l(a), r(() => l(a).disabled);
              },
              get readonly() {
                return l(a), r(() => l(a).readonly);
              },
              get id() {
                return l(a), r(() => l(a).fieldId);
              },
              get placeholder() {
                return b();
              },
              get type() {
                return g();
              },
              get align() {
                return C();
              },
              get autocomplete() {
                return S();
              },
              $$events: {
                change: T,
                input: function(...q) {
                  (A() ? V : void 0)?.apply(this, q);
                }
              }
            });
          };
          w(k, (i) => {
            l(a) && i(O);
          });
        }
        z(d, f);
      },
      $$slots: { default: !0 },
      $$legacy: !0
    });
  }
  D();
}
export {
  N as default
};

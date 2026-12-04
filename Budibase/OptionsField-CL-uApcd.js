import { g as le, p as a, cn as ae, l as F, j as s, k as e, m as re, n as ne, q, u as B, v as G, d as I, C as c, x as ie, A as f, cL as oe, B as n, J as m } from "./index-DwUFKeC2.js";
import { R as ue } from "./RadioGroup-5bA_wt-7.js";
import { F as de } from "./Field-BPkJ1gq2.js";
import { g as se } from "./optionsParser-DQ1Z-lLz.js";
function ve(R, l) {
  le(l, !1);
  const u = f(), h = f();
  let j = a(l, "field", 8), J = a(l, "label", 8), z = a(l, "placeholder", 8), D = a(l, "disabled", 8, !1), E = a(l, "readonly", 8, !1), b = a(l, "optionsType", 8, "select"), H = a(l, "validation", 8), K = a(l, "defaultValue", 8), g = a(l, "optionsSource", 8, "schema"), T = a(l, "dataProvider", 8), S = a(l, "labelColumn", 8), x = a(l, "valueColumn", 8), C = a(l, "customOptions", 8), M = a(l, "autocomplete", 8, !1), N = a(l, "direction", 8, "vertical"), V = a(l, "onChange", 8), k = a(l, "sort", 8, !0), Q = a(l, "span", 8), U = a(l, "helpText", 8, null), W = a(l, "wrapText", 8, !1), t = f(), p = f(), v = f();
  const X = ae("picker"), P = (i) => {
    const A = e(p).setValue(i.detail);
    V() && A && V()({ value: i.detail });
  };
  F(() => s(g()), () => {
    c(u, g() == null || g() === "schema");
  }), F(
    () => (s(g()), e(v), s(T()), s(S()), s(x()), s(C())),
    () => {
      c(h, se(g(), e(v), T(), S(), x(), C()));
    }
  ), re(), ne(), de(R, {
    get field() {
      return j();
    },
    get label() {
      return J();
    },
    get disabled() {
      return D();
    },
    get readonly() {
      return E();
    },
    get validation() {
      return H();
    },
    get defaultValue() {
      return K();
    },
    get span() {
      return Q();
    },
    get helpText() {
      return U();
    },
    type: "options",
    get fieldState() {
      return e(t);
    },
    set fieldState(i) {
      c(t, i);
    },
    get fieldApi() {
      return e(p);
    },
    set fieldApi(i) {
      c(p, i);
    },
    get fieldSchema() {
      return e(v);
    },
    set fieldSchema(i) {
      c(v, i);
    },
    children: (i, A) => {
      var L = q(), Y = B(L);
      {
        var Z = (_) => {
          var w = q(), $ = B(w);
          {
            var ee = (d) => {
              {
                let y = m(() => e(u) ? (o) => o : (o) => o.label), O = m(() => e(u) ? (o) => o : (o) => o.value);
                oe(d, {
                  get value() {
                    return e(t), n(() => e(t).value);
                  },
                  get id() {
                    return e(t), n(() => e(t).fieldId);
                  },
                  get disabled() {
                    return e(t), n(() => e(t).disabled);
                  },
                  get readonly() {
                    return e(t), n(() => e(t).readonly);
                  },
                  get error() {
                    return e(t), n(() => e(t).error);
                  },
                  get options() {
                    return e(h);
                  },
                  get placeholder() {
                    return z();
                  },
                  get getOptionLabel() {
                    return e(y);
                  },
                  get getOptionValue() {
                    return e(O);
                  },
                  get autocomplete() {
                    return M();
                  },
                  get sort() {
                    return k();
                  },
                  get searchPlaceholder() {
                    return n(() => X.searchPlaceholder);
                  },
                  get wrapText() {
                    return W();
                  },
                  $$events: { change: P }
                });
              }
            }, te = (d) => {
              {
                let y = m(() => e(u) ? (r) => r : (r) => r.label), O = m(() => e(u) ? (r) => r : (r) => r.label), o = m(() => e(u) ? (r) => r : (r) => r.value);
                ue(d, {
                  get value() {
                    return e(t), n(() => e(t).value);
                  },
                  get id() {
                    return e(t), n(() => e(t).fieldId);
                  },
                  get disabled() {
                    return e(t), n(() => e(t).disabled);
                  },
                  get readonly() {
                    return e(t), n(() => e(t).readonly);
                  },
                  get error() {
                    return e(t), n(() => e(t).error);
                  },
                  get options() {
                    return e(h);
                  },
                  get direction() {
                    return N();
                  },
                  get getOptionLabel() {
                    return e(y);
                  },
                  get getOptionTitle() {
                    return e(O);
                  },
                  get getOptionValue() {
                    return e(o);
                  },
                  get sort() {
                    return k();
                  },
                  $$events: { change: P }
                });
              }
            };
            G($, (d) => {
              !b() || b() === "select" ? d(ee) : b() === "radio" && d(te, 1);
            });
          }
          I(_, w);
        };
        G(Y, (_) => {
          e(t) && _(Z);
        });
      }
      I(i, L);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), ie();
}
export {
  ve as default
};

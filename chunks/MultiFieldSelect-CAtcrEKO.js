import { g as de, p as l, cn as ue, l as S, j as o, k as e, m as se, n as ce, q as R, u as j, v as D, d as I, C as s, ba as J, B as i, x as ge, A as c, J as g } from "./index-DwUFKeC2.js";
import { C as fe } from "./CheckboxGroup-CKNTFc8w.js";
import { M as me } from "./Multiselect-qHww9r37.js";
import { F as ve } from "./Field-BPkJ1gq2.js";
import { g as he } from "./optionsParser-DQ1Z-lLz.js";
function _e(Y, t) {
  de(t, !1);
  const f = c(), T = c(), h = c();
  let z = l(t, "field", 8), E = l(t, "label", 24, () => {
  }), H = l(t, "placeholder", 24, () => {
  }), K = l(t, "disabled", 8, !1), N = l(t, "readonly", 8, !1), Q = l(t, "validation", 24, () => {
  }), C = l(t, "defaultValue", 24, () => {
  }), m = l(t, "optionsSource", 8, "schema"), O = l(t, "dataProvider", 24, () => {
  }), k = l(t, "labelColumn", 24, () => {
  }), w = l(t, "valueColumn", 24, () => {
  }), V = l(t, "customOptions", 8), U = l(t, "autocomplete", 8, !1), P = l(t, "onChange", 24, () => {
  }), b = l(t, "optionsType", 8, "select"), W = l(t, "direction", 8, "vertical"), X = l(t, "columns", 8, 1), Z = l(t, "span", 24, () => {
  }), $ = l(t, "helpText", 24, () => {
  }), F = l(t, "showSelectAll", 8, !1), L = l(t, "selectAllText", 8, "Select all"), ee = l(t, "wrapText", 8, !1), a = c(), p = c(), v = c();
  const te = ue("picker"), le = (r) => r ? Array.isArray(r) ? r.slice() : r.split(",").map((d) => d.trim()) : [], M = (r, d) => d[r], q = (r) => {
    const d = e(p)?.setValue(r.detail);
    P() && d && P()({ value: r.detail });
  };
  S(() => o(m()), () => {
    s(f, m() == null || m() === "schema");
  }), S(() => o(C()), () => {
    s(T, le(C()));
  }), S(
    () => (o(m()), e(v), o(O()), o(k()), o(w()), o(V())),
    () => {
      s(h, he(m(), e(v), O(), k(), w(), V()));
    }
  ), se(), ce(), ve(Y, {
    get field() {
      return z();
    },
    get label() {
      return E();
    },
    get disabled() {
      return K();
    },
    get readonly() {
      return N();
    },
    get validation() {
      return Q();
    },
    get span() {
      return Z();
    },
    get helpText() {
      return $();
    },
    get defaultValue() {
      return e(T);
    },
    get type() {
      return o(J), i(() => J.ARRAY);
    },
    get fieldState() {
      return e(a);
    },
    set fieldState(r) {
      s(a, r);
    },
    get fieldApi() {
      return e(p);
    },
    set fieldApi(r) {
      s(p, r);
    },
    get fieldSchema() {
      return e(v);
    },
    set fieldSchema(r) {
      s(v, r);
    },
    children: (r, d) => {
      var B = R(), ae = j(B);
      {
        var re = (y) => {
          var G = R(), ne = j(G);
          {
            var ie = (u) => {
              {
                let x = g(() => (e(a), i(() => e(a).value || []))), A = g(() => e(f) ? (n) => n : (n) => n.label), _ = g(() => e(f) ? (n) => n : (n) => n.value);
                me(u, {
                  get value() {
                    return e(x);
                  },
                  get getOptionLabel() {
                    return e(A);
                  },
                  get getOptionValue() {
                    return e(_);
                  },
                  get id() {
                    return e(a), i(() => e(a).fieldId);
                  },
                  get disabled() {
                    return e(a), i(() => e(a).disabled);
                  },
                  get readonly() {
                    return e(a), i(() => e(a).readonly);
                  },
                  get placeholder() {
                    return H();
                  },
                  get options() {
                    return e(h);
                  },
                  get autocomplete() {
                    return U();
                  },
                  get searchPlaceholder() {
                    return i(() => te.searchPlaceholder);
                  },
                  get showSelectAll() {
                    return F();
                  },
                  get selectAllText() {
                    return L();
                  },
                  get wrapText() {
                    return ee();
                  },
                  $$events: { change: q }
                });
              }
            }, oe = (u) => {
              {
                let x = g(() => (e(a), i(() => e(a).value || []))), A = g(() => e(f) ? (n) => n : (n) => M("label", n)), _ = g(() => e(f) ? (n) => n : (n) => M("value", n));
                fe(u, {
                  get value() {
                    return e(x);
                  },
                  get disabled() {
                    return e(a), i(() => e(a).disabled);
                  },
                  get readonly() {
                    return e(a), i(() => e(a).readonly);
                  },
                  get options() {
                    return e(h);
                  },
                  get direction() {
                    return W();
                  },
                  get columns() {
                    return X();
                  },
                  get getOptionLabel() {
                    return e(A);
                  },
                  get getOptionValue() {
                    return e(_);
                  },
                  get showSelectAll() {
                    return F();
                  },
                  get selectAllText() {
                    return L();
                  },
                  $$events: { change: q }
                });
              }
            };
            D(ne, (u) => {
              !b() || b() === "select" ? u(ie) : b() === "checkbox" && u(oe, 1);
            });
          }
          I(y, G);
        };
        D(ae, (y) => {
          e(a) && y(re);
        });
      }
      I(r, B);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), ge();
}
export {
  _e as default
};

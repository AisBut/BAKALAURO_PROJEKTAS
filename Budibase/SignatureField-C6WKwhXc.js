import { g as ie, p as n, h as w, l as Z, k as e, m as de, n as oe, u as V, Z as ue, dd as ce, q as j, v as D, d as g, C as o, x as fe, y as J, z as ge, A as u, J as S, j as ve, B as c, s as he, f as R, cZ as me, a5 as _e, a6 as be, t as pe, b as Se, az as xe, c as ye, de as Ae, r as $e } from "./index-DwUFKeC2.js";
import { F as ke } from "./Field-BPkJ1gq2.js";
var Te = R('<div class="signature-field svelte-14vadym"><!></div>'), Ce = R("<!> <!>", 1);
function Ve(W, l) {
  ie(l, !1);
  const B = () => J(Y, "$context", M), x = () => J(X, "$builderStore", M), [M, E] = ge(), y = u(), A = u();
  let G = n(l, "field", 8), $ = n(l, "label", 8), H = n(l, "disabled", 8, !1), K = n(l, "readonly", 8, !1), L = n(l, "validation", 8), v = n(l, "onChange", 8), N = n(l, "span", 8), O = n(l, "helpText", 8, null), q = n(l, "buttonText", 8, "Add signature"), t = u(), h = u(), m = u(), k = u();
  const { API: Q, notificationStore: U, builderStore: X } = w("sdk"), Y = w("context"), T = w("form"), ee = async (a) => {
    try {
      const s = a.toFile();
      let r;
      if (s) {
        let _ = new FormData();
        _.append("file", s);
        let i = T?.dataSource?.tableId;
        T?.dataSource?.type === "viewV2" && (i = T.dataSource.id);
        const b = await Q.uploadAttachment(i, _), [F] = b;
        r = F;
      } else
        r = null;
      const C = e(h).setValue(r);
      v() && C && v()({ value: r });
    } catch (s) {
      U.actions.error("There was a problem saving your signature"), console.error(s);
    }
  }, te = async () => {
    const a = e(h).setValue(null);
    v() && a && v()({ value: null });
  };
  Z(() => B(), () => {
    o(y, B()?.device?.theme);
  }), Z(() => e(y), () => {
    o(A, !e(y)?.includes("light"));
  }), de(), oe();
  var I = Ce(), P = V(I);
  {
    let a = S(() => (ve($()), e(m), c(() => $() || e(m)?.name || ""))), s = S(() => (e(t), c(() => e(t)?.value)));
    ue(
      ce(P, {
        onConfirm: ee,
        get title() {
          return e(a);
        },
        get value() {
          return e(s);
        },
        get darkMode() {
          return e(A);
        },
        $$legacy: !0
      }),
      (r) => o(k, r),
      () => e(k)
    );
  }
  var ae = he(P, 2);
  ke(ae, {
    get label() {
      return $();
    },
    get field() {
      return G();
    },
    get disabled() {
      return H();
    },
    get readonly() {
      return K();
    },
    get validation() {
      return L();
    },
    get span() {
      return N();
    },
    get helpText() {
      return O();
    },
    type: "signature_single",
    defaultValue: [],
    get fieldState() {
      return e(t);
    },
    set fieldState(a) {
      o(t, a);
    },
    get fieldApi() {
      return e(h);
    },
    set fieldApi(a) {
      o(h, a);
    },
    get fieldSchema() {
      return e(m);
    },
    set fieldSchema(a) {
      o(m, a);
    },
    children: (a, s) => {
      var r = j(), C = V(r);
      {
        var _ = (i) => {
          var b = j(), F = V(b);
          {
            var le = (d) => {
              me(d, {
                fullWidth: !0,
                get disabled() {
                  return e(t), c(() => e(t).disabled);
                },
                $$events: {
                  click: () => {
                    x().inBuilder || e(k).show();
                  }
                },
                children: (f, z) => {
                  _e();
                  var p = be();
                  pe(() => Se(p, q() ? q() : "Add signature")), g(f, p);
                },
                $$slots: { default: !0 }
              });
            }, re = xe(() => (e(t), c(() => Array.isArray(e(t)?.value) && !e(t)?.value?.length || !e(t)?.value))), ne = (d) => {
              var f = Te(), z = ye(f);
              {
                let p = S(() => (x(), e(t), c(() => x().inBuilder || e(t).disabled))), se = S(() => (e(t), c(() => e(t)?.value)));
                Ae(z, {
                  get darkMode() {
                    return e(A);
                  },
                  get disabled() {
                    return e(p);
                  },
                  editable: !1,
                  get value() {
                    return e(se);
                  },
                  $$events: { clear: te }
                });
              }
              $e(f), g(d, f);
            };
            D(F, (d) => {
              e(re) ? d(le) : d(ne, -1);
            });
          }
          g(i, b);
        };
        D(C, (i) => {
          e(t) && i(_);
        });
      }
      g(a, r);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), g(W, I), fe(), E();
}
export {
  Ve as default
};

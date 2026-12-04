import { bQ as Me, g as Ne, p as i, h as C, bo as Qe, i as Xe, l as h, j as r, k as a, m as Ze, n as Ee, q as te, u as B, v as ae, d as c, x as He, y as le, z as Ke, A as y, ab as se, J as _e, B as f, C as p, cB as Oe, F as be, c as j, ar as Re, o as re, Z as Ue, t as D, a4 as ge, a as he, b as oe, e as ye, s as G, r as J, w as We, f as I, az as Ye, I as Se } from "./index-DwUFKeC2.js";
import xe from "./Placeholder-COkd2zSG.js";
import { I as $e } from "./InnerForm-Cr6q2lCE.js";
var et = I("<label> </label>"), tt = I('<div class="error svelte-16ch0tk"><!> <span class="svelte-16ch0tk"> </span></div>'), at = I('<div class="helpText svelte-16ch0tk"><!> <span class="svelte-16ch0tk"> </span></div>'), lt = I("<!> <!>", 1), st = I('<div><!> <div class="spectrum-Form-itemField svelte-16ch0tk"><!></div></div>');
function rt(Fe, e) {
  const ke = Me(e, ["children", "$$slots", "$$events", "$$legacy"]);
  Ne(e, !1);
  const d = () => le(Te, "$component", N), M = () => le(we, "$formStep", N), ie = () => le(ue, "$fieldInfo", N), [N, Ae] = Ke(), P = y(), de = y(), ne = y();
  let ce = i(e, "label", 24, () => {
  }), Q = i(e, "field", 24, () => {
  }), o = i(e, "fieldState", 12), z = i(e, "fieldApi", 12), v = i(e, "fieldSchema", 12), X = i(e, "defaultValue", 24, () => {
  }), _ = i(e, "type", 8), L = i(e, "disabled", 8, !1), S = i(e, "readonly", 8, !1), Z = i(e, "validation", 8), T = i(e, "span", 8, 6), fe = i(e, "helpText", 24, () => {
  });
  const ve = C("form"), Ce = C("form-step"), Ie = C("field-group"), { styleable: Pe, builderStore: ze, Provider: Le } = C("sdk"), Te = C("component"), Ve = ve?.formApi, E = Ie?.labelPosition || "above";
  let H = y(), K = y(!1), V = y();
  const we = Ce || se(1), ue = Qe({
    field: Q() || d().name,
    type: _(),
    defaultValue: X(),
    disabled: L(),
    readonly: S(),
    validation: Z(),
    formStep: M() || 1
  }), qe = (t) => {
    p(H, Ve?.registerField(t.field, t.type, t.defaultValue, t.disabled, t.readonly, t.validation, t.formStep));
  }, Be = (t) => {
    if (a(K)) {
      const O = t.target;
      ze.actions.updateProp("label", O.textContent);
    }
    p(K, !1);
  };
  Xe(() => {
    z()?.deregister(), a(de)?.();
  }), h(
    () => (r(Q()), d(), r(_()), r(X()), r(L()), r(S()), r(Z()), M()),
    () => {
      ue.set({
        field: Q() || d().name,
        type: _(),
        defaultValue: X(),
        disabled: L(),
        readonly: S(),
        validation: Z(),
        formStep: M() || 1
      });
    }
  ), h(() => ie(), () => {
    qe(ie());
  }), h(() => a(H), () => {
    p(de, a(H)?.subscribe((t) => {
      o(t?.fieldState), z(t?.fieldApi), v(t?.fieldSchema);
    }));
  }), h(() => r(v()), () => {
    p(P, v()?.type !== "formula" && v()?.type !== "bigint" ? v()?.type : "string");
  }), h(() => (d(), a(V)), () => {
    d().editing && a(V)?.focus();
  }), h(() => {
  }, () => {
    p(ne, E === "above" ? "" : `spectrum-FieldLabel--${E}`);
  }), Ze(), Ee();
  {
    let t = _e(() => (r(o()), f(() => ({ value: o()?.value }))));
    Le(Fe, {
      get data() {
        return a(t);
      },
      children: (O, ot) => {
        var me = te(), je = B(me);
        {
          var De = (b) => {
            {
              let u = _e(() => (r(se), f(() => se(1))));
              $e(b, {
                get disabled() {
                  return L();
                },
                get readonly() {
                  return S();
                },
                get currentStep() {
                  return a(u);
                },
                provideContext: !1,
                children: (w, R) => {
                  var x = te(), U = B(x);
                  rt(U, Oe(() => ke, {
                    get fieldState() {
                      return o();
                    },
                    set fieldState(n) {
                      o(n);
                    },
                    get fieldApi() {
                      return z();
                    },
                    set fieldApi(n) {
                      z(n);
                    },
                    get fieldSchema() {
                      return v();
                    },
                    set fieldSchema(n) {
                      v(n);
                    },
                    children: (n, pe) => {
                      var q = te(), W = B(q);
                      be(W, e, "default", {}, null), c(n, q);
                    },
                    $$slots: { default: !0 },
                    $$legacy: !0
                  })), c(w, x);
                },
                $$slots: { default: !0 }
              });
            }
          }, Ge = (b) => {
            var u = st();
            let w;
            var R = j(u);
            Re(R, () => (d(), f(() => d().editing)), (l) => {
              var s = et();
              let F;
              var Y = re(s, !0);
              Ue(s, (k) => p(V, k), () => a(V)), D(() => {
                ge(s, "contenteditable", (d(), f(() => d().editing))), ge(s, "for", (r(o()), f(() => o()?.fieldId))), F = he(s, 1, `spectrum-FieldLabel spectrum-FieldLabel--sizeM spectrum-Form-itemLabel ${a(ne)}`, "svelte-16ch0tk", F, { hidden: !ce(), readonly: S() }), oe(Y, ce() || " ");
              }), ye("blur", s, function(...k) {
                (d().editing ? Be : null)?.apply(this, k);
              }), ye("input", s, () => p(K, !0)), c(l, s);
            });
            var x = G(R, 2), U = j(x);
            {
              var n = (l) => {
                xe(l, {});
              }, pe = (l) => {
                xe(l, {
                  text: "This Field setting is the wrong data type for this component"
                });
              }, q = Ye(() => (a(P), r(_()), f(() => a(P) && a(P) !== _() && !["options", "longform"].includes(_())))), W = (l) => {
                var s = lt(), F = B(s);
                be(F, e, "default", {}, null);
                var Y = G(F, 2);
                {
                  var k = (g) => {
                    var m = tt(), A = j(m);
                    Se(A, {
                      name: "warning",
                      size: "XS",
                      color: "var(--spectrum-semantic-negative-color-default, var(--spectrum-global-color-red-500))"
                    });
                    var $ = G(A, 2), ee = re($, !0);
                    J(m), D(() => oe(ee, (r(o()), f(() => o().error)))), c(g, m);
                  }, Je = (g) => {
                    var m = at(), A = j(m);
                    Se(A, { name: "question" });
                    var $ = G(A, 2), ee = re($, !0);
                    J(m), D(() => oe(ee, fe())), c(g, m);
                  };
                  ae(Y, (g) => {
                    r(o()), f(() => o().error) ? g(k) : fe() && g(Je, 1);
                  });
                }
                c(l, s);
              };
              ae(U, (l) => {
                o() ? a(q) ? l(pe, 1) : l(W, -1) : l(n);
              });
            }
            J(x), J(u), We(u, (l, s) => Pe?.(l, s), () => d().styles), D(() => w = he(u, 1, "spectrum-Form-item svelte-16ch0tk", null, w, {
              "span-2": T() === 2,
              "span-3": T() === 3,
              "span-6": T() === 6 || !T(),
              above: E === "above"
            })), c(b, u);
          };
          ae(je, (b) => {
            ve ? b(Ge, -1) : b(De);
          });
        }
        c(O, me);
      },
      $$slots: { default: !0 }
    });
  }
  He(), Ae();
}
export {
  rt as F
};

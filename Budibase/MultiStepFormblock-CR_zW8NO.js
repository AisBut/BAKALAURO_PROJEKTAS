import { g as wt, p as u, h as q, $ as Ct, l as m, j as Z, k as t, m as kt, n as Pt, T as a, q as Mt, u as U, U as tt, d as P, J as g, a0 as Tt, x as At, y as W, ap as Ft, z as zt, A as h, ab as Bt, aY as et, s as M, v as ot, B as b, r as Dt, t as It, a as Rt, f as G, C as S, cS as jt, aW as qt } from "./index-DwUFKeC2.js";
import { a as Ut, F as Wt } from "./FormBlockComponent-2pvQmkIP.js";
var Gt = G("<!> <!>", 1), Jt = G("<div></div>"), Nt = G("<!> <!> <!> <!>", 1);
function Ht(rt, s) {
  wt(s, !1);
  const y = () => W(V, "$component", T), J = () => W(Ft, "$builderStore", T), at = () => W(Y, "$context", T), [T, st] = zt(), A = h(), F = h(), z = h(), x = h();
  let w = u(s, "actionType", 8), nt = u(s, "rowId", 8), lt = u(s, "noRowsMessage", 8), N = u(s, "steps", 8), f = u(s, "dataSource", 8), O = u(s, "buttonPosition", 8, "bottom"), ct = u(s, "size", 8);
  const { fetchDatasourceSchema: it, generateGoldenSample: ut } = q("sdk"), V = q("component"), Y = q("context"), E = Bt(1);
  Ct("current-step", E);
  let C = h();
  const H = () => {
    const e = et(V).id, l = et(Y)[`${e}-provider`]?.rows || [], r = ut(l);
    return { [`${e}-repeater`]: r };
  }, dt = (e, l, r) => {
    if (!l)
      return;
    let c = Math.min(r || 0, e.length - 1);
    c = Math.max(c, 0), E.set(c + 1);
  }, pt = async (e) => {
    S(C, await it(e) || {});
  }, mt = (e, l) => e?.length ? e.filter((r) => r.active) : Object.values(l || {}).filter((r) => !r.autocolumn).map((r) => ({ name: r.name, active: !0 })), gt = (e, l, r) => {
    const c = e?.length ? e : [{}];
    return c.map((B, k) => {
      const { title: D, fields: $, buttons: o } = B, v = jt({
        _id: r,
        stepCount: c.length,
        currentStep: k,
        actionType: w(),
        dataSource: f()
      });
      return {
        ...B,
        _stepId: qt(),
        fields: mt($ || [], l),
        title: D ?? v.title,
        buttons: o || v.buttons
      };
    });
  };
  m(() => y(), () => {
    S(A, y().id);
  }), m(() => y(), () => {
    S(F, y().selected);
  }), m(() => J(), () => {
    S(z, J().metadata?.step);
  }), m(() => Z(f()), () => {
    pt(f());
  }), m(() => (Z(N()), t(C), t(A)), () => {
    S(x, gt(N(), t(C), t(A)));
  }), m(() => (t(x), t(F), t(z)), () => {
    dt(t(x), t(F), t(z));
  }), kt();
  var ft = { getAdditionalDataContext: H };
  Pt(), Ut(rt, {
    get actionType() {
      return w();
    },
    get dataSource() {
      return f();
    },
    get rowId() {
      return nt();
    },
    get noRowsMessage() {
      return lt();
    },
    children: (e, l) => {
      {
        let r = g(() => ({
          size: ct(),
          dataSource: f(),
          actionType: w() === "Create" ? "Create" : "Update",
          readonly: w() === "View"
        }));
        a(e, {
          type: "form",
          context: "form",
          get props() {
            return t(r);
          },
          styles: {
            normal: {
              width: "600px",
              "margin-left": "auto",
              "margin-right": "auto"
            }
          },
          children: (c, B) => {
            var k = Mt(), D = U(k);
            tt(D, 3, () => t(x), ($) => $._stepId, ($, o, v) => {
              {
                let vt = g(() => ({
                  step: t(v) + 1,
                  _instanceName: `Step ${t(v) + 1}`
                }));
                a($, {
                  type: "formstep",
                  get props() {
                    return t(vt);
                  },
                  children: (_t, Ot) => {
                    a(_t, {
                      type: "container",
                      props: {
                        gap: "M",
                        direction: "column",
                        hAlign: "stretch",
                        vAlign: "top",
                        size: "shrink"
                      },
                      children: (ht, Vt) => {
                        var K = Nt(), L = U(K);
                        a(L, {
                          type: "container",
                          props: { direction: "column", gap: "S" },
                          order: 0,
                          children: (n, I) => {
                            a(n, {
                              type: "container",
                              props: {
                                direction: "row",
                                hAlign: "stretch",
                                vAlign: "center",
                                gap: "M",
                                wrap: !0
                              },
                              order: 0,
                              children: (d, R) => {
                                var i = Gt(), p = U(i);
                                {
                                  let _ = g(() => (t(o), b(() => ({ text: `## ${t(o).title}` }))));
                                  a(p, {
                                    type: "textv2",
                                    get props() {
                                      return t(_);
                                    }
                                  });
                                }
                                var j = M(p, 2);
                                {
                                  var yt = (_) => {
                                    {
                                      let xt = g(() => (t(o), b(() => ({ buttons: t(o).buttons }))));
                                      a(_, {
                                        type: "buttongroup",
                                        get props() {
                                          return t(xt);
                                        }
                                      });
                                    }
                                  };
                                  ot(j, (_) => {
                                    O() === "top" && _(yt);
                                  });
                                }
                                P(d, i);
                              },
                              $$slots: { default: !0 }
                            });
                          },
                          $$slots: { default: !0 }
                        });
                        var Q = M(L, 2);
                        {
                          let n = g(() => (t(o), b(() => ({ text: t(o).desc }))));
                          a(Q, {
                            type: "textv2",
                            get props() {
                              return t(n);
                            },
                            order: 1
                          });
                        }
                        var X = M(Q, 2);
                        a(X, {
                          type: "container",
                          order: 2,
                          children: (n, I) => {
                            var d = Jt();
                            let R;
                            tt(d, 7, () => (t(o), b(() => t(o).fields)), (i, p) => `${i.field || i.name}_${p}`, (i, p, j) => {
                              Wt(i, {
                                get field() {
                                  return t(p);
                                },
                                get schema() {
                                  return t(C);
                                },
                                get order() {
                                  return t(j);
                                }
                              });
                            }), Dt(d), It(() => R = Rt(d, 1, "form-block fields svelte-6gdv45", null, R, { mobile: at().device.mobile })), P(n, d);
                          },
                          $$slots: { default: !0 }
                        });
                        var bt = M(X, 2);
                        {
                          var St = (n) => {
                            {
                              let I = g(() => (t(o), b(() => ({
                                buttons: t(o).buttons,
                                collapsed: t(o).buttonsCollapsed,
                                collapsedText: t(o).buttonsCollapsedText
                              }))));
                              a(n, {
                                type: "buttongroup",
                                get props() {
                                  return t(I);
                                },
                                order: 3
                              });
                            }
                          };
                          ot(bt, (n) => {
                            O() === "bottom" && n(St);
                          });
                        }
                        P(ht, K);
                      },
                      $$slots: { default: !0 }
                    });
                  },
                  $$slots: { default: !0 }
                });
              }
            }), P(c, k);
          },
          $$slots: { default: !0 }
        });
      }
    },
    $$slots: { default: !0 }
  }), Tt(s, "getAdditionalDataContext", H);
  var $t = At(ft);
  return st(), $t;
}
export {
  Ht as default
};

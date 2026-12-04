import { g as it, p as e, h as W, l as T, j as r, m as ct, n as ut, q as vt, u as E, v as O, d as H, x as dt, z as gt, B as lt, C as p, T as g, k as n, s as J, U as bt, V as pt, r as ht, t as _t, a as yt, A as h, f as at, y as ft, J as b, a0 as xt, aY as st, cG as wt } from "./index-DwUFKeC2.js";
import { F as Bt, a as Ct } from "./FormBlockComponent-2pvQmkIP.js";
import Tt from "./Placeholder-COkd2zSG.js";
var St = at("<!> <!>", 1), Pt = at("<div></div> <!>", 1), kt = at("<!> <!> <!>", 1);
function Ft(Y, t) {
  it(t, !1);
  const L = () => ft(X, "$context", K), [K, N] = gt(), _ = h();
  let S = e(t, "dataSource", 8), P = e(t, "actionType", 8), I = e(t, "size", 8), f = e(t, "disabled", 8), l = e(t, "fields", 8), y = e(t, "title", 8), M = e(t, "description", 8), m = e(t, "buttons", 8), x = e(t, "buttonPosition", 8, "bottom"), U = e(t, "buttonsCollapsed", 8), R = e(t, "buttonsCollapsedText", 8), Q = e(t, "schema", 8);
  const X = W("context");
  let k = h();
  T(() => (r(m()), r(y())), () => {
    p(_, m() || y());
  }), ct(), ut();
  var j = vt(), q = E(j);
  {
    var Z = (u) => {
      {
        let G = b(() => ({
          actionType: P() === "Create" ? "Create" : "Update",
          dataSource: S(),
          size: I(),
          disabled: f(),
          readonly: !f() && P() === "View"
        }));
        g(u, {
          type: "form",
          get props() {
            return n(G);
          },
          styles: {
            normal: {
              width: "600px",
              "margin-left": "auto",
              "margin-right": "auto"
            }
          },
          context: "form",
          get id() {
            return n(k);
          },
          set id(w) {
            p(k, w);
          },
          children: (w, tt) => {
            g(w, {
              type: "container",
              props: {
                direction: "column",
                hAlign: "stretch",
                vAlign: "top",
                gap: "M"
              },
              children: (et, rt) => {
                var F = kt(), V = E(F);
                {
                  var B = (s) => {
                    g(s, {
                      type: "container",
                      props: { direction: "column", gap: "S" },
                      order: 0,
                      children: (C, D) => {
                        g(C, {
                          type: "container",
                          props: {
                            direction: "row",
                            hAlign: "stretch",
                            vAlign: "center",
                            gap: "M",
                            wrap: !0
                          },
                          order: 0,
                          children: (o, a) => {
                            var i = St(), c = E(i);
                            {
                              let d = b(() => ({ text: y() ? `## ${y()}` : "" }));
                              g(c, {
                                type: "textv2",
                                get props() {
                                  return n(d);
                                },
                                order: 0
                              });
                            }
                            var v = J(c, 2);
                            {
                              var z = (d) => {
                                {
                                  let mt = b(() => ({
                                    buttons: m(),
                                    collapsed: U(),
                                    collapsedText: R()
                                  }));
                                  g(d, {
                                    type: "buttongroup",
                                    get props() {
                                      return n(mt);
                                    },
                                    order: 0
                                  });
                                }
                              };
                              O(v, (d) => {
                                x() === "top" && d(z);
                              });
                            }
                            H(o, i);
                          },
                          $$slots: { default: !0 }
                        });
                      },
                      $$slots: { default: !0 }
                    });
                  };
                  O(V, (s) => {
                    n(_) && s(B);
                  });
                }
                var A = J(V, 2);
                {
                  var ot = (s) => {
                    {
                      let C = b(() => ({ text: M() }));
                      g(s, {
                        type: "textv2",
                        get props() {
                          return n(C);
                        },
                        order: 1
                      });
                    }
                  };
                  O(A, (s) => {
                    M() && s(ot);
                  });
                }
                var nt = J(A, 2);
                g(nt, {
                  type: "container",
                  props: { direction: "column", hAlign: "stretch", vAlign: "top" },
                  children: (s, C) => {
                    var D = Pt(), o = E(D);
                    let a;
                    bt(o, 5, l, pt, (v, z, d) => {
                      Bt(v, {
                        get field() {
                          return n(z);
                        },
                        get schema() {
                          return Q();
                        },
                        order: d
                      });
                    }), ht(o);
                    var i = J(o, 2);
                    {
                      var c = (v) => {
                        {
                          let z = b(() => ({
                            buttons: m(),
                            collapsed: U(),
                            collapsedText: R()
                          })), d = b(() => (r(l()), lt(() => l().length + 1)));
                          g(v, {
                            type: "buttongroup",
                            get props() {
                              return n(z);
                            },
                            styles: { normal: { "margin-top": "20px" } },
                            get order() {
                              return n(d);
                            }
                          });
                        }
                      };
                      O(i, (v) => {
                        x() === "bottom" && v(c);
                      });
                    }
                    _t(() => a = yt(o, 1, "form-block fields svelte-1s49e3f", null, a, { mobile: L().device.mobile })), H(s, D);
                  },
                  $$slots: { default: !0 }
                }), H(et, F);
              },
              $$slots: { default: !0 }
            });
          },
          $$slots: { default: !0 },
          $$legacy: !0
        });
      }
    }, $ = (u) => {
      Tt(u, {
        text: "Choose your table and add some fields to your form to get started"
      });
    };
    O(q, (u) => {
      r(l()), lt(() => l()?.length) ? u(Z) : u($, -1);
    });
  }
  H(Y, j), dt(), N();
}
function Ot(Y, t) {
  it(t, !1);
  const L = () => ft(F, "$component", K), [K, N] = gt(), _ = h(), S = h(), P = h(), I = h();
  let f = e(t, "actionType", 8), l = e(t, "dataSource", 8), y = e(t, "size", 8), M = e(t, "disabled", 8), m = e(t, "fields", 8), x = e(t, "buttons", 8), U = e(t, "buttonPosition", 8), R = e(t, "title", 8), Q = e(t, "description", 8), X = e(t, "rowId", 8), k = e(t, "actionUrl", 8), j = e(t, "noRowsMessage", 8), q = e(t, "notificationOverride", 8), Z = e(t, "buttonsCollapsed", 8), $ = e(t, "buttonsCollapsedText", 8), u = e(t, "showDeleteButton", 8), G = e(t, "showSaveButton", 8), w = e(t, "saveButtonLabel", 8), tt = e(t, "deleteButtonLabel", 8);
  const { fetchDatasourceSchema: et, generateGoldenSample: rt } = W("sdk"), F = W("component"), V = W("context");
  let B = h();
  const A = () => {
    const o = st(F).id, a = st(V)[`${o}-provider`]?.rows || [], i = rt(a);
    return { [`${o}-repeater`]: i };
  }, ot = (o) => o ? o.map((a) => typeof a == "string" ? { name: a, active: !0 } : {
    ...a,
    active: typeof a?.active != "boolean" ? !0 : a?.active
  }) : [], nt = (o, a) => {
    if (!a)
      return [];
    let i = [];
    return (!o || o.length === 0) && Object.values(a).filter((c) => !c.autocolumn).forEach((c) => {
      i.push({ name: c.name, active: !0 });
    }), [...o, ...i].filter((c) => c.active);
  }, s = async (o) => {
    p(B, await et(o) || {});
  };
  T(() => r(l()), () => {
    s(l());
  }), T(() => L(), () => {
    p(_, L().id);
  }), T(() => r(m()), () => {
    p(S, ot(m()));
  }), T(() => (n(S), n(B)), () => {
    p(P, nt(n(S), n(B)));
  }), T(
    () => (r(x()), n(_), r(u()), r(G()), r(w()), r(tt()), r(q()), r(f()), r(k()), r(l())),
    () => {
      p(I, x() || wt({
        _id: n(_),
        showDeleteButton: u(),
        showSaveButton: G(),
        saveButtonLabel: w(),
        deleteButtonLabel: tt(),
        notificationOverride: q(),
        actionType: f(),
        actionUrl: k(),
        dataSource: l()
      }));
    }
  ), ct();
  var C = { getAdditionalDataContext: A };
  ut(), Ct(Y, {
    get actionType() {
      return f();
    },
    get dataSource() {
      return l();
    },
    get rowId() {
      return X();
    },
    get noRowsMessage() {
      return j();
    },
    children: (o, a) => {
      {
        let i = b(() => x() ? U() : "top");
        Ft(o, {
          get dataSource() {
            return l();
          },
          get actionType() {
            return f();
          },
          get size() {
            return y();
          },
          get disabled() {
            return M();
          },
          get fields() {
            return n(P);
          },
          get title() {
            return R();
          },
          get description() {
            return Q();
          },
          get schema() {
            return n(B);
          },
          get buttons() {
            return n(I);
          },
          get buttonPosition() {
            return n(i);
          },
          get buttonsCollapsed() {
            return Z();
          },
          get buttonsCollapsedText() {
            return $();
          }
        });
      }
    },
    $$slots: { default: !0 }
  }), xt(t, "getAdditionalDataContext", A);
  var D = dt(C);
  return N(), D;
}
export {
  Ot as default
};

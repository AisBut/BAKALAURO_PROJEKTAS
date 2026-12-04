import { g as jt, p as r, h as q, l as m, j as a, k as t, m as Et, n as Gt, q as dt, u as k, v as A, d as y, a0 as Jt, x as Vt, A as o, aY as ct, C as i, S as Yt, T as s, B as h, s as N, J as d, cE as L, U as Kt, f as Qt } from "./index-DwUFKeC2.js";
import { e as Xt, a as Zt } from "./blocks-BIuCgHRy.js";
var W = Qt("<!> <!>", 1);
function ee(ut, e) {
  jt(e, !1);
  const j = o(), E = o(), G = o(), J = o();
  let x = r(e, "title", 8), w = r(e, "dataSource", 8), V = r(e, "searchColumns", 8), Y = r(e, "filter", 8), gt = r(e, "sortColumn", 8), mt = r(e, "sortOrder", 8), ht = r(e, "paginate", 8), ft = r(e, "limit", 8), M = r(e, "showTitleButton", 8), pt = r(e, "titleButtonText", 8), K = r(e, "titleButtonURL", 8), Q = r(e, "titleButtonPeek", 8), vt = r(e, "cardTitle", 8), _t = r(e, "cardSubtitle", 8), Ct = r(e, "cardDescription", 8), kt = r(e, "cardImageURL", 8), X = r(e, "linkCardTitle", 8), Z = r(e, "cardURL", 8), yt = r(e, "cardPeek", 8), O = r(e, "cardHorizontal", 8), xt = r(e, "showCardButton", 8), wt = r(e, "cardButtonText", 8), Bt = r(e, "cardButtonOnClick", 8), $ = r(e, "linkColumn", 8), tt = r(e, "noRowsMessage", 8), Rt = r(e, "autoRefresh", 8);
  const Tt = q("context"), { fetchDatasourceSchema: Pt, generateGoldenSample: bt } = q("sdk"), St = q("component");
  let B = o(), f = o(), R = o(), D = o(), n = o(), et = o(!1);
  const rt = () => {
    const l = ct(Tt)[t(f)]?.rows || [], c = bt(l);
    return { [`${ct(St).id}-repeater`]: c };
  }, Ut = (l, c, T, I) => {
    if (!l || !c || !T)
      return null;
    const p = I || "_id", z = c.split("/:");
    return z.length > 1 ? `${z[0]}/{{ ${L(T)}.${L(p)} }}` : c;
  }, At = async (l) => {
    l && i(D, await Pt(l, { enrichRelationships: !0 })), i(et, !0);
  };
  m(() => a(w()), () => {
    At(w());
  }), m(
    () => (a(V()), t(D)),
    () => {
      Xt(V(), t(D)).then((l) => i(n, l));
    }
  ), m(
    () => (a(Y()), t(n), t(B)),
    () => {
      i(j, Zt(Y(), t(n), t(B)));
    }
  ), m(() => a(O()), () => {
    i(E, O() ? 420 : 300);
  }), m(
    () => (a(X()), a(Z()), t(R), a($())),
    () => {
      i(G, Ut(X(), Z(), t(R), $()));
    }
  ), m(
    () => (a(Q()), a(K())),
    () => {
      i(J, [
        {
          "##eventHandlerType": "Navigate To",
          parameters: { peek: Q(), url: K() }
        }
      ]);
    }
  ), Et();
  var Lt = { getAdditionalDataContext: rt };
  Gt();
  var at = dt(), Mt = k(at);
  {
    var Ot = (l) => {
      Yt(l, {
        children: (c, T) => {
          {
            let I = d(() => ({ dataSource: w(), disableSchemaValidation: !0 }));
            s(c, {
              type: "form",
              get props() {
                return t(I);
              },
              get id() {
                return t(B);
              },
              set id(p) {
                i(B, p);
              },
              children: (p, z) => {
                var lt = W(), nt = k(lt);
                {
                  var Dt = (v) => {
                    s(v, {
                      type: "container",
                      props: {
                        direction: "row",
                        hAlign: "stretch",
                        vAlign: "middle",
                        gap: "M",
                        wrap: !0
                      },
                      styles: { normal: { "margin-bottom": "20px" } },
                      order: 0,
                      children: (_, zt) => {
                        var P = W(), b = k(P);
                        {
                          let S = d(() => ({ text: x() ? `## ${x()}` : "" }));
                          s(b, {
                            type: "textv2",
                            get props() {
                              return t(S);
                            },
                            order: 0
                          });
                        }
                        var C = N(b, 2);
                        s(C, {
                          type: "container",
                          props: {
                            direction: "row",
                            hAlign: "left",
                            vAlign: "middle",
                            gap: "M",
                            wrap: !0
                          },
                          order: 1,
                          children: (S, ot) => {
                            var it = W(), st = k(it);
                            {
                              var Ft = (u) => {
                                var U = dt(), F = k(U);
                                Kt(F, 3, () => t(n), (H) => H.name, (H, g, Nt) => {
                                  {
                                    let Wt = d(() => (t(g), h(() => ({
                                      field: t(g).name,
                                      placeholder: t(g).name,
                                      text: t(g).name,
                                      autoWidth: !0
                                    }))));
                                    s(H, {
                                      get type() {
                                        return t(g), h(() => t(g).componentType);
                                      },
                                      get props() {
                                        return t(Wt);
                                      },
                                      get order() {
                                        return t(Nt);
                                      },
                                      styles: { normal: { width: "192px" } }
                                    });
                                  }
                                }), y(u, U);
                              };
                              A(st, (u) => {
                                t(n), h(() => t(n)?.length) && u(Ft);
                              });
                            }
                            var Ht = N(st, 2);
                            {
                              var qt = (u) => {
                                {
                                  let U = d(() => ({
                                    onClick: t(J),
                                    text: pt(),
                                    type: "cta"
                                  })), F = d(() => (t(n), h(() => t(n)?.length ?? 0)));
                                  s(u, {
                                    type: "button",
                                    get props() {
                                      return t(U);
                                    },
                                    get order() {
                                      return t(F);
                                    }
                                  });
                                }
                              };
                              A(Ht, (u) => {
                                M() && u(qt);
                              });
                            }
                            y(S, it);
                          },
                          $$slots: { default: !0 }
                        }), y(_, P);
                      },
                      $$slots: { default: !0 }
                    });
                  };
                  A(nt, (v) => {
                    a(x()), t(n), a(M()), h(() => x() || t(n)?.length || M()) && v(Dt);
                  });
                }
                var It = N(nt, 2);
                {
                  let v = d(() => ({
                    dataSource: w(),
                    filter: t(j),
                    sortColumn: gt(),
                    sortOrder: mt(),
                    paginate: ht(),
                    limit: ft(),
                    autoRefresh: Rt()
                  }));
                  s(It, {
                    type: "dataprovider",
                    get props() {
                      return t(v);
                    },
                    order: 1,
                    get id() {
                      return t(f);
                    },
                    set id(_) {
                      i(f, _);
                    },
                    children: (_, zt) => {
                      {
                        let P = d(() => (a(L), t(f), a(tt()), h(() => ({
                          dataProvider: `{{ literal ${L(t(f))} }}`,
                          direction: "row",
                          hAlign: "stretch",
                          vAlign: "top",
                          gap: "M",
                          noRowsMessage: tt() || "No rows found"
                        })))), b = d(() => ({
                          custom: `display: grid;
grid-template-columns: repeat(auto-fill, minmax(min(${t(E)}px, 100%), 1fr));`
                        }));
                        s(_, {
                          type: "repeater",
                          context: "repeater",
                          get props() {
                            return t(P);
                          },
                          get styles() {
                            return t(b);
                          },
                          order: 0,
                          get id() {
                            return t(R);
                          },
                          set id(C) {
                            i(R, C);
                          },
                          children: (C, S) => {
                            {
                              let ot = d(() => ({
                                title: vt(),
                                subtitle: _t(),
                                description: Ct(),
                                imageURL: kt(),
                                horizontal: O(),
                                showButton: xt(),
                                buttonText: wt(),
                                buttonOnClick: Bt(),
                                linkURL: t(G),
                                linkPeek: yt()
                              }));
                              s(C, {
                                type: "spectrumcard",
                                get props() {
                                  return t(ot);
                                },
                                styles: { normal: { width: "auto" } },
                                order: 0
                              });
                            }
                          },
                          $$slots: { default: !0 },
                          $$legacy: !0
                        });
                      }
                    },
                    $$slots: { default: !0 },
                    $$legacy: !0
                  });
                }
                y(p, lt);
              },
              $$slots: { default: !0 },
              $$legacy: !0
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    A(Mt, (l) => {
      t(et) && l(Ot);
    });
  }
  return y(ut, at), Jt(e, "getAdditionalDataContext", rt), Vt(Lt);
}
export {
  ee as default
};

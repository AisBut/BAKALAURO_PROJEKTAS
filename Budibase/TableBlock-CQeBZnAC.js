import { g as st, p as o, h as ee, cD as dt, l as m, j as t, k as e, m as ct, n as ut, q as xe, u as k, v as C, d as B, a0 as ft, x as mt, y as pt, z as gt, A as n, aY as vt, C as r, cE as p, S as ht, T as u, B as h, s as T, J as g, U as wt, cF as ke, cG as Be, f as De } from "./index-DwUFKeC2.js";
import { e as bt, a as yt } from "./blocks-BIuCgHRy.js";
var Te = De("<!> <!>", 1), Ct = De("<!> <!> <!> <!>", 1);
function kt($e, a) {
  st(a, !1);
  const te = () => pt(Ne, "$component", Re), [Re, Ae] = gt(), D = n(), _ = n(), S = n(), ae = n(), E = n(), P = n(), H = n(), oe = n();
  let $ = o(a, "title", 8), s = o(a, "dataSource", 8), le = o(a, "searchColumns", 8), re = o(a, "filter", 8), Le = o(a, "sortColumn", 8), Oe = o(a, "sortOrder", 8), Ie = o(a, "paginate", 8), ne = o(a, "tableColumns", 8), j = o(a, "rowCount", 8), ie = o(a, "quiet", 8), se = o(a, "compact", 8), G = o(a, "size", 8), de = o(a, "allowSelectRows", 8), V = o(a, "clickBehaviour", 8), ce = o(a, "onClick", 8), R = o(a, "showTitleButton", 8), Fe = o(a, "titleButtonText", 8), J = o(a, "titleButtonClickBehaviour", 8), ue = o(a, "onClickTitleButton", 8), fe = o(a, "noRowsMessage", 8), A = o(a, "sidePanelFields", 8), K = o(a, "sidePanelShowDelete", 8), me = o(a, "sidePanelSaveLabel", 8), pe = o(a, "sidePanelDeleteLabel", 8), L = o(a, "notificationOverride", 8), qe = o(a, "autoRefresh", 8);
  const { fetchDatasourceSchema: ze, API: Me, generateGoldenSample: Ue } = ee("sdk"), Ne = ee("component"), Ee = ee("context"), ge = `ID_${dt()}`;
  let O = n(), x = n(), I = n(), F = n(), q = n(), b = n(), z = n(), f = n(), ve = n(!1);
  const he = () => {
    const l = vt(Ee)[e(x)]?.rows;
    return { eventContext: { row: Ue(l) } };
  }, He = (l) => {
    let i = K() === !1 ? "" : l;
    return i?.trim() === "" ? "" : i || "Delete";
  }, je = async (l) => {
    if (l?.type === "table") {
      const i = await Me.fetchTableDefinition(l?.tableId);
      r(b, i.schema), r(z, i.primaryDisplay);
    } else l && r(b, await ze(l, { enrichRelationships: !0 }));
    r(ve, !0);
  }, Ge = (l) => l ? Object.entries(l).filter((i) => !i[1].autocolumn).map((i) => i[0]) : [], Ve = (l, i) => {
    if (!i || !l)
      return "Edit";
    const M = `${p(l + "-repeater")}.${p(i)}`;
    return `{{#if ${M}}}{{${M}}}{{else}}Details{{/if}}`;
  };
  m(
    () => (t(pe()), t(K())),
    () => {
      r(D, He(pe(), K()));
    }
  ), m(() => te(), () => {
    r(_, te().id);
  }), m(() => t(s()), () => {
    r(S, s()?.type === "table" || s()?.type === "viewV2");
  }), m(() => t(s()), () => {
    je(s());
  }), m(
    () => (t(le()), e(b)),
    () => {
      bt(le(), e(b)).then((l) => r(f, l));
    }
  ), m(
    () => (t(re()), e(f), e(O)),
    () => {
      r(ae, yt(re(), e(f), e(O)));
    }
  ), m(() => (e(I), e(z)), () => {
    r(E, Ve(e(I), e(z)));
  }), m(() => e(b), () => {
    r(P, Ge(e(b)));
  }), m(
    () => (t(V()), e(S), t(ce()), e(F)),
    () => {
      r(H, V() === "actions" || !e(S) ? ce() : [
        {
          id: 0,
          "##eventHandlerType": "Update State",
          parameters: {
            key: ge,
            type: "set",
            persist: !1,
            value: `{{ ${p("eventContext")}.${p("row")}._id }}`
          }
        },
        {
          id: 1,
          "##eventHandlerType": "Open Side Panel",
          parameters: { id: e(F) }
        }
      ]);
    }
  ), m(
    () => (t(J()), e(S), t(ue()), e(q)),
    () => {
      r(oe, J() === "actions" || !e(S) ? ue() : [
        {
          id: 0,
          "##eventHandlerType": "Open Side Panel",
          parameters: { id: e(q) }
        }
      ]);
    }
  ), ct();
  var Je = { getAdditionalDataContext: he };
  ut();
  var we = xe(), Ke = k(we);
  {
    var We = (l) => {
      ht(l, {
        children: (i, Qe) => {
          {
            let M = g(() => ({
              dataSource: s(),
              disableSchemaValidation: !0,
              editAutoColumns: !0,
              size: G()
            }));
            u(i, {
              type: "form",
              get props() {
                return e(M);
              },
              get id() {
                return e(O);
              },
              set id(W) {
                r(O, W);
              },
              children: (W, _t) => {
                var be = Ct(), ye = k(be);
                {
                  var Xe = (d) => {
                    u(d, {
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
                      children: (c, Y) => {
                        var v = Te(), U = k(v);
                        {
                          let Q = g(() => ({ text: $() ? `## ${$()}` : "" }));
                          u(U, {
                            type: "textv2",
                            get props() {
                              return e(Q);
                            },
                            order: 0
                          });
                        }
                        var at = T(U, 2);
                        u(at, {
                          type: "container",
                          props: {
                            direction: "row",
                            hAlign: "left",
                            vAlign: "center",
                            gap: "M",
                            wrap: !0
                          },
                          order: 1,
                          children: (Q, St) => {
                            var Se = Te(), Pe = k(Se);
                            {
                              var ot = (w) => {
                                var N = xe(), X = k(N);
                                wt(X, 3, () => e(f), (Z) => Z.name, (Z, y, nt) => {
                                  {
                                    let it = g(() => (e(y), h(() => ({
                                      field: e(y).name,
                                      placeholder: e(y).name,
                                      text: e(y).name,
                                      autoWidth: !0
                                    }))));
                                    u(Z, {
                                      get type() {
                                        return e(y), h(() => e(y).componentType);
                                      },
                                      get props() {
                                        return e(it);
                                      },
                                      styles: { normal: { width: "192px" } },
                                      get order() {
                                        return e(nt);
                                      }
                                    });
                                  }
                                }), B(w, N);
                              };
                              C(Pe, (w) => {
                                e(f), h(() => e(f)?.length) && w(ot);
                              });
                            }
                            var lt = T(Pe, 2);
                            {
                              var rt = (w) => {
                                {
                                  let N = g(() => ({
                                    onClick: e(oe),
                                    text: Fe(),
                                    type: "cta"
                                  })), X = g(() => (e(f), h(() => e(f)?.length ?? 0)));
                                  u(w, {
                                    type: "button",
                                    get props() {
                                      return e(N);
                                    },
                                    get order() {
                                      return e(X);
                                    }
                                  });
                                }
                              };
                              C(lt, (w) => {
                                R() && w(rt);
                              });
                            }
                            B(Q, Se);
                          },
                          $$slots: { default: !0 }
                        }), B(c, v);
                      },
                      $$slots: { default: !0 }
                    });
                  };
                  C(ye, (d) => {
                    t($()), e(f), t(R()), h(() => $() || e(f)?.length || R()) && d(Xe);
                  });
                }
                var Ce = T(ye, 2);
                {
                  let d = g(() => ({
                    dataSource: s(),
                    filter: e(ae),
                    sortColumn: Le() || e(z),
                    sortOrder: Oe(),
                    paginate: Ie(),
                    limit: j(),
                    autoRefresh: qe()
                  }));
                  u(Ce, {
                    type: "dataprovider",
                    get props() {
                      return e(d);
                    },
                    context: "provider",
                    order: 1,
                    get id() {
                      return e(x);
                    },
                    set id(c) {
                      r(x, c);
                    },
                    children: (c, Y) => {
                      {
                        let v = g(() => (t(p), e(x), t(ne()), t(j()), t(ie()), t(se()), t(de()), t(G()), e(H), t(fe()), h(() => ({
                          dataProvider: `{{ literal ${p(e(x))} }}`,
                          columns: ne(),
                          rowCount: j(),
                          quiet: ie(),
                          compact: se(),
                          allowSelectRows: de(),
                          size: G(),
                          onClick: e(H),
                          noRowsMessage: fe() || "No rows found"
                        }))));
                        u(c, {
                          type: "table",
                          context: "table",
                          get props() {
                            return e(v);
                          }
                        });
                      }
                    },
                    $$slots: { default: !0 },
                    $$legacy: !0
                  });
                }
                var _e = T(Ce, 2);
                {
                  var Ze = (d) => {
                    u(d, {
                      name: "Details side panel",
                      type: "sidepanel",
                      context: "details-side-panel",
                      order: 2,
                      get id() {
                        return e(F);
                      },
                      set id(c) {
                        r(F, c);
                      },
                      children: (c, Y) => {
                        {
                          let v = g(() => (t(s()), t(ke), e(_), e(D), t(me()), t(L()), t(p), t(A()), e(P), e(E), h(() => ({
                            dataSource: s(),
                            buttonPosition: "top",
                            buttons: Be({
                              _id: e(_) + "-form-edit",
                              showDeleteButton: e(D) !== "",
                              showSaveButton: !0,
                              saveButtonLabel: me() || "Save",
                              deleteButtonLabel: e(D),
                              notificationOverride: L(),
                              actionType: "Update",
                              dataSource: s()
                            }),
                            actionType: "Update",
                            rowId: `{{ ${p("state")}.${p(ge)} }}`,
                            fields: A() || e(P),
                            title: e(E),
                            labelPosition: "left"
                          }))));
                          u(c, {
                            name: "Details form block",
                            type: "formblock",
                            context: "form-edit",
                            get props() {
                              return e(v);
                            },
                            get id() {
                              return e(I);
                            },
                            set id(U) {
                              r(I, U);
                            },
                            $$legacy: !0
                          });
                        }
                      },
                      $$slots: { default: !0 },
                      $$legacy: !0
                    });
                  };
                  C(_e, (d) => {
                    V() === "details" && d(Ze);
                  });
                }
                var et = T(_e, 2);
                {
                  var tt = (d) => {
                    u(d, {
                      name: "New row side panel",
                      type: "sidepanel",
                      context: "new-side-panel",
                      order: 3,
                      get id() {
                        return e(q);
                      },
                      set id(c) {
                        r(q, c);
                      },
                      children: (c, Y) => {
                        {
                          let v = g(() => (t(s()), t(ke), e(_), t(L()), t(A()), e(P), h(() => ({
                            dataSource: s(),
                            buttonPosition: "top",
                            buttons: Be({
                              _id: e(_) + "-form-new",
                              showDeleteButton: !1,
                              showSaveButton: !0,
                              saveButtonLabel: "Save",
                              notificationOverride: L(),
                              actionType: "Create",
                              dataSource: s()
                            }),
                            actionType: "Create",
                            fields: A() || e(P),
                            title: "Create Row",
                            labelPosition: "left"
                          }))));
                          u(c, {
                            name: "New row form block",
                            type: "formblock",
                            context: "form-new",
                            get props() {
                              return e(v);
                            }
                          });
                        }
                      },
                      $$slots: { default: !0 },
                      $$legacy: !0
                    });
                  };
                  C(et, (d) => {
                    R() && J() === "new" && d(tt);
                  });
                }
                B(W, be);
              },
              $$slots: { default: !0 },
              $$legacy: !0
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    C(Ke, (l) => {
      e(ve) && l(We);
    });
  }
  B($e, we), ft(a, "getAdditionalDataContext", he);
  var Ye = mt(Je);
  return Ae(), Ye;
}
export {
  kt as default
};

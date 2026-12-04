import { g as ee, p as l, cD as te, h as j, n as re, S as ae, T as o, u as _, k as r, C as q, d as S, J as s, j as t, cE as e, B as n, s as h, a0 as oe, x as le, A as G, aY as se, f as J } from "./index-DwUFKeC2.js";
var k = J("<!> <!>", 1), ie = J("<!> <!> <!>", 1);
function ce(K, a) {
  ee(a, !1);
  let x = l(a, "dataSource", 8), N = l(a, "height", 8), R = l(a, "cardTitle", 8), P = l(a, "cardSubtitle", 8), T = l(a, "cardDescription", 8), C = l(a, "cardImageURL", 8), A = l(a, "cardSearchField", 8), U = l(a, "detailFields", 8), z = l(a, "detailTitle", 8), B = l(a, "noRowsMessage", 8), D = l(a, "autoRefresh", 8);
  const i = te(), O = j("context"), { generateGoldenSample: V } = j("sdk");
  let u = G(), g = G();
  const I = () => {
    const w = se(O)[r(u)]?.rows || [], F = V(w);
    return { [r(g)]: F };
  };
  var Y = { getAdditionalDataContext: I };
  return re(), ae(K, {
    children: (w, F) => {
      {
        let Q = s(() => ({
          custom: `
        height: ${N()} !important;
      `
        }));
        o(w, {
          type: "container",
          props: { direction: "row", gap: "M" },
          get styles() {
            return r(Q);
          },
          children: (W, ne) => {
            var M = ie(), H = _(M);
            {
              let m = s(() => (t(x()), t(A()), t(e), t(D()), n(() => ({
                dataSource: x(),
                paginate: !0,
                limit: 10,
                filter: [
                  {
                    id: 0,
                    field: A(),
                    operator: "fuzzy",
                    type: "string",
                    value: `{{ ${e("state")}.${e(i + "-search")} }}`,
                    valueType: "Binding",
                    noValue: !1
                  }
                ],
                autoRefresh: D()
              })))), f = s(() => (t(e), n(() => ({
                custom: `
          flex: 3;
          overflow: scroll;
          {{#if (and ${e("state")}.${e(i)} ${e("device")}.${e("mobile")}) }}
            display: none;
          {{/if}}
        `
              }))));
              o(H, {
                type: "dataprovider",
                order: 0,
                get props() {
                  return r(m);
                },
                get styles() {
                  return r(f);
                },
                get id() {
                  return r(u);
                },
                set id(y) {
                  q(u, y);
                },
                children: (y, c) => {
                  var d = k(), p = _(d);
                  o(p, {
                    type: "form",
                    order: 0,
                    styles: { normal: { "margin-bottom": "12px" } },
                    children: ($, b) => {
                      {
                        let E = s(() => (t(e), n(() => ({
                          placeholder: "Search...",
                          field: `${i}-search`,
                          onChange: [
                            {
                              parameters: {
                                key: `${i}-search`,
                                type: "set",
                                persist: null,
                                value: `{{ ${e("eventContext")}.${e("value")} }}`
                              },
                              "##eventHandlerType": "Update State",
                              id: 0
                            }
                          ]
                        }))));
                        o($, {
                          type: "stringfield",
                          get props() {
                            return r(E);
                          }
                        });
                      }
                    },
                    $$slots: { default: !0 }
                  });
                  var v = h(p, 2);
                  {
                    let $ = s(() => (t(e), r(u), t(B()), n(() => ({
                      dataProvider: `{{ literal ${e(r(u))} }}`,
                      direction: "column",
                      gap: "S",
                      noRowsMessage: B() || "No data"
                    }))));
                    o(v, {
                      type: "repeater",
                      order: 1,
                      context: "repeater",
                      get props() {
                        return r($);
                      },
                      get id() {
                        return r(g);
                      },
                      set id(b) {
                        q(g, b);
                      },
                      children: (b, E) => {
                        {
                          let Z = s(() => (t(R()), t(P()), t(T()), t(C()), t(e), r(g), n(() => ({
                            title: R(),
                            subtitle: P(),
                            description: T(),
                            imageURL: C(),
                            horizontal: !0,
                            buttonOnClick: [
                              {
                                parameters: {
                                  key: i,
                                  type: "set",
                                  persist: null,
                                  value: `{{ ${e(r(g))}.${e("_id")} }}`
                                },
                                "##eventHandlerType": "Update State",
                                id: 0
                              }
                            ]
                          }))));
                          o(b, {
                            type: "spectrumcard",
                            context: "repeater",
                            get props() {
                              return r(Z);
                            },
                            styles: { normal: { width: "auto" } }
                          });
                        }
                      },
                      $$slots: { default: !0 },
                      $$legacy: !0
                    });
                  }
                  S(y, d);
                },
                $$slots: { default: !0 },
                $$legacy: !0
              });
            }
            var L = h(H, 2);
            {
              let m = s(() => (t(e), n(() => ({
                custom: `
          padding: 20px;
          background-color: var(--spectrum-global-color-gray-50));
          border: 1px solid var(--spectrum-global-color-gray-300);
          border-radius: 4px;
          flex: 4;
          {{#if (or ${e("state")}.${e(i)} ${e("device")}.${e("mobile")}) }}
            display: none;
          {{/if}}
          `
              }))));
              o(L, {
                type: "container",
                order: 1,
                props: {
                  hAlign: "center",
                  vAlign: "middle",
                  size: "grow",
                  direction: "column"
                },
                get styles() {
                  return r(m);
                },
                children: (f, y) => {
                  var c = k(), d = _(c);
                  o(d, {
                    type: "icon",
                    order: 0,
                    props: {
                      icon: "ri-list-check-2",
                      size: "ri-2x",
                      color: "var(--spectrum-global-color-gray-700)"
                    },
                    styles: { normal: { "margin-bottom": "12px" } }
                  });
                  var p = h(d, 2);
                  o(p, {
                    type: "textv2",
                    order: 1,
                    props: {
                      text: "Select a row to view its fields",
                      color: "var(--spectrum-global-color-gray-700)"
                    }
                  }), S(f, c);
                },
                $$slots: { default: !0 }
              });
            }
            var X = h(L, 2);
            {
              let m = s(() => (t(e), n(() => ({
                custom: `
          background-color: var(--spectrum-global-color-gray-50));
          border: 1px solid var(--spectrum-global-color-gray-300);
          border-radius: 4px;
          padding: 20px;
          overflow-y: scroll;
          flex: 4;
          {{#if (isFalsey ${e("state")}.${e(i)}) }}
            display: none;
          {{/if}}
          `
              }))));
              o(X, {
                type: "container",
                order: 2,
                props: {
                  hAlign: "center",
                  vAlign: "top",
                  size: "grow",
                  direction: "column"
                },
                get styles() {
                  return r(m);
                },
                children: (f, y) => {
                  var c = k(), d = _(c);
                  {
                    let v = s(() => ({
                      text: "← Back",
                      onClick: [
                        {
                          parameters: { key: i, type: "set", persist: null, value: "" },
                          "##eventHandlerType": "Update State",
                          id: 0
                        }
                      ]
                    })), $ = s(() => (t(e), n(() => ({
                      custom: `
            align-self: flex-end;
            margin-bottom: 16px;
            {{#if (not ${e("device")}.${e("mobile")}) }}
              display: none;
            {{/if}}
            `
                    }))));
                    o(d, {
                      type: "button",
                      order: 0,
                      get props() {
                        return r(v);
                      },
                      get styles() {
                        return r($);
                      }
                    });
                  }
                  var p = h(d, 2);
                  {
                    let v = s(() => (t(x()), t(e), t(U()), t(z()), n(() => ({
                      showSaveButton: !0,
                      dataSource: x(),
                      actionType: "Update",
                      rowId: `{{ ${e("state")}.${e(i)} }}`,
                      fields: U(),
                      title: z()
                    }))));
                    o(p, {
                      type: "formblock",
                      order: 1,
                      get props() {
                        return r(v);
                      }
                    });
                  }
                  S(f, c);
                },
                $$slots: { default: !0 }
              });
            }
            S(W, M);
          },
          $$slots: { default: !0 }
        });
      }
    },
    $$slots: { default: !0 }
  }), oe(a, "getAdditionalDataContext", I), le(Y);
}
export {
  ce as default
};

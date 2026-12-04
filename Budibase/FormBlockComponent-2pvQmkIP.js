import { g as H, p as d, h as q, l as k, k as l, cE as E, j as m, m as K, n as j, S as Q, q as h, u as N, v as z, d as S, x as J, y as Y, z as V, A as x, T as A, F as D, J as T, B as _, C as G, ba as t, az as X } from "./index-DwUFKeC2.js";
function te(B, a) {
  H(a, !1);
  const n = () => Y(I, "$component", v), [v, R] = V(), u = x(), c = x(), g = x();
  let C = d(a, "actionType", 8), F = d(a, "dataSource", 8), p = d(a, "rowId", 8), y = d(a, "noRowsMessage", 8);
  const I = q("component"), { ContextScopes: b } = q("sdk");
  k(() => n(), () => {
    G(u, `${n().id}-provider`);
  }), k(() => l(u), () => {
    G(c, `{{ literal ${E(l(u))} }}`);
  }), k(() => (m(p()), E), () => {
    G(g, [
      {
        field: "_id",
        operator: "equal",
        type: "string",
        value: p() ? p() : `{{ ${E("url")}.${E("id")} }}`,
        valueType: "Binding"
      }
    ]);
  }), K(), j(), Q(B, {
    children: (e, r) => {
      var o = h(), s = N(o);
      {
        var M = (i) => {
          A(i, {
            type: "container",
            props: { direction: "column", hAlign: "left", vAlign: "stretch" },
            children: (P, w) => {
              var $ = h(), O = N($);
              D(O, a, "default", {}, null), S(P, $);
            },
            $$slots: { default: !0 }
          });
        }, f = (i) => {
          {
            let P = T(() => ({
              dataSource: F(),
              filter: l(g),
              limit: 1,
              paginate: !1
            }));
            A(i, {
              type: "dataprovider",
              context: "provider",
              get props() {
                return l(P);
              },
              children: (w, $) => {
                {
                  let O = T(() => (l(c), m(y()), _(() => ({
                    dataProvider: l(c),
                    noRowsMessage: y() || "We couldn't find a row to display",
                    direction: "column",
                    hAlign: "center",
                    scope: b.Global
                  }))));
                  A(w, {
                    type: "repeater",
                    context: "repeater",
                    get props() {
                      return l(O);
                    },
                    children: (U, Z) => {
                      var L = h(), W = N(L);
                      D(W, a, "default", {}, null), S(U, L);
                    },
                    $$slots: { default: !0 }
                  });
                }
              },
              $$slots: { default: !0 }
            });
          }
        };
        z(s, (i) => {
          C() === "Create" ? i(M) : i(f, -1);
        });
      }
      S(e, o);
    },
    $$slots: { default: !0 }
  }), J(), R();
}
function ae(B, a) {
  H(a, !1);
  let n = d(a, "field", 8), v = d(a, "schema", 8), R = d(a, "order", 8);
  const u = {
    [t.STRING]: "stringfield",
    [t.NUMBER]: "numberfield",
    [t.BIGINT]: "bigintfield",
    [t.OPTIONS]: "optionsfield",
    [t.ARRAY]: "multifieldselect",
    [t.BOOLEAN]: "booleanfield",
    [t.LONGFORM]: "longformfield",
    [t.DATETIME]: "datetimefield",
    [t.SIGNATURE_SINGLE]: "signaturesinglefield",
    [t.ATTACHMENTS]: "attachmentfield",
    [t.ATTACHMENT_SINGLE]: "attachmentsinglefield",
    [t.LINK]: "relationshipfield",
    [t.JSON]: "jsonfield",
    [t.BARCODEQR]: "codescanner",
    [t.BB_REFERENCE]: "bbreferencefield",
    [t.BB_REFERENCE_SINGLE]: "bbreferencesinglefield"
  }, c = (e) => {
    const r = e.field || e.name;
    return !r || !v()?.[r] ? null : v()[r];
  }, g = (e) => {
    const r = c(e);
    if (!r)
      return null;
    const { type: o } = r;
    return u[o];
  }, C = (e) => {
    const o = c(e)?.displayName || e.name;
    let s = e._component ? { ...e } : {
      field: e.name,
      label: o,
      placeholder: o,
      _instanceName: e.name
    };
    return s = { ...F(e), ...s }, s;
  };
  function F(e) {
    const r = {
      [t.ATTACHMENTS]: (M, f) => ({ maximum: f?.constraints?.length?.maximum }),
      [t.DATETIME]: (M, f) => {
        const i = { valueAsTimestamp: !f?.timeOnly };
        return f?.dateOnly && (i.enableTime = !1), i;
      }
    }, o = c(e), s = r[o.type];
    if (s)
      return s(e, o);
  }
  j();
  var p = h(), y = N(p);
  {
    var I = (e) => {
      {
        let r = T(() => (m(n()), _(() => g(n())))), o = T(() => (m(n()), _(() => C(n())))), s = T(() => (m(n()), _(() => n()?.field)));
        A(e, {
          get type() {
            return l(r);
          },
          get props() {
            return l(o);
          },
          get order() {
            return R();
          },
          interactive: !0,
          get name() {
            return l(s);
          }
        });
      }
    }, b = X(() => (m(n()), _(() => g(n()) && n().active)));
    z(y, (e) => {
      l(b) && e(I);
    });
  }
  S(B, p), J();
}
export {
  ae as F,
  te as a
};
